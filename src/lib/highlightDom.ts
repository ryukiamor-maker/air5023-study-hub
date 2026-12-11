import type { TextHighlightRecord } from '@/src/lib/studyRecords';

const MATH_SELECTOR = '.qi-math-inline, .qi-math-block';
const SKIP_HIGHLIGHT_SELECTOR =
  'button, input, textarea, select, svg, script, style, [data-selection-ai-ui], [data-qi-no-highlight], .katex-mathml';

function nodeToElement(node: Node | null): Element | null {
  if (!node) return null;
  if (node.nodeType === Node.ELEMENT_NODE) return node as Element;
  return node.parentElement;
}

/* ==================== 1. Unified Math + Text Selection ==================== */

const activeSelectedMath = new Set<Element>();

export function clearSelectedMathMarks(): void {
  for (const el of activeSelectedMath) {
    el.removeAttribute('data-math-selected');
  }
  activeSelectedMath.clear();
}

/**
 * Marks every `.qi-math-inline` / `.qi-math-block` intersected by the active browser
 * Selection with `data-math-selected="true"` so the entire formula paints as one solid,
 * unbroken highlight seamlessly flush with adjacent Chinese text.
 */
export function syncSelectedMathElements(): void {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
    if (activeSelectedMath.size > 0) clearSelectedMathMarks();
    return;
  }

  const range = sel.getRangeAt(0);
  const commonEl = nodeToElement(range.commonAncestorContainer);
  if (!commonEl) {
    if (activeSelectedMath.size > 0) clearSelectedMathMarks();
    return;
  }

  const nextSelected = new Set<Element>();

  // Case A: selection starts/ends inside a math element itself
  const directMath = commonEl.closest(MATH_SELECTOR);
  if (directMath) {
    nextSelected.add(directMath);
  } else {
    // Case B: selection spans a container holding one or more math formulas
    const candidates = commonEl.querySelectorAll(MATH_SELECTOR);
    for (const el of candidates) {
      try {
        if (range.intersectsNode(el)) {
          nextSelected.add(el);
        }
      } catch {
        // Ignore detached node edge case
      }
    }
  }

  for (const prev of activeSelectedMath) {
    if (!nextSelected.has(prev)) {
      prev.removeAttribute('data-math-selected');
      activeSelectedMath.delete(prev);
    }
  }
  for (const el of nextSelected) {
    if (!activeSelectedMath.has(el)) {
      el.setAttribute('data-math-selected', 'true');
      activeSelectedMath.add(el);
    }
  }
}

/**
 * When a user finishes dragging or keyboard-selecting across an inline/block math formula,
 * snap any boundary that landed mid-formula outward to wrap the whole formula atomically
 * while preserving the user's forward/backward selection direction.
 */
export function snapSelectionAroundMath(rootEl?: Element | null): boolean {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return false;

  const range = sel.getRangeAt(0);
  const scope = rootEl ?? document.body;
  const startMath = nodeToElement(range.startContainer)?.closest(MATH_SELECTOR);
  const endMath = nodeToElement(range.endContainer)?.closest(MATH_SELECTOR);

  if (!startMath && !endMath) return false;
  if (startMath && !scope.contains(startMath)) return false;
  if (endMath && !scope.contains(endMath)) return false;

  // Determine whether selection was dragged backwards (focus precedes anchor)
  let isBackward = false;
  if (sel.anchorNode && sel.focusNode) {
    const pos = sel.anchorNode.compareDocumentPosition(sel.focusNode);
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
      isBackward = true;
    } else if (sel.anchorNode === sel.focusNode && sel.focusOffset < sel.anchorOffset) {
      isBackward = true;
    }
  }

  const expanded = range.cloneRange();
  try {
    if (startMath) expanded.setStartBefore(startMath);
    if (endMath) expanded.setEndAfter(endMath);
  } catch {
    return false;
  }

  // Only mutate selection if boundary actually changed
  if (
    expanded.startContainer === range.startContainer &&
    expanded.startOffset === range.startOffset &&
    expanded.endContainer === range.endContainer &&
    expanded.endOffset === range.endOffset
  ) {
    return false;
  }

  try {
    if (typeof sel.setBaseAndExtent === 'function') {
      if (isBackward) {
        sel.setBaseAndExtent(
          expanded.endContainer,
          expanded.endOffset,
          expanded.startContainer,
          expanded.startOffset,
        );
      } else {
        sel.setBaseAndExtent(
          expanded.startContainer,
          expanded.startOffset,
          expanded.endContainer,
          expanded.endOffset,
        );
      }
    } else {
      sel.removeAllRanges();
      sel.addRange(expanded);
    }
    syncSelectedMathElements();
    return true;
  } catch {
    return false;
  }
}

/**
 * Extracts clean text from a DOM fragment, converting KaTeX spans cleanly to `$tex$` / `$$tex$$`.
 */
export function extractCleanTextFromFragment(fragment: DocumentFragment): string {
  const container = document.createElement('div');
  container.appendChild(fragment);

  for (const el of Array.from(container.querySelectorAll('[data-tex]'))) {
    const tex = el.getAttribute('data-tex')?.trim();
    if (!tex) continue;
    const isBlock = el.classList.contains('qi-math-block');
    el.replaceWith(document.createTextNode(isBlock ? ` $$${tex}$$ ` : ` $${tex}$ `));
  }

  for (const displayNode of Array.from(container.querySelectorAll('.katex-display'))) {
    const tex = displayNode
      .querySelector('annotation[encoding="application/x-tex"]')
      ?.textContent?.trim();
    if (tex) {
      displayNode.replaceWith(document.createTextNode(` $$${tex}$$ `));
    }
  }

  for (const katexNode of Array.from(container.querySelectorAll('.katex'))) {
    const tex = katexNode
      .querySelector('annotation[encoding="application/x-tex"]')
      ?.textContent?.trim();
    if (tex) {
      katexNode.replaceWith(document.createTextNode(` $${tex}$ `));
    } else {
      katexNode.querySelector('.katex-mathml')?.remove();
    }
  }

  for (const orphan of Array.from(container.querySelectorAll('.katex-html'))) {
    if (orphan.parentElement?.querySelector('.katex-mathml')) {
      orphan.remove();
    }
  }

  const raw = container.textContent ?? '';
  return raw
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t\f\v]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function extractCleanTextFromRange(range: Range, scopeEl?: Element | null): string {
  const cleanRange = range.cloneRange();
  const scope = scopeEl ?? document.body;
  const startMath = nodeToElement(cleanRange.startContainer)?.closest(
    '.qi-math-inline, .qi-math-block, .katex-display, .katex',
  );
  if (startMath && scope.contains(startMath)) {
    try {
      cleanRange.setStartBefore(startMath);
    } catch {
      // Keep original boundary
    }
  }
  const endMath = nodeToElement(cleanRange.endContainer)?.closest(
    '.qi-math-inline, .qi-math-block, .katex-display, .katex',
  );
  if (endMath && scope.contains(endMath)) {
    try {
      cleanRange.setEndAfter(endMath);
    } catch {
      // Keep original boundary
    }
  }
  return extractCleanTextFromFragment(cleanRange.cloneContents());
}

/* ==================== 2. Canonical Stream Highlighter Engine ==================== */

type StreamUnit =
  | {
      kind: 'text';
      node: Text;
      text: string;
      start: number;
      end: number;
    }
  | {
      kind: 'math';
      el: HTMLElement;
      text: string;
      start: number;
      end: number;
    };

function buildCanonicalStream(root: Element): { units: StreamUnit[]; fullText: string } {
  const units: StreamUnit[] = [];
  let cursor = 0;

  const walk = (node: Node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      if (el.matches(SKIP_HIGHLIGHT_SELECTOR)) return;

      // Treat inline/block math as a single atomic unit — never split KaTeX internals
      if (el.matches(MATH_SELECTOR)) {
        const tex = el.getAttribute('data-tex')?.trim() ?? el.textContent?.trim() ?? '';
        const token = tex ? `$${tex}$` : ' ';
        const start = cursor;
        cursor += token.length;
        units.push({ kind: 'math', el, text: token, start, end: cursor });
        return;
      }

      for (let child = el.firstChild; child; child = child.nextSibling) {
        walk(child);
      }
      return;
    }

    if (node.nodeType === Node.TEXT_NODE) {
      const textNode = node as Text;
      const data = textNode.data;
      if (!data) return;
      const start = cursor;
      cursor += data.length;
      units.push({ kind: 'text', node: textNode, text: data, start, end: cursor });
    }
  };

  walk(root);
  return {
    units,
    fullText: units.map((u) => u.text).join(''),
  };
}

export function clearAppliedHighlights(root: Element): void {
  const marks = Array.from(root.querySelectorAll('mark.qi-hl'));
  const parentsToNormalize = new Set<Node>();

  for (const mark of marks) {
    const parent = mark.parentNode;
    if (!parent) continue;
    parentsToNormalize.add(parent);
    while (mark.firstChild) {
      parent.insertBefore(mark.firstChild, mark);
    }
    parent.removeChild(mark);
  }

  for (const parent of parentsToNormalize) {
    try {
      parent.normalize();
    } catch {
      // Ignore detached parent
    }
  }

  for (const mathEl of Array.from(root.querySelectorAll('[data-qi-hl-id]'))) {
    mathEl.removeAttribute('data-qi-hl-id');
    mathEl.removeAttribute('data-qi-hl-color');
    mathEl.removeAttribute('data-qi-hl-flash');
  }
}

export interface CapturedHighlightAnchor {
  startOffset: number;
  endOffset: number;
  canonicalText: string;
  prefix: string;
  suffix: string;
  exact: string;
}

/**
 * Converts a live browser Range inside `mainEl` into a stable canonical text-offset anchor
 * that survives page reloads and works cleanly across mixed Chinese text + KaTeX formulas.
 */
export function captureHighlightAnchor(
  range: Range,
  mainEl: Element,
): CapturedHighlightAnchor | null {
  if (range.collapsed) return null;

  // Snap boundaries outward around math units so formulas are always highlighted whole
  const snapped = range.cloneRange();
  const startMath = nodeToElement(snapped.startContainer)?.closest(MATH_SELECTOR);
  if (startMath && mainEl.contains(startMath)) {
    try {
      snapped.setStartBefore(startMath);
    } catch {
      // ignore
    }
  }
  const endMath = nodeToElement(snapped.endContainer)?.closest(MATH_SELECTOR);
  if (endMath && mainEl.contains(endMath)) {
    try {
      snapped.setEndAfter(endMath);
    } catch {
      // ignore
    }
  }

  const { units, fullText } = buildCanonicalStream(mainEl);
  if (units.length === 0) return null;

  let startOffset = -1;
  let endOffset = -1;

  for (const unit of units) {
    if (unit.kind === 'math') {
      try {
        if (snapped.intersectsNode(unit.el)) {
          if (startOffset === -1) startOffset = unit.start;
          endOffset = unit.end;
        }
      } catch {
        // ignore
      }
      continue;
    }

    // Text unit
    try {
      if (!snapped.intersectsNode(unit.node)) continue;
    } catch {
      continue;
    }

    const localStart =
      unit.node === snapped.startContainer
        ? Math.max(0, Math.min(unit.text.length, snapped.startOffset))
        : 0;
    const localEnd =
      unit.node === snapped.endContainer
        ? Math.max(0, Math.min(unit.text.length, snapped.endOffset))
        : unit.text.length;

    if (localEnd <= localStart) continue;

    if (startOffset === -1) startOffset = unit.start + localStart;
    endOffset = unit.start + localEnd;
  }

  if (startOffset < 0 || endOffset <= startOffset) return null;

  const canonicalText = fullText.slice(startOffset, endOffset);
  if (!canonicalText.trim()) return null;

  const prefix = fullText.slice(Math.max(0, startOffset - 32), startOffset);
  const suffix = fullText.slice(endOffset, Math.min(fullText.length, endOffset + 32));
  const exact = extractCleanTextFromRange(snapped, mainEl) || canonicalText.trim();

  return {
    startOffset,
    endOffset,
    canonicalText,
    prefix,
    suffix,
    exact,
  };
}

function resolveRecordRange(
  fullText: string,
  record: TextHighlightRecord,
): { start: number; end: number } | null {
  const target = record.canonicalText;
  if (!target) return null;

  // 1. Direct offset match (fast path)
  if (
    record.startOffset >= 0 &&
    record.endOffset <= fullText.length &&
    fullText.slice(record.startOffset, record.endOffset) === target
  ) {
    return { start: record.startOffset, end: record.endOffset };
  }

  // 2. Context-anchored search (prefix + target + suffix)
  const searchCandidates: number[] = [];
  let idx = fullText.indexOf(target);
  while (idx !== -1) {
    searchCandidates.push(idx);
    idx = fullText.indexOf(target, idx + 1);
  }
  if (searchCandidates.length === 0) return null;
  if (searchCandidates.length === 1) {
    return { start: searchCandidates[0], end: searchCandidates[0] + target.length };
  }

  let bestIdx = searchCandidates[0];
  let bestScore = -1;
  for (const cand of searchCandidates) {
    let score = 0;
    if (record.prefix) {
      const before = fullText.slice(Math.max(0, cand - record.prefix.length), cand);
      if (before.endsWith(record.prefix.slice(-12))) score += 2;
    }
    if (record.suffix) {
      const after = fullText.slice(
        cand + target.length,
        cand + target.length + record.suffix.length,
      );
      if (after.startsWith(record.suffix.slice(0, 12))) score += 2;
    }
    const distPenalty = Math.abs(cand - record.startOffset) / Math.max(1, fullText.length);
    const total = score - distPenalty;
    if (total > bestScore) {
      bestScore = total;
      bestIdx = cand;
    }
  }

  return { start: bestIdx, end: bestIdx + target.length };
}

/**
 * Re-applies all saved highlights for the current route onto `mainEl` cleanly without
 * nesting `<mark>` tags or mutating KaTeX internal spans.
 */
export function applyRouteHighlights(
  mainEl: Element,
  records: TextHighlightRecord[],
): void {
  clearAppliedHighlights(mainEl);
  if (records.length === 0) return;

  const { units, fullText } = buildCanonicalStream(mainEl);
  if (units.length === 0) return;

  // Resolve and deduplicate overlapping ranges (newer record wins)
  const resolved: Array<{
    record: TextHighlightRecord;
    start: number;
    end: number;
  }> = [];

  for (const record of records) {
    const pos = resolveRecordRange(fullText, record);
    if (!pos || pos.end <= pos.start) continue;
    const overlaps = resolved.some((r) => r.start < pos.end && pos.start < r.end);
    if (overlaps) continue;
    resolved.push({ record, start: pos.start, end: pos.end });
  }

  // Apply from highest offset downward so splitting Text nodes never invalidates earlier units
  resolved.sort((a, b) => b.start - a.start);

  for (const item of resolved) {
    for (let i = units.length - 1; i >= 0; i--) {
      const unit = units[i];
      if (unit.end <= item.start || unit.start >= item.end) continue;

      if (unit.kind === 'math') {
        unit.el.setAttribute('data-qi-hl-id', item.record.id);
        unit.el.setAttribute('data-qi-hl-color', item.record.color);
        continue;
      }

      const sliceStart = Math.max(0, item.start - unit.start);
      const sliceEnd = Math.min(unit.text.length, item.end - unit.start);
      if (sliceEnd <= sliceStart) continue;

      const textNode = unit.node;
      if (!textNode.parentNode) continue;

      try {
        let targetNode = textNode;
        if (sliceEnd < targetNode.data.length) {
          targetNode.splitText(sliceEnd);
        }
        if (sliceStart > 0) {
          targetNode = targetNode.splitText(sliceStart);
        }
        if (!targetNode.data) continue;

        const mark = document.createElement('mark');
        mark.className = 'qi-hl';
        mark.setAttribute('data-qi-hl-id', item.record.id);
        mark.setAttribute('data-qi-hl-color', item.record.color);
        targetNode.parentNode?.insertBefore(mark, targetNode);
        mark.appendChild(targetNode);
      } catch {
        // Ignore unexpected DOM mutation
      }
    }
  }
}

export function scrollToHighlight(highlightId: string): boolean {
  const el = document.querySelector(`[data-qi-hl-id="${CSS.escape(highlightId)}"]`);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const group = Array.from(
    document.querySelectorAll(`[data-qi-hl-id="${CSS.escape(highlightId)}"]`),
  );
  for (const node of group) {
    node.removeAttribute('data-qi-hl-flash');
    void (node as HTMLElement).offsetWidth;
    node.setAttribute('data-qi-hl-flash', 'true');
  }
  window.setTimeout(() => {
    for (const node of group) {
      node.removeAttribute('data-qi-hl-flash');
    }
  }, 1200);
  return true;
}
