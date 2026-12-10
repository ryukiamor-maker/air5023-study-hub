import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  ExerciseBox,
  InlineVideoStrip,
  Prose,
  StepWalkthrough,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  TwoLinkDynamicsDemo,
  VirtualWorkStaticsDemo,
} from '@/src/components/demos/Chapter7Demos';

const TOC: TocHeading[] = [
  { id: 'ch7-intro', num: '01', title: '正动力学 vs 逆动力学：给机械臂装上“质量与肌肉”' },
  { id: 'ch7-virtual-work', num: '02', title: '虚功原理与静力学神公式 τ = JᵀF（交互实验 + 例题）' },
  { id: 'ch7-rigid-kinematics', num: '03', title: '旋转矩阵求导、反对称矩阵与动系加速度（含 P21 笔误勘误!）' },
  { id: 'ch7-inertia', num: '04', title: '质量分布、3×3 惯性张量与平行轴定理' },
  { id: 'ch7-newton-euler', num: '05', title: '牛顿–欧拉递推法：外推运动 + 内推力矩' },
  { id: 'ch7-lagrangian', num: '06', title: '欧拉–拉格朗日法万能 5 步：不跳步推导 2R 动力学' },
  { id: 'ch7-canonical', num: '07', title: '标准动力学方程 Mq̈ + Cq̇ + G = τ 与 Ṁ − 2C 反对称性' },
];

export function Chapter7Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 07 · LECTURE 7"
      metaLine="Lecture 7 Part 1 & 2 · 虚功静力学 τ = JᵀF + 反对称矩阵勘误 + 惯性张量 + 牛顿–欧拉 & 欧拉–拉格朗日完整推导"
      title="机器人动力学建模：从虚功静力学到 M(q)q̈ + C(q,q̇)q̇ + G(q) = τ"
      subtitle="前两章的运动学把机械臂当成“没有重量的火柴棍”，只关心几何位置和速度；但现实中金属臂有质量、有惯性、会下坠、甩快了还有离心力！第 7 章带你架起「电机力矩 τ ↔ 关节加速度 q̈」的桥梁，并亲手把 2R 机械臂的完整动力学方程一步不跳地推成第 8 章控制理论最依赖的标准矩阵形式。"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 7 part 1-Dynamics', label: 'Lecture 7 Part 1 (Dynamics & Rigid Body Kinematics)' },
        { id: 'Lecture 7 part 2-Dynamics Newton-Eular and Lagrangian', label: 'Lecture 7 Part 2 (Inertia, Newton-Euler & Lagrangian)' },
      ]}
      prevChapter={{ route: 'blog-ch6', label: '第 6 章 · 逆运动学与雅可比' }}
      nextChapter={{ route: 'blog-ch8', label: '第 8 章 · 机器人控制与稳定性' }}
    >
      {/* 01 */}
      <BlogSection id="ch7-intro" num="01" title="正动力学 vs 逆动力学：给机械臂装上“质量与肌肉”">
        <Prose>
          <p>
            <strong>运动学（Kinematics）</strong>只研究运动的几何关系，不管是什么力引起了运动；
            <strong>动力学（Dynamics）</strong>则直面物理本质——建立<strong>关节驱动力矩 <M>{String.raw`\boldsymbol{\tau}`}</M> / 外部接触力 <M>{String.raw`\mathbf{F}`}</M></strong> 与{' '}
            <strong>机械臂运动加速度 <M>{String.raw`\ddot{\mathbf{q}}`}</M></strong> 之间的精确微分方程（L7P1 P3, P7）。和运动学一样，动力学也有一对正反问题：
          </p>
        </Prose>

        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">问题类型</th>
                <th className="px-4 py-2.5">已知输入 → 求解输出</th>
                <th className="px-4 py-2.5">核心工程用途</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">正动力学 (Forward)</td>
                <td className="px-4 py-2.5">
                  已知力矩 <M>{String.raw`\boldsymbol{\tau}(t)`}</M> 与当前状态 <M>{String.raw`(\mathbf{q}, \dot{\mathbf{q}})`}</M> → 求加速度 <M>{String.raw`\ddot{\mathbf{q}}`}</M> 并积分出轨迹
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  <strong>物理仿真</strong>（MuJoCo / Gazebo / Isaac Gym，预测机器人会怎么动）
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">逆动力学 (Inverse)</td>
                <td className="px-4 py-2.5">
                  已知期望轨迹 <M>{String.raw`(\mathbf{q}_d, \dot{\mathbf{q}}_d, \ddot{\mathbf{q}}_d)`}</M> → 求电机所需力矩 <M>{String.raw`\boldsymbol{\tau}(t)`}</M>
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  <strong>实时前馈控制</strong>（计算力矩控制、重力补偿，直通第 8 章！）
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Prose>
          <p>
            推导动力学方程有两大经典数学工具（L7P1 P9, L7P2 P2–P3）：
            <strong>① 牛顿–欧拉法（Newton–Euler）</strong>从受力平衡出发（平动 <M>{String.raw`\mathbf{F} = m\dot{\mathbf{v}}_C`}</M> + 转动 <M>{String.raw`\boldsymbol{\tau} = {}^C I\dot{\boldsymbol{\omega}} + \boldsymbol{\omega}\times{}^C I\boldsymbol{\omega}`}</M>），适合写高效的 <M>{String.raw`O(n)`}</M> 递推控制代码；
            <strong>② 欧拉–拉格朗日法（Euler–Lagrange）</strong>从标量能量 <M>{String.raw`\mathcal{L} = K - P`}</M> 出发，彻底跳过所有连杆间复杂内力，<strong>手算考试最稳最快</strong>！两条路殊途同归，最终得到的动力学方程<strong>完全一模一样</strong>。
          </p>
        </Prose>

        <InlineVideoStrip
          label="本章配套本地视频（林沛群动力学全 4 集 + 牛顿欧拉递推 + 2R 拉格朗日推导 + 原课导学）"
          codes={['D4_01', 'D4_02', 'D4_03', 'D4_04', 'D4_05', 'D4_06', 'L7']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch7-virtual-work" num="02" title="虚功原理与静力学神公式 τ = JᵀF（交互实验 + 例题）">
        <Prose>
          <p>
            在机械臂还没高速加速、只是<strong>静止托举重物或用力抵住墙面</strong>时，第 6 章刚学完的雅可比矩阵 <M>{String.raw`J`}</M> 立刻迎来它的第二个封神时刻（L7P1 P4–P6）！
          </p>
          <p>
            根据分析力学的<strong>虚功原理（Principle of Virtual Work）</strong>：设想机械臂在静力平衡态下发生了一个极微小的虚拟位移，那么<strong>笛卡尔空间中末端对外做的虚功</strong>必须严格等于<strong>关节空间中电机做的虚功</strong>：
          </p>
          <MathBlock label="VIRTUAL WORK DERIVATION OF ROBOT STATICS (L7P1 · P4–P5)">{String.raw`\begin{aligned}
\delta W_{\text{Cartesian}} = \delta W_{\text{Joint}} &\implies \mathbf{F}\cdot\delta\boldsymbol{\chi} = \boldsymbol{\tau}\cdot\delta\mathbf{q} \implies \mathbf{F}^T\delta\boldsymbol{\chi} = \boldsymbol{\tau}^T\delta\mathbf{q} \\[4pt]
\text{代入雅可比关系 } \delta\boldsymbol{\chi} = J\delta\mathbf{q} &\implies \mathbf{F}^T J\,\delta\mathbf{q} = \boldsymbol{\tau}^T\delta\mathbf{q} \quad (\forall\,\delta\mathbf{q}) \\[4pt]
&\implies \mathbf{F}^T J = \boldsymbol{\tau}^T \xRightarrow{\text{两边同时转置}} \boxed{\boldsymbol{\tau} = J^T \mathbf{F}}
\end{aligned}`}</MathBlock>
        </Prose>

        <BlogCallout kind="intuition" title="为什么 τ = JᵀF 如此优雅？两个必考直觉！">
          <p>
            <strong>1. 永远不需要求逆，奇异点也不崩溃！</strong>速度映射是 <M>{String.raw`\dot{\mathbf{q}} = J^{-1}\mathbf{v}`}</M>（奇异点除零爆炸），而力矩映射只需<strong>转置 <M>{String.raw`J^T`}</M></strong>！甚至在完全拉直的奇异构型 <M>{String.raw`\theta_2=0^\circ`}</M> 时，如果末端沿杆件轴向承重，结构刚杆直接扛下全部力，算出来电机只需 <M>{String.raw`\boldsymbol{\tau}=\mathbf{0}`}</M>！
          </p>
          <p>
            <strong>2. 正负号约定一次记牢：</strong>公式中的 <M>{String.raw`\mathbf{F}`}</M> 是<strong>机械臂末端向外施加给环境（负载）的力/力矩</strong>（即平衡外部作用在末端上的力 <M>{String.raw`\mathbf{F}_{\text{env}} = -\mathbf{F}`}</M>）。例如手提 50 N 重物：重物向下拉机械臂 <M>{String.raw`[0, -50]^T`}</M>，机械臂必须向上托举重物，即对外施加 <M>{String.raw`\mathbf{F} = [0, +50]^T\text{ N}`}</M>，代入 <M>{String.raw`\boldsymbol{\tau} = J^T\mathbf{F}`}</M> 即得电机需要输出的向上（逆时针）托举力矩！
          </p>
        </BlogCallout>

        {/* Interactive Demo 1 */}
        <VirtualWorkStaticsDemo />

        <ExerciseBox
          source="Lecture 7 Part 1 · P4–P6 虚功静力学经典手算"
          title="用 τ = JᵀF 计算平面 2R 机械臂托举与推力所需的关节静态力矩"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                A planar 2R manipulator has link lengths <M>{String.raw`l_1 = l_2 = 1\text{ m}`}</M> and is held static at{' '}
                <M>{String.raw`\theta_1 = 30^\circ,\; \theta_2 = 30^\circ`}</M> (links are massless here).
              </p>
              <p><strong>(1)</strong> To support a <M>{String.raw`50\text{ N}`}</M> downward load at the tip (the robot exerts <M>{String.raw`\mathbf{F} = [0,\; 50]^T\text{ N}`}</M> upward), find the required joint torques <M>{String.raw`\tau_1, \tau_2`}</M>.</p>
              <p><strong>(2)</strong> If the tip simultaneously pushes left with <M>{String.raw`20\text{ N}`}</M> so <M>{String.raw`\mathbf{F} = [-20,\; 50]^T\text{ N}`}</M>, find the new torques.</p>
            </div>
          }
          thinking={
            <p>
              先写出平面 2R 雅可比 <M>{String.raw`J`}</M>（<M>{String.raw`\theta_1 = 30^\circ,\; \theta_1+\theta_2 = 60^\circ`}</M> 全是特殊角！），立刻做<strong>转置</strong>变成 <M>{String.raw`J^T`}</M>，然后直接右乘力向量 <M>{String.raw`\mathbf{F}`}</M>——千万别忘了转置！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：代入 <M>{String.raw`\theta_1 = 30^\circ,\; \theta_{12} = 60^\circ`}</M> 求 <M>{String.raw`J`}</M> 与 <M>{String.raw`J^T`}</M>：</strong></p>
              <MathBlock>{String.raw`J = \begin{bmatrix} -s_1 - s_{12} & -s_{12} \\ c_1 + c_{12} & c_{12} \end{bmatrix}
= \begin{bmatrix} -\frac{1}{2} - \frac{\sqrt{3}}{2} & -\frac{\sqrt{3}}{2} \\[4pt] \frac{\sqrt{3}}{2} + \frac{1}{2} & \frac{1}{2} \end{bmatrix}
\implies
J^T = \begin{bmatrix} -\frac{1+\sqrt{3}}{2} & \frac{1+\sqrt{3}}{2} \\[4pt] -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}`}</MathBlock>

              <p><strong>(1) 纯托举 <M>{String.raw`\mathbf{F} = [0,\; 50]^T\text{ N}`}</M>：</strong></p>
              <MathBlock>{String.raw`\boldsymbol{\tau} = J^T\mathbf{F} = \begin{bmatrix} -\frac{1+\sqrt{3}}{2} & \frac{1+\sqrt{3}}{2} \\[4pt] -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}\begin{bmatrix}0\\ 50\end{bmatrix}
= \begin{bmatrix} 25(1+\sqrt{3}) \\[4pt] 25 \end{bmatrix} \approx \begin{bmatrix} 68.30 \\ 25.00 \end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>

              <p><strong>(2) 斜向施力 <M>{String.raw`\mathbf{F} = [-20,\; 50]^T\text{ N}`}</M>：</strong></p>
              <MathBlock>{String.raw`\boldsymbol{\tau} = J^T\begin{bmatrix}-20\\ 50\end{bmatrix} = \begin{bmatrix} 10(1+\sqrt{3}) + 25(1+\sqrt{3}) \\[4pt] 10\sqrt{3} + 25 \end{bmatrix}
= \begin{bmatrix} 35(1+\sqrt{3}) \\[4pt] 25 + 10\sqrt{3} \end{bmatrix} \approx \begin{bmatrix} 95.62 \\ 42.32 \end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>中学物理「力 × 力臂」秒速验算第 (1) 问：</strong>
              末端相对肘关节的水平距离是 <M>{String.raw`l_2\cos 60^\circ = 0.5\text{ m}`}</M>，托举 <M>{String.raw`50\text{ N}`}</M> 需力矩 <M>{String.raw`50 \times 0.5 = 25\text{ N}\cdot\text{m}`}</M> ✓！
              末端相对底座的水平总臂长是 <M>{String.raw`l_1\cos 30^\circ + l_2\cos 60^\circ = \frac{\sqrt{3}+1}{2}\text{ m}`}</M>，乘以 <M>{String.raw`50\text{ N}`}</M> 恰好是 <M>{String.raw`25(\sqrt{3}+1)\text{ N}\cdot\text{m}`}</M> ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch7-rigid-kinematics" num="03" title="旋转矩阵求导、反对称矩阵与动系加速度（含 P21 笔误勘误!）">
        <Prose>
          <p>
            要把牛顿定律 <M>{String.raw`\mathbf{F} = m\mathbf{a}`}</M> 用到正在高速旋转的机械臂连杆上，我们必须先把<strong>动坐标系中的速度与加速度</strong>求清楚（L7P1 P11–P26）。
          </p>
          <p>
            想象一根向量 <M>{String.raw`{}^B\mathbf{Q}`}</M> 处于以角速度 <M>{String.raw`{}^A\boldsymbol{\Omega}_B`}</M> 旋转、原点以线速度 <M>{String.raw`{}^A\mathbf{V}_{B\text{ORG}}`}</M> 平移的动系 <M>{String.raw`\{B\}`}</M> 中。从静止系 <M>{String.raw`\{A\}`}</M> 观察它的变化率（L7P1 P16–P17）：
          </p>
          <MathBlock label="DERIVATIVE OF A VECTOR IN A MOVING FRAME (L7P1 · P17)">{String.raw`{}^A\mathbf{V}_Q = \underbrace{{}^A\mathbf{V}_{B\text{ORG}}}_{\text{动系原点平移}} + \underbrace{{}^A R_B\,{}^B\mathbf{V}_Q}_{\text{点在动系内的相对速度}} + \underbrace{{}^A\boldsymbol{\Omega}_B \times ({}^A R_B\,{}^B\mathbf{Q})}_{\text{动系旋转带来的牵连速度}}`}</MathBlock>
          <p>
            接着，课件用<strong>正交旋转矩阵求导</strong>给出了角速度的矩阵定义（L7P1 P18–P21）：因为旋转矩阵满足 <M>{String.raw`R R^T = I`}</M>，对时间求导得：
          </p>
          <MathBlock label="ROTATION MATRIX DERIVATIVE & SKEW-SYMMETRIC MATRIX">{String.raw`\dot{R}R^T + R\dot{R}^T = \dot{R}R^T + (\dot{R}R^T)^T = \mathbf{0} \implies S(\boldsymbol{\Omega}) \triangleq \dot{R}R^T \text{ 必为反对称矩阵 } (S^T = -S) \implies \boxed{\dot{R} = S(\boldsymbol{\Omega})\,R}`}</MathBlock>
          <p>
            对于固连向量 <M>{String.raw`{}^A\mathbf{P} = {}^A R_B\,{}^B\mathbf{P}`}</M>（<M>{String.raw`{}^B\dot{\mathbf{P}} = \mathbf{0}`}</M>），立得 <M>{String.raw`{}^A\mathbf{V}_P = \dot{R}\,{}^B\mathbf{P} = (\dot{R}R^{-1}){}^A\mathbf{P} = S(\boldsymbol{\Omega})\,{}^A\mathbf{P} = \boldsymbol{\Omega}\times {}^A\mathbf{P}`}</M>！其中<strong>唯一正确的反对称矩阵</strong>为：
          </p>
          <MathBlock label="CORRECT SKEW-SYMMETRIC OPERATOR S(Ω) SUCH THAT S(Ω)P = Ω × P">{String.raw`S(\boldsymbol{\Omega}) = \begin{bmatrix} 0 & -\Omega_z & \Omega_y \\ \Omega_z & 0 & -\Omega_x \\ -\Omega_y & \Omega_x & 0 \end{bmatrix}, \qquad \boldsymbol{\Omega} = \begin{bmatrix}\Omega_x\\ \Omega_y\\ \Omega_z\end{bmatrix} \implies S(\boldsymbol{\Omega})\mathbf{P} = \begin{bmatrix} \Omega_y P_z - \Omega_z P_y \\ \Omega_z P_x - \Omega_x P_z \\ \Omega_x P_y - \Omega_y P_x \end{bmatrix} = \boldsymbol{\Omega} \times \mathbf{P}`}</MathBlock>
        </Prose>

        <BlogCallout kind="pitfall" title="重要课件勘误预警！Lecture 7 Part 1 · Page 21 反对称矩阵有严重排版笔误！">
          <p>
            核对原版 PDF <code>Lecture 7 part 1-Dynamics.pdf</code> 第 <strong>21 / 26 页</strong> 时请千万擦亮眼睛！原课件将矩阵 <M>{String.raw`S`}</M> 错印成了：
          </p>
          <MathBlock>{String.raw`S_{\text{原课件 P21 错版}} = \begin{bmatrix} 0 & \color{#9f1f1f}{-\Omega_x} & \Omega_y \\ \color{#9f1f1f}{\Omega_x} & 0 & -\Omega_x \\ -\Omega_y & \Omega_x & 0 \end{bmatrix} \qquad \text{（(1,2) 与 (2,1) 漏敲成了 } \Omega_x\text{，整个矩阵竟丢失了 } \Omega_z\text{！）}`}</MathBlock>
          <p>
            <strong>一秒反例证伪：</strong>取 <M>{String.raw`\boldsymbol{\Omega} = [1, 2, 3]^T,\; \mathbf{P} = [4, 5, 6]^T`}</M>：
            真实叉积 <M>{String.raw`\boldsymbol{\Omega}\times\mathbf{P} = [-3,\; 6,\; -3]^T`}</M>；
            正版 <M>{String.raw`S(\boldsymbol{\Omega})\mathbf{P} = [-3,\; 6,\; -3]^T`}</M> ✓；
            而错版算出来是 <M>{String.raw`[7,\; -2,\; -3]^T`}</M> ✗（前两行全错！）。
          </p>
          <p>
            <strong>绝对不会抄错的记忆口诀：</strong>对角线全 0；<strong>第 1 行第 2 列缺 <M>{String.raw`z`}</M> 填 <M>{String.raw`-\Omega_z`}</M></strong>，第 1 行第 3 列缺 <M>{String.raw`y`}</M> 填 <M>{String.raw`+\Omega_y`}</M>，第 2 行第 3 列缺 <M>{String.raw`x`}</M> 填 <M>{String.raw`-\Omega_x`}</M>；左下角直接关于主对角线取相反数！<strong>请务必把正版抄进你的考场 Cheat Sheet！</strong>
          </p>
        </BlogCallout>

        <Prose>
          <p>
            对动系速度公式再对时间求一次导（L7P1 P23–P26），就得到刚体一般<strong>线加速度</strong>与<strong>角加速度</strong>公式——神秘的<strong>科氏加速度（系数 2！）</strong>正是从两次求导的交叉项里自然蹦出来的：
          </p>
          <MathBlock label="GENERAL LINEAR & ANGULAR ACCELERATION IN MOVING FRAME (L7P1 · P24–P26)">{String.raw`\begin{aligned}
{}^A\dot{\mathbf{V}}_Q &= {}^A\dot{\mathbf{V}}_{B\text{ORG}} + {}^A R_B\,{}^B\dot{\mathbf{V}}_Q + \underbrace{2\,{}^A\boldsymbol{\Omega}_B\times ({}^A R_B\,{}^B\mathbf{V}_Q)}_{\text{科氏加速度 (移动关节出现!)}} + \underbrace{{}^A\dot{\boldsymbol{\Omega}}_B\times ({}^A R_B\,{}^B\mathbf{Q})}_{\text{切向加速度}} + \underbrace{{}^A\boldsymbol{\Omega}_B\times\bigl({}^A\boldsymbol{\Omega}_B\times {}^A R_B\,{}^B\mathbf{Q}\bigr)}_{\text{向心加速度}} \\[6pt]
{}^A\dot{\boldsymbol{\Omega}}_C &= {}^A\dot{\boldsymbol{\Omega}}_B + {}^A R_B\,{}^B\dot{\boldsymbol{\Omega}}_C + {}^A\boldsymbol{\Omega}_B \times ({}^A R_B\,{}^B\boldsymbol{\Omega}_C)
\end{aligned}`}</MathBlock>
          <p>
            当连杆全为<strong>旋转关节</strong>时，质心点 <M>{String.raw`{}^B\mathbf{Q}`}</M> 固定在刚体上（<M>{String.raw`{}^B\mathbf{V}_Q = {}^B\dot{\mathbf{V}}_Q = \mathbf{0}`}</M>），线加速度立即大幅瘦身成 3 项（L7P1 P25）：
            <M>{String.raw`{}^A\dot{\mathbf{V}}_Q = {}^A\dot{\mathbf{V}}_{B\text{ORG}} + {}^A\boldsymbol{\Omega}_B\times({}^A\boldsymbol{\Omega}_B\times{}^A R_B\,{}^B\mathbf{Q}) + {}^A\dot{\boldsymbol{\Omega}}_B\times{}^A R_B\,{}^B\mathbf{Q}`}</M>。
          </p>
        </Prose>
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch7-inertia" num="04" title="质量分布、3×3 惯性张量与平行轴定理">
        <Prose>
          <p>
            直线运动里，物体的“懒惰程度”只用一个标量<strong>质量 <M>{String.raw`m`}</M></strong> 就能说完；但在三维转动里，同一块铁块绕不同轴转动难易度完全不同，还可能引发垂直方向的耦合甩动！因此需要升级成 <M>{String.raw`3\times 3`}</M> 实对称矩阵——<strong>惯性张量（Inertia Tensor，L7P2 P5–P10）</strong>：
          </p>
          <MathBlock label="3×3 INERTIA TENSOR DEFINITION (L7P2 · P10)">{String.raw`{}^A I = \begin{bmatrix} I_{xx} & -I_{xy} & -I_{xz} \\ -I_{xy} & I_{yy} & -I_{yz} \\ -I_{xz} & -I_{yz} & I_{zz} \end{bmatrix}, \qquad
\begin{cases}
I_{xx} = \iiint_V (y^2+z^2)\rho\,dv,\quad I_{yy} = \iiint_V (x^2+z^2)\rho\,dv,\quad I_{zz} = \iiint_V (x^2+y^2)\rho\,dv \\[4pt]
I_{xy} = \iiint_V xy\rho\,dv,\qquad I_{xz} = \iiint_V xz\rho\,dv,\qquad I_{yz} = \iiint_V yz\rho\,dv
\end{cases}`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>
              <strong>主对角线（Moments of Inertia，转动惯量）：</strong>永远<strong>严格为正</strong>，且它们的和（矩阵的迹 <M>{String.raw`I_{xx}+I_{yy}+I_{zz}`}</M>）在坐标系旋转下恒定不变！
            </li>
            <li>
              <strong>非对角线带负号（Products of Inertia，惯性积）：</strong>可正可负；若参考系的两个坐标轴构成物体的<strong>质量对称面</strong>，垂直于该面的惯性积立刻全为 <strong>0</strong>（L7P2 P15）！
            </li>
            <li>
              <strong>主轴与主惯量（呼应第 4 章谱分解！）：</strong>实对称矩阵 <M>{String.raw`{}^A I`}</M> 必可正交对角化——它的 3 个特征值就是<strong>主转动惯量</strong>，对应的 3 个正交特征向量就是<strong>惯性主轴</strong>！
            </li>
            <li>
              <strong>平行轴定理（Parallel Axis Theorem）：</strong>已知质心系 <M>{String.raw`\{C\}`}</M> 下的惯性张量 <M>{String.raw`{}^C I`}</M>，若把原点平移到任意平行系 <M>{String.raw`\{A\}`}</M>（质心在 <M>{String.raw`\{A\}`}</M> 中位置为 <M>{String.raw`\mathbf{p}_c = [x_c, y_c, z_c]^T`}</M>），不必重新做三重积分，一步平移公式直出：
            </li>
          </ul>
          <MathBlock label="3D PARALLEL AXIS THEOREM">{String.raw`{}^A I = {}^C I + m\Bigl((\mathbf{p}_c^T\mathbf{p}_c)I_3 - \mathbf{p}_c\mathbf{p}_c^T\Bigr) = {}^C I + m\begin{bmatrix} y_c^2+z_c^2 & -x_c y_c & -x_c z_c \\ -x_c y_c & x_c^2+z_c^2 & -y_c z_c \\ -x_c z_c & -y_c z_c & x_c^2+y_c^2 \end{bmatrix}`}</MathBlock>
        </Prose>

        <ExerciseBox
          source="Lecture 7 Part 2 · P11–P14 经典例题（含 P13 笔误订正）"
          title="均匀长方体惯性张量三重积分 & 平行轴定理双向核验"
          prompt={
            <div>
              Find the inertia tensor <M>{String.raw`{}^A I`}</M> of a uniform rectangular body (density <M>{String.raw`\rho`}</M>, total mass <M>{String.raw`m = \rho w l h`}</M>) spanning{' '}
              <M>{String.raw`x \in [0, w],\; y \in [0, l],\; z \in [0, h]`}</M> with respect to corner frame <M>{String.raw`\{A\}`}</M>, and compare with its center-of-mass inertia tensor <M>{String.raw`{}^C I`}</M>.
            </div>
          }
          thinking={
            <p>
              记住一个超级省时间的积分套路：由于长方体三个坐标完全可分离，<M>{String.raw`\int_0^a x^2 dx = \frac{a^3}{3}`}</M> 提出总质量 <M>{String.raw`m=\rho wlh`}</M> 后自然出现系数 <M>{String.raw`\frac{1}{3}`}</M>；而 <M>{String.raw`\int_0^w x\,dx \int_0^l y\,dy = \frac{w^2}{2}\frac{l^2}{2}`}</M> 提出 <M>{String.raw`m`}</M> 后自然出现系数 <M>{String.raw`\frac{1}{4}`}</M>！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：直接三重积分算角点系 <M>{String.raw`\{A\}`}</M> 的转动惯量与惯性积：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
I_{xx} &= \int_0^h\!\int_0^l\!\int_0^w (y^2+z^2)\rho\,dx\,dy\,dz = \rho w \left(h\frac{l^3}{3} + l\frac{h^3}{3}\right) = \frac{m}{3}(l^2+h^2) \\[4pt]
I_{xy} &= \int_0^h\!\int_0^l\!\int_0^w xy\rho\,dx\,dy\,dz = \rho h \cdot \frac{w^2}{2} \cdot \frac{l^2}{2} = \frac{m}{4}wl
\end{aligned}`}</MathBlock>
              <p>同理得 <M>{String.raw`I_{yy} = \frac{m}{3}(w^2+h^2),\; I_{zz} = \frac{m}{3}(l^2+w^2),\; I_{xz} = \frac{m}{4}hw,\; I_{yz} = \frac{m}{4}hl`}</M>，组装为对称矩阵：</p>
              <MathBlock>{String.raw`{}^A I = \begin{bmatrix}
\frac{m}{3}(l^2+h^2) & -\frac{m}{4}wl & -\frac{m}{4}hw \\[4pt]
-\frac{m}{4}wl & \frac{m}{3}(w^2+h^2) & -\frac{m}{4}hl \\[4pt]
-\frac{m}{4}hw & -\frac{m}{4}hl & \frac{m}{3}(l^2+w^2)
\end{bmatrix}`}</MathBlock>

              <p className="mt-2"><strong>第 2 步：平移到质心系 <M>{String.raw`\{C\}`}</M>（<M>{String.raw`x \in [-\frac{w}{2}, \frac{w}{2}]`}</M> 等，三个坐标面均为对称面）：</strong></p>
              <MathBlock>{String.raw`{}^C I = \begin{bmatrix}
\frac{m}{12}(h^2+l^2) & 0 & 0 \\[4pt]
0 & \frac{m}{12}(w^2+h^2) & 0 \\[4pt]
0 & 0 & \frac{m}{12}(l^2+w^2)
\end{bmatrix}`}</MathBlock>
              <p>
                用平行轴定理反推验证（质心位移 <M>{String.raw`\mathbf{p}_c = [\frac{w}{2}, \frac{l}{2}, \frac{h}{2}]^T`}</M>）：
                <M>{String.raw`I_{xx}^A = \frac{m}{12}(l^2+h^2) + m\bigl(\frac{l^2}{4}+\frac{h^2}{4}\bigr) = \frac{m}{3}(l^2+h^2)`}</M> ✓，
                <M>{String.raw`-I_{xy}^A = 0 - m(\frac{w}{2})(\frac{l}{2}) = -\frac{m}{4}wl`}</M> ✓！
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>顺手捕获第二处课件小笔误（L7P2 · P13）：</strong>原版 PDF 第 13 页上方已正确算出 <M>{String.raw`I_{xy} = \frac{m}{4}wl`}</M>，但最下方拼出的 <M>{String.raw`{}^A I`}</M> 矩阵中第 (1,2) 项少印了一个 <M>{String.raw`w`}</M>（印成了 <M>{String.raw`-\frac{m}{4}l`}</M>，破坏了矩阵对称性！），正确应与第 (2,1) 项一致为 <M>{String.raw`-\frac{m}{4}wl`}</M>！
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch7-newton-euler" num="05" title="牛顿–欧拉递推法：外推运动 + 内推力矩">
        <Prose>
          <p>
            拿到惯性张量与刚体加速度后，牛顿–欧拉法把每个连杆看成独立刚体，写出两条核心物理定律（L7P2 P17–P19）：
          </p>
          <MathBlock label="NEWTON & EULER EQUATIONS FOR A SINGLE RIGID BODY">{String.raw`\text{牛顿平动:}\;\; \mathbf{F} = m\dot{\mathbf{v}}_C, \qquad\qquad \text{欧拉转动:}\;\; \mathbf{N} = \frac{d}{dt}({}^C I\boldsymbol{\omega}) = {}^C I\dot{\boldsymbol{\omega}} + \boldsymbol{\omega} \times ({}^C I\boldsymbol{\omega})`}</MathBlock>
          <p>
            对于串联 <M>{String.raw`n`}</M> 节机械臂，牛顿–欧拉递推算法像“<strong>先从根部向外传速度，再从指尖向回算受力</strong>”的两趟接力赛（L7P2 P21–P29）：
          </p>
        </Prose>

        <StepWalkthrough
          title="分步透视 · 牛顿–欧拉双向递推流水线（Base → Tip → Base）"
          steps={[
            {
              label: '初始化 + 等效重力技巧',
              content: (
                <>
                  <p>
                    底座静止固定：<M>{String.raw`\boldsymbol{\omega}_0 = \mathbf{0},\; \dot{\boldsymbol{\omega}}_0 = \mathbf{0}`}</M>。
                  </p>
                  <p>
                    <strong>神来之笔（L7P2 P23）：</strong>为了省去给每节连杆单独画重力箭头，直接令底座线加速度为<strong>竖直向上 <M>{String.raw`{}^0\dot{\mathbf{v}}_0 = g\hat{\mathbf{Y}}_0`}</M></strong>！等效原理保证：把整台机器装进以加速度 <M>{String.raw`+g`}</M> 向上加速的电梯里，与放在地球重力场中承受的惯性力<strong>完全等价</strong>！
                  </p>
                </>
              ),
            },
            {
              label: '外推：算加速度与惯性力 (i = 1 → n)',
              content: (
                <>
                  <p>
                    从关节 1 一路外推到末端 <M>{String.raw`n`}</M>，逐节更新局部系角速度 <M>{String.raw`{}^i\boldsymbol{\omega}_i`}</M>、角加速度 <M>{String.raw`{}^i\dot{\boldsymbol{\omega}}_i`}</M>、关节原点加速度 <M>{String.raw`{}^i\dot{\mathbf{v}}_i`}</M> 与质心加速度 <M>{String.raw`{}^i\dot{\mathbf{v}}_{C_i}`}</M>：
                  </p>
                  <MathBlock>{String.raw`{}^i\mathbf{F}_i = m_i\,{}^i\dot{\mathbf{v}}_{C_i}, \qquad {}^i\mathbf{N}_i = {}^{C_i}I_i\,{}^i\dot{\boldsymbol{\omega}}_i + {}^i\boldsymbol{\omega}_i \times ({}^{C_i}I_i\,{}^i\boldsymbol{\omega}_i)`}</MathBlock>
                </>
              ),
            },
            {
              label: '内推：反算关节力与电机力矩 (i = n → 1)',
              content: (
                <>
                  <p>
                    从末端外力 <M>{String.raw`\mathbf{f}_{n+1}, \mathbf{n}_{n+1}`}</M>（空载时均为 <M>{String.raw`\mathbf{0}`}</M>）出发，由外向内叠加每节连杆需要的支撑力与力矩：
                  </p>
                  <MathBlock>{String.raw`\begin{aligned}
{}^i\mathbf{f}_i &= {}^i R_{i+1}\,{}^{i+1}\mathbf{f}_{i+1} + {}^i\mathbf{F}_i \\[4pt]
{}^i\mathbf{n}_i &= {}^i\mathbf{N}_i + {}^i R_{i+1}\,{}^{i+1}\mathbf{n}_{i+1} + {}^i\mathbf{P}_{C_i}\times {}^i\mathbf{F}_i + {}^i\mathbf{P}_{i+1}\times ({}^i R_{i+1}\,{}^{i+1}\mathbf{f}_{i+1})
\end{aligned}`}</MathBlock>
                  <p>
                    最后把关节合力矩投影到电机转轴 <M>{String.raw`{}^i\hat{\mathbf{Z}}_i`}</M> 上，直接读出所需驱动力矩：
                    <M>{String.raw`\tau_i = {}^i\mathbf{n}_i^T\,{}^i\hat{\mathbf{Z}}_i`}</M>！
                  </p>
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="intuition" title="考场手算策略：牛顿–欧拉 vs 欧拉–拉格朗日选哪条路？">
          <p>
            对比 L7P2 的 P21–P29（牛顿–欧拉推 2R 臂用了整整 9 页旋转矩阵与三维叉积！）与 P36–P41（拉格朗日法只用了 6 页纯标量求导！）：
            <strong>写实时机器人底层控制代码（如 6 轴/7 轴机械臂每秒算 1000 次逆动力学）必用牛顿–欧拉递推；但考试笔算 1–2 自由度系统，欧拉–拉格朗日法简直是降维打击！</strong>（注：L7P2 P28 的 <M>{String.raw`{}^1\mathbf{n}_1`}</M> 向量有轻微排版缺行，不影响 P29 最终的 <M>{String.raw`\tau_1, \tau_2`}</M> 结论。）
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 06 */}
      <BlogSection id="ch7-lagrangian" num="06" title="欧拉–拉格朗日法万能 5 步：不跳步推导 2R 动力学">
        <Prose>
          <p>
            <strong>欧拉–拉格朗日方程（Euler–Lagrange Equations，L7P2 P31–P35）</strong>的魔力在于：你完全不需要画任何受力图、完全不用管连杆之间互相拉扯的内力！只需要写出全系统的两个标量——<strong>总动能 <M>{String.raw`K`}</M></strong> 与 <strong>总势能 <M>{String.raw`P`}</M></strong>，构造拉格朗日量 <M>{String.raw`\mathcal{L}(\mathbf{q}, \dot{\mathbf{q}}) = K - P`}</M>，直接套求导机器：
          </p>
          <MathBlock label="EULER–LAGRANGE EQUATION (L7P2 · P31–P32)">{String.raw`\mathcal{L}(\mathbf{q}, \dot{\mathbf{q}}) = K(\mathbf{q}, \dot{\mathbf{q}}) - P(\mathbf{q}), \qquad \boxed{\frac{d}{dt}\left(\frac{\partial \mathcal{L}}{\partial \dot{q}_i}\right) - \frac{\partial \mathcal{L}}{\partial q_i} = \tau_i}`}</MathBlock>
          <p>
            其中每个刚体的动能 <M>{String.raw`k_i = \frac{1}{2}m_i \mathbf{v}_{C_i}^T\mathbf{v}_{C_i} + \frac{1}{2}\boldsymbol{\omega}_i^T I_i \boldsymbol{\omega}_i`}</M>（点质量模型时 <M>{String.raw`I_i = \mathbf{0}`}</M>）；以课件 Example 1 弹簧振子热身 5 秒钟（L7P2 P34–P35）：
            <M>{String.raw`K = \frac{1}{2}m\dot{x}^2,\; P = \frac{1}{2}kx^2 \implies \mathcal{L} = \frac{1}{2}m\dot{x}^2 - \frac{1}{2}kx^2 \implies \frac{d}{dt}(m\dot{x}) - (-kx) = m\ddot{x} + kx = F`}</M>，一气呵成！
          </p>
          <p>
            下面我们把 <strong>Lecture 7 Part 2 压轴大题 Example 2（P36–P41）——平面 2R 机械臂完整动力学推导</strong>一字不跳、一步不省地手算一遍，这是整个 AIR 5023 期中/期末最高频的核心大题之一！
          </p>
        </Prose>

        <ExerciseBox
          source="Lecture 7 Part 2 · Example 2 (P36–P41) 核心必考大题"
          title="欧拉–拉格朗日万能 5 步：不跳步推导平面 2R 机械臂完整动力学方程"
          defaultOpenSolution
          prompt={
            <div>
              Consider a planar 2R manipulator moving in a vertical plane (<M>{String.raw`\theta_1`}</M> measured CCW from horizontal <M>{String.raw`+X`}</M> axis, gravity <M>{String.raw`g`}</M> pointing in <M>{String.raw`-Y`}</M>). Assume all mass of each link is concentrated as a point mass <M>{String.raw`m_1, m_2`}</M> at its distal end (lengths <M>{String.raw`l_1, l_2`}</M>, so <M>{String.raw`{}^{C_1}I_1 = {}^{C_2}I_2 = \mathbf{0}`}</M>). Derive the exact equations of motion <M>{String.raw`\tau_1, \tau_2`}</M> via the Euler–Lagrange method.
            </div>
          }
          thinking={
            <p>
              严格按<strong>万能 5 步流水线</strong>走：
              ① 写两个质心坐标 <M>{String.raw`(x_1, y_1), (x_2, y_2)`}</M> →
              ② 对时间 <M>{String.raw`t`}</M> 求导并算出 <M>{String.raw`v_1^2, v_2^2`}</M>（这里会出现神奇化简 <M>{String.raw`s_1 s_{12} + c_1 c_{12} = c_2`}</M>！）→
              ③ 拼出 <M>{String.raw`K, P, \mathcal{L} = K - P`}</M> →
              ④ 分别对 <M>{String.raw`\theta_1, \theta_2`}</M> 算 <M>{String.raw`\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{\theta}_i} - \frac{\partial \mathcal{L}}{\partial \theta_i}`}</M>（<strong>最易忘掉的一步：对时间全微分 <M>{String.raw`\frac{d}{dt}`}</M> 时，<M>{String.raw`c_2(\theta_2)`}</M> 也是时间的函数，必须用乘法法则求出 <M>{String.raw`-s_2\dot{\theta}_2`}</M>！</strong>）→
              ⑤ 整理成标准矩阵形式！
            </p>
          }
          solution={
            <>
              <p><strong>步骤 1：写出两个点质量的位置坐标（以水平 <M>{String.raw`y=0`}</M> 为零势能面）：</strong></p>
              <MathBlock>{String.raw`\begin{cases} x_1 = l_1 c_1 \\ y_1 = l_1 s_1 \end{cases}, \qquad
\begin{cases} x_2 = l_1 c_1 + l_2 c_{12} \\ y_2 = l_1 s_1 + l_2 s_{12} \end{cases}`}</MathBlock>

              <p><strong>步骤 2：求速度平方 <M>{String.raw`v_1^2`}</M> 与 <M>{String.raw`v_2^2`}</M>（不跳步展开三角化简！）：</strong></p>
              <MathBlock>{String.raw`\dot{x}_1 = -l_1 s_1 \dot{\theta}_1,\quad \dot{y}_1 = l_1 c_1 \dot{\theta}_1 \implies v_1^2 = \dot{x}_1^2 + \dot{y}_1^2 = l_1^2\dot{\theta}_1^2`}</MathBlock>
              <MathBlock>{String.raw`\begin{aligned}
\dot{x}_2 &= -l_1 s_1 \dot{\theta}_1 - l_2 s_{12}(\dot{\theta}_1 + \dot{\theta}_2), \qquad \dot{y}_2 = l_1 c_1 \dot{\theta}_1 + l_2 c_{12}(\dot{\theta}_1 + \dot{\theta}_2) \\[4pt]
v_2^2 = \dot{x}_2^2 + \dot{y}_2^2 &= l_1^2\dot{\theta}_1^2(s_1^2+c_1^2) + l_2^2(\dot{\theta}_1+\dot{\theta}_2)^2(s_{12}^2+c_{12}^2) + 2l_1 l_2 \dot{\theta}_1(\dot{\theta}_1+\dot{\theta}_2)\underbrace{(s_1 s_{12} + c_1 c_{12})}_{\cos((\theta_1+\theta_2)-\theta_1) = c_2} \\[4pt]
&= (l_1^2 + 2l_1 l_2 c_2 + l_2^2)\dot{\theta}_1^2 + (2l_1 l_2 c_2 + 2l_2^2)\dot{\theta}_1\dot{\theta}_2 + l_2^2\dot{\theta}_2^2
\end{aligned}`}</MathBlock>

              <p><strong>步骤 3：构造总动能 <M>{String.raw`K`}</M>、总势能 <M>{String.raw`P`}</M> 与拉格朗日量 <M>{String.raw`\mathcal{L} = K - P`}</M>：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
K &= \frac{1}{2}m_1 l_1^2\dot{\theta}_1^2 + \frac{1}{2}m_2\Bigl[(l_1^2 + 2l_1 l_2 c_2 + l_2^2)\dot{\theta}_1^2 + 2(l_1 l_2 c_2 + l_2^2)\dot{\theta}_1\dot{\theta}_2 + l_2^2\dot{\theta}_2^2\Bigr] \\[4pt]
P &= m_1 g l_1 s_1 + m_2 g(l_1 s_1 + l_2 s_{12}) = (m_1 + m_2)g l_1 s_1 + m_2 g l_2 s_{12}
\end{aligned}`}</MathBlock>

              <p><strong>步骤 4A：对关节 1 求偏导与全微分（得 <M>{String.raw`\tau_1`}</M>）：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
\frac{\partial \mathcal{L}}{\partial \dot{\theta}_1} &= \bigl[(m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2\bigr]\dot{\theta}_1 + (m_2 l_2^2 + m_2 l_1 l_2 c_2)\dot{\theta}_2 \\[4pt]
\frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot{\theta}_1}\right) &= \bigl[(m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2\bigr]\ddot{\theta}_1 - 2m_2 l_1 l_2 s_2 \dot{\theta}_1\dot{\theta}_2 \\[2pt]
&\quad + (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_2 - m_2 l_1 l_2 s_2 \dot{\theta}_2^2 \\[4pt]
\frac{\partial \mathcal{L}}{\partial \theta_1} &= \underbrace{\frac{\partial K}{\partial \theta_1}}_{= 0} - \frac{\partial P}{\partial \theta_1} = -(m_1+m_2)g l_1 c_1 - m_2 g l_2 c_{12}
\end{aligned}`}</MathBlock>
              <p>两式相减即得（完全一致于 L7P2 P29 &amp; P41！）：</p>
              <MathBlock>{String.raw`\tau_1 = \bigl[(m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2\bigr]\ddot{\theta}_1 + (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_2 - 2m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2 - m_2 l_1 l_2 s_2\dot{\theta}_2^2 + (m_1+m_2)g l_1 c_1 + m_2 g l_2 c_{12}`}</MathBlock>

              <p className="mt-2"><strong>步骤 4B：对关节 2 求偏导与全微分（得 <M>{String.raw`\tau_2`}</M>）：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
\frac{\partial \mathcal{L}}{\partial \dot{\theta}_2} &= (m_2 l_2^2 + m_2 l_1 l_2 c_2)\dot{\theta}_1 + m_2 l_2^2\dot{\theta}_2 \\[4pt]
\frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot{\theta}_2}\right) &= (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_1 - m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2 + m_2 l_2^2\ddot{\theta}_2 \\[4pt]
\frac{\partial \mathcal{L}}{\partial \theta_2} &= \frac{\partial K}{\partial \theta_2} - \frac{\partial P}{\partial \theta_2} = \bigl(-m_2 l_1 l_2 s_2\dot{\theta}_1^2 - m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2\bigr) - m_2 g l_2 c_{12}
\end{aligned}`}</MathBlock>
              <p>两式相减，注意 <M>{String.raw`-m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2`}</M> <strong>精准抵消</strong>，瞬间得到极其清爽的 <M>{String.raw`\tau_2`}</M>：</p>
              <MathBlock>{String.raw`\tau_2 = (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_1 + m_2 l_2^2\ddot{\theta}_2 + m_2 l_1 l_2 s_2\dot{\theta}_1^2 + m_2 g l_2 c_{12}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>三个必做考场自检（3 秒抓出 99% 符号错误）：</strong>
              ① 看加速度系数：<M>{String.raw`\tau_1`}</M> 里 <M>{String.raw`\ddot{\theta}_2`}</M> 的系数和 <M>{String.raw`\tau_2`}</M> 里 <M>{String.raw`\ddot{\theta}_1`}</M> 的系数必须<strong>完全相等</strong>（均为 <M>{String.raw`m_2 l_2^2 + m_2 l_1 l_2 c_2`}</M>，因为惯性矩阵必对称！）；
              ② 看 <M>{String.raw`\tau_2`}</M> 里的速度项：只能有 <M>{String.raw`+m_2 l_1 l_2 s_2\dot{\theta}_1^2`}</M>（没有 <M>{String.raw`\dot{\theta}_1\dot{\theta}_2`}</M> 项！）；
              ③ 令 <M>{String.raw`\dot{\theta}=\ddot{\theta}=0`}</M>：重力项必须与第 2 节静力学「重量 × 水平力臂」一模一样！
            </p>
          }
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection id="ch7-canonical" num="07" title="标准动力学方程 Mq̈ + Cq̇ + G = τ 与 Ṁ − 2C 反对称性">
        <Prose>
          <p>
            把上面两行长长的 <M>{String.raw`\tau_1, \tau_2`}</M> 按「加速度 <M>{String.raw`\ddot{\mathbf{q}}`}</M>」、「速度乘积 <M>{String.raw`\dot{\mathbf{q}}`}</M>」、「重力」三大物理家族重新装箱，我们就拿到了贯通整个机器人动力学与控制理论的<strong>标准操作臂动力学方程（Canonical Manipulator Equation）</strong>：
          </p>
          <MathBlock label="CANONICAL ROBOT DYNAMICS EQUATION">{String.raw`M(\mathbf{q})\ddot{\mathbf{q}} + C(\mathbf{q}, \dot{\mathbf{q}})\dot{\mathbf{q}} + \mathbf{G}(\mathbf{q}) = \boldsymbol{\tau}`}</MathBlock>
          <p>
            对于刚推导出的平面 2R 机械臂，三大矩阵块分别为：
          </p>
          <MathBlock label="2R MANIPULATOR M(q), C(q, q̇), G(q)">{String.raw`\begin{aligned}
M(\mathbf{q}) &= \begin{bmatrix} (m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2 & m_2 l_2^2 + m_2 l_1 l_2 c_2 \\[4pt] m_2 l_2^2 + m_2 l_1 l_2 c_2 & m_2 l_2^2 \end{bmatrix} \\[8pt]
C(\mathbf{q}, \dot{\mathbf{q}}) &= \begin{bmatrix} -m_2 l_1 l_2 s_2 \dot{\theta}_2 & -m_2 l_1 l_2 s_2 (\dot{\theta}_1 + \dot{\theta}_2) \\[4pt] m_2 l_1 l_2 s_2 \dot{\theta}_1 & 0 \end{bmatrix}, \qquad
\mathbf{G}(\mathbf{q}) = \begin{bmatrix} (m_1+m_2)g l_1 c_1 + m_2 g l_2 c_{12} \\[4pt] m_2 g l_2 c_{12} \end{bmatrix}
\end{aligned}`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>
              <strong>① 惯性矩阵 <M>{String.raw`M(\mathbf{q})`}</M>：</strong>永远<strong>对称正定（SPD）</strong>（因为总动能 <M>{String.raw`K = \frac{1}{2}\dot{\mathbf{q}}^T M(\mathbf{q})\dot{\mathbf{q}} > 0`}</M> 恒正！），且直接依赖构型 <M>{String.raw`\theta_2`}</M>——花样滑冰运动员张开手臂（<M>{String.raw`\theta_2=0^\circ,\; c_2=+1`}</M>）时转动惯量最大，缩回手臂（<M>{String.raw`\theta_2=180^\circ,\; c_2=-1`}</M>）时惯量骤降！
            </li>
            <li>
              <strong>② 科氏力与离心力矩阵 <M>{String.raw`C(\mathbf{q}, \dot{\mathbf{q}})\dot{\mathbf{q}}`}</M>：</strong>平方项（如 <M>{String.raw`\dot{\theta}_1^2, \dot{\theta}_2^2`}</M>）是<strong>离心力矩</strong>（大臂甩动把小臂甩直），交叉项（<M>{String.raw`\dot{\theta}_1\dot{\theta}_2`}</M>）是<strong>科氏力矩</strong>。
            </li>
            <li>
              <strong>③ 重力矩向量 <M>{String.raw`\mathbf{G}(\mathbf{q})`}</M>：</strong>等于势能梯度 <M>{String.raw`\frac{\partial P}{\partial \mathbf{q}}`}</M>，只跟当前姿势有关，与速度和加速度无关。
            </li>
          </ul>
        </Prose>

        <BlogCallout kind="template" title="给第 8 章 Lyapunov 控制埋下的黄金伏笔：Ṁ − 2C 严格反对称性！">
          <p>
            注意到把 <M>{String.raw`-2m_2 l_1 l_2 s_2 \dot{\theta}_1\dot{\theta}_2`}</M> 拆成 <M>{String.raw`C_{11}\dot{\theta}_1 + C_{12}\dot{\theta}_2`}</M> 时我们特意选择了上面的克氏符号（Christoffel）对称拆法！现在对 <M>{String.raw`M(\mathbf{q})`}</M> 求时间导数 <M>{String.raw`\dot{M}`}</M>，再减去 <M>{String.raw`2C`}</M>：
          </p>
          <MathBlock>{String.raw`\dot{M} - 2C = \begin{bmatrix} -2m_2 l_1 l_2 s_2\dot{\theta}_2 & -m_2 l_1 l_2 s_2\dot{\theta}_2 \\ -m_2 l_1 l_2 s_2\dot{\theta}_2 & 0 \end{bmatrix} - \begin{bmatrix} -2m_2 l_1 l_2 s_2\dot{\theta}_2 & -2m_2 l_1 l_2 s_2(\dot{\theta}_1+\dot{\theta}_2) \\ 2m_2 l_1 l_2 s_2\dot{\theta}_1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & m_2 l_1 l_2 s_2(2\dot{\theta}_1+\dot{\theta}_2) \\ -m_2 l_1 l_2 s_2(2\dot{\theta}_1+\dot{\theta}_2) & 0 \end{bmatrix}`}</MathBlock>
          <p>
            <strong>奇迹发生：</strong><M>{String.raw`(\dot{M} - 2C)^T = -(\dot{M} - 2C)`}</M> 严格反对称！因此对任意速度向量 <M>{String.raw`\dot{\mathbf{q}}`}</M> 恒有 <M>{String.raw`\dot{\mathbf{q}}^T(\dot{M} - 2C)\dot{\mathbf{q}} \equiv 0`}</M>（物理上意味着科氏力与离心力绝不凭空创造或消灭机械能——系统具有<strong>无源性 Passivity</strong>）！下一章证明「PD + 重力补偿控制器全局渐近稳定」时，这一条性质将一秒消掉最难缠的非线性交叉项！
          </p>
        </BlogCallout>

        {/* Interactive Demo 2 */}
        <TwoLinkDynamicsDemo />

        <ExerciseBox
          source="Chapter 7 综合数值验算"
          title="用标准动力学矩阵方程手算瞬时电机所需总力矩（零小数整数核验！）"
          prompt={
            <div>
              For the 2R arm with <M>{String.raw`m_1=2\text{ kg},\; m_2=1\text{ kg},\; l_1=l_2=1\text{ m},\; g=10\text{ m/s}^2`}</M>, at the instant{' '}
              <M>{String.raw`\theta_1 = 0^\circ,\; \theta_2 = 90^\circ,\; \dot{\theta}_1 = 1,\; \dot{\theta}_2 = 1\text{ rad/s},\; \ddot{\theta}_1 = 2,\; \ddot{\theta}_2 = 0\text{ rad/s}^2`}</M>,
              compute <M>{String.raw`M(\mathbf{q})\ddot{\mathbf{q}}`}</M>, <M>{String.raw`C(\mathbf{q},\dot{\mathbf{q}})\dot{\mathbf{q}}`}</M>, <M>{String.raw`\mathbf{G}(\mathbf{q})`}</M>, and the total required joint torques <M>{String.raw`\boldsymbol{\tau}`}</M>.
            </div>
          }
          thinking={
            <p>
              先列出所有三角函数值：<M>{String.raw`c_1 = 1,\; s_1 = 0,\; c_2 = 0,\; s_2 = 1,\; c_{12} = \cos 90^\circ = 0`}</M>！然后分别算惯性、科氏/离心、重力三块再相加（和上面交互实验的「整数验算态」预设完全一致，点一下就能对照条形图！）。
            </p>
          }
          solution={
            <>
              <MathBlock>{String.raw`\begin{aligned}
M(\mathbf{q}) &= \begin{bmatrix} (2+1)(1) + 1(1) + 0 & 1(1) + 0 \\ 1(1) + 0 & 1(1) \end{bmatrix} = \begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix} \implies M\ddot{\mathbf{q}} = \begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 \\ 0 \end{bmatrix} = \begin{bmatrix} 8 \\ 2 \end{bmatrix}\text{ N}\cdot\text{m} \\[6pt]
C(\mathbf{q}, \dot{\mathbf{q}}) &= \begin{bmatrix} -1(1)(1) & -1(1)(1+1) \\ 1(1)(1) & 0 \end{bmatrix} = \begin{bmatrix} -1 & -2 \\ 1 & 0 \end{bmatrix} \implies C\dot{\mathbf{q}} = \begin{bmatrix} -1 & -2 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} -3 \\ 1 \end{bmatrix}\text{ N}\cdot\text{m} \\[6pt]
\mathbf{G}(\mathbf{q}) &= \begin{bmatrix} (2+1)(10)(1)(1) + 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 30 \\ 0 \end{bmatrix}\text{ N}\cdot\text{m}
\end{aligned}`}</MathBlock>
              <p>三项相加得电机瞬时必须输出的总力矩：</p>
              <MathBlock>{String.raw`\boldsymbol{\tau} = M\ddot{\mathbf{q}} + C\dot{\mathbf{q}} + \mathbf{G} = \begin{bmatrix} 8 \\ 2 \end{bmatrix} + \begin{bmatrix} -3 \\ 1 \end{bmatrix} + \begin{bmatrix} 30 \\ 0 \end{bmatrix} = \begin{bmatrix} 35 \\ 3 \end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>物理画面感核验：</strong>小臂此刻正好竖直朝上（<M>{String.raw`\theta_1+\theta_2=90^\circ`}</M>），重力直接压在肘关节轴心上力臂为 0，所以 <M>{String.raw`G_2 = 0`}</M> ✓；但底座连杆水平伸出，必须托住 <M>{String.raw`(m_1+m_2)g = 30\text{ N}`}</M> 的全部总重（力臂 <M>{String.raw`1\text{ m}`}</M>），所以 <M>{String.raw`G_1 = 30\text{ N}\cdot\text{m}`}</M> ✓！
            </p>
          }
        />
      </BlogSection>
    </BlogArticleShell>
  );
}
