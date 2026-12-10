import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  CircleCheck,
  Info,
  RotateCw,
  Sliders,
  Sparkles,
  TriangleAlert,
} from '@/registry/qi/lib/icons';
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

/**
 * Editorial Blog Article Shell combining:
 * - unvalley.me: 672px serene reading column + sticky left-margin backlink + trailing hairline H2s
 * - Maxime Heckel: breakout interactive playgrounds (920px) + floating scroll-progress TOC pill
 * - QìωíQ Design System: warm stone/obsidian surfaces, pure-local Kubai icons, Liquid Glass controls
 */
export function BlogArticleShell({
  chapterBadge,
  metaLine,
  title,
  subtitle,
  toc,
  sourcePdfs,
  prevChapter,
  nextChapter,
  children,
}: {
  chapterBadge: string;
  metaLine: string;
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
    <article className="relative flex w-full flex-col gap-10 pb-16">
      {/* Unvalley-inspired sticky left-margin backlink rail on wide screens */}
      <div className="qi-blog-prose flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('blog-index')}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-small font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <span>返回精讲博客目录</span>
        </button>
        <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
          阅读进度 {Math.round(progress * 100)}%
        </span>
      </div>

      {/* Article Hero Header (672px measure, quiet & editorial) */}
      <header className="qi-blog-prose flex flex-col gap-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge variant="accent" className="font-mono text-[11px]">
            {chapterBadge}
          </StatusBadge>
          <span className="font-mono text-[11.5px] text-muted-foreground">{metaLine}</span>
        </div>
        <h1 className="text-[clamp(28px,4.5cqi,38px)] leading-[1.18] tracking-normal">{title}</h1>
        <p className="text-reading text-muted-foreground">{subtitle}</p>
        {sourcePdfs && sourcePdfs.length > 0 && (
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-small text-muted-foreground">对应原件：</span>
            {sourcePdfs.map((p) => (
              <PdfChip key={p.id} id={p.id} label={p.label} />
            ))}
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
                          <span
                            className={cn(
                              'size-1.5 shrink-0 rounded-full transition-colors',
                              isActive ? 'bg-(--qi-k-chat)' : 'bg-foreground/20',
                            )}
                          />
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

/** 920px wide breakout container for Maxime Heckel interactive playgrounds */
export function Breakout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="qi-blog-breakout my-1 overflow-hidden rounded-3xl bg-card shade-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border bg-(--qi-wash) px-5 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sparkles className="size-4 text-muted-foreground" aria-hidden="true" />
          <span>{title}</span>
        </div>
        {subtitle && <span className="text-small text-muted-foreground">{subtitle}</span>}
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

/** Embedded local video strip right inside a blog chapter */
export function InlineVideoStrip({
  label = '配套本地精讲视频（点击直接在弹窗播放）',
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
          <span>{label}</span>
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
            <AccordionTrigger>01 · 零基础破题思路（看到这道题怎么下手？）</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-2.5 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                {thinking}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="solve">
            <AccordionTrigger>02 · 完整逐行推导（每一步不跳步）</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-3 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                {solution}
              </div>
            </AccordionContent>
          </AccordionItem>

          {checkAndTemplate && (
            <AccordionItem value="check">
              <AccordionTrigger>03 · 计算器验算与考场防错总结</AccordionTrigger>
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
