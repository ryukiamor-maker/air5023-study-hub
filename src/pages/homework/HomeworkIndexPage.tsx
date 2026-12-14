import * as React from 'react';
import { ArrowRight, ArrowUpRight, FileText } from '@/registry/qi/lib/icons';
import { Button } from '@/registry/qi/ui/button';
import { useStudy, type RouteId } from '@/src/context/StudyContext';

interface HomeworkQuestionMeta {
  code: string;
  pts: string;
  title: string;
  focus: string;
}

interface HomeworkSetMeta {
  route: RouteId;
  num: string;
  label: string;
  title: string;
  summary: string;
  questions: HomeworkQuestionMeta[];
}

const HOMEWORK_SETS: HomeworkSetMeta[] = [
  {
    route: 'hw-1',
    num: 'HW1',
    label: 'Assignment 1 · 100 pts',
    title: '线性代数核心与奇异值分解（SVD）',
    summary: '15 个小问，先讲概念再跟着原题计算。含中英题干、坐标旋转演示、fx-999CN CW II 按键和逐题复盘。',
    questions: [
      { code: 'Q1', pts: '10pt', title: '线性映射与换基矩阵', focus: '为什么只选两根？用 F 表示 G，按列填结果' },
      { code: 'Q2', pts: '15pt', title: '向量正交、投影与单位化', focus: 'u·v = 0、正交投影公式、模长单位化' },
      { code: 'Q3', pts: '15pt', title: '标准正交基与正交矩阵', focus: '6 项正交验证、免求逆展开、Q⁻¹ = Qᵀ' },
      { code: 'Q4', pts: '20pt', title: '2D 机器人旋转与最小二乘', focus: '转动坐标轴，分清方向，再按行解两次方程组' },
      { code: 'Q5', pts: '40pt', title: 'SVD、谱分解与机器人应用', focus: '特征对、两种 SVD、谱分解对比与 5 个应用' },
    ],
  },
  {
    route: 'hw-2',
    num: 'HW2',
    label: 'Assignment 2 · 100 pts',
    title: '运动学 D-H 证明、2R 雅可比与单连杆动力学',
    summary: '从齐次变换矩阵、偏导数与刚体转动惯量等前置概念讲起，拆透 D-H 存在唯一性、50 分雅可比奇异点与两种动力学建法。',
    questions: [
      { code: 'Q1', pts: '30pt', title: 'D-H 参数存在性与唯一性证明', focus: 'Rz → Tz → Tx → Rx 四步构造与矩阵元素反解' },
      { code: 'Q2', pts: '50pt', title: '2R 平面机械臂雅可比全分析', focus: '偏导数、Moore-Penrose 伪逆 4 条检验、奇异点 θ₂ = kπ' },
      { code: 'Q3', pts: '20pt', title: '1-DOF 单连杆动力学建模', focus: 'Newton-Euler 前后递推 & Lagrangian 能量法（含官方笔误勘误）' },
    ],
  },
  {
    route: 'hw-3',
    num: 'HW3',
    label: 'Assignment 3 · 100 pts',
    title: '直流电机极点配置、能控能观、Lyapunov 与高斯',
    summary: '从物理建模、特征多项式与碗里滚小球的稳定性直觉讲起，修复官方手写解答的符号与算术坑并补全 LaSalle 证明。',
    questions: [
      { code: 'Q1', pts: '45pt', title: '直流电机建模与极点配置', focus: '牛顿+KVL 状态空间、系数对比法（已修复官方算术错误）' },
      { code: 'Q2', pts: '15pt', title: 'MIMO 维度、能控性与能观性', focus: '矩阵维度匹配、rank[B AB] 与 rank[C; CA] 判定' },
      { code: 'Q3', pts: '10pt', title: '二次型定号（Sylvester 法则）', focus: '交叉项除以 2 写对称阵 Q、顺序主子式 Δ₁, Δ₂, Δ₃' },
      { code: 'Q4', pts: '15pt', title: 'Lyapunov 间接法、直接法与构造 W', focus: '特征值实部、V̇ ≤ 0 必补 LaSalle、待定系数构造严格负定 W' },
      { code: 'Q5', pts: '15pt', title: '高斯分布二阶矩证明', focus: '期望线性性、4 行代数展开证 E[xxᵀ] = Σ + μμᵀ' },
    ],
  },
];

export function HomeworkIndexPage() {
  const { navigate } = useStudy();

  return (
    <div className="mx-auto flex w-full max-w-[780px] flex-col gap-10 pb-12">
      <header className="flex flex-col gap-4 border-b border-border pb-7">
        <h1>作业逐题精解</h1>
        <p className="max-w-[60ch] text-reading text-muted-foreground">
          面向零基础，只讲做当前这道题必须懂的概念、公式与逻辑关系。全部 3 次作业共 13 道题逐行拆解，附 Casio fx-999CN CW 计算器按键提示与官方解答避坑说明。
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            material="tinted"
            className="bg-(--qi-accent) text-(--qi-on-accent)"
            onClick={() => navigate('hw-1')}
          >
            <span>从 Assignment 1 开始</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Button>
          <Button size="sm" material="clear" onClick={() => navigate('vault-playbook')}>
            <FileText className="size-3.5" aria-hidden="true" />
            <span>对照 8 页开卷实战 PDF</span>
          </Button>
        </div>
      </header>

      <div className="flex flex-col gap-6">
        {HOMEWORK_SETS.map((hw) => (
          <section
            key={hw.route}
            className="flex flex-col gap-4 rounded-2xl bg-card p-6 shade-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  {hw.label}
                </span>
                <h2 className="text-[19px] leading-snug font-semibold text-foreground">
                  {hw.title}
                </h2>
                <p className="max-w-[58ch] text-small leading-[1.7] text-(--qi-ink-2)">
                  {hw.summary}
                </p>
              </div>
              <Button
                size="sm"
                material="clear"
                onClick={() => navigate(hw.route)}
                className="shrink-0"
              >
                <span>进入精解</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Button>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {hw.questions.map((q) => (
                <button
                  key={`${hw.num}-${q.code}`}
                  type="button"
                  onClick={() => {
                    if (hw.route === 'hw-1') window.location.hash = `#/hw-1?q=${q.code.toLowerCase()}`;
                    else navigate(hw.route);
                  }}
                  className="group flex flex-col gap-1 rounded-xl bg-(--qi-wash) px-3.5 py-3 text-left ring-1 ring-inset ring-border transition-colors hover:bg-(--qi-wash-strong)"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-medium text-foreground">
                      <span className="mr-1.5 font-mono text-xs text-muted-foreground">
                        {q.code}
                      </span>
                      {q.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-(--qi-ink-4) tabular-nums">
                      {q.pts}
                    </span>
                  </div>
                  <span className="text-[12px] leading-[1.55] text-muted-foreground">
                    {q.focus}
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
