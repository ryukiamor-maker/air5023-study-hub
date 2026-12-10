import * as React from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, Sparkles } from '@/registry/qi/lib/icons';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Button } from '@/registry/qi/ui/button';
import { Panel } from '@/registry/qi/ui/panel';
import { useStudy, type RouteId } from '@/src/context/StudyContext';

const PUBLISHED_CHAPTERS: {
  route: RouteId;
  num: string;
  dotColor: string;
  lecture: string;
  title: string;
  summary: string;
  readTime: string;
  highlights: string[];
  exercises: string;
}[] = [
  {
    route: 'blog-ch1',
    num: '01',
    dotColor: 'var(--qi-k-chat)',
    lecture: 'Lecture 1 (Part 1 & 2)',
    title: '数学语言与五大证明法：从零读懂机器人论文与证明题',
    summary:
      '把符号读法、公理/定理/引理层级、5 种证明方法的“选型决策树”一次讲透；内置 L 形方块归纳法交互实验与逆否命题真值表，逐行拆解课件全部 5 道经典证明例题与开卷英文写作模板。',
    readTime: '精读约 18 分钟 · 2 个交互图示',
    highlights: ['逻辑符号与 8 大术语图谱', 'L 形瓷砖数学归纳法交互', '5 类证明英文万能句式'],
    exercises: '全覆盖 Lecture 1 全部 5 道证明例题（含 √2 无理数与奇数和）',
  },
  {
    route: 'blog-ch2',
    num: '02',
    dotColor: 'var(--qi-k-files)',
    lecture: 'Lecture 2 (Part 1 & 2) + A1 Q1, Q4(1)',
    title: '向量空间、基变换、线性算子与特征值：看懂「矩阵就是运动」',
    summary:
      '告别死背公理！用“坐标系换尺子”讲透域、子空间、线性无关、基变换矩阵 P、线性算子矩阵表示与复特征值；内置 2D 移动机器人坐标系旋转实验与特征方向探索器，手把手搞定 Assignment 1 Q1 与 Q4(1)。',
    readTime: '精读约 25 分钟 · 2 个交互实验',
    highlights: ['移动机器人旋转基变换交互实验', '特征向量方向探测器 (含 ±j 复根)', 'A1 Q1 线性相关陷阱拆解'],
    exercises: '全覆盖 Lecture 2 核心例题 + Assignment 1 Q1 (10分) & Q4(1) (10分)',
  },
  {
    route: 'blog-ch3',
    num: '03',
    dotColor: 'var(--qi-k-mem)',
    lecture: 'Lecture 3 (Part 1 & 2) + A1 Q2, Q3, Q4(2)',
    title: '内积空间、正交投影、Gram–Schmidt 与最小二乘：机器人拟合的核心武器',
    summary:
      '从曼哈顿距离 vs 欧氏距离出发，用“太阳打影子”建立正交投影与最短误差的几何直觉；一步步走通 Gram–Schmidt 正交化与正规方程 AᵀAx̂ = Aᵀb，并手把手完整推导 Assignment 1 Q2、Q3 与 Q4(2)（40 分核心题）。',
    readTime: '精读约 28 分钟 · 2 个交互实验',
    highlights: ['正交投影 & Gram-Schmidt 拉直实验', 'A1 Q4(2) 残差平方和实时压榨器', 'L3P2 课件小笔误核验'],
    exercises: '全覆盖 Lecture 3 全部例题 + Assignment 1 Q2 (15分)、Q3 (15分)、Q4(2) (10分)',
  },
];

const UPCOMING_CHAPTERS = [
  { num: '04', title: '矩阵分解全家桶（LU / Cholesky / QR / 谱分解 / SVD）+ A1 Q5 (40 分)', lec: 'Lecture 4' },
  { num: '05', title: '刚体位姿、齐次变换与标准 DH (SDH) 正运动学', lec: 'Lecture 5' },
  { num: '06', title: '解析逆运动学 (IK)、几何雅可比与伪逆数值迭代', lec: 'Lecture 6' },
  { num: '07', title: '刚体动力学：牛顿–欧拉与 2R 欧拉–拉格朗日 5 步法', lec: 'Lecture 7' },
  { num: '08', title: '二阶阻尼 ODE、PID 消静差、计算力矩与李雅普诺夫稳定', lec: 'Lecture 8' },
  { num: '09–10', title: '可观测性、Luenberger 状态观测器、多元高斯与卡尔曼滤波', lec: 'Lecture 9–10' },
];

export function BlogIndexPage() {
  const { navigate } = useStudy();

  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-col gap-12">
      {/* Editorial Hero */}
      <header className="flex flex-col gap-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge variant="accent" className="font-mono text-[11px]">
            AIR 5023 · 零基础交互式精讲专栏
          </StatusBadge>
          <span className="font-mono text-[11.5px] text-muted-foreground">
            基于 QìωíQ Design System 构建 · 实装 WebGL2 / Three.js 液态玻璃与 KaTeX 数学排版
          </span>
        </div>
        <h1>从零吃透机器人数学：前 3 章图文精讲与习题全解</h1>
        <p className="max-w-[64ch] text-reading text-muted-foreground">
          专为零基础复习编写的交互式长文专栏。每一章都按「生活直觉 → 交互图示 → 课件核心定义 → 逐步拆解 Lecture 例题 &amp; Assignment 真题 → 开卷模板」的节奏推进，读完即可独立动手写出满分步骤。
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            material="tinted"
            className="bg-(--qi-accent) text-(--qi-on-accent)"
            icon={<BookOpen className="size-3.5" aria-hidden="true" />}
            iconPosition="start"
            onClick={() => navigate('blog-ch1')}
          >
            从第 1 章开始精读
          </Button>
          <Button
            size="sm"
            material="clear"
            icon={<Calendar className="size-3.5" aria-hidden="true" />}
            iconPosition="start"
            onClick={() => navigate('plan-overview')}
          >
            切到 5 天视频刷课计划
          </Button>
        </div>
      </header>

      {/* Published Chapters 1-3 */}
      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="qi-blog-h2-line w-full text-lg font-semibold">
            <span className="font-mono text-xs text-muted-foreground">已上线</span>
            <span>前 3 章完整精讲（覆盖 Lecture 1–3 + Assignment 1 Q1–Q4 共 60 分）</span>
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {PUBLISHED_CHAPTERS.map((ch) => (
            <Panel
              key={ch.route}
              material="solid"
              elevation="2"
              size="lg"
              className="group cursor-pointer gap-4 transition-shadow duration-200 hover:shade-3"
              onClick={() => navigate(ch.route)}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: ch.dotColor }}
                  />
                  <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                    CHAPTER {ch.num}
                  </span>
                  <StatusBadge variant="secondary" className="font-mono text-[11px]">
                    {ch.lecture}
                  </StatusBadge>
                </div>
                <span className="font-mono text-[11.5px] text-muted-foreground">
                  {ch.readTime}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="flex items-center justify-between gap-2 text-[19px] leading-snug font-semibold text-foreground">
                  <span>{ch.title}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </h3>
                <p className="text-body leading-[1.75] text-(--qi-ink-2)">{ch.summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {ch.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 rounded-full bg-(--qi-wash) px-2.5 py-0.5 text-xs text-muted-foreground ring-1 ring-inset ring-border"
                  >
                    <Sparkles className="size-3 opacity-60" aria-hidden="true" />
                    {h}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-small">
                <span className="text-muted-foreground">
                  <strong className="text-foreground">习题闭环：</strong>
                  {ch.exercises}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  开始精读 <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      {/* Upcoming Chapters Roadmap */}
      <section className="flex flex-col gap-3">
        <h2 className="qi-blog-h2-line w-full text-base font-semibold">
          <span className="font-mono text-xs text-muted-foreground">后续规划</span>
          <span>第 4–10 章精讲路线图（目前可先在「五天计划」观看本地视频）</span>
        </h2>
        <ul className="divide-y divide-border rounded-2xl bg-(--qi-wash) px-4 ring-1 ring-inset ring-border">
          {UPCOMING_CHAPTERS.map((u) => (
            <li
              key={u.num}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-body"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {u.num}
                </span>
                <span className="text-(--qi-ink-2)">{u.title}</span>
              </div>
              <StatusBadge variant="outline" className="font-mono text-[11px]">
                {u.lec} · 待续写
              </StatusBadge>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
