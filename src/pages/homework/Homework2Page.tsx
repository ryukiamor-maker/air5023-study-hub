import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  CompareDuo,
  ConceptCard,
  PrereqBox,
  Prose,
  StepList,
  TheoremCard,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';

const ROADMAP: RoadmapStep[] = [
  { id: 'hw2-overview', num: '00', title: '全卷结构与分值', role: '复习导航' },
  { id: 'hw2-q1', num: 'Q1', title: 'D-H 存在性与唯一性', role: '30 pts' },
  { id: 'hw2-q2', num: 'Q2', title: '二连杆雅可比全解析', role: '50 pts' },
  { id: 'hw2-q3', num: 'Q3', title: '单连杆双方法动力学', role: '20 pts' },
];

const TOC: TocHeading[] = [
  { id: 'hw2-overview', num: '00', title: 'Assignment 2 题型分布与核心主线' },
  { id: 'hw2-q1', num: '01', title: 'Question 1 (30 pts)：D-H 约定的存在性与唯一性证明' },
  { id: 'hw2-q2', num: '02', title: 'Question 2 (50 pts)：二连杆平面机械臂雅可比、伪逆与奇异点' },
  { id: 'hw2-q3', num: '03', title: 'Question 3 (20 pts)：单自由度机械臂动力学建模（牛顿–欧拉与拉格朗日）' },
];

export function Homework2Page() {
  return (
    <BlogArticleShell
      chapterBadge="ASSIGNMENT 2 · 100 PTS"
      title="Assignment 2 零基础完整精解"
      subtitle="完整覆盖机器人运动学与动力学三大核心题型：D-H 齐次变换的存在性与唯一性证明（30 分）、二连杆平面机械臂雅可比与奇异点分析（50 分）、单自由度机械臂牛顿–欧拉与拉格朗日动力学推导（20 分）。每题先补齐当题所需的最小前置知识，再逐行展开零跳步推导。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 5 part 2-More Forward Kinematics', label: 'Lecture 5.2 · D-H 约定' },
        { id: 'Lecture 6 part 2-Numerical IK using Inverse Jacobian', label: 'Lecture 6.2 · 雅可比与伪逆' },
        { id: 'Lecture 7 part 2-Dynamics Newton-Eular and Lagrangian', label: 'Lecture 7.2 · 动力学双方法' },
      ]}
      prevChapter={{ route: 'hw-1', label: 'Assignment 1 精解' }}
      nextChapter={{ route: 'hw-3', label: 'Assignment 3 精解' }}
    >
      {/* ==================== 00. Overview ==================== */}
      <BlogSection
        id="hw2-overview"
        num="00"
        title="Assignment 2 题型分布与核心主线"
        bridge="Assignment 2 围绕机械臂建模的三个递进层次展开：如何描述位置与姿态（运动学）→ 如何关联关节速度与末端速度（微分运动学）→ 如何关联电机力矩与运动加速度（动力学）。"
      >
        <Prose>
          <p>
            三道题彼此独立，即使对机器人学零基础，也可以按顺序逐题掌握。需要特别留意的是：<strong>Question 2 单独占 50 分</strong>，等于整份作业的一半；其中第 (4) 问奇异点分析单独占 20 分，既考代数计算，也考几何与物理表述的严谨性。
          </p>
        </Prose>

        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card shade-2">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-foreground">
                <th className="px-4 py-2.5">题号</th>
                <th className="px-4 py-2.5">分值</th>
                <th className="px-4 py-2.5">考察主题</th>
                <th className="px-4 py-2.5">核心方法与目标结论</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px] text-(--qi-ink-2)">
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-foreground">Q1</td>
                <td className="px-4 py-2.5 font-mono tabular-nums">30 pts</td>
                <td className="px-4 py-2.5">D-H 约定证明（存在性 15 + 唯一性 15）</td>
                <td className="px-4 py-2.5">
                  四步构造法证明 <M>{String.raw`A = R_{z,\theta}\operatorname{Trans}_{z,d}\operatorname{Trans}_{x,a}R_{x,\alpha}`}</M> 存在，并由矩阵元素唯一反解 <M>{String.raw`(\theta, d, a, \alpha)`}</M>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-foreground">Q2</td>
                <td className="px-4 py-2.5 font-mono tabular-nums">50 pts</td>
                <td className="px-4 py-2.5">二连杆机械臂雅可比、伪逆与奇异点</td>
                <td className="px-4 py-2.5">
                  求 <M>{String.raw`2\times 2`}</M> 雅可比 <M>J</M>、证明 <M>{String.raw`\det(J)=L_1L_2\sin\theta_2=0.5`}</M>、求 <M>{String.raw`J^\dagger=J^{-1}`}</M>、分析 <M>{String.raw`\theta_2=k\pi`}</M> 奇异构型
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono font-semibold text-foreground">Q3</td>
                <td className="px-4 py-2.5 font-mono tabular-nums">20 pts</td>
                <td className="px-4 py-2.5">单自由度连杆动力学（双方法各 10）</td>
                <td className="px-4 py-2.5">
                  分别用牛顿–欧拉递推与拉格朗日方程推出完全一致的 <M>{String.raw`\tau = \frac{1}{3}mL^2\ddot\theta + mg\frac{L}{2}\cos\theta`}</M>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </BlogSection>

      {/* ==================== 01. Question 1 ==================== */}
      <BlogSection
        id="hw2-q1"
        num="01"
        title="Question 1 (30 pts)：D-H 约定的存在性与唯一性证明"
        bridge="原题要求：若相邻两坐标系 Frame 0 与 Frame 1 满足 Denavit-Hartenberg（D-H）条件 (DH1) x₁ ⊥ z₀ 且 (DH2) x₁ 与 z₀ 相交，请证明存在唯一的一组四参数 (θ, d, a, α)，使得齐次变换矩阵可写为 A = R_{z,θ} Trans_{z,d} Trans_{x,a} R_{x,α}。"
      >
        <PrereqBox title="Q1 前置补课：什么是 4×4 齐次变换矩阵？为什么 D-H 只需要 4 个参数？">
          <p>
            <strong>1. 为什么要用 4×4 矩阵而不是 3×3？</strong> 在三维空间中，把一个坐标系移动到另一个坐标系，既可能发生<strong>旋转</strong>（用 <M>{String.raw`3\times 3`}</M> 旋转矩阵 <M>R</M> 描述），也可能发生<strong>平移</strong>（用 <M>{String.raw`3\times 1`}</M> 位置向量 <M>p</M> 描述）。如果分开写，点坐标变换是 <M>{String.raw`v_{\text{new}} = R v + p`}</M>，连续做多次变换时会层层嵌套，非常繁琐。把 <M>R</M> 和 <M>p</M> 打包进同一个 <M>{String.raw`4\times 4`}</M> 块矩阵（底部补一行 <M>{String.raw`[0\;0\;0\;1]`}</M>）：
          </p>
          <MathBlock>{String.raw`A = \begin{bmatrix} R & p \\ 0_{1\times 3} & 1 \end{bmatrix} \in \mathbb{R}^{4\times 4}`}</MathBlock>
          <p>
            这就是<strong>齐次变换矩阵（Homogeneous Transformation Matrix）</strong>。打包后，连续执行多个旋转与平移，只需把对应的 <M>{String.raw`4\times 4`}</M> 矩阵按顺序相乘即可。
          </p>
          <p>
            <strong>2. 本题用到的 4 个基本运动矩阵：</strong> 绕当前 <M>z</M> 轴旋转 <M>{String.raw`\theta`}</M>、沿当前 <M>z</M> 轴平移 <M>d</M>、沿当前 <M>x</M> 轴平移 <M>a</M>、绕当前 <M>x</M> 轴旋转 <M>{String.raw`\alpha`}</M>，它们的显式写法分别是（以下简记 <M>{String.raw`c_\theta=\cos\theta,\; s_\theta=\sin\theta,\; c_\alpha=\cos\alpha,\; s_\alpha=\sin\alpha`}</M>）：
          </p>
          <MathBlock>{String.raw`R_{z,\theta} = \begin{bmatrix} c_\theta & -s_\theta & 0 & 0 \\ s_\theta & c_\theta & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad \operatorname{Trans}_{z,d} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & d \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
          <MathBlock>{String.raw`\operatorname{Trans}_{x,a} = \begin{bmatrix} 1 & 0 & 0 & a \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad R_{x,\alpha} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & c_\alpha & -s_\alpha & 0 \\ 0 & s_\alpha & c_\alpha & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
          <p>
            <strong>3. 为什么连续运动要“从左往右乘”（右乘规则）？</strong> 每一步旋转或平移都是围绕或沿着<strong>当前已经移动后的新坐标系自身坐标轴</strong>进行的（称为内旋 / current-frame transformation）。机器人学的基本法则规定：相对于当前坐标系执行的后续变换，一律<strong>右乘</strong>到已有矩阵的右侧，因此先做 1、再做 2、再做 3、再做 4 对应乘积 <M>{String.raw`T_1 T_2 T_3 T_4`}</M>。
          </p>
          <p>
            <strong>4. 为什么 D-H 只需要 4 个参数而不是 6 个？</strong> 三维空间里任意两个坐标系之间的位姿关系一般需要 6 个自由度（3 个平移坐标 + 3 个旋转角）。D-H 约定在给连杆绑定坐标系时人为增加了两条几何约束：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>(DH1) <M>{String.raw`x_1 \perp z_0`}</M>：</strong> <M>x_1</M> 轴必须垂直于 <M>z_0</M> 轴，这锁定了 1 个姿态自由度。
            </li>
            <li>
              <strong>(DH2) <M>{String.raw`x_1`}</M> 与 <M>{String.raw`z_0`}</M> 相交：</strong> 两条直线必须在空间中有公共交点（设为 <M>P</M>），这锁定了 1 个位置自由度。
            </li>
          </ul>
          <p>
            6 个一般自由度减去 2 条约束，恰好剩下 <M>{String.raw`6 - 2 = 4`}</M> 个独立参数 <M>{String.raw`(\theta, d, a, \alpha)`}</M>。
          </p>
        </PrereqBox>

        <TheoremCard
          title="D-H 四参数齐次变换标准公式"
          formula={String.raw`A = R_{z,\theta}\,\operatorname{Trans}_{z,d}\,\operatorname{Trans}_{x,a}\,R_{x,\alpha} = \begin{bmatrix} c_\theta & -s_\theta c_\alpha & s_\theta s_\alpha & a c_\theta \\ s_\theta & c_\theta c_\alpha & -c_\theta s_\alpha & a s_\theta \\ 0 & s_\alpha & c_\alpha & d \\ 0 & 0 & 0 & 1 \end{bmatrix}`}
          parts={[
            { token: 'θ (joint angle)', meaning: '绕 z₀ 轴旋转，使 x₀ 转到与 x₁ 平行的方向。' },
            { token: 'd (link offset)', meaning: '沿 z₀ 轴平移，把原点移到 z₀ 与 x₁ 的交点 P。' },
            { token: 'a (link length)', meaning: '沿 x₁ 轴平移，把原点从交点 P 移到 Frame 1 原点 O₁。' },
            { token: 'α (link twist)', meaning: '绕 x₁ 轴旋转，使 z₀ 转到与 z₁ 完全重合。' },
          ]}
          note="注意矩阵第 3 行第 1 列恒为 0，这正是 (DH1) x₁ ⊥ z₀ 在矩阵中的直接体现（x₁ 在 z₀ 方向上的投影为 0）。"
        />

        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (1) 存在性证明 · Existence (15 pts)</h3>
          <p>
            要证明“存在这样一组 <M>{String.raw`(\theta, d, a, \alpha)`}</M>”，最直接、最有说服力的方法是<strong>构造性证明</strong>：从 Frame 0 出发，严格利用 (DH1) 和 (DH2)，设计一套四步操作，把 Frame 0 一步步严丝合缝地搬运到与 Frame 1 完全重合，再把这四步对应的矩阵乘起来。
          </p>
        </Prose>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '第一步：绕 z₀ 轴旋转 θ（Frame 0 → Frame 0′）',
                body: (
                  <>
                    <p>
                      将 <M>x_1</M> 轴正交投影到 Frame 0 的 <M>{String.raw`x_0 y_0`}</M> 平面内，记投影直线为 <M>{String.raw`x_1'`}</M>。因为条件 <strong>(DH1) <M>{String.raw`x_1 \perp z_0`}</M></strong>，<M>x_1</M> 本身就平行于 <M>{String.raw`x_0 y_0`}</M> 平面，所以投影 <M>{String.raw`x_1'`}</M> 与原 <M>x_1</M> 轴方向完全一致（不会缩成一点，也不会偏转角度）。
                    </p>
                    <p>
                      记在 <M>{String.raw`x_0 y_0`}</M> 平面内从 <M>x_0</M> 逆时针（按 <M>z_0</M> 右手定则）转到 <M>{String.raw`x_1'`}</M> 的夹角为 <M>{String.raw`\theta = \angle(x_0, x_1')`}</M>。将 Frame 0 绕 <M>z_0</M> 旋转 <M>{String.raw`\theta`}</M>，对应变换 <M>{String.raw`R_{z,\theta}`}</M>，得到中间坐标系 Frame <M>{String.raw`0'`}</M>。此时 <M>{String.raw`x_{0'}`}</M> 已经与 <M>x_1</M> <strong>方向平行</strong>，且 <M>{String.raw`z_{0'} = z_0`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: '第二步：沿 z₀′ 轴平移 d（Frame 0′ → Frame 0″）',
                body: (
                  <>
                    <p>
                      因为条件 <strong>(DH2) <M>x_1</M> 与 <M>z_0</M> 相交</strong>，两条直线必存在公共交点，记为 <M>P</M>。记原点 <M>O_0</M> 沿 <M>z_0</M>（即 <M>{String.raw`z_{0'}`}</M>）到交点 <M>P</M> 的有向距离为 <M>{String.raw`d = \overline{O_0 P}`}</M>。
                    </p>
                    <p>
                      将 Frame <M>{String.raw`0'`}</M> 沿 <M>{String.raw`z_{0'}`}</M> 平移 <M>d</M>，对应变换 <M>{String.raw`\operatorname{Trans}_{z,d}`}</M>，得到 Frame <M>{String.raw`0''`}</M>。平移后新原点 <M>{String.raw`O_{0''}`}</M> 恰好落在交点 <M>P</M> 上；又因为 <M>{String.raw`x_{0''}`}</M> 与 <M>x_1</M> 方向平行且同过点 <M>P</M>，所以此时 <strong><M>{String.raw`x_{0''}`}</M> 轴与 <M>x_1</M> 轴已经完全共线重合</strong>。
                    </p>
                  </>
                ),
              },
              {
                title: '第三步：沿 x₀″（即 x₁）轴平移 a（Frame 0″ → Frame 0‴）',
                body: (
                  <>
                    <p>
                      交点 <M>P</M> 和 Frame 1 的原点 <M>O_1</M> 现在都位于 <M>x_1</M> 轴上。记从 <M>P</M> 沿 <M>x_1</M> 正方向到 <M>O_1</M> 的有向距离为 <M>{String.raw`a = \overline{P O_1}`}</M>。
                    </p>
                    <p>
                      将 Frame <M>{String.raw`0''`}</M> 沿当前 <M>x</M> 轴平移 <M>a</M>，对应变换 <M>{String.raw`\operatorname{Trans}_{x,a}`}</M>，得到 Frame <M>{String.raw`0'''`}</M>。此时原点 <M>{String.raw`O_{0'''}`}</M> 与 <M>O_1</M> <strong>完全重合</strong>，且 <M>{String.raw`x_{0'''} = x_1`}</M>、<M>{String.raw`z_{0'''} \parallel z_0`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: '第四步：绕 x₁ 轴旋转 α（Frame 0‴ → Frame 1）',
                body: (
                  <>
                    <p>
                      因为 <M>{String.raw`x_1 \perp z_0`}</M>（由 DH1）且 <M>{String.raw`x_1 \perp z_1`}</M>（Frame 1 是正交坐标系），所以 <M>{String.raw`z_{0'''}`}</M> 与 <M>z_1</M> 两条轴都位于垂直于 <M>x_1</M> 的同一平面内。
                    </p>
                    <p>
                      记绕 <M>x_1</M> 轴（按右手定则）从 <M>{String.raw`z_{0'''}`}</M> 转到 <M>z_1</M> 的夹角为 <M>{String.raw`\alpha = \angle(z_0, z_1)`}</M>。将 Frame <M>{String.raw`0'''`}</M> 绕 <M>x_1</M> 旋转 <M>{String.raw`\alpha`}</M>，对应变换 <M>{String.raw`R_{x,\alpha}`}</M>。旋转完成后：原点与 <M>O_1</M> 重合，<M>x</M> 轴与 <M>x_1</M> 重合，<M>z</M> 轴与 <M>z_1</M> 重合；由右手定则 <M>{String.raw`\hat y = \hat z \times \hat x`}</M>，<M>y</M> 轴也自动与 <M>y_1</M> 重合。至此 Frame 0 已完全变换为 Frame 1。
                    </p>
                  </>
                ),
              },
              {
                title: '第五步：逐块验证四个基本矩阵的乘积',
                body: (
                  <>
                    <p>
                      按当前坐标系右乘规则，总变换矩阵为 <M>{String.raw`A = R_{z,\theta}\,\operatorname{Trans}_{z,d}\,\operatorname{Trans}_{x,a}\,R_{x,\alpha}`}</M>。先两两相乘，避免直接连乘四个矩阵出错：
                    </p>
                    <MathBlock>{String.raw`R_{z,\theta}\,\operatorname{Trans}_{z,d} = \begin{bmatrix} c_\theta & -s_\theta & 0 & 0 \\ s_\theta & c_\theta & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & d \\ 0 & 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} c_\theta & -s_\theta & 0 & 0 \\ s_\theta & c_\theta & 0 & 0 \\ 0 & 0 & 1 & d \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`\operatorname{Trans}_{x,a}\,R_{x,\alpha} = \begin{bmatrix} 1 & 0 & 0 & a \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & c_\alpha & -s_\alpha & 0 \\ 0 & s_\alpha & c_\alpha & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 & a \\ 0 & c_\alpha & -s_\alpha & 0 \\ 0 & s_\alpha & c_\alpha & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                    <p>
                      再将左右两个中间结果相乘（逐行乘逐列），即得最终矩阵：
                    </p>
                    <MathBlock>{String.raw`A = \begin{bmatrix} c_\theta & -s_\theta & 0 & 0 \\ s_\theta & c_\theta & 0 & 0 \\ 0 & 0 & 1 & d \\ 0 & 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 & a \\ 0 & c_\alpha & -s_\alpha & 0 \\ 0 & s_\alpha & c_\alpha & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} c_\theta & -s_\theta c_\alpha & s_\theta s_\alpha & a c_\theta \\ s_\theta & c_\theta c_\alpha & -c_\theta s_\alpha & a s_\theta \\ 0 & s_\alpha & c_\alpha & d \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                    <p>
                      存在性得证。
                    </p>
                  </>
                ),
              },
            ]}
          />
        </div>

        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (2) 唯一性证明 · Uniqueness (15 pts)</h3>
        </Prose>

        <ConceptCard term="数学中证明“唯一性”的标准范式" english="Uniqueness Proof Pattern">
          <p>
            证明某个对象唯一，几乎总是采用同一套标准动作：<strong>假设存在两组参数</strong> <M>{String.raw`(\theta, d, a, \alpha)`}</M> 和 <M>{String.raw`(\theta', d', a', \alpha')`}</M>（角度约定在同一周期 <M>{String.raw`(-\pi, \pi]`}</M> 内）都产生完全相同的矩阵 <M>A</M>，然后利用“两矩阵相等 ⇔ 对应位置每一个元素都相等”，逐一推出 <M>{String.raw`d'=d,\; \theta'=\theta,\; a'=a,\; \alpha'=\alpha`}</M>。
          </p>
        </ConceptCard>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '写出两组参数对应的矩阵等式',
                body: (
                  <>
                    <p>
                      假设 <M>{String.raw`(\theta, d, a, \alpha)`}</M> 与 <M>{String.raw`(\theta', d', a', \alpha')`}</M> 生成同一个矩阵 <M>A</M>，即：
                    </p>
                    <MathBlock>{String.raw`A = \begin{bmatrix} c_\theta & -s_\theta c_\alpha & s_\theta s_\alpha & a c_\theta \\ s_\theta & c_\theta c_\alpha & -c_\theta s_\alpha & a s_\theta \\ 0 & s_\alpha & c_\alpha & d \\ 0 & 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} c_{\theta'} & -s_{\theta'} c_{\alpha'} & s_{\theta'} s_{\alpha'} & a' c_{\theta'} \\ s_{\theta'} & c_{\theta'} c_{\alpha'} & -c_{\theta'} s_{\alpha'} & a' s_{\theta'} \\ 0 & s_{\alpha'} & c_{\alpha'} & d' \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '直接读取 (3,4) 元，证明 d′ = d',
                body: (
                  <p>
                    比较两矩阵第 3 行第 4 列元素 <M>{String.raw`A_{34}`}</M>，直接得到：
                    <M>{String.raw`\; d' = A_{34} = d`}</M>。
                  </p>
                ),
              },
              {
                title: '读取 (1,1) 与 (2,1) 元，证明 θ′ = θ',
                body: (
                  <>
                    <p>
                      比较第 1 列前两项 <M>{String.raw`A_{11}`}</M> 与 <M>{String.raw`A_{21}`}</M>：
                    </p>
                    <MathBlock>{String.raw`\cos\theta' = A_{11} = \cos\theta, \qquad \sin\theta' = A_{21} = \sin\theta`}</MathBlock>
                    <p>
                      当一个角的正弦和余弦同时确定时，这个角在单位圆上的位置就完全唯一（即在 <M>{String.raw`(-\pi, \pi]`}</M> 内唯一）。用双参数反正切函数可写为：
                    </p>
                    <MathBlock>{String.raw`\theta' = \operatorname{atan2}(A_{21}, A_{11}) = \theta \pmod{2\pi}`}</MathBlock>
                    <p>
                      （在 <M>{String.raw`A_{11} = \cos\theta \neq 0`}</M> 且区分象限时，也可简记为 <M>{String.raw`\theta' = \tan^{-1}(A_{21}/A_{11}) = \theta`}</M>。）
                    </p>
                  </>
                ),
              },
              {
                title: '读取 (1,4) 与 (2,4) 元，证明 a′ = a',
                body: (
                  <>
                    <p>
                      比较第 4 列前两项：<M>{String.raw`A_{14} = a'\cos\theta' = a\cos\theta`}</M> 且 <M>{String.raw`A_{24} = a'\sin\theta' = a\sin\theta`}</M>。因为已证 <M>{String.raw`\theta' = \theta`}</M>：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        若 <M>{String.raw`\cos\theta \neq 0`}</M>，直接相除得 <M>{String.raw`a' = \dfrac{A_{14}}{\cos\theta'} = \dfrac{a\cos\theta}{\cos\theta} = a`}</M>；
                      </li>
                      <li>
                        若 <M>{String.raw`\cos\theta = 0`}</M>，则必有 <M>{String.raw`\sin\theta = \pm 1 \neq 0`}</M>，于是 <M>{String.raw`a' = \dfrac{A_{24}}{\sin\theta'} = a`}</M>。（更紧凑的无分类写法是利用 <M>{String.raw`\cos^2\theta + \sin^2\theta = 1`}</M>：<M>{String.raw`a' = A_{14}\cos\theta' + A_{24}\sin\theta' = a(\cos^2\theta + \sin^2\theta) = a`}</M>。）
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: '读取 (3,2) 与 (3,3) 元，证明 α′ = α',
                body: (
                  <>
                    <p>
                      比较第 3 行中间两项 <M>{String.raw`A_{32}`}</M> 与 <M>{String.raw`A_{33}`}</M>：
                    </p>
                    <MathBlock>{String.raw`\sin\alpha' = A_{32} = \sin\alpha, \qquad \cos\alpha' = A_{33} = \cos\alpha`}</MathBlock>
                    <p>
                      同理，由正弦与余弦同时相等，在 <M>{String.raw`(-\pi, \pi]`}</M> 内唯一确定：
                    </p>
                    <MathBlock>{String.raw`\alpha' = \operatorname{atan2}(A_{32}, A_{33}) = \alpha \pmod{2\pi}`}</MathBlock>
                    <p>
                      （<M>{String.raw`A_{33}\neq 0`}</M> 时可对应写成 <M>{String.raw`\alpha' = \tan^{-1}(A_{32}/A_{33}) = \alpha`}</M>。）综上，四个参数均由 <M>A</M> 唯一确定，唯一性得证。
                    </p>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="pitfall" title="Q1 三个最容易丢分的细节">
          <ul className="qi-arrow-list">
            <li>
              <strong>忘记提右手定则对齐 y 轴：</strong> 存在性证明做完 4 步后，只对齐了原点、<M>x</M> 轴和 <M>z</M> 轴，必须补上一句“by the right-hand rule, <M>{String.raw`y_{0''''}`}</M> automatically coincides with <M>y_1</M>”，逻辑才闭环。
            </li>
            <li>
              <strong>只写 <M>{String.raw`\tan^{-1}`}</M> 不提象限或除零：</strong> 普通 <M>{String.raw`\tan^{-1}`}</M> 的值域只有 <M>{String.raw`(-\pi/2, \pi/2)`}</M> 且在 <M>{String.raw`\cos\theta=0`}</M> 时分母为零。写上 <M>{String.raw`\operatorname{atan2}(A_{21}, A_{11})`}</M>（并注明在模 <M>{String.raw`2\pi`}</M> 意义下唯一）以及 <M>{String.raw`a' = A_{14}\cos\theta' + A_{24}\sin\theta'`}</M>，阅卷人无法挑出任何漏洞。
            </li>
            <li>
              <strong>混淆四个矩阵的相乘顺序：</strong> 虽然 <M>{String.raw`R_{z,\theta}`}</M> 与 <M>{String.raw`\operatorname{Trans}_{z,d}`}</M> 绕/沿同一条轴可以交换，<M>{String.raw`\operatorname{Trans}_{x,a}`}</M> 与 <M>{String.raw`R_{x,\alpha}`}</M> 也可以交换，但“<M>z</M> 组”必须在“<M>x</M> 组”的左侧，切勿写反。
            </li>
          </ul>
        </BlogCallout>

        <BlogCallout kind="template" title="Q1 英文考场满分作答模板">
          <p>
            <strong>(1) Existence:</strong> Given (DH1) <M>{String.raw`x_1 \perp z_0`}</M> and (DH2) <M>{String.raw`x_1`}</M> intersects <M>{String.raw`z_0`}</M> at a point <M>P</M>, we transform Frame 0 to Frame 1 in four elementary steps relative to the current frame:
            (i) Project <M>x_1</M> onto the <M>{String.raw`x_0 y_0`}</M>-plane as <M>{String.raw`x_1'`}</M>; by (DH1), <M>{String.raw`x_1' \parallel x_1`}</M>. Rotate about <M>z_0</M> by <M>{String.raw`\theta = \angle(x_0, x_1')`}</M> via <M>{String.raw`R_{z,\theta}`}</M> so <M>{String.raw`x_{0'} \parallel x_1`}</M>.
            (ii) Translate along <M>{String.raw`z_{0'}`}</M> by <M>{String.raw`d = \overline{O_0 P}`}</M> via <M>{String.raw`\operatorname{Trans}_{z,d}`}</M> so the origin reaches <M>P</M> and <M>{String.raw`x_{0''}`}</M> coincides with <M>x_1</M>.
            (iii) Translate along <M>x_1</M> by <M>{String.raw`a = \overline{P O_1}`}</M> via <M>{String.raw`\operatorname{Trans}_{x,a}`}</M> so the origins coincide.
            (iv) Since both <M>z_0</M> and <M>z_1</M> are perpendicular to <M>x_1</M>, rotate about <M>x_1</M> by <M>{String.raw`\alpha = \angle(z_0, z_1)`}</M> via <M>{String.raw`R_{x,\alpha}`}</M> to align <M>{String.raw`z_{0'''}`}</M> with <M>z_1</M>. By the right-hand rule, the <M>y</M>-axes automatically align. Post-multiplying the four matrices yields <M>{String.raw`A = R_{z,\theta}\operatorname{Trans}_{z,d}\operatorname{Trans}_{x,a}R_{x,\alpha}`}</M>.
          </p>
          <p>
            <strong>(2) Uniqueness:</strong> Suppose two sets <M>{String.raw`(\theta, d, a, \alpha)`}</M> and <M>{String.raw`(\theta', d', a', \alpha')`}</M> with angles in <M>{String.raw`(-\pi, \pi]`}</M> yield the same matrix <M>A</M>. Comparing entries directly gives:
            <M>{String.raw`d' = A_{34} = d`}</M>;
            <M>{String.raw`\cos\theta' = A_{11} = \cos\theta`}</M> and <M>{String.raw`\sin\theta' = A_{21} = \sin\theta \implies \theta' = \operatorname{atan2}(A_{21}, A_{11}) = \theta`}</M>;
            <M>{String.raw`a' = A_{14}\cos\theta' + A_{24}\sin\theta' = a`}</M> (or <M>{String.raw`A_{14}/\cos\theta'`}</M> when <M>{String.raw`\cos\theta \neq 0`}</M>);
            <M>{String.raw`\sin\alpha' = A_{32} = \sin\alpha`}</M> and <M>{String.raw`\cos\alpha' = A_{33} = \cos\alpha \implies \alpha' = \operatorname{atan2}(A_{32}, A_{33}) = \alpha`}</M>.
            Hence the four parameters are uniquely determined (up to <M>{String.raw`2\pi`}</M> periodicity of the angles). Q.E.D.
          </p>
        </BlogCallout>
      </BlogSection>

      {/* ==================== 02. Question 2 ==================== */}
      <BlogSection
        id="hw2-q2"
        num="02"
        title="Question 2 (50 pts)：二连杆平面机械臂雅可比、伪逆与奇异点"
        bridge="本题占全卷一半分数。给定两连杆平面机械臂的正运动学方程 x = L₁cosθ₁ + L₂cos(θ₁+θ₂)、y = L₁sinθ₁ + L₂sin(θ₁+θ₂)，以及 L₁ = L₂ = 1 m、θ₁ = 45°、θ₂ = 30°，依次完成：(1) 雅可比定义与维度；(2) 解析推导与数值计算；(3) Moore-Penrose 伪逆 J†；(4) 奇异构型分析（20 分）。"
      >
        <PrereqBox title="Q2 前置补课：正运动学三角公式、偏导数、链式法则与雅可比的物理含义">
          <p>
            <strong>1. 为什么末端坐标是 <M>{String.raw`x = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)`}</M>？</strong> 想象两条首尾相连的木棍平放在桌面上：第一根长度 <M>L_1</M>，与水平 <M>x</M> 轴夹角为 <M>{String.raw`\theta_1`}</M>，画直角三角形立得肘关节坐标为 <M>{String.raw`(L_1\cos\theta_1,\; L_1\sin\theta_1)`}</M>。第二根长度 <M>L_2</M>，它在第一根的基础上再多转了相对角度 <M>{String.raw`\theta_2`}</M>，因此它相对于水平 <M>x</M> 轴的<strong>总角度</strong>是 <M>{String.raw`\theta_1 + \theta_2`}</M>，它在两轴上的投影分别为 <M>{String.raw`L_2\cos(\theta_1+\theta_2)`}</M> 与 <M>{String.raw`L_2\sin(\theta_1+\theta_2)`}</M>。把两根连杆的投影相加，就得到末端点（手尖）坐标 <M>(x, y)</M>。
          </p>
          <p>
            <strong>2. 什么是偏导数（Partial Derivative） <M>{String.raw`\frac{\partial x}{\partial \theta_1}`}</M>？</strong> 当一个函数 <M>{String.raw`x(\theta_1, \theta_2)`}</M> 同时依赖两个变量时，对 <M>{String.raw`\theta_1`}</M> 求偏导的操作口诀只有一句话：<strong>把 <M>{String.raw`\theta_2`}</M> 彻底冻住当成普通数字（常数），只把 <M>{String.raw`\theta_1`}</M> 当成自变量按高中一元求导法求导</strong>。本题只会用到三条最基本的求导公式：
          </p>
          <MathBlock>{String.raw`\frac{d}{du}(\cos u) = -\sin u, \qquad \frac{d}{du}(\sin u) = \cos u, \qquad \frac{d}{d\theta}\big(f(u(\theta))\big) = f'(u)\cdot \frac{du}{d\theta}\;\text{（链式法则）}`}</MathBlock>
          <p>
            <strong>3. 什么是雅可比矩阵（Jacobian Matrix）？</strong> 对时间 <M>t</M> 求导并应用多元链式法则，末端速度 <M>{String.raw`(\dot x, \dot y)`}</M> 与关节角速度 <M>{String.raw`(\dot\theta_1, \dot\theta_2)`}</M> 满足线性关系：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix} \dot x \\ \dot y \end{bmatrix} = \begin{bmatrix} \dfrac{\partial x}{\partial \theta_1} & \dfrac{\partial x}{\partial \theta_2} \\[8pt] \dfrac{\partial y}{\partial \theta_1} & \dfrac{\partial y}{\partial \theta_2} \end{bmatrix} \begin{bmatrix} \dot\theta_1 \\ \dot\theta_2 \end{bmatrix} = J(\theta)\,\dot\theta`}</MathBlock>
          <p>
            可以把 <M>J(\theta)</M> 理解成当前姿态下的<strong>“速度变速箱”</strong>：左边输入关节电机转速 <M>{String.raw`\dot\theta`}</M>，经过矩阵 <M>J</M> 映射，右边输出机械臂手尖在平面上的移动速度 <M>{String.raw`\dot p = [\dot x, \dot y]^T`}</M>。
          </p>
        </PrereqBox>

        {/* Q2 Part (1) */}
        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (1) 雅可比矩阵的定义与维度</h3>
        </Prose>

        <ConceptCard term="雅可比矩阵（Jacobian Matrix）" english="Velocity Mapping Matrix">
          <p>
            在机器人运动学中，雅可比矩阵 <M>{String.raw`J(\theta)`}</M> 是末端执行器位姿向量 <M>{String.raw`p = f(\theta)`}</M> 对关节变量向量 <M>{String.raw`\theta`}</M> 的一阶偏导数矩阵，它建立了关节空间速度 <M>{String.raw`\dot\theta`}</M> 到任务空间（工作空间）末端速度 <M>{String.raw`\dot p`}</M> 的线性映射 <M>{String.raw`\dot p = J(\theta)\dot\theta`}</M>。
          </p>
          <p>
            <strong>维度判定规则：行数 = 末端输出坐标个数，列数 = 关节输入变量个数。</strong> 本题末端位置有 2 个输出分量 <M>(x, y)</M>，机械臂有 2 个关节输入 <M>{String.raw`(\theta_1, \theta_2)`}</M>，因此雅可比矩阵 <M>J</M> 的维度为 <strong><M>{String.raw`2 \times 2`}</M></strong>。
          </p>
        </ConceptCard>

        {/* Q2 Part (2) */}
        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (2) 逐步求偏导并代入数值</h3>
        </Prose>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '计算第 (1,1) 元：∂x/∂θ₁（冻结 θ₂）',
                body: (
                  <>
                    <p>
                      回忆 <M>{String.raw`x = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)`}</M>。把 <M>{String.raw`\theta_2`}</M> 当常数，令 <M>{String.raw`u = \theta_1+\theta_2`}</M>，则 <M>{String.raw`\frac{\partial u}{\partial \theta_1} = 1 + 0 = 1`}</M>：
                    </p>
                    <MathBlock>{String.raw`J_{11} = \frac{\partial x}{\partial \theta_1} = L_1(-\sin\theta_1) + L_2(-\sin(\theta_1+\theta_2))\cdot 1 = -L_1\sin\theta_1 - L_2\sin(\theta_1+\theta_2)`}</MathBlock>
                  </>
                ),
              },
              {
                title: '计算第 (1,2) 元：∂x/∂θ₂（冻结 θ₁）',
                body: (
                  <>
                    <p>
                      把 <M>{String.raw`\theta_1`}</M> 当常数，因此第一项 <M>{String.raw`L_1\cos\theta_1`}</M> 整体是常数，求导直接为 0；对第二项有 <M>{String.raw`\frac{\partial (\theta_1+\theta_2)}{\partial \theta_2} = 0 + 1 = 1`}</M>：
                    </p>
                    <MathBlock>{String.raw`J_{12} = \frac{\partial x}{\partial \theta_2} = 0 + L_2(-\sin(\theta_1+\theta_2))\cdot 1 = -L_2\sin(\theta_1+\theta_2)`}</MathBlock>
                  </>
                ),
              },
              {
                title: '计算第 (2,1) 元与第 (2,2) 元：∂y/∂θ₁ 与 ∂y/∂θ₂',
                body: (
                  <>
                    <p>
                      对 <M>{String.raw`y = L_1\sin\theta_1 + L_2\sin(\theta_1+\theta_2)`}</M> 重复同样操作，使用 <M>{String.raw`(\sin u)' = \cos u`}</M>：
                    </p>
                    <MathBlock>{String.raw`J_{21} = \frac{\partial y}{\partial \theta_1} = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)`}</MathBlock>
                    <MathBlock>{String.raw`J_{22} = \frac{\partial y}{\partial \theta_2} = 0 + L_2\cos(\theta_1+\theta_2) = L_2\cos(\theta_1+\theta_2)`}</MathBlock>
                    <p>
                      拼装成完整的解析雅可比矩阵：
                    </p>
                    <MathBlock>{String.raw`J(\theta_1,\theta_2) = \begin{bmatrix} -L_1\sin\theta_1 - L_2\sin(\theta_1+\theta_2) & -L_2\sin(\theta_1+\theta_2) \\ L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2) & L_2\cos(\theta_1+\theta_2) \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '代入题目给定参数计算数值矩阵',
                body: (
                  <>
                    <p>
                      已知 <M>{String.raw`L_1 = L_2 = 1\text{ m}`}</M>，<M>{String.raw`\theta_1 = 45^\circ`}</M>，<M>{String.raw`\theta_2 = 30^\circ`}</M>，因此 <M>{String.raw`\theta_1 + \theta_2 = 75^\circ`}</M>。先算出三个三角函数值（保留 6 位用于中间运算，最终保留 4 位小数）：
                    </p>
                    <MathBlock>{String.raw`\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2} \approx 0.707107`}</MathBlock>
                    <MathBlock>{String.raw`\sin 75^\circ = \frac{\sqrt{6}+\sqrt{2}}{4} \approx 0.965926, \qquad \cos 75^\circ = \frac{\sqrt{6}-\sqrt{2}}{4} \approx 0.258819`}</MathBlock>
                    <p>
                      逐项代入四个位置：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        <M>{String.raw`J_{11} = -\sin 45^\circ - \sin 75^\circ = -0.707107 - 0.965926 = -1.673033 \approx -1.6730`}</M>
                      </li>
                      <li>
                        <M>{String.raw`J_{12} = -\sin 75^\circ = -0.965926 \approx -0.9659`}</M>
                      </li>
                      <li>
                        <M>{String.raw`J_{21} = \cos 45^\circ + \cos 75^\circ = 0.707107 + 0.258819 = 0.965926 \approx 0.9659`}</M>
                      </li>
                      <li>
                        <M>{String.raw`J_{22} = \cos 75^\circ = 0.258819 \approx 0.2588`}</M>
                      </li>
                    </ul>
                    <MathBlock>{String.raw`J = \begin{bmatrix} -\sin 45^\circ - \sin 75^\circ & -\sin 75^\circ \\ \cos 45^\circ + \cos 75^\circ & \cos 75^\circ \end{bmatrix} \approx \begin{bmatrix} -1.6730 & -0.9659 \\ 0.9659 & 0.2588 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW 实操：DEG 模式检查 + 矩阵求行列式与逆矩阵">
          <ol className="flex flex-col gap-1.5 pl-4 text-body list-decimal">
            <li>
              <strong>先确认角度制为 DEG：</strong> 按 <code>SETTINGS</code> → <code>Calc Settings</code> → <code>Angle Unit</code> → 选 <code>Degree (D)</code> 并按 <code>OK</code>（屏幕顶部出现 <code>D</code> 标志，避免误用弧度算出错误数值）。
            </li>
            <li>
              <strong>录入矩阵 <M>J</M>：</strong> 按 <code>HOME</code> → 选 <code>Matrix</code> 模式 → <code>OK</code> → 按 <code>TOOLS</code> 选 <code>MatA</code> → 定义 2 行 2 列，直接输入三角表达式 <code>-sin(45)-sin(75)</code>、<code>-sin(75)</code>、<code>cos(45)+cos(75)</code>、<code>cos(75)</code>（比手输小数精度更高），按 <code>OK</code> 保存。
            </li>
            <li>
              <strong>一键求行列式与逆矩阵：</strong> 回到计算界面，按 <code>CATALOG</code> → <code>Matrix</code> → <code>Matrix Calc</code> → <code>Determinant</code>，再通过 <code>CATALOG</code> 插入 <code>MatA</code>，按 <code>EXE</code> 可直接看到 <code>0.5</code>；输入 <code>MatA</code> 后按 <code>x⁻¹</code> 键按 <code>EXE</code> 即得 <M>{String.raw`J^{-1}`}</M>。
            </li>
            <li>
              <strong>根式转小数：</strong> 若结果以带根号分数形式显示，按 <code>FORMAT</code> → 选 <code>Decimal</code> 即可直接读取 4 位小数。
            </li>
          </ol>
        </BlogCallout>

        {/* Q2 Part (3) */}
        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (3) Moore-Penrose 伪逆 <M>{String.raw`J^\dagger`}</M> 的计算与验证</h3>
        </Prose>

        <TheoremCard
          title="Moore-Penrose 伪逆（Pseudoinverse）的四条定义方程"
          formula={String.raw`\begin{aligned} &\text{(1)}\; J J^\dagger J = J, \qquad &\text{(2)}\; J^\dagger J J^\dagger = J^\dagger, \\ &\text{(3)}\; (J J^\dagger)^T = J J^\dagger, \qquad &\text{(4)}\; (J^\dagger J)^T = J^\dagger J \end{aligned}`}
          note={
            <>
              伪逆把普通矩阵的“逆”推广到了任意维度、甚至不可逆的矩阵上（对复矩阵把转置 <M>T</M> 换成共轭转置 <M>*</M>）。而有一个极其关键的特例：<strong>只要矩阵 <M>J</M> 是方阵且可逆（<M>{String.raw`\det(J)\neq 0`}</M>），它的 Moore-Penrose 伪逆就恰好等于普通逆矩阵 <M>{String.raw`J^\dagger = J^{-1}`}</M></strong>。
            </>
          }
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '先求 det(J)，证明 J 可逆（并顺手为第 (4) 问铺路）',
                body: (
                  <>
                    <p>
                      对 <M>{String.raw`2\times 2`}</M> 矩阵 <M>{String.raw`\begin{bmatrix}a & b\\ c & d\end{bmatrix}`}</M>，行列式公式为 <M>{String.raw`ad - bc`}</M>。代入解析形式的 <M>J</M> 并把括号全部展开：
                    </p>
                    <MathBlock>{String.raw`\begin{aligned}
\det(J) &= \big(-L_1\sin\theta_1 - L_2\sin(\theta_1+\theta_2)\big)\big(L_2\cos(\theta_1+\theta_2)\big) \\
&\quad - \big(-L_2\sin(\theta_1+\theta_2)\big)\big(L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)\big) \\
&= -L_1 L_2\sin\theta_1\cos(\theta_1+\theta_2) - L_2^2\sin(\theta_1+\theta_2)\cos(\theta_1+\theta_2) \\
&\quad + L_1 L_2\sin(\theta_1+\theta_2)\cos\theta_1 + L_2^2\sin(\theta_1+\theta_2)\cos(\theta_1+\theta_2)
\end{aligned}`}</MathBlock>
                    <p>
                      注意两个含 <M>{String.raw`L_2^2`}</M> 的交叉项一负一正，<strong>精确抵消</strong>！剩下的两项提取公因式 <M>{String.raw`L_1 L_2`}</M>，再用高中三角差角公式 <M>{String.raw`\sin A\cos B - \cos A\sin B = \sin(A - B)`}</M>（这里 <M>{String.raw`A = \theta_1+\theta_2,\; B = \theta_1`}</M>）：
                    </p>
                    <MathBlock>{String.raw`\det(J) = L_1 L_2\big(\sin(\theta_1+\theta_2)\cos\theta_1 - \cos(\theta_1+\theta_2)\sin\theta_1\big) = L_1 L_2 \sin\big((\theta_1+\theta_2)-\theta_1\big) = L_1 L_2 \sin\theta_2`}</MathBlock>
                    <p>
                      代入题目数值：<M>{String.raw`\det(J) = 1 \times 1 \times \sin 30^\circ = 0.5 \neq 0`}</M>。因为 <M>J</M> 是 <M>{String.raw`2\times 2`}</M> 方阵且行列式非零，所以 <M>J</M> 满秩可逆，故 <M>{String.raw`J^\dagger = J^{-1}`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: '套用 2×2 矩阵求逆公式算出 J† = J⁻¹',
                body: (
                  <>
                    <p>
                      对可逆 <M>{String.raw`2\times 2`}</M> 矩阵，逆矩阵公式为“主对角线互换、副对角线变号、再除以行列式”：
                      <M>{String.raw`\begin{bmatrix}a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad-bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix}`}</M>。代入 <M>{String.raw`\frac{1}{\det(J)} = \frac{1}{0.5} = 2`}</M>：
                    </p>
                    <MathBlock>{String.raw`J^\dagger = J^{-1} = \frac{1}{0.5}\begin{bmatrix} \cos 75^\circ & \sin 75^\circ \\ -(\cos 45^\circ + \cos 75^\circ) & -(\sin 45^\circ + \sin 75^\circ) \end{bmatrix}`}</MathBlock>
                    <p>
                      将前面保留 6 位精度的值乘以 2：
                    </p>
                    <MathBlock>{String.raw`J^\dagger = 2\begin{bmatrix} 0.258819 & 0.965926 \\ -0.965926 & -1.673033 \end{bmatrix} \approx \begin{bmatrix} 0.5176 & 1.9319 \\ -1.9319 & -3.3461 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '逐条验证四条 Moore-Penrose 条件',
                body: (
                  <>
                    <p>
                      在考卷上把四条等式逐行写出来，能确保拿到完整步骤分（因为 <M>{String.raw`J J^{-1} = J^{-1} J = I_2`}</M>）：
                    </p>
                    <ul className="qi-arrow-list">
                      <li><M>{String.raw`J J^\dagger J = J (J^{-1} J) = J I_2 = J`}</M>（满足条件 1）</li>
                      <li><M>{String.raw`J^\dagger J J^\dagger = (J^{-1} J) J^{-1} = I_2 J^{-1} = J^\dagger`}</M>（满足条件 2）</li>
                      <li><M>{String.raw`(J J^\dagger)^T = I_2^T = I_2 = J J^\dagger`}</M>（对称，满足条件 3）</li>
                      <li><M>{String.raw`(J^\dagger J)^T = I_2^T = I_2 = J^\dagger J`}</M>（对称，满足条件 4）</li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </div>

        <CompareDuo
          leftLabel="考场延伸：若变成 3 连杆平面机械臂（2×3 胖矩阵）"
          rightLabel="考场延伸：若输出维度高于关节数（m×n 高矩阵）"
          left={
            <>
              <p>
                当 <M>J</M> 行满秩（<M>{String.raw`m < n`}</M>，冗余机械臂，如 3 个关节控制平面 <M>(x,y)</M> 位置）时，<M>J</M> 不是方阵，没有普通逆，使用<strong>右伪逆</strong>：
              </p>
              <MathBlock>{String.raw`J^\dagger = J^T(J J^T)^{-1}`}</MathBlock>
              <p>它给出满足 <M>{String.raw`J\dot\theta = \dot p`}</M> 的最小范数关节速度解。</p>
            </>
          }
          right={
            <>
              <p>
                当 <M>J</M> 列满秩（<M>{String.raw`m > n`}</M>，欠驱动情形）时，使用<strong>左伪逆</strong>：
              </p>
              <MathBlock>{String.raw`J^\dagger = (J^T J)^{-1} J^T`}</MathBlock>
              <p>它给出使误差 <M>{String.raw`\|J\dot\theta - \dot p\|_2`}</M> 最小的最小二乘解。</p>
            </>
          }
        />

        {/* Q2 Part (4) */}
        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (4) 奇异点分析 · Singularity Analysis (20 pts)</h3>
        </Prose>

        <ConceptCard term="什么是运动学奇异点（Kinematic Singularity）？" english="det(J) = 0 ⇔ Rank Loss">
          <p>
            从代数上看，方阵 <M>J</M> 发生<strong>奇异（singular）</strong>意味着 <M>{String.raw`\det(J) = 0`}</M>（不可逆、秩下降 <M>{String.raw`\operatorname{rank}(J) < 2`}</M>）。从线性代数几何看，<M>{String.raw`\dot p = J\dot\theta = \dot\theta_1\, j_1 + \dot\theta_2\, j_2`}</M> 是 <M>J</M> 的两列向量 <M>{String.raw`j_1, j_2`}</M> 的线性组合。一旦 <M>{String.raw`\det(J) = 0`}</M>，两列向量变成<strong>共线（平行）</strong>，无论两个电机怎么转动，手尖的瞬时速度都被锁死在同一条直线上，机械臂瞬间丧失了垂直于该直线方向的运动能力。
          </p>
        </ConceptCard>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '令 det(J) = 0，解出所有奇异构型',
                body: (
                  <>
                    <p>
                      由第 (3) 问已推导的精确行列式公式：
                    </p>
                    <MathBlock>{String.raw`\det(J) = L_1 L_2 \sin\theta_2 = 0`}</MathBlock>
                    <p>
                      因为连杆长度 <M>{String.raw`L_1 > 0,\; L_2 > 0`}</M>，所以上述方程等价于：
                    </p>
                    <MathBlock>{String.raw`\sin\theta_2 = 0 \iff \theta_2 = k\pi \quad (k \in \mathbb{Z})`}</MathBlock>
                    <p>
                      在一个整周 <M>{String.raw`[0, 2\pi)`}</M> 内，对应两种典型的物理构型（且<strong>与 <M>{String.raw`\theta_1`}</M> 取值无关</strong>）：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        <strong>完全伸直（Fully extended，<M>{String.raw`\theta_2 = 0`}</M>）：</strong> 两根连杆共线同向，末端位于工作空间最外边界圆 <M>{String.raw`r = L_1 + L_2`}</M> 上。
                      </li>
                      <li>
                        <strong>完全折回（Fully folded / retracted，<M>{String.raw`\theta_2 = \pi`}</M>）：</strong> 第二根连杆紧贴第一根折返，末端位于工作空间最内边界圆 <M>{String.raw`r = |L_1 - L_2|`}</M> 上（当 <M>{String.raw`L_1 = L_2`}</M> 时，末端刚好回到基座原点 <M>(0,0)</M>）。
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: '用列向量直接验证：到底丢失了哪个方向的自由度？',
                body: (
                  <>
                    <p>
                      把 <M>{String.raw`\theta_2 = 0`}</M> 代入 <M>J</M>，看看两列向量长什么样：
                    </p>
                    <MathBlock>{String.raw`J(\theta_1, 0) = \begin{bmatrix} -(L_1+L_2)\sin\theta_1 & -L_2\sin\theta_1 \\ (L_1+L_2)\cos\theta_1 & L_2\cos\theta_1 \end{bmatrix} = \begin{bmatrix} (L_1+L_2)\,\hat t & L_2\,\hat t \end{bmatrix}`}</MathBlock>
                    <p>
                      其中 <M>{String.raw`\hat t = [-\sin\theta_1,\; \cos\theta_1]^T`}</M> 是垂直于机械臂的<strong>切向单位向量</strong>。两列完全平行于 <M>{String.raw`\hat t`}</M>，没有任何分量沿着机械臂所在的<strong>径向单位向量</strong> <M>{String.raw`\hat r = [\cos\theta_1,\; \sin\theta_1]^T`}</M>（注意 <M>{String.raw`\hat r \cdot \hat t = 0`}</M>）。
                    </p>
                    <p>
                      同理，把 <M>{String.raw`\theta_2 = \pi`}</M>（此时 <M>{String.raw`\sin(\theta_1+\pi)=-\sin\theta_1,\; \cos(\theta_1+\pi)=-\cos\theta_1`}</M>）代入：
                    </p>
                    <MathBlock>{String.raw`J(\theta_1, \pi) = \begin{bmatrix} -(L_1-L_2)\sin\theta_1 & L_2\sin\theta_1 \\ (L_1-L_2)\cos\theta_1 & -L_2\cos\theta_1 \end{bmatrix} = \begin{bmatrix} (L_1-L_2)\,\hat t & -L_2\,\hat t \end{bmatrix}`}</MathBlock>
                    <p>
                      两列依然全部落在切向 <M>{String.raw`\hat t`}</M> 上（当 <M>{String.raw`L_1 = L_2`}</M> 时，第 1 列甚至直接退化为零向量）。
                    </p>
                  </>
                ),
              },
              {
                title: '总结物理与控制后果（20 分满分要点）',
                body: (
                  <ul className="qi-arrow-list">
                    <li>
                      <strong>自由度丧失（Loss of DOF）：</strong> 矩阵秩从 2 降为 1（<M>{String.raw`\operatorname{rank}(J) = 1 < 2`}</M>），末端失去 1 个瞬时平移自由度——它<strong>无法产生沿机械臂径向（radial direction，即连杆延长线方向）的瞬时非零速度</strong>，只能沿垂直于连杆的切线方向瞬时移动。直观理解：手臂已经完全伸直时，不可能再往外伸长一毫米，也不可能不先弯曲关节就直接沿直线缩回。
                    </li>
                    <li>
                      <strong>逆运动学失效与关节速度爆炸：</strong> 在奇异点处 <M>{String.raw`J^{-1}`}</M> 不存在；在奇异点附近（<M>{String.raw`\theta_2 \to 0`}</M> 或 <M>{String.raw`\pi`}</M>），因为逆矩阵前面带有因子 <M>{String.raw`\frac{1}{\det(J)} = \frac{1}{L_1 L_2 \sin\theta_2} \to \infty`}</M>，哪怕只要求末端沿径向移动极小的速度，控制器通过 <M>{String.raw`\dot\theta = J^{-1}\dot p`}</M> 算出的所需关节角速度也会趋近无穷大，触发执行器饱和与系统失稳。
                    </li>
                  </ul>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="pitfall" title="Q2(4) 两个易混淆的表述陷阱">
          <ul className="qi-arrow-list">
            <li>
              <strong>切勿把“径向”和“切向”说反：</strong> 伸直手臂时，你可以轻松左右挥动（切向可动），但无法沿手臂轴线向外伸长（径向失能）。部分参考资料在口语化描述奇异点时容易把方向表述含糊；答题时明确写出“loses the ability to generate instantaneous velocity along the <strong>radial direction</strong> (along the line of the links), while motion remains possible only along the <strong>tangential direction</strong> (perpendicular to the arm)”，并附上列向量 <M>{String.raw`\hat t = [-\sin\theta_1,\cos\theta_1]^T`}</M> 的代数证明，最严谨也最容易拿满 20 分。
            </li>
            <li>
              <strong>不要漏掉 <M>{String.raw`\theta_2 = \pi`}</M>：</strong> 解 <M>{String.raw`\sin\theta_2 = 0`}</M> 时，只写 <M>{String.raw`\theta_2 = 0`}</M> 会漏掉“完全折回”构型；完整写法是 <M>{String.raw`\theta_2 = k\pi\;(k\in\mathbb{Z})`}</M>，即 <M>{String.raw`\theta_2 = 0`}</M>（fully extended）与 <M>{String.raw`\theta_2 = \pi`}</M>（fully folded）。
            </li>
          </ul>
        </BlogCallout>

        <BlogCallout kind="template" title="Q2 英文考场作答模板">
          <p>
            <strong>(1) Definition & Dimensions:</strong> The Jacobian matrix <M>{String.raw`J(\theta) = \frac{\partial p}{\partial \theta}`}</M> maps joint velocities <M>{String.raw`\dot\theta = [\dot\theta_1, \dot\theta_2]^T`}</M> to end-effector linear velocities <M>{String.raw`\dot p = [\dot x, \dot y]^T`}</M> via <M>{String.raw`\dot p = J(\theta)\dot\theta`}</M>. Since there are 2 task-space outputs <M>(x,y)</M> and 2 joint inputs <M>{String.raw`(\theta_1,\theta_2)`}</M>, <M>J</M> is a <M>{String.raw`2\times 2`}</M> matrix.
          </p>
          <p>
            <strong>(2)–(3) Computation & Pseudoinverse:</strong> Computing partial derivatives yields <M>{String.raw`J = \begin{bmatrix}-L_1 s_1 - L_2 s_{12} & -L_2 s_{12}\\ L_1 c_1 + L_2 c_{12} & L_2 c_{12}\end{bmatrix}`}</M>, and at <M>{String.raw`L_1=L_2=1,\;\theta_1=45^\circ,\;\theta_2=30^\circ`}</M>, <M>{String.raw`J \approx \begin{bmatrix}-1.6730 & -0.9659\\ 0.9659 & 0.2588\end{bmatrix}`}</M>. Since <M>{String.raw`\det(J) = L_1 L_2 \sin\theta_2 = 0.5 \neq 0`}</M>, <M>J</M> is square and nonsingular, so its Moore-Penrose pseudoinverse equals its inverse: <M>{String.raw`J^\dagger = J^{-1} \approx \begin{bmatrix}0.5176 & 1.9319\\ -1.9319 & -3.3461\end{bmatrix}`}</M>, which satisfies all four Moore-Penrose conditions.
          </p>
          <p>
            <strong>(4) Singularities:</strong> Singularities occur when <M>{String.raw`\det(J) = L_1 L_2 \sin\theta_2 = 0 \iff \theta_2 = k\pi\;(k\in\mathbb{Z})`}</M>, corresponding to the fully extended (<M>{String.raw`\theta_2 = 0`}</M>) and fully folded (<M>{String.raw`\theta_2 = \pi`}</M>) configurations, independent of <M>{String.raw`\theta_1`}</M>. At these configurations, the columns of <M>J</M> become collinear along the tangential vector <M>{String.raw`[-\sin\theta_1, \cos\theta_1]^T`}</M>, reducing <M>{String.raw`\operatorname{rank}(J)`}</M> from 2 to 1. Consequently, the manipulator loses one instantaneous degree of freedom—it cannot produce instantaneous motion along the radial direction (along the links)—and near singularities <M>{String.raw`J^{-1} \propto 1/\sin\theta_2`}</M> blows up, demanding unbounded joint velocities for finite radial end-effector velocities.
          </p>
        </BlogCallout>
      </BlogSection>

      {/* ==================== 03. Question 3 ==================== */}
      <BlogSection
        id="hw2-q3"
        num="03"
        title="Question 3 (20 pts)：单自由度机械臂动力学建模（牛顿–欧拉与拉格朗日）"
        bridge="原题要求：一根质量为 m、长度为 L 的均匀刚性连杆，一端通过无摩擦转动关节固定在基座 O，与水平方向夹角为 θ，质心转动惯量为 I_c = (1/12)mL²，重力加速度 g 竖直向下。请分别使用 (1) 牛顿–欧拉法（10 分）和 (2) 拉格朗日法（10 分）推导运动方程（即关节力矩 τ 与 θ, θ̇, θ̈ 的关系）。"
      >
        <PrereqBox title="Q3 前置补课：动力学在求什么？转动惯量、质心速度与三维叉乘速查">
          <p>
            <strong>1. 动力学（Dynamics）回答什么问题？</strong> 运动学只关心“位置和速度长什么样”，不问重量和力；动力学则回答：<strong>为了让这根有质量的杆在角度 <M>{String.raw`\theta`}</M> 处以角速度 <M>{String.raw`\dot\theta`}</M>、角加速度 <M>{String.raw`\ddot\theta`}</M> 运动，关节电机必须输出多大的力矩 <M>{String.raw`\tau`}</M>？</strong>
          </p>
          <p>
            <strong>2. 三个物理量直觉：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>角速度 <M>{String.raw`\dot\theta = \frac{d\theta}{dt}`}</M> 与角加速度 <M>{String.raw`\ddot\theta = \frac{d^2\theta}{dt^2}`}</M>：</strong> 分别表示杆转动得多快、以及转速变化得多快。
            </li>
            <li>
              <strong>质心（Center of Mass, COM）：</strong> 因为杆是均匀的，质量中心在正中点，距离关节 <M>O</M> 为 <M>{String.raw`L/2`}</M>。当杆以角速度 <M>{String.raw`\dot\theta`}</M> 绕 <M>O</M> 转动时，质心沿圆周运动的线速度大小就是 <M>{String.raw`v_c = \frac{L}{2}\dot\theta`}</M>。
            </li>
            <li>
              <strong>转动惯量 <M>{String.raw`I_c = \frac{1}{12}mL^2`}</M>：</strong> 可以把它理解为<strong>“旋转版的质量”</strong>。平动时质量 <M>m</M> 越大越难推（<M>F=ma</M>）；转动时转动惯量 <M>I</M> 越大越难拧动（<M>{String.raw`N=I\ddot\theta`}</M>）。题中给的 <M>{String.raw`I_c = \frac{1}{12}mL^2`}</M> 是绕<strong>质心</strong>转动的惯量。
            </li>
          </ul>
          <p>
            <strong>3. 三维右手叉乘（Cross Product）速查：</strong> 牛顿–欧拉法会用到几个极简单的单位向量叉乘（沿 <M>{String.raw`x_1, y_1, z_1`}</M> 记单位向量 <M>{String.raw`\hat i, \hat j, \hat k`}</M>），记住循环顺序 <M>{String.raw`\hat i \to \hat j \to \hat k \to \hat i`}</M>（顺向得正，逆向得负，自己叉乘自己得零）：
          </p>
          <MathBlock>{String.raw`\hat k \times \hat i = \hat j, \qquad \hat k \times \hat j = -\hat i, \qquad \hat i \times \hat j = \hat k, \qquad \hat i \times \hat i = \hat k \times \hat k = 0`}</MathBlock>
        </PrereqBox>

        <CompareDuo
          leftLabel="流派一：牛顿–欧拉法（Newton-Euler）"
          rightLabel="流派二：拉格朗日法（Lagrangian）"
          left={
            <>
              <p><strong>核心思想：</strong> 逐个物体列出矢量牛顿第二定律 <M>{String.raw`F = m a_c`}</M> 与欧拉转动方程 <M>{String.raw`N = I\dot\omega + \omega\times(I\omega)`}</M>。</p>
              <p><strong>特点：</strong> 先从基座往末端递推算加速度（Forward），再从末端往基座反推力与力矩（Backward）。步骤偏长，但能同时算出关节轴承承受的内力。</p>
            </>
          }
          right={
            <>
              <p><strong>核心思想：</strong> 不画受力分析图，只写两个标量能量——动能 <M>T</M> 与势能 <M>V</M>，构造 <M>{String.raw`\mathcal{L} = T - V`}</M> 并套用欧拉–拉格朗日求导公式。</p>
              <p><strong>特点：</strong> 全程标量运算，完全不需要处理坐标系旋转与叉乘，推导极短且不易出符号错误。</p>
            </>
          }
        />

        {/* Q3 Part (1): Newton-Euler */}
        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (1) 牛顿–欧拉法推导 · Newton-Euler Formulation (10 pts)</h3>
        </Prose>

        <TheoremCard
          title="单连杆牛顿–欧拉递推方程组（定义在连杆坐标系 {1} 中）"
          formula={String.raw`\begin{aligned}
\text{Forward:}\quad & {}^1\dot v_{C_1} = {}^1\dot v_1 + {}^1\dot\omega_1\times {}^1r_{C_1} + {}^1\omega_1\times({}^1\omega_1\times {}^1r_{C_1}) \\
& {}^1F_1 = m\,{}^1\dot v_{C_1}, \qquad {}^1N_1 = {}^1I_1\,{}^1\dot\omega_1 + {}^1\omega_1\times({}^1I_1\,{}^1\omega_1) \\[4pt]
\text{Backward:}\quad & {}^1f_1 = {}^1F_1, \qquad {}^1n_1 = {}^1N_1 + {}^1r_{C_1}\times {}^1F_1, \qquad \tau_1 = {}^1n_1^T\,{}^1\hat z_1
\end{aligned}`}
          note="左上标 1 表示向量均在随连杆一起转动的坐标系 {1} 中表达；末端无外载，故连杆 2 传回的力与力矩均为零。"
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '建立坐标系 {0}、{1} 与旋转矩阵 ¹R₀',
                body: (
                  <>
                    <p>
                      固定基座坐标系 <M>{String.raw`\{0\}`}</M> 原点在关节 <M>O</M>：<M>x_0</M> 水平向右，<M>y_0</M> 竖直向上，<M>z_0</M> 垂直纸面向外。固连在杆上的坐标系 <M>{String.raw`\{1\}`}</M> 原点也在关节 <M>O</M>：<M>x_1</M> 沿杆指向末端，<M>y_1</M> 在平面内垂直于杆指向 <M>{String.raw`\theta`}</M> 增大方向，<M>{String.raw`z_1 = z_0`}</M>。
                    </p>
                    <p>
                      坐标系 <M>{String.raw`\{1\}`}</M> 相对 <M>{String.raw`\{0\}`}</M> 绕 <M>z</M> 轴旋转了 <M>{String.raw`\theta`}</M>，因此从 <M>{String.raw`\{0\}`}</M> 投影到 <M>{String.raw`\{1\}`}</M> 的旋转矩阵是 <M>{String.raw`{}^0R_1`}</M> 的转置：
                    </p>
                    <MathBlock>{String.raw`{}^0R_1 = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} \implies {}^1R_0 = ({}^0R_1)^T = \begin{bmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                    <p>
                      质心在坐标系 <M>{String.raw`\{1\}`}</M> 中的位置向量始终不变：<M>{String.raw`{}^1r_{C_1} = \begin{bmatrix} L/2 & 0 & 0 \end{bmatrix}^T`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: '前向递推（一）：用等价向上加速度纳入重力，求 ¹ω₁、¹ω̇₁、¹v̇₁',
                body: (
                  <>
                    <p>
                      基座静止不转，故 <M>{String.raw`{}^0\omega_0 = {}^0\dot\omega_0 = [0,0,0]^T`}</M>。在机器人牛顿–欧拉算法中，为了自动把所有连杆的重力纳入计算，标准技巧是利用爱因斯坦等效原理：<strong>“向下的重力加速度 <M>-g</M>”完全等价于“给整个基座一个向上的虚拟加速度 <M>{String.raw`{}^0\dot v_0 = [0, g, 0]^T`}</M>”</strong>（就像站在以加速度 <M>g</M> 向上加速的电梯里感受到向下压的重力一样）。
                    </p>
                    <p>
                      由此直接写出连杆 1 的角速度、角加速度（均沿 <M>z_1</M> 轴）：
                    </p>
                    <MathBlock>{String.raw`{}^1\omega_1 = \begin{bmatrix} 0 \\ 0 \\ \dot\theta \end{bmatrix}, \qquad {}^1\dot\omega_1 = \begin{bmatrix} 0 \\ 0 \\ \ddot\theta \end{bmatrix}`}</MathBlock>
                    <p>
                      因为 <M>{String.raw`\{1\}`}</M> 与 <M>{String.raw`\{0\}`}</M> 原点重合（位移向量 <M>{String.raw`{}^0P_1 = 0`}</M>），只需把基座虚拟加速度 <M>{String.raw`{}^0\dot v_0`}</M> 旋进坐标系 <M>{String.raw`\{1\}`}</M>：
                    </p>
                    <MathBlock>{String.raw`{}^1\dot v_1 = {}^1R_0\,{}^0\dot v_0 = \begin{bmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 \\ g \\ 0 \end{bmatrix} = \begin{bmatrix} g\sin\theta \\ g\cos\theta \\ 0 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '前向递推（二）：逐项展开质心加速度 ¹v̇_{C₁} 与合力 ¹F₁',
                body: (
                  <>
                    <p>
                      把 <M>{String.raw`{}^1\dot v_{C_1} = {}^1\dot v_1 + {}^1\dot\omega_1\times {}^1r_{C_1} + {}^1\omega_1\times({}^1\omega_1\times {}^1r_{C_1})`}</M> 的两项叉乘逐一算出：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        <strong>切向加速度：</strong>
                        <M>{String.raw`{}^1\dot\omega_1 \times {}^1r_{C_1} = \begin{bmatrix}0\\ 0\\ \ddot\theta\end{bmatrix} \times \begin{bmatrix}L/2\\ 0\\ 0\end{bmatrix} = \ddot\theta\frac{L}{2}(\hat k\times\hat i) = \begin{bmatrix}0\\ \frac{L}{2}\ddot\theta\\ 0\end{bmatrix}`}</M>
                      </li>
                      <li>
                        <strong>向心加速度：</strong> 先算内层 <M>{String.raw`{}^1\omega_1 \times {}^1r_{C_1} = \begin{bmatrix}0\\ \frac{L}{2}\dot\theta\\ 0\end{bmatrix}`}</M>，再与 <M>{String.raw`{}^1\omega_1`}</M> 叉乘：
                        <M>{String.raw`{}^1\omega_1 \times \begin{bmatrix}0\\ \frac{L}{2}\dot\theta\\ 0\end{bmatrix} = \frac{L}{2}\dot\theta^2(\hat k\times\hat j) = \begin{bmatrix}-\frac{L}{2}\dot\theta^2\\ 0\\ 0\end{bmatrix}`}</M>（负号表示指向关节圆心）。
                      </li>
                    </ul>
                    <p>
                      三项相加得到质心总加速度，再乘以质量 <M>m</M> 得惯性合力 <M>{String.raw`{}^1F_1`}</M>：
                    </p>
                    <MathBlock>{String.raw`{}^1\dot v_{C_1} = \begin{bmatrix} g\sin\theta - \dfrac{L}{2}\dot\theta^2 \\[6pt] g\cos\theta + \dfrac{L}{2}\ddot\theta \\[6pt] 0 \end{bmatrix}, \qquad {}^1F_1 = m\,{}^1\dot v_{C_1} = \begin{bmatrix} mg\sin\theta - m\dfrac{L}{2}\dot\theta^2 \\[6pt] mg\cos\theta + m\dfrac{L}{2}\ddot\theta \\[6pt] 0 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '前向递推（三）：计算绕质心的合力矩 ¹N₁',
                body: (
                  <>
                    <p>
                      连杆沿 <M>x_1, y_1, z_1</M> 对称，惯性张量 <M>{String.raw`{}^1I_1 = \operatorname{diag}(I_{xx}, I_{yy}, I_c)`}</M> 是对角矩阵，其中 <M>{String.raw`I_c = \frac{1}{12}mL^2`}</M>。于是 <M>{String.raw`{}^1I_1\,{}^1\omega_1 = [0,\; 0,\; I_c\dot\theta]^T`}</M>，它与 <M>{String.raw`{}^1\omega_1 = [0,\; 0,\; \dot\theta]^T`}</M> 同沿 <M>{String.raw`\hat k`}</M> 平行，故交叉项恒为零：
                    </p>
                    <MathBlock>{String.raw`{}^1\omega_1 \times ({}^1I_1\,{}^1\omega_1) = \begin{bmatrix}0\\ 0\\ \dot\theta\end{bmatrix} \times \begin{bmatrix}0\\ 0\\ I_c\dot\theta\end{bmatrix} = \begin{bmatrix}0\\ 0\\ 0\end{bmatrix}`}</MathBlock>
                    <p>
                      从而欧拉方程简化为：
                    </p>
                    <MathBlock>{String.raw`{}^1N_1 = {}^1I_1\,{}^1\dot\omega_1 + 0 = \begin{bmatrix} 0 \\ 0 \\ \frac{1}{12}mL^2\ddot\theta \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '后向递推：计算力臂叉乘 ¹r_{C₁} × ¹F₁ 并合并得到电机力矩 τ₁',
                body: (
                  <>
                    <p>
                      末端悬空无外力外矩，因此关节传给连杆的力与力矩满足 <M>{String.raw`{}^1f_1 = {}^1F_1`}</M> 和 <M>{String.raw`{}^1n_1 = {}^1N_1 + {}^1r_{C_1} \times {}^1F_1`}</M>。逐项计算力臂叉乘（记住 <M>{String.raw`\hat i\times\hat i = 0,\; \hat i\times\hat j = \hat k`}</M>）：
                    </p>
                    <MathBlock>{String.raw`{}^1r_{C_1} \times {}^1F_1 = \begin{bmatrix} \dfrac{L}{2} \\[6pt] 0 \\ 0 \end{bmatrix} \times \begin{bmatrix} mg\sin\theta - m\dfrac{L}{2}\dot\theta^2 \\[6pt] mg\cos\theta + m\dfrac{L}{2}\ddot\theta \\[6pt] 0 \end{bmatrix} = \begin{bmatrix} 0 \\[4pt] 0 \\[4pt] \dfrac{L}{2}\!\left(mg\cos\theta + m\dfrac{L}{2}\ddot\theta\right) \end{bmatrix} = \begin{bmatrix} 0 \\[4pt] 0 \\[4pt] \dfrac{1}{4}mL^2\ddot\theta + mg\dfrac{L}{2}\cos\theta \end{bmatrix}`}</MathBlock>
                    <p>
                      物理上注意到一个干净的现象：沿杆方向的力 <M>{String.raw`mg\sin\theta - m\frac{L}{2}\dot\theta^2`}</M> 作用线正穿关节中心，力臂为零，全部由轴承结构扛住，不消耗电机力矩。把 <M>{String.raw`{}^1N_1`}</M> 与上式相加：
                    </p>
                    <MathBlock>{String.raw`{}^1n_1 = \begin{bmatrix} 0 \\ 0 \\ \left(\dfrac{1}{12} + \dfrac{1}{4}\right)mL^2\ddot\theta + mg\dfrac{L}{2}\cos\theta \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ \dfrac{1}{3}mL^2\ddot\theta + mg\dfrac{L}{2}\cos\theta \end{bmatrix}`}</MathBlock>
                    <p>
                      （分数相加 <M>{String.raw`\frac{1}{12} + \frac{1}{4} = \frac{1}{12} + \frac{3}{12} = \frac{4}{12} = \frac{1}{3}`}</M> 的物理本质正是<strong>平行轴定理</strong>：绕端点关节 <M>O</M> 的总转动惯量 <M>{String.raw`I_O = I_c + m(L/2)^2 = \frac{1}{12}mL^2 + \frac{1}{4}mL^2 = \frac{1}{3}mL^2`}</M>。）
                    </p>
                    <p>
                      最后把关节力矩向量投影到转动轴 <M>{String.raw`{}^1\hat z_1 = [0,0,1]^T`}</M> 上，得到关节驱动力矩：
                    </p>
                    <MathBlock>{String.raw`\tau_1 = {}^1n_1^T\,{}^1\hat z_1 = \frac{1}{3}mL^2\ddot\theta + mg\frac{L}{2}\cos\theta`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        {/* Q3 Part (2): Lagrangian */}
        <Prose>
          <h3 className="text-[16px] font-semibold text-foreground">Part (2) 拉格朗日法推导 · Lagrangian Formulation (10 pts)</h3>
        </Prose>

        <TheoremCard
          title="欧拉–拉格朗日动力学方程（1-DOF 广义坐标 q = θ）"
          formula={String.raw`\mathcal{L}(\theta, \dot\theta) = T(\theta, \dot\theta) - V(\theta), \qquad \frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot\theta}\right) - \frac{\partial \mathcal{L}}{\partial \theta} = \tau`}
          parts={[
            { token: 'T = T_trans + T_rot', meaning: '系统总动能 = 质心平动动能 (1/2)mv_c² + 绕质心转动动能 (1/2)I_c θ̇²。' },
            { token: 'V = m g y_c', meaning: '重力势能，取决于质心相对零势能面的竖直高度 y_c。' },
            { token: 'τ', meaning: '与广义坐标 θ 对应的广义力（此处即关节电机输出力矩）。' },
          ]}
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '计算质心速度与总动能 T',
                body: (
                  <>
                    <p>
                      在固定基座坐标系 <M>{String.raw`\{0\}`}</M> 中，质心坐标为 <M>{String.raw`x_c = \frac{L}{2}\cos\theta,\; y_c = \frac{L}{2}\sin\theta`}</M>。对时间 <M>t</M> 求导（链式法则）：
                    </p>
                    <MathBlock>{String.raw`\dot x_c = -\frac{L}{2}\dot\theta\sin\theta, \qquad \dot y_c = \frac{L}{2}\dot\theta\cos\theta`}</MathBlock>
                    <p>
                      计算质心线速度的平方（用 <M>{String.raw`\sin^2\theta + \cos^2\theta = 1`}</M>）：
                    </p>
                    <MathBlock>{String.raw`v_c^2 = \dot x_c^2 + \dot y_c^2 = \frac{L^2}{4}\dot\theta^2(\sin^2\theta + \cos^2\theta) = \frac{L^2}{4}\dot\theta^2`}</MathBlock>
                    <p>
                      总动能等于质心平动动能加上绕质心转动动能：
                    </p>
                    <MathBlock>{String.raw`\begin{aligned}
T &= T_{\text{trans}} + T_{\text{rot}} = \frac{1}{2}m v_c^2 + \frac{1}{2}I_c\dot\theta^2 \\
&= \frac{1}{2}m\!\left(\frac{L^2}{4}\dot\theta^2\right) + \frac{1}{2}\!\left(\frac{1}{12}mL^2\right)\dot\theta^2 \\
&= \left(\frac{1}{8} + \frac{1}{24}\right)mL^2\dot\theta^2 = \frac{4}{24}mL^2\dot\theta^2 = \frac{1}{6}mL^2\dot\theta^2
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '写出重力势能 V 与拉格朗日函数 L = T − V',
                body: (
                  <>
                    <p>
                      取过关节 <M>O</M> 的水平面（即 <M>{String.raw`y = 0`}</M>、对应 <strong><M>{String.raw`\theta = 0`}</M></strong>）作为零势能参考面，质心高度为 <M>{String.raw`y_c = \frac{L}{2}\sin\theta`}</M>，因此重力势能为：
                    </p>
                    <MathBlock>{String.raw`V = m g y_c = mg\frac{L}{2}\sin\theta`}</MathBlock>
                    <p>
                      构造拉格朗日函数 <M>{String.raw`\mathcal{L} = T - V`}</M>（注意是<strong>减号</strong>，不是机械能相加）：
                    </p>
                    <MathBlock>{String.raw`\mathcal{L}(\theta, \dot\theta) = \frac{1}{6}mL^2\dot\theta^2 - mg\frac{L}{2}\sin\theta`}</MathBlock>
                  </>
                ),
              },
              {
                title: '依次计算三个偏导/全导项并代入欧拉–拉格朗日方程',
                body: (
                  <>
                    <p>
                      在求偏导时，把 <M>{String.raw`\theta`}</M> 和 <M>{String.raw`\dot\theta`}</M> 当作两个完全独立的变量：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        <strong>对 <M>{String.raw`\dot\theta`}</M> 求偏导（冻结 <M>{String.raw`\theta`}</M>）：</strong>
                        <M>{String.raw`\;\dfrac{\partial \mathcal{L}}{\partial \dot\theta} = \dfrac{1}{6}mL^2\cdot(2\dot\theta) - 0 = \dfrac{1}{3}mL^2\dot\theta`}</M>
                      </li>
                      <li>
                        <strong>对时间 <M>t</M> 求全导数：</strong>
                        <M>{String.raw`\;\dfrac{d}{dt}\!\left(\dfrac{\partial \mathcal{L}}{\partial \dot\theta}\right) = \dfrac{1}{3}mL^2\ddot\theta`}</M>
                      </li>
                      <li>
                        <strong>对 <M>{String.raw`\theta`}</M> 求偏导（冻结 <M>{String.raw`\dot\theta`}</M>）：</strong>
                        <M>{String.raw`\;\dfrac{\partial \mathcal{L}}{\partial \theta} = 0 - mg\dfrac{L}{2}\cos\theta = -mg\dfrac{L}{2}\cos\theta`}</M>
                      </li>
                    </ul>
                    <p>
                      将上述两项相减（特别留意“负负得正”）：
                    </p>
                    <MathBlock>{String.raw`\tau = \frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot\theta}\right) - \frac{\partial \mathcal{L}}{\partial \theta} = \frac{1}{3}mL^2\ddot\theta - \left(-mg\frac{L}{2}\cos\theta\right) = \frac{1}{3}mL^2\ddot\theta + mg\frac{L}{2}\cos\theta`}</MathBlock>
                    <p>
                      结果与牛顿–欧拉法<strong>逐项完全一致</strong>。
                    </p>
                  </>
                ),
              },
              {
                title: '物理极限快速验算（3 秒检验正负号与系数）',
                body: (
                  <ul className="qi-arrow-list">
                    <li>
                      <strong>水平静止（<M>{String.raw`\theta = 0,\; \ddot\theta = 0`}</M>）：</strong> 公式给出 <M>{String.raw`\tau = mg\frac{L}{2}\cos 0 = mg\frac{L}{2}`}</M>。整根杆重力 <M>mg</M> 集中在离轴 <M>L/2</M> 处，此时力臂最大，电机需提供最大向上支撑力矩 <M>{String.raw`mgL/2`}</M>，吻合。
                    </li>
                    <li>
                      <strong>竖直倒立静止（<M>{String.raw`\theta = 90^\circ,\; \ddot\theta = 0`}</M>）：</strong> 公式给出 <M>{String.raw`\tau = mg\frac{L}{2}\cos 90^\circ = 0`}</M>。重力作用线直穿关节，不需要静态力矩，吻合。
                    </li>
                  </ul>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="pitfall" title="勘误提醒（官方 HW2_solution.pdf 笔误）与 Q3 常见失分点">
          <ul className="qi-arrow-list">
            <li>
              <strong>官方参考答案的一处笔误：</strong> 官方 <code>HW2_solution.pdf</code> 在拉格朗日法势能处写了一句 “taking <M>V = 0</M> at <M>{String.raw`\theta = \pi/2`}</M>”，但紧接着写出的公式却是 <M>{String.raw`V = mg\frac{L}{2}\sin\theta`}</M>。实际上，当 <M>{String.raw`\theta = \pi/2`}</M> 时 <M>{String.raw`\sin(\pi/2) = 1`}</M>，此时 <M>{String.raw`V = mgL/2 \neq 0`}</M>；该式对应的零势能参考面显然是 <strong><M>{String.raw`\theta = 0`}</M>（过关节的水平面）</strong>。虽然给势能加减任意常数都不改变导数 <M>{String.raw`\frac{\partial \mathcal{L}}{\partial \theta}`}</M>，最终运动方程依然正确，但在考试中请务必准确写为 “taking <M>V = 0</M> at <M>{String.raw`\theta = 0`}</M> (the horizontal plane through the joint)”。
            </li>
            <li>
              <strong>漏算平动动能或错用惯量：</strong> 拉格朗日法中，如果用质心惯量 <M>{String.raw`I_c = \frac{1}{12}mL^2`}</M>，就<strong>必须</strong>同时写上平动动能 <M>{String.raw`\frac{1}{2}m v_c^2`}</M>（两者相加得 <M>{String.raw`\frac{1}{6}mL^2\dot\theta^2`}</M>）；若直接绕固定铰链写纯转动动能 <M>{String.raw`T = \frac{1}{2}I_O\dot\theta^2`}</M>，则必须改用平行轴定理后的端点惯量 <M>{String.raw`I_O = \frac{1}{3}mL^2`}</M>，切勿把 <M>{String.raw`\frac{1}{12}`}</M> 直接当成 <M>I_O</M>。
            </li>
            <li>
              <strong>欧拉–拉格朗日方程符号写反：</strong> 记住 <M>{String.raw`\mathcal{L} = T - V`}</M>（减号），且方程是 <M>{String.raw`\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot\theta} - \frac{\partial \mathcal{L}}{\partial \theta} = \tau`}</M>（也是减号），两个负号抵消后重力项最终是 <M>{String.raw`+mg\frac{L}{2}\cos\theta`}</M>。
            </li>
          </ul>
        </BlogCallout>

        <BlogCallout kind="template" title="Q3 英文考场作答模板">
          <p>
            <strong>(1) Newton-Euler Method:</strong> Attach Frame <M>{String.raw`\{0\}`}</M> at the base joint with <M>x_0</M> horizontal and <M>y_0</M> vertically upward, and Frame <M>{String.raw`\{1\}`}</M> to the link with <M>x_1</M> along the rod (<M>{String.raw`{}^1r_{C_1} = [L/2, 0, 0]^T`}</M>) and <M>{String.raw`{}^1R_0 = ({}^0R_1)^T`}</M>. Incorporating gravity via <M>{String.raw`{}^0\dot v_0 = [0, g, 0]^T`}</M>, the forward recursion gives <M>{String.raw`{}^1\omega_1 = [0, 0, \dot\theta]^T`}</M>, <M>{String.raw`{}^1\dot\omega_1 = [0, 0, \ddot\theta]^T`}</M>, <M>{String.raw`{}^1\dot v_1 = {}^1R_0{}^0\dot v_0 = [g\sin\theta, g\cos\theta, 0]^T`}</M>, and
            <M>{String.raw`{}^1\dot v_{C_1} = {}^1\dot v_1 + {}^1\dot\omega_1\times {}^1r_{C_1} + {}^1\omega_1\times({}^1\omega_1\times {}^1r_{C_1}) = [g\sin\theta - \frac{L}{2}\dot\theta^2,\; g\cos\theta + \frac{L}{2}\ddot\theta,\; 0]^T`}</M>.
            Hence <M>{String.raw`{}^1F_1 = m{}^1\dot v_{C_1}`}</M> and <M>{String.raw`{}^1N_1 = {}^1I_1{}^1\dot\omega_1 + {}^1\omega_1\times({}^1I_1{}^1\omega_1) = [0, 0, \frac{1}{12}mL^2\ddot\theta]^T`}</M>. With zero tip load, the backward recursion yields <M>{String.raw`{}^1n_1 = {}^1N_1 + {}^1r_{C_1}\times {}^1F_1 = [0, 0, (\frac{1}{12}+\frac{1}{4})mL^2\ddot\theta + mg\frac{L}{2}\cos\theta]^T`}</M>. Projecting onto <M>{String.raw`{}^1\hat z_1`}</M> gives <M>{String.raw`\tau_1 = \frac{1}{3}mL^2\ddot\theta + mg\frac{L}{2}\cos\theta`}</M>.
          </p>
          <p>
            <strong>(2) Lagrangian Method:</strong> The COM position is <M>{String.raw`(x_c, y_c) = (\frac{L}{2}\cos\theta, \frac{L}{2}\sin\theta)`}</M>, so <M>{String.raw`v_c^2 = \dot x_c^2 + \dot y_c^2 = \frac{L^2}{4}\dot\theta^2`}</M>. The total kinetic energy is <M>{String.raw`T = \frac{1}{2}m v_c^2 + \frac{1}{2}I_c\dot\theta^2 = \frac{1}{8}mL^2\dot\theta^2 + \frac{1}{24}mL^2\dot\theta^2 = \frac{1}{6}mL^2\dot\theta^2`}</M>. Taking <M>V = 0</M> at <M>{String.raw`\theta = 0`}</M> (horizontal plane through the joint), <M>{String.raw`V = mg\frac{L}{2}\sin\theta`}</M>. Forming <M>{String.raw`\mathcal{L} = T - V = \frac{1}{6}mL^2\dot\theta^2 - mg\frac{L}{2}\sin\theta`}</M>, we compute <M>{String.raw`\frac{\partial \mathcal{L}}{\partial \dot\theta} = \frac{1}{3}mL^2\dot\theta`}</M>, <M>{String.raw`\frac{d}{dt}\left(\frac{\partial \mathcal{L}}{\partial \dot\theta}\right) = \frac{1}{3}mL^2\ddot\theta`}</M>, and <M>{String.raw`\frac{\partial \mathcal{L}}{\partial \theta} = -mg\frac{L}{2}\cos\theta`}</M>. Substituting into the Euler-Lagrange equation yields <M>{String.raw`\tau = \frac{1}{3}mL^2\ddot\theta + mg\frac{L}{2}\cos\theta`}</M>, identical to the Newton-Euler result.
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
