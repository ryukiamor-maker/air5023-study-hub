import * as React from 'react';
import { Check, FileText, Lock, Play, Scissors } from '@/registry/qi/lib/icons';
import { cn } from '@/registry/qi/lib/cn';
import { IS_LOCAL_HOST, PDF_BY_ID, VIDEO_BY_CODE, VIDEO_BY_ID } from '@/src/data/courseData';
import { useStudy } from '@/src/context/StudyContext';

export function VideoChip({
  code,
  label,
  showDuration = true,
  className,
}: {
  code: string;
  label?: string;
  showDuration?: boolean;
  className?: string;
}) {
  const { openVideoById, watchedIds } = useStudy();
  const vid = VIDEO_BY_CODE[code] ?? VIDEO_BY_ID[code];
  if (!vid) return null;
  const isWatched = watchedIds.has(vid.id);

  return (
    <button
      type="button"
      onClick={() => openVideoById(vid.id)}
      className={cn(
        'group inline-flex max-w-full items-center gap-1.5 rounded-lg px-2 py-0.5 text-left text-[13px] font-medium transition-colors duration-150',
        isWatched
          ? 'bg-(--qi-success)/10 text-foreground ring-1 ring-inset ring-(--qi-success)/25 hover:bg-(--qi-solid) hover:text-(--qi-solid-ink) hover:ring-0'
          : 'bg-(--qi-wash-strong) text-foreground ring-1 ring-inset ring-border hover:bg-(--qi-solid) hover:text-(--qi-solid-ink) hover:ring-0',
        className,
      )}
      title={`${vid.code} · ${vid.fullTitle} (${vid.durationStr})`}
    >
      {isWatched ? (
        <Check
          className="size-3.5 shrink-0 text-(--qi-success) group-hover:text-(--qi-solid-ink)"
          aria-hidden="true"
        />
      ) : (
        <Play
          className="size-3.5 shrink-0 text-muted-foreground group-hover:text-(--qi-solid-ink)"
          aria-hidden="true"
        />
      )}
      {vid.clipped && (
        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-(--qi-k-tools)/15 px-1.5 py-px text-[10px] font-semibold text-(--qi-warning) group-hover:bg-white/15 group-hover:text-(--qi-solid-ink)">
          <Scissors className="size-2.5" aria-hidden="true" />
          精剪
        </span>
      )}
      <span className="truncate">{label ?? `${vid.code} ${vid.shortTitle}`}</span>
      {showDuration && (
        <span className="shrink-0 font-mono text-[11px] opacity-65 tabular-nums">
          {vid.durationStr}
        </span>
      )}
    </button>
  );
}

export function PdfChip({
  id,
  label,
  className,
}: {
  id: string;
  label?: string;
  className?: string;
}) {
  const pdf = PDF_BY_ID[id];
  if (!pdf) return null;

  if (!IS_LOCAL_HOST) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-lg bg-(--qi-wash) px-2 py-0.5 font-mono text-[12px] font-medium text-muted-foreground ring-1 ring-inset ring-border',
          className,
        )}
        title={`${pdf.title}（校内原版 PDF 仅本地模式可直开，线上公开版已隐私脱敏）`}
      >
        <Lock className="size-3 shrink-0 opacity-60" aria-hidden="true" />
        <span>{label ?? pdf.title}</span>
      </span>
    );
  }

  return (
    <a
      href={pdf.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-1 rounded-lg bg-(--qi-wash-strong) px-2 py-0.5 font-mono text-[12px] font-medium text-foreground ring-1 ring-inset ring-border transition-colors duration-150 hover:bg-(--qi-solid) hover:text-(--qi-solid-ink) hover:ring-0',
        className,
      )}
      title={`在新标签页打开 ${pdf.title}`}
    >
      <FileText className="size-3 shrink-0 opacity-70" aria-hidden="true" />
      <span>{label ?? pdf.title}</span>
    </a>
  );
}
