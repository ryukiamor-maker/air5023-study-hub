import { useRef, type ReactNode } from 'react';
import { ChevronDown, X } from '@/registry/qi/lib/icons';
import { BlogCallout, ConceptCard, ConceptCheck, Prose } from '@/src/components/BlogPrimitives';
import { PDF_BY_ID, IS_LOCAL_HOST } from '@/src/data/courseData';
export { MathBlock as Eq, M } from '@/src/components/Math';
export { BlogCallout, PrereqBox, Prose, CompareDuo } from '@/src/components/BlogPrimitives';

export const t = String.raw;

const lectures = {
  '2.1': 'Lecture 2 part 1',
  '2.2': 'Lecture 2 part 2',
  '3.1': 'Lecture 3 part 1-Inner Product Space',
  '3.2': 'Lecture 3 part 2-Orthogonal and Least Squares',
  '4.1': 'Lecture 4 part 1-Matrix Decomposition',
  '4.2': 'Lecture 4 part 2-Spectral and SVD',
};

// 课件的页脚编号和 PDF 文件页码不同，动画展开页按文件页码定位。
type Slide = [keyof typeof lectures, string, number];
export function Lecture({ slide }: { slide: Slide }) {
  const [key, page, filePage] = slide;
  const [n, part] = key.split('.');
  const text = `Lecture ${n} · Part ${part} · p. ${page}`;
  const pdf = PDF_BY_ID[lectures[key]];
  return IS_LOCAL_HOST && pdf ? (
    <a
      href={`${pdf.url}#page=${filePage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4"
    >
      {text} ↗
    </a>
  ) : (
    <span>{text}</span>
  );
}

export function Part({
  id,
  title,
  points,
  slide,
  children,
}: {
  id: string;
  title: string;
  points: number;
  slide: Slide;
  children: ReactNode;
}) {
  return (
    <section id={`hw1-${id}`} className="hw1-part flex min-w-0 flex-col gap-5" data-part={id}>
      <div className="qi-blog-prose flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
          <span>
            {id} · {points} pts
          </span>
          <Lecture slide={slide} />
        </div>
        <h3 className="text-[19px] font-semibold leading-snug">{title}</h3>
      </div>
      {children}
    </section>
  );
}

export function Prompt({ en, zh, children }: { en: ReactNode; zh: ReactNode; children?: ReactNode }) {
  return (
    <div className="hw1-prompt">
      <ConceptCard term="英文题干与中文翻译" english="Assignment 1">
        <div lang="en" className="text-foreground">
          {en}
        </div>
        {children}
        <div className="border-t border-border pt-3">{zh}</div>
      </ConceptCard>
    </div>
  );
}

export function Extra({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="qi-blog-prose group rounded-2xl bg-card ring-1 ring-inset ring-border">
      <summary className="flex list-none items-center justify-between gap-3 px-5 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground group-open:rotate-180" />
      </summary>
      <Prose className="px-5 pb-5 text-body">{children}</Prose>
    </details>
  );
}

export function Exam({ children }: { children: ReactNode }) {
  return (
    <BlogCallout kind="template" title="英文作答">
      <div lang="en" className="hw1-answer flex min-w-0 flex-col gap-2">
        {children}
      </div>
    </BlogCallout>
  );
}

export function Recap({
  q,
  children,
  question,
  answers,
}: {
  q: number;
  children: ReactNode;
  question: string;
  answers: [string, string, boolean][];
}) {
  return (
    <div id={`hw1-review-${q}`} className="flex flex-col gap-4">
      <BlogCallout kind="intuition" title={`Q${q} 复盘 · 考场怎么判断`}>
        {children}
      </BlogCallout>
      <ConceptCheck
        question={question}
        options={answers.map(([label, feedback, correct], i) => ({
          id: String(i),
          label,
          feedback,
          correct,
        }))}
      />
    </div>
  );
}

export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className="qi-blog-prose overflow-x-auto rounded-xl bg-card ring-1 ring-inset ring-border">
      <table className="w-full text-left text-small leading-relaxed tabular-nums">
        <thead className="bg-(--qi-wash) text-foreground">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="whitespace-nowrap px-3 py-2.5 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-border text-(--qi-ink-2)">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Diagram({ name, alt, children }: { name: string; alt: string; children: ReactNode }) {
  const modal = useRef<HTMLDialogElement>(null);
  const src = `${import.meta.env.BASE_URL}images/hw1/${name}.png`;
  const ratio = name === 'q4-review' ? '880/652' : '800/345';
  return (
    <figure className="qi-blog-prose">
      <button
        type="button"
        className="block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white shade-1"
        aria-label={`放大插图 · ${alt}`}
        onClick={() => modal.current?.showModal()}
      >
        <img
          src={src}
          loading="lazy"
          className="block w-full object-contain"
          style={{ aspectRatio: ratio }}
          alt={alt}
        />
      </button>
      <figcaption className="mt-2.5 flex items-start justify-between gap-3 text-small leading-relaxed text-muted-foreground">
        <span>{children}</span>
        <button
          type="button"
          className="shrink-0 underline underline-offset-4"
          onClick={() => modal.current?.showModal()}
        >
          放大
        </button>
      </figcaption>
      <dialog
        ref={modal}
        className="fixed m-auto max-h-[94svh] w-[96vw] max-w-5xl rounded-2xl bg-card p-3 text-foreground backdrop:bg-black/55"
        aria-label={alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div className="flex items-center justify-between gap-3 pb-2 pl-1 text-sm">
          {alt}
          <button type="button" aria-label="关闭插图" onClick={() => modal.current?.close()} className="p-2">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div className="overflow-auto rounded-lg">
          <img alt={alt} loading="lazy" src={src} className="w-full min-w-[620px] max-w-none" />
        </div>
      </dialog>
    </figure>
  );
}

export function Casio({ title, page, children }: { title: string; page: number; children: ReactNode }) {
  return (
    <BlogCallout kind="calculator" title={title}>
      <p className="text-small text-muted-foreground">
        Casio fx-999CN CW II　·　
        <a
          className="underline underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
          href={`https://www.casio.com/content/dam/casio/global/support/manuals/calculators/pdf/2022/mutual/f/fx-991CNCWII_999CNCWII_CN.pdf#page=${page + 1}`}
        >
          中文说明书 p. {page} ↗
        </a>
      </p>
      {children}
    </BlogCallout>
  );
}

type Run = { label: string; rows: [number, number, number][]; result: string };
export function SolveTwice({ runs, place }: { runs: Run[]; place: '行' | '列' }) {
  return (
    <Casio title="二元一次方程组 · 连续求两次" page={105}>
      <p>
        按小房子键回到主页，选「方程」→「线性方程组」→「2 个未知数」，每次用 OK 确认。每行从左到右输入，
        <strong>每个数后按 EXE</strong>。负数先按 <kbd>(−)</kbd>。
      </p>
      {runs.map(({ label, rows, result }, i) => (
        <div className="rounded-xl bg-card p-3 ring-1 ring-inset ring-border" key={label}>
          <strong>
            第 {i + 1} 次 · {label}
          </strong>
          <table className="my-2 w-full table-fixed text-center text-sm tabular-nums">
            <thead className="text-muted-foreground">
              <tr>
                <th>x 系数</th>
                <th>y 系数</th>
                <th>等号右边</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, j) => (
                <tr className="border-t border-border" key={j}>
                  {row.map((x, k) => (
                    <td
                      className={k === 2 ? 'bg-(--qi-wash) py-1 font-medium text-foreground' : 'py-1'}
                      key={k}
                    >
                      {x}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-small">
            屏幕读数　{result}　→　第 {i + 1} {place}
          </p>
        </div>
      ))}
      <p>
        第六格确认后再按 <kbd>EXE</kbd> 看 x，按 <kbd>▼</kbd> 看 y。在 y 的结果页按 <kbd>EXE</kbd>{' '}
        返回，只改最右列中有变化的数字。输错时用方向键选格重填，编辑表格时按 AC 会清空整表。
      </p>
    </Casio>
  );
}
