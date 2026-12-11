import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  CompareDuo,
  ConceptCard,
  ConceptCheck,
  ExerciseBox,
  PrereqBox,
  Prose,
  ReferenceVideos,
  StepList,
  StepWalkthrough,
  TheoremCard,
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  TwoLinkDynamicsDemo,
  VirtualWorkStaticsDemo,
} from '@/src/components/demos/Chapter7Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch7-intro', num: '01–02', title: '正逆动力学与虚功静力学', role: 'τ = JᵀF 桥梁' },
  { id: 'ch7-rigid-kinematics', num: '03–04', title: '刚体导数与惯性张量', role: '旋转与质量分布' },
  { id: 'ch7-newton-euler', num: '05', title: '牛顿–欧拉递推法', role: '实时 O(n) 算法' },
  { id: 'ch7-lagrangian', num: '06–07', title: '拉格朗日与标准方程', role: 'Mq̈ + Cq̇ + G = τ' },
];

const TOC: TocHeading[] = [
  { id: 'ch7-intro', num: '01', title: '正动力学与逆动力学：引入质量与力矩' },
  { id: 'ch7-virtual-work', num: '02', title: '虚功原理与静力学公式 τ = JᵀF' },
  { id: 'ch7-rigid-kinematics', num: '03', title: '旋转矩阵求导、反对称矩阵与动系加速度（含 P21 勘误）' },
  { id: 'ch7-inertia', num: '04', title: '质量分布、3×3 惯性张量与平行轴定理' },
  { id: 'ch7-newton-euler', num: '05', title: '牛顿–欧拉递推法：外推运动与内推力矩' },
  { id: 'ch7-lagrangian', num: '06', title: '欧拉–拉格朗日法万能 5 步：不跳步推导 2R 动力学' },
  { id: 'ch7-canonical', num: '07', title: '标准动力学方程 Mq̈ + Cq̇ + G = τ 与 Ṁ − 2C 反对称性' },
];

export function Chapter7Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 07 · LECTURE 7"
      metaLine="Lecture 7 Part 1 & 2 · 虚功静力学 τ = JᵀF + 反对称矩阵勘误 + 惯性张量 + 牛顿–欧拉 & 欧拉–拉格朗日完整推导"
      title="机器人动力学建模：从虚功静力学到 M(q)q̈ + C(q,q̇)q̇ + G(q) = τ"
      subtitle="零基础完全自洽版：从功与力矩、矩阵求导乘法法则、反对称矩阵结构以及动能势能与偏导规则补起，配齐几何示意图与原课件勘误，完整打通虚功静力学、惯性张量、牛顿–欧拉递推与 2R 机械臂欧拉–拉格朗日标准矩阵形式。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 7 part 1-Dynamics', label: 'Lecture 7 Part 1 (Dynamics & Rigid Body Kinematics)' },
        { id: 'Lecture 7 part 2-Dynamics Newton-Eular and Lagrangian', label: 'Lecture 7 Part 2 (Inertia, Newton-Euler & Lagrangian)' },
      ]}
      prevChapter={{ route: 'blog-ch6', label: '第 6 章 · 逆运动学与雅可比' }}
      nextChapter={{ route: 'blog-ch8', label: '第 8 章 · 机器人控制与稳定性' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch7-intro"
        num="01"
        title="正动力学与逆动力学：引入质量与力矩"
        bridge="前两章的运动学仅研究位置与速度的几何关系，尚未考虑连杆的质量、重力与惯性。本章建立关节驱动力矩 τ 与关节加速度 q̈ 之间的精确微分方程。"
      >
        <Prose>
          <p>
            <strong>运动学（Kinematics）</strong>只研究运动的几何约束，不涉及产生运动的原因；
            <strong>动力学（Dynamics）</strong>则建立<strong>关节驱动力矩 <M>{String.raw`\boldsymbol{\tau}`}</M> / 外部接触力 <M>{String.raw`\mathbf{F}`}</M></strong> 与{' '}
            <strong>机械臂运动加速度 <M>{String.raw`\ddot{\mathbf{q}}`}</M></strong> 之间的定量物理方程（L7P1 P3, P7）。与运动学类似，动力学也分为正、逆两类问题：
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
                  <strong>物理仿真</strong>（MuJoCo / Gazebo / Isaac Gym，预测机器人响应）
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">逆动力学 (Inverse)</td>
                <td className="px-4 py-2.5">
                  已知期望轨迹 <M>{String.raw`(\mathbf{q}_d, \dot{\mathbf{q}}_d, \ddot{\mathbf{q}}_d)`}</M> → 求电机所需力矩 <M>{String.raw`\boldsymbol{\tau}(t)`}</M>
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  <strong>实时前馈控制</strong>（计算力矩控制、重力补偿，直通第 8 章）
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <CompareDuo
          leftLabel="路径 ① · 牛顿–欧拉法（Newton–Euler）"
          rightLabel="路径 ② · 欧拉–拉格朗日法（Euler–Lagrange）"
          left={
            <p>
              从单刚体受力平衡（平动 <M>{String.raw`\mathbf{F} = m\dot{\mathbf{v}}_C`}</M> + 转动 <M>{String.raw`\mathbf{N} = {}^C I\dot{\boldsymbol{\omega}} + \boldsymbol{\omega}\times{}^C I\boldsymbol{\omega}`}</M>）出发，沿串联连杆递推求解，复杂度 <M>{String.raw`O(n)`}</M>，<strong>适合编写实时高频控制代码</strong>（L7P1 P9, L7P2 P2–P3）。
            </p>
          }
          right={
            <p>
              从系统总标量能量 <M>{String.raw`\mathcal{L} = K - P`}</M> 出发，自动消去所有连杆之间的未知内约束力，公式结构规整，<strong>适合笔算推导与理论控制分析</strong>。两条路径最终导出的动力学方程完全等价。
            </p>
          }
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch7-virtual-work"
        num="02"
        title="虚功原理与静力学公式 τ = JᵀF"
        bridge="在研究高速加速之前，先考虑最简单的静态平衡情形：机械臂静止托举重物或抵住墙面时，末端外力与各关节电机力矩之间如何换算？答案正是第 6 章雅可比矩阵的转置。"
      >
        <PrereqBox title="前置补课：机械功、旋转力矩 τ = r × F 与虚位移 δx = Jδq">
          <p>
            <strong>1. 机械功（Work）：</strong>力 <M>{String.raw`\mathbf{F}`}</M> 推动物体产生微小位移 <M>{String.raw`\Delta\mathbf{x}`}</M> 所做的功等于两者的点积：
          </p>
          <MathBlock>{String.raw`W = \mathbf{F}\cdot\Delta\mathbf{x} = \mathbf{F}^T\Delta\mathbf{x}`}</MathBlock>
          <p>
            类似地，在旋转关节上，力矩 <M>{String.raw`\tau_i`}</M> 驱动关节转动微小角度 <M>{String.raw`\delta q_i`}</M> 所做的功为 <M>{String.raw`\tau_i\,\delta q_i`}</M>；把所有关节合并写成向量内积，即 <M>{String.raw`\delta W_{\text{Joint}} = \boldsymbol{\tau}^T\delta\mathbf{q}`}</M>。
          </p>
          <p>
            <strong>2. 旋转力矩 <M>{String.raw`\boldsymbol{\tau} = \mathbf{r}\times\mathbf{F}`}</M>：</strong>
            从转轴指向施力点的向量为力臂 <M>{String.raw`\mathbf{r}`}</M>。将外力 <M>{String.raw`\mathbf{F}`}</M> 分解为沿杆方向的分量 <M>{String.raw`F_\parallel = F\cos\theta`}</M> 与垂直于杆的分量 <M>{String.raw`F_\perp = F\sin\theta`}</M>：沿杆推拉只会拉扯轴承，<strong>只有垂直于力臂的分量 <M>{String.raw`F_\perp`}</M> 才产生旋转效应</strong>！因此力矩大小为 <M>{String.raw`\|\boldsymbol{\tau}\| = \|\mathbf{r}\|\,F_\perp = \|\mathbf{r}\|\,\|\mathbf{F}\|\sin\theta`}</M>，方向由右手定则垂直指向转轴。
          </p>
          <p>
            <strong>3. 虚位移关系 <M>{String.raw`\delta\mathbf{x} = \mathbf{J}\delta\mathbf{q}`}</M>：</strong>
            设想静止平衡的机械臂在某一瞬时发生了极微小的假想关节变动 <M>{String.raw`\delta\mathbf{q}`}</M>（称为<strong>虚位移</strong>）。由第 6 章雅可比线性关系，末端必定同步产生位移 <M>{String.raw`\delta\mathbf{x} = \mathbf{J}\delta\mathbf{q}`}</M>。根据能量守恒（虚功原理），电机在关节端做的虚功必等于末端对外做的虚功，两行代数立即推出静力学公式：
          </p>
          <MathBlock>{String.raw`\boldsymbol{\tau}^T\delta\mathbf{q} = \mathbf{F}^T\delta\mathbf{x} = \mathbf{F}^T\mathbf{J}\delta\mathbf{q} \quad (\forall\,\delta\mathbf{q}) \implies \boldsymbol{\tau}^T = \mathbf{F}^T\mathbf{J} \implies \boldsymbol{\tau} = \mathbf{J}^T\mathbf{F}`}</MathBlock>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch7_torque.png"
          alt="力矩向量 τ = r × F 的几何分解图"
          title="图 7-1 · 力矩向量 τ = r × F 的几何分解：仅垂直力臂的分量 F⊥ 产生旋转力矩"
          maxWidth={380}
          caption={
            <>
              紫色外力 <M>{String.raw`\mathbf{F}`}</M> 作用在绿色力臂 <M>{String.raw`\mathbf{r}`}</M> 末端，可正交分解为沿杆方向的 <M>{String.raw`\mathbf{F}_\parallel`}</M>（不产生转动）与垂直力臂的 <M>{String.raw`\mathbf{F}_\perp`}</M>（唯一产生旋转力矩的分量）。红色圈点 <M>{String.raw`\boldsymbol{\tau}`}</M> 表示按右手定则垂直纸面向外指出的力矩向量，大小为 <M>{String.raw`\|\mathbf{r}\|\,\|\mathbf{F}\|\sin\theta`}</M>（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <TheoremCard
          title="虚功原理与机器人静力学映射（L7P1 · P4–P6）"
          formula={String.raw`\delta W_{\text{Joint}} = \delta W_{\text{Cartesian}} \implies \boldsymbol{\tau}^T\delta\mathbf{q} = \mathbf{F}^T\delta\boldsymbol{\chi} = \mathbf{F}^T\mathbf{J}\delta\mathbf{q} \implies \boxed{\boldsymbol{\tau} = \mathbf{J}^T\mathbf{F}}`}
          parts={[
            {
              token: 'τ ∈ ℝⁿ',
              meaning: '各关节电机需输出的静态驱动力矩（旋转关节为 N·m，移动关节为 N）',
            },
            {
              token: 'Jᵀ ∈ ℝⁿˣᵐ',
              meaning: '当前构型雅可比矩阵的转置——直接相乘，永远无需对 J 求逆',
            },
            {
              token: 'F ∈ ℝᵐ',
              meaning: '机械臂末端向外施加给环境（负载）的静力 / 广义力旋量',
            },
          ]}
        />

        <BlogCallout kind="intuition" title="为什么 τ = JᵀF 如此优雅？两个必考直觉">
          <p>
            <strong>1. 永远不需要求逆，奇异点也不崩溃：</strong>速度逆映射是 <M>{String.raw`\dot{\mathbf{q}} = J^{-1}\mathbf{v}`}</M>（奇异点除零发散），而力矩映射只需<strong>转置 <M>{String.raw`J^T`}</M></strong>。甚至在完全伸直的奇异构型 <M>{String.raw`\theta_2=0^\circ`}</M> 时，若末端沿杆件轴向承重，金属连杆结构直接承担全部轴向力，公式算出电机仅需 <M>{String.raw`\boldsymbol{\tau}=\mathbf{0}`}</M>。
          </p>
          <p>
            <strong>2. 正负号约定一次记牢：</strong>公式中的 <M>{String.raw`\mathbf{F}`}</M> 是<strong>机械臂末端向外施加给环境（负载）的力/力矩</strong>（即平衡环境作用在末端上的外力 <M>{String.raw`\mathbf{F}_{\text{env}} = -\mathbf{F}`}</M>）。例如手提 <M>{String.raw`50\text{ N}`}</M> 重物：重物向下拉机械臂 <M>{String.raw`[0, -50]^T`}</M>，机械臂必须向上托举重物，即对外施加 <M>{String.raw`\mathbf{F} = [0, +50]^T\text{ N}`}</M>，代入 <M>{String.raw`\boldsymbol{\tau} = J^T\mathbf{F}`}</M> 即得电机需要输出的向上（逆时针）托举力矩。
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
              先写出平面 2R 雅可比矩阵 <M>{String.raw`J`}</M>（<M>{String.raw`\theta_1 = 30^\circ,\; \theta_1+\theta_2 = 60^\circ`}</M> 均为特殊角），立即执行<strong>转置</strong>得到 <M>{String.raw`J^T`}</M>，再右乘末端施力向量 <M>{String.raw`\mathbf{F}`}</M>——切勿遗漏转置步骤。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '代入 θ₁ = 30°、θ₁₂ = 60° 计算 J 并取转置 Jᵀ',
                  body: (
                    <MathBlock>{String.raw`J = \begin{bmatrix} -s_1 - s_{12} & -s_{12} \\ c_1 + c_{12} & c_{12} \end{bmatrix}
= \begin{bmatrix} -\frac{1}{2} - \frac{\sqrt{3}}{2} & -\frac{\sqrt{3}}{2} \\[4pt] \frac{\sqrt{3}}{2} + \frac{1}{2} & \frac{1}{2} \end{bmatrix}
\implies
J^T = \begin{bmatrix} -\frac{1+\sqrt{3}}{2} & \frac{1+\sqrt{3}}{2} \\[4pt] -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '(1) 计算纯竖直托举 F = [0, 50]ᵀ N 所需关节力矩',
                  body: (
                    <MathBlock>{String.raw`\boldsymbol{\tau} = J^T\mathbf{F} = \begin{bmatrix} -\frac{1+\sqrt{3}}{2} & \frac{1+\sqrt{3}}{2} \\[4pt] -\frac{\sqrt{3}}{2} & \frac{1}{2} \end{bmatrix}\begin{bmatrix}0\\ 50\end{bmatrix}
= \begin{bmatrix} 25(1+\sqrt{3}) \\[4pt] 25 \end{bmatrix} \approx \begin{bmatrix} 68.30 \\ 25.00 \end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>
                  ),
                },
                {
                  title: '(2) 计算斜向施力 F = [−20, 50]ᵀ N 所需关节力矩',
                  body: (
                    <MathBlock>{String.raw`\boldsymbol{\tau} = J^T\begin{bmatrix}-20\\ 50\end{bmatrix} = \begin{bmatrix} 10(1+\sqrt{3}) + 25(1+\sqrt{3}) \\[4pt] 10\sqrt{3} + 25 \end{bmatrix}
= \begin{bmatrix} 35(1+\sqrt{3}) \\[4pt] 25 + 10\sqrt{3} \end{bmatrix} \approx \begin{bmatrix} 95.62 \\ 42.32 \end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>力 × 水平力臂直接验算第 (1) 问：</strong>
              末端相对肘关节的水平距离为 <M>{String.raw`l_2\cos 60^\circ = 0.5\text{ m}`}</M>，托举 <M>{String.raw`50\text{ N}`}</M> 需力矩 <M>{String.raw`50 \times 0.5 = 25\text{ N}\cdot\text{m}`}</M> ✓；
              末端相对底座的总水平力臂为 <M>{String.raw`l_1\cos 30^\circ + l_2\cos 60^\circ = \frac{\sqrt{3}+1}{2}\text{ m}`}</M>，乘以 <M>{String.raw`50\text{ N}`}</M> 恰好为 <M>{String.raw`25(\sqrt{3}+1)\text{ N}\cdot\text{m}`}</M> ✓。
            </p>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch7-rigid-kinematics"
        num="03"
        title="旋转矩阵求导、反对称矩阵与动系加速度（含 P21 勘误）"
        bridge="一旦机械臂开始运动，就需要计算旋转连杆上各点的线速度、角速度与加速度。先补齐矩阵求导乘法法则与反对称矩阵的结构，就能彻底看懂 Ṙ = S(Ω)R 的来龙去脉。"
      >
        <PrereqBox title="前置补课：矩阵求导乘法法则、反对称矩阵与叉积矩阵 [ω]×">
          <p>
            <strong>1. 矩阵乘积的求导法则：</strong>与标量函数的乘法法则 <M>{String.raw`(fg)' = f'g + fg'`}</M> 完全相同，但务必保持矩阵原有的左右顺序不能颠倒：
          </p>
          <MathBlock>{String.raw`\frac{d}{dt}\bigl(\mathbf{A}(t)\mathbf{B}(t)\bigr) = \dot{\mathbf{A}}\mathbf{B} + \mathbf{A}\dot{\mathbf{B}}`}</MathBlock>
          <p>
            把它应用到正交旋转矩阵的恒等式 <M>{String.raw`\mathbf{R}(t)\mathbf{R}^T(t) = \mathbf{I}`}</M> 两边求导（常矩阵 <M>{String.raw`\mathbf{I}`}</M> 的导数为零矩阵 <M>{String.raw`\mathbf{0}`}</M>）：
          </p>
          <MathBlock>{String.raw`\dot{\mathbf{R}}\mathbf{R}^T + \mathbf{R}\dot{\mathbf{R}}^T = \mathbf{0} \implies \dot{\mathbf{R}}\mathbf{R}^T = -\mathbf{R}\dot{\mathbf{R}}^T = -(\dot{\mathbf{R}}\mathbf{R}^T)^T`}</MathBlock>
          <p>
            <strong>2. 反对称矩阵（Skew-Symmetric Matrix，<M>{String.raw`\mathbf{S}^T = -\mathbf{S}`}</M>）为何对角线全为 0 且仅有 3 个独立数？</strong>
            记 <M>{String.raw`S_{ij}`}</M> 为第 <M>i</M> 行第 <M>j</M> 列元素，条件 <M>{String.raw`\mathbf{S}^T = -\mathbf{S}`}</M> 即 <M>{String.raw`S_{ji} = -S_{ij}`}</M>：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>主对角线（<M>i = j</M>）：</strong>要求 <M>{String.raw`S_{ii} = -S_{ii} \implies 2S_{ii} = 0 \implies S_{11} = S_{22} = S_{33} = 0`}</M>。
            </li>
            <li>
              <strong>非对角线：</strong>左下角 3 个元素完全由右上角 3 个元素取相反数确定，因此整个 <M>{String.raw`3\times 3`}</M> 反对称矩阵只包含 <strong>3 个独立参数 <M>{String.raw`(\omega_x, \omega_y, \omega_z)`}</M></strong>。
            </li>
          </ul>
          <p>
            <strong>3. 矩阵乘法等价于三维叉积 <M>{String.raw`[\boldsymbol{\omega}]_\times \mathbf{v} = \boldsymbol{\omega}\times\mathbf{v}`}</M>：</strong>
            将 <M>{String.raw`(\omega_x, \omega_y, \omega_z)`}</M> 按标准位置排入反对称矩阵 <M>{String.raw`[\boldsymbol{\omega}]_\times`}</M>，按「行 × 列」逐行乘以任意向量 <M>{String.raw`\mathbf{v} = [v_x, v_y, v_z]^T`}</M>：
          </p>
          <MathBlock>{String.raw`[\boldsymbol{\omega}]_\times \mathbf{v} = \begin{bmatrix} 0 & -\omega_z & \omega_y \\ \omega_z & 0 & -\omega_x \\ -\omega_y & \omega_x & 0 \end{bmatrix}\begin{bmatrix}v_x\\ v_y\\ v_z\end{bmatrix} = \begin{bmatrix} \omega_y v_z - \omega_z v_y \\ \omega_z v_x - \omega_x v_z \\ \omega_x v_y - \omega_y v_x \end{bmatrix} = \boldsymbol{\omega} \times \mathbf{v}`}</MathBlock>
        </PrereqBox>

        <Prose>
          <p>
            设向量 <M>{String.raw`{}^B\mathbf{Q}`}</M> 位于以角速度 <M>{String.raw`{}^A\boldsymbol{\Omega}_B`}</M> 旋转、原点以线速度 <M>{String.raw`{}^A\mathbf{V}_{B\text{ORG}}`}</M> 平移的动系 <M>{String.raw`\{B\}`}</M> 中。从静止系 <M>{String.raw`\{A\}`}</M> 观察其总速度（L7P1 P16–P17）：
          </p>
          <MathBlock label="DERIVATIVE OF A VECTOR IN A MOVING FRAME (L7P1 · P17)">{String.raw`{}^A\mathbf{V}_Q = \underbrace{{}^A\mathbf{V}_{B\text{ORG}}}_{\text{动系原点平移}} + \underbrace{{}^A R_B\,{}^B\mathbf{V}_Q}_{\text{点在动系内的相对速度}} + \underbrace{{}^A\boldsymbol{\Omega}_B \times ({}^A R_B\,{}^B\mathbf{Q})}_{\text{动系旋转带来的牵连速度}}`}</MathBlock>
          <p>
            结合前置补课推出的反对称性质（L7P1 P18–P21），定义角速度算子 <M>{String.raw`S(\boldsymbol{\Omega}) \triangleq \dot{R}R^T`}</M>，两端右乘 <M>R</M> 得旋转矩阵求导基本公式：
          </p>
          <MathBlock label="ROTATION MATRIX DERIVATIVE & SKEW-SYMMETRIC OPERATOR">{String.raw`\dot{R} = S(\boldsymbol{\Omega})\,R, \qquad S(\boldsymbol{\Omega}) = \begin{bmatrix} 0 & -\Omega_z & \Omega_y \\ \Omega_z & 0 & -\Omega_x \\ -\Omega_y & \Omega_x & 0 \end{bmatrix}`}</MathBlock>
          <p>
            对于固连在刚体上的向量 <M>{String.raw`{}^A\mathbf{P} = {}^A R_B\,{}^B\mathbf{P}`}</M>（<M>{String.raw`{}^B\dot{\mathbf{P}} = \mathbf{0}`}</M>），立得 <M>{String.raw`{}^A\mathbf{V}_P = \dot{R}\,{}^B\mathbf{P} = (\dot{R}R^T){}^A\mathbf{P} = S(\boldsymbol{\Omega})\,{}^A\mathbf{P} = \boldsymbol{\Omega}\times {}^A\mathbf{P}`}</M>。
          </p>
        </Prose>

        <BlogCallout kind="pitfall" title="重要课件勘误预警：Lecture 7 Part 1 · Page 21 反对称矩阵存在严重排版笔误">
          <p>
            核对原版 PDF <code>Lecture 7 part 1-Dynamics.pdf</code> 第 <strong>21 / 26 页</strong> 时请务必留意：原课件将反对称矩阵 <M>S</M> 误印为：
          </p>
          <MathBlock>{String.raw`S_{\text{原课件 P21 错版}} = \begin{bmatrix} 0 & \color{#9f1f1f}{-\Omega_x} & \Omega_y \\ \color{#9f1f1f}{\Omega_x} & 0 & -\Omega_x \\ -\Omega_y & \Omega_x & 0 \end{bmatrix} \qquad \text{（(1,2) 与 (2,1) 误印为 } \Omega_x\text{，导致矩阵中缺失 } \Omega_z\text{！）}`}</MathBlock>
          <p>
            <strong>数值反例验证：</strong>取 <M>{String.raw`\boldsymbol{\Omega} = [1, 2, 3]^T,\; \mathbf{P} = [4, 5, 6]^T`}</M>：
            真实叉积 <M>{String.raw`\boldsymbol{\Omega}\times\mathbf{P} = [-3,\; 6,\; -3]^T`}</M>；
            正版 <M>{String.raw`S(\boldsymbol{\Omega})\mathbf{P} = [-3,\; 6,\; -3]^T`}</M> ✓；
            而错版算得 <M>{String.raw`[7,\; -2,\; -3]^T`}</M> ✗（前两行均错误）。
          </p>
          <p>
            <strong>不易出错的填写法则：</strong>主对角线全 0；<strong>第 1 行第 2 列缺 <M>z</M> 填 <M>{String.raw`-\Omega_z`}</M></strong>，第 1 行第 3 列缺 <M>y</M> 填 <M>{String.raw`+\Omega_y`}</M>，第 2 行第 3 列缺 <M>x</M> 填 <M>{String.raw`-\Omega_x`}</M>；左下角直接关于主对角线取相反数。复习与整理考场公式表时请务必采用正版。
          </p>
        </BlogCallout>

        <Prose>
          <p>
            对动系速度公式再对时间求一次导（L7P1 P23–P26），即得刚体一般<strong>线加速度</strong>与<strong>角加速度</strong>公式——系数为 2 的<strong>科氏加速度</strong>正来自两次求导的交叉项合并：
          </p>
          <MathBlock label="GENERAL LINEAR & ANGULAR ACCELERATION IN MOVING FRAME (L7P1 · P24–P26)">{String.raw`\begin{aligned}
{}^A\dot{\mathbf{V}}_Q &= {}^A\dot{\mathbf{V}}_{B\text{ORG}} + {}^A R_B\,{}^B\dot{\mathbf{V}}_Q + \underbrace{2\,{}^A\boldsymbol{\Omega}_B\times ({}^A R_B\,{}^B\mathbf{V}_Q)}_{\text{科氏加速度（移动关节出现）}} + \underbrace{{}^A\dot{\boldsymbol{\Omega}}_B\times ({}^A R_B\,{}^B\mathbf{Q})}_{\text{切向加速度}} + \underbrace{{}^A\boldsymbol{\Omega}_B\times\bigl({}^A\boldsymbol{\Omega}_B\times {}^A R_B\,{}^B\mathbf{Q}\bigr)}_{\text{向心加速度}} \\[6pt]
{}^A\dot{\boldsymbol{\Omega}}_C &= {}^A\dot{\boldsymbol{\Omega}}_B + {}^A R_B\,{}^B\dot{\boldsymbol{\Omega}}_C + {}^A\boldsymbol{\Omega}_B \times ({}^A R_B\,{}^B\boldsymbol{\Omega}_C)
\end{aligned}`}</MathBlock>
          <p>
            当连杆全为<strong>旋转关节</strong>时，质心点 <M>{String.raw`{}^B\mathbf{Q}`}</M> 固连于刚体上（<M>{String.raw`{}^B\mathbf{V}_Q = {}^B\dot{\mathbf{V}}_Q = \mathbf{0}`}</M>），线加速度立即简化为 3 项（L7P1 P25）：
            <M>{String.raw`{}^A\dot{\mathbf{V}}_Q = {}^A\dot{\mathbf{V}}_{B\text{ORG}} + {}^A\boldsymbol{\Omega}_B\times({}^A\boldsymbol{\Omega}_B\times{}^A R_B\,{}^B\mathbf{Q}) + {}^A\dot{\boldsymbol{\Omega}}_B\times{}^A R_B\,{}^B\mathbf{Q}`}</M>。
          </p>
        </Prose>
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch7-inertia"
        num="04"
        title="质量分布、3×3 惯性张量与平行轴定理"
        bridge="直线运动只需标量质量 m 描述惯性；三维刚体转动不仅取决于质量大小，还取决于质量相对各坐标轴的空间分布，由此引出 3×3 惯性张量与平行轴定理。"
      >
        <ConceptCard
          term="3×3 惯性张量与平行轴定理"
          english="Inertia Tensor & Parallel Axis Theorem (L7P2 · P5–P15)"
        >
          <MathBlock label="3×3 INERTIA TENSOR DEFINITION (L7P2 · P10)">{String.raw`{}^A I = \begin{bmatrix} I_{xx} & -I_{xy} & -I_{xz} \\ -I_{xy} & I_{yy} & -I_{yz} \\ -I_{xz} & -I_{yz} & I_{zz} \end{bmatrix}, \qquad
\begin{cases}
I_{xx} = \iiint_V (y^2+z^2)\rho\,dv,\quad I_{yy} = \iiint_V (x^2+z^2)\rho\,dv,\quad I_{zz} = \iiint_V (x^2+y^2)\rho\,dv \\[4pt]
I_{xy} = \iiint_V xy\rho\,dv,\qquad I_{xz} = \iiint_V xz\rho\,dv,\qquad I_{yz} = \iiint_V yz\rho\,dv
\end{cases}`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>
              <strong>主对角线（Moments of Inertia，转动惯量）：</strong>恒严格为正，且矩阵的迹 <M>{String.raw`I_{xx}+I_{yy}+I_{zz}`}</M> 在坐标系旋转下保持不变。
            </li>
            <li>
              <strong>非对角线带负号（Products of Inertia，惯性积）：</strong>可正可负；若参考系的两个坐标轴构成物体的<strong>质量对称面</strong>，垂直于该面的惯性积立刻全为 <strong>0</strong>（L7P2 P15）。
            </li>
            <li>
              <strong>主轴与主惯量（呼应第 4 章谱分解）：</strong>实对称矩阵 <M>{String.raw`{}^A I`}</M> 必可正交对角化——它的 3 个特征值为<strong>主转动惯量</strong>，对应的 3 个正交特征向量为<strong>惯性主轴</strong>。
            </li>
            <li>
              <strong>平行轴定理（Parallel Axis / Steiner Theorem）：</strong>已知质心系 <M>{String.raw`\{C\}`}</M> 下的惯性张量 <M>{String.raw`{}^C I`}</M>，将原点平移到任意平行系 <M>{String.raw`\{A\}`}</M>（质心在 <M>{String.raw`\{A\}`}</M> 中坐标为 <M>{String.raw`\mathbf{p}_c = [x_c, y_c, z_c]^T`}</M>）时，无需重做三重积分：
            </li>
          </ul>
          <MathBlock label="3D PARALLEL AXIS THEOREM">{String.raw`{}^A I = {}^C I + m\Bigl((\mathbf{p}_c^T\mathbf{p}_c)I_3 - \mathbf{p}_c\mathbf{p}_c^T\Bigr) = {}^C I + m\begin{bmatrix} y_c^2+z_c^2 & -x_c y_c & -x_c z_c \\ -x_c y_c & x_c^2+z_c^2 & -y_c z_c \\ -x_c z_c & -y_c z_c & x_c^2+y_c^2 \end{bmatrix}`}</MathBlock>
        </ConceptCard>

        <VisualFigure
          src="images/math/ch7_parallel_axis.png"
          alt="平行轴定理几何示意图"
          title="图 7-2 · 平行轴定理（Steiner 定理）几何示意：转轴偏离质心距离 d 时惯量增加 md²"
          maxWidth={300}
          caption={
            <>
              轴 <M>x</M> 穿过刚体质心，平行轴 <M>{String.raw`x'`}</M> 与其垂直距离为 <M>d</M>。标量形式为 <M>{String.raw`I_{x'} = I_x + md^2`}</M>——绕过质心的轴转动永远最省力，转轴每平移距离 <M>d</M>，转动惯量即增加 <M>{String.raw`md^2`}</M>。三维张量公式中，主对角线的 <M>{String.raw`y_c^2+z_c^2`}</M> 正是质心到新 <M>x</M> 轴距离的平方 <M>{String.raw`d_x^2`}</M>（图源：Wikimedia Commons, Public Domain）。
            </>
          }
        />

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
              长方体的三重积分三个坐标变量完全可分离：<M>{String.raw`\int_0^a x^2 dx = \frac{a^3}{3}`}</M> 提取总质量 <M>{String.raw`m=\rho wlh`}</M> 后系数自然为 <M>{String.raw`\frac{1}{3}`}</M>；而 <M>{String.raw`\int_0^w x\,dx \int_0^l y\,dy = \frac{w^2}{2}\frac{l^2}{2}`}</M> 提取 <M>m</M> 后系数自然为 <M>{String.raw`\frac{1}{4}`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '直接三重积分求角点系 {A} 的转动惯量与惯性积',
                  body: (
                    <>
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
                    </>
                  ),
                },
                {
                  title: '平移到质心系 {C} 并用平行轴定理反向核验',
                  body: (
                    <>
                      <p>在质心系 <M>{String.raw`\{C\}`}</M>（<M>{String.raw`x \in [-\frac{w}{2}, \frac{w}{2}]`}</M> 等）中，三个坐标面均为质量对称面，非对角线全为 0：</p>
                      <MathBlock>{String.raw`{}^C I = \begin{bmatrix}
\frac{m}{12}(h^2+l^2) & 0 & 0 \\[4pt]
0 & \frac{m}{12}(w^2+h^2) & 0 \\[4pt]
0 & 0 & \frac{m}{12}(l^2+w^2)
\end{bmatrix}`}</MathBlock>
                      <p>
                        取质心位移 <M>{String.raw`\mathbf{p}_c = [\frac{w}{2}, \frac{l}{2}, \frac{h}{2}]^T`}</M> 代入平行轴定理反推验证：
                        <M>{String.raw`I_{xx}^A = \frac{m}{12}(l^2+h^2) + m\bigl(\frac{l^2}{4}+\frac{h^2}{4}\bigr) = \frac{m}{3}(l^2+h^2)`}</M> ✓，
                        <M>{String.raw`-I_{xy}^A = 0 - m(\frac{w}{2})(\frac{l}{2}) = -\frac{m}{4}wl`}</M> ✓。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>第二处原课件笔误订正（L7P2 · P13）：</strong>原版 PDF 第 13 页上方已正确算出 <M>{String.raw`I_{xy} = \frac{m}{4}wl`}</M>，但最下方拼出的 <M>{String.raw`{}^A I`}</M> 矩阵中第 (1,2) 项漏印了一个 <M>w</M>（印成 <M>{String.raw`-\frac{m}{4}l`}</M>，破坏了矩阵对称性）；正确项应与第 (2,1) 项一致，均为 <M>{String.raw`-\frac{m}{4}wl`}</M>。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch7-newton-euler"
        num="05"
        title="牛顿–欧拉递推法：外推运动与内推力矩"
        bridge="具备刚体加速度与惯性张量后，即可把串联机械臂拆成 n 个刚体，通过「外推加速度 + 内推关节力矩」两趟递推算出全部关节驱动力矩。"
      >
        <TheoremCard
          title="单刚体牛顿–欧拉方程（L7P2 · P17–P19）"
          formula={String.raw`\text{牛顿平动:}\;\; \mathbf{F} = m\dot{\mathbf{v}}_C, \qquad\qquad \text{欧拉转动:}\;\; \mathbf{N} = \frac{d}{dt}({}^C I\boldsymbol{\omega}) = {}^C I\dot{\boldsymbol{\omega}} + \boldsymbol{\omega} \times ({}^C I\boldsymbol{\omega})`}
          note="串联 n 自由度机械臂的牛顿–欧拉算法由两趟递推组成（L7P2 · P21–P29）：先从基座向外逐节传递角速度、加速度与惯性力，再从末端向基座逐节反算关节约束力与驱动力矩。"
        />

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
                    <strong>等效重力技巧（L7P2 P23）：</strong>为避免在每节连杆上单独叠加重力向量，直接令底座线加速度为<strong>竖直向上 <M>{String.raw`{}^0\dot{\mathbf{v}}_0 = g\hat{\mathbf{Y}}_0`}</M></strong>。由等效原理，整台机械臂处于以加速度 <M>+g</M> 向上加速的非惯性系中，与置于地球重力场中承受的惯性力完全等价。
                  </p>
                </>
              ),
            },
            {
              label: '外推：算加速度与惯性力 (i = 1 → n)',
              content: (
                <>
                  <p>
                    从关节 1 外推至末端 <M>n</M>，逐节更新局部系角速度 <M>{String.raw`{}^i\boldsymbol{\omega}_i`}</M>、角加速度 <M>{String.raw`{}^i\dot{\boldsymbol{\omega}}_i`}</M>、关节原点加速度 <M>{String.raw`{}^i\dot{\mathbf{v}}_i`}</M> 与质心加速度 <M>{String.raw`{}^i\dot{\mathbf{v}}_{C_i}`}</M>：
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
                    从末端外力 <M>{String.raw`\mathbf{f}_{n+1}, \mathbf{n}_{n+1}`}</M>（空载时均为 <M>{String.raw`\mathbf{0}`}</M>）出发，由外向内叠加每节连杆所需的支撑力与力矩：
                  </p>
                  <MathBlock>{String.raw`\begin{aligned}
{}^i\mathbf{f}_i &= {}^i R_{i+1}\,{}^{i+1}\mathbf{f}_{i+1} + {}^i\mathbf{F}_i \\[4pt]
{}^i\mathbf{n}_i &= {}^i\mathbf{N}_i + {}^i R_{i+1}\,{}^{i+1}\mathbf{n}_{i+1} + {}^i\mathbf{P}_{C_i}\times {}^i\mathbf{F}_i + {}^i\mathbf{P}_{i+1}\times ({}^i R_{i+1}\,{}^{i+1}\mathbf{f}_{i+1})
\end{aligned}`}</MathBlock>
                  <p>
                    最后将关节合力矩投影到电机转轴 <M>{String.raw`{}^i\hat{\mathbf{Z}}_i`}</M> 上，读出驱动力矩：
                    <M>{String.raw`\tau_i = {}^i\mathbf{n}_i^T\,{}^i\hat{\mathbf{Z}}_i`}</M>。
                  </p>
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="intuition" title="策略对比：牛顿–欧拉与欧拉–拉格朗日如何选择？">
          <p>
            对比 L7P2 的 P21–P29（牛顿–欧拉推 2R 臂涉及大量旋转矩阵与三维叉积，占 9 页篇幅）与 P36–P41（拉格朗日法仅需纯标量求导，占 6 页篇幅）：
            <strong>编写实时机器人控制代码（如 6 轴/7 轴机械臂 1 kHz 逆动力学）首选牛顿–欧拉递推；而考试手算 1–2 自由度系统，欧拉–拉格朗日法步骤最简洁、最不易漏项。</strong>（注：L7P2 P28 中 <M>{String.raw`{}^1\mathbf{n}_1`}</M> 向量有轻微排版缺行，不影响 P29 最终的 <M>{String.raw`\tau_1, \tau_2`}</M> 结果。）
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch7-lagrangian"
        num="06"
        title="欧拉–拉格朗日法万能 5 步：不跳步推导 2R 动力学"
        bridge="现在转向手算与理论分析最核心的能量方法——欧拉–拉格朗日方程。开始推导 2R 机械臂之前，务必先补齐动能势能、广义坐标以及最关键的「先独立求偏导、后全时间求导」规则。"
      >
        <PrereqBox title="前置补课：动能、势能、广义坐标与拉格朗日求导的核心规则">
          <p>
            <strong>1. 动能与重力势能：</strong>
            质量为 <M>m</M>、绕质心转动惯量为 <M>I</M> 的刚体，其动能为平动与转动之和；在重力场中相对水平零势能面高度为 <M>h</M> 时的重力势能为 <M>mgh</M>：
          </p>
          <MathBlock>{String.raw`K = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 \;\;(\text{质点模型 } I=0:\; K = \frac{1}{2}m(\dot{x}^2+\dot{y}^2)), \qquad P = mgh`}</MathBlock>
          <p>
            <strong>2. 广义坐标 <M>q_i</M>：</strong>能够唯一且无冗余地确定整个机构位形的最小独立变量集合（对平面 2R 机械臂即 <M>{String.raw`q_1=\theta_1,\; q_2=\theta_2`}</M>，无需额外写连杆长度约束方程）。
          </p>
          <p>
            <strong>3. 零基础最关键的一条求导规则（避免 90% 的符号错误）：</strong>
            构造拉格朗日量 <M>{String.raw`\mathcal{L}(\mathbf{q}, \dot{\mathbf{q}}) = K - P`}</M> 后，必须严格分清两个阶段：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>阶段 A（内层偏导 <M>{String.raw`\frac{\partial \mathcal{L}}{\partial q_i}`}</M> 与 <M>{String.raw`\frac{\partial \mathcal{L}}{\partial \dot{q}_i}`}</M>）：</strong>把 <M>q_i</M> 和 <M>{String.raw`\dot{q}_i`}</M> 当成<strong>两个完全独立的代数符号</strong>（就像 <M>u</M> 和 <M>v</M>）！对 <M>{String.raw`\dot{q}_i`}</M> 求偏导时把所有 <M>q_i</M> 当常数；对 <M>q_i</M> 求偏导时把所有 <M>{String.raw`\dot{q}_i`}</M> 当常数。
            </li>
            <li>
              <strong>阶段 B（外层全时间微分 <M>{String.raw`\frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot{q}_i}\right)`}</M>）：</strong>偏导算完后，再恢复它们都是时间 <M>t</M> 的函数——此时用乘法法则与链式法则逐项对 <M>t</M> 求导（例如 <M>{String.raw`\frac{d}{dt}(\cos\theta_2) = -\sin\theta_2\cdot\dot{\theta}_2`}</M>，<M>{String.raw`\frac{d}{dt}(\dot{\theta}_1) = \ddot{\theta}_1`}</M>）。
            </li>
          </ul>
          <p>
            <strong>1 自由度单摆微型热身（4 行看透全流程）：</strong>
            设质量 <M>m</M> 的质点系于长 <M>l</M> 的无质量刚杆末端，摆角 <M>{String.raw`\theta`}</M> 从竖直向下逆时针量起（取转轴处为零势能面），则切向速度 <M>{String.raw`v = l\dot{\theta}`}</M>，高度 <M>{String.raw`h = -l\cos\theta`}</M>：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
K &= \frac{1}{2}ml^2\dot{\theta}^2, \qquad P = -mgl\cos\theta \implies \mathcal{L} = K - P = \frac{1}{2}ml^2\dot{\theta}^2 + mgl\cos\theta \\[4pt]
\text{阶段 A（视 }\theta,\dot{\theta}\text{ 独立）:}&\quad \frac{\partial\mathcal{L}}{\partial\dot{\theta}} = ml^2\dot{\theta}, \qquad \frac{\partial\mathcal{L}}{\partial\theta} = -mgl\sin\theta \\[4pt]
\text{阶段 B（对 }t\text{ 全求导并相减）:}&\quad \frac{d}{dt}(ml^2\dot{\theta}) - (-mgl\sin\theta) = \boxed{ml^2\ddot{\theta} + mgl\sin\theta = \tau}
\end{aligned}`}</MathBlock>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch7_double_pendulum.png"
          alt="双连杆平面系统广义坐标与质心位置几何示意图"
          title="图 7-3 · 双连杆平面系统（2R 机械臂 / 双摆）广义坐标与质心位置几何示意"
          maxWidth={380}
          caption={
            <>
              两质点 <M>m_1, m_2</M> 由两根无质量刚杆串联，其空间位置向量 <M>{String.raw`\vec{r}_1, \vec{r}_2`}</M> 完全由两个广义角坐标确定。注：图中双摆采用相对竖直向下方向的绝对角 <M>{String.raw`\phi_1, \phi_2`}</M>，而下方 Lecture 7 例题中的 2R 机械臂采用标准机器人相对关节角（<M>{String.raw`\theta_1`}</M> 自水平 <M>+X</M> 轴逆时针量起，<M>{String.raw`\theta_2`}</M> 相对第 1 杆延长线量起）；两者几何构型同构，均严格遵循相同的 5 步欧拉–拉格朗日能量推导流程（图源：Wikimedia Commons, CC BY-SA 4.0）。
            </>
          }
        />

        <TheoremCard
          title="欧拉–拉格朗日动力学方程（Euler–Lagrange Equation, L7P2 · P31–P35）"
          formula={String.raw`\mathcal{L}(\mathbf{q}, \dot{\mathbf{q}}) = K(\mathbf{q}, \dot{\mathbf{q}}) - P(\mathbf{q}), \qquad \boxed{\frac{d}{dt}\left(\frac{\partial \mathcal{L}}{\partial \dot{q}_i}\right) - \frac{\partial \mathcal{L}}{\partial q_i} = \tau_i}`}
          note={
            <>
              每个刚体动能为 <M>{String.raw`k_i = \frac{1}{2}m_i \mathbf{v}_{C_i}^T\mathbf{v}_{C_i} + \frac{1}{2}\boldsymbol{\omega}_i^T I_i \boldsymbol{\omega}_i`}</M>（点质量模型时 <M>{String.raw`I_i = \mathbf{0}`}</M>）。验证课件 Example 1 弹簧振子（L7P2 P34–P35）：<M>{String.raw`K = \frac{1}{2}m\dot{x}^2,\; P = \frac{1}{2}kx^2 \implies \mathcal{L} = \frac{1}{2}m\dot{x}^2 - \frac{1}{2}kx^2 \implies \frac{d}{dt}(m\dot{x}) - (-kx) = m\ddot{x} + kx = F`}</M>。
            </>
          }
        />

        <Prose>
          <p>
            下面将 <strong>Lecture 7 Part 2 核心例题 Example 2（P36–P41）——平面 2R 机械臂完整动力学推导</strong>按万能 5 步逐行展开，不省略任何一项三角化简与求导步骤。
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
              严格按<strong>万能 5 步</strong>执行：
              ① 写两个质心坐标 <M>{String.raw`(x_1, y_1), (x_2, y_2)`}</M> →
              ② 对时间 <M>t</M> 求导并计算 <M>{String.raw`v_1^2, v_2^2`}</M>（利用差角恒等式 <M>{String.raw`s_1 s_{12} + c_1 c_{12} = c_2`}</M>）→
              ③ 写出 <M>{String.raw`K, P, \mathcal{L} = K - P`}</M> →
              ④ 分别对 <M>{String.raw`\theta_1, \theta_2`}</M> 计算 <M>{String.raw`\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{\theta}_i} - \frac{\partial \mathcal{L}}{\partial \theta_i}`}</M>（<strong>关键易错点：对时间全微分 <M>{String.raw`\frac{d}{dt}`}</M> 时，<M>{String.raw`c_2(\theta_2)`}</M> 也是时间的函数，必须使用乘法法则求出 <M>{String.raw`-s_2\dot{\theta}_2`}</M></strong>）→
              ⑤ 整理为标准矩阵形式。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '写出两个点质量的位置坐标（以水平 y = 0 为零势能面）',
                  body: (
                    <MathBlock>{String.raw`\begin{cases} x_1 = l_1 c_1 \\ y_1 = l_1 s_1 \end{cases}, \qquad
\begin{cases} x_2 = l_1 c_1 + l_2 c_{12} \\ y_2 = l_1 s_1 + l_2 s_{12} \end{cases}`}</MathBlock>
                  ),
                },
                {
                  title: '求速度平方 v₁² 与 v₂²（完整展开三角化简）',
                  body: (
                    <>
                      <MathBlock>{String.raw`\dot{x}_1 = -l_1 s_1 \dot{\theta}_1,\quad \dot{y}_1 = l_1 c_1 \dot{\theta}_1 \implies v_1^2 = \dot{x}_1^2 + \dot{y}_1^2 = l_1^2\dot{\theta}_1^2`}</MathBlock>
                      <MathBlock>{String.raw`\begin{aligned}
\dot{x}_2 &= -l_1 s_1 \dot{\theta}_1 - l_2 s_{12}(\dot{\theta}_1 + \dot{\theta}_2), \qquad \dot{y}_2 = l_1 c_1 \dot{\theta}_1 + l_2 c_{12}(\dot{\theta}_1 + \dot{\theta}_2) \\[4pt]
v_2^2 = \dot{x}_2^2 + \dot{y}_2^2 &= l_1^2\dot{\theta}_1^2(s_1^2+c_1^2) + l_2^2(\dot{\theta}_1+\dot{\theta}_2)^2(s_{12}^2+c_{12}^2) + 2l_1 l_2 \dot{\theta}_1(\dot{\theta}_1+\dot{\theta}_2)\underbrace{(s_1 s_{12} + c_1 c_{12})}_{\cos((\theta_1+\theta_2)-\theta_1) = c_2} \\[4pt]
&= (l_1^2 + 2l_1 l_2 c_2 + l_2^2)\dot{\theta}_1^2 + (2l_1 l_2 c_2 + 2l_2^2)\dot{\theta}_1\dot{\theta}_2 + l_2^2\dot{\theta}_2^2
\end{aligned}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '构造总动能 K、总势能 P 与拉格朗日量 L = K − P',
                  body: (
                    <MathBlock>{String.raw`\begin{aligned}
K &= \frac{1}{2}m_1 l_1^2\dot{\theta}_1^2 + \frac{1}{2}m_2\Bigl[(l_1^2 + 2l_1 l_2 c_2 + l_2^2)\dot{\theta}_1^2 + 2(l_1 l_2 c_2 + l_2^2)\dot{\theta}_1\dot{\theta}_2 + l_2^2\dot{\theta}_2^2\Bigr] \\[4pt]
P &= m_1 g l_1 s_1 + m_2 g(l_1 s_1 + l_2 s_{12}) = (m_1 + m_2)g l_1 s_1 + m_2 g l_2 s_{12}
\end{aligned}`}</MathBlock>
                  ),
                },
                {
                  title: '对关节 1 求偏导与全时间微分（得 τ₁）',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\frac{\partial \mathcal{L}}{\partial \dot{\theta}_1} &= \bigl[(m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2\bigr]\dot{\theta}_1 + (m_2 l_2^2 + m_2 l_1 l_2 c_2)\dot{\theta}_2 \\[4pt]
\frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot{\theta}_1}\right) &= \bigl[(m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2\bigr]\ddot{\theta}_1 - 2m_2 l_1 l_2 s_2 \dot{\theta}_1\dot{\theta}_2 \\[2pt]
&\quad + (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_2 - m_2 l_1 l_2 s_2 \dot{\theta}_2^2 \\[4pt]
\frac{\partial \mathcal{L}}{\partial \theta_1} &= \underbrace{\frac{\partial K}{\partial \theta_1}}_{= 0} - \frac{\partial P}{\partial \theta_1} = -(m_1+m_2)g l_1 c_1 - m_2 g l_2 c_{12}
\end{aligned}`}</MathBlock>
                      <p>两式相减即得（与 L7P2 P29 及 P41 结论完全一致）：</p>
                      <MathBlock>{String.raw`\tau_1 = \bigl[(m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2\bigr]\ddot{\theta}_1 + (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_2 - 2m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2 - m_2 l_1 l_2 s_2\dot{\theta}_2^2 + (m_1+m_2)g l_1 c_1 + m_2 g l_2 c_{12}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '对关节 2 求偏导与全时间微分（得 τ₂）',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\frac{\partial \mathcal{L}}{\partial \dot{\theta}_2} &= (m_2 l_2^2 + m_2 l_1 l_2 c_2)\dot{\theta}_1 + m_2 l_2^2\dot{\theta}_2 \\[4pt]
\frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot{\theta}_2}\right) &= (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_1 - m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2 + m_2 l_2^2\ddot{\theta}_2 \\[4pt]
\frac{\partial \mathcal{L}}{\partial \theta_2} &= \frac{\partial K}{\partial \theta_2} - \frac{\partial P}{\partial \theta_2} = \bigl(-m_2 l_1 l_2 s_2\dot{\theta}_1^2 - m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2\bigr) - m_2 g l_2 c_{12}
\end{aligned}`}</MathBlock>
                      <p>两式相减，注意交叉项 <M>{String.raw`-m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2`}</M> 恰好抵消，得到简洁的 <M>{String.raw`\tau_2`}</M>：</p>
                      <MathBlock>{String.raw`\tau_2 = (m_2 l_2^2 + m_2 l_1 l_2 c_2)\ddot{\theta}_1 + m_2 l_2^2\ddot{\theta}_2 + m_2 l_1 l_2 s_2\dot{\theta}_1^2 + m_2 g l_2 c_{12}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>考场三项必做自检：</strong>
              ① 加速度耦合对称性：<M>{String.raw`\tau_1`}</M> 中 <M>{String.raw`\ddot{\theta}_2`}</M> 的系数与 <M>{String.raw`\tau_2`}</M> 中 <M>{String.raw`\ddot{\theta}_1`}</M> 的系数必须<strong>完全相等</strong>（均为 <M>{String.raw`m_2 l_2^2 + m_2 l_1 l_2 c_2`}</M>，反映惯性矩阵对称）；
              ② <M>{String.raw`\tau_2`}</M> 中的速度项：仅保留离心项 <M>{String.raw`+m_2 l_1 l_2 s_2\dot{\theta}_1^2`}</M>（不含 <M>{String.raw`\dot{\theta}_1\dot{\theta}_2`}</M> 项）；
              ③ 静态极限验算：令 <M>{String.raw`\dot{\theta}=\ddot{\theta}=0`}</M>，重力项必须与第 2 节静力学「重量 × 水平力臂」完全一致。
            </p>
          }
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch7-canonical"
        num="07"
        title="标准动力学方程 Mq̈ + Cq̇ + G = τ 与 Ṁ − 2C 反对称性"
        bridge="将上面展开的 τ₁, τ₂ 按「加速度」「速度乘积」「重力」三类物理项重新打包成矩阵形式，即可得到贯通机器人动力学与第 8 章非线性控制的标准操作臂方程。"
      >
        <TheoremCard
          title="标准操作臂动力学方程（Canonical Manipulator Equation）"
          formula={String.raw`M(\mathbf{q})\ddot{\mathbf{q}} + C(\mathbf{q}, \dot{\mathbf{q}})\dot{\mathbf{q}} + \mathbf{G}(\mathbf{q}) = \boldsymbol{\tau}`}
          parts={[
            {
              token: 'M(q) · 惯性矩阵',
              meaning: '恒为对称正定（SPD），因为总动能 K = ½ q̇ᵀ M(q) q̇ > 0；且随构型变化（伸直惯量大、收拢惯量小）',
            },
            {
              token: 'C(q, q̇)q̇ · 科氏与离心项',
              meaning: '速度平方项（θ̇₁², θ̇₂²）为离心力矩，交叉项（θ̇₁θ̇₂）为科氏力矩',
            },
            {
              token: 'G(q) · 重力矩向量',
              meaning: '等于势能梯度 ∂P/∂q，仅取决于当前构型，与速度和加速度无关',
            },
          ]}
        />

        <Prose>
          <p>
            对于上述平面 2R 机械臂，三大矩阵块分别为：
          </p>
          <MathBlock label="2R MANIPULATOR M(q), C(q, q̇), G(q)">{String.raw`\begin{aligned}
M(\mathbf{q}) &= \begin{bmatrix} (m_1+m_2)l_1^2 + m_2 l_2^2 + 2m_2 l_1 l_2 c_2 & m_2 l_2^2 + m_2 l_1 l_2 c_2 \\[4pt] m_2 l_2^2 + m_2 l_1 l_2 c_2 & m_2 l_2^2 \end{bmatrix} \\[8pt]
C(\mathbf{q}, \dot{\mathbf{q}}) &= \begin{bmatrix} -m_2 l_1 l_2 s_2 \dot{\theta}_2 & -m_2 l_1 l_2 s_2 (\dot{\theta}_1 + \dot{\theta}_2) \\[4pt] m_2 l_1 l_2 s_2 \dot{\theta}_1 & 0 \end{bmatrix}, \qquad
\mathbf{G}(\mathbf{q}) = \begin{bmatrix} (m_1+m_2)g l_1 c_1 + m_2 g l_2 c_{12} \\[4pt] m_2 g l_2 c_{12} \end{bmatrix}
\end{aligned}`}</MathBlock>
        </Prose>

        <BlogCallout kind="template" title="衔接第 8 章 Lyapunov 控制的黄金性质：Ṁ − 2C 严格反对称性">
          <p>
            注意在将 <M>{String.raw`-2m_2 l_1 l_2 s_2 \dot{\theta}_1\dot{\theta}_2`}</M> 拆分为 <M>{String.raw`C_{11}\dot{\theta}_1 + C_{12}\dot{\theta}_2`}</M> 时，上式特意采用了克氏符号（Christoffel）对称拆法。现在对 <M>{String.raw`M(\mathbf{q})`}</M> 求时间导数 <M>{String.raw`\dot{M}`}</M>，再减去 <M>{String.raw`2C`}</M>：
          </p>
          <MathBlock>{String.raw`\dot{M} - 2C = \begin{bmatrix} -2m_2 l_1 l_2 s_2\dot{\theta}_2 & -m_2 l_1 l_2 s_2\dot{\theta}_2 \\ -m_2 l_1 l_2 s_2\dot{\theta}_2 & 0 \end{bmatrix} - \begin{bmatrix} -2m_2 l_1 l_2 s_2\dot{\theta}_2 & -2m_2 l_1 l_2 s_2(\dot{\theta}_1+\dot{\theta}_2) \\ 2m_2 l_1 l_2 s_2\dot{\theta}_1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & m_2 l_1 l_2 s_2(2\dot{\theta}_1+\dot{\theta}_2) \\ -m_2 l_1 l_2 s_2(2\dot{\theta}_1+\dot{\theta}_2) & 0 \end{bmatrix}`}</MathBlock>
          <p>
            可见 <M>{String.raw`(\dot{M} - 2C)^T = -(\dot{M} - 2C)`}</M> <strong>严格反对称</strong>！因此对任意速度向量 <M>{String.raw`\dot{\mathbf{q}}`}</M> 恒有 <M>{String.raw`\dot{\mathbf{q}}^T(\dot{M} - 2C)\dot{\mathbf{q}} \equiv 0`}</M>（物理上意味着科氏力与离心力不做净功，系统满足<strong>无源性 Passivity</strong>）。在第 8 章证明「PD + 重力补偿控制器全局渐近稳定」时，这一性质将精确消去 Lyapunov 导数中的非线性耦合项。
          </p>
        </BlogCallout>

        {/* Interactive Demo 2 */}
        <TwoLinkDynamicsDemo />

        <ExerciseBox
          source="Chapter 7 综合数值验算"
          title="用标准动力学矩阵方程手算瞬时电机所需总力矩（零小数整数核验）"
          prompt={
            <div>
              For the 2R arm with <M>{String.raw`m_1=2\text{ kg},\; m_2=1\text{ kg},\; l_1=l_2=1\text{ m},\; g=10\text{ m/s}^2`}</M>, at the instant{' '}
              <M>{String.raw`\theta_1 = 0^\circ,\; \theta_2 = 90^\circ,\; \dot{\theta}_1 = 1,\; \dot{\theta}_2 = 1\text{ rad/s},\; \ddot{\theta}_1 = 2,\; \ddot{\theta}_2 = 0\text{ rad/s}^2`}</M>,
              compute <M>{String.raw`M(\mathbf{q})\ddot{\mathbf{q}}`}</M>, <M>{String.raw`C(\mathbf{q},\dot{\mathbf{q}})\dot{\mathbf{q}}`}</M>, <M>{String.raw`\mathbf{G}(\mathbf{q})`}</M>, and the total required joint torques <M>{String.raw`\boldsymbol{\tau}`}</M>.
            </div>
          }
          thinking={
            <p>
              先列出所有三角函数值：<M>{String.raw`c_1 = 1,\; s_1 = 0,\; c_2 = 0,\; s_2 = 1,\; c_{12} = \cos 90^\circ = 0`}</M>；再分别计算惯性、科氏/离心、重力三部分力矩并求和（与上方交互实验的「整数验算态」预设完全一致，可对照验证）。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '分别计算 M(q)q̈、C(q, q̇)q̇ 与 G(q)',
                  body: (
                    <MathBlock>{String.raw`\begin{aligned}
M(\mathbf{q}) &= \begin{bmatrix} (2+1)(1) + 1(1) + 0 & 1(1) + 0 \\ 1(1) + 0 & 1(1) \end{bmatrix} = \begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix} \implies M\ddot{\mathbf{q}} = \begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 \\ 0 \end{bmatrix} = \begin{bmatrix} 8 \\ 2 \end{bmatrix}\text{ N}\cdot\text{m} \\[6pt]
C(\mathbf{q}, \dot{\mathbf{q}}) &= \begin{bmatrix} -1(1)(1) & -1(1)(1+1) \\ 1(1)(1) & 0 \end{bmatrix} = \begin{bmatrix} -1 & -2 \\ 1 & 0 \end{bmatrix} \implies C\dot{\mathbf{q}} = \begin{bmatrix} -1 & -2 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} -3 \\ 1 \end{bmatrix}\text{ N}\cdot\text{m} \\[6pt]
\mathbf{G}(\mathbf{q}) &= \begin{bmatrix} (2+1)(10)(1)(1) + 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 30 \\ 0 \end{bmatrix}\text{ N}\cdot\text{m}
\end{aligned}`}</MathBlock>
                  ),
                },
                {
                  title: '三项相加求得瞬时总驱动力矩 τ',
                  body: (
                    <MathBlock>{String.raw`\boldsymbol{\tau} = M\ddot{\mathbf{q}} + C\dot{\mathbf{q}} + \mathbf{G} = \begin{bmatrix} 8 \\ 2 \end{bmatrix} + \begin{bmatrix} -3 \\ 1 \end{bmatrix} + \begin{bmatrix} 30 \\ 0 \end{bmatrix} = \begin{bmatrix} 35 \\ 3 \end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>物理直觉核验重力项：</strong>小臂此刻正好竖直朝上（<M>{String.raw`\theta_1+\theta_2=90^\circ`}</M>），重力作用线穿过肘关节轴心、水平力臂为 0，因此 <M>{String.raw`G_2 = 0`}</M> ✓；底座连杆水平伸出，承受全部总重 <M>{String.raw`(m_1+m_2)g = 30\text{ N}`}</M>（水平力臂 <M>{String.raw`1\text{ m}`}</M>），因此 <M>{String.raw`G_1 = 30\text{ N}\cdot\text{m}`}</M> ✓。
            </p>
          }
        />

        <ConceptCheck
          question={
            <>
              在用欧拉–拉格朗日法推导平面 2R 机械臂的 <M>{String.raw`\tau_1`}</M> 时，<M>{String.raw`\frac{\partial\mathcal{L}}{\partial\dot{\theta}_1}`}</M> 中包含耦合项 <M>{String.raw`2m_2 l_1 l_2 \cos\theta_2 \cdot \dot{\theta}_1`}</M>。对外层时间全微分 <M>{String.raw`\frac{d}{dt}\bigl(2m_2 l_1 l_2 \cos\theta_2 \cdot \dot{\theta}_1\bigr)`}</M> 的正确计算结果是哪一项？
            </>
          }
          options={[
            {
              id: 'const-cos',
              label: (
                <>
                  仅对 <M>{String.raw`\dot{\theta}_1`}</M> 求导得 <M>{String.raw`2m_2 l_1 l_2 \cos\theta_2 \cdot \ddot{\theta}_1`}</M>，因为 <M>{String.raw`\cos\theta_2`}</M> 属于几何位置系数
                </>
              ),
              feedback: (
                <>
                  不正确。<M>{String.raw`\theta_2(t)`}</M> 随时间变化，忽略 <M>{String.raw`\frac{d}{dt}(\cos\theta_2) = -\sin\theta_2\cdot\dot{\theta}_2`}</M> 会导致科氏力矩与离心力矩全部丢失。
                </>
              ),
            },
            {
              id: 'product-rule',
              label: (
                <>
                  对两个时变因子同时应用乘法与链式法则，得 <M>{String.raw`2m_2 l_1 l_2 \cos\theta_2\cdot\ddot{\theta}_1 - 2m_2 l_1 l_2 \sin\theta_2\cdot\dot{\theta}_1\dot{\theta}_2`}</M>
                </>
              ),
              correct: true,
              feedback: (
                <>
                  正确。<M>{String.raw`\frac{d}{dt}(c_2\dot{\theta}_1) = c_2\ddot{\theta}_1 + (-s_2\dot{\theta}_2)\dot{\theta}_1`}</M>：第一项进入惯性矩阵 <M>{String.raw`M(\mathbf{q})\ddot{\mathbf{q}}`}</M>，第二项正是科氏力矩 <M>{String.raw`-2m_2 l_1 l_2 s_2\dot{\theta}_1\dot{\theta}_2`}</M> 的来源。
                </>
              ),
            },
            {
              id: 'indep-dt',
              label: (
                <>
                  因拉格朗日法将 <M>{String.raw`\theta_2`}</M> 与 <M>{String.raw`\dot{\theta}_2`}</M> 视为独立变量，故在 <M>{String.raw`\frac{d}{dt}`}</M> 阶段也有 <M>{String.raw`\frac{d}{dt}(\cos\theta_2) = 0`}</M>
                </>
              ),
              feedback: (
                <>
                  不正确。「把 <M>q_i</M> 与 <M>{String.raw`\dot{q}_i`}</M> 视为独立变量」仅适用于求偏导 <M>{String.raw`\frac{\partial\mathcal{L}}{\partial q_i}`}</M> 与 <M>{String.raw`\frac{\partial\mathcal{L}}{\partial\dot{q}_i}`}</M> 的内层阶段；进入外层全时间微分 <M>{String.raw`\frac{d}{dt}`}</M> 后，所有广义坐标和广义速度都恢复为时间 <M>t</M> 的函数。
                </>
              ),
            },
          ]}
        />

        <ReferenceVideos codes={['D4_01', 'D4_02', 'D4_03', 'D4_04', 'D4_05', 'D4_06', 'L7']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
