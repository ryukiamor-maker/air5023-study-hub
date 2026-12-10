import * as React from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronRight,
  CircleAlert,
  Copy,
  Globe,
  Lock,
  Pause,
  Quote,
  RotateCw,
  Settings,
  Sparkles,
  X,
} from '@/registry/qi/lib/icons';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Input } from '@/registry/qi/ui/input';
import { cn } from '@/registry/qi/lib/cn';
import { QI_REDUCED, QI_SPRING } from '@/src/motion';
import {
  DeepSeekApiError,
  streamDeepSeekSelection,
  useDeepSeekConfig,
  type DeepSeekConfig,
  type DeepSeekErrorCode,
  type DeepSeekModel,
  type SelectionActionMode,
} from '@/src/lib/deepseek';
import { RichMarkdownMath } from '@/src/components/RichMarkdownMath';

interface SelectionSnapshot {
  id: number;
  selectedText: string;
  contextSnippet: string;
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

interface ModeResultState {
  status: 'idle' | 'streaming' | 'done' | 'stopped' | 'error';
  content: string;
  reasoning: string;
  errorMessage?: string;
  errorCode?: DeepSeekErrorCode;
  durationMs?: number;
  model?: DeepSeekModel;
  viaLocalProxy?: boolean;
}

const EMPTY_MODE_STATE: ModeResultState = {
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

/**
 * Extracts clean text from a DOM fragment, replacing KaTeX visual+MathML trees
 * with clean LaTeX (`$...$` / `$$...$$`) from `<annotation encoding="application/x-tex">`.
 */
function extractCleanTextFromFragment(fragment: DocumentFragment): string {
  const container = document.createElement('div');
  container.appendChild(fragment);

  const katexDisplayNodes = Array.from(container.querySelectorAll('.katex-display'));
  for (const displayNode of katexDisplayNodes) {
    const tex = displayNode
      .querySelector('annotation[encoding="application/x-tex"]')
      ?.textContent?.trim();
    if (tex) {
      displayNode.replaceWith(document.createTextNode(` $$${tex}$$ `));
    }
  }

  const katexNodes = Array.from(container.querySelectorAll('.katex'));
  for (const katexNode of katexNodes) {
    const tex = katexNode
      .querySelector('annotation[encoding="application/x-tex"]')
      ?.textContent?.trim();
    if (tex) {
      katexNode.replaceWith(document.createTextNode(` $${tex}$ `));
    } else {
      katexNode.querySelector('.katex-mathml')?.remove();
    }
  }

  // Strip stray duplicated KaTeX visual layers if a range split mid-formula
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

  const range = selection.getRangeAt(0);
  const rawRect = range.getBoundingClientRect();
  const rect =
    rawRect.width > 0 || rawRect.height > 0
      ? rawRect
      : range.getClientRects().item(0);
  if (!rect || (rect.width === 0 && rect.height === 0)) return null;

  // Expand a cloned range (never mutating the user's highlight) to capture full KaTeX formulas cleanly
  const cleanRange = range.cloneRange();
  const startKatex = nodeToElement(cleanRange.startContainer)?.closest('.katex-display, .katex');
  if (startKatex && mainEl.contains(startKatex)) {
    try {
      cleanRange.setStartBefore(startKatex);
    } catch {
      // Keep original boundary
    }
  }
  const endKatex = nodeToElement(cleanRange.endContainer)?.closest('.katex-display, .katex');
  if (endKatex && mainEl.contains(endKatex)) {
    try {
      cleanRange.setEndAfter(endKatex);
    } catch {
      // Keep original boundary
    }
  }

  const selectedText = extractCleanTextFromFragment(cleanRange.cloneContents());
  if (selectedText.length < 1 || selectedText.length > 800) return null;

  const contextSnippet = buildContextSnippet(range, mainEl, selectedText);
  const placement: 'top' | 'bottom' = rect.top > HEADER_SAFE_TOP ? 'top' : 'bottom';

  return {
    id: nextId,
    selectedText,
    contextSnippet,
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
  snapshot: SelectionSnapshot,
  boxWidth: number,
  boxHeight: number,
): { left: number; top: number; placement: 'top' | 'bottom' } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const anchorX = snapshot.rect.left + snapshot.rect.width / 2;

  const rawLeft = anchorX - boxWidth / 2;
  const maxLeft = Math.max(VIEWPORT_MARGIN, vw - boxWidth - VIEWPORT_MARGIN);
  const left = Math.min(maxLeft, Math.max(VIEWPORT_MARGIN, rawLeft));

  const spaceAbove = snapshot.rect.top - VIEWPORT_MARGIN - ANCHOR_GAP;
  const spaceBelow = vh - snapshot.rect.bottom - VIEWPORT_MARGIN - ANCHOR_GAP;

  let placement = snapshot.placement;
  if (placement === 'top' && spaceAbove < boxHeight && spaceBelow > spaceAbove) {
    placement = 'bottom';
  } else if (placement === 'bottom' && spaceBelow < boxHeight && spaceAbove > spaceBelow) {
    placement = 'top';
  }

  const rawTop =
    placement === 'top'
      ? snapshot.rect.top - ANCHOR_GAP - boxHeight
      : snapshot.rect.bottom + ANCHOR_GAP;

  const maxTop = Math.max(VIEWPORT_MARGIN, vh - boxHeight - VIEWPORT_MARGIN);
  const top = Math.min(maxTop, Math.max(VIEWPORT_MARGIN, rawTop));

  return { left, top, placement };
}

export interface SelectionAiToolbarProps {
  pageTitle: string;
  onOpenSettings: () => void;
}

export function SelectionAiToolbar({
  pageTitle,
  onOpenSettings,
}: SelectionAiToolbarProps) {
  const reducedMotion = useReducedMotion();
  const { config, hasUsableKey, localProxyReady, saveConfig } = useDeepSeekConfig();

  const [snapshot, setSnapshot] = React.useState<SelectionSnapshot | null>(null);
  const [view, setView] = React.useState<'pill' | 'card'>('pill');
  const [activeMode, setActiveMode] = React.useState<SelectionActionMode>('explain');
  const [results, setResults] = React.useState<Record<SelectionActionMode, ModeResultState>>({
    explain: EMPTY_MODE_STATE,
    translate: EMPTY_MODE_STATE,
  });
  const [reasoningOpen, setReasoningOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [inlineKey, setInlineKey] = React.useState('');
  const [inlineKeyError, setInlineKeyError] = React.useState('');
  const [coords, setCoords] = React.useState<{
    left: number;
    top: number;
    placement: 'top' | 'bottom';
  }>({ left: VIEWPORT_MARGIN, top: VIEWPORT_MARGIN, placement: 'top' });

  const surfaceRef = React.useRef<HTMLDivElement | null>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  const selectionSeqRef = React.useRef(0);
  const requestSeqRef = React.useRef(0);
  const pendingAutoRunRef = React.useRef<SelectionActionMode | null>(null);
  const viewRef = React.useRef(view);
  viewRef.current = view;
  const snapshotRef = React.useRef(snapshot);
  snapshotRef.current = snapshot;

  const abortStream = React.useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const dismissAll = React.useCallback(() => {
    abortStream();
    pendingAutoRunRef.current = null;
    setSnapshot(null);
    setView('pill');
    setResults({ explain: EMPTY_MODE_STATE, translate: EMPTY_MODE_STATE });
    setReasoningOpen(false);
    setCopied(false);
    setInlineKeyError('');
  }, [abortStream]);

  // Dismiss cleanly when navigating to a different study page
  React.useEffect(() => {
    dismissAll();
  }, [pageTitle, dismissAll]);

  // Cleanup any in-flight request on unmount
  React.useEffect(() => {
    return () => abortStream();
  }, [abortStream]);

  const runSelectionRequest = React.useCallback(
    async (
      mode: SelectionActionMode,
      targetSnapshot: SelectionSnapshot,
      overrideConfig?: DeepSeekConfig,
    ) => {
      abortStream();
      const effectiveConfig = overrideConfig ?? config;
      const canProceed =
        Boolean(effectiveConfig.apiKey.trim()) || localProxyReady;

      if (!canProceed) {
        pendingAutoRunRef.current = mode;
        setResults((prev) => ({
          ...prev,
          [mode]: {
            status: 'error',
            content: '',
            reasoning: '',
            errorCode: 'MISSING_API_KEY',
            errorMessage: '尚未配置 DeepSeek API Key。',
          },
        }));
        return;
      }

      pendingAutoRunRef.current = null;
      const controller = new AbortController();
      abortRef.current = controller;
      const myReqId = ++requestSeqRef.current;

      setCopied(false);
      setReasoningOpen(false);
      setResults((prev) => ({
        ...prev,
        [mode]: {
          status: 'streaming',
          content: '',
          reasoning: '',
          model: effectiveConfig.model,
        },
      }));

      try {
        const res = await streamDeepSeekSelection({
          mode,
          selectedText: targetSnapshot.selectedText,
          contextSnippet: targetSnapshot.contextSnippet,
          pageTitle,
          config: effectiveConfig,
          signal: controller.signal,
          onChunk: (_delta, fullText) => {
            if (requestSeqRef.current !== myReqId) return;
            setResults((prev) => ({
              ...prev,
              [mode]: {
                ...prev[mode],
                status: 'streaming',
                content: fullText,
              },
            }));
          },
          onReasoningChunk: (_delta, fullReasoning) => {
            if (requestSeqRef.current !== myReqId) return;
            setResults((prev) => ({
              ...prev,
              [mode]: {
                ...prev[mode],
                status: 'streaming',
                reasoning: fullReasoning,
              },
            }));
          },
        });

        if (requestSeqRef.current !== myReqId) return;
        setResults((prev) => ({
          ...prev,
          [mode]: {
            status: 'done',
            content: res.content,
            reasoning: res.reasoning,
            durationMs: res.durationMs,
            model: res.model,
            viaLocalProxy: res.viaLocalProxy,
          },
        }));
      } catch (err) {
        if (requestSeqRef.current !== myReqId) return;

        if (err instanceof DeepSeekApiError && err.code === 'ABORTED') {
          setResults((prev) => {
            const current = prev[mode];
            if (current.content || current.reasoning) {
              return {
                ...prev,
                [mode]: { ...current, status: 'stopped' },
              };
            }
            return {
              ...prev,
              [mode]: EMPTY_MODE_STATE,
            };
          });
          return;
        }

        const code: DeepSeekErrorCode =
          err instanceof DeepSeekApiError ? err.code : 'NETWORK';
        const message =
          err instanceof Error ? err.message : '请求失败，请检查网络连接或 API 配置。';

        if (code === 'MISSING_API_KEY') {
          pendingAutoRunRef.current = mode;
        }

        setResults((prev) => ({
          ...prev,
          [mode]: {
            ...prev[mode],
            status: 'error',
            errorCode: code,
            errorMessage: message,
          },
        }));
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
      }
    },
    [abortStream, config, localProxyReady, pageTitle],
  );

  // If user configured a key in DeepSeekSettingsDialog while card was waiting for a key, auto-run!
  React.useEffect(() => {
    if (
      view === 'card' &&
      snapshot &&
      hasUsableKey &&
      pendingAutoRunRef.current !== null
    ) {
      const modeToRun = pendingAutoRunRef.current;
      pendingAutoRunRef.current = null;
      void runSelectionRequest(modeToRun, snapshot);
    }
  }, [hasUsableKey, view, snapshot, runSelectionRequest]);

  // Listen for document text selections (`mouseup`, `keyup`, `touchend`)
  React.useEffect(() => {
    let rafId = 0;

    const scheduleEvaluation = (event: Event) => {
      const targetEl = nodeToElement(event.target as Node | null);
      if (targetEl?.closest('[data-selection-ai-ui], [role="dialog"]')) {
        return;
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const next = readSelectionSnapshot(++selectionSeqRef.current);
        if (next) {
          abortStream();
          pendingAutoRunRef.current = null;
          setSnapshot(next);
          setView('pill');
          setResults({ explain: EMPTY_MODE_STATE, translate: EMPTY_MODE_STATE });
          setReasoningOpen(false);
          setCopied(false);
          setInlineKeyError('');
        } else if (viewRef.current === 'pill' && snapshotRef.current) {
          setSnapshot(null);
        }
      });
    };

    const handlePointerDown = (event: PointerEvent) => {
      const targetEl = nodeToElement(event.target as Node | null);
      if (targetEl?.closest('[data-selection-ai-ui], [role="dialog"]')) {
        return;
      }
      if (snapshotRef.current) {
        dismissAll();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (!snapshotRef.current) return;
      // If a modal dialog (e.g. DeepSeekSettingsDialog) is open on top, let it handle Escape first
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

  // Dismiss idle pill if user scrolls the reading pane (keeps expanded card anchored so users can scroll while reading)
  React.useEffect(() => {
    if (!snapshot || view !== 'pill') return;

    const handleScroll = () => {
      setSnapshot(null);
    };

    window.addEventListener('scroll', handleScroll, true);
    return () => window.removeEventListener('scroll', handleScroll, true);
  }, [snapshot, view]);

  // Measure rendered floating pill / card and keep strictly clamped inside viewport bounds
  React.useLayoutEffect(() => {
    if (!snapshot) return;

    const updatePosition = () => {
      const el = surfaceRef.current;
      const fallbackWidth = view === 'card' ? Math.min(440, window.innerWidth - 24) : 256;
      const fallbackHeight = view === 'card' ? 320 : 42;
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
  }, [snapshot, view]);

  const handleOpenMode = (mode: SelectionActionMode) => {
    if (!snapshot) return;
    setActiveMode(mode);
    setView('card');
    setCopied(false);

    const cached = results[mode];
    if (cached.status === 'done' && cached.content) {
      return;
    }
    if (cached.status === 'streaming') {
      return;
    }
    void runSelectionRequest(mode, snapshot);
  };

  const handleRegenerate = () => {
    if (!snapshot) return;
    void runSelectionRequest(activeMode, snapshot);
  };

  const handleInlineKeySubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = inlineKey.trim();
    if (!trimmed) {
      setInlineKeyError('请先粘贴以 sk- 开头的 DeepSeek API Key');
      return;
    }
    setInlineKeyError('');
    const saved = saveConfig({ apiKey: trimmed });
    setInlineKey('');
    if (snapshot) {
      void runSelectionRequest(activeMode, snapshot, saved);
    }
  };

  const handleCopy = async () => {
    const text = results[activeMode].content.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy for restricted clipboard contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        ta.remove();
      }
    }
  };

  if (typeof document === 'undefined') return null;

  const currentResult = results[activeMode];
  const needsKeySetup =
    !hasUsableKey || currentResult.errorCode === 'MISSING_API_KEY';
  const activeModel = currentResult.model ?? config.model;
  const modelShortTag = activeModel === 'deepseek-reasoner' ? 'R1' : 'V3';
  const hasMathInQuote = Boolean(snapshot?.selectedText.includes('$'));

  return createPortal(
    <div
      data-selection-ai-ui=""
      className="qi-screen-only pointer-events-none fixed inset-0 z-40"
    >
      <AnimatePresence mode="wait">
        {snapshot && view === 'pill' && (
          <motion.div
            key={`pill-${snapshot.id}`}
            ref={surfaceRef}
            role="toolbar"
            aria-label="DeepSeek 划词 AI 工具栏"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: coords.placement === 'top' ? 6 : -6,
                    scale: 0.94,
                  }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: coords.placement === 'top' ? 4 : -4,
                    scale: 0.95,
                  }
            }
            transition={reducedMotion ? QI_REDUCED : QI_SPRING.pop}
            style={{ left: coords.left, top: coords.top }}
            className="pointer-events-auto fixed flex items-center gap-0.5 rounded-full frost-thick p-1 ring-1 ring-inset ring-border shade-4"
          >
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleOpenMode('explain')}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-foreground transition-[background-color,transform] duration-150 select-none hover:bg-foreground/[0.07] active:scale-[0.97]"
            >
              <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
              <span>AI 解释</span>
            </button>

            <span
              aria-hidden="true"
              className="mx-0.5 h-3.5 w-px shrink-0 bg-foreground/15"
            />

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleOpenMode('translate')}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-foreground transition-[background-color,transform] duration-150 select-none hover:bg-foreground/[0.07] active:scale-[0.97]"
            >
              <Globe className="size-3.5 shrink-0" aria-hidden="true" />
              <span>翻译英文</span>
            </button>

            <span
              aria-hidden="true"
              className="mx-0.5 h-3.5 w-px shrink-0 bg-foreground/15"
            />

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={onOpenSettings}
              aria-label="配置 DeepSeek API"
              title={
                hasUsableKey
                  ? localProxyReady && !config.apiKey.trim()
                    ? 'DeepSeek 本地代理已就绪（点击配置）'
                    : 'DeepSeek 已配置（点击修改）'
                  : '点击配置 DeepSeek API Key'
              }
              className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-150 hover:bg-foreground/[0.07] hover:text-foreground active:scale-[0.94]"
            >
              <Settings className="size-3.5" aria-hidden="true" />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-1.5 right-1.5 size-1.5 rounded-full ring-2 ring-background',
                  hasUsableKey ? 'bg-(--qi-success)' : 'bg-(--qi-ink-5)',
                )}
              />
            </button>
          </motion.div>
        )}

        {snapshot && view === 'card' && (
          <motion.div
            key={`card-${snapshot.id}`}
            ref={surfaceRef}
            role="region"
            aria-label="DeepSeek 划词结果"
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
            className="pointer-events-auto fixed flex max-h-[min(520px,calc(100vh-32px))] w-[min(440px,calc(100vw-24px))] flex-col overflow-hidden rounded-[24px] frost-thick ring-1 ring-inset ring-border shade-4"
          >
            {/* Header Bar: Compact mode switcher + Model badge + Settings + Close */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-3.5 py-2.5">
              <div
                role="tablist"
                aria-label="切换划词功能"
                className="relative inline-flex h-8 items-center rounded-full bg-foreground/[0.05] p-0.5 dark:bg-white/[0.07]"
              >
                {(
                  [
                    { id: 'explain', label: 'AI 解释', icon: Sparkles },
                    { id: 'translate', label: '翻译英文', icon: Globe },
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
                        'relative inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold transition-colors select-none',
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
                      <Icon className="relative z-10 size-3.5 shrink-0" aria-hidden="true" />
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <StatusBadge
                  variant="secondary"
                  className="px-2 py-0.5 font-mono text-[11px] font-medium"
                  title={
                    activeModel === 'deepseek-reasoner'
                      ? 'DeepSeek-R1 深度推理模型'
                      : 'DeepSeek-V3 快速对话模型'
                  }
                >
                  {modelShortTag}
                </StatusBadge>

                <button
                  type="button"
                  onClick={onOpenSettings}
                  aria-label="配置 DeepSeek API"
                  className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground"
                >
                  <Settings className="size-3.5" aria-hidden="true" />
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

            {/* Scrollable Body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3.5">
              {needsKeySetup ? (
                <form
                  onSubmit={handleInlineKeySubmit}
                  className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border"
                >
                  <div className="flex items-start gap-2">
                    <Lock
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-[13.5px] font-semibold text-foreground">
                        配置 DeepSeek API Key 即可开始
                      </p>
                      <p className="mt-0.5 mb-0 text-[12.5px] leading-relaxed text-muted-foreground">
                        密钥仅保存在当前浏览器本地，不会上传到任何第三方服务器。
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Input
                      type="password"
                      autoComplete="off"
                      spellCheck={false}
                      value={inlineKey}
                      onChange={(e) => {
                        setInlineKey(e.target.value);
                        if (inlineKeyError) setInlineKeyError('');
                      }}
                      placeholder="粘贴您的 DeepSeek API Key (sk-...)"
                      className="h-10 font-mono text-[13px]"
                      aria-label="DeepSeek API Key"
                    />
                    {inlineKeyError && (
                      <p role="alert" className="m-0 text-xs font-medium text-(--qi-danger)">
                        {inlineKeyError}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="submit"
                      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-(--qi-accent) px-4 text-[12.5px] font-semibold text-(--qi-on-accent) transition-transform active:scale-[0.97]"
                    >
                      <Sparkles className="size-3.5" aria-hidden="true" />
                      <span>保存并立即执行</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenSettings}
                      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full bg-background px-3.5 text-[12.5px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-(--qi-wash-strong)"
                    >
                      <Settings className="size-3.5" aria-hidden="true" />
                      <span>打开完整设置</span>
                    </button>
                  </div>
                </form>
              ) : currentResult.status === 'error' ? (
                <div
                  role="alert"
                  className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-(--qi-danger)/30"
                >
                  <div className="flex items-start gap-2.5">
                    <CircleAlert
                      className="mt-0.5 size-4 shrink-0 text-(--qi-danger)"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-[13.5px] font-semibold text-foreground">
                        生成中断
                      </p>
                      <p className="mt-1 mb-0 text-[12.5px] leading-relaxed text-(--qi-ink-2)">
                        {currentResult.errorMessage || '请求失败，请重试或检查配置。'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRegenerate}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-(--qi-accent) px-3.5 text-[12.5px] font-semibold text-(--qi-on-accent) transition-transform active:scale-[0.97]"
                    >
                      <RotateCw className="size-3.5" aria-hidden="true" />
                      <span>重试</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenSettings}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-background px-3.5 text-[12.5px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-(--qi-wash-strong)"
                    >
                      <Settings className="size-3.5" aria-hidden="true" />
                      <span>检查配置</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {/* DeepSeek-R1 Reasoning Disclosure */}
                  {currentResult.reasoning && (
                    <div className="overflow-hidden rounded-xl bg-(--qi-wash) ring-1 ring-inset ring-border">
                      <button
                        type="button"
                        onClick={() => setReasoningOpen((prev) => !prev)}
                        aria-expanded={reasoningOpen}
                        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12px] font-medium text-(--qi-ink-3) transition-colors hover:text-foreground"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <ChevronRight
                            className={cn(
                              'size-3.5 shrink-0 transition-transform duration-200',
                              reasoningOpen && 'rotate-90',
                            )}
                            aria-hidden="true"
                          />
                          <span>
                            {currentResult.status === 'streaming' && !currentResult.content
                              ? '深度推理中…'
                              : '深度思考过程'}
                          </span>
                        </span>
                        <span className="font-mono text-[10.5px] text-(--qi-ink-4) tabular-nums">
                          {currentResult.reasoning.length} 字
                        </span>
                      </button>
                      {reasoningOpen && (
                        <div className="max-h-40 overflow-y-auto border-t border-border px-3 py-2.5 text-[12px] leading-[1.65] whitespace-pre-wrap text-(--qi-ink-3)">
                          {currentResult.reasoning}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Initial shimmer / waiting state */}
                  {currentResult.status === 'streaming' &&
                    !currentResult.content &&
                    !currentResult.reasoning && (
                      <div className="flex flex-col gap-2.5 py-1">
                        <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
                          <span
                            aria-hidden="true"
                            className="size-2 animate-pulse rounded-full bg-foreground/65"
                          />
                          <span>
                            {activeMode === 'explain'
                              ? 'DeepSeek 正在拆解概念与数学直觉…'
                              : 'DeepSeek 正在组织标准学术英文译文…'}
                          </span>
                        </div>
                        <div className="space-y-2 pt-1">
                          <div className="h-3 w-4/5 animate-pulse rounded-full bg-foreground/[0.06]" />
                          <div className="h-3 w-full animate-pulse rounded-full bg-foreground/[0.05]" />
                          <div className="h-3 w-3/5 animate-pulse rounded-full bg-foreground/[0.04]" />
                        </div>
                      </div>
                    )}

                  {/* Streamed Markdown + KaTeX Content */}
                  {currentResult.content && (
                    <RichMarkdownMath
                      content={currentResult.content}
                      streaming={currentResult.status === 'streaming'}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Footer Bar */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-2 text-[12px] text-muted-foreground">
                {currentResult.status === 'streaming' ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 animate-pulse rounded-full bg-foreground"
                    />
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
                ) : currentResult.status === 'done' ? (
                  <span className="truncate font-mono text-[11.5px] tabular-nums">
                    {currentResult.durationMs
                      ? `${(currentResult.durationMs / 1000).toFixed(1)}s`
                      : '完成'}
                  </span>
                ) : currentResult.status === 'stopped' ? (
                  <span className="truncate">已停止</span>
                ) : (
                  <span className="truncate">Esc</span>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  disabled={!currentResult.content}
                  onClick={() => void handleCopy()}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-(--qi-wash) px-3 text-[12px] font-medium text-foreground ring-1 ring-inset ring-border transition-[background-color,transform] hover:bg-(--qi-wash-strong) active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                >
                  {copied ? (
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
                  disabled={!hasUsableKey || currentResult.status === 'streaming'}
                  onClick={handleRegenerate}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full bg-(--qi-wash) px-3 text-[12px] font-medium text-foreground ring-1 ring-inset ring-border transition-[background-color,transform] hover:bg-(--qi-wash-strong) active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
                >
                  <RotateCw className="size-3.5" aria-hidden="true" />
                  <span>重新生成</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
