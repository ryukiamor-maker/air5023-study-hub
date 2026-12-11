import * as React from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleCheck,
  Copy,
  Highlighter,
  History,
  MessageSquareText,
  Quote,
  Search,
  Trash,
  X,
} from '@/registry/qi/lib/icons';
import { cn } from '@/registry/qi/lib/cn';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Button } from '@/registry/qi/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/registry/qi/ui/dialog';
import { Input } from '@/registry/qi/ui/input';
import { Tabs } from '@/registry/qi/ui/tabs';
import { toast } from '@/registry/qi/ui/toast';
import { useStudy, type RouteId } from '@/src/context/StudyContext';
import { RichMarkdownMath } from '@/src/components/RichMarkdownMath';
import {
  clearHighlights,
  clearQaHistory,
  deleteHighlightRecord,
  deleteQaHistorySession,
  formatRecordTime,
  HIGHLIGHT_COLORS,
  updateHighlightColor,
  useHighlights,
  useQaHistory,
  type HighlightColor,
  type QaHistorySession,
  type TextHighlightRecord,
} from '@/src/lib/studyRecords';

type HistoryTab = 'qa' | 'highlights';
type ScopeFilter = 'all' | 'current';

const COLOR_BAR_CLASS: Record<HighlightColor, string> = {
  blue: 'bg-blue-500/75 dark:bg-blue-400/80',
  yellow: 'bg-amber-400/85 dark:bg-amber-400/75',
  green: 'bg-emerald-500/75 dark:bg-emerald-400/75',
  pink: 'bg-pink-500/75 dark:bg-pink-400/75',
};

export interface StudyHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: HistoryTab;
  onContinueQa: (session: QaHistorySession) => void;
  onAskHighlight: (highlight: TextHighlightRecord) => void;
  onLocateHighlight: (highlight: TextHighlightRecord) => void;
}

export function StudyHistoryDialog({
  open,
  onOpenChange,
  defaultTab = 'qa',
  onContinueQa,
  onAskHighlight,
  onLocateHighlight,
}: StudyHistoryDialogProps) {
  const { route, navigate } = useStudy();
  const qaHistory = useQaHistory();
  const highlights = useHighlights();

  const [tab, setTab] = React.useState<HistoryTab>(defaultTab);
  const [scope, setScope] = React.useState<ScopeFilter>('all');
  const [query, setQuery] = React.useState('');
  const [expandedIds, setExpandedIds] = React.useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [confirmClear, setConfirmClear] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setTab(defaultTab);
      setConfirmClear(false);
    }
  }, [open, defaultTab]);

  React.useEffect(() => {
    setConfirmClear(false);
  }, [tab, scope]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredQa = React.useMemo(() => {
    return qaHistory.filter((item) => {
      if (scope === 'current' && item.route !== route) return false;
      if (!normalizedQuery) return true;
      if (item.selectedText.toLowerCase().includes(normalizedQuery)) return true;
      if (item.pageTitle.toLowerCase().includes(normalizedQuery)) return true;
      return item.turns.some(
        (t) =>
          t.question.toLowerCase().includes(normalizedQuery) ||
          t.answer.toLowerCase().includes(normalizedQuery),
      );
    });
  }, [qaHistory, scope, route, normalizedQuery]);

  const filteredHighlights = React.useMemo(() => {
    return highlights.filter((item) => {
      if (scope === 'current' && item.route !== route) return false;
      if (!normalizedQuery) return true;
      return (
        item.exact.toLowerCase().includes(normalizedQuery) ||
        item.pageTitle.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [highlights, scope, route, normalizedQuery]);

  const handleCopy = async (id: string, text: string) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    try {
      await navigator.clipboard.writeText(cleaned);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
    } catch {
      toast.error('复制失败，请手动选中复制');
    }
  };

  const handleJumpRoute = (targetRoute: RouteId) => {
    onOpenChange(false);
    if (targetRoute !== route) navigate(targetRoute);
  };

  const handleClearAction = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    if (tab === 'qa') {
      clearQaHistory();
      toast.success('已清空全部问答记录');
    } else {
      clearHighlights(scope === 'current' ? route : undefined);
      toast.success(scope === 'current' ? '已清空本章荧光标注' : '已清空全部荧光标注');
    }
    setConfirmClear(false);
  };

  const activeCount = tab === 'qa' ? filteredQa.length : filteredHighlights.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(680px,calc(100%-2rem))] gap-0 p-0!">
        <div className="flex max-h-[min(82dvh,720px)] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <History className="size-4 shrink-0 text-foreground" aria-hidden="true" />
                <DialogTitle className="text-base">问答记录与荧光标注</DialogTitle>
                <StatusBadge variant="secondary" className="font-mono text-[11px] tabular-nums">
                  {qaHistory.length} 问答 · {highlights.length} 标注
                </StatusBadge>
              </div>
              <DialogDescription className="mt-1! text-[13px]">
                所有划词问答与荧光笔高亮均保存在当前浏览器本地，支持随时回看、追问与原文定位。
              </DialogDescription>
            </div>
            <DialogClose
              variant="quiet"
              aria-label="关闭历史记录窗口"
              className="h-8! w-8! px-0!"
            >
              <X className="size-4" aria-hidden="true" />
            </DialogClose>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-wrap items-center gap-2.5 border-b border-border bg-(--qi-wash)/60 px-6 py-3">
            <Tabs<HistoryTab>
              aria-label="切换记录类型"
              size="sm"
              value={tab}
              onValueChange={setTab}
              options={[
                { value: 'qa', label: `问答记录 (${qaHistory.length})` },
                { value: 'highlights', label: `荧光标注 (${highlights.length})` },
              ]}
            />

            <div className="inline-flex h-8 items-center rounded-full bg-foreground/[0.05] p-0.5 text-xs dark:bg-white/[0.06]">
              <button
                type="button"
                onClick={() => setScope('all')}
                className={cn(
                  'h-7 rounded-full px-2.5 font-medium transition-colors',
                  scope === 'all'
                    ? 'bg-background text-foreground shade-1 dark:bg-(--qi-wash-strong)'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                全部章节
              </button>
              <button
                type="button"
                onClick={() => setScope('current')}
                className={cn(
                  'h-7 rounded-full px-2.5 font-medium transition-colors',
                  scope === 'current'
                    ? 'bg-background text-foreground shade-1 dark:bg-(--qi-wash-strong)'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                仅本章
              </button>
            </div>

            <div className="relative min-w-[180px] flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tab === 'qa' ? '搜索提问、回答或划选原文…' : '搜索高亮标注原文…'}
                className="h-8! rounded-full! pl-8! text-[12.5px]!"
              />
            </div>
          </div>

          {/* Body List */}
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">
            {tab === 'qa' ? (
              filteredQa.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
                  <MessageSquareText
                    className="size-7 text-muted-foreground/50"
                    aria-hidden="true"
                  />
                  <div className="text-sm font-medium text-foreground">
                    {qaHistory.length === 0 ? '还没有保存的问答记录' : '没有匹配的问答记录'}
                  </div>
                  <p className="max-w-sm text-small text-muted-foreground">
                    {qaHistory.length === 0
                      ? '在任意章节划选文字或公式后点击「问答」，对话结果会自动保存在这里。'
                      : '尝试清空搜索关键词或切换到「全部章节」。'}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filteredQa.map((session, idx) => {
                    const isExpanded = expandedIds[session.id] ?? idx === 0;
                    const lastTurn = session.turns[session.turns.length - 1];
                    const hasMathQuote = session.selectedText.includes('$');
                    return (
                      <article
                        key={session.id}
                        className="flex flex-col gap-3 rounded-2xl bg-card p-4 shade-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleJumpRoute(session.route)}
                              className="inline-flex max-w-[260px] items-center gap-1 truncate rounded-full bg-(--qi-wash) px-2.5 py-0.5 text-[11.5px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-muted"
                            >
                              <span className="truncate">{session.pageTitle}</span>
                              <ArrowUpRight className="size-3 shrink-0 opacity-65" aria-hidden="true" />
                            </button>
                            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                              {formatRecordTime(session.updatedAt)} · {session.turns.length} 轮
                            </span>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onOpenChange(false);
                                onContinueQa(session);
                              }}
                              className="inline-flex h-7 items-center gap-1 rounded-full bg-(--qi-wash) px-2.5 text-[11.5px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-muted"
                            >
                              <MessageSquareText className="size-3" aria-hidden="true" />
                              <span>继续追问</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteQaHistorySession(session.id)}
                              aria-label="删除这条问答记录"
                              className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-(--qi-danger-bg) hover:text-(--qi-danger)"
                            >
                              <Trash className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {/* Quoted Excerpt */}
                        <div className="flex items-start gap-2 rounded-xl bg-(--qi-wash) px-3 py-2 ring-1 ring-inset ring-border">
                          <Quote
                            className="mt-0.5 size-3 shrink-0 text-(--qi-ink-4)"
                            aria-hidden="true"
                          />
                          <div className="line-clamp-2 min-w-0 flex-1 break-words text-[12.5px] leading-[1.55] text-(--qi-ink-2)">
                            {hasMathQuote ? (
                              <RichMarkdownMath content={session.selectedText} inlineOnly />
                            ) : (
                              session.selectedText
                            )}
                          </div>
                        </div>

                        {/* Toggle header / Preview */}
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedIds((prev) => ({
                              ...prev,
                              [session.id]: !isExpanded,
                            }))
                          }
                          aria-expanded={isExpanded}
                          className="flex items-center justify-between gap-2 text-left text-[13px] font-medium text-foreground"
                        >
                          <span className="inline-flex min-w-0 items-center gap-1.5">
                            <ChevronRight
                              className={cn(
                                'size-3.5 shrink-0 text-muted-foreground transition-transform duration-150',
                                isExpanded && 'rotate-90',
                              )}
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              问：{session.turns[0]?.question ?? '内容解析'}
                            </span>
                          </span>
                          <span className="shrink-0 text-[11.5px] font-normal text-muted-foreground">
                            {isExpanded ? '收起' : '展开全文'}
                          </span>
                        </button>

                        {isExpanded ? (
                          <div className="flex flex-col gap-3.5 border-t border-border pt-3">
                            {session.turns.map((turn, tIdx) => {
                              const copyKey = `${session.id}-${turn.id}-${tIdx}`;
                              return (
                                <div key={copyKey} className="flex flex-col gap-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="rounded-xl bg-(--qi-wash-strong) px-3 py-1.5 text-[12.5px] font-medium text-foreground">
                                      {turn.question}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => void handleCopy(copyKey, turn.answer)}
                                      className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2.5 text-[11.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                      {copiedId === copyKey ? (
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
                                  </div>
                                  <div className="pl-1">
                                    <RichMarkdownMath content={turn.answer} />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          lastTurn && (
                            <p className="m-0 line-clamp-2 text-[12.5px] leading-[1.6] text-muted-foreground">
                              {lastTurn.answer.replace(/\s+/g, ' ')}
                            </p>
                          )
                        )}
                      </article>
                    );
                  })}
                </div>
              )
            ) : filteredHighlights.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
                <Highlighter
                  className="size-7 text-muted-foreground/50"
                  aria-hidden="true"
                />
                <div className="text-sm font-medium text-foreground">
                  {highlights.length === 0 ? '还没有荧光笔标注' : '没有匹配的荧光标注'}
                </div>
                <p className="max-w-sm text-small text-muted-foreground">
                  {highlights.length === 0
                    ? '划选正文或数学公式后点击「标注」，即可用蓝色荧光笔高亮重点并永久保存在本地。'
                    : '尝试清空搜索关键词或切换到「全部章节」。'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredHighlights.map((hl) => {
                  const hasMath = hl.exact.includes('$');
                  return (
                    <article
                      key={hl.id}
                      className="flex items-stretch gap-3 rounded-2xl bg-card p-4 shade-2"
                    >
                      <div
                        aria-hidden="true"
                        className={cn(
                          'w-1 shrink-0 rounded-full',
                          COLOR_BAR_CLASS[hl.color],
                        )}
                      />
                      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="truncate text-[12px] font-medium text-foreground">
                              {hl.pageTitle}
                            </span>
                            <span className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
                              {formatRecordTime(hl.createdAt)}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {HIGHLIGHT_COLORS.map((c) => {
                              const isSelected = hl.color === c.id;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  aria-label={`切换为${c.label}色标注`}
                                  aria-pressed={isSelected}
                                  title={`${c.label}色`}
                                  onClick={() => updateHighlightColor(hl.id, c.id)}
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
                        </div>

                        <div className="break-words text-[13.5px] leading-[1.68] text-foreground">
                          {hasMath ? (
                            <RichMarkdownMath content={hl.exact} inlineOnly />
                          ) : (
                            hl.exact
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                onOpenChange(false);
                                onLocateHighlight(hl);
                              }}
                              className="inline-flex h-7 items-center gap-1 rounded-full bg-(--qi-wash) px-2.5 text-[11.5px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-muted"
                            >
                              <ArrowUpRight className="size-3" aria-hidden="true" />
                              <span>定位原文</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onOpenChange(false);
                                onAskHighlight(hl);
                              }}
                              className="inline-flex h-7 items-center gap-1 rounded-full bg-(--qi-wash) px-2.5 text-[11.5px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-muted"
                            >
                              <MessageSquareText className="size-3" aria-hidden="true" />
                              <span>提问</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => deleteHighlightRecord(hl.id)}
                            aria-label="删除这条荧光标注"
                            className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] text-muted-foreground transition-colors hover:bg-(--qi-danger-bg) hover:text-(--qi-danger)"
                          >
                            <Trash className="size-3" aria-hidden="true" />
                            <span>删除</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-2 border-t border-border px-6 py-3">
            <span className="text-xs text-muted-foreground tabular-nums">
              当前显示 {activeCount} 条记录
            </span>

            {activeCount > 0 && (
              <Button
                size="sm"
                material="clear"
                pull={false}
                onClick={handleClearAction}
                className={cn(
                  confirmClear && 'text-(--qi-danger) hover:bg-(--qi-danger-bg)',
                )}
              >
                <Trash className="size-3.5" aria-hidden="true" />
                <span>
                  {confirmClear
                    ? '再次点击确认清空'
                    : tab === 'qa'
                      ? '清空问答记录'
                      : scope === 'current'
                        ? '清空本章标注'
                        : '清空全部标注'}
                </span>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
