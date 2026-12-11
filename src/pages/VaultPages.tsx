import * as React from 'react';
import { ArrowUpRight, Check, Download, FileText, Lock, Play, Scissors } from '@/registry/qi/lib/icons';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Input } from '@/registry/qi/ui/input';
import { Panel } from '@/registry/qi/ui/panel';
import { Tabs } from '@/registry/qi/ui/tabs';
import { BILIBILI_VIDEOS, COURSE_PDFS, IS_LOCAL_HOST, LECTURE_VIDEOS } from '@/src/data/courseData';
import { FORMULA_CARDS } from '@/src/data/studyPlanData';
import { useStudy } from '@/src/context/StudyContext';
import { MathBlock } from '@/src/components/Math';

type CatalogFilter = 'all' | 'Day1' | 'Day2' | 'Day3' | 'Day4' | 'Day5' | 'clipped' | 'unwatched';

const DAY_LABELS: Record<string, string> = {
  Day1: 'Day 1 · 数学证明 + 线代与最小二乘 (16 部 · 6.1h)',
  Day2: 'Day 2 · 矩阵分解全家桶 + 空间位姿变换 (14 部 · 4.9h)',
  Day3: 'Day 3 · 标准 DH + 解析/数值逆运动学 + 雅可比 (9 部 · 2.2h)',
  Day4: 'Day 4 · 刚体/2R 动力学 + 二阶控制/PID/李雅普诺夫 (16 部 · 2.8h)',
  Day5: 'Day 5 · 状态观测器 + 贝叶斯/多元高斯/卡尔曼 (11 部 · 2.3h)',
};

const PLAYBOOK_PAGES = [
  { page: 1, label: 'P1 雷达 & 991CN X' },
  { page: 2, label: 'P2 HW1 Q1-Q4' },
  { page: 3, label: 'P3 HW1 Q5 SVD' },
  { page: 4, label: 'P4 HW2 Q1 D-H' },
  { page: 5, label: 'P5 HW2 Q2 雅可比' },
  { page: 6, label: 'P6 HW2 Q3 动力学' },
  { page: 7, label: 'P7 HW3 Q1 极点' },
  { page: 8, label: 'P8 HW3 Q2-Q5' },
] as const;

export function VaultPlaybookPage() {
  const [activePage, setActivePage] = React.useState<number>(1);
  const pdfBaseUrl = `${import.meta.env.BASE_URL}AIR5023_OpenBook_Playbook.pdf`;
  const iframeSrc = `${pdfBaseUrl}#page=${activePage}&view=FitH`;

  return (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1>开卷实战剧本 PDF</h1>
          <p className="text-body text-muted-foreground">
            HW1-HW3 全题型填空模板 + 英文证明照抄库 + Casio fx-991CN X 按键卡（共 8 页 A4，双面打印仅 4 张纸）。
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={pdfBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-(--qi-wash) px-3.5 py-2 text-small font-medium text-foreground ring-1 ring-inset ring-border transition-colors hover:bg-(--qi-wash-strong)"
          >
            <span>新标签打开</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={pdfBaseUrl}
            download="AIR5023_全开卷实战剧本_fx991CNX.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-foreground px-3.5 py-2 text-small font-medium text-background transition-opacity hover:opacity-90"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>下载打印 PDF</span>
          </a>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-1.5">
        {PLAYBOOK_PAGES.map((item) => {
          const selected = activePage === item.page;
          return (
            <button
              key={item.page}
              type="button"
              onClick={() => setActivePage(item.page)}
              className={
                selected
                  ? 'rounded-lg bg-foreground px-2.5 py-1.5 text-[12px] font-medium text-background transition-colors'
                  : 'rounded-lg bg-(--qi-wash) px-2.5 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-(--qi-wash-strong) hover:text-foreground'
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-border shade-2">
        <iframe
          key={activePage}
          src={iframeSrc}
          title="AIR 5023 全开卷实战剧本 PDF"
          className="h-[calc(100vh-14.5rem)] min-h-[680px] w-full border-0 bg-white"
        />
      </div>
    </div>
  );
}

export function VaultCatalogPage() {
  const { openVideoById, watchedIds } = useStudy();
  const [filter, setFilter] = React.useState<CatalogFilter>('all');
  const [query, setQuery] = React.useState('');

  const filteredByDay = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return (['Day1', 'Day2', 'Day3', 'Day4', 'Day5'] as const)
      .map((day) => {
        const items = BILIBILI_VIDEOS.filter((v) => {
          if (v.day !== day) return false;
          if (filter.startsWith('Day') && day !== filter) return false;
          if (filter === 'clipped' && !v.clipped) return false;
          if (filter === 'unwatched' && watchedIds.has(v.id)) return false;
          if (q) {
            const hay = `${v.code} ${v.shortTitle} ${v.fullTitle} ${v.note}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        return { day, items };
      })
      .filter((g) => g.items.length > 0);
  }, [filter, query, watchedIds]);

  return (
    <div className="mx-auto flex w-full max-w-[940px] flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1>视频点播库</h1>
        <p className="text-body text-muted-foreground">
          按复习天数、精剪片段或关键词筛选并播放课程视频。
        </p>
      </header>

      {/* Filter Tabs + Search Input */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs<CatalogFilter>
          aria-label="筛选视频"
          size="sm"
          value={filter}
          onValueChange={setFilter}
          options={[
            { value: 'all', label: '全部 66' },
            { value: 'Day1', label: 'Day 1' },
            { value: 'Day2', label: 'Day 2' },
            { value: 'Day3', label: 'Day 3' },
            { value: 'Day4', label: 'Day 4' },
            { value: 'Day5', label: 'Day 5' },
            { value: 'clipped', label: '精剪 7' },
            { value: 'unwatched', label: '未看' },
          ]}
        />
        <div className="w-full sm:w-64">
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="过滤标题或编号（如 SVD、PID）"
            className="h-9! text-sm!"
          />
        </div>
      </div>

      {/* Grouped Video Cards */}
      <div className="flex flex-col gap-5">
        {filteredByDay.map(({ day, items }) => (
          <div key={day} className="overflow-hidden rounded-2xl bg-card shade-2">
            <div className="border-b border-border bg-(--qi-wash) px-4 py-2.5 text-small font-semibold text-foreground tabular-nums">
              {DAY_LABELS[day]}
            </div>
            <div className="grid gap-2 p-3 sm:grid-cols-2">
              {items.map((v) => {
                const watched = watchedIds.has(v.id);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => openVideoById(v.id)}
                    className="group flex items-center gap-2.5 rounded-xl bg-(--qi-wash) px-3 py-2.5 text-left transition-colors hover:bg-(--qi-wash-strong)"
                  >
                    {watched ? (
                      <Check className="size-4 shrink-0 text-(--qi-success)" aria-hidden="true" />
                    ) : (
                      <Play className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                    )}
                    <span className="shrink-0 rounded-md bg-card px-1.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground ring-1 ring-inset ring-border">
                      {v.code}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">
                      {v.shortTitle}
                    </span>
                    {v.clipped && (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-(--qi-k-tools)/15 px-1.5 py-0.5 text-[10px] font-semibold text-(--qi-warning)">
                        <Scissors className="size-2.5" aria-hidden="true" />
                        精剪
                      </span>
                    )}
                    <span className="shrink-0 font-mono text-[11px] text-(--qi-ink-4) tabular-nums">
                      {v.durationStr}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Local 10 Lecture Review Videos */}
        {filter === 'all' && !query.trim() && (
          <div className="overflow-hidden rounded-2xl bg-card shade-2">
            <div className="border-b border-border bg-(--qi-wash) px-4 py-2.5 text-small font-semibold text-foreground">
              原课件快速导学短片 (Videos/air6023-lecture1..10.mp4 · 10 部)
            </div>
            <div className="grid gap-2 p-3 sm:grid-cols-2">
              {LECTURE_VIDEOS.map((v) => {
                const watched = watchedIds.has(v.id);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => openVideoById(v.id)}
                    className="group flex items-center gap-2.5 rounded-xl bg-(--qi-wash) px-3 py-2.5 text-left transition-colors hover:bg-(--qi-wash-strong)"
                  >
                    {watched ? (
                      <Check className="size-4 shrink-0 text-(--qi-success)" aria-hidden="true" />
                    ) : (
                      <Play className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                    )}
                    <span className="shrink-0 rounded-md bg-card px-1.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground ring-1 ring-inset ring-border">
                      {v.code}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">
                      {v.shortTitle}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-(--qi-ink-4) tabular-nums">
                      {v.sizeMb} MB
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function VaultPdfsPage() {
  const lectures = COURSE_PDFS.filter((p) => p.category === 'Lecture');
  const assignments = COURSE_PDFS.filter((p) => p.category === 'Assignment');

  return (
    <div className="mx-auto flex w-full max-w-[940px] flex-col gap-8">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          COURSE SLIDES &amp; ASSIGNMENTS · 21 PDF FILES
        </span>
        <h1>原版课件与作业 PDF</h1>
        <p className="text-body text-muted-foreground">
          {IS_LOCAL_HOST
            ? '全部 20 份 Prof. Xiaoqiang JI 课程幻灯片与 Assignment 1 原题均通过本地服务直开，点击即可在新标签页流畅查阅。'
            : '当前为 GitHub Pages 线上公开版：为保护校内课件版权与隐私，原版 PDF 未上传至公网仓库；下方保留目录索引，原件请在本机运行工作台查阅。'}
        </p>
      </header>

      {!IS_LOCAL_HOST && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-(--qi-wash) px-4 py-3 text-small text-muted-foreground ring-1 ring-inset ring-border">
          <Lock className="size-4 shrink-0" aria-hidden="true" />
          <span>校内原版 PDF 仅在本地运行（127.0.0.1）时开放点击直开；线上版可完整阅读前 3 章图文精讲、交互实验、五天计划、B 站视频直达与开卷公式卡。</span>
        </div>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-base">作业原题 (Assignments)</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {assignments.map((pdf) =>
            IS_LOCAL_HOST ? (
              <a
                key={pdf.id}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl bg-card p-4 shade-2 transition-shadow hover:shade-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-(--qi-accent-soft) text-(--qi-accent-text)">
                    <FileText className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-medium text-foreground">{pdf.title}</div>
                    <div className="truncate font-mono text-[11px] text-muted-foreground">
                      {pdf.relPath}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <div
                key={pdf.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-muted-foreground">
                    <Lock className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-medium text-foreground">{pdf.title}</div>
                    <div className="truncate font-mono text-[11px] text-muted-foreground">
                      仅本地模式提供原件
                    </div>
                  </div>
                </div>
                <StatusBadge variant="secondary" className="text-[11px]">仅本地</StatusBadge>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-base">全部课程幻灯片 (Lecture 0 – Lecture 10)</h2>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-card shade-2">
          {lectures.map((pdf) => (
            <li key={pdf.id}>
              {IS_LOCAL_HOST ? (
                <a
                  href={pdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 px-4 py-3 text-body transition-colors hover:bg-(--qi-wash)"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span className="truncate font-medium text-foreground">{pdf.title}</span>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <div className="flex items-center justify-between gap-3 px-4 py-3 text-body text-muted-foreground">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Lock className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
                    <span className="truncate">{pdf.title}</span>
                  </div>
                  <span className="font-mono text-[11px]">仅本地</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function VaultCheatSheetPage() {
  const { openVideoById } = useStudy();
  const clippedVideos = BILIBILI_VIDEOS.filter((v) => v.clipped);

  return (
    <div className="mx-auto flex w-full max-w-[940px] flex-col gap-10">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          OPEN-BOOK READY · 8 CORE FORMULA CARDS + 7 CLIPPED VIDEOS
        </span>
        <h1>开卷 8 大核心公式速查卡</h1>
        <p className="text-body text-muted-foreground">
          覆盖 AIR 5023 全学期 8 大高频压轴大题公式（KaTeX 清晰排版），便于考前集中复盘与整理自制考场速查单。
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {FORMULA_CARDS.map((card) => (
          <Panel key={card.id} material="solid" elevation="2" size="lg" className="gap-2.5">
            <h3 className="text-[14px] font-semibold text-foreground">{card.title}</h3>
            <MathBlock className="my-0! px-3! py-3!">{card.latex}</MathBlock>
            <p className="text-small text-muted-foreground">{card.note}</p>
          </Panel>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2>7 部 ffmpeg 精准浓缩剪辑清单</h2>
          <span className="text-small text-muted-foreground">共省约 60 分钟无效观看 · 点击直接播放</span>
        </div>
        <div className="overflow-x-auto rounded-2xl bg-card shade-2">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">日程</th>
                <th className="px-4 py-2.5">精剪视频</th>
                <th className="px-4 py-2.5">时长</th>
                <th className="px-4 py-2.5">裁剪处理说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {clippedVideos.map((v) => (
                <tr key={v.id} className="hover:bg-(--qi-wash)/60">
                  <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{v.day}</td>
                  <td className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => openVideoById(v.id)}
                      className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      <Play className="size-3.5 text-muted-foreground" aria-hidden="true" />
                      <span>
                        {v.code} {v.shortTitle}
                      </span>
                    </button>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs tabular-nums">{v.durationStr}</td>
                  <td className="px-4 py-2.5 text-small text-muted-foreground">{v.clipDesc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
