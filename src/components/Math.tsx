import * as React from 'react';
import katex from 'katex';
import { cn } from '@/registry/qi/lib/cn';

/** Inline KaTeX math renderer — pure inline + data-tex for seamless unified text+math selection & highlighting */
export function M({ children, className }: { children: string; className?: string }) {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(children, {
        throwOnError: false,
        displayMode: false,
        strict: false,
      });
    } catch {
      return children;
    }
  }, [children]);

  return (
    <span
      data-tex={children}
      className={cn('qi-math-inline', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Display block KaTeX equation framed on a calm warm-stone / obsidian well */
export function MathBlock({
  children,
  label,
  className,
}: {
  children: string;
  label?: string;
  emphasis?: boolean;
  className?: string;
}) {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(children, {
        throwOnError: false,
        displayMode: true,
        strict: false,
      });
    } catch {
      return children;
    }
  }, [children]);

  return (
    <figure
      className={cn(
        'my-3 rounded-2xl bg-(--qi-wash) px-5 py-4 shade-1',
        className,
      )}
    >
      {label && (
        <figcaption className="mb-2 font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          {label}
        </figcaption>
      )}
      <div
        data-tex={children}
        className="qi-math-block overflow-x-auto py-0.5 text-center"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
}
