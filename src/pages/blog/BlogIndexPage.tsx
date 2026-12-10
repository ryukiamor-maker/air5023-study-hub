import * as React from 'react';
import { ArrowUpRight, BookOpen, Calendar } from '@/registry/qi/lib/icons';
import { Button } from '@/registry/qi/ui/button';
import { Panel } from '@/registry/qi/ui/panel';
import { useStudy, type RouteId } from '@/src/context/StudyContext';

interface ChapterCardMeta {
  route: RouteId;
  num: string;
  phase: 'math' | 'kinematics' | 'dynamics' | 'estimation';
  dotColor: string;
  lecture: string;
  title: string;
  summary: string;
}

const PUBLISHED_CHAPTERS: ChapterCardMeta[] = [
  {
    route: 'blog-ch1',
    num: '01',
    phase: 'math',
    dotColor: 'var(--qi-k-chat)',
    lecture: 'Lecture 1',
    title: '数学语言与五大证明法',
    summary: '逻辑量词、直接证明、穷举法、逆否命题、数学归纳法与反证法，覆盖课件全部 5 道证明例题。',
  },
  {
    route: 'blog-ch2',
    num: '02',
    phase: 'math',
    dotColor: 'var(--qi-k-files)',
    lecture: 'Lecture 2 · A1 Q1, Q4(1)',
    title: '向量空间、基变换、线性算子与特征值',
    summary: '域、子空间、线性无关、基变换矩阵 P、线性算子矩阵表示与复特征值，含 Assignment 1 Q1 与 Q4(1) 推导。',
  },
  {
    route: 'blog-ch3',
    num: '03',
    phase: 'math',
    dotColor: 'var(--qi-k-mem)',
    lecture: 'Lecture 3 · A1 Q2, Q3, Q4(2)',
    title: '内积空间、正交投影、Gram–Schmidt 与最小二乘',
    summary: '范数、柯西不等式、正交投影、Gram–Schmidt 正交化与正规方程，含 Assignment 1 Q2、Q3 与 Q4(2) 推导。',
  },
  {
    route: 'blog-ch4',
    num: '04',
    phase: 'math',
    dotColor: 'var(--qi-k-tools)',
    lecture: 'Lecture 4 · A1 Q5',
    title: '矩阵分解与奇异值分解（SVD）',
    summary: 'LU、对称正定与 Cholesky、QR、实对称谱分解与 SVD 奇异值分解，含 Assignment 1 Q5 完整推导。',
  },
  {
    route: 'blog-ch5',
    num: '05',
    phase: 'kinematics',
    dotColor: 'var(--qi-k-sys)',
    lecture: 'Lecture 5',
    title: '刚体位姿、齐次变换与标准 DH 正运动学',
    summary: '旋转矩阵 SO(3) 与左右乘规则、欧拉角与万向锁、轴角与四元数、齐次变换 SE(3) 及标准 DH 建模。',
  },
  {
    route: 'blog-ch6',
    num: '06',
    phase: 'kinematics',
    dotColor: 'var(--qi-k-chat)',
    lecture: 'Lecture 6',
    title: '解析逆运动学、雅可比与伪逆数值迭代',
    summary: '2R/3R 解析逆解与 atan2、工作空间与多解性、Pieper 准则、几何雅可比、奇异点与伪逆/DLS 数值求解。',
  },
  {
    route: 'blog-ch7',
    num: '07',
    phase: 'dynamics',
    dotColor: 'var(--qi-k-files)',
    lecture: 'Lecture 7',
    title: '刚体动力学：虚功、牛顿–欧拉与拉格朗日',
    summary: '虚功静力 τ = JᵀF、动系求导、惯性张量与平行轴定理、Newton–Euler 递推与 2R 欧拉–拉格朗日建模。',
  },
  {
    route: 'blog-ch8',
    num: '08',
    phase: 'dynamics',
    dotColor: 'var(--qi-k-mem)',
    lecture: 'Lecture 8',
    title: '机器人控制、PID、计算力矩与 Lyapunov 稳定性',
    summary: '视觉伺服、三类阻尼二阶 ODE、PD/PID 稳态误差分析、控制律划分、计算力矩与 Lyapunov 直接法。',
  },
  {
    route: 'blog-ch9',
    num: '09',
    phase: 'estimation',
    dotColor: 'var(--qi-k-tools)',
    lecture: 'Lecture 9',
    title: '可观测性、Luenberger 观测器与分离原理',
    summary: '状态空间、双水箱反例、可观测性矩阵、对偶与可检性、Luenberger 观测器极点配置与分离原理证明。',
  },
  {
    route: 'blog-ch10',
    num: '10',
    phase: 'estimation',
    dotColor: 'var(--qi-k-sys)',
    lecture: 'Lecture 10',
    title: '全维观测器、贝叶斯高斯融合与随机估计',
    summary: '全维观测器极点配置、汽轮机不可观分析、含噪声状态空间、贝叶斯高斯融合与多元高斯协方差椭球。',
  },
];

const PHASES: { id: ChapterCardMeta['phase']; code: string; label: string }[] = [
  { id: 'math', code: '01', label: '证明与线性代数' },
  { id: 'kinematics', code: '02', label: '机器人运动学' },
  { id: 'dynamics', code: '03', label: '动力学与控制' },
  { id: 'estimation', code: '04', label: '观测器与随机估计' },
];

export function BlogIndexPage() {
  const { navigate } = useStudy();

  return (
    <div className="mx-auto flex w-full max-w-[780px] flex-col gap-11">
      <header className="flex flex-col gap-4 border-b border-border pb-7">
        <h1>AIR 5023 课程精讲</h1>
        <p className="max-w-[58ch] text-reading text-muted-foreground">
          覆盖 Lecture 1–10 与 Assignment 1 的概念拆解、交互图示与完整例题推导。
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
            从第 1 章开始
          </Button>
          <Button
            size="sm"
            material="clear"
            icon={<Calendar className="size-3.5" aria-hidden="true" />}
            iconPosition="start"
            onClick={() => navigate('plan-overview')}
          >
            五天计划
          </Button>
        </div>
      </header>

      {PHASES.map((phase) => {
        const chapters = PUBLISHED_CHAPTERS.filter((c) => c.phase === phase.id);
        return (
          <section key={phase.id} className="flex flex-col gap-4">
            <h2 className="qi-blog-h2-line w-full text-base font-semibold">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {phase.code}
              </span>
              <span>{phase.label}</span>
            </h2>

            <div className="flex flex-col gap-3.5">
              {chapters.map((ch) => (
                <Panel
                  key={ch.route}
                  material="solid"
                  elevation="2"
                  size="lg"
                  className="group cursor-pointer gap-2.5 transition-shadow duration-200 hover:shade-3"
                  onClick={() => navigate(ch.route)}
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: ch.dotColor }}
                    />
                    <span>{ch.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ch.lecture}</span>
                  </div>

                  <h3 className="flex items-center justify-between gap-2 text-[18px] leading-snug font-semibold text-foreground">
                    <span>{ch.title}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </h3>

                  <p className="text-body leading-[1.7] text-(--qi-ink-2)">{ch.summary}</p>
                </Panel>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
