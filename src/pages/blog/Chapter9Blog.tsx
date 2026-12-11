import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  ConceptCheck,
  ExerciseBox,
  PrereqBox,
  Prose,
  ReferenceVideos,
  StepWalkthrough,
  TheoremCard,
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import { LuenbergerObserverDemo } from '@/src/components/demos/Chapter9Demos';
import type { RouteId } from '@/src/context/StudyContext';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch9-why', num: '01', title: '状态空间与软件传感器', role: '观测器动机' },
  { id: 'ch9-obs-intuition', num: '02–03', title: '可观测性、秩与对偶性', role: '能观性判据' },
  { id: 'ch9-luenberger', num: '04–05', title: 'Luenberger 极点配置', role: '残差纠偏实战' },
  { id: 'ch9-separation', num: '06–07', title: '分离原理与对偶速查', role: '闭环互不干扰' },
];

const TOC: TocHeading[] = [
  { id: 'ch9-why', num: '01', title: '为什么需要状态观测器？（软件传感器与输出反馈）' },
  { id: 'ch9-obs-intuition', num: '02', title: '可观测性直觉：典范反例与双水箱对称陷阱' },
  { id: 'ch9-rank-dual', num: '03', title: '可观测性矩阵 O、对偶性、椭球与可检测性' },
  { id: 'ch9-luenberger', num: '04', title: 'Luenberger 观测器与极点配置（含符号陷阱防坑）' },
  { id: 'ch9-demo-ex', num: '05', title: '交互实验 + 精解：二阶机器人关节观测器设计' },
  { id: 'ch9-separation', num: '06', title: '分离原理：控制器与观测器互不干扰的分块三角证明' },
  { id: 'ch9-summary', num: '07', title: '考场速查：可控 vs 可观对偶对照表' },
];

export function Chapter9Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 09 · LECTURE 9"
      metaLine="Lecture 9 · Observability, Luenberger Observer, Detectability & Separation Principle"
      title="可观测性、Luenberger 状态观测器与分离原理"
      subtitle="零基础完全自洽版：先手把手演示如何把熟悉的二阶标量 ODE 改写为状态空间矩阵方程，补齐线性方程组满秩唯一解与分块上三角矩阵行列式规则，配齐复 s 平面极点与观测器框图，系统贯通可观测性、Luenberger 观测器与分离原理。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[{ id: 'Lecture 9 Observers', label: 'Lecture 9 · Observers' }]}
      prevChapter={{ route: 'blog-ch8' as RouteId, label: '第 8 章 · 机器人控制与稳定性' }}
      nextChapter={{ route: 'blog-ch10' as RouteId, label: '第 10 章 · 状态观测器与随机估计' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch9-why"
        num="01"
        title="为什么需要状态观测器？（软件传感器与输出反馈）"
        bridge="第 8 章的控制器默认我们能同时拿到位置与速度等全部内部状态；但现实机器人往往只有局部传感器。先把高阶微分方程统一写成状态空间矩阵形式，再看如何用软件重建隐藏状态。"
      >
        <PrereqBox title="前置补课：零基础看懂状态空间（State-Space）——把二阶 ODE 改写为 2×2 矩阵方程">
          <p>
            第 8 章里我们熟悉单个二阶标量微分方程，例如一个机器人关节满足 <M>{String.raw`\ddot{\theta} + 2\dot{\theta} + 3\theta = u`}</M>（其中 <M>u</M> 为电机力矩，编码器只测量角度 <M>{String.raw`y = \theta`}</M>）。<strong>状态空间表示法</strong>的核心动作只有一个：把“一条高阶方程”拆成“一组一阶方程”，打包成矩阵 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u},\; \mathbf{y} = \mathbf{C}\mathbf{x}`}</M>：
          </p>
          <ol className="flex flex-col gap-2 pl-5 list-decimal">
            <li>
              <strong>定义状态变量：</strong>令 <M>{String.raw`x_1 = \theta`}</M>（角度），<M>{String.raw`x_2 = \dot{\theta}`}</M>（角速度），组成状态列向量 <M>{String.raw`\mathbf{x} = \begin{bmatrix}x_1\\ x_2\end{bmatrix}`}</M>。
            </li>
            <li>
              <strong>对每个状态求一阶导数：</strong>由定义立刻有 <M>{String.raw`\dot{x}_1 = \dot{\theta} = x_2`}</M>；把原方程移项得 <M>{String.raw`\dot{x}_2 = \ddot{\theta} = -3\theta - 2\dot{\theta} + u = -3x_1 - 2x_2 + u`}</M>。
            </li>
            <li>
              <strong>写成 <M>{String.raw`2\times 2`}</M> 矩阵方程与输出方程：</strong>
            </li>
          </ol>
          <MathBlock>{String.raw`\begin{bmatrix}\dot{x}_1\\ \dot{x}_2\end{bmatrix} = \underbrace{\begin{bmatrix}0 & 1\\ -3 & -2\end{bmatrix}}_{\mathbf{A}}\begin{bmatrix}x_1\\ x_2\end{bmatrix} + \underbrace{\begin{bmatrix}0\\ 1\end{bmatrix}}_{\mathbf{B}}u, \qquad y = \underbrace{\begin{bmatrix}1 & 0\end{bmatrix}}_{\mathbf{C}}\begin{bmatrix}x_1\\ x_2\end{bmatrix}`}</MathBlock>
          <p>
            记住三个矩阵的分工：<strong><M>{String.raw`\mathbf{A}`}</M></strong> 刻画系统内部状态之间的自然演化规律，<strong><M>{String.raw`\mathbf{B}`}</M></strong> 刻画电机输入如何注入各状态，<strong><M>{String.raw`\mathbf{C}`}</M></strong> 则像一扇“观测窗口”——决定传感器实际能读出哪几个状态的组合（这里 <M>{String.raw`[1,0]`}</M> 表示只能看到 <M>x_1</M>，看不到速度 <M>x_2</M>）。
          </p>
        </PrereqBox>

        <Prose>
          <p>
            回忆我们描述一切线性机器人动力学系统的通用<strong>状态空间方程（State-Space Model，L9 P3）</strong>：
          </p>
          <MathBlock label="CONTINUOUS & DISCRETE LTI STATE-SPACE">{String.raw`\begin{cases}
\dot{\mathbf{x}}(t) = \mathbf{A}\mathbf{x}(t) + \mathbf{B}\mathbf{u}(t), \quad \mathbf{x}(0) = \mathbf{x}_0 \\
\mathbf{y}(t) = \mathbf{C}\mathbf{x}(t) + \mathbf{D}\mathbf{u}(t)
\end{cases}
\qquad\Longleftrightarrow\qquad
\begin{cases}
\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k + \mathbf{B}\mathbf{u}_k \\
\mathbf{y}_k = \mathbf{C}\mathbf{x}_k + \mathbf{D}\mathbf{u}_k
\end{cases}`}</MathBlock>
          <p>
            这里 <M>{String.raw`\mathbf{x}\in\mathbb{R}^n`}</M> 是系统内部完整状态（比如机械臂关节角度与角速度），<M>{String.raw`\mathbf{u}\in\mathbb{R}^m`}</M> 是已知控制输入（电机力矩），而 <M>{String.raw`\mathbf{y}\in\mathbb{R}^p`}</M> 才是<strong>传感器真正能测出来的输出</strong>。现实中我们几乎不可能给每个状态都贴昂贵传感器：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>成本与空间受限：</strong>机械臂关节里通常只装编码器测角度 <M>q</M>，不装测速机测 <M>{String.raw`\dot{q}`}</M>；直接对编码器数值求差分 <M>{String.raw`(q_k - q_{k-1})/\Delta t`}</M> 会把高频量化噪声放大几十倍！
            </li>
            <li>
              <strong>物理上根本伸不进去：</strong>比如航空发动机核心叶片温度、电池内部荷电状态（SOC）、或第 10 章的高压汽轮机内壁金属温度，传感器根本没法安装。
            </li>
          </ul>
          <p>
            于是控制工程提出了一个天才构想：<strong>既然我们已经知道系统的物理规律（矩阵 <M>{String.raw`\mathbf{A},\mathbf{B},\mathbf{C},\mathbf{D}`}</M>），能不能在电脑里跑一个“数字孪生”动力系统，吃进已知输入 <M>{String.raw`\mathbf{u}(t)`}</M> 和实时测量 <M>{String.raw`\mathbf{y}(t)`}</M>，吐出全状态的实时估计 <M>{String.raw`\hat{\mathbf{x}}(t)`}</M>？</strong>这台软件算法就叫<strong>状态观测器（State Observer / State Estimator）</strong>！
          </p>
        </Prose>

        {/* Clean monochrome SVG block diagram matching L9 Slide 8 & 30 */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[620px] rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 580 220" className="h-auto w-full" role="img" aria-label="基于状态观测器的输出反馈控制架构图">
              <defs>
                <marker id="ch9-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L9,5 L0,9 z" fill="var(--qi-ink)" />
                </marker>
                <marker id="ch9-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L9,5 L0,9 z" fill="var(--qi-k-chat)" />
                </marker>
              </defs>

              {/* Dashed outer box: Output Feedback Controller */}
              <rect
                x="140"
                y="96"
                width="368"
                height="112"
                rx="14"
                fill="var(--qi-wash)"
                stroke="var(--qi-line-strong)"
                strokeDasharray="6 4"
                strokeWidth="1.5"
              />
              <text x="154" y="198" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                软件侧：观测器 + 状态反馈 = 输出反馈控制器
              </text>

              {/* Summing junction r -> u */}
              <circle cx="96" cy="54" r="14" fill="var(--card)" stroke="var(--qi-ink)" strokeWidth="1.8" />
              <line x1="87" y1="45" x2="105" y2="63" stroke="var(--qi-ink)" strokeWidth="1.2" />
              <line x1="105" y1="45" x2="87" y2="63" stroke="var(--qi-ink)" strokeWidth="1.2" />
              <line x1="28" y1="54" x2="80" y2="54" stroke="var(--qi-ink)" strokeWidth="1.8" markerEnd="url(#ch9-arr)" />
              <text x="48" y="45" fontSize="11.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-2)">r</text>

              {/* Plant box */}
              <rect x="255" y="24" width="175" height="58" rx="10" fill="var(--card)" stroke="var(--qi-ink)" strokeWidth="2" />
              <text x="342" y="48" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">被控对象 Plant</text>
              <text x="342" y="66" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">ẋ = Ax + Bu,  y = Cx</text>

              {/* Observer box */}
              <rect x="255" y="108" width="175" height="52" rx="10" fill="var(--card)" stroke="var(--qi-k-chat)" strokeWidth="2" />
              <text x="342" y="130" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-k-chat)">Luenberger 观测器</text>
              <text x="342" y="147" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">x̂̇ = Ax̂ + Bu + L(y−Cx̂)</text>

              {/* Controller box */}
              <rect x="154" y="132" width="76" height="40" rx="10" fill="var(--card)" stroke="var(--qi-k-tools)" strokeWidth="2" />
              <text x="192" y="156" textAnchor="middle" fontSize="11.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">−K</text>

              {/* Wiring: u to Plant & Observer */}
              <line x1="110" y1="54" x2="251" y2="54" stroke="var(--qi-ink)" strokeWidth="1.8" markerEnd="url(#ch9-arr)" />
              <circle cx="192" cy="54" r="3" fill="var(--qi-ink)" />
              <polyline points="192,54 192,118 251,118" fill="none" stroke="var(--qi-ink)" strokeWidth="1.6" markerEnd="url(#ch9-arr)" />
              <text x="148" y="45" fontSize="11.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">u(t)</text>

              {/* Wiring: y out & into Observer */}
              <line x1="430" y1="54" x2="548" y2="54" stroke="var(--qi-ink)" strokeWidth="1.8" markerEnd="url(#ch9-arr)" />
              <circle cx="476" cy="54" r="3" fill="var(--qi-ink)" />
              <polyline points="476,54 476,134 434,134" fill="none" stroke="var(--qi-ink)" strokeWidth="1.6" markerEnd="url(#ch9-arr)" />
              <text x="512" y="45" fontSize="11.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">y(t)</text>

              {/* Wiring: x_hat to Controller */}
              <polyline points="342,160 342,178 192,178 192,176" fill="none" stroke="var(--qi-k-chat)" strokeWidth="1.8" />
              <polyline points="255,152 234,152" fill="none" stroke="var(--qi-k-chat)" strokeWidth="1.8" markerEnd="url(#ch9-arr-blue)" />
              <text x="243" y="145" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">x̂</text>

              {/* Wiring: Controller back to sum */}
              <polyline points="154,152 96,152 96,72" fill="none" stroke="var(--qi-ink)" strokeWidth="1.8" markerEnd="url(#ch9-arr)" />
            </svg>
          </div>
        </div>
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch9-obs-intuition"
        num="02"
        title="可观测性直觉：典范反例与双水箱对称陷阱"
        bridge="软件观测器并非万能：如果某些内部状态对传感器输出完全“隐身”，再聪明的算法也无法重建它。先通过两个经典反例看清不可观测的本质。"
      >
        <Prose>
          <p>
            在动手造观测器之前，必须先问一个根本性的<strong>可能性问题</strong>：凭输出信号 <M>{String.raw`\mathbf{y}(t)`}</M> 真的能唯一反推出内部状态吗？为了看清本质，我们先关掉输入（<M>{String.raw`\mathbf{u}\equiv \mathbf{0}`}</M>，因为已知输入项 <M>{String.raw`\mathbf{B}\mathbf{u}`}</M> 的影响可以精确扣掉），考察自治系统（L9 P9）：
          </p>
          <MathBlock label="DEFINITION OF OBSERVABILITY（L9 SLIDE 9 & 11）">{String.raw`\dot{\mathbf{x}}(t) = \mathbf{A}\mathbf{x}(t),\quad \mathbf{y}(t) = \mathbf{C}\mathbf{x}(t) \implies \mathbf{y}(t) = \mathbf{C}e^{\mathbf{A}t}\mathbf{x}_0`}</MathBlock>
          <p>
            <strong>定义（可观测性）：</strong>如果在某段有限时间内观测输出 <M>{String.raw`\mathbf{y}(t)`}</M> 能<strong>唯一确定</strong>初始状态 <M>{String.raw`\mathbf{x}_0`}</M>，就称系统 <M>{String.raw`(\mathbf{A}, \mathbf{C})`}</M> 是<strong>可观测的（Observable）</strong>。
          </p>
          <p>
            利用线性性，把“能否区分任意两个不同初态 <M>{String.raw`\mathbf{x}_0^{(1)} \ne \mathbf{x}_0^{(2)}`}</M>”等价改写为看它们的差 <M>{String.raw`\Delta\mathbf{x}_0`}</M> 会不会产生恒为零的输出——由此得到 L9 Slide 11 的关键概念：
          </p>
          <MathBlock label="UNOBSERVABLE POINT（不可观盲点）">{String.raw`\mathbf{x}_0 \neq \mathbf{0} \text{ 称为不可观点} \iff \mathbf{C}e^{\mathbf{A}t}\mathbf{x}_0 \equiv \mathbf{0}\;\;(\forall\, t \ge 0)`}</MathBlock>
          <p>
            只要状态空间里存在哪怕一个非零的“隐身初态”能让传感器全程读 0，系统就<strong>不可观测</strong>！下面看课件里两个极具启发性的经典反例：
          </p>
        </Prose>

        <ExerciseBox
          source="Lecture 9 · Slides 10 & 12 经典不可观反例"
          title="典范解耦反例 & 双完全相同水箱（Two-Tank Counterexample）"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                <strong>反例 A [Slide 10]：</strong>分析二阶系统{' '}
                <M>{String.raw`\begin{bmatrix}\dot{x}_1\\ \dot{x}_2\end{bmatrix} = \begin{bmatrix}a_1 & 0\\ a_2 & a_3\end{bmatrix}\begin{bmatrix}x_1\\ x_2\end{bmatrix},\; y = \begin{bmatrix}c & 0\end{bmatrix}\begin{bmatrix}x_1\\ x_2\end{bmatrix}`}</M>{' '}
                为何不可观测？
              </p>
              <p>
                <strong>反例 B [Slide 7 &amp; 12 双水箱]：</strong>两只<strong>完全相同</strong>的蓄水箱底部各自匀速漏水（<M>{String.raw`\dot{x}_1 = -a x_1,\; \dot{x}_2 = -a x_2`}</M>，其中 <M>{String.raw`a > 0`}</M>），传感器只测两箱液位差 <M>{String.raw`y(t) = x_2(t) - x_1(t)`}</M>。请找出全部不可观盲点，并说明怎样破坏对称或改换串联结构才能让它变成可观！
              </p>
            </div>
          }
          thinking={
            <p>
              找不可观盲点的直觉特别简单：<strong>“我偷偷改变哪个状态，传感器 <M>y(t)</M> 从头到尾纹丝不动？”</strong>
              在反例 A 里，第一行方程只含 <M>x_1</M>、输出也只看 <M>x_1</M>，所以 <M>x_2</M> 就像躲在单向玻璃后面；在反例 B 里，两只一模一样的水箱如果同时多倒 10 升水，液位差永远抵消为 0！
            </p>
          }
          solution={
            <>
              <p><strong>反例 A 解析解与秩检验：</strong></p>
              <p>
                第一行 <M>{String.raw`\dot{x}_1 = a_1 x_1`}</M> 完全不依赖 <M>x_2</M>，直接解出 <M>{String.raw`x_1(t) = e^{a_1 t} x_1(0)`}</M>，于是：
              </p>
              <MathBlock>{String.raw`y(t) = c\, e^{a_1 t} x_1(0)`}</MathBlock>
              <p>
                不管 <M>x_2(0)</M> 是 0 还是 1000，输出 <M>y(t)</M> 都纹丝不动！所有形如 <M>{String.raw`\mathbf{x}_0 = [0,\, k]^T`}</M> 的点都是不可观点，且可观测性矩阵：
              </p>
              <MathBlock>{String.raw`\mathcal{O} = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\end{bmatrix} = \begin{bmatrix}c & 0\\ c a_1 & 0\end{bmatrix} \implies \det(\mathcal{O}) = 0,\quad \operatorname{rank}(\mathcal{O}) = 1 < 2`}</MathBlock>

              <p className="mt-2"><strong>反例 B（双水箱对称陷阱）完整推导：</strong></p>
              <p>
                两只完全相同的独立漏水水箱，状态矩阵与输出矩阵为 <M>{String.raw`\mathbf{A} = \begin{bmatrix}-a & 0\\ 0 & -a\end{bmatrix}`}</M>，<M>{String.raw`\mathbf{C} = \begin{bmatrix}-1 & 1\end{bmatrix}`}</M>。若初始水位相等 <M>{String.raw`\mathbf{x}_0 = \begin{bmatrix}c\\ c\end{bmatrix}`}</M>：
              </p>
              <MathBlock>{String.raw`x_1(t) = c e^{-at},\quad x_2(t) = c e^{-at} \implies y(t) = x_2(t) - x_1(t) \equiv 0 \quad (\forall\, t \ge 0)`}</MathBlock>
              <p>
                因此直线 <M>{String.raw`\mathbf{x}_0 = [c,\, c]^T`}</M> 上所有点都是不可观点！用矩阵秩验证：
              </p>
              <MathBlock>{String.raw`\mathcal{O} = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\end{bmatrix} = \begin{bmatrix}-1 & 1\\ a & -a\end{bmatrix} \implies \det(\mathcal{O}) = a - a = 0,\quad \operatorname{rank}(\mathcal{O}) = 1 < 2`}</MathBlock>
              <p><strong>如何破解不可观？两种工程方案：</strong></p>
              <p>
                ① <strong>破除对称性：</strong>把右水箱排水口改粗（<M>{String.raw`a_2 \neq a_1`}</M>），此时 <M>{String.raw`\mathcal{O} = \begin{bmatrix}-1 & 1\\ a_1 & -a_2\end{bmatrix}`}</M>，<M>{String.raw`\det(\mathcal{O}) = a_2 - a_1 \neq 0`}</M> → <strong>完全可观 ✓</strong>！因为右箱退水更快，液位差 <M>{String.raw`y(t) = c(e^{-a_2 t} - e^{-a_1 t})`}</M> 的振幅立刻暴露初始水位 <M>c</M>！
              </p>
              <p>
                ② <strong>上下串联水箱（<M>{String.raw`\dot{x}_1 = -a x_1,\; \dot{x}_2 = a x_1 - a x_2`}</M>）：</strong>若只测上箱 <M>{String.raw`\mathbf{C}=[1,0]`}</M>，则 <M>{String.raw`\det(\mathcal{O}) = 0`}</M>（上箱感知不到下箱，不可观）；一旦把传感器移到<strong>下箱</strong> <M>{String.raw`\mathbf{C}=[0,1]`}</M>，得 <M>{String.raw`\mathcal{O}=\begin{bmatrix}0 & 1\\ a & -a\end{bmatrix},\; \det(\mathcal{O}) = -a \neq 0`}</M> → <strong>完全可观 ✓</strong>！
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              等下可以在第 05 节交互实验的<strong>「模式 B：双水箱反例诊断仪」</strong>里亲手切换这 4 种水箱配置，拉动水位 <M>c</M> 亲眼看 <M>{String.raw`y(t) \equiv 0`}</M> 的“隐身现象”！
            </p>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch9-rank-dual"
        num="03"
        title="可观测性矩阵 O、对偶性、椭球与可检测性"
        bridge="如何不解微分方程、只做几次矩阵乘法就瞬间判定系统是否可观？把输出随时间的连续信息拼成线性方程组，矩阵满秩判据自然浮现。"
      >
        <PrereqBox title="前置补课：线性方程组唯一解与矩阵秩——为什么连续求导能拼出可观测性矩阵 O？">
          <p>
            回顾线性代数核心结论：含 <M>n</M> 个未知数的线性方程组 <M>{String.raw`\mathbf{M}\mathbf{x}_0 = \mathbf{Y}`}</M> <strong>存在唯一解，当且仅当系数矩阵满列秩 <M>{String.raw`\operatorname{rank}(\mathbf{M}) = n`}</M></strong>（若 <M>{String.raw`\mathbf{M}`}</M> 为 <M>{String.raw`n\times n`}</M> 方阵，等价于 <M>{String.raw`\det(\mathbf{M}) \neq 0`}</M>，不存在非零向量让 <M>{String.raw`\mathbf{M}\mathbf{x}_0 = \mathbf{0}`}</M>）。
          </p>
          <p>
            现在考察无输入系统 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x},\; y(t) = \mathbf{C}\mathbf{x}(t)`}</M>。仅看 <M>t=0</M> 一瞬间的读数 <M>{String.raw`y(0) = \mathbf{C}\mathbf{x}(0)`}</M>，只有 1 条方程解不出 <M>n</M> 个未知初态分量！但我们观测到的是一整条连续曲线 <M>y(t)</M>，因此它的各阶时间导数 <M>{String.raw`\dot{y}(0), \ddot{y}(0), \dots`}</M> 也全部已知。反复求导并代入 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}`}</M>：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
y(0) &= \mathbf{C}\mathbf{x}(0) \\
\dot{y}(0) &= \mathbf{C}\dot{\mathbf{x}}(0) = \mathbf{C}\mathbf{A}\mathbf{x}(0) \\
\ddot{y}(0) &= \mathbf{C}\mathbf{A}\dot{\mathbf{x}}(0) = \mathbf{C}\mathbf{A}^2\mathbf{x}(0) \\
&\;\;\vdots \\
y^{(n-1)}(0) &= \mathbf{C}\mathbf{A}^{n-1}\mathbf{x}(0)
\end{aligned}
\;\Longleftrightarrow\;
\underbrace{\begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\\ \mathbf{C}\mathbf{A}^2\\ \vdots\\ \mathbf{C}\mathbf{A}^{n-1}\end{bmatrix}}_{\mathcal{O}}\mathbf{x}(0) = \underbrace{\begin{bmatrix}y(0)\\ \dot{y}(0)\\ \ddot{y}(0)\\ \vdots\\ y^{(n-1)}(0)\end{bmatrix}}_{\mathbf{Y}}`}</MathBlock>
          <p>
            这就是<strong>可观测性矩阵 <M>{String.raw`\mathcal{O}`}</M></strong> 的直接来历！初态 <M>{String.raw`\mathbf{x}(0)`}</M> 能否由输出曲线唯一反推，严格等价于这个线性方程组是否满秩——即 <strong><M>{String.raw`\operatorname{rank}(\mathcal{O}) = n`}</M></strong>。
          </p>
        </PrereqBox>

        <Prose>
          <p>
            难道每次判断可观测性都要硬解微分方程吗？当然不用！Lecture 9 Slides 16–18 用<strong>离散递推</strong>给出了最直白的矩阵判据推导：假设系统按节拍运行 <M>{String.raw`\mathbf{x}_{k+1} = \mathbf{A}\mathbf{x}_k + \mathbf{B}\mathbf{u}_k,\; \mathbf{y}_k = \mathbf{C}\mathbf{x}_k + \mathbf{D}\mathbf{u}_k`}</M>，把连续几步观测依次展开：
          </p>
          <MathBlock label="DISCRETE-TIME OUTPUT STACKING（L9 SLIDES 17–18）">{String.raw`\begin{aligned}
\mathbf{y}_0 &= \mathbf{C}\mathbf{x}_0 + \mathbf{D}\mathbf{u}_0 \\
\mathbf{y}_1 &= \mathbf{C}\mathbf{A}\mathbf{x}_0 + \mathbf{C}\mathbf{B}\mathbf{u}_0 + \mathbf{D}\mathbf{u}_1 \\
\mathbf{y}_2 &= \mathbf{C}\mathbf{A}^2\mathbf{x}_0 + \mathbf{C}\mathbf{A}\mathbf{B}\mathbf{u}_0 + \mathbf{C}\mathbf{B}\mathbf{u}_1 + \mathbf{D}\mathbf{u}_2 \\
&\;\;\vdots
\end{aligned}
\;\Longrightarrow\;
\underbrace{\begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\\ \mathbf{C}\mathbf{A}^2\\ \vdots\\ \mathbf{C}\mathbf{A}^{n-1}\end{bmatrix}}_{\mathcal{O}\;\text{（或 }\mathcal{C}_{CA},\,\mathbf{Q}_o\text{）}} \mathbf{x}_0
=
\begin{bmatrix}
\mathbf{y}_0 - \mathbf{D}\mathbf{u}_0 \\
\mathbf{y}_1 - \mathbf{C}\mathbf{B}\mathbf{u}_0 - \mathbf{D}\mathbf{u}_1 \\
\mathbf{y}_2 - \mathbf{C}\mathbf{A}\mathbf{B}\mathbf{u}_0 - \mathbf{C}\mathbf{B}\mathbf{u}_1 - \mathbf{D}\mathbf{u}_2 \\
\vdots
\end{bmatrix}`}</MathBlock>
          <p>
            右边全都是已知的测量值 <M>{String.raw`\mathbf{y}_k`}</M> 与输入值 <M>{String.raw`\mathbf{u}_k`}</M>，左边唯一未知数就是 <M>{String.raw`\mathbf{x}_0`}</M>！（在连续时间系统里完全等价：把 <M>{String.raw`\mathbf{y}(0),\dot{\mathbf{y}}(0),\ddot{\mathbf{y}}(0),\dots,\mathbf{y}^{(n-1)}(0)`}</M> 竖着拼起来，系数矩阵同样一模一样是 <M>{String.raw`\mathcal{O}`}</M>！）
          </p>
          <p>
            为什么只需要堆到 <M>{String.raw`\mathbf{C}\mathbf{A}^{n-1}`}</M> 就够了？因为<strong>凯莱–哈密顿定理（Cayley–Hamilton）</strong>保证任何更高次幂 <M>{String.raw`\mathbf{A}^n, \mathbf{A}^{n+1},\dots`}</M> 都是 <M>{String.raw`\mathbf{I}, \mathbf{A}, \dots, \mathbf{A}^{n-1}`}</M> 的线性组合，继续往下堆绝不会增加任何新秩！于是立得核心秩判据：
          </p>
          <MathBlock label="KALMAN OBSERVABILITY RANK CRITERION">{String.raw`(\mathbf{A}, \mathbf{C})\text{ 完全可观测} \iff \operatorname{rank}(\mathcal{O}) = \operatorname{rank}\!\begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\\ \vdots\\ \mathbf{C}\mathbf{A}^{n-1}\end{bmatrix} = n \iff \ker(\mathcal{O}) = \{\mathbf{0}\}`}</MathBlock>

          <p>
            <strong>一刀两断的对偶性定理（Duality，L9 Slide 13）：</strong>把 <M>{String.raw`\mathcal{O}`}</M> 整体转置，立刻发现惊人的对称：
          </p>
          <MathBlock label="DUALITY BETWEEN OBSERVABILITY & CONTROLLABILITY">{String.raw`\mathcal{O}^T = \begin{bmatrix}\mathbf{C}^T & \mathbf{A}^T\mathbf{C}^T & \cdots & (\mathbf{A}^T)^{n-1}\mathbf{C}^T\end{bmatrix} \implies (\mathbf{A}, \mathbf{C})\text{ 可观} \iff (\mathbf{A}^T, \mathbf{C}^T)\text{ 可控}`}</MathBlock>
          <p>
            这意味控制论里为可控性发明的所有工具——秩判据、极点配置算法、格拉姆矩阵——全部只需把 <M>{String.raw`(\mathbf{A}, \mathbf{B})`}</M> 换成 <M>{String.raw`(\mathbf{A}^T, \mathbf{C}^T)`}</M> 就能直接复用！
          </p>

          <p>
            <strong>能量视角：可观测性格拉姆矩阵 <M>{String.raw`\mathbf{Y}`}</M> 与可观测性椭球 <M>{String.raw`\mathcal{E}_o`}</M>（L9 Slides 14–15, 19）：</strong>
            当 <M>{String.raw`\mathbf{A}`}</M> Hurwitz 稳定时，初态 <M>{String.raw`\mathbf{x}_0`}</M> 释放出的输出总能量为 <M>{String.raw`\|\mathbf{y}\|_{L_2[0,\infty)}^2 = \mathbf{x}_0^T \mathbf{Y} \mathbf{x}_0`}</M>，其中<strong>可观测性 Gramian</strong> 定义为：
          </p>
          <MathBlock label="OBSERVABILITY GRAMIAN & ELLIPSOID（L9 SLIDE 15 & 19）">{String.raw`\mathbf{Y} = \int_0^\infty e^{\tau \mathbf{A}^T}\mathbf{C}^T\mathbf{C}e^{\tau \mathbf{A}}\,d\tau = \Psi_o^*\Psi_o, \qquad \mathcal{E}_o = \bigl\{\mathbf{x}\in\mathbb{R}^n \;\big|\; \mathbf{x}^T\mathbf{Y}\mathbf{x} \le 1\bigr\}`}</MathBlock>
          <p>
            结合第 4 章的谱分解：<M>{String.raw`\mathbf{Y}`}</M> 是对称半正定矩阵，椭球 <M>{String.raw`\mathcal{E}_o`}</M> 沿第 <M>i</M> 个特征向量方向的半轴长度为 <M>{String.raw`1/\sqrt{\lambda_i}`}</M>。
            若 <M>{String.raw`\lambda_i`}</M> 很大，说明该方向很小的初态就能激发巨大输出信号，<strong>极易观测</strong>；反之若某个 <M>{String.raw`\lambda_i = 0`}</M>，椭球沿该方向被拉成无限长，说明无论初态多远输出能量都为 0——<strong>系统不可观！</strong>
          </p>

          <p>
            <strong>留条活路：可检测性（Detectability，L9 Slides 20 &amp; 23）：</strong>
            现实系统如果恰好不可观，是不是彻底没救了？不一定！对任何线性系统总存在可逆坐标变换 <M>{String.raw`\mathbf{T}`}</M> 把状态劈成“可观子空间”与“不可观子空间”：
          </p>
          <MathBlock label="OBSERVABILITY DECOMPOSITION & PBH DETECTABILITY TEST">{String.raw`\mathbf{T}\mathbf{A}\mathbf{T}^{-1} = \begin{bmatrix}\widetilde{\mathbf{A}}_{11} & \mathbf{0}\\ \widetilde{\mathbf{A}}_{21} & \widetilde{\mathbf{A}}_{22}\end{bmatrix},\quad \mathbf{C}\mathbf{T}^{-1} = \begin{bmatrix}\widetilde{\mathbf{C}}_1 & \mathbf{0}\end{bmatrix}`}</MathBlock>
          <p>
            其中 <M>{String.raw`(\widetilde{\mathbf{A}}_{11}, \widetilde{\mathbf{C}}_1)`}</M> 完全可观，而 <M>{String.raw`\widetilde{\mathbf{A}}_{22}`}</M> 对应看不见的模态。如果那些看不见的模态<strong>自己本来就会指数衰减归零</strong>（即 <M>{String.raw`\widetilde{\mathbf{A}}_{22}`}</M> 是 Hurwitz 稳定阵，等价于 PBH 判据：对一切右半闭平面特征值 <M>{String.raw`\lambda \in \mathbb{C}^+`}</M> 均有 <M>{String.raw`\operatorname{rank}\!\begin{bmatrix}\mathbf{A}-\lambda\mathbf{I}\\ \mathbf{C}\end{bmatrix} = n`}</M>），就称系统是<strong>可检测的（Detectable）</strong>！
          </p>
        </Prose>

        <BlogCallout kind="intuition" title="L9 Slide 23 核心存在定理：观测器存在的充要条件不是可观，而是可检测！">
          <p>
            <strong>定理：</strong>系统存在渐近收敛的状态观测器 <M>{String.raw`\iff (\mathbf{A}, \mathbf{C})`}</M> 是<strong>可检测的（Detectable）</strong>。
          </p>
          <p>
            回看刚才的<strong>对称双水箱反例</strong>：虽然它不可观（<M>{String.raw`\operatorname{rank}\mathcal{O}=1`}</M>），但不可观模态的特征值是 <M>{String.raw`\lambda = -a < 0`}</M>（水会自己漏干归零），所以它<strong>其实是可检测的</strong>！只是你没法任意加速这个不可观模态的收敛速度——想自由配置全部极点，仍必须要求<strong>完全可观测</strong>。
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch9-luenberger"
        num="04"
        title="Luenberger 观测器与极点配置（含符号陷阱防坑）"
        bridge="确认系统完全可观（或至少可检测）后，就可以正式动手构造软件观测器：在模型预测之外引入输出残差反馈，把估计误差极点精准按在复 s 平面左半边。"
      >
        <VisualFigure
          src="images/math/ch9_luenberger.png"
          alt="Luenberger 状态观测器闭环结构框图"
          title="Luenberger 状态观测器闭环结构框图：真实系统（上）与带输出误差校正的软件模型（下）"
          maxWidth={500}
          caption={
            <>
              上半部为真实物理对象（输出 <M>{String.raw`\mathbf{y} = \mathbf{C}\mathbf{x}`}</M>），下半部为运行在控制器芯片里的软件观测器：两者同步接收已知输入 <M>{String.raw`\mathbf{u}`}</M>，并实时比较实测输出 <M>{String.raw`\mathbf{y}`}</M> 与预测输出 <M>{String.raw`\hat{\mathbf{y}} = \mathbf{C}\hat{\mathbf{x}}`}</M>，将残差乘以增益 <M>{String.raw`\mathbf{L}`}</M> 反馈回内部积分器，持续把 <M>{String.raw`\hat{\mathbf{x}}`}</M> 拉向真值 <M>{String.raw`\mathbf{x}`}</M>。
            </>
          }
        />

        <Prose>
          <p>
            <strong>第一步试错：直接做个“开环克隆机”行不行？</strong>
            既然我们知道 <M>{String.raw`\mathbf{A}, \mathbf{B}`}</M> 和输入 <M>{String.raw`\mathbf{u}(t)`}</M>，最天真的想法是在电脑里原样跑一份方程：<M>{String.raw`\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}\mathbf{u}`}</M>。把真实状态与估计值相减定义<strong>估计误差</strong> <M>{String.raw`\mathbf{e}(t) = \mathbf{x}(t) - \hat{\mathbf{x}}(t)`}</M>：
          </p>
          <MathBlock>{String.raw`\dot{\mathbf{e}} = \dot{\mathbf{x}} - \dot{\hat{\mathbf{x}}} = (\mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u}) - (\mathbf{A}\hat{\mathbf{x}} + \mathbf{B}\mathbf{u}) = \mathbf{A}\mathbf{e} \implies \mathbf{e}(t) = e^{\mathbf{A}t}\mathbf{e}(0)`}</MathBlock>
          <p>
            <strong>立刻暴露三大死穴：</strong>① 一开始我们压根不知道真初值 <M>{String.raw`\mathbf{x}(0)`}</M>，必然有 <M>{String.raw`\mathbf{e}(0) \neq \mathbf{0}`}</M>；② 如果对象本身不稳定（如倒立摆、或第 10 章例题 1 的 <M>{String.raw`\lambda=+2.37`}</M>），误差会直接爆炸到无穷大；③ 哪怕对象稳定，误差收敛慢得像乌龟，还一点都没用上传感器读数 <M>{String.raw`\mathbf{y}(t)`}</M>！
          </p>
          <p>
            <strong>第二步破局：Luenberger 闭环纠偏！</strong>
            怎么把实测值 <M>{String.raw`\mathbf{y}`}</M> 用起来？把我们估计状态算出来的“预测输出” <M>{String.raw`\hat{\mathbf{y}} = \mathbf{C}\hat{\mathbf{x}}`}</M> 和真实传感器读数 <M>{String.raw`\mathbf{y}`}</M> 做差，得到<strong>输出残差（Innovation）</strong> <M>{String.raw`\mathbf{y} - \mathbf{C}\hat{\mathbf{x}}`}</M>，乘以一个可调的<strong>观测器增益矩阵 <M>{String.raw`\mathbf{L}`}</M></strong> 反馈回去实时纠偏：
          </p>
          <MathBlock label="LUENBERGER STATE OBSERVER & ERROR DYNAMICS">{String.raw`\dot{\hat{\mathbf{x}}} = \underbrace{\mathbf{A}\hat{\mathbf{x}} + \mathbf{B}\mathbf{u}}_{\text{模型动力学预测}} + \underbrace{\mathbf{L}\bigl(\mathbf{y} - \mathbf{C}\hat{\mathbf{x}}\bigr)}_{\text{传感器残差实时纠偏}}
\;\Longrightarrow\;
\dot{\mathbf{e}} = \dot{\mathbf{x}} - \dot{\hat{\mathbf{x}}} = (\mathbf{A} - \mathbf{L}\mathbf{C})\mathbf{e}`}</MathBlock>
          <p>
            看这个误差方程 <M>{String.raw`\dot{\mathbf{e}} = (\mathbf{A} - \mathbf{L}\mathbf{C})\mathbf{e}`}</M> 是多么优雅——它<strong>完全不依赖输入 <M>{String.raw`\mathbf{u}`}</M> 也不依赖真实状态 <M>{String.raw`\mathbf{x}`}</M></strong>！只要系统 <M>{String.raw`(\mathbf{A}, \mathbf{C})`}</M> 完全可观测，由对偶性定理我们就可以自由选择 <M>{String.raw`\mathbf{L}`}</M>，把误差矩阵 <M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M> 的全部特征值（观测器极点）配置到复平面左半边任意指定位置！
          </p>
          <p>
            <strong>工程极点选址黄金法则：</strong>通常把观测器极点放在控制器极点左侧 <strong>2 到 5 倍</strong>的位置——这样估计误差 <M>{String.raw`\mathbf{e}(t)`}</M> 比系统响应快得多地归零，让控制器几乎像拿到真状态一样工作；同时又不至于推得过左（增益 <M>{String.raw`\mathbf{L}`}</M> 过大），免得把真实传感器的高频噪声过度放大。
          </p>
        </Prose>

        <VisualFigure
          src="images/math/ch9_splane.png"
          alt="复 s 平面左半平面共轭极点分布与实部虚部几何意义"
          title="复 s 平面左半平面共轭极点几何意义：实部 −ρ 决定衰减速度，虚部 ±μ 决定振荡频率"
          maxWidth={340}
          caption={
            <>
              配置观测器误差矩阵 <M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M> 的极点时，极点在复 <M>s</M> 平面上的坐标直接映射时域表现：左半平面（<M>{String.raw`-\rho < 0`}</M>）越靠左，包络 <M>{String.raw`e^{-\rho t}`}</M> 衰减越快；离实轴的纵距 <M>{String.raw`\pm\mu`}</M> 越大，估计收敛过程中的振荡频率越高。工程上把观测器极点配置在控制器极点左侧 2–5 倍处，即可在“快收敛”与“抗测量噪声”之间取得平衡。
            </>
          }
        />

        <BlogCallout kind="pitfall" title="考试超级避坑：Lecture 9 的 (A + LC) 与 Lecture 10 的 (A − KC) 符号差异！">
          <p>
            细心看原课件你会发现两讲的符号习惯正好相反，其实<strong>本质完全等价</strong>：
          </p>
          <p>
            • <strong>Lecture 9 Slides 27–32（D&amp;P 鲁棒控制教材习惯）：</strong>把残差写成“预测减实测” <M>{String.raw`+\mathbf{L}(\mathbf{C}\hat{\mathbf{x}} + \mathbf{D}\mathbf{u} - \mathbf{y})`}</M>，于是误差矩阵是 <M>{String.raw`\mathbf{A} + \mathbf{L}\mathbf{C}`}</M>；同时状态反馈写成 <M>{String.raw`\mathbf{u} = \mathbf{F}\hat{\mathbf{x}}`}</M>，闭环矩阵是 <M>{String.raw`\mathbf{A} + \mathbf{B}\mathbf{F}`}</M>。
          </p>
          <p>
            • <strong>Lecture 10 Part 1 &amp; 绝大多数自控教材习惯：</strong>把残差写成“实测减预测” <M>{String.raw`+\mathbf{L}(\mathbf{y} - \mathbf{C}\hat{\mathbf{x}})`}</M>（L10 里把增益记作 <M>{String.raw`\mathbf{K}`}</M>），于是误差矩阵是 <M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M>（或 <M>{String.raw`\mathbf{A} - \mathbf{K}\mathbf{C}`}</M>）；状态反馈写成 <M>{String.raw`\mathbf{u} = -\mathbf{K}\hat{\mathbf{x}}`}</M>，闭环矩阵是 <M>{String.raw`\mathbf{A} - \mathbf{B}\mathbf{K}`}</M>。
          </p>
          <p>
            <strong>换算口诀：</strong><M>{String.raw`\mathbf{L}_{\text{L9}} = -\mathbf{L}_{\text{教材}}`}</M>！答题时先在草稿纸上写明你用的观测器方程形式，并确保误差矩阵跟它严格自洽，就绝对不会因正负号丢分！
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch9-demo-ex"
        num="05"
        title="交互实验 + 精解：二阶机器人关节观测器设计"
        bridge="理论公式落到具体数字上只需要固定的三步。先在交互实验里亲手拖动增益观察收敛过程，再对照完整手算例题练熟极点配置。"
      >
        <Prose>
          <p>
            理论不如亲眼所见！下面这个交互实验室提供两个模式：在<strong>模式 A</strong>里，机器人关节只用编码器测角度 <M>y = x_1</M>，而我们的观测器一开始把角速度猜反了（真值 <M>+1.0</M>，瞎猜 <M>-2.0</M>），快拖动增益 <M>l_1, l_2</M> 或点击预设按钮，看看闭环极点如何像磁铁一样把 <M>{String.raw`\hat{x}_2(t)`}</M> 瞬间吸附到真实角速度上；再切到<strong>模式 B</strong>，亲自测试 L9 的双水箱对称陷阱！
          </p>
        </Prose>

        <LuenbergerObserverDemo />

        <ExerciseBox
          source="Chapter 9 核心手算例题 · 弹性机械臂关节观测器极点配置"
          title="用仅测角度的编码器，为二阶关节设计极点在 −4, −5 的 Luenberger 观测器"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                Consider a 1-DOF elastic robotic joint with state <M>{String.raw`\mathbf{x} = [q,\; \dot{q}]^T`}</M> (angle and angular velocity), torque input <M>u</M>, and encoder measurement <M>y = q</M>:
              </p>
              <MathBlock>{String.raw`\dot{\mathbf{x}} = \begin{bmatrix}0 & 1\\ -2 & -1\end{bmatrix}\mathbf{x} + \begin{bmatrix}0\\ 1\end{bmatrix}u, \qquad y = \begin{bmatrix}1 & 0\end{bmatrix}\mathbf{x}`}</MathBlock>
              <p>
                (1) Verify observability. (2) Design observer gain <M>{String.raw`\mathbf{L} = [l_1,\; l_2]^T`}</M> for <M>{String.raw`\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}u + \mathbf{L}(y - \mathbf{C}\hat{\mathbf{x}})`}</M> so that the observer error poles are placed at <M>{String.raw`\lambda_1 = -4,\; \lambda_2 = -5`}</M>.
              </p>
            </div>
          }
          thinking={
            <p>
              记住观测器极点配置的<strong>固定三板斧</strong>：① 算 <M>{String.raw`\mathcal{O} = [\mathbf{C};\, \mathbf{C}\mathbf{A}]`}</M> 确认满秩；② 写出带未知数 <M>l_1, l_2</M> 的特征多项式 <M>{String.raw`\det(s\mathbf{I} - (\mathbf{A}-\mathbf{L}\mathbf{C}))`}</M>；③ 与期望多项式 <M>{String.raw`(s+4)(s+5)`}</M> 逐项对比系数，直接解一次方程！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：验证完全可观测性</strong></p>
              <MathBlock>{String.raw`\mathbf{C}\mathbf{A} = \begin{bmatrix}1 & 0\end{bmatrix}\begin{bmatrix}0 & 1\\ -2 & -1\end{bmatrix} = \begin{bmatrix}0 & 1\end{bmatrix} \implies \mathcal{O} = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\end{bmatrix} = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}`}</MathBlock>
              <p>
                <M>{String.raw`\det(\mathcal{O}) = 1 \neq 0 \implies \operatorname{rank}(\mathcal{O}) = 2`}</M>，系统完全可观测，极点可任意配置 ✓！
              </p>

              <p className="mt-2"><strong>第 2 步：写出误差矩阵 <M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M> 及特征多项式</strong></p>
              <MathBlock>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C} = \begin{bmatrix}0 & 1\\ -2 & -1\end{bmatrix} - \begin{bmatrix}l_1\\ l_2\end{bmatrix}\begin{bmatrix}1 & 0\end{bmatrix} = \begin{bmatrix}-l_1 & 1\\ -2 - l_2 & -1\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\det\bigl(s\mathbf{I} - (\mathbf{A} - \mathbf{L}\mathbf{C})\bigr) = \begin{vmatrix}s + l_1 & -1\\ 2 + l_2 & s + 1\end{vmatrix} = (s + l_1)(s + 1) + (2 + l_2) = s^2 + (l_1 + 1)s + (l_1 + l_2 + 2)`}</MathBlock>

              <p className="mt-2"><strong>第 3 步：对比期望特征多项式求 <M>l_1, l_2</M></strong></p>
              <MathBlock>{String.raw`\alpha_e(s) = (s + 4)(s + 5) = s^2 + 9s + 20`}</MathBlock>
              <p>令同次幂系数严格相等：</p>
              <MathBlock>{String.raw`\begin{cases} l_1 + 1 = 9 \implies l_1 = 8 \\ l_1 + l_2 + 2 = 20 \implies 8 + l_2 + 2 = 20 \implies l_2 = 10 \end{cases}
\;\Longrightarrow\;
\mathbf{L} = \begin{bmatrix}8\\ 10\end{bmatrix}`}</MathBlock>
              <p>最终完整的 Luenberger 状态观测器方程为：</p>
              <MathBlock>{String.raw`\dot{\hat{\mathbf{x}}} = \begin{bmatrix}-8 & 1\\ -12 & -1\end{bmatrix}\hat{\mathbf{x}} + \begin{bmatrix}0\\ 1\end{bmatrix}u + \begin{bmatrix}8\\ 10\end{bmatrix}y`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>5 秒绝杀验算（迹与行列式）：</strong>把算出来的 <M>{String.raw`\mathbf{A}-\mathbf{L}\mathbf{C} = \begin{bmatrix}-8 & 1\\ -12 & -1\end{bmatrix}`}</M> 立刻心算两下：
              </p>
              <p>
                • 迹 <M>{String.raw`\operatorname{tr} = -8 + (-1) = -9 = (-4) + (-5)`}</M> ✓！
              </p>
              <p>
                • 行列式 <M>{String.raw`\det = (-8)(-1) - (1)(-12) = 8 + 12 = 20 = (-4)(-5)`}</M> ✓！
              </p>
              <p>
                • 若题目按 Lecture 9 的 <M>{String.raw`\mathbf{A} + \mathbf{L}_{\text{L9}}\mathbf{C}`}</M> 记号，直接取负号 <M>{String.raw`\mathbf{L}_{\text{L9}} = [-8,\, -10]^T`}</M> 即可！
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch9-separation"
        num="06"
        title="分离原理：控制器与观测器互不干扰的分块三角证明"
        bridge="最后解决闭环拼装的核心悬念：把软件估计的 x̂ 接入状态反馈 u = −Kx̂ 后，原来的控制器极点与观测器极点会不会互相偏移？答案藏在分块三角矩阵的行列式性质里。"
      >
        <PrereqBox title="前置补课：分块上三角矩阵的行列式乘法规则">
          <p>
            先看一个普通的 <M>{String.raw`2\times 2`}</M> 上三角矩阵（左下角为 0）：
          </p>
          <MathBlock>{String.raw`\det\begin{bmatrix}a & b\\ 0 & d\end{bmatrix} = a\cdot d - b\cdot 0 = a\cdot d`}</MathBlock>
          <p>
            右上角的耦合项 <M>b</M> 无论有多大，在计算行列式（以及特征值）时都会被左下角的 <M>0</M> 彻底乘掉、<strong>对特征值零影响</strong>。
          </p>
          <p>
            这个性质可以原封不动地推广到任意维度的<strong>分块上三角矩阵</strong>（例如把一个 <M>{String.raw`4\times 4`}</M> 矩阵按 <M>{String.raw`2\times 2`}</M> 切成四块，其中 <M>{String.raw`\mathbf{M}_1, \mathbf{M}_3`}</M> 为方阵块，左下角整块为 <M>{String.raw`\mathbf{0}`}</M>）：
          </p>
          <MathBlock>{String.raw`\det\begin{bmatrix}\mathbf{M}_1 & \mathbf{M}_2\\[3pt] \mathbf{0} & \mathbf{M}_3\end{bmatrix} = \det(\mathbf{M}_1)\cdot\det(\mathbf{M}_3)`}</MathBlock>
          <p>
            正是这条定理成就了控制论的<strong>分离原理</strong>：只要通过坐标换元把 <M>{String.raw`2n\times 2n`}</M> 耦合闭环矩阵化成左下角全零的分块上三角阵，右上角再复杂的耦合块 <M>{String.raw`\mathbf{B}\mathbf{K}`}</M> 也会在求特征多项式时自动消失，控制器极点与观测器极点像两个独立多项式一样干净相乘、互不干扰。
          </p>
        </PrereqBox>

        <TheoremCard
          title="分离原理（Separation Principle）"
          formula={String.raw`\det\!\bigl(s\mathbf{I}_{2n} - \mathbf{A}_{\mathrm{cl}}\bigr) = \det\!\bigl(s\mathbf{I}_n - (\mathbf{A} - \mathbf{B}\mathbf{K})\bigr)\cdot\det\!\bigl(s\mathbf{I}_n - (\mathbf{A} - \mathbf{L}\mathbf{C})\bigr)`}
          parts={[
            {
              token: <M>{String.raw`\mathbf{A} - \mathbf{B}\mathbf{K}`}</M>,
              meaning: <>独立设计的状态反馈控制器极点（决定系统跟踪与响应速度）。</>,
            },
            {
              token: <M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M>,
              meaning: <>独立设计的 Luenberger 观测器极点（决定估计误差衰减速度）。</>,
            },
          ]}
          note={
            <>
              联合 <M>2n</M> 维输出反馈闭环系统的全部极点精确等于两者的并集，因此控制器增益 <M>{String.raw`\mathbf{K}`}</M> 与观测器增益 <M>{String.raw`\mathbf{L}`}</M> 可以完全分开设计。
            </>
          }
        />

        <Prose>
          <p>
            现在来到整章最高潮的悬念（L9 Slide 28 末尾的灵魂拷问）：
          </p>
          <p>
            我们已经会独立设计<strong>状态反馈控制器</strong>（让 <M>{String.raw`\mathbf{A}-\mathbf{B}\mathbf{K}`}</M> 稳定），也会独立设计<strong>状态观测器</strong>（让 <M>{String.raw`\mathbf{A}-\mathbf{L}\mathbf{C}`}</M> 稳定）。现在把观测器估计出来的 <M>{String.raw`\hat{\mathbf{x}}`}</M> 直接喂给控制器（<M>{String.raw`\mathbf{u} = -\mathbf{K}\hat{\mathbf{x}}`}</M>），拼成一个 <M>2n</M> 维的耦合大闭环——<strong>它们俩连在一起会不会互相打架、导致整个系统突然不稳定？</strong>
          </p>
          <p>
            <strong>答案是线性控制论最美的定理之一——分离原理（Separation Principle）：绝对不会打架！</strong>联合闭环系统的 <M>2n</M> 个极点，<strong>精确等于</strong>控制器极点与观测器极点的简单并集！请点击下面四步交互推导，见证一次坐标换元如何把耦合稠密矩阵瞬间劈成分块三角阵：
          </p>
        </Prose>

        <StepWalkthrough
          title="分步推导 · 分离原理的分块三角相似变换证明（同时对照教材版与 L9 课件版）"
          steps={[
            {
              label: '联立耦合 2n 维系统',
              content: (
                <>
                  <p>
                    采用标准教材记号：对象 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u},\; \mathbf{y}=\mathbf{C}\mathbf{x}`}</M>，观测器 <M>{String.raw`\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}\mathbf{u} + \mathbf{L}(\mathbf{y} - \mathbf{C}\hat{\mathbf{x}})`}</M>，输出反馈控制律 <M>{String.raw`\mathbf{u} = -\mathbf{K}\hat{\mathbf{x}}`}</M>。
                  </p>
                  <p>把 <M>{String.raw`\mathbf{u}`}</M> 和 <M>{String.raw`\mathbf{y}`}</M> 代进去，在原坐标 <M>{String.raw`[\mathbf{x};\,\hat{\mathbf{x}}]`}</M> 下得到一个看起来密密麻麻、四块全非零的耦合系统：</p>
                  <MathBlock>{String.raw`\begin{bmatrix}\dot{\mathbf{x}}\\[4pt] \dot{\hat{\mathbf{x}}}\end{bmatrix}
=
\begin{bmatrix}\mathbf{A} & -\mathbf{B}\mathbf{K}\\[4pt] \mathbf{L}\mathbf{C} & \mathbf{A} - \mathbf{B}\mathbf{K} - \mathbf{L}\mathbf{C}\end{bmatrix}
\begin{bmatrix}\mathbf{x}\\[4pt] \hat{\mathbf{x}}\end{bmatrix}`}</MathBlock>
                </>
              ),
            },
            {
              label: '神来之笔：换元为 (x, e) 坐标',
              content: (
                <>
                  <p>
                    利用估计误差 <M>{String.raw`\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}`}</M>（即 <M>{String.raw`\hat{\mathbf{x}} = \mathbf{x} - \mathbf{e}`}</M>）做线性可逆换元！注意相似变换矩阵 <M>{String.raw`\mathbf{P} = \begin{bmatrix}\mathbf{I} & \mathbf{0}\\ \mathbf{I} & -\mathbf{I}\end{bmatrix}`}</M> 甚至满足 <M>{String.raw`\mathbf{P}^{-1} = \mathbf{P}`}</M>：
                  </p>
                  <MathBlock>{String.raw`\begin{aligned}
\dot{\mathbf{x}} &= \mathbf{A}\mathbf{x} - \mathbf{B}\mathbf{K}(\mathbf{x} - \mathbf{e}) = (\mathbf{A} - \mathbf{B}\mathbf{K})\mathbf{x} + \mathbf{B}\mathbf{K}\mathbf{e} \\
\dot{\mathbf{e}} &= \dot{\mathbf{x}} - \dot{\hat{\mathbf{x}}} = (\mathbf{A} - \mathbf{L}\mathbf{C})\mathbf{e}
\end{aligned}`}</MathBlock>
                  <p>把这两行写成矩阵形式——左下角赫然出现了一整块<strong>零矩阵 <M>{String.raw`\mathbf{0}`}</M></strong>！</p>
                </>
              ),
            },
            {
              label: '分块上三角阵 → 特征多项式彻底分解',
              content: (
                <>
                  <MathBlock>{String.raw`\begin{bmatrix}\dot{\mathbf{x}}\\[4pt] \dot{\mathbf{e}}\end{bmatrix}
=
\begin{bmatrix}\mathbf{A} - \mathbf{B}\mathbf{K} & \mathbf{B}\mathbf{K}\\[4pt] \mathbf{0} & \mathbf{A} - \mathbf{L}\mathbf{C}\end{bmatrix}
\begin{bmatrix}\mathbf{x}\\[4pt] \mathbf{e}\end{bmatrix}`}</MathBlock>
                  <p>
                    回忆线性代数定理：<strong>分块三角矩阵的行列式等于主对角线上各子块行列式的乘积</strong>，且相似变换不改变矩阵的特征值！于是整个 <M>2n</M> 维闭环系统的特征多项式严格因式分解为：
                  </p>
                  <MathBlock>{String.raw`\det\!\bigl(s\mathbf{I}_{2n} - \mathbf{A}_{\mathrm{cl}}\bigr) = \det\!\bigl(s\mathbf{I}_n - (\mathbf{A} - \mathbf{B}\mathbf{K})\bigr)\cdot \det\!\bigl(s\mathbf{I}_n - (\mathbf{A} - \mathbf{L}\mathbf{C})\bigr) = 0`}</MathBlock>
                </>
              ),
            },
            {
              label: '对照 L9 Slides 31–32 原课件证明',
              content: (
                <>
                  <p>
                    在 Lecture 9 原课件（Slides 31–32，含 <M>{String.raw`\mathbf{D}`}</M> 项，<M>{String.raw`\mathbf{u}=\mathbf{F}\hat{\mathbf{x}}`}</M>，观测器用 <M>{String.raw`\mathbf{A}+\mathbf{L}\mathbf{C}`}</M>）中，老师用了坐标 <M>{String.raw`[\mathbf{e};\,\hat{\mathbf{x}}]`}</M> 的相似变换矩阵 <M>{String.raw`\mathbf{T} = \begin{bmatrix}\mathbf{I} & -\mathbf{I}\\ \mathbf{0} & \mathbf{I}\end{bmatrix}`}</M>（其逆为 <M>{String.raw`\mathbf{T}^{-1} = \begin{bmatrix}\mathbf{I} & \mathbf{I}\\ \mathbf{0} & \mathbf{I}\end{bmatrix}`}</M>），直接把耦合阵化为<strong>分块下三角阵</strong>：
                  </p>
                  <MathBlock>{String.raw`\mathbf{T}\begin{bmatrix}\mathbf{A} & \mathbf{B}\mathbf{F}\\[4pt] -\mathbf{L}\mathbf{C} & \mathbf{A} + \mathbf{L}\mathbf{C} + \mathbf{B}\mathbf{F}\end{bmatrix}\mathbf{T}^{-1}
=
\begin{bmatrix}\mathbf{A} + \mathbf{L}\mathbf{C} & \mathbf{0}\\[4pt] -\mathbf{L}\mathbf{C} & \mathbf{A} + \mathbf{B}\mathbf{F}\end{bmatrix}`}</MathBlock>
                  <p>
                    不管上三角还是下三角，结论完全一致：<strong>控制器 <M>{String.raw`\mathbf{K}`}</M>（或 <M>{String.raw`\mathbf{F}`}</M>）与观测器 <M>{String.raw`\mathbf{L}`}</M> 可以 100% 各自独立设计，合体后各自极点纹丝不动！</strong>（<M>{String.raw`\square`}</M>）
                  </p>
                </>
              ),
            },
          ]}
        />

        <ExerciseBox
          source="Chapter 9 综合验算 · 4×4 联合闭环分离原理实战"
          title="给第 05 节关节配上极点 (−1, −3) 的控制器，验证 4×4 联合系统极点集合"
          prompt={
            <div>
              继续使用第 05 节的机械臂关节 <M>{String.raw`\mathbf{A} = \begin{bmatrix}0 & 1\\ -2 & -1\end{bmatrix},\; \mathbf{B} = \begin{bmatrix}0\\ 1\end{bmatrix},\; \mathbf{C} = \begin{bmatrix}1 & 0\end{bmatrix}`}</M> 和已求出的观测器增益 <M>{String.raw`\mathbf{L} = [8,\, 10]^T`}</M>（极点 <M>-4, -5</M>）。
              设计状态反馈控制律 <M>{String.raw`u = -\mathbf{K}\hat{\mathbf{x}}`}</M> 使控制器极点落在 <M>-1, -3</M>，并写出 <M>{String.raw`[\mathbf{x};\, \mathbf{e}]`}</M> 坐标下的 <M>{String.raw`4\times 4`}</M> 闭环矩阵与全部 4 个闭环极点。
            </div>
          }
          thinking={
            <p>
              因为分离原理已经背书，我们根本不用去算那张可怕的 4×4 稠密矩阵的行列式！先单独求 2×2 控制器增益 <M>{String.raw`\mathbf{K} = [k_1,\, k_2]`}</M>，再拼进分块上三角矩阵 <M>{String.raw`\begin{bmatrix}\mathbf{A}-\mathbf{B}\mathbf{K} & \mathbf{B}\mathbf{K}\\ \mathbf{0} & \mathbf{A}-\mathbf{L}\mathbf{C}\end{bmatrix}`}</M> 直接读出 4 个极点！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：独立设计状态反馈增益 <M>{String.raw`\mathbf{K} = [k_1,\, k_2]`}</M></strong></p>
              <MathBlock>{String.raw`\mathbf{A} - \mathbf{B}\mathbf{K} = \begin{bmatrix}0 & 1\\ -2-k_1 & -1-k_2\end{bmatrix} \implies \det\bigl(s\mathbf{I} - (\mathbf{A}-\mathbf{B}\mathbf{K})\bigr) = s^2 + (1+k_2)s + (2+k_1)`}</MathBlock>
              <p>对比期望控制器多项式 <M>{String.raw`(s+1)(s+3) = s^2 + 4s + 3`}</M>：</p>
              <MathBlock>{String.raw`1 + k_2 = 4 \implies k_2 = 3, \qquad 2 + k_1 = 3 \implies k_1 = 1 \implies \mathbf{K} = \begin{bmatrix}1 & 3\end{bmatrix}`}</MathBlock>

              <p className="mt-2"><strong>第 2 步：写出 <M>{String.raw`(\mathbf{x}, \mathbf{e})`}</M> 坐标下的 <M>{String.raw`4\times 4`}</M> 分块上三角闭环矩阵</strong></p>
              <MathBlock>{String.raw`\begin{bmatrix}\dot{\mathbf{x}}\\[4pt] \dot{\mathbf{e}}\end{bmatrix}
=
\left[\begin{array}{cc|cc}
0 & 1 & 0 & 0 \\
-3 & -4 & 1 & 3 \\
\hline
0 & 0 & -8 & 1 \\
0 & 0 & -12 & -1
\end{array}\right]
\begin{bmatrix}\mathbf{x}\\[4pt] \mathbf{e}\end{bmatrix}`}</MathBlock>
              <p>
                <strong>联合闭环系统的 4 个极点</strong>精确为左上块特征值 <M>{String.raw`\{-1, -3\}`}</M> 与右下块特征值 <M>{String.raw`\{-4, -5\}`}</M> 的并集：<M>{String.raw`\{-1,\; -3,\; -4,\; -5\}`}</M>，全部严格位于左半平面，闭环渐近稳定 ✓！
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>工程直觉核对：</strong>观测器极点 <M>-4, -5</M> 位于控制器极点 <M>-1, -3</M> 左侧（更快收敛），满足 <M>{String.raw`2\sim 5`}</M> 倍速差建议；且右下角 2×2 的 <M>{String.raw`\mathbf{0}`}</M> 块说明误差动力学丝毫不受控制器动作的干扰！
            </p>
          }
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch9-summary"
        num="07"
        title="考场速查：可控 vs 可观对偶对照表"
        bridge="用一张对偶对照表收束全章全部判据，再做一道高频符号与分离原理自检题巩固易错点。"
      >
        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card ring-1 ring-inset ring-border shade-1">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-muted-foreground">
                <th className="px-4 py-3">核心维度</th>
                <th className="px-4 py-3">可控性（Controllability）</th>
                <th className="px-4 py-3">可观测性（Observability）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">系统对</td>
                <td className="px-4 py-3"><M>{String.raw`(\mathbf{A}, \mathbf{B})`}</M></td>
                <td className="px-4 py-3"><M>{String.raw`(\mathbf{A}, \mathbf{C}) \iff (\mathbf{A}^T, \mathbf{C}^T)\text{ 可控}`}</M></td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">物理问题</td>
                <td className="px-4 py-3">能否用输入 <M>{String.raw`\mathbf{u}`}</M> 把状态推到任意目标？</td>
                <td className="px-4 py-3">能否凭输出 <M>{String.raw`\mathbf{y}`}</M> 唯一反推初始状态 <M>{String.raw`\mathbf{x}_0`}</M>？</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">满秩判据阵</td>
                <td className="px-4 py-3"><M>{String.raw`\mathcal{C} = [\mathbf{B}\;\mathbf{A}\mathbf{B}\;\cdots\;\mathbf{A}^{n-1}\mathbf{B}]`}</M></td>
                <td className="px-4 py-3"><M>{String.raw`\mathcal{O} = [\mathbf{C};\; \mathbf{C}\mathbf{A};\; \cdots;\; \mathbf{C}\mathbf{A}^{n-1}]`}</M></td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">弱化存在条件</td>
                <td className="px-4 py-3">可镇定性（Stabilizable：不可控模态稳定）</td>
                <td className="px-4 py-3">可检测性（Detectable：不可观模态稳定）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-foreground">极点配置矩阵</td>
                <td className="px-4 py-3"><M>{String.raw`\mathbf{A} - \mathbf{B}\mathbf{K}`}</M>（L9 记 <M>{String.raw`\mathbf{A}+\mathbf{B}\mathbf{F}`}</M>）</td>
                <td className="px-4 py-3"><M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M>（L9 记 <M>{String.raw`\mathbf{A}+\mathbf{L}\mathbf{C}`}</M>）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ConceptCheck
          question={
            <>
              某二阶线性系统采用 Lecture 9 课件记号构造观测器 <M>{String.raw`\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}u + \mathbf{L}_{\mathrm{L9}}(\mathbf{C}\hat{\mathbf{x}} - y)`}</M>（误差矩阵为 <M>{String.raw`\mathbf{A} + \mathbf{L}_{\mathrm{L9}}\mathbf{C}`}</M>）。若按常规教材记号 <M>{String.raw`\mathbf{A} - \mathbf{L}\mathbf{C}`}</M> 已算出使观测器极点位于 <M>{String.raw`-4, -5`}</M> 的增益 <M>{String.raw`\mathbf{L} = [8, 10]^T`}</M>，且另行设计了极点在 <M>{String.raw`-1, -3`}</M> 的状态反馈 <M>{String.raw`u = -\mathbf{K}\hat{\mathbf{x}}`}</M>。则 <M>{String.raw`\mathbf{L}_{\mathrm{L9}}`}</M> 及 <M>{String.raw`4\times 4`}</M> 联合闭环系统的全部极点为？
            </>
          }
          options={[
            {
              id: 'a',
              label: (
                <>
                  <M>{String.raw`\mathbf{L}_{\mathrm{L9}} = [8, 10]^T`}</M>，联合闭环极点为 <M>{String.raw`\{-1, -3, -4, -5\}`}</M>。
                </>
              ),
              feedback: (
                <>
                  中了符号陷阱！L9 课件把残差写成 <M>{String.raw`\mathbf{C}\hat{\mathbf{x}} - y`}</M>（误差矩阵 <M>{String.raw`\mathbf{A} + \mathbf{L}_{\mathrm{L9}}\mathbf{C}`}</M>），必须取负号 <M>{String.raw`\mathbf{L}_{\mathrm{L9}} = -\mathbf{L}`}</M> 才能得到相同的极点 <M>{String.raw`-4, -5`}</M>。
                </>
              ),
            },
            {
              id: 'b',
              correct: true,
              label: (
                <>
                  <M>{String.raw`\mathbf{L}_{\mathrm{L9}} = [-8, -10]^T`}</M>，联合闭环极点为 <M>{String.raw`\{-1, -3, -4, -5\}`}</M>。
                </>
              ),
              feedback: (
                <>
                  完全正确。因为 <M>{String.raw`\mathbf{A} + \mathbf{L}_{\mathrm{L9}}\mathbf{C} = \mathbf{A} - \mathbf{L}\mathbf{C} \implies \mathbf{L}_{\mathrm{L9}} = -\mathbf{L} = [-8, -10]^T`}</M>；同时由分离原理与分块上三角行列式规则，右上角耦合块 <M>{String.raw`\mathbf{B}\mathbf{K}`}</M> 不影响特征值，闭环极点精确为 <M>{String.raw`\{-1, -3, -4, -5\}`}</M>。
                </>
              ),
            },
            {
              id: 'c',
              label: (
                <>
                  <M>{String.raw`\mathbf{L}_{\mathrm{L9}} = [-8, -10]^T`}</M>，但接入 <M>{String.raw`u = -\mathbf{K}\hat{\mathbf{x}}`}</M> 后耦合项 <M>{String.raw`\mathbf{B}\mathbf{K}`}</M> 会使四个闭环极点全部发生偏移。
                </>
              ),
              feedback: (
                <>
                  符号换算对了，但忽略了分离原理的核心结论：换到 <M>{String.raw`(\mathbf{x}, \mathbf{e})`}</M> 坐标后系统成为分块上三角矩阵，右上角的 <M>{String.raw`\mathbf{B}\mathbf{K}`}</M> 对行列式和特征值零影响，4 个极点纹丝不动。
                </>
              ),
            },
            {
              id: 'd',
              label: (
                <>
                  只有当开环矩阵 <M>{String.raw`\mathbf{A}`}</M> 本身稳定时，联合闭环极点才等于 <M>{String.raw`\{-1, -3, -4, -5\}`}</M>。
                </>
              ),
              feedback: (
                <>
                  分离原理并不要求开环 <M>{String.raw`\mathbf{A}`}</M> 本身稳定！只要 <M>{String.raw`(\mathbf{A},\mathbf{B})`}</M> 可控且 <M>{String.raw`(\mathbf{A},\mathbf{C})`}</M> 可观，哪怕开环对象本身不稳定（例如倒立摆或第 10 章例题 1），控制器与观测器依然可以各自独立把全部极点配置到左半平面。
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="template" title="承上启下：下一步进入第 10 章，从确定性观测器迈向含噪声的贝叶斯与卡尔曼估计！">
          <p>
            第 9 章帮你彻底打通了确定性线性系统的<strong>可观测性、Luenberger 观测器与分离原理</strong>。下一章（Lecture 10 Part 1 &amp; Part 2）我们将先手撕原课件最经典的 <strong><M>{String.raw`k_1=53,\; k_2=32`}</M> 全维观测器例题</strong>和<strong>汽轮机壁温不可观案例</strong>，然后直面真实传感器的随机噪声，用<strong>贝叶斯定理、一维高斯融合、多元高斯协方差椭球</strong>一路推到卡尔曼滤波的核心大门！
          </p>
        </BlogCallout>

        <ReferenceVideos codes={['D5_01', 'D5_02', 'D5_03', 'D5_04', 'D5_05', 'L9']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
