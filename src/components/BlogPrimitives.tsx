import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  Compass,
  Info,
  RotateCw,
  Sliders,
  Sparkles,
  TriangleAlert,
  Zap,
} from '@/registry/qi/lib/icons';
import { MathBlock } from '@/src/components/Math';
import { cn } from '@/registry/qi/lib/cn';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/registry/qi/ui/accordion';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Button } from '@/registry/qi/ui/button';
import { ButtonGroup, ButtonGroupItem, ButtonGroupSeparator } from '@/registry/qi/ui/button-group';
import { Panel } from '@/registry/qi/ui/panel';
import { QI_SPRING } from '@/src/motion';
import { useStudy, type RouteId } from '@/src/context/StudyContext';
import { PdfChip, VideoChip } from '@/src/components/MediaPills';

export interface TocHeading {
  id: string;
  num: string;
  title: string;
}

interface ChapterQuestCtxValue {
  register: (id: string) => void;
  unregister: (id: string) => void;
  markDone: (id: string) => void;
  completedIds: ReadonlySet<string>;
  total: number;
}

const ChapterQuestContext = React.createContext<ChapterQuestCtxValue | null>(null);

/** Register an interactive checkpoint (MicroQuiz / mini-lab) with the chapter's calm progress bar */
export function useChapterQuest(id: string) {
  const ctx = React.useContext(ChapterQuestContext);
  const register = ctx?.register;
  const unregister = ctx?.unregister;
  const markDoneCtx = ctx?.markDone;

  React.useEffect(() => {
    if (!register || !unregister) return;
    register(id);
    return () => unregister(id);
  }, [id, register, unregister]);

  const markDone = React.useCallback(() => {
    markDoneCtx?.(id);
  }, [id, markDoneCtx]);

  const isDone = ctx?.completedIds.has(id) ?? false;
  return { markDone, isDone };
}

/**
 * Editorial Blog Article Shell combining:
 * - unvalley.me: 672px serene reading column + sticky left-margin backlink + trailing hairline H2s
 * - Maxime Heckel: breakout interactive playgrounds (920px) + floating scroll-progress TOC pill
 * - QìωíQ Design System: warm stone/obsidian surfaces, pure-local Kubai icons, Liquid Glass controls
 */
export function BlogArticleShell({
  chapterBadge,
  title,
  subtitle,
  toc,
  sourcePdfs,
  prevChapter,
  nextChapter,
  children,
}: {
  chapterBadge: string;
  metaLine?: string;
  title: string;
  subtitle: string;
  toc: TocHeading[];
  sourcePdfs?: { id: string; label: string }[];
  prevChapter?: { route: RouteId; label: string };
  nextChapter?: { route: RouteId; label: string };
  children: React.ReactNode;
}) {
  const { navigate } = useStudy();
  const [progress, setProgress] = React.useState(0);
  const [activeId, setActiveId] = React.useState<string>(toc[0]?.id ?? '');
  const [tocOpen, setTocOpen] = React.useState(false);
  const [questIds, setQuestIds] = React.useState<string[]>([]);
  const [completedQuestIds, setCompletedQuestIds] = React.useState<Set<string>>(() => new Set());

  const registerQuest = React.useCallback((id: string) => {
    setQuestIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const unregisterQuest = React.useCallback((id: string) => {
    setQuestIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const markQuestDone = React.useCallback((id: string) => {
    setCompletedQuestIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const questCtxValue = React.useMemo<ChapterQuestCtxValue>(
    () => ({
      register: registerQuest,
      unregister: unregisterQuest,
      markDone: markQuestDone,
      completedIds: completedQuestIds,
      total: questIds.length,
    }),
    [registerQuest, unregisterQuest, markQuestDone, completedQuestIds, questIds.length],
  );

  const completedCount = questIds.filter((id) => completedQuestIds.has(id)).length;
  const questRatio = questIds.length > 0 ? completedCount / questIds.length : 0;
  const allQuestsDone = questIds.length > 0 && completedCount === questIds.length;

  React.useEffect(() => {
    const scrollHost = document.querySelector('[data-slot="sidebar-inset"]') ?? window;

    const update = () => {
      let scrollTop = 0;
      let maxScroll = 1;
      if (scrollHost instanceof HTMLElement) {
        scrollTop = scrollHost.scrollTop;
        maxScroll = Math.max(1, scrollHost.scrollHeight - scrollHost.clientHeight);
      } else {
        scrollTop = window.scrollY;
        maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));

      let current = toc[0]?.id ?? '';
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) current = item.id;
      }
      setActiveId(current);
    };

    update();
    scrollHost.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      scrollHost.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [toc]);

  const activeHeading = toc.find((t) => t.id === activeId) ?? toc[0];
  const radius = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress);

  const jumpTo = (id: string) => {
    setTocOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <ChapterQuestContext.Provider value={questCtxValue}>
      <article className="relative flex w-full flex-col gap-10 pb-16">
      {/* Backlink */}
      <div className="qi-blog-prose flex items-center">
        <button
          type="button"
          onClick={() => navigate('blog-index')}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-small font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>返回目录</span>
        </button>
      </div>

      {/* Article Hero Header */}
      <header className="qi-blog-prose flex flex-col gap-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge variant="accent" className="font-mono text-[11px]">
            {chapterBadge}
          </StatusBadge>
        </div>
        <h1 className="text-[clamp(28px,4.5cqi,38px)] leading-[1.18] tracking-normal">{title}</h1>
        <p className="text-reading text-muted-foreground">{subtitle}</p>
        {sourcePdfs && sourcePdfs.length > 0 && (
          <div className="mt-1 flex flex-wrap items-center gap-2">
            {sourcePdfs.map((p) => (
              <PdfChip key={p.id} id={p.id} label={p.label} />
            ))}
          </div>
        )}
        {questIds.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-3 rounded-2xl bg-(--qi-wash) px-4 py-2.5 ring-1 ring-inset ring-border">
            <div className="flex items-center gap-2 text-small font-medium text-foreground">
              {allQuestsDone ? (
                <CircleCheck className="size-4 text-(--qi-success)" aria-hidden="true" />
              ) : (
                <Zap className="size-4 text-muted-foreground" aria-hidden="true" />
              )}
              <span>{allQuestsDone ? '本章互动关卡已全部通关' : '本章互动关卡'}</span>
            </div>
            <div className="h-1.5 min-w-[120px] flex-1 overflow-hidden rounded-full bg-foreground/10">
              <motion.div
                className="h-full rounded-full"
                initial={false}
                animate={{
                  width: `${Math.round(questRatio * 100)}%`,
                  backgroundColor: allQuestsDone ? 'var(--qi-success)' : 'var(--qi-ink)',
                }}
                transition={QI_SPRING.snappy}
              />
            </div>
            <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
              {completedCount} / {questIds.length}
            </span>
          </div>
        )}
      </header>

      {/* Main Article Body */}
      <div className="flex flex-col gap-12">{children}</div>

      {/* Bottom Prev / Next Chapter Nav */}
      <footer className="qi-blog-prose mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-8">
        {prevChapter ? (
          <Button size="sm" material="clear" onClick={() => navigate(prevChapter.route)}>
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{prevChapter.label}</span>
          </Button>
        ) : (
          <Button size="sm" material="clear" onClick={() => navigate('blog-index')}>
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>返回博客目录</span>
          </Button>
        )}

        {nextChapter && (
          <Button
            size="sm"
            material="tinted"
            className="bg-(--qi-accent) text-(--qi-on-accent)"
            onClick={() => navigate(nextChapter.route)}
          >
            <span>{nextChapter.label}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Button>
        )}
      </footer>

      {/* Maxime Heckel-inspired Floating Scroll-Progress + TOC Pill (QìωíQ Frosted Glass) */}
      {toc.length > 0 && (
        <div className="qi-screen-only fixed right-5 bottom-5 z-30 flex flex-col items-end gap-2">
          <AnimatePresence>
            {tocOpen && (
              <motion.nav
                aria-label="本章目录"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={QI_SPRING.snappy}
                className="frost-thick w-72 overflow-hidden rounded-2xl p-2 shade-4"
              >
                <div className="px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                  本章目录 · {toc.length} 节
                </div>
                <ul className="flex max-h-80 flex-col gap-0.5 overflow-y-auto">
                  {toc.map((item) => {
                    const isActive = item.id === activeId;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => jumpTo(item.id)}
                          className={cn(
                            'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors',
                            isActive
                              ? 'bg-foreground/10 font-medium text-foreground'
                              : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
                          )}
                        >
                          <span className="font-mono text-[11px] opacity-65 tabular-nums">
                            {item.num}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{item.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            aria-expanded={tocOpen}
            className="frost-thick inline-flex h-10 max-w-[290px] items-center gap-2.5 rounded-full px-3.5 text-xs font-semibold text-foreground shade-3 transition-transform active:scale-[0.97]"
          >
            <svg className="size-5 shrink-0 -rotate-90" viewBox="0 0 22 22" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="2.2"
              />
              <circle
                cx="11"
                cy="11"
                r={radius}
                fill="none"
                stroke="var(--qi-accent)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
              />
            </svg>
            <span className="truncate">{activeHeading?.title ?? title}</span>
            <ChevronDown
              className={cn(
                'size-3.5 shrink-0 text-muted-foreground transition-transform duration-200',
                tocOpen && 'rotate-180',
              )}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </article>
    </ChapterQuestContext.Provider>
  );
}

/** Unvalley-inspired H2 section heading with trailing hairline rule */
export function BlogSection({
  id,
  num,
  title,
  children,
}: {
  id: string;
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-5">
      <div className="qi-blog-prose">
        <h2 className="qi-blog-h2-line text-[21px] leading-[29px] font-semibold">
          <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
            {num}
          </span>
          <span>{title}</span>
        </h2>
      </div>
      {children}
    </section>
  );
}

/** 672px comfortable editorial prose block */
export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'qi-blog-prose flex flex-col gap-4 text-[15px] leading-[1.82] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** 920px wide breakout container for interactive playgrounds */
export function Breakout({
  title,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="qi-blog-breakout my-1 overflow-hidden rounded-3xl bg-card shade-2">
      <div className="flex items-center gap-2 border-b border-border bg-(--qi-wash) px-5 py-3 text-sm font-semibold text-foreground">
        <Sparkles className="size-4 text-muted-foreground" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </figure>
  );
}

/** Calm editorial Callout box (QìωíQ uniform hairline surface — zero directional thick borders) */
export function BlogCallout({
  kind = 'intuition',
  title,
  children,
}: {
  kind?: 'intuition' | 'pitfall' | 'calculator' | 'template';
  title: string;
  children: React.ReactNode;
}) {
  const cfg = {
    intuition: {
      icon: <Info className="size-4 text-muted-foreground" aria-hidden="true" />,
      badge: '直觉',
      badgeVariant: 'secondary' as const,
    },
    pitfall: {
      icon: <TriangleAlert className="size-4 text-(--qi-warning)" aria-hidden="true" />,
      badge: '避坑',
      badgeVariant: 'destructive' as const,
    },
    calculator: {
      icon: <Sliders className="size-4 text-(--qi-success)" aria-hidden="true" />,
      badge: '计算器',
      badgeVariant: 'accent' as const,
    },
    template: {
      icon: <CircleCheck className="size-4 text-foreground" aria-hidden="true" />,
      badge: '考场模板',
      badgeVariant: 'default' as const,
    },
  }[kind];

  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) px-5 py-4 ring-1 ring-inset ring-border">
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
          {cfg.icon}
          <span>{title}</span>
          <StatusBadge variant={cfg.badgeVariant} className="ml-auto text-[11px]">
            {cfg.badge}
          </StatusBadge>
        </div>
        <div className="flex flex-col gap-2 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Embedded video strip right inside a blog chapter */
export function InlineVideoStrip({
  codes,
}: {
  label?: string;
  codes: string[];
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-2.5 rounded-2xl bg-(--qi-wash) px-4 py-3.5 ring-1 ring-inset ring-border">
        <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-muted-foreground">
          <BookOpen className="size-3.5" aria-hidden="true" />
          <span>配套视频</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {codes.map((c) => (
            <VideoChip key={c} code={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Maxime Heckel stepped walkthrough card with Reset + Prev/Next transport */
export function StepWalkthrough({
  title,
  steps,
}: {
  title: string;
  steps: { label: string; content: React.ReactNode }[];
}) {
  const [stepIdx, setStepIdx] = React.useState(0);
  const current = steps[stepIdx];

  return (
    <div className="qi-blog-prose my-1">
      <div className="overflow-hidden rounded-2xl bg-card shade-2">
        <div className="flex items-center justify-between gap-2 border-b border-border bg-(--qi-wash) px-4 py-2.5">
          <span className="text-small font-semibold text-foreground">{title}</span>
          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {String(stepIdx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')} · {current.label}
          </span>
        </div>

        <div className="min-h-[150px] p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={stepIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col gap-3 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground"
            >
              {current.content}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border bg-(--qi-wash)/60 px-4 py-2.5">
          <Button
            size="sm"
            material="clear"
            pull={false}
            icon={<RotateCw className="size-3.5" aria-hidden="true" />}
            iconPosition="start"
            onClick={() => setStepIdx(0)}
            disabled={stepIdx === 0}
          >
            重置
          </Button>
          <ButtonGroup size="sm" aria-label="步骤切换">
            <ButtonGroupItem
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              ← 上一步
            </ButtonGroupItem>
            <ButtonGroupSeparator />
            <ButtonGroupItem
              disabled={stepIdx === steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            >
              下一步 →
            </ButtonGroupItem>
          </ButtonGroup>
        </div>
      </div>
    </div>
  );
}

/** Interactive Worked Exercise Card using real QìωíQ Liquid Glass Accordion tiles */
export function ExerciseBox({
  source,
  points,
  title,
  prompt,
  thinking,
  solution,
  checkAndTemplate,
  defaultOpenSolution = false,
}: {
  source: string;
  points?: string;
  title: string;
  prompt: React.ReactNode;
  thinking: React.ReactNode;
  solution: React.ReactNode;
  checkAndTemplate?: React.ReactNode;
  defaultOpenSolution?: boolean;
}) {
  return (
    <div className="qi-blog-prose my-2">
      <div className="flex flex-col gap-4 rounded-3xl bg-card p-5 shade-2 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge variant="default" className="font-mono text-[11px]">
              {source}
            </StatusBadge>
            <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
          </div>
          {points && (
            <StatusBadge variant="outline" className="font-mono text-[11px] tabular-nums">
              {points}
            </StatusBadge>
          )}
        </div>

        {/* Original Prompt */}
        <div className="rounded-2xl bg-(--qi-wash) px-4 py-3.5 text-body leading-[1.75] text-foreground ring-1 ring-inset ring-border">
          {prompt}
        </div>

        {/* Progressive QìωíQ Liquid Glass Accordion Tiles */}
        <Accordion
          variant="tiles"
          tempo="quick"
          multiple
          defaultValue={defaultOpenSolution ? ['think', 'solve'] : ['think']}
        >
          <AccordionItem value="think">
            <AccordionTrigger>破题思路</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-2.5 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                {thinking}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="solve">
            <AccordionTrigger>详细推导</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-3 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                {solution}
              </div>
            </AccordionContent>
          </AccordionItem>

          {checkAndTemplate && (
            <AccordionItem value="check">
              <AccordionTrigger>验算与防错</AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-2 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                  {checkAndTemplate}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </div>
    </div>
  );
}

/** ADHD-friendly Story Hook: 2-sentence real-world scenario + 1-line punchline anchor */
export function StoryHook({
  label = '先看画面',
  title,
  scene,
  takeaway,
}: {
  label?: string;
  title: string;
  scene: React.ReactNode;
  takeaway: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3.5 rounded-2xl bg-card p-5 shade-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
            <Compass className="size-4 text-muted-foreground" aria-hidden="true" />
            <span>{title}</span>
          </div>
          <StatusBadge variant="outline" className="text-[11px]">
            {label}
          </StatusBadge>
        </div>
        <div className="text-body leading-[1.78] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
          {scene}
        </div>
        <div className="flex items-start gap-2 rounded-xl bg-(--qi-wash) px-3.5 py-2.5 text-small leading-[1.68] text-foreground ring-1 ring-inset ring-border">
          <Zap className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <div className="[&_strong]:font-semibold">{takeaway}</div>
        </div>
      </div>
    </div>
  );
}

/** Side-by-side Intuition vs Formal Math card — scannable in 2 seconds */
export function CompareDuo({
  leftLabel = '大白话直觉',
  rightLabel = '考场数学表达',
  left,
  right,
}: {
  leftLabel?: string;
  rightLabel?: string;
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="font-mono text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            {leftLabel}
          </div>
          <div className="flex flex-col gap-2 text-body leading-[1.72] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
            {left}
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-card p-4 shade-2">
          <div className="font-mono text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            {rightLabel}
          </div>
          <div className="flex flex-col gap-2 text-body leading-[1.72] text-foreground [&_strong]:font-semibold">
            {right}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface FlipCardItem {
  id: string;
  badge?: string;
  front: React.ReactNode;
  prompt: React.ReactNode;
  backTitle?: React.ReactNode;
  back: React.ReactNode;
}

/** Tactile interactive flip-card deck replacing dense static tables */
export function FlipCardDeck({
  title,
  columns = 2,
  wide = false,
  cards,
}: {
  title?: string;
  columns?: 2 | 3;
  wide?: boolean;
  cards: FlipCardItem[];
}) {
  const [flipped, setFlipped] = React.useState<Set<string>>(() => new Set());

  const toggle = (id: string) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allFlipped = flipped.size === cards.length && cards.length > 0;
  const toggleAll = () => {
    setFlipped(allFlipped ? new Set() : new Set(cards.map((c) => c.id)));
  };

  return (
    <div className={wide ? 'qi-blog-breakout my-1' : 'qi-blog-prose my-1'}>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <span className="text-small font-semibold text-foreground">{title ?? '点击翻牌记概念'}</span>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              已翻开 {flipped.size} / {cards.length}
            </span>
            <button
              type="button"
              onClick={toggleAll}
              className="rounded-full bg-(--qi-wash) px-2.5 py-1 text-[11px] font-medium text-muted-foreground ring-1 ring-inset ring-border transition-colors hover:text-foreground"
            >
              {allFlipped ? '全部翻回' : '全部翻开'}
            </button>
          </div>
        </div>

        <div
          className={cn(
            'grid gap-3',
            columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2',
          )}
        >
          {cards.map((card) => {
            const isOpen = flipped.has(card.id);
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isOpen}
                onClick={() => toggle(card.id)}
                className={cn(
                  'group flex min-h-[136px] flex-col justify-between rounded-2xl p-4 text-left transition-all duration-150 active:scale-[0.985]',
                  isOpen
                    ? 'bg-(--qi-wash) ring-1 ring-inset ring-foreground/25'
                    : 'bg-card shade-2 hover:bg-(--qi-wash)/75',
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {!isOpen ? (
                    <motion.div
                      key="front"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="flex h-full w-full flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-[16px] font-semibold text-foreground">{card.front}</div>
                        {card.badge && (
                          <span className="shrink-0 rounded-full bg-(--qi-wash) px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground ring-1 ring-inset ring-border">
                            {card.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-small leading-[1.6] text-(--qi-ink-2)">{card.prompt}</div>
                      <div className="font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                        点我翻牌 →
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="flex h-full w-full flex-col justify-between gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-small font-semibold text-foreground">
                          {card.backTitle ?? card.front}
                        </div>
                        <Check className="size-3.5 shrink-0 text-(--qi-success)" aria-hidden="true" />
                      </div>
                      <div className="text-small leading-[1.65] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                        {card.back}
                      </div>
                      <div className="font-mono text-[10.5px] text-muted-foreground">再点翻回</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Formula Lego Breakdown: big equation + scannable part-by-part plain-Chinese cards */
export function FormulaBreakdown({
  label,
  formula,
  parts,
}: {
  label?: string;
  formula: string;
  parts: { token: React.ReactNode; meaning: React.ReactNode }[];
}) {
  return (
    <div className="qi-blog-prose flex flex-col gap-3">
      <MathBlock label={label}>{formula}</MathBlock>
      <div
        className={cn(
          'grid gap-2.5',
          parts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3',
        )}
      >
        {parts.map((part, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-1 rounded-xl bg-(--qi-wash) px-3.5 py-2.5 ring-1 ring-inset ring-border"
          >
            <div className="font-mono text-xs font-semibold text-foreground">{part.token}</div>
            <div className="text-small leading-[1.6] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
              {part.meaning}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface MicroQuizOption {
  id: string;
  label: React.ReactNode;
  correct?: boolean;
  feedback: React.ReactNode;
}

/** 10-second calm interactive checkpoint integrated with ChapterQuestBar */
export function MicroQuiz({
  id,
  tag = '10 秒小测',
  question,
  options,
}: {
  id: string;
  tag?: string;
  question: React.ReactNode;
  options: MicroQuizOption[];
}) {
  const { markDone, isDone } = useChapterQuest(id);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const selected = options.find((o) => o.id === selectedId) ?? null;

  const choose = (opt: MicroQuizOption) => {
    setSelectedId(opt.id);
    if (opt.correct) markDone();
  };

  return (
    <div className="qi-blog-prose my-1">
      <div className="flex flex-col gap-3.5 rounded-2xl bg-card p-5 shade-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-small font-semibold text-foreground">
            {isDone ? (
              <CircleCheck className="size-4 text-(--qi-success)" aria-hidden="true" />
            ) : (
              <CircleHelp className="size-4 text-muted-foreground" aria-hidden="true" />
            )}
            <span>{tag}</span>
          </div>
          <StatusBadge variant={isDone ? 'accent' : 'outline'} className="text-[11px]">
            {isDone ? '已过关' : '点选作答'}
          </StatusBadge>
        </div>

        <div className="text-[14.5px] leading-[1.72] font-medium text-foreground">{question}</div>

        <div className="flex flex-col gap-2">
          {options.map((opt, idx) => {
            const isPicked = selectedId === opt.id;
            const isRightPicked = isPicked && !!opt.correct;
            const isWrongPicked = isPicked && !opt.correct;
            const letter = String.fromCharCode(65 + idx);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => choose(opt)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left text-body leading-[1.6] ring-1 ring-inset transition-all duration-150 active:scale-[0.99]',
                  isRightPicked
                    ? 'bg-[color-mix(in_srgb,var(--qi-success)_10%,transparent)] font-medium text-foreground ring-[color-mix(in_srgb,var(--qi-success)_40%,transparent)]'
                    : isWrongPicked
                      ? 'bg-(--qi-danger-bg) text-foreground ring-(--qi-danger-border)'
                      : 'bg-(--qi-wash)/65 text-(--qi-ink-2) ring-border hover:bg-(--qi-wash) hover:text-foreground hover:ring-foreground/25',
                )}
              >
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-card font-mono text-[11px] font-semibold text-foreground ring-1 ring-inset ring-border">
                  {letter}
                </span>
                <span className="min-w-0 flex-1">{opt.label}</span>
                {isRightPicked && (
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-(--qi-success)" aria-hidden="true" />
                )}
                {isWrongPicked && (
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-(--qi-danger)" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16 }}
              className={cn(
                'rounded-xl px-4 py-3 text-small leading-[1.7] ring-1 ring-inset [&_strong]:font-semibold',
                selected.correct
                  ? 'bg-[color-mix(in_srgb,var(--qi-success)_9%,transparent)] text-foreground ring-[color-mix(in_srgb,var(--qi-success)_32%,transparent)]'
                  : 'bg-(--qi-danger-bg) text-foreground ring-(--qi-danger-border)',
              )}
            >
              {selected.feedback}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
