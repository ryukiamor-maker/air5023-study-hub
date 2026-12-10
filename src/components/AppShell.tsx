import * as React from 'react';
import { MotionConfig } from 'motion/react';
import {
  BookOpen,
  Calendar,
  FileText,
  Layers,
  Monitor,
  Moon,
  Printer,
  Search,
  Sparkles,
  Sun,
} from '@/registry/qi/lib/icons';
import { Button } from '@/registry/qi/ui/button';
import { Kbd } from '@/registry/qi/ui/kbd';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/registry/qi/ui/sidebar';
import { Tabs } from '@/registry/qi/ui/tabs';
import { Toaster } from '@/registry/qi/ui/toast';
import { ALL_VIDEOS, BILIBILI_VIDEOS } from '@/src/data/courseData';
import { DAY_PLANS } from '@/src/data/studyPlanData';
import {
  useStudy,
  type RouteId,
  type ThemePreference,
  type WorkspaceSpace,
} from '@/src/context/StudyContext';
import { VideoDialog } from '@/src/components/VideoDialog';
import { CommandSearch } from '@/src/components/CommandSearch';
import { SelectionAiToolbar } from '@/src/components/SelectionAiToolbar';
import { DeepSeekSettingsDialog } from '@/src/components/DeepSeekSettingsDialog';
import { useDeepSeekConfig } from '@/src/lib/deepseek';

interface NavEntry {
  id: RouteId;
  label: string;
  group: string;
  badge?: string;
  dotColor?: string;
}

const NAV_BY_SPACE: Record<WorkspaceSpace, { group: string; items: NavEntry[] }[]> = {
  blog: [
    {
      group: '目录',
      items: [{ id: 'blog-index', label: '课程精讲总览', group: '目录' }],
    },
    {
      group: '章节',
      items: [
        {
          id: 'blog-ch1',
          label: '第 1 章 · 证明方法',
          group: '章节',
          dotColor: 'var(--qi-k-chat)',
          badge: 'L1',
        },
        {
          id: 'blog-ch2',
          label: '第 2 章 · 线代基变换',
          group: '章节',
          dotColor: 'var(--qi-k-files)',
          badge: 'L2',
        },
        {
          id: 'blog-ch3',
          label: '第 3 章 · 内积最小二乘',
          group: '章节',
          dotColor: 'var(--qi-k-mem)',
          badge: 'L3',
        },
        {
          id: 'blog-ch4',
          label: '第 4 章 · 矩阵分解 SVD',
          group: '章节',
          dotColor: 'var(--qi-k-tools)',
          badge: 'L4',
        },
        {
          id: 'blog-ch5',
          label: '第 5 章 · 位姿与标准 DH',
          group: '章节',
          dotColor: 'var(--qi-k-sys)',
          badge: 'L5',
        },
        {
          id: 'blog-ch6',
          label: '第 6 章 · 逆运动学雅可比',
          group: '章节',
          dotColor: 'var(--qi-k-chat)',
          badge: 'L6',
        },
        {
          id: 'blog-ch7',
          label: '第 7 章 · 刚体动力学',
          group: '章节',
          dotColor: 'var(--qi-k-files)',
          badge: 'L7',
        },
        {
          id: 'blog-ch8',
          label: '第 8 章 · 控制与稳定性',
          group: '章节',
          dotColor: 'var(--qi-k-mem)',
          badge: 'L8',
        },
        {
          id: 'blog-ch9',
          label: '第 9 章 · 状态观测器',
          group: '章节',
          dotColor: 'var(--qi-k-tools)',
          badge: 'L9',
        },
        {
          id: 'blog-ch10',
          label: '第 10 章 · 随机估计高斯',
          group: '章节',
          dotColor: 'var(--qi-k-sys)',
          badge: 'L10',
        },
      ],
    },
  ],
  plan: [
    {
      group: '作战全局',
      items: [{ id: 'plan-overview', label: '五天作战地图', group: '作战全局' }],
    },
    {
      group: '每日任务拆解',
      items: DAY_PLANS.map((d) => ({
        id: `plan-${d.id}` as RouteId,
        label: d.shortTitle,
        group: '每日任务拆解',
        dotColor: d.dotColor,
      })),
    },
  ],
  vault: [
    {
      group: '离线资源与考场手册',
      items: [
        { id: 'vault-catalog', label: '66 部本地视频库', group: '离线资源与考场手册', badge: '66+10' },
        { id: 'vault-pdfs', label: '原版课件与作业 PDF', group: '离线资源与考场手册', badge: '21' },
        { id: 'vault-cheatsheet', label: '开卷公式速查卡', group: '离线资源与考场手册', badge: '8 卡' },
      ],
    },
  ],
};

const ROUTE_META: Record<RouteId, { spaceLabel: string; group: string; title: string }> = {
  'blog-index': { spaceLabel: '精讲博客', group: '零基础图文精讲', title: '课程精讲总览' },
  'blog-ch1': { spaceLabel: '精讲博客', group: 'Lecture 1', title: '第 1 章 · 数学语言与五大证明法' },
  'blog-ch2': { spaceLabel: '精讲博客', group: 'Lecture 2 + A1', title: '第 2 章 · 向量空间、基变换与特征值' },
  'blog-ch3': { spaceLabel: '精讲博客', group: 'Lecture 3 + A1', title: '第 3 章 · 内积、正交投影与最小二乘' },
  'blog-ch4': { spaceLabel: '精讲博客', group: 'Lecture 4 + A1 Q5', title: '第 4 章 · 矩阵分解全家桶与 SVD' },
  'blog-ch5': { spaceLabel: '精讲博客', group: 'Lecture 5', title: '第 5 章 · 刚体位姿、齐次变换与标准 DH' },
  'blog-ch6': { spaceLabel: '精讲博客', group: 'Lecture 6', title: '第 6 章 · 解析逆运动学、雅可比与数值 IK' },
  'blog-ch7': { spaceLabel: '精讲博客', group: 'Lecture 7', title: '第 7 章 · 刚体动力学：虚功、牛顿–欧拉与拉格朗日' },
  'blog-ch8': { spaceLabel: '精讲博客', group: 'Lecture 8', title: '第 8 章 · 机器人控制、PID、计算力矩与 Lyapunov' },
  'blog-ch9': { spaceLabel: '精讲博客', group: 'Lecture 9', title: '第 9 章 · 可观测性、Luenberger 观测器与分离原理' },
  'blog-ch10': { spaceLabel: '精讲博客', group: 'Lecture 10', title: '第 10 章 · 全维观测器、贝叶斯高斯融合与随机估计' },
  'plan-overview': { spaceLabel: '五天计划', group: '作战全局', title: '五天零基础作战地图' },
  'plan-day1': { spaceLabel: '五天计划', group: 'Day 1', title: 'Day 1 · 证明与线代' },
  'plan-day2': { spaceLabel: '五天计划', group: 'Day 2', title: 'Day 2 · 矩阵分解与位姿' },
  'plan-day3': { spaceLabel: '五天计划', group: 'Day 3', title: 'Day 3 · 标准 DH 与运动学' },
  'plan-day4': { spaceLabel: '五天计划', group: 'Day 4', title: 'Day 4 · 动力学与控制' },
  'plan-day5': { spaceLabel: '五天计划', group: 'Day 5', title: 'Day 5 · 观测器与卡尔曼' },
  'vault-catalog': { spaceLabel: '资料库', group: '本地视频', title: '全部 66 部本地视频点播库' },
  'vault-pdfs': { spaceLabel: '资料库', group: '课件与作业', title: '原版 Lecture 与 Assignment PDF' },
  'vault-cheatsheet': { spaceLabel: '资料库', group: '开卷考场', title: '8 大核心公式速查卡与精剪清单' },
};

function SidebarInner() {
  const {
    space,
    route,
    navigate,
    switchSpace,
    watchedIds,
    checkedIds,
    totalChecks,
    resetProgress,
  } = useStudy();
  const { isMobile, setOpenMobile } = useSidebar();

  const handleNav = (id: RouteId) => {
    navigate(id);
    if (isMobile) setOpenMobile(false);
  };

  const pct = ALL_VIDEOS.length > 0 ? Math.round((watchedIds.size / ALL_VIDEOS.length) * 100) : 0;

  const dayCounts = React.useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    for (const d of ['Day1', 'Day2', 'Day3', 'Day4', 'Day5'] as const) {
      const vids = BILIBILI_VIDEOS.filter((v) => v.day === d);
      map[d] = {
        total: vids.length,
        done: vids.filter((v) => watchedIds.has(v.id)).length,
      };
    }
    return map;
  }, [watchedIds]);

  return (
    <>
      <SidebarHeader>
        <button
          type="button"
          onClick={() => handleNav('blog-index')}
          className="flex items-center gap-2.5 rounded-xl px-3 pt-1 pb-2 text-left font-display text-base leading-5 font-semibold tracking-[-0.015em] text-foreground transition-colors hover:bg-(--qi-wash-strong)"
        >
          <Layers className="size-icon-sm shrink-0 text-(--qi-accent-text)" />
          <span>AIR 5023 学习工作台</span>
        </button>

        {/* QìωíQ signature 3-space Liquid Glass Tabs switcher */}
        <div className="mx-1 mt-1">
          <Tabs<WorkspaceSpace>
            aria-label="切换学习空间"
            size="sm"
            value={space}
            onValueChange={(next) => {
              switchSpace(next);
              if (isMobile) setOpenMobile(false);
            }}
            className="grid w-full grid-cols-3"
            options={[
              { value: 'blog', label: '博客' },
              { value: 'plan', label: '计划' },
              { value: 'vault', label: '资料' },
            ]}
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        {NAV_BY_SPACE[space].map((grp) => (
          <SidebarGroup key={`${space}-${grp.group}`}>
            <SidebarGroupLabel>{grp.group}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {grp.items.map((item) => {
                  const active = route === item.id;
                  const dayMatch = item.id.match(/^plan-day([1-5])$/);
                  const countInfo = dayMatch ? dayCounts[`Day${dayMatch[1]}`] : null;
                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton isActive={active} onClick={() => handleNav(item.id)}>
                        {item.dotColor && (
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.dotColor }}
                          />
                        )}
                        <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        {countInfo ? (
                          <span className="shrink-0 font-mono text-[11px] text-(--qi-ink-4) tabular-nums">
                            {countInfo.done}/{countInfo.total}
                          </span>
                        ) : item.badge ? (
                          <span className="shrink-0 font-mono text-[11px] text-(--qi-ink-4) tabular-nums">
                            {item.badge}
                          </span>
                        ) : null}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        {/* Quick cross-space shortcuts */}
        <SidebarGroup>
          <SidebarGroupLabel>快速直达</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {space !== 'blog' && (
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => handleNav('blog-ch1')}>
                    <BookOpen className="size-4 text-muted-foreground" />
                    <span className="truncate">进入零基础精讲博客</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
              {space !== 'plan' && (
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => handleNav('plan-overview')}>
                    <Calendar className="size-4 text-muted-foreground" />
                    <span className="truncate">查看 5 天刷课计划</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
              {space !== 'vault' && (
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => handleNav('vault-cheatsheet')}>
                    <FileText className="size-4 text-muted-foreground" />
                    <span className="truncate">打开开卷公式速查卡</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex flex-col gap-2 rounded-2xl bg-(--qi-wash-strong) p-3.5">
          <div className="flex items-baseline justify-between text-small text-muted-foreground tabular-nums">
            <span>本地视频已看</span>
            <strong className="font-mono font-semibold text-foreground">
              {watchedIds.size}/{ALL_VIDEOS.length}
            </strong>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-(--qi-accent) transition-[width] duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-baseline justify-between text-small text-muted-foreground tabular-nums">
            <span>复习清单</span>
            <strong className="font-mono font-semibold text-foreground">
              {checkedIds.size}/{totalChecks}
            </strong>
          </div>
          {(watchedIds.size > 0 || checkedIds.size > 0) && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('确定清空本地已看视频与清单勾选记录吗？')) resetProgress();
              }}
              className="mt-0.5 text-left text-[11px] text-(--qi-ink-4) transition-colors hover:text-(--qi-danger)"
            >
              重置学习记录
            </button>
          )}
        </div>
      </SidebarFooter>
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, setTheme, route, space, switchSpace, setSearchOpen } = useStudy();
  const { hasUsableKey } = useDeepSeekConfig();
  const [aiSettingsOpen, setAiSettingsOpen] = React.useState(false);
  const meta = ROUTE_META[route];

  React.useEffect(() => {
    document.title = `${meta.title} · AIR 5023`;
  }, [meta.title]);

  return (
    <MotionConfig reducedMotion="user">
      <SidebarProvider>
        <Sidebar
          mobileTitle="AIR 5023 导航"
          mobileDescription="切换精讲博客、五天复习计划与本地视频资料库。"
        >
          <SidebarInner />
        </Sidebar>

        <SidebarInset className="h-svh overflow-y-auto">
          <header
            data-qi-chrome=""
            className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/88 px-3 backdrop-blur-md dark:bg-background/92"
          >
            <SidebarTrigger label="切换侧边栏 (⌘B)" />

            <nav aria-label="页面路径" className="flex min-w-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => switchSpace(space)}
                className="hidden shrink-0 rounded-md bg-(--qi-accent-soft) px-2 py-0.5 text-[11px] font-medium text-(--qi-accent-text) transition-opacity hover:opacity-80 md:inline"
              >
                {meta.spaceLabel}
              </button>
              <span
                aria-hidden="true"
                className="hidden shrink-0 text-small text-muted-foreground md:inline"
              >
                /
              </span>
              <span className="truncate text-small font-medium text-foreground">{meta.title}</span>
            </nav>

            {/* All controls strictly sm (32px) with >= 8px gap */}
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <Button
                size="sm"
                material="clear"
                pull={false}
                className="gap-1.5 px-3"
                aria-label="配置 DeepSeek 划词 AI 解释与翻译"
                onClick={() => setAiSettingsOpen(true)}
              >
                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full ${
                    hasUsableKey ? 'bg-(--qi-success)' : 'bg-(--qi-ink-4)'
                  }`}
                />
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span className="hidden text-xs xl:inline">划词 AI</span>
              </Button>

              <Button
                size="sm"
                material="clear"
                pull={false}
                className="gap-1.5 px-3"
                aria-label="搜索课程内容、视频与课件"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="size-3.5" aria-hidden="true" />
                <span className="hidden text-xs lg:inline">搜索</span>
                <Kbd className="hidden lg:inline-flex">⌘K</Kbd>
              </Button>

              <Tabs<ThemePreference>
                aria-label="切换外观主题"
                size="sm"
                value={theme}
                onValueChange={setTheme}
                options={[
                  { value: 'light', label: '', icon: <Sun className="size-3.5" />, 'aria-label': '浅色模式' },
                  { value: 'dark', label: '', icon: <Moon className="size-3.5" />, 'aria-label': '深色模式' },
                  { value: 'system', label: '', icon: <Monitor className="size-3.5" />, 'aria-label': '跟随系统' },
                ]}
              />

              <Button
                size="sm"
                material="tinted"
                pull={false}
                className="bg-(--qi-accent) text-(--qi-on-accent)"
                icon={<Printer className="size-3.5" aria-hidden="true" />}
                iconPosition="start"
                onClick={() => window.print()}
                aria-label="打印当前页面"
              >
                <span className="hidden sm:inline">打印开卷版</span>
              </Button>
            </div>
          </header>

          <main
            id="qi-main"
            tabIndex={-1}
            data-qi-main=""
            className="@container mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-6 pt-10 pb-24 outline-none"
          >
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>

      <VideoDialog />
      <CommandSearch />
      <SelectionAiToolbar
        pageTitle={meta.title}
        onOpenSettings={() => setAiSettingsOpen(true)}
      />
      <DeepSeekSettingsDialog open={aiSettingsOpen} onOpenChange={setAiSettingsOpen} />

      <Toaster
        side="bottom"
        align="end"
        title="通知"
        labels={{ less: '收起', clear: '清空' }}
      />
    </MotionConfig>
  );
}
