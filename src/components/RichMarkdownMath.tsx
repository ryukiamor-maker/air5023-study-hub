import * as React from 'react';
import katex from 'katex';
import { cn } from '@/registry/qi/lib/cn';

function renderKatexSafe(tex: string, displayMode: boolean): string | null {
  const trimmed = tex.trim();
  if (!trimmed) return null;
  try {
    return katex.renderToString(trimmed, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return null;
  }
}

function KatexSpan({
  tex,
  displayMode = false,
}: {
  tex: string;
  displayMode?: boolean;
}) {
  const html = React.useMemo(
    () => renderKatexSafe(tex, displayMode),
    [tex, displayMode],
  );

  if (!html) {
    return (
      <code className="rounded bg-(--qi-wash-strong) px-1 py-0.5 font-mono text-[12px] text-(--qi-ink-3)">
        {tex}
      </code>
    );
  }

  if (displayMode) {
    return (
      <div
        data-tex={tex}
        className="qi-math-block my-2 overflow-x-auto rounded-xl bg-(--qi-wash) px-3.5 py-2.5 text-center ring-1 ring-inset ring-border"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      data-tex={tex}
      className="qi-math-inline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Find closing single `$` on the same line, skipping escaped `\$`. */
function findInlineDollarClose(text: string, startIndex: number): number {
  for (let i = startIndex; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\') {
      i += 1;
      continue;
    }
    if (ch === '\n') return -1;
    if (ch === '$') {
      if (text[i + 1] === '$') {
        i += 1;
        continue;
      }
      // Require non-whitespace right before closing `$` for clean math spans
      if (i > startIndex && text[i - 1] !== ' ' && text[i - 1] !== '\t') {
        return i;
      }
    }
  }
  return -1;
}

/** Find closing delimiter like `$$`, `\]`, `\)`, skipping escaped backslashes. */
function findDelimiterClose(text: string, startIndex: number, closeToken: string): number {
  for (let i = startIndex; i <= text.length - closeToken.length; i++) {
    if (text[i] === '\\' && !closeToken.startsWith('\\')) {
      i += 1;
      continue;
    }
    if (text.startsWith(closeToken, i)) {
      return i;
    }
  }
  return -1;
}

function isSafeHttpUrl(url: string): boolean {
  return /^https?:\/\/[^\s]+$/i.test(url.trim());
}

/**
 * Left-to-right inline Markdown + KaTeX tokenizer.
 * Consumes code & LaTeX spans before emphasis so subscripts (`_`) and stars (`*`) inside
 * formulas are never corrupted, and tolerates incomplete delimiters while streaming.
 */
function renderInlineNodes(
  input: string,
  streaming: boolean,
  keyPrefix: string,
  depth = 0,
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let plainBuffer = '';
  let idx = 0;
  let tokenId = 0;

  const flushPlain = () => {
    if (plainBuffer) {
      nodes.push(plainBuffer);
      plainBuffer = '';
    }
  };

  while (idx < input.length) {
    const ch = input[idx];

    // 1. Escaped punctuation (`\$`, `\*`, `\_`, `` \` ``)
    if (ch === '\\' && idx + 1 < input.length) {
      const next = input[idx + 1];

      // 1a. Inline LaTeX `\(...\)`
      if (next === '(') {
        const closeAt = findDelimiterClose(input, idx + 2, '\\)');
        if (closeAt !== -1) {
          flushPlain();
          const expr = input.slice(idx + 2, closeAt);
          nodes.push(<KatexSpan key={`${keyPrefix}-im-${tokenId++}`} tex={expr} />);
          idx = closeAt + 2;
          continue;
        }
        if (streaming) {
          flushPlain();
          nodes.push(
            <span
              key={`${keyPrefix}-pm-${tokenId++}`}
              className="font-mono text-[12px] text-(--qi-ink-3)"
            >
              {input.slice(idx + 2)}
            </span>,
          );
          idx = input.length;
          break;
        }
      }

      // 1b. Display LaTeX `\[...\]` embedded inline
      if (next === '[') {
        const closeAt = findDelimiterClose(input, idx + 2, '\\]');
        if (closeAt !== -1) {
          flushPlain();
          const expr = input.slice(idx + 2, closeAt);
          nodes.push(
            <KatexSpan key={`${keyPrefix}-dm-${tokenId++}`} tex={expr} displayMode />,
          );
          idx = closeAt + 2;
          continue;
        }
        if (streaming) {
          flushPlain();
          nodes.push(
            <span
              key={`${keyPrefix}-pdm-${tokenId++}`}
              className="font-mono text-[12px] text-(--qi-ink-3)"
            >
              {input.slice(idx + 2)}
            </span>,
          );
          idx = input.length;
          break;
        }
      }

      if (next === '$' || next === '*' || next === '_' || next === '`') {
        plainBuffer += next;
        idx += 2;
        continue;
      }
    }

    // 2. Inline code `` `...` ``
    if (ch === '`') {
      const closeAt = input.indexOf('`', idx + 1);
      if (closeAt !== -1 && closeAt > idx + 1) {
        flushPlain();
        nodes.push(
          <code
            key={`${keyPrefix}-c-${tokenId++}`}
            className="rounded-md bg-(--qi-wash-strong) px-1.5 py-0.5 font-mono text-[12px] text-foreground"
          >
            {input.slice(idx + 1, closeAt)}
          </code>,
        );
        idx = closeAt + 1;
        continue;
      }
    }

    // 3. Display math `$$...$$` embedded in a paragraph
    if (ch === '$' && input[idx + 1] === '$') {
      const closeAt = findDelimiterClose(input, idx + 2, '$$');
      if (closeAt !== -1) {
        flushPlain();
        const expr = input.slice(idx + 2, closeAt);
        nodes.push(
          <KatexSpan key={`${keyPrefix}-dd-${tokenId++}`} tex={expr} displayMode />,
        );
        idx = closeAt + 2;
        continue;
      }
      if (streaming) {
        flushPlain();
        nodes.push(
          <span
            key={`${keyPrefix}-pdd-${tokenId++}`}
            className="font-mono text-[12px] text-(--qi-ink-3)"
          >
            {input.slice(idx + 2)}
          </span>,
        );
        idx = input.length;
        break;
      }
    }

    // 4. Inline math `$...$`
    if (ch === '$' && input[idx + 1] !== '$' && input[idx + 1] !== ' ' && input[idx + 1] !== '\t') {
      const closeAt = findInlineDollarClose(input, idx + 1);
      if (closeAt !== -1) {
        const expr = input.slice(idx + 1, closeAt);
        if (expr.trim().length > 0) {
          flushPlain();
          nodes.push(<KatexSpan key={`${keyPrefix}-m-${tokenId++}`} tex={expr} />);
          idx = closeAt + 1;
          continue;
        }
      } else if (streaming && idx > input.length - 120) {
        // Incomplete streaming formula at tail of line — keep calm until closing `$` arrives
        flushPlain();
        nodes.push(
          <span
            key={`${keyPrefix}-pm-${tokenId++}`}
            className="font-mono text-[12px] text-(--qi-ink-3)"
          >
            {input.slice(idx)}
          </span>,
        );
        idx = input.length;
        break;
      }
    }

    // 5. Bold `**...**`
    if (depth < 3 && ch === '*' && input[idx + 1] === '*') {
      const closeAt = input.indexOf('**', idx + 2);
      if (closeAt !== -1 && closeAt > idx + 2) {
        flushPlain();
        const inner = input.slice(idx + 2, closeAt);
        nodes.push(
          <strong key={`${keyPrefix}-b-${tokenId++}`} className="font-semibold text-foreground">
            {renderInlineNodes(inner, streaming, `${keyPrefix}-b${tokenId}`, depth + 1)}
          </strong>,
        );
        idx = closeAt + 2;
        continue;
      }
    }

    // 6. Italic `*...*`
    if (
      depth < 3 &&
      ch === '*' &&
      input[idx + 1] !== '*' &&
      input[idx + 1] !== ' ' &&
      input[idx + 1] !== '\t'
    ) {
      const closeAt = input.indexOf('*', idx + 1);
      if (
        closeAt !== -1 &&
        closeAt > idx + 1 &&
        input[closeAt - 1] !== ' ' &&
        input[closeAt - 1] !== '\t'
      ) {
        flushPlain();
        const inner = input.slice(idx + 1, closeAt);
        nodes.push(
          <em key={`${keyPrefix}-i-${tokenId++}`} className="italic text-foreground/90">
            {renderInlineNodes(inner, streaming, `${keyPrefix}-i${tokenId}`, depth + 1)}
          </em>,
        );
        idx = closeAt + 1;
        continue;
      }
    }

    // 7. Markdown link `[label](https://...)`
    if (depth < 3 && ch === '[') {
      const closeBracket = input.indexOf(']', idx + 1);
      if (closeBracket !== -1 && input[closeBracket + 1] === '(') {
        const closeParen = input.indexOf(')', closeBracket + 2);
        if (closeParen !== -1) {
          const label = input.slice(idx + 1, closeBracket);
          const href = input.slice(closeBracket + 2, closeParen).trim();
          if (label && isSafeHttpUrl(href)) {
            flushPlain();
            nodes.push(
              <a
                key={`${keyPrefix}-a-${tokenId++}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline decoration-foreground/30 underline-offset-3 transition-colors hover:decoration-foreground"
              >
                {renderInlineNodes(label, streaming, `${keyPrefix}-a${tokenId}`, depth + 1)}
              </a>,
            );
            idx = closeParen + 1;
            continue;
          }
        }
      }
    }

    plainBuffer += ch;
    idx += 1;
  }

  flushPlain();
  return nodes;
}

type BlockNode =
  | { type: 'heading'; level: number; text: string }
  | { type: 'code'; lang: string; code: string; pending?: boolean }
  | { type: 'math'; tex: string; pending?: boolean }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: { num: string; text: string }[] }
  | { type: 'quote'; lines: string[] }
  | { type: 'hr' }
  | { type: 'paragraph'; lines: string[] };

const HEADING_RE = /^(#{1,4})\s+(.+?)\s*#*$/;
const FENCE_RE = /^```([a-zA-Z0-9_-]*)\s*$/;
const UL_RE = /^\s*[-*•]\s+(.+)$/;
const OL_RE = /^\s*(\d+)[.)]\s+(.+)$/;
const HR_RE = /^\s*(?:---|___|\*\*\*)\s*$/;
const QUOTE_RE = /^\s*>\s?(.*)$/;

function isBlockStarter(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return true;
  if (FENCE_RE.test(trimmed)) return true;
  if (HEADING_RE.test(trimmed)) return true;
  if (UL_RE.test(line)) return true;
  if (OL_RE.test(line)) return true;
  if (HR_RE.test(trimmed)) return true;
  if (QUOTE_RE.test(line)) return true;
  if (trimmed.startsWith('$$') || trimmed.startsWith('\\[')) return true;
  return false;
}

function parseMarkdownBlocks(raw: string): BlockNode[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const blocks: BlockNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    const fenceMatch = trimmed.match(FENCE_RE);
    if (fenceMatch) {
      const lang = fenceMatch[1] || '';
      const codeLines: string[] = [];
      let closed = false;
      i += 1;
      while (i < lines.length) {
        if (lines[i].trim().startsWith('```')) {
          closed = true;
          i += 1;
          break;
        }
        codeLines.push(lines[i]);
        i += 1;
      }
      blocks.push({ type: 'code', lang, code: codeLines.join('\n'), pending: !closed });
      continue;
    }

    // Standalone display math block `$$...$$`
    if (trimmed.startsWith('$$')) {
      const rest = trimmed.slice(2);
      const sameLineClose = rest.indexOf('$$');
      if (sameLineClose !== -1 && rest.slice(sameLineClose + 2).trim() === '') {
        blocks.push({ type: 'math', tex: rest.slice(0, sameLineClose).trim() });
        i += 1;
        continue;
      }
      const mathLines: string[] = [];
      if (rest.trim()) mathLines.push(rest);
      let closed = false;
      i += 1;
      while (i < lines.length) {
        const cur = lines[i];
        const closePos = cur.indexOf('$$');
        if (closePos !== -1) {
          const before = cur.slice(0, closePos);
          if (before.trim()) mathLines.push(before);
          closed = true;
          i += 1;
          break;
        }
        mathLines.push(cur);
        i += 1;
      }
      blocks.push({ type: 'math', tex: mathLines.join('\n').trim(), pending: !closed });
      continue;
    }

    // Standalone display math block `\[...\]`
    if (trimmed.startsWith('\\[')) {
      const rest = trimmed.slice(2);
      const sameLineClose = rest.indexOf('\\]');
      if (sameLineClose !== -1 && rest.slice(sameLineClose + 2).trim() === '') {
        blocks.push({ type: 'math', tex: rest.slice(0, sameLineClose).trim() });
        i += 1;
        continue;
      }
      const mathLines: string[] = [];
      if (rest.trim()) mathLines.push(rest);
      let closed = false;
      i += 1;
      while (i < lines.length) {
        const cur = lines[i];
        const closePos = cur.indexOf('\\]');
        if (closePos !== -1) {
          const before = cur.slice(0, closePos);
          if (before.trim()) mathLines.push(before);
          closed = true;
          i += 1;
          break;
        }
        mathLines.push(cur);
        i += 1;
      }
      blocks.push({ type: 'math', tex: mathLines.join('\n').trim(), pending: !closed });
      continue;
    }

    // Horizontal rule
    if (HR_RE.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    // Heading
    const headingMatch = trimmed.match(HEADING_RE);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2],
      });
      i += 1;
      continue;
    }

    // Blockquote
    if (QUOTE_RE.test(line)) {
      const qLines: string[] = [];
      while (i < lines.length) {
        const qMatch = lines[i].match(QUOTE_RE);
        if (!qMatch) break;
        qLines.push(qMatch[1]);
        i += 1;
      }
      blocks.push({ type: 'quote', lines: qLines });
      continue;
    }

    // Unordered list
    if (UL_RE.test(line)) {
      const items: string[] = [];
      while (i < lines.length) {
        const ulMatch = lines[i].match(UL_RE);
        if (ulMatch) {
          items.push(ulMatch[1]);
          i += 1;
          continue;
        }
        // Continuation indented line inside a list item
        if (/^\s{2,}\S/.test(lines[i]) && items.length > 0 && !OL_RE.test(lines[i])) {
          items[items.length - 1] += `\n${lines[i].trim()}`;
          i += 1;
          continue;
        }
        break;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (OL_RE.test(line)) {
      const items: { num: string; text: string }[] = [];
      while (i < lines.length) {
        const olMatch = lines[i].match(OL_RE);
        if (olMatch) {
          items.push({ num: olMatch[1], text: olMatch[2] });
          i += 1;
          continue;
        }
        if (/^\s{2,}\S/.test(lines[i]) && items.length > 0 && !UL_RE.test(lines[i])) {
          items[items.length - 1].text += `\n${lines[i].trim()}`;
          i += 1;
          continue;
        }
        break;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (split when next line begins a distinct bold lead-in section like `**核心定义**：`)
    const paraLines: string[] = [line];
    i += 1;
    while (i < lines.length) {
      const nextLine = lines[i];
      if (isBlockStarter(nextLine)) break;
      if (/^\*\*[^*]+\*\*\s*[：:]/.test(nextLine.trim())) break;
      paraLines.push(nextLine);
      i += 1;
    }
    blocks.push({ type: 'paragraph', lines: paraLines });
  }

  return blocks;
}

export interface RichMarkdownMathProps {
  content: string;
  streaming?: boolean;
  inlineOnly?: boolean;
  className?: string;
}

export const RichMarkdownMath = React.memo(function RichMarkdownMath({
  content,
  streaming = false,
  inlineOnly = false,
  className,
}: RichMarkdownMathProps) {
  const blocks = React.useMemo(
    () => (inlineOnly ? null : parseMarkdownBlocks(content)),
    [content, inlineOnly],
  );

  if (inlineOnly) {
    return (
      <span className={cn('text-[12.5px] leading-[1.55] text-(--qi-ink-2)', className)}>
        {renderInlineNodes(content, streaming, 'inline')}
      </span>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 text-[13.5px] leading-[1.7] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground',
        className,
      )}
    >
      {blocks?.map((block, bIdx) => {
        const isLastBlock = bIdx === blocks.length - 1;
        const blockKey = `blk-${bIdx}`;

        switch (block.type) {
          case 'heading': {
            const headingCls =
              block.level <= 2
                ? 'mt-1.5 first:mt-0 text-[14.5px] font-semibold leading-snug text-foreground'
                : 'mt-1 first:mt-0 text-[13.5px] font-semibold leading-snug text-foreground';
            return (
              <div key={blockKey} role="heading" aria-level={Math.min(6, block.level + 2)} className={headingCls}>
                {renderInlineNodes(block.text, streaming && isLastBlock, blockKey)}
              </div>
            );
          }

          case 'code':
            return (
              <div
                key={blockKey}
                className="overflow-hidden rounded-xl bg-(--qi-wash) ring-1 ring-inset ring-border"
              >
                {block.lang && (
                  <div className="border-b border-border px-3 py-1 font-mono text-[10.5px] tracking-wider text-(--qi-ink-4) uppercase">
                    {block.lang}
                  </div>
                )}
                <pre className="overflow-x-auto px-3.5 py-2.5 font-mono text-[12px] leading-[1.6] text-foreground">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          case 'math':
            if (block.pending && streaming) {
              return (
                <div
                  key={blockKey}
                  className="rounded-xl bg-(--qi-wash) px-3.5 py-2.5 font-mono text-[12px] text-(--qi-ink-3) ring-1 ring-inset ring-border"
                >
                  {block.tex || '…'}
                </div>
              );
            }
            return <KatexSpan key={blockKey} tex={block.tex} displayMode />;

          case 'hr':
            return <hr key={blockKey} className="my-1 border-0 border-t border-border" />;

          case 'quote':
            return (
              <div
                key={blockKey}
                className="rounded-xl bg-(--qi-wash) px-3.5 py-2.5 text-[13px] leading-[1.65] text-(--qi-ink-2) ring-1 ring-inset ring-border"
              >
                {block.lines.map((ln, lIdx) => (
                  <p key={`${blockKey}-q-${lIdx}`} className="m-0">
                    {renderInlineNodes(
                      ln,
                      streaming && isLastBlock && lIdx === block.lines.length - 1,
                      `${blockKey}-q${lIdx}`,
                    )}
                  </p>
                ))}
              </div>
            );

          case 'ul':
            return (
              <ul key={blockKey} className="m-0 flex list-none flex-col gap-1.5 p-0">
                {block.items.map((item, idx) => (
                  <li key={`${blockKey}-li-${idx}`} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-px shrink-0 font-mono text-xs text-(--qi-ink-4)"
                    >
                      –
                    </span>
                    <span className="min-w-0 flex-1">
                      {item.split('\n').map((part, pIdx) => (
                        <React.Fragment key={`${blockKey}-li-${idx}-p${pIdx}`}>
                          {pIdx > 0 && <br />}
                          {renderInlineNodes(
                            part,
                            streaming &&
                              isLastBlock &&
                              idx === block.items.length - 1 &&
                              pIdx === item.split('\n').length - 1,
                            `${blockKey}-li${idx}-p${pIdx}`,
                          )}
                        </React.Fragment>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            );

          case 'ol':
            return (
              <ol key={blockKey} className="m-0 flex list-none flex-col gap-1.5 p-0">
                {block.items.map((item, idx) => (
                  <li key={`${blockKey}-ol-${idx}`} className="flex items-start gap-2">
                    <span className="mt-[1px] min-w-[18px] shrink-0 font-mono text-[11.5px] font-medium text-(--qi-ink-4) tabular-nums">
                      {item.num}.
                    </span>
                    <span className="min-w-0 flex-1">
                      {item.text.split('\n').map((part, pIdx) => (
                        <React.Fragment key={`${blockKey}-ol-${idx}-p${pIdx}`}>
                          {pIdx > 0 && <br />}
                          {renderInlineNodes(
                            part,
                            streaming &&
                              isLastBlock &&
                              idx === block.items.length - 1 &&
                              pIdx === item.text.split('\n').length - 1,
                            `${blockKey}-ol${idx}-p${pIdx}`,
                          )}
                        </React.Fragment>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            );

          case 'paragraph':
            return (
              <p key={blockKey} className="m-0 break-words">
                {block.lines.map((ln, lIdx) => (
                  <React.Fragment key={`${blockKey}-p-${lIdx}`}>
                    {lIdx > 0 && <br />}
                    {renderInlineNodes(
                      ln,
                      streaming && isLastBlock && lIdx === block.lines.length - 1,
                      `${blockKey}-p${lIdx}`,
                    )}
                  </React.Fragment>
                ))}
              </p>
            );
        }
      })}

      {streaming && (
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-(--qi-ink-4)">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 animate-pulse rounded-full bg-foreground/60"
          />
          <span className="sr-only">正在生成</span>
        </span>
      )}
    </div>
  );
});
