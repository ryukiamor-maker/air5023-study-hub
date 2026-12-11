import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  CircleAlert,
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
import { QI_SPRING } from '@/src/motion';
import { useStudy, type RouteId } from '@/src/context/StudyContext';
import { PdfChip, VideoChip } from '@/src/components/MediaPills';
import { MathBlock } from '@/src/components/Math';

export interface TocHeading {
  id: string;
  num: string;
  title: string;
}

export interface RoadmapStep {
  id: string;
  num: string;
  title: string;
  role: string;
}

/**
 * Editorial Blog Article Shell (original serene QìωíQ warm-stone / obsidian style)
 */
export function BlogArticleShell({
  chapterBadge,
  title,
  subtitle,
  toc,
  roadmap,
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
  masthead?: boolean;
  roadmap?: RoadmapStep[];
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

      {/* Article Hero Header (original serene open typography) */}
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
        {roadmap && roadmap.length > 0 && (
          <nav
            aria-label="本章脉络"
            className="mt-2 flex flex-wrap items-center gap-y-1.5 gap-x-2 text-small text-muted-foreground"
          >
            {roadmap.map((step, i) => (
              <React.Fragment key={step.id}>
                <button
                  type="button"
                  onClick={() => jumpTo(step.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-(--qi-wash) px-3 py-1 text-xs text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-muted"
                >
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {step.num}
                  </span>
                  <span className="font-medium">{step.title}</span>
                </button>
                {i < roadmap.length - 1 && (
                  <span aria-hidden="true" className="font-mono text-xs text-muted-foreground/60">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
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

      {/* Floating Scroll-Progress + TOC Pill */}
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
                  本章目录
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
  );
}

/** Unvalley-inspired H2 section heading with trailing hairline rule */
export function BlogSection({
  id,
  num,
  title,
  bridge,
  children,
}: {
  id: string;
  num: string;
  title: string;
  bridge?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-5">
      <div className="qi-blog-prose flex flex-col gap-1.5">
        <h2 className="qi-blog-h2-line text-[21px] leading-[29px] font-semibold">
          <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
            {num}
          </span>
          <span>{title}</span>
        </h2>
        {bridge && <p className="text-small leading-[1.7] text-muted-foreground">{bridge}</p>}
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

/** Clean QìωíQ Concept / Definition card (warm-stone / obsidian, zero colored header bars) */
export function ConceptCard({
  term,
  english,
  children,
  example,
}: {
  term: string;
  english?: string;
  children: React.ReactNode;
  example?: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-5 shade-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-2.5">
          <span className="text-[15px] font-semibold text-foreground">{term}</span>
          {english && (
            <span className="font-mono text-[11px] font-medium text-muted-foreground">{english}</span>
          )}
        </div>
        <div className="flex flex-col gap-3 text-body leading-[1.78] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
          {children}
          {example && (
            <div className="mt-0.5 rounded-xl bg-(--qi-wash) px-4 py-3 text-small leading-[1.74] text-foreground ring-1 ring-inset ring-border">
              {example}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Clean QìωíQ Theorem / Key Formula card */
export function TheoremCard({
  title,
  formula,
  parts,
  note,
}: {
  title: string;
  formula: string;
  parts?: { token: React.ReactNode; meaning: React.ReactNode }[];
  note?: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3.5 rounded-2xl bg-card p-5 shade-2">
        <div className="text-[14.5px] font-semibold text-foreground">{title}</div>
        <MathBlock className="my-0">{formula}</MathBlock>
        {parts && parts.length > 0 && (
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
                <div className="text-small leading-[1.66] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                  {part.meaning}
                </div>
              </div>
            ))}
          </div>
        )}
        {note && (
          <div className="text-small leading-[1.72] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
            {note}
          </div>
        )}
      </div>
    </div>
  );
}

/** Clean numbered derivation step list */
export function StepList({
  steps,
}: {
  steps: { title: string; body: React.ReactNode }[];
}) {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map((step, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-lg bg-(--qi-wash) font-mono text-xs font-semibold text-foreground ring-1 ring-inset ring-border tabular-nums">
            {i + 1}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="text-[14px] font-semibold text-foreground">{step.title}</div>
            <div className="flex flex-col gap-2 text-body leading-[1.76] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
              {step.body}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Clean 2-column comparison block in original QìωíQ surfaces */
export function CompareDuo({
  leftLabel,
  rightLabel,
  left,
  right,
}: {
  leftLabel: string;
  rightLabel: string;
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="text-xs font-semibold text-foreground">{leftLabel}</div>
          <div className="flex flex-col gap-2 text-body leading-[1.74] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
            {left}
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-card p-4 shade-2">
          <div className="text-xs font-semibold text-foreground">{rightLabel}</div>
          <div className="flex flex-col gap-2 text-body leading-[1.74] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
            {right}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 920px wide breakout container for interactive playgrounds (original QìωíQ style) */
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

/** Calm editorial Callout box (original QìωíQ uniform hairline surface) */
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
      badge: '说明',
      badgeVariant: 'secondary' as const,
    },
    pitfall: {
      icon: <TriangleAlert className="size-4 text-(--qi-warning)" aria-hidden="true" />,
      badge: '易错点',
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

/** Calm post-concept self-check question in original QìωíQ style */
export function ConceptCheck({
  question,
  options,
}: {
  question: React.ReactNode;
  options: { id: string; label: React.ReactNode; correct?: boolean; feedback: React.ReactNode }[];
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const selected = options.find((o) => o.id === selectedId) ?? null;

  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-5 shade-2">
        <div className="text-xs font-semibold text-muted-foreground">随堂自检</div>
        <div className="text-[14.5px] leading-[1.72] font-medium text-foreground">{question}</div>
        <div className="flex flex-col gap-2">
          {options.map((opt, idx) => {
            const isPicked = selectedId === opt.id;
            const isRight = isPicked && !!opt.correct;
            const isWrong = isPicked && !opt.correct;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedId(opt.id)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left text-body leading-[1.6] ring-1 ring-inset transition-colors',
                  isRight
                    ? 'bg-[color-mix(in_srgb,var(--qi-success)_10%,transparent)] font-medium text-foreground ring-[color-mix(in_srgb,var(--qi-success)_35%,transparent)]'
                    : isWrong
                      ? 'bg-(--qi-danger-bg) text-foreground ring-(--qi-danger-border)'
                      : 'bg-(--qi-wash) text-(--qi-ink-2) ring-border hover:text-foreground',
                )}
              >
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md bg-card font-mono text-[11px] font-semibold text-foreground ring-1 ring-inset ring-border">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="min-w-0 flex-1">{opt.label}</span>
                {isRight && (
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-(--qi-success)" aria-hidden="true" />
                )}
                {isWrong && (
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
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className={cn(
                'rounded-xl px-4 py-3 text-small leading-[1.72] ring-1 ring-inset [&_strong]:font-semibold',
                selected.correct
                  ? 'bg-[color-mix(in_srgb,var(--qi-success)_9%,transparent)] text-foreground ring-[color-mix(in_srgb,var(--qi-success)_30%,transparent)]'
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

/** Zero-foundation prerequisite refresher placed inline BEFORE any concept that depends on it */
export function PrereqBox({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) px-5 py-4 ring-1 ring-inset ring-border">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <BookOpen className="size-4 text-muted-foreground" aria-hidden="true" />
            <span>{title}</span>
          </div>
          <StatusBadge variant="outline" className="text-[11px]">
            前置补课
          </StatusBadge>
        </div>
        <div className="flex flex-col gap-2.5 text-body leading-[1.78] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Framed textbook visual illustration (safe white plate in dark mode + clear Chinese explanation) */
export function VisualFigure({
  src,
  alt,
  title,
  caption,
  maxWidth = 420,
  photo = false,
}: {
  src: string;
  alt: string;
  title: string;
  caption: React.ReactNode;
  maxWidth?: number;
  photo?: boolean;
}) {
  const resolvedSrc = src.startsWith('http')
    ? src
    : `${import.meta.env.BASE_URL}${src.replace(/^\/+/, '')}`;

  return (
    <figure className="qi-blog-prose my-1">
      <div className="flex flex-col gap-3.5 rounded-2xl bg-card p-5 shade-2">
        <div className="text-small font-semibold text-foreground">{title}</div>
        <div
          className={cn(
            'flex items-center justify-center overflow-hidden rounded-xl ring-1 ring-inset',
            photo ? 'bg-(--qi-wash) p-2 ring-border' : 'bg-white p-4 ring-black/8',
          )}
        >
          <img
            src={resolvedSrc}
            alt={alt}
            loading="lazy"
            style={{ maxWidth }}
            className="h-auto w-full rounded-lg object-contain"
          />
        </div>
        <figcaption className="text-small leading-[1.74] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}

/** Optional reference videos placed quietly at the end of a chapter */
export function ReferenceVideos({ codes }: { codes: string[] }) {
  return (
    <div className="qi-blog-prose">
      <details className="group rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-small font-medium text-muted-foreground transition-colors hover:text-foreground">
          <span className="inline-flex items-center gap-2">
            <BookOpen className="size-3.5" aria-hidden="true" />
            <span>参考视频（选看）</span>
          </span>
          <ChevronDown
            className="size-3.5 transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3.5">
          {codes.map((c) => (
            <VideoChip key={c} code={c} />
          ))}
        </div>
      </details>
    </div>
  );
}

/** Legacy inline video strip retained for Chapters 4–10 */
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

/** Stepped walkthrough card with Reset + Prev/Next transport (retained for Chapters 4–10) */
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

/** Interactive Worked Exercise Card (original QìωíQ Liquid Glass Accordion tiles) */
export function ExerciseBox({
  source,
  points,
  title,
  prompt,
  thinking,
  solution,
  checkAndTemplate,
  defaultOpenSolution = true,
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

        <Accordion
          variant="tiles"
          tempo="quick"
          multiple
          defaultValue={defaultOpenSolution ? ['think', 'solve'] : ['think']}
        >
          <AccordionItem value="think">
            <AccordionTrigger>解题思路</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-2.5 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                {thinking}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="solve">
            <AccordionTrigger>完整推导</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-3 text-body leading-[1.75] text-(--qi-ink-2) [&_strong]:font-semibold [&_strong]:text-foreground">
                {solution}
              </div>
            </AccordionContent>
          </AccordionItem>

          {checkAndTemplate && (
            <AccordionItem value="check">
              <AccordionTrigger>验算与易错提示</AccordionTrigger>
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
