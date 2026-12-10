import * as React from 'react';
import {
  ArrowRight,
  BookOpen,
  CircleCheck,
  Play,
  TriangleAlert,
} from '@/registry/qi/lib/icons';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Button } from '@/registry/qi/ui/button';
import { Checkbox } from '@/registry/qi/ui/checkbox';
import { Panel } from '@/registry/qi/ui/panel';
import { ALL_VIDEOS, BILIBILI_VIDEOS } from '@/src/data/courseData';
import { DAY_PLANS, type DayPlan } from '@/src/data/studyPlanData';
import { useStudy, type RouteId } from '@/src/context/StudyContext';
import { PdfChip, VideoChip } from '@/src/components/MediaPills';

export function PlanOverviewPage() {
  const { navigate, openVideoById, watchedIds, checkedIds, totalChecks } = useStudy();
  const pct = ALL_VIDEOS.length ? Math.round((watchedIds.size / ALL_VIDEOS.length) * 100) : 0;

  return (
    <div className="mx-auto flex w-full max-w-[940px] flex-col gap-10">
      {/* Editorial PageHeader */}
      <header className="flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase" lang="en">
              CUHK-SHENZHEN · FALL 2026 · PROF. XIAOQIANG JI
            </span>
            <h1>AIR 5023 五天零基础作战地图</h1>
            <p className="max-w-[62ch] text-body text-muted-foreground">
              面向全开卷 + 计算器 + Homework 母题导向的 5 天极限通关路线。66 部本地 B 站精剪核心课、10 部原课件导学与 21 份原版 PDF 全部就绪，点击任意视频即可在本页 Liquid Glass 影院直接点播。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              size="sm"
              material="tinted"
              className="bg-(--qi-accent) text-(--qi-on-accent)"
              icon={<BookOpen className="size-3.5" aria-hidden="true" />}
              iconPosition="start"
              onClick={() => navigate('blog-index')}
            >
              进入零基础图文精讲
            </Button>
            <Button
              size="sm"
              material="clear"
              icon={<Play className="size-3.5" aria-hidden="true" />}
              iconPosition="start"
              onClick={() => openVideoById('D1_01')}
            >
              从 D1_01 开刷
            </Button>
          </div>
        </div>

        {/* 4-column metric strip */}
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border sm:grid-cols-4">
          <div className="flex flex-col gap-1 border-r border-b border-border p-4 sm:border-b-0">
            <span className="text-small text-muted-foreground">本地视频库</span>
            <span className="text-xl font-semibold tabular-nums">66 + 10 部</span>
            <span className="text-small text-(--qi-ink-4)">3.72 GB · Range 流式秒拖</span>
          </div>
          <div className="flex flex-col gap-1 border-b border-border p-4 sm:border-r sm:border-b-0">
            <span className="text-small text-muted-foreground">ffmpeg 精准浓缩</span>
            <span className="text-xl font-semibold tabular-nums">7 部精剪</span>
            <span className="text-small text-(--qi-ink-4)">剔除闲话/并联/拖块约 60m</span>
          </div>
          <div className="flex flex-col gap-1 border-r border-border p-4">
            <span className="text-small text-muted-foreground">开卷与计算器</span>
            <span className="text-xl font-semibold">Open-Book</span>
            <span className="text-small text-(--qi-ink-4)">纸质资料 + 计算器入场</span>
          </div>
          <div className="flex flex-col gap-1 p-4">
            <span className="text-small text-muted-foreground">当前进度</span>
            <span className="text-xl font-semibold tabular-nums">
              {watchedIds.size} / {ALL_VIDEOS.length}
            </span>
            <span className="text-small text-(--qi-ink-4) tabular-nums">
              清单 {checkedIds.size}/{totalChecks} ({pct}%)
            </span>
          </div>
        </div>
      </header>

      {/* Exam Rules Panel */}
      <Panel material="solid" elevation="2" size="lg" className="gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <CircleCheck className="size-4 text-(--qi-success)" aria-hidden="true" />
          <span>官方考务规则核对与提分策略</span>
        </div>
        <div className="grid gap-2 text-body text-(--qi-ink-2) sm:grid-cols-2 sm:gap-x-6">
          <div>
            <strong className="text-foreground">1. 全开卷：</strong>允许携带任意打印或手写资料（自制 Cheat Sheet / 课件 / 作业解答）。
          </div>
          <div>
            <strong className="text-foreground">2. 命题核心：</strong>考题大量基于 Homework Assignments，每做完一题立刻装订入开卷册。
          </div>
          <div>
            <strong className="text-foreground">3. 允许工具：</strong>仅允许携带科学计算器；严禁手机/电脑/平板及 AI 工具；带校园卡提前 10–15 分钟到场。
          </div>
          <div>
            <strong className="text-foreground">4. 零基础节奏：</strong>先读本应用「精讲博客」建立直觉与例题套路，再配合 1.5x 刷本地精剪视频与实战演练。
          </div>
        </div>
      </Panel>

      {/* 5-Day Cards Grid */}
      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2>五天每日任务总览</h2>
          <span className="text-small text-muted-foreground">点击任意日程进入完整时间表与交互清单</span>
        </div>

        <div className="flex flex-col divide-y divide-border overflow-hidden rounded-2xl bg-card shade-2">
          {DAY_PLANS.map((day) => {
            const vids = BILIBILI_VIDEOS.filter((v) => v.day === day.dayFolder);
            const done = vids.filter((v) => watchedIds.has(v.id)).length;
            const chkDone = day.checklist.filter((c) => checkedIds.has(c.id)).length;
            return (
              <div
                key={day.id}
                className="flex flex-col gap-3 p-5 transition-colors hover:bg-(--qi-wash) sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: day.dotColor }}
                    />
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {day.num}
                    </span>
                    <strong className="text-[15px] font-semibold text-foreground">
                      {day.shortTitle}
                    </strong>
                    <StatusBadge variant="secondary" className="font-mono text-[11px] tabular-nums">
                      视频 {done}/{vids.length}
                    </StatusBadge>
                    <StatusBadge variant="outline" className="font-mono text-[11px] tabular-nums">
                      清单 {chkDone}/{day.checklist.length}
                    </StatusBadge>
                  </div>
                  <p className="text-body text-(--qi-ink-2)">{day.title}</p>
                  <p className="text-small text-muted-foreground">
                    覆盖：{day.coverage} · {day.videoSummary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {day.blogRoute && (
                    <Button
                      size="sm"
                      material="clear"
                      pull={false}
                      onClick={() => navigate(day.blogRoute!)}
                    >
                      图文精讲
                    </Button>
                  )}
                  <Button
                    size="sm"
                    material="clear"
                    pull={false}
                    icon={<ArrowRight className="size-3.5" aria-hidden="true" />}
                    onClick={() => navigate(`plan-${day.id}` as RouteId)}
                  >
                    进入日程
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Two Critical Pitfalls */}
      <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) px-5 py-4 ring-1 ring-inset ring-border">
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
          <TriangleAlert className="size-4 text-(--qi-warning)" aria-hidden="true" />
          <span>两大考场避坑预警（建议写进开卷手册首页）</span>
          <StatusBadge variant="destructive" className="ml-auto text-[11px]">
            避坑预警
          </StatusBadge>
        </div>
        <ol className="flex flex-col gap-1.5 pl-4 text-body text-(--qi-ink-2) list-decimal">
          <li>
            <strong className="text-foreground">DH 参数体系冲突：</strong>本课 <PdfChip id="Lecture 5 part 2-More Forward Kinematics" label="L5P2" />（P22–29）严格采用<strong>标准 DH (SDH / Spong 体系)</strong>，而台大林沛群课程采用改良 DH。视频库已跳过林沛群 DH 集，改用经典标准 DH 专项视频。
          </li>
          <li>
            <strong className="text-foreground">原课件 3 处小笔误订正：</strong>本地 <VideoChip code="L7" label="lecture7.mp4" showDuration={false} /> / <VideoChip code="L8" label="lecture8.mp4" showDuration={false} /> 已标出 L7P1·21、L8P1·22、L8P2·13 三处原稿笔误；此外 L3P2 P24 投影分量应为 3/5 而非 3/3，打印课件请用红笔标出。
          </li>
        </ol>
      </div>
    </div>
  );
}

export function PlanDayPage({ dayId }: { dayId: DayPlan['id'] }) {
  const { navigate, watchedIds, checkedIds, toggleCheck } = useStudy();
  const dayIdx = DAY_PLANS.findIndex((d) => d.id === dayId);
  const day = DAY_PLANS[dayIdx] ?? DAY_PLANS[0];
  const dayVids = BILIBILI_VIDEOS.filter((v) => v.day === day.dayFolder);
  const watchedCount = dayVids.filter((v) => watchedIds.has(v.id)).length;
  const prevDay = dayIdx > 0 ? DAY_PLANS[dayIdx - 1] : null;
  const nextDay = dayIdx < DAY_PLANS.length - 1 ? DAY_PLANS[dayIdx + 1] : null;

  return (
    <div className="mx-auto flex w-full max-w-[940px] flex-col gap-8">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="size-2 rounded-full" style={{ backgroundColor: day.dotColor }} />
          <span className="font-mono text-xs text-muted-foreground tabular-nums">{day.num}</span>
          <StatusBadge variant="secondary">{day.tag}</StatusBadge>
          <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
            {watchedCount} / {dayVids.length} 已看
          </StatusBadge>
        </div>
        <h1>{day.title}</h1>
        <p className="text-body text-muted-foreground">
          覆盖：{day.coverage} · {day.videoSummary}
        </p>
        {day.id === 'day1' && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Button size="sm" material="clear" onClick={() => navigate('blog-ch1')}>
              精讲博客 · 第 1 章 (L1)
            </Button>
            <Button size="sm" material="clear" onClick={() => navigate('blog-ch2')}>
              精讲博客 · 第 2 章 (L2 + A1)
            </Button>
            <Button size="sm" material="clear" onClick={() => navigate('blog-ch3')}>
              精讲博客 · 第 3 章 (L3 + A1)
            </Button>
          </div>
        )}
      </header>

      {/* Dual Cards: Cheat Sheet + Calculator */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Panel material="solid" elevation="2" size="lg" className="gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="size-2 rounded-full bg-(--qi-accent)" />
            <span>今日沉淀入开卷手册（不背，整理可查模板）</span>
          </div>
          <p className="text-body text-(--qi-ink-2)">{day.cheatSheetGoal}</p>
        </Panel>
        <Panel material="solid" elevation="2" size="lg" className="gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="size-2 rounded-full bg-(--qi-success)" />
            <span>今日计算器提速演练</span>
          </div>
          <p className="text-body text-(--qi-ink-2)">{day.calculatorDrill}</p>
        </Panel>
      </div>

      {/* Schedule Table */}
      <div className="overflow-x-auto rounded-2xl bg-card shade-2">
        <table className="w-full border-collapse text-left text-body">
          <thead>
            <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-muted-foreground">
              <th className="w-[15%] px-4 py-3">时段</th>
              <th className="w-[23%] px-4 py-3">章节与重点</th>
              <th className="w-[38%] px-4 py-3">点击直接播放本地视频</th>
              <th className="w-[24%] px-4 py-3">开卷手册与实战</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {day.slots.map((slot, i) => (
              <tr key={i} className="align-top transition-colors hover:bg-(--qi-wash)/60">
                <td className="px-4 py-3.5 tabular-nums">
                  <StatusBadge variant="secondary" className="mb-1.5 text-[11px]">
                    {slot.period}
                  </StatusBadge>
                  <div className="font-mono text-xs font-medium text-foreground">
                    {slot.timeRange}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{slot.duration}</div>
                </td>
                <td className="px-4 py-3.5">
                  <div className="font-medium text-foreground">{slot.topic}</div>
                  {slot.pdfs.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {slot.pdfs.map((p) => (
                        <PdfChip key={p.id} id={p.id} label={p.label} />
                      ))}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex flex-col gap-2">
                    {slot.videoGroups.map((vg, gi) => (
                      <div key={gi} className="flex flex-wrap items-center gap-1.5">
                        {vg.tag && (
                          <StatusBadge
                            variant={
                              vg.tagTone === 'core'
                                ? 'default'
                                : vg.tagTone === 'warn'
                                  ? 'destructive'
                                  : 'secondary'
                            }
                            className="text-[11px]"
                          >
                            {vg.tag}
                          </StatusBadge>
                        )}
                        {vg.codes.map((code) => (
                          <VideoChip key={code} code={code} />
                        ))}
                        {vg.note && (
                          <span className="text-small text-muted-foreground">{vg.note}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <ul className="qi-arrow-list text-[13px] text-(--qi-ink-2)">
                    {slot.drills.map((d, di) => (
                      <li key={di}>{d}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Real QìωíQ Three.js Refractive Checkboxes */}
      <Panel material="muted" elevation="1" size="lg" className="gap-4">
        <div className="flex items-center justify-between gap-2">
          <strong className="text-sm font-semibold">今日过关自检清单（Liquid Glass 交互勾选，自动保存）</strong>
          <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
            {day.checklist.filter((c) => checkedIds.has(c.id)).length} / {day.checklist.length}
          </StatusBadge>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2">
          {day.checklist.map((item) => (
            <div key={item.id} className="rounded-xl bg-card px-3.5 py-2.5 shade-1">
              <Checkbox
                size="sm"
                checked={checkedIds.has(item.id)}
                onChange={() => toggleCheck(item.id)}
                label={item.text}
              />
            </div>
          ))}
        </div>
      </Panel>

      {/* Prev / Next Day Navigation */}
      <div className="flex items-center justify-between border-t border-border pt-6">
        {prevDay ? (
          <Button size="sm" material="clear" onClick={() => navigate(`plan-${prevDay.id}` as RouteId)}>
            ← {prevDay.shortTitle}
          </Button>
        ) : (
          <Button size="sm" material="clear" onClick={() => navigate('plan-overview')}>
            ← 返回五天总览
          </Button>
        )}
        {nextDay && (
          <Button
            size="sm"
            material="tinted"
            className="bg-(--qi-accent) text-(--qi-on-accent)"
            onClick={() => navigate(`plan-${nextDay.id}` as RouteId)}
          >
            {nextDay.shortTitle} →
          </Button>
        )}
      </div>
    </div>
  );
}
