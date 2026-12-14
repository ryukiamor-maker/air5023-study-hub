import * as React from 'react';
import { MotionConfig } from 'motion/react';
import {
  BookOpen,
  Calendar,
  FileText,
  History,
  Monitor,
  Moon,
  Search,
  Sparkle,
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
import {
  SelectionAiToolbar,
  type ExternalOpenRequest,
} from '@/src/components/SelectionAiToolbar';
import { DeepSeekSettingsDialog } from '@/src/components/DeepSeekSettingsDialog';
import { StudyHistoryDialog } from '@/src/components/StudyHistoryDialog';
import { scrollToHighlight } from '@/src/lib/highlightDom';
import {
  useHighlights,
  useQaHistory,
  type QaHistorySession,
  type TextHighlightRecord,
} from '@/src/lib/studyRecords';

interface NavEntry {
  id: RouteId;
  label: string;
  group: string;
  badge?: string;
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
        { id: 'blog-ch1', label: '第 1 章 · 证明方法', group: '章节', badge: 'L1' },
        { id: 'blog-ch2', label: '第 2 章 · 线代基变换', group: '章节', badge: 'L2' },
        { id: 'blog-ch3', label: '第 3 章 · 内积最小二乘', group: '章节', badge: 'L3' },
        { id: 'blog-ch4', label: '第 4 章 · 矩阵分解 SVD', group: '章节', badge: 'L4' },
        { id: 'blog-ch5', label: '第 5 章 · 位姿与标准 DH', group: '章节', badge: 'L5' },
        { id: 'blog-ch6', label: '第 6 章 · 逆运动学雅可比', group: '章节', badge: 'L6' },
        { id: 'blog-ch7', label: '第 7 章 · 刚体动力学', group: '章节', badge: 'L7' },
        { id: 'blog-ch8', label: '第 8 章 · 控制与稳定性', group: '章节', badge: 'L8' },
        { id: 'blog-ch9', label: '第 9 章 · 状态观测器', group: '章节', badge: 'L9' },
        { id: 'blog-ch10', label: '第 10 章 · 随机估计高斯', group: '章节', badge: 'L10' },
      ],
    },
  ],
  hw: [
    {
      group: '总览',
      items: [{ id: 'hw-index', label: '作业 13 题总览', group: '总览' }],
    },
    {
      group: '逐题零基础精解',
      items: [
        { id: 'hw-1', label: 'Assignment 1 · Q1–Q5', group: '逐题零基础精解', badge: '5 题' },
        { id: 'hw-2', label: 'Assignment 2 · Q1–Q3', group: '逐题零基础精解', badge: '3 题' },
        { id: 'hw-3', label: 'Assignment 3 · Q1–Q5', group: '逐题零基础精解', badge: '5 题' },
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
      })),
    },
  ],
  vault: [
    {
      group: '离线资源与考场手册',
      items: [
        { id: 'vault-playbook', label: '开卷实战 PDF', group: '离线资源与考场手册', badge: '8 页' },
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
  'hw-index': { spaceLabel: '作业精解', group: 'HW1–HW3', title: '作业逐题零基础精解总览' },
  'hw-1': { spaceLabel: '作业精解', group: 'Assignment 1', title: 'Assignment 1 · Q1–Q5 零基础精解' },
  'hw-2': { spaceLabel: '作业精解', group: 'Assignment 2', title: 'Assignment 2 · Q1–Q3 零基础精解' },
  'hw-3': { spaceLabel: '作业精解', group: 'Assignment 3', title: 'Assignment 3 · Q1–Q5 零基础精解' },
  'plan-overview': { spaceLabel: '五天计划', group: '作战全局', title: '五天零基础作战地图' },
  'plan-day1': { spaceLabel: '五天计划', group: 'Day 1', title: 'Day 1 · 证明与线代' },
  'plan-day2': { spaceLabel: '五天计划', group: 'Day 2', title: 'Day 2 · 矩阵分解与位姿' },
  'plan-day3': { spaceLabel: '五天计划', group: 'Day 3', title: 'Day 3 · 标准 DH 与运动学' },
  'plan-day4': { spaceLabel: '五天计划', group: 'Day 4', title: 'Day 4 · 动力学与控制' },
  'plan-day5': { spaceLabel: '五天计划', group: 'Day 5', title: 'Day 5 · 观测器与卡尔曼' },
  'vault-playbook': { spaceLabel: '资料库', group: '开卷考场', title: '开卷实战剧本 PDF（Casio fx-991CN X 版）' },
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
        {/* Reserved blank space above space tabs */}
        <div className="h-3" aria-hidden="true" />

        {/* QìωíQ signature 3-space Liquid Glass Tabs switcher — compact & centered */}
        <div className="flex justify-center">
          <Tabs<WorkspaceSpace>
            aria-label="切换学习空间"
            size="sm"
            value={space}
            onValueChange={(next) => {
              switchSpace(next);
              if (isMobile) setOpenMobile(false);
            }}
            options={[
              { value: 'blog', label: '博客' },
              { value: 'hw', label: '作业' },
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
              {space !== 'hw' && (
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => handleNav('hw-index')}>
                    <FileText className="size-4 text-muted-foreground" />
                    <span className="truncate">进入作业逐题精解</span>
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
  const { theme, setTheme, route, navigate, setSearchOpen } = useStudy();
  const [aiSettingsOpen, setAiSettingsOpen] = React.useState(false);
  const [historyOpen, setHistoryOpen] = React.useState(false);
  const [historyTab, setHistoryTab] = React.useState<'qa' | 'highlights'>('qa');
  const [externalOpenRequest, setExternalOpenRequest] =
    React.useState<ExternalOpenRequest | null>(null);
  const externalSeqRef = React.useRef(0);
  const qaHistory = useQaHistory();
  const highlights = useHighlights();
  const totalRecords = qaHistory.length + highlights.length;
  const meta = ROUTE_META[route];

  React.useEffect(() => {
    document.title = `${meta.title} · AIR 5023`;
  }, [meta.title]);

  const handleOpenHistory = React.useCallback((tab: 'qa' | 'highlights' = 'qa') => {
    setHistoryTab(tab);
    setHistoryOpen(true);
  }, []);

  const handleContinueQa = React.useCallback(
    (session: QaHistorySession) => {
      if (session.route !== route) {
        navigate(session.route);
        window.setTimeout(() => {
          setExternalOpenRequest({ kind: 'session', session, seq: ++externalSeqRef.current });
        }, 80);
      } else {
        setExternalOpenRequest({ kind: 'session', session, seq: ++externalSeqRef.current });
      }
    },
    [route, navigate],
  );

  const handleAskHighlight = React.useCallback(
    (highlight: TextHighlightRecord) => {
      if (highlight.route !== route) {
        navigate(highlight.route);
        window.setTimeout(() => {
          setExternalOpenRequest({ kind: 'highlight-qa', highlight, seq: ++externalSeqRef.current });
        }, 80);
      } else {
        setExternalOpenRequest({ kind: 'highlight-qa', highlight, seq: ++externalSeqRef.current });
      }
    },
    [route, navigate],
  );

  const handleLocateHighlight = React.useCallback(
    (highlight: TextHighlightRecord) => {
      const attemptScroll = (triesLeft: number) => {
        if (scrollToHighlight(highlight.id) || triesLeft <= 0) return;
        window.setTimeout(() => attemptScroll(triesLeft - 1), 120);
      };
      if (highlight.route !== route) {
        navigate(highlight.route);
        window.setTimeout(() => attemptScroll(12), 140);
      } else {
        attemptScroll(4);
      }
    },
    [route, navigate],
  );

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

            {/* All controls strictly sm (32px) with >= 8px gap */}
            <div className="ml-auto flex shrink-0 items-center gap-2 max-[380px]:[&_button]:px-2">
              <Button
                size="sm"
                material="clear"
                pull={false}
                className="gap-1.5 px-3"
                aria-label="查看问答记录与荧光标注"
                onClick={() => handleOpenHistory('qa')}
              >
                <History className="size-4" aria-hidden="true" />
                <span className="hidden text-xs xl:inline">记录</span>
                {totalRecords > 0 && (
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums max-[380px]:sr-only">
                    {totalRecords}
                  </span>
                )}
              </Button>

              <Button
                size="sm"
                material="clear"
                pull={false}
                className="gap-1.5 px-3"
                aria-label="DeepSeek 接口配置"
                onClick={() => setAiSettingsOpen(true)}
              >
                <Sparkle className="size-4" aria-hidden="true" />
                <span className="hidden text-xs xl:inline">DeepSeek</span>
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
        route={route}
        pageTitle={meta.title}
        onOpenHistory={handleOpenHistory}
        externalOpenRequest={externalOpenRequest}
        onConsumeExternalOpenRequest={() => setExternalOpenRequest(null)}
      />
      <DeepSeekSettingsDialog open={aiSettingsOpen} onOpenChange={setAiSettingsOpen} />
      <StudyHistoryDialog
        open={historyOpen}
        onOpenChange={setHistoryOpen}
        defaultTab={historyTab}
        onContinueQa={handleContinueQa}
        onAskHighlight={handleAskHighlight}
        onLocateHighlight={handleLocateHighlight}
      />

      <Toaster
        side="bottom"
        align="end"
        title="通知"
        labels={{ less: '收起', clear: '清空' }}
      />
    </MotionConfig>
  );
}
