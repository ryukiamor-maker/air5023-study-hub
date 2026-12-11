import * as React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Copy,
  Globe,
  Highlighter,
  History,
  MessageSquareText,
  Pause,
  Quote,
  RotateCw,
  Send,
  Trash,
  X,
} from '@/registry/qi/lib/icons';
import { cn } from '@/registry/qi/lib/cn';
import { toast } from '@/registry/qi/ui/toast';
import { QI_REDUCED, QI_SPRING } from '@/src/motion';
import type { RouteId } from '@/src/context/StudyContext';
import {
  DeepSeekApiError,
  streamDeepSeekSelection,
  useDeepSeekConfig,
  type DeepSeekChatTurn,
  type DeepSeekErrorCode,
  type SelectionActionMode,
} from '@/src/lib/deepseek';
import { RichMarkdownMath } from '@/src/components/RichMarkdownMath';
import {
  addHighlightRecord,
  deleteHighlightRecord,
  HIGHLIGHT_COLORS,
  updateHighlightColor,
  upsertQaHistorySession,
  useHighlights,
  type HighlightColor,
  type QaHistorySession,
  type SavedQaTurn,
  type TextHighlightRecord,
} from '@/src/lib/studyRecords';
import {
  applyRouteHighlights,
  captureHighlightAnchor,
  clearSelectedMathMarks,
  extractCleanTextFromFragment,
  extractCleanTextFromRange,
  snapSelectionAroundMath,
  syncSelectedMathElements,
  type CapturedHighlightAnchor,
} from '@/src/lib/highlightDom';

interface SelectionSnapshot {
  id: number;
  selectedText: string;
  contextSnippet: string;
  highlightAnchor: CapturedHighlightAnchor | null;
  rect: {
    top: number;
    bottom: number;
    left: number;
    right: number;
    width: number;
    height: number;
  };
  placement: 'top' | 'bottom';
}

interface ActiveHighlightPopover {
  record: TextHighlightRecord;
  rect: {
    top: number;
    bottom: number;
    left: number;
    right: number;
    width: number;
    height: number;
  };
  placement: 'top' | 'bottom';
}

interface TranslateResultState {
  status: 'idle' | 'streaming' | 'done' | 'stopped' | 'error';
  content: string;
  reasoning: string;
  errorMessage?: string;
  errorCode?: DeepSeekErrorCode;
  durationMs?: number;
}

interface QaTurnItem {
  id: number;
  question: string;
  answer: string;
  reasoning: string;
  status: 'streaming' | 'done' | 'stopped' | 'error';
  errorMessage?: string;
  durationMs?: number;
}

export type ExternalOpenRequest =
  | { kind: 'session'; session: QaHistorySession; seq: number }
  | { kind: 'highlight-qa'; highlight: TextHighlightRecord; seq: number };

const EMPTY_TRANSLATE_STATE: TranslateResultState = {
  status: 'idle',
  content: '',
  reasoning: '',
};

const VIEWPORT_MARGIN = 16;
const HEADER_SAFE_TOP = 72;
const ANCHOR_GAP = 10;

function nodeToElement(node: Node | null): Element | null {
  if (!node) return null;
  if (node.nodeType === Node.ELEMENT_NODE) return node as Element;
  return node.parentElement;
}

function isIgnoredTarget(el: Element | null): boolean {
  if (!el) return true;
  return Boolean(
    el.closest(
      'input, textarea, select, [contenteditable="true"], [data-selection-ai-ui], [role="dialog"]',
    ),
  );
}

function extractCleanTextFromElement(element: Element): string {
  const cloned = element.cloneNode(true) as Element;
  const fragment = document.createDocumentFragment();
  fragment.appendChild(cloned);
  return extractCleanTextFromFragment(fragment);
}

function buildContextSnippet(range: Range, mainEl: Element, selectedText: string): string {
  const commonEl = nodeToElement(range.commonAncestorContainer);
  if (!commonEl) return '';

  const blockCandidate =
    commonEl.closest('p, li, td, th, figcaption, blockquote') ??
    commonEl.closest('div, section, article');

  if (!blockCandidate || !mainEl.contains(blockCandidate) || blockCandidate === mainEl) {
    return '';
  }

  const fullBlock = extractCleanTextFromElement(blockCandidate);
  if (!fullBlock || fullBlock.length <= selectedText.length) {
    return fullBlock;
  }

  const maxChars = 280;
  if (fullBlock.length <= maxChars) return fullBlock;

  const idx = fullBlock.indexOf(selectedText);
  if (idx === -1) {
    return `${fullBlock.slice(0, maxChars).trim()}…`;
  }

  const padding = Math.floor((maxChars - Math.min(selectedText.length, 160)) / 2);
  const start = Math.max(0, idx - Math.max(40, padding));
  const end = Math.min(fullBlock.length, start + maxChars);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < fullBlock.length ? '…' : '';
  return `${prefix}${fullBlock.slice(start, end).trim()}${suffix}`;
}

function readSelectionSnapshot(nextId: number): SelectionSnapshot | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;

  const mainEl = document.querySelector('main[data-qi-main]');
  if (!mainEl) return null;

  const anchorEl = nodeToElement(selection.anchorNode);
  const focusEl = nodeToElement(selection.focusNode);
  if (!anchorEl || !focusEl) return null;
  if (!mainEl.contains(anchorEl) || !mainEl.contains(focusEl)) return null;
  if (isIgnoredTarget(anchorEl) || isIgnoredTarget(focusEl)) return null;

  // Snap partial math selection boundaries outward so formulas always select as one cohesive unit
  snapSelectionAroundMath(mainEl);
  syncSelectedMathElements();

  const updatedSelection = window.getSelection();
  if (!updatedSelection || updatedSelection.isCollapsed || updatedSelection.rangeCount === 0) {
    return null;
  }

  const range = updatedSelection.getRangeAt(0);
  const rawRect = range.getBoundingClientRect();
  const rect =
    rawRect.width > 0 || rawRect.height > 0
      ? rawRect
      : range.getClientRects().item(0);
  if (!rect || (rect.width === 0 && rect.height === 0)) return null;

  const selectedText = extractCleanTextFromRange(range, mainEl);
  if (selectedText.length < 1 || selectedText.length > 800) return null;

  const contextSnippet = buildContextSnippet(range, mainEl, selectedText);
  const highlightAnchor = captureHighlightAnchor(range, mainEl);
  const placement: 'top' | 'bottom' = rect.top > HEADER_SAFE_TOP ? 'top' : 'bottom';

  return {
    id: nextId,
    selectedText,
    contextSnippet,
    highlightAnchor,
    rect: {
      top: rect.top,
      bottom: rect.bottom,
      left: rect.left,
      right: rect.right,
      width: rect.width,
      height: rect.height,
    },
    placement,
  };
}

function computeClampedPosition(
  anchor: {
    rect: { top: number; bottom: number; left: number; right: number; width: number; height: number };
    placement: 'top' | 'bottom';
  },
  boxWidth: number,
  boxHeight: number,
): { left: number; top: number; placement: 'top' | 'bottom' } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const anchorX = anchor.rect.left + anchor.rect.width / 2;

  const rawLeft = anchorX - boxWidth / 2;
  const maxLeft = Math.max(VIEWPORT_MARGIN, vw - boxWidth - VIEWPORT_MARGIN);
  const left = Math.min(maxLeft, Math.max(VIEWPORT_MARGIN, rawLeft));

  const spaceAbove = anchor.rect.top - VIEWPORT_MARGIN - ANCHOR_GAP;
  const spaceBelow = vh - anchor.rect.bottom - VIEWPORT_MARGIN - ANCHOR_GAP;

  let placement = anchor.placement;
  if (placement === 'top' && spaceAbove < boxHeight && spaceBelow > spaceAbove) {
    placement = 'bottom';
  } else if (placement === 'bottom' && spaceBelow < boxHeight && spaceAbove > spaceBelow) {
    placement = 'top';
  }

  const rawTop =
    placement === 'top'
      ? anchor.rect.top - ANCHOR_GAP - boxHeight
      : anchor.rect.bottom + ANCHOR_GAP;

  const maxTop = Math.max(VIEWPORT_MARGIN, vh - boxHeight - VIEWPORT_MARGIN);
  const top = Math.min(maxTop, Math.max(VIEWPORT_MARGIN, rawTop));

  return { left, top, placement };
}

function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export interface SelectionAiToolbarProps {
  route: RouteId;
  pageTitle: string;
  onOpenHistory: (tab?: 'qa' | 'highlights') => void;
  externalOpenRequest: ExternalOpenRequest | null;
  onConsumeExternalOpenRequest: () => void;
}

export function SelectionAiToolbar({
  route,
  pageTitle,
  onOpenHistory,
  externalOpenRequest,
  onConsumeExternalOpenRequest,
}: SelectionAiToolbarProps) {
  const reducedMotion = useReducedMotion();
  const { config, localProxyReady } = useDeepSeekConfig();
  const allHighlights = useHighlights();

  const routeHighlights = React.useMemo(
    () => allHighlights.filter((h) => h.route === route),
    [allHighlights, route],
  );

  const [snapshot, setSnapshot] = React.useState<SelectionSnapshot | null>(null);
  const [activeHighlight, setActiveHighlight] = React.useState<ActiveHighlightPopover | null>(null);
  const [view, setView] = React.useState<'pill' | 'card'>('pill');
  const [activeMode, setActiveMode] = React.useState<SelectionActionMode>('explain');
  const [qaTurns, setQaTurns] = React.useState<QaTurnItem[]>([]);
  const [questionDraft, setQuestionDraft] = React.useState('');
  const [translateResult, setTranslateResult] =
    React.useState<TranslateResultState>(EMPTY_TRANSLATE_STATE);
  const [openReasoningIds, setOpenReasoningIds] = React.useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [coords, setCoords] = React.useState<{
    left: number;
    top: number;
    placement: 'top' | 'bottom';
  }>({ left: VIEWPORT_MARGIN, top: VIEWPORT_MARGIN, placement: 'top' });
  const [hlCoords, setHlCoords] = React.useState<{
    left: number;
    top: number;
    placement: 'top' | 'bottom';
  }>({ left: VIEWPORT_MARGIN, top: VIEWPORT_MARGIN, placement: 'top' });

  const surfaceRef = React.useRef<HTMLDivElement | null>(null);
  const hlSurfaceRef = React.useRef<HTMLDivElement | null>(null);
  const questionInputRef = React.useRef<HTMLInputElement | null>(null);
  const qaScrollRef = React.useRef<HTMLDivElement | null>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  const selectionSeqRef = React.useRef(0);
  const requestSeqRef = React.useRef(0);
  const qaTurnSeqRef = React.useRef(0);
  const qaSessionMetaRef = React.useRef<{
    id: string;
    createdAt: number;
    route: RouteId;
    pageTitle: string;
  } | null>(null);
  const isComposingRef = React.useRef(false);
  const hasManualPosRef = React.useRef(false);
  const suppressSelectionUntilRef = React.useRef(0);
  const applyingHighlightsRef = React.useRef(false);
  const dragSessionRef = React.useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
  } | null>(null);
  const viewRef = React.useRef(view);
  viewRef.current = view;
  const snapshotRef = React.useRef(snapshot);
  snapshotRef.current = snapshot;
  const activeHighlightRef = React.useRef(activeHighlight);
  activeHighlightRef.current = activeHighlight;
  const qaTurnsRef = React.useRef(qaTurns);
  qaTurnsRef.current = qaTurns;
  const coordsRef = React.useRef(coords);
  coordsRef.current = coords;
  const routeHighlightsRef = React.useRef(routeHighlights);
  routeHighlightsRef.current = routeHighlights;

  const clampManualPosition = React.useCallback((rawLeft: number, rawTop: number) => {
    const el = surfaceRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = el?.offsetWidth || Math.min(440, vw - VIEWPORT_MARGIN * 2);
    const height = el?.offsetHeight || 300;
    const maxLeft = Math.max(VIEWPORT_MARGIN, vw - width - VIEWPORT_MARGIN);
    const maxTop = Math.max(VIEWPORT_MARGIN, vh - height - VIEWPORT_MARGIN);
    return {
      left: Math.min(maxLeft, Math.max(VIEWPORT_MARGIN, rawLeft)),
      top: Math.min(maxTop, Math.max(VIEWPORT_MARGIN, rawTop)),
    };
  }, []);

  const abortStream = React.useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const dismissAll = React.useCallback(() => {
    abortStream();
    hasManualPosRef.current = false;
    dragSessionRef.current = null;
    qaSessionMetaRef.current = null;
    setIsDragging(false);
    setSnapshot(null);
    setActiveHighlight(null);
    setView('pill');
    setQaTurns([]);
    setQuestionDraft('');
    setTranslateResult(EMPTY_TRANSLATE_STATE);
    setOpenReasoningIds({});
    setCopiedId(null);
  }, [abortStream]);

  // Keep saved fluorescent highlights applied to the current route (including lazy-loaded chapters)
  React.useEffect(() => {
    const mainEl = document.querySelector('main[data-qi-main]');
    if (!mainEl) return;

    let rafId = 0;
    const reapply = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        applyingHighlightsRef.current = true;
        try {
          applyRouteHighlights(mainEl, routeHighlightsRef.current);
        } finally {
          applyingHighlightsRef.current = false;
        }
      });
    };

    reapply();

    // Watch direct article mount/remount when React.lazy chapter finishes loading
    const observer = new MutationObserver((mutations) => {
      if (applyingHighlightsRef.current) return;
      const structuralChange = mutations.some(
        (m) =>
          m.type === 'childList' &&
          (m.target === mainEl ||
            Array.from(m.addedNodes).some(
              (n) =>
                n.nodeType === Node.ELEMENT_NODE &&
                ((n as Element).tagName === 'ARTICLE' || (n as Element).tagName === 'SECTION'),
            )),
      );
      if (structuralChange) {
        reapply();
      }
    });

    observer.observe(mainEl, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [route, routeHighlights]);

  // Global unified math selection sync + clean copy handler
  React.useEffect(() => {
    const handleSelectionChange = () => {
      syncSelectedMathElements();
    };

    const handleCopy = (event: ClipboardEvent) => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
      const mainEl = document.querySelector('main[data-qi-main]');
      const range = sel.getRangeAt(0);
      const commonEl = nodeToElement(range.commonAncestorContainer);
      if (!commonEl) return;
      if (
        !mainEl?.contains(commonEl) &&
        !commonEl.closest('[data-selection-ai-ui], [role="dialog"]')
      ) {
        return;
      }

      const hasMath = Boolean(
        commonEl.closest('.qi-math-inline, .qi-math-block') ||
          commonEl.querySelector?.('.qi-math-inline, .qi-math-block'),
      );
      if (!hasMath) return;

      const clean = extractCleanTextFromRange(range, commonEl.closest('main, [role="dialog"], [data-selection-ai-ui]') ?? document.body);
      if (clean && event.clipboardData) {
        event.preventDefault();
        event.clipboardData.setData('text/plain', clean);
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('copy', handleCopy);
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('copy', handleCopy);
      clearSelectedMathMarks();
    };
  }, []);

  // Unified group hover for multi-segment highlights (text + inline math sharing one data-qi-hl-id)
  React.useEffect(() => {
    const mainEl = document.querySelector('main[data-qi-main]');
    if (!mainEl) return;

    let hoveredId: string | null = null;

    const setGroupHover = (nextId: string | null) => {
      if (hoveredId === nextId) return;
      if (hoveredId) {
        for (const el of mainEl.querySelectorAll(`[data-qi-hl-id="${CSS.escape(hoveredId)}"]`)) {
          el.removeAttribute('data-qi-hl-hover');
        }
      }
      hoveredId = nextId;
      if (hoveredId) {
        for (const el of mainEl.querySelectorAll(`[data-qi-hl-id="${CSS.escape(hoveredId)}"]`)) {
          el.setAttribute('data-qi-hl-hover', 'true');
        }
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const targetEl = nodeToElement(event.target as Node | null);
      const hlEl = targetEl?.closest('[data-qi-hl-id]');
      const id = hlEl && mainEl.contains(hlEl) ? hlEl.getAttribute('data-qi-hl-id') : null;
      setGroupHover(id);
    };

    const handlePointerLeave = () => {
      setGroupHover(null);
    };

    mainEl.addEventListener('pointerover', handlePointerOver as EventListener);
    mainEl.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      setGroupHover(null);
      mainEl.removeEventListener('pointerover', handlePointerOver as EventListener);
      mainEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [route]);

  // Dismiss cleanly when navigating to a different study page (unless an external session reopen is pending)
  const prevRouteRef = React.useRef(route);
  React.useEffect(() => {
    if (prevRouteRef.current !== route) {
      prevRouteRef.current = route;
      dismissAll();
    }
  }, [route, dismissAll]);

  // Handle reopening a saved Q&A session or asking about a saved highlight from StudyHistoryDialog
  React.useEffect(() => {
    if (!externalOpenRequest) return;
    abortStream();
    setActiveHighlight(null);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = Math.min(440, vw - 32);
    const centerLeft = Math.max(VIEWPORT_MARGIN, Math.round((vw - cardW) / 2));
    const centerTop = Math.max(HEADER_SAFE_TOP, Math.round(vh * 0.16));

    if (externalOpenRequest.kind === 'session') {
      const s = externalOpenRequest.session;
      const restoredTurns: QaTurnItem[] = s.turns.map((t, i) => ({
        id: ++qaTurnSeqRef.current + i,
        question: t.question,
        answer: t.answer,
        reasoning: t.reasoning ?? '',
        status: t.status,
        durationMs: t.durationMs,
      }));
      qaSessionMetaRef.current = {
        id: s.id,
        createdAt: s.createdAt,
        route: s.route,
        pageTitle: s.pageTitle,
      };
      hasManualPosRef.current = true;
      setCoords({ left: centerLeft, top: centerTop, placement: 'bottom' });
      setSnapshot({
        id: ++selectionSeqRef.current,
        selectedText: s.selectedText,
        contextSnippet: s.contextSnippet,
        highlightAnchor: null,
        rect: { top: centerTop, bottom: centerTop + 20, left: centerLeft, right: centerLeft + cardW, width: cardW, height: 20 },
        placement: 'bottom',
      });
      setActiveMode('explain');
      setView('card');
      setQaTurns(restoredTurns);
      setQuestionDraft('');
      setTranslateResult(EMPTY_TRANSLATE_STATE);
      setOpenReasoningIds({});
    } else {
      const h = externalOpenRequest.highlight;
      qaSessionMetaRef.current = {
        id: createId('qa'),
        createdAt: Date.now(),
        route: h.route,
        pageTitle: h.pageTitle,
      };
      hasManualPosRef.current = true;
      setCoords({ left: centerLeft, top: centerTop, placement: 'bottom' });
      setSnapshot({
        id: ++selectionSeqRef.current,
        selectedText: h.exact,
        contextSnippet: `${h.prefix}${h.exact}${h.suffix}`.trim(),
        highlightAnchor: null,
        rect: { top: centerTop, bottom: centerTop + 20, left: centerLeft, right: centerLeft + cardW, width: cardW, height: 20 },
        placement: 'bottom',
      });
      setActiveMode('explain');
      setView('card');
      setQaTurns([]);
      setQuestionDraft('');
      setTranslateResult(EMPTY_TRANSLATE_STATE);
      setOpenReasoningIds({});
    }

    onConsumeExternalOpenRequest();
  }, [externalOpenRequest, onConsumeExternalOpenRequest, abortStream]);

  // Cleanup any in-flight request on unmount
  React.useEffect(() => {
    return () => abortStream();
  }, [abortStream]);

  // Auto-focus question input whenever switching into Q&A card view
  React.useEffect(() => {
    if (view === 'card' && activeMode === 'explain' && snapshot) {
      const id = window.setTimeout(() => {
        questionInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [view, activeMode, snapshot]);

  // Keep Q&A thread scrolled to latest token during streaming
  React.useEffect(() => {
    if (activeMode !== 'explain' || qaTurns.length === 0) return;
    const el = qaScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [activeMode, qaTurns]);

  const persistQaSession = React.useCallback(
    (targetSnapshot: SelectionSnapshot, turns: QaTurnItem[]) => {
      const completedTurns: SavedQaTurn[] = turns
        .filter((t) => (t.status === 'done' || t.status === 'stopped') && t.answer.trim())
        .map((t) => ({
          id: t.id,
          question: t.question,
          answer: t.answer,
          reasoning: t.reasoning || undefined,
          durationMs: t.durationMs,
          status: t.status === 'stopped' ? 'stopped' : 'done',
        }));

      if (completedTurns.length === 0) return;

      if (!qaSessionMetaRef.current) {
        qaSessionMetaRef.current = {
          id: createId('qa'),
          createdAt: Date.now(),
          route,
          pageTitle,
        };
      }

      const meta = qaSessionMetaRef.current;
      upsertQaHistorySession({
        id: meta.id,
        route: meta.route,
        pageTitle: meta.pageTitle,
        selectedText: targetSnapshot.selectedText,
        contextSnippet: targetSnapshot.contextSnippet,
        turns: completedTurns,
        createdAt: meta.createdAt,
        updatedAt: Date.now(),
      });
    },
    [route, pageTitle],
  );

  const runTranslateRequest = React.useCallback(
    async (targetSnapshot: SelectionSnapshot) => {
      abortStream();
      const canProceed = Boolean(config.apiKey.trim()) || localProxyReady;

      if (!canProceed) {
        setTranslateResult({
          status: 'error',
          content: '',
          reasoning: '',
          errorCode: 'MISSING_API_KEY',
          errorMessage: '尚未配置 DeepSeek 密钥，请先在页面右上角完成配置。',
        });
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      const myReqId = ++requestSeqRef.current;

      setCopiedId(null);
      setTranslateResult({
        status: 'streaming',
        content: '',
        reasoning: '',
      });

      try {
        const res = await streamDeepSeekSelection({
          mode: 'translate',
          selectedText: targetSnapshot.selectedText,
          contextSnippet: targetSnapshot.contextSnippet,
          pageTitle,
          config,
          signal: controller.signal,
          onChunk: (_delta, fullText) => {
            if (requestSeqRef.current !== myReqId) return;
            setTranslateResult((prev) => ({
              ...prev,
              status: 'streaming',
              content: fullText,
            }));
          },
          onReasoningChunk: (_delta, fullReasoning) => {
            if (requestSeqRef.current !== myReqId) return;
            setTranslateResult((prev) => ({
              ...prev,
              status: 'streaming',
              reasoning: fullReasoning,
            }));
          },
        });

        if (requestSeqRef.current !== myReqId) return;
        setTranslateResult({
          status: 'done',
          content: res.content,
          reasoning: res.reasoning,
          durationMs: res.durationMs,
        });
      } catch (err) {
        if (requestSeqRef.current !== myReqId) return;

        if (err instanceof DeepSeekApiError && err.code === 'ABORTED') {
          setTranslateResult((prev) =>
            prev.content || prev.reasoning
              ? { ...prev, status: 'stopped' }
              : EMPTY_TRANSLATE_STATE,
          );
          return;
        }

        const code: DeepSeekErrorCode =
          err instanceof DeepSeekApiError ? err.code : 'NETWORK';
        const message =
          err instanceof Error ? err.message : '请求失败，请稍后重试。';

        setTranslateResult((prev) => ({
          ...prev,
          status: 'error',
          errorCode: code,
          errorMessage: message,
        }));
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [abortStream, config, localProxyReady, pageTitle],
  );

  const runQaTurn = React.useCallback(
    async (
      targetSnapshot: SelectionSnapshot,
      rawQuestion: string,
      priorTurns: QaTurnItem[],
    ) => {
      abortStream();
      const question = rawQuestion.trim() || '请简明清晰地解释这段内容';
      const turnId = ++qaTurnSeqRef.current;

      const canProceed = Boolean(config.apiKey.trim()) || localProxyReady;
      if (!canProceed) {
        setQaTurns([
          ...priorTurns,
          {
            id: turnId,
            question,
            answer: '',
            reasoning: '',
            status: 'error',
            errorMessage: '尚未配置 DeepSeek 密钥，请先在页面右上角完成配置。',
          },
        ]);
        return;
      }

      const history: DeepSeekChatTurn[] = [];
      for (const turn of priorTurns) {
        if ((turn.status === 'done' || turn.status === 'stopped') && turn.answer.trim()) {
          history.push({ role: 'user', content: turn.question });
          history.push({ role: 'assistant', content: turn.answer });
        }
      }

      const controller = new AbortController();
      abortRef.current = controller;
      const myReqId = ++requestSeqRef.current;

      setCopiedId(null);
      const initialTurns: QaTurnItem[] = [
        ...priorTurns,
        {
          id: turnId,
          question,
          answer: '',
          reasoning: '',
          status: 'streaming',
        },
      ];
      setQaTurns(initialTurns);

      try {
        const res = await streamDeepSeekSelection({
          mode: 'explain',
          selectedText: targetSnapshot.selectedText,
          userQuestion: question,
          history,
          contextSnippet: targetSnapshot.contextSnippet,
          pageTitle: qaSessionMetaRef.current?.pageTitle ?? pageTitle,
          config,
          signal: controller.signal,
          onChunk: (_delta, fullText) => {
            if (requestSeqRef.current !== myReqId) return;
            setQaTurns((prev) =>
              prev.map((t) =>
                t.id === turnId
                  ? { ...t, status: 'streaming', answer: fullText }
                  : t,
              ),
            );
          },
          onReasoningChunk: (_delta, fullReasoning) => {
            if (requestSeqRef.current !== myReqId) return;
            setQaTurns((prev) =>
              prev.map((t) =>
                t.id === turnId
                  ? { ...t, status: 'streaming', reasoning: fullReasoning }
                  : t,
              ),
            );
          },
        });

        if (requestSeqRef.current !== myReqId) return;
        const completed: QaTurnItem[] = initialTurns.map((t) =>
          t.id === turnId
            ? {
                ...t,
                status: 'done',
                answer: res.content,
                reasoning: res.reasoning,
                durationMs: res.durationMs,
              }
            : t,
        );
        setQaTurns(completed);
        persistQaSession(targetSnapshot, completed);
      } catch (err) {
        if (requestSeqRef.current !== myReqId) return;

        if (err instanceof DeepSeekApiError && err.code === 'ABORTED') {
          let stoppedSnapshot: QaTurnItem[] = [];
          setQaTurns((prev) => {
            stoppedSnapshot = prev.map((t) =>
              t.id === turnId
                ? {
                    ...t,
                    status: 'stopped',
                    answer: t.answer || '已停止生成。',
                  }
                : t,
            );
            return stoppedSnapshot;
          });
          if (stoppedSnapshot.length > 0) {
            persistQaSession(targetSnapshot, stoppedSnapshot);
          }
          return;
        }

        const message =
          err instanceof Error ? err.message : '请求失败，请稍后重试。';
        setQaTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? { ...t, status: 'error', errorMessage: message }
              : t,
          ),
        );
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [abortStream, config, localProxyReady, pageTitle, persistQaSession],
  );

  // Listen for document text selections (`mouseup`, `keyup`, `touchend`) and clicks on existing highlights
  React.useEffect(() => {
    let rafId = 0;

    const scheduleEvaluation = (event: Event) => {
      if (dragSessionRef.current || performance.now() < suppressSelectionUntilRef.current) {
        return;
      }
      const targetEl = nodeToElement(event.target as Node | null);
      if (targetEl?.closest('[data-selection-ai-ui], [role="dialog"]')) {
        return;
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const next = readSelectionSnapshot(++selectionSeqRef.current);
        if (next) {
          abortStream();
          hasManualPosRef.current = false;
          dragSessionRef.current = null;
          qaSessionMetaRef.current = null;
          setIsDragging(false);
          setActiveHighlight(null);
          setSnapshot(next);
          setView('pill');
          setQaTurns([]);
          setQuestionDraft('');
          setTranslateResult(EMPTY_TRANSLATE_STATE);
          setOpenReasoningIds({});
          setCopiedId(null);
          return;
        }

        // If no text was selected, check whether user clicked an existing fluorescent highlight
        if (event.type === 'mouseup' && targetEl) {
          const hlEl = targetEl.closest('[data-qi-hl-id]');
          const hlId = hlEl?.getAttribute('data-qi-hl-id');
          if (hlEl && hlId) {
            const record = routeHighlightsRef.current.find((h) => h.id === hlId);
            if (record) {
              const rect = hlEl.getBoundingClientRect();
              setSnapshot(null);
              setActiveHighlight({
                record,
                rect: {
                  top: rect.top,
                  bottom: rect.bottom,
                  left: rect.left,
                  right: rect.right,
                  width: rect.width,
                  height: rect.height,
                },
                placement: rect.top > HEADER_SAFE_TOP ? 'top' : 'bottom',
              });
              return;
            }
          }
        }

        if (viewRef.current === 'pill' && snapshotRef.current) {
          setSnapshot(null);
        }
      });
    };

    const handlePointerDown = (event: PointerEvent) => {
      const targetEl = nodeToElement(event.target as Node | null);
      if (targetEl?.closest('[data-selection-ai-ui], [role="dialog"]')) {
        return;
      }
      if (activeHighlightRef.current && !targetEl?.closest('[data-qi-hl-id]')) {
        setActiveHighlight(null);
      }
      if (snapshotRef.current) {
        dismissAll();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (!snapshotRef.current && !activeHighlightRef.current) return;
      if (document.querySelector('[role="dialog"]')) return;
      event.preventDefault();
      dismissAll();
    };

    document.addEventListener('mouseup', scheduleEvaluation);
    document.addEventListener('keyup', scheduleEvaluation);
    document.addEventListener('touchend', scheduleEvaluation);
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mouseup', scheduleEvaluation);
      document.removeEventListener('keyup', scheduleEvaluation);
      document.removeEventListener('touchend', scheduleEvaluation);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [abortStream, dismissAll]);

  // Dismiss idle pill or highlight action popover if user scrolls
  React.useEffect(() => {
    if ((!snapshot || view !== 'pill') && !activeHighlight) return;

    const handleScroll = () => {
      if (viewRef.current === 'pill') setSnapshot(null);
      setActiveHighlight(null);
    };

    window.addEventListener('scroll', handleScroll, true);
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, [snapshot, view, activeHighlight]);

  // Position floating pill / card cleanly inside viewport
  React.useLayoutEffect(() => {
    if (!snapshot) return;

    const updatePosition = () => {
      if (view === 'card' && hasManualPosRef.current) {
        const clamped = clampManualPosition(coordsRef.current.left, coordsRef.current.top);
        setCoords((prev) =>
          Math.abs(prev.left - clamped.left) < 0.5 && Math.abs(prev.top - clamped.top) < 0.5
            ? prev
            : { ...prev, left: clamped.left, top: clamped.top },
        );
        return;
      }

      const el = surfaceRef.current;
      const fallbackWidth = view === 'card' ? Math.min(440, window.innerWidth - 24) : 258;
      const fallbackHeight = view === 'card' ? 300 : 42;
      const width = el ? el.offsetWidth || fallbackWidth : fallbackWidth;
      const height = el ? el.offsetHeight || fallbackHeight : fallbackHeight;
      const next = computeClampedPosition(snapshot, width, height);
      setCoords((prev) =>
        Math.abs(prev.left - next.left) < 0.5 &&
        Math.abs(prev.top - next.top) < 0.5 &&
        prev.placement === next.placement
          ? prev
          : next,
      );
    };

    updatePosition();

    const el = surfaceRef.current;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updatePosition) : null;
    if (el && ro) ro.observe(el);
    window.addEventListener('resize', updatePosition);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updatePosition);
    };
  }, [snapshot, view, clampManualPosition]);

  // Position highlight click popover cleanly inside viewport
  React.useLayoutEffect(() => {
    if (!activeHighlight) return;
    const el = hlSurfaceRef.current;
    const width = el?.offsetWidth || 284;
    const height = el?.offsetHeight || 42;
    setHlCoords(computeClampedPosition(activeHighlight, width, height));
  }, [activeHighlight]);

  // Global window pointer listeners during drag
  React.useEffect(() => {
    if (!isDragging) return;

    const handleMove = (event: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || session.pointerId !== event.pointerId) return;
      const nextLeft = session.originLeft + (event.clientX - session.startX);
      const nextTop = session.originTop + (event.clientY - session.startY);
      const clamped = clampManualPosition(nextLeft, nextTop);
      setCoords((prev) =>
        Math.abs(prev.left - clamped.left) < 0.5 && Math.abs(prev.top - clamped.top) < 0.5
          ? prev
          : { ...prev, left: clamped.left, top: clamped.top },
      );
    };

    const handleEnd = (event: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session || session.pointerId !== event.pointerId) return;
      dragSessionRef.current = null;
      suppressSelectionUntilRef.current = performance.now() + 180;
      setIsDragging(false);
    };

    const handleBlur = () => {
      dragSessionRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleEnd);
    window.addEventListener('pointercancel', handleEnd);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleEnd);
      window.removeEventListener('pointercancel', handleEnd);
      window.removeEventListener('blur', handleBlur);
    };
  }, [isDragging, clampManualPosition]);

  const handleHeaderPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, input, textarea, a, [role="tab"]')) {
      return;
    }
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // fallback to window listeners
    }
    hasManualPosRef.current = true;
    dragSessionRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: coordsRef.current.left,
      originTop: coordsRef.current.top,
    };
    setIsDragging(true);
  };

  const handleHeaderDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, input, textarea, a, [role="tab"]')) return;
    if (!snapshot) return;
    hasManualPosRef.current = false;
    const el = surfaceRef.current;
    const width = el?.offsetWidth || Math.min(440, window.innerWidth - 24);
    const height = el?.offsetHeight || 300;
    setCoords(computeClampedPosition(snapshot, width, height));
  };

  const handleApplyHighlight = (color: HighlightColor = 'blue') => {
    if (!snapshot?.highlightAnchor) {
      toast.info('当前选中区域暂不支持荧光标注（交互实验区除外）');
      return;
    }
    const anchor = snapshot.highlightAnchor;
    addHighlightRecord({
      id: createId('hl'),
      route,
      pageTitle,
      color,
      exact: anchor.exact,
      canonicalText: anchor.canonicalText,
      startOffset: anchor.startOffset,
      endOffset: anchor.endOffset,
      prefix: anchor.prefix,
      suffix: anchor.suffix,
      createdAt: Date.now(),
    });
    window.getSelection()?.removeAllRanges();
    clearSelectedMathMarks();
    setSnapshot(null);
  };

  const handleOpenMode = (mode: SelectionActionMode) => {
    if (!snapshot) return;
    setActiveMode(mode);
    setView('card');
    setCopiedId(null);

    if (mode === 'translate') {
      if (translateResult.status === 'done' && translateResult.content) return;
      if (translateResult.status === 'streaming') return;
      void runTranslateRequest(snapshot);
    }
  };

  const handleOpenModeFromHighlight = (mode: SelectionActionMode) => {
    if (!activeHighlight) return;
    const rec = activeHighlight.record;
    const nextSnap: SelectionSnapshot = {
      id: ++selectionSeqRef.current,
      selectedText: rec.exact,
      contextSnippet: `${rec.prefix}${rec.exact}${rec.suffix}`.trim(),
      highlightAnchor: null,
      rect: activeHighlight.rect,
      placement: activeHighlight.placement,
    };
    qaSessionMetaRef.current = {
      id: createId('qa'),
      createdAt: Date.now(),
      route: rec.route,
      pageTitle: rec.pageTitle,
    };
    setActiveHighlight(null);
    setSnapshot(nextSnap);
    setActiveMode(mode);
    setView('card');
    setQaTurns([]);
    setQuestionDraft('');
    setTranslateResult(EMPTY_TRANSLATE_STATE);
    if (mode === 'translate') {
      void runTranslateRequest(nextSnap);
    }
  };

  const handleQaSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!snapshot) return;
    if (qaTurns.some((t) => t.status === 'streaming')) return;
    const q = questionDraft.trim();
    if (!q && qaTurns.length > 0) return;
    setQuestionDraft('');
    void runQaTurn(snapshot, q, qaTurnsRef.current);
  };

  const handleRetryQaTurn = (turnIndex: number) => {
    if (!snapshot) return;
    const target = qaTurns[turnIndex];
    if (!target) return;
    const prior = qaTurns.slice(0, turnIndex);
    void runQaTurn(snapshot, target.question, prior);
  };

  const handleCopyText = async (id: string, text: string) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    try {
      await navigator.clipboard.writeText(cleaned);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = cleaned;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiedId(id);
        window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
      } finally {
        ta.remove();
      }
    }
  };

  if (typeof document === 'undefined') return null;

  const isQaStreaming = qaTurns.some((t) => t.status === 'streaming');
  const hasMathInQuote = Boolean(snapshot?.selectedText.includes('$'));

  return createPortal(
    <div
      data-selection-ai-ui=""
      className="qi-screen-only pointer-events-none fixed inset-0 z-40"
    >
      <AnimatePresence mode="wait">
        {/* 1. Floating Selection Pill: 问答 | 翻译 | 标注 */}
        {snapshot && view === 'pill' && (
          <motion.div
            key={`pill-${snapshot.id}`}
            ref={surfaceRef}
            role="toolbar"
            aria-label="划词工具栏"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: coords.placement === 'top' ? 4 : -4,
                  }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: coords.placement === 'top' ? 3 : -3,
                  }
            }
            transition={reducedMotion ? QI_REDUCED : { duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: coords.left, top: coords.top }}
            className="pointer-events-auto fixed flex items-center gap-0.5 rounded-full frost-thick p-1 ring-1 ring-inset ring-border shade-4"
          >
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleOpenMode('explain')}
              className="group inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] leading-none font-semibold text-foreground transition-[background-color,color,transform] duration-150 select-none hover:bg-violet-500/[0.12] active:scale-[0.97] dark:hover:bg-violet-400/[0.18]"
            >
              <MessageSquareText
                trigger="none"
                className="size-[15px] shrink-0 translate-y-[-0.5px] transition-colors duration-150 group-hover:text-violet-600 dark:group-hover:text-violet-300"
                aria-hidden="true"
              />
              <span className="leading-none">问答</span>
            </button>

            <span
              aria-hidden="true"
              className="mx-0.5 h-3.5 w-px shrink-0 bg-foreground/12"
            />

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleOpenMode('translate')}
              className="group inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] leading-none font-semibold text-foreground transition-[background-color,color,transform] duration-150 select-none hover:bg-emerald-500/[0.12] active:scale-[0.97] dark:hover:bg-emerald-400/[0.18]"
            >
              <Globe
                trigger="none"
                className="size-3.5 shrink-0 translate-y-[-0.5px] transition-colors duration-150 group-hover:text-emerald-600 dark:group-hover:text-emerald-300"
                aria-hidden="true"
              />
              <span className="leading-none">翻译</span>
            </button>

            {snapshot.highlightAnchor && (
              <>
                <span
                  aria-hidden="true"
                  className="mx-0.5 h-3.5 w-px shrink-0 bg-foreground/12"
                />
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleApplyHighlight('blue')}
                  className="group inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] leading-none font-semibold text-foreground transition-[background-color,color,transform] duration-150 select-none hover:bg-blue-500/[0.12] active:scale-[0.97] dark:hover:bg-blue-400/[0.18]"
                >
                  <Highlighter
                    trigger="none"
                    className="size-3.5 shrink-0 translate-y-[-0.5px] transition-colors duration-150 group-hover:text-blue-600 dark:group-hover:text-blue-300"
                    aria-hidden="true"
                  />
                  <span className="leading-none">标注</span>
                </button>
              </>
            )}
          </motion.div>
        )}

        {/* 2. Floating Action Pill when clicking an existing fluorescent highlight */}
        {!snapshot && activeHighlight && (
          <motion.div
            key={`hl-${activeHighlight.record.id}`}
            ref={hlSurfaceRef}
            role="toolbar"
            aria-label="荧光标注操作"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: hlCoords.placement === 'top' ? 4 : -4,
                  }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={reducedMotion ? QI_REDUCED : { duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: hlCoords.left, top: hlCoords.top }}
            className="pointer-events-auto fixed flex items-center gap-1 rounded-full frost-thick px-2 py-1 ring-1 ring-inset ring-border shade-4"
          >
            {/* Highlighter color selector: active color indicated by crisp white circular check icon */}
            <div className="flex items-center gap-1.5 px-1" role="group" aria-label="切换荧光笔颜色">
              {HIGHLIGHT_COLORS.map((c) => {
                const isSelected = activeHighlight.record.color === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`切换为${c.label}色`}
                    aria-pressed={isSelected}
                    title={`${c.label}色荧光笔`}
                    onClick={() => {
                      updateHighlightColor(activeHighlight.record.id, c.id);
                      setActiveHighlight((prev) =>
                        prev
                          ? { ...prev, record: { ...prev.record, color: c.id } }
                          : null,
                      );
                    }}
                    className={cn(
                      'inline-flex h-5 w-6 items-center justify-center rounded-[6px] ring-1 ring-inset transition-transform duration-150 hover:scale-105',
                      c.swatchClass,
                    )}
                  >
                    {isSelected && (
                      <CircleCheck
                        trigger="none"
                        className="size-3.5 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-foreground/15" />

            <button
              type="button"
              onClick={() => handleOpenModeFromHighlight('explain')}
              className="group inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12px] leading-none font-semibold text-foreground transition-colors duration-150 hover:bg-violet-500/[0.12] dark:hover:bg-violet-400/[0.18]"
            >
              <MessageSquareText
                trigger="none"
                className="size-3.5 shrink-0 transition-colors duration-150 group-hover:text-violet-600 dark:group-hover:text-violet-300"
                aria-hidden="true"
              />
              <span>问答</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenModeFromHighlight('translate')}
              className="group inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12px] leading-none font-semibold text-foreground transition-colors duration-150 hover:bg-emerald-500/[0.12] dark:hover:bg-emerald-400/[0.18]"
            >
              <Globe
                trigger="none"
                className="size-3.5 shrink-0 transition-colors duration-150 group-hover:text-emerald-600 dark:group-hover:text-emerald-300"
                aria-hidden="true"
              />
              <span>翻译</span>
            </button>

            <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-foreground/15" />

            <button
              type="button"
              aria-label="取消标注"
              title="取消标注"
              onClick={() => {
                deleteHighlightRecord(activeHighlight.record.id);
                setActiveHighlight(null);
              }}
              className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-(--qi-danger-bg) hover:text-(--qi-danger)"
            >
              <Trash trigger="none" className="size-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}

        {/* 3. Draggable Q&A / Translate Floating Card */}
        {snapshot && view === 'card' && (
          <motion.div
            key={`card-${snapshot.id}`}
            ref={surfaceRef}
            role="region"
            aria-label="划词问答与翻译"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: coords.placement === 'top' ? 8 : -8,
                    scale: 0.96,
                  }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 6,
                    scale: 0.96,
                  }
            }
            transition={reducedMotion ? QI_REDUCED : QI_SPRING.fluid}
            style={{ left: coords.left, top: coords.top }}
            className="pointer-events-auto fixed flex max-h-[min(540px,calc(100vh-32px))] w-[min(440px,calc(100vw-24px))] flex-col overflow-hidden rounded-[24px] frost-thick ring-1 ring-inset ring-border shade-4"
          >
            {/* Draggable Header Bar */}
            <div
              onPointerDown={handleHeaderPointerDown}
              onDoubleClick={handleHeaderDoubleClick}
              title="按住标题栏可拖拽移动，双击还原位置"
              className={cn(
                'flex shrink-0 touch-none items-center justify-between gap-2 border-b border-border px-3.5 py-2.5 select-none',
                isDragging ? 'cursor-grabbing' : 'cursor-grab',
              )}
            >
              <div
                role="tablist"
                aria-label="切换划词功能"
                className="relative inline-flex h-8 items-center rounded-full bg-foreground/[0.05] p-0.5 dark:bg-white/[0.07]"
              >
                {(
                  [
                    { id: 'explain', label: '问答', icon: MessageSquareText },
                    { id: 'translate', label: '翻译', icon: Globe },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = activeMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleOpenMode(item.id)}
                      className={cn(
                        'relative inline-flex h-7 items-center justify-center gap-1.5 rounded-full px-3 text-[12.5px] leading-none font-semibold transition-colors select-none',
                        active
                          ? 'text-foreground'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="selection-ai-mode-pill"
                          transition={reducedMotion ? QI_REDUCED : QI_SPRING.snappy}
                          className="absolute inset-0 rounded-full bg-background ring-1 ring-inset ring-border shade-1 dark:bg-(--qi-wash-strong)"
                        />
                      )}
                      <Icon
                        className={cn(
                          'relative z-10 shrink-0 translate-y-[-0.5px]',
                          item.id === 'explain' ? 'size-[15px]' : 'size-3.5',
                        )}
                        aria-hidden="true"
                      />
                      <span className="relative z-10 leading-none">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onOpenHistory('qa')}
                  aria-label="查看问答历史记录"
                  title="查看问答历史记录"
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground"
                >
                  <History className="size-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={dismissAll}
                  aria-label="关闭划词面板"
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quoted Selection Chip */}
            <div className="shrink-0 px-3.5 pt-3">
              <div className="flex items-start gap-2 rounded-xl bg-(--qi-wash) px-3 py-2 ring-1 ring-inset ring-border">
                <Quote className="mt-0.5 size-3 shrink-0 text-(--qi-ink-4)" aria-hidden="true" />
                <div className="line-clamp-2 min-w-0 flex-1 break-words text-[12.5px] leading-[1.55] text-(--qi-ink-2)">
                  {hasMathInQuote ? (
                    <RichMarkdownMath content={snapshot.selectedText} inlineOnly />
                  ) : (
                    snapshot.selectedText
                  )}
                </div>
              </div>
            </div>

            {activeMode === 'explain' ? (
              <>
                {/* Q&A Conversation Area */}
                {qaTurns.length > 0 && (
                  <div
                    ref={qaScrollRef}
                    className="min-h-0 flex-1 overflow-y-auto px-4 py-3.5"
                  >
                    <div className="flex flex-col gap-4">
                      {qaTurns.map((turn, idx) => {
                        const rKey = `qa-${turn.id}`;
                        const rOpen = Boolean(openReasoningIds[rKey]);
                        return (
                          <div key={turn.id} className="flex flex-col gap-2.5">
                            <div className="flex justify-end">
                              <div className="max-w-[88%] rounded-2xl bg-(--qi-wash-strong) px-3.5 py-2 text-[13px] leading-[1.6] text-foreground ring-1 ring-inset ring-border">
                                {turn.question}
                              </div>
                            </div>

                            {turn.status === 'error' ? (
                              <div
                                role="alert"
                                className="flex flex-col gap-2.5 rounded-2xl bg-(--qi-wash) p-3.5 ring-1 ring-inset ring-(--qi-danger)/30"
                              >
                                <div className="flex items-start gap-2">
                                  <CircleAlert
                                    className="mt-0.5 size-4 shrink-0 text-(--qi-danger)"
                                    aria-hidden="true"
                                  />
                                  <p className="m-0 text-[12.5px] leading-relaxed text-(--qi-ink-2)">
                                    {turn.errorMessage || '请求失败，请重试。'}
                                  </p>
                                </div>
                                <div>
                                  <button
                                    type="button"
                                    onClick={() => handleRetryQaTurn(idx)}
                                    className="inline-flex h-7 items-center gap-1.5 rounded-full bg-(--qi-accent) px-3 text-[12px] font-semibold text-(--qi-on-accent) transition-transform active:scale-[0.97]"
                                  >
                                    <RotateCw className="size-3" aria-hidden="true" />
                                    <span>重试</span>
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col gap-2">
                                {turn.reasoning && (
                                  <div className="overflow-hidden rounded-xl bg-(--qi-wash) ring-1 ring-inset ring-border">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenReasoningIds((prev) => ({
                                          ...prev,
                                          [rKey]: !prev[rKey],
                                        }))
                                      }
                                      aria-expanded={rOpen}
                                      className="flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-[12px] font-medium text-(--qi-ink-3) transition-colors hover:text-foreground"
                                    >
                                      <span className="inline-flex items-center gap-1.5">
                                        <ChevronRight
                                          className={cn(
                                            'size-3.5 shrink-0 transition-transform duration-200',
                                            rOpen && 'rotate-90',
                                          )}
                                          aria-hidden="true"
                                        />
                                        <span>
                                          {turn.status === 'streaming' && !turn.answer
                                            ? '思考中…'
                                            : '思考过程'}
                                        </span>
                                      </span>
                                    </button>
                                    {rOpen && (
                                      <div className="max-h-36 overflow-y-auto border-t border-border px-3 py-2 text-[12px] leading-[1.6] whitespace-pre-wrap text-(--qi-ink-3)">
                                        {turn.reasoning}
                                      </div>
                                    )}
                                  </div>
                                )}

                                {turn.status === 'streaming' && !turn.answer && !turn.reasoning && (
                                  <div className="space-y-2 py-1">
                                    <div className="h-3 w-4/5 animate-pulse rounded-full bg-foreground/[0.06]" />
                                    <div className="h-3 w-full animate-pulse rounded-full bg-foreground/[0.05]" />
                                    <div className="h-3 w-3/5 animate-pulse rounded-full bg-foreground/[0.04]" />
                                  </div>
                                )}

                                {turn.answer && (
                                  <RichMarkdownMath
                                    content={turn.answer}
                                    streaming={turn.status === 'streaming'}
                                  />
                                )}

                                {(turn.status === 'done' || turn.status === 'stopped') &&
                                  turn.answer && (
                                    <div className="flex items-center justify-between gap-2 pt-0.5 text-[11.5px] text-muted-foreground">
                                      <span className="font-mono tabular-nums">
                                        {turn.durationMs
                                          ? `${(turn.durationMs / 1000).toFixed(1)}s · 已存入记录`
                                          : '已存入记录'}
                                      </span>
                                      <div className="flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          onClick={() => void handleCopyText(rKey, turn.answer)}
                                          className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
                                        >
                                          {copiedId === rKey ? (
                                            <>
                                              <Check
                                                className="size-3 text-(--qi-success)"
                                                aria-hidden="true"
                                              />
                                              <span>已复制</span>
                                            </>
                                          ) : (
                                            <>
                                              <Copy className="size-3" aria-hidden="true" />
                                              <span>复制</span>
                                            </>
                                          )}
                                        </button>
                                        <button
                                          type="button"
                                          disabled={isQaStreaming}
                                          onClick={() => handleRetryQaTurn(idx)}
                                          className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground disabled:opacity-40"
                                        >
                                          <RotateCw className="size-3" aria-hidden="true" />
                                          <span>重试</span>
                                        </button>
                                      </div>
                                    </div>
                                  )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Q&A Input Bar */}
                <form
                  onSubmit={handleQaSubmit}
                  className={cn(
                    'flex shrink-0 items-center gap-2 px-3.5 py-3',
                    qaTurns.length > 0 && 'border-t border-border',
                  )}
                >
                  <input
                    ref={questionInputRef}
                    type="text"
                    value={questionDraft}
                    onChange={(e) => setQuestionDraft(e.target.value)}
                    onCompositionStart={() => {
                      isComposingRef.current = true;
                    }}
                    onCompositionEnd={() => {
                      isComposingRef.current = false;
                    }}
                    onKeyDown={(e) => {
                      if (
                        e.key === 'Enter' &&
                        (isComposingRef.current || e.nativeEvent.isComposing)
                      ) {
                        e.preventDefault();
                      }
                    }}
                    placeholder={
                      qaTurns.length === 0
                        ? '针对选中内容提问（回车发送，留空直接解析）'
                        : '继续追问…'
                    }
                    aria-label="输入关于选中内容的问题"
                    disabled={isQaStreaming}
                    className="h-9 min-w-0 flex-1 rounded-full border border-(--qi-control-border)/45 bg-background/85 px-3.5 text-[13px] text-foreground placeholder:text-muted-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-foreground/60 focus-visible:ring-2 focus-visible:ring-(--qi-focus)/30 disabled:opacity-60"
                  />
                  {isQaStreaming ? (
                    <button
                      type="button"
                      onClick={abortStream}
                      aria-label="停止生成"
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-(--qi-wash-strong) text-foreground ring-1 ring-inset ring-border transition-transform active:scale-[0.95]"
                    >
                      <Pause className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={qaTurns.length > 0 && !questionDraft.trim()}
                      aria-label="发送问题"
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-(--qi-accent) text-(--qi-on-accent) transition-[opacity,transform] active:scale-[0.95] disabled:opacity-40"
                    >
                      <Send className="size-3.5" aria-hidden="true" />
                    </button>
                  )}
                </form>
              </>
            ) : (
              <>
                {/* Translate Body */}
                <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3.5">
                  {translateResult.status === 'error' ? (
                    <div
                      role="alert"
                      className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-(--qi-danger)/30"
                    >
                      <div className="flex items-start gap-2.5">
                        <CircleAlert
                          className="mt-0.5 size-4 shrink-0 text-(--qi-danger)"
                          aria-hidden="true"
                        />
                        <p className="m-0 text-[12.5px] leading-relaxed text-(--qi-ink-2)">
                          {translateResult.errorMessage || '请求失败，请重试。'}
                        </p>
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={() => void runTranslateRequest(snapshot)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-(--qi-accent) px-3.5 text-[12.5px] font-semibold text-(--qi-on-accent) transition-transform active:scale-[0.97]"
                        >
                          <RotateCw className="size-3.5" aria-hidden="true" />
                          <span>重试</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {translateResult.reasoning && (
                        <div className="overflow-hidden rounded-xl bg-(--qi-wash) ring-1 ring-inset ring-border">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenReasoningIds((prev) => ({
                                ...prev,
                                translate: !prev.translate,
                              }))
                            }
                            aria-expanded={Boolean(openReasoningIds.translate)}
                            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12px] font-medium text-(--qi-ink-3) transition-colors hover:text-foreground"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <ChevronRight
                                className={cn(
                                  'size-3.5 shrink-0 transition-transform duration-200',
                                  openReasoningIds.translate && 'rotate-90',
                                )}
                                aria-hidden="true"
                              />
                              <span>
                                {translateResult.status === 'streaming' &&
                                !translateResult.content
                                  ? '思考中…'
                                  : '思考过程'}
                              </span>
                            </span>
                          </button>
                          {openReasoningIds.translate && (
                            <div className="max-h-36 overflow-y-auto border-t border-border px-3 py-2 text-[12px] leading-[1.6] whitespace-pre-wrap text-(--qi-ink-3)">
                              {translateResult.reasoning}
                            </div>
                          )}
                        </div>
                      )}

                      {translateResult.status === 'streaming' &&
                        !translateResult.content &&
                        !translateResult.reasoning && (
                          <div className="space-y-2 py-1">
                            <div className="h-3 w-4/5 animate-pulse rounded-full bg-foreground/[0.06]" />
                            <div className="h-3 w-full animate-pulse rounded-full bg-foreground/[0.05]" />
                            <div className="h-3 w-3/5 animate-pulse rounded-full bg-foreground/[0.04]" />
                          </div>
                        )}

                      {translateResult.content && (
                        <RichMarkdownMath
                          content={translateResult.content}
                          streaming={translateResult.status === 'streaming'}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Translate Footer */}
                <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2 text-[12px] text-muted-foreground">
                    {translateResult.status === 'streaming' ? (
                      <>
                        <span className="truncate">生成中…</span>
                        <button
                          type="button"
                          onClick={abortStream}
                          className="inline-flex h-7 items-center gap-1 rounded-full bg-(--qi-wash-strong) px-2.5 text-[11.5px] font-medium text-foreground transition-colors hover:bg-foreground/12"
                        >
                          <Pause className="size-3" aria-hidden="true" />
                          <span>停止</span>
                        </button>
                      </>
                    ) : translateResult.status === 'done' ? (
                      <span className="truncate font-mono text-[11.5px] tabular-nums">
                        {translateResult.durationMs
                          ? `${(translateResult.durationMs / 1000).toFixed(1)}s`
                          : '完成'}
                      </span>
                    ) : translateResult.status === 'stopped' ? (
                      <span className="truncate">已停止</span>
                    ) : (
                      <span className="truncate">Esc</span>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      disabled={!translateResult.content}
                      onClick={() =>
                        void handleCopyText('translate', translateResult.content)
                      }
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-(--qi-wash) px-3 text-[12px] font-medium text-foreground ring-1 ring-inset ring-border transition-[background-color,transform] hover:bg-(--qi-wash-strong) active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                    >
                      {copiedId === 'translate' ? (
                        <>
                          <Check
                            className="size-3.5 text-(--qi-success)"
                            aria-hidden="true"
                          />
                          <span>已复制</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>复制</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={translateResult.status === 'streaming'}
                      onClick={() => void runTranslateRequest(snapshot)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-(--qi-wash) px-3 text-[12px] font-medium text-foreground ring-1 ring-inset ring-border transition-[background-color,transform] hover:bg-(--qi-wash-strong) active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                    >
                      <RotateCw className="size-3.5" aria-hidden="true" />
                      <span>重新生成</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
