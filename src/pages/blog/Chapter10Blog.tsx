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
  TheoremCard,
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  GaussianBayesFusionDemo,
  MultivariateEllipseDemo,
} from '@/src/components/demos/Chapter10Demos';
import type { RouteId } from '@/src/context/StudyContext';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch10-full-order', num: '01–02', title: '全维观测器与汽轮机反例', role: '确定性估计实战' },
  { id: 'ch10-noise', num: '03–04', title: '噪声困境、概率与贝叶斯', role: '随机估计基础' },
  { id: 'ch10-gauss-1d', num: '05–06', title: '一维与多元高斯融合传播', role: '卡尔曼增益来源' },
  { id: 'ch10-kalman-bridge', num: '07', title: '卡尔曼五公式与课程闭环', role: '预测更新迭代' },
];

const TOC: TocHeading[] = [
  { id: 'ch10-full-order', num: '01', title: '全维状态观测器三步流程 & 例题 1 逐行精解（k₁=53, k₂=32）' },
  { id: 'ch10-turbine', num: '02', title: '工程反例诊断：汽轮机高压汽缸壁温的不可观陷阱' },
  { id: 'ch10-noise', num: '03', title: '从确定性迈向噪声世界：固定增益的两难困境' },
  { id: 'ch10-prob-bayes', num: '04', title: '概率密度、贝叶斯推断与期望/协方差矩' },
  { id: 'ch10-gauss-1d', num: '05', title: '一维高斯贝叶斯融合：卡尔曼增益的诞生（交互实验 + 例题）' },
  { id: 'ch10-gauss-nd', num: '06', title: '多元高斯、协方差椭球与线性变换闭环（交互实验 + 例题）' },
  { id: 'ch10-kalman-bridge', num: '07', title: '收官桥梁：卡尔曼滤波五公式直觉总览与全课程闭环' },
];

export function Chapter10Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 10 · LECTURE 10"
      metaLine="Lecture 10 Part 1 & 2 · Full-Order State Observer, Bayesian Gaussian Fusion & Kalman Bridge"
      title="全维状态观测器实战、贝叶斯高斯融合与卡尔曼滤波之门"
      subtitle="零基础完全自洽版：上半场先补齐特征多项式逐项对比系数速算法，逐行完成 k₁=53, k₂=32 经典例题与汽轮机不可观案例；下半场从零补齐概率密度、贝叶斯定理、期望协方差与指数配方法，配齐高斯曲线、二元协方差椭圆与卡尔曼闭环图，亲手推导出卡尔曼增益与预测–更新五公式。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 10 part 1-State Observer', label: 'Lecture 10 Part 1 · State Observer' },
        { id: 'Lecture 10 part 2-Probability for Stochastic Estimation', label: 'Lecture 10 Part 2 · Stochastic Estimation' },
      ]}
      prevChapter={{ route: 'blog-ch9' as RouteId, label: '第 9 章 · 可观测性与状态观测器' }}
      nextChapter={{ route: 'vault-cheatsheet', label: '前往开卷公式速查卡（全 10 章总复习）' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch10-full-order"
        num="01"
        title="全维状态观测器三步流程 & 例题 1 逐行精解（k₁=53, k₂=32）"
        bridge="紧接第 9 章的 Luenberger 观测器理论，本节将其提炼为考场三步标准流程，并手把手攻克 Lecture 10 Part 1 最核心的全维观测器数值大题。"
      >
        <Prose>
          <p>
            Lecture 10 Part 1（Slides 10–13）直接从最一般的 <M>n</M> 阶观测器结构出发，用三行代数漂亮地推导出<strong>全维状态观测器（Full-Order State Observer，阶数与原系统同为 <M>n</M>）</strong>的唯一结构：
          </p>
          <p>
            给定 <M>n</M> 阶完全可观线性系统 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u},\; \mathbf{y} = \mathbf{C}\mathbf{x}`}</M>，设观测器一般形式为 <M>{String.raw`\dot{\hat{\mathbf{x}}} = \hat{\mathbf{A}}\hat{\mathbf{x}} + \mathbf{K}\mathbf{y} + \mathbf{H}\mathbf{u}`}</M>（注意 L10 Part 1 用 <M>{String.raw`\mathbf{K}`}</M> 表示观测器增益矩阵，等价于第 9 章的 <M>{String.raw`\mathbf{L}`}</M>）。对估计误差 <M>{String.raw`\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}`}</M> 求导：
          </p>
          <MathBlock label="DERIVATION OF FULL-ORDER OBSERVER（L10P1 SLIDES 12–13）">{String.raw`\dot{\mathbf{e}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u} - \hat{\mathbf{A}}(\mathbf{x} - \mathbf{e}) - \mathbf{K}\mathbf{C}\mathbf{x} - \mathbf{H}\mathbf{u}
= \hat{\mathbf{A}}\mathbf{e} + (-\hat{\mathbf{A}} + \mathbf{A} - \mathbf{K}\mathbf{C})\mathbf{x} + (\mathbf{B} - \mathbf{H})\mathbf{u}`}</MathBlock>
          <p>
            要让误差 <M>{String.raw`\mathbf{e}(t)`}</M> <strong>无论 <M>{String.raw`\mathbf{x}`}</M> 和 <M>{String.raw`\mathbf{u}`}</M> 怎么变都能自主收敛到零</strong>，后面两项的系数矩阵必须严格为零，立得 <M>{String.raw`\hat{\mathbf{A}} = \mathbf{A} - \mathbf{K}\mathbf{C}`}</M> 且 <M>{String.raw`\mathbf{H} = \mathbf{B}`}</M>！于是：
          </p>
          <MathBlock label="FULL-ORDER OBSERVER & ERROR EQUATION">{String.raw`\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}\mathbf{u} + \mathbf{K}(\mathbf{y} - \mathbf{C}\hat{\mathbf{x}}) = (\mathbf{A} - \mathbf{K}\mathbf{C})\hat{\mathbf{x}} + \mathbf{B}\mathbf{u} + \mathbf{K}\mathbf{y},
\qquad
\dot{\mathbf{e}} = (\mathbf{A} - \mathbf{K}\mathbf{C})\mathbf{e}`}</MathBlock>
          <p>
            <strong>考场三步工程流水线（背下这三步，任何极点配置题都能拿满分）：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>第一步（可观性门禁）：</strong>计算 <M>{String.raw`\mathbf{Q}_o = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\\ \vdots\\ \mathbf{C}\mathbf{A}^{n-1}\end{bmatrix}`}</M>，验证 <M>{String.raw`\operatorname{rank}(\mathbf{Q}_o) = n`}</M>（方阵直接看 <M>{String.raw`\det(\mathbf{Q}_o)\neq 0`}</M>）。若不满秩，直接声明不可完全配置！
            </li>
            <li>
              <strong>第二步（展开特征多项式）：</strong>设未知增益 <M>{String.raw`\mathbf{K} = [k_1,\dots,k_n]^T`}</M>，算出 <M>{String.raw`\mathbf{A} - \mathbf{K}\mathbf{C}`}</M>，再展开 <M>{String.raw`\det[\lambda\mathbf{I} - (\mathbf{A} - \mathbf{K}\mathbf{C})]`}</M>（2×2 矩阵捷径：<M>{String.raw`\lambda^2 - \operatorname{tr}(\mathbf{A}-\mathbf{K}\mathbf{C})\lambda + \det(\mathbf{A}-\mathbf{K}\mathbf{C})`}</M>！）。
            </li>
            <li>
              <strong>第三步（对比系数解 <M>{String.raw`\mathbf{K}`}</M> 并写出最终观测器）：</strong>把期望极点乘开成 <M>{String.raw`\alpha_e(\lambda) = \prod(\lambda - \lambda_i^*)`}</M>，逐项对比解出 <M>{String.raw`\mathbf{K}`}</M>，最后<strong>务必写出完整的 <M>{String.raw`\dot{\hat{\mathbf{x}}} = (\mathbf{A}-\mathbf{K}\mathbf{C})\hat{\mathbf{x}} + \mathbf{B}u + \mathbf{K}y`}</M> 表达式</strong>！
            </li>
          </ul>
        </Prose>

        <PrereqBox title="前置补课：特征多项式展开与“逐项对比系数”速算法">
          <p>
            极点配置最后一步其实只是初中多项式代数：把“含未知增益的实际特征多项式”与“由期望极点乘出的目标多项式”按同次幂逐项画等号。掌握两条速算规则，手算 <M>k_1 = 53, k_2 = 32</M> 就会非常轻松：
          </p>
          <ol className="flex flex-col gap-2 pl-5 list-decimal">
            <li>
              <strong><M>{String.raw`2\times 2`}</M> 特征多项式捷径：</strong>对任意 <M>{String.raw`2\times 2`}</M> 矩阵 <M>{String.raw`\mathbf{M} = \begin{bmatrix}m_{11} & m_{12}\\ m_{21} & m_{22}\end{bmatrix}`}</M>，其首一特征多项式永远满足：
              <MathBlock>{String.raw`\det(\lambda\mathbf{I} - \mathbf{M}) = \lambda^2 - \underbrace{(m_{11} + m_{22})}_{\operatorname{tr}(\mathbf{M})}\lambda + \underbrace{(m_{11}m_{22} - m_{12}m_{21})}_{\det(\mathbf{M})}`}</MathBlock>
            </li>
            <li>
              <strong>逐项对比系数：</strong>若希望观测器极点落在 <M>{String.raw`-p_1, -p_2`}</M>（如 <M>-10, -12</M>），先展开期望多项式 <M>{String.raw`(\lambda + p_1)(\lambda + p_2) = \lambda^2 + (p_1 + p_2)\lambda + p_1 p_2`}</M>，再令同次幂系数分别相等：
              <MathBlock>{String.raw`s^2 + (a + k_1)s + (b + k_2) \equiv s^2 + (p_1 + p_2)s + p_1 p_2 \;\Longleftrightarrow\; \begin{cases} a + k_1 = p_1 + p_2 \\ b + k_2 = p_1 p_2 \end{cases}`}</MathBlock>
            </li>
          </ol>
          <p>
            特别提醒符号一致性：第 10 章采用 <M>{String.raw`\dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}u + \mathbf{K}(y - \mathbf{C}\hat{\mathbf{x}})`}</M>，对应误差矩阵是 <strong><M>{String.raw`\mathbf{A} - \mathbf{K}\mathbf{C}`}</M></strong>（与第 9 章课件的 <M>{String.raw`\mathbf{A} + \mathbf{L}\mathbf{C}`}</M> 仅差一个负号）。
          </p>
        </PrereqBox>

        <ExerciseBox
          source="Lecture 10 Part 1 · Slides 14–17 必考核心例题"
          title="全维状态观测器极点配置完整逐行精解（k₁ = 53, k₂ = 32）"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>Given a linear time-invariant system/process:</p>
              <MathBlock>{String.raw`\begin{cases}
\dot{\mathbf{x}} = \begin{bmatrix}1 & 3\\ 2 & -2\end{bmatrix}\mathbf{x} + \begin{bmatrix}1\\ 2\end{bmatrix}u \\[10pt]
y = \begin{bmatrix}1 & -1\end{bmatrix}\mathbf{x}
\end{cases}`}</MathBlock>
              <p>Design a full-order state observer with desired poles at <M>{String.raw`-10,\; -12`}</M>.</p>
            </div>
          }
          thinking={
            <p>
              先留意一个隐藏彩蛋：原系统矩阵 <M>{String.raw`\mathbf{A}`}</M> 的开环特征值是 <M>{String.raw`\frac{-1\pm\sqrt{33}}{2} \approx +2.372,\; -3.372`}</M>——<strong>它本身是个不稳定系统！</strong>如果直接开环克隆，误差瞬间发散；但只要它完全可观，我们照样能用观测器增益 <M>{String.raw`\mathbf{K}`}</M> 把估计误差的极点强行按到 <M>-10, -12</M> 闪电收敛！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：验证系统可观测性</strong></p>
              <MathBlock>{String.raw`\mathbf{C}\mathbf{A} = \begin{bmatrix}1 & -1\end{bmatrix}\begin{bmatrix}1 & 3\\ 2 & -2\end{bmatrix} = \begin{bmatrix}1-2 & 3+2\end{bmatrix} = \begin{bmatrix}-1 & 5\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\mathbf{Q}_o = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\end{bmatrix} = \begin{bmatrix}1 & -1\\ -1 & 5\end{bmatrix} \implies \det(\mathbf{Q}_o) = (1)(5) - (-1)(-1) = 4 \neq 0`}</MathBlock>
              <p>因此 <M>{String.raw`\operatorname{rank}(\mathbf{Q}_o) = 2`}</M>，系统完全可观测，允许任意配置两个极点 ✓！</p>

              <p className="mt-2"><strong>第 2 步：构造 <M>{String.raw`\mathbf{A} - \mathbf{K}\mathbf{C}`}</M> 并逐项展开特征多项式</strong></p>
              <p>设 <M>{String.raw`\mathbf{K} = \begin{bmatrix}k_1\\ k_2\end{bmatrix}`}</M>，先算外积 <M>{String.raw`\mathbf{K}\mathbf{C} = \begin{bmatrix}k_1 & -k_1\\ k_2 & -k_2\end{bmatrix}`}</M>：</p>
              <MathBlock>{String.raw`\mathbf{A} - \mathbf{K}\mathbf{C} = \begin{bmatrix}1 & 3\\ 2 & -2\end{bmatrix} - \begin{bmatrix}k_1 & -k_1\\ k_2 & -k_2\end{bmatrix} = \begin{bmatrix}1 - k_1 & 3 + k_1\\ 2 - k_2 & -2 + k_2\end{bmatrix}`}</MathBlock>
              <p>计算特征多项式 <M>{String.raw`\det[\lambda\mathbf{I} - (\mathbf{A} - \mathbf{K}\mathbf{C})]`}</M>（一步不跳！）：</p>
              <MathBlock>{String.raw`\begin{aligned}
\det[\lambda\mathbf{I} - (\mathbf{A} - \mathbf{K}\mathbf{C})]
&= \begin{vmatrix}\lambda + k_1 - 1 & -k_1 - 3\\ k_2 - 2 & \lambda - k_2 + 2\end{vmatrix} \\[6pt]
&= (\lambda + k_1 - 1)(\lambda - k_2 + 2) - (-k_1 - 3)(k_2 - 2) \\[4pt]
&= \lambda^2 + (k_1 - k_2 + 1)\lambda + \bigl[(k_1 - 1)(2 - k_2) + (k_1 + 3)(k_2 - 2)\bigr] \\[4pt]
&= \lambda^2 + (k_1 - k_2 + 1)\lambda + \bigl[(k_2 - 2)(k_1 + 3 - k_1 + 1)\bigr] \\[4pt]
&= \lambda^2 + (k_1 - k_2 + 1)\lambda + (4k_2 - 8)
\end{aligned}`}</MathBlock>
              <p>看常数项里 <M>{String.raw`k_1 k_2`}</M> 和 <M>{String.raw`k_1`}</M> 自动全部抵消，干净得只剩下 <M>{String.raw`4k_2 - 8`}</M>！</p>

              <p className="mt-2"><strong>第 3 步：与期望特征多项式匹配系数，解出 <M>k_1, k_2</M></strong></p>
              <MathBlock>{String.raw`\alpha_e(\lambda) = (\lambda + 10)(\lambda + 12) = \lambda^2 + 22\lambda + 120`}</MathBlock>
              <MathBlock>{String.raw`\begin{cases}
4k_2 - 8 = 120 \implies 4k_2 = 128 \implies k_2 = 32 \\[4pt]
k_1 - k_2 + 1 = 22 \implies k_1 = 22 + 32 - 1 = 53
\end{cases}
\;\Longrightarrow\;
\mathbf{K} = \begin{bmatrix}53\\ 32\end{bmatrix}`}</MathBlock>
              <p>代回 <M>{String.raw`\mathbf{A} - \mathbf{K}\mathbf{C}`}</M> 写出最终的全维状态观测器方程：</p>
              <MathBlock>{String.raw`\dot{\hat{\mathbf{x}}} = (\mathbf{A}-\mathbf{K}\mathbf{C})\hat{\mathbf{x}} + \mathbf{B}u + \mathbf{K}y
= \begin{bmatrix}-52 & 56\\ -30 & 30\end{bmatrix}\hat{\mathbf{x}} + \begin{bmatrix}1\\ 2\end{bmatrix}u + \begin{bmatrix}53\\ 32\end{bmatrix}y`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>5 秒零失误验算：</strong>直接检查最终矩阵 <M>{String.raw`\begin{bmatrix}-52 & 56\\ -30 & 30\end{bmatrix}`}</M> 的迹和行列式：
              </p>
              <p>
                • 迹：<M>{String.raw`-52 + 30 = -22 = (-10) + (-12)`}</M> ✓！
              </p>
              <p>
                • 行列式：<M>{String.raw`(-52)(30) - (56)(-30) = -1560 + 1680 = 120 = (-10)(-12)`}</M> ✓！
              </p>
              <p>
                <strong>小心手算符号坑：</strong><M>{String.raw`(\mathbf{A}-\mathbf{K}\mathbf{C})_{12} = 3 - (-k_1) = 3 + k_1`}</M>，因为 <M>{String.raw`\mathbf{C}=[1, -1]`}</M> 第二个分量是负号，负负得正千万别漏！
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch10-turbine"
        num="02"
        title="工程反例诊断：汽轮机高压汽缸壁温的不可观陷阱"
        bridge="并不是所有系统都能顺利完成上面的三步设计。来看 Lecture 10 Part 1 的真实工业案例：如果传感器装错了位置，可观测性矩阵 Q_o 会第一时间发出警报。"
      >
        <Prose>
          <p>
            Lecture 10 Part 1（Slides 18–19）给出了一个极具工程震撼力的工业反例：<strong>火电厂汽轮机高压汽缸金属壁温调节系统</strong>。高压主蒸汽（流量 <M>u</M>、温度 <M>T_i</M>）冲入汽缸内部，系统包含 3 个金属壁温状态：
          </p>
          <ul className="qi-arrow-list">
            <li><strong><M>x_1</M>：内上壁温</strong>（位于汽缸上半壳内壁，受主蒸汽直接加热，时间常数 <M>{String.raw`\tau_1`}</M>）</li>
            <li><strong><M>x_2</M>：内下壁温</strong>（位于汽缸下半壳内壁，受主蒸汽加热，时间常数 <M>{String.raw`\tau_2`}</M>）</li>
            <li><strong><M>x_3</M>：外下壁温</strong>（位于汽缸下半壳外壁，通过下壁金属热传导受 <M>x_2</M> 影响，时间常数 <M>{String.raw`\tau_3`}</M>、传热增益 <M>K_3</M>）</li>
          </ul>
          <p>
            因为高压汽缸内部高温高压，工程师无法在内壁打孔，只能在<strong>外部下壁</strong>贴一个热电偶测温点 <M>{String.raw`y = x_3`}</M>（即 <M>{String.raw`\mathbf{C} = [0,\; 0,\; 1]`}</M>）。我们能靠这一个外壁传感器反推出所有 3 个壁温吗？
          </p>
        </Prose>

        {/* Clean monochrome cross-section schematic of Steam Turbine Cylinder (L10P1 Slide 18) */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[560px] rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 520 215" className="h-auto w-full" role="img" aria-label="汽轮机高压汽缸横断面图与测温点位置">
              {/* Outer and Inner Cylinder Rings */}
              <circle cx="240" cy="106" r="76" fill="var(--qi-wash)" stroke="var(--qi-ink)" strokeWidth="2.2" />
              <circle cx="240" cy="106" r="54" fill="var(--card)" stroke="var(--qi-ink)" strokeWidth="2" />

              {/* Left & Right Flange Bolts dividing top half from bottom half */}
              <rect x="138" y="96" width="28" height="20" rx="3" fill="var(--qi-wash-strong)" stroke="var(--qi-ink)" strokeWidth="1.6" />
              <line x1="152" y1="84" x2="152" y2="128" stroke="var(--qi-ink-3)" strokeWidth="2" strokeDasharray="3 2" />
              <rect x="314" y="96" width="28" height="20" rx="3" fill="var(--qi-wash-strong)" stroke="var(--qi-ink)" strokeWidth="1.6" />
              <line x1="328" y1="84" x2="328" y2="128" stroke="var(--qi-ink-3)" strokeWidth="2" strokeDasharray="3 2" />
              <line x1="126" y1="106" x2="354" y2="106" stroke="var(--qi-line-strong)" strokeDasharray="5 4" />

              {/* Main steam label */}
              <text x="240" y="102" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">主蒸汽</text>
              <text x="240" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">流量 u · 温度 Tᵢ</text>

              {/* x1 inner top wall (unobservable!) */}
              <circle cx="240" cy="52" r="5.5" fill="var(--qi-danger)" />
              <line x1="246" y1="48" x2="342" y2="26" stroke="var(--qi-danger)" strokeWidth="1.5" />
              <text x="348" y="29" fontSize="11.5" fontWeight="600" fill="var(--qi-danger)">内上壁温 x₁（热路隔断，不可观！）</text>

              {/* Flange label */}
              <text x="86" y="110" textAnchor="middle" fontSize="10.5" fill="var(--qi-muted)">法兰螺栓</text>
              <text x="384" y="110" fontSize="10.5" fill="var(--qi-muted)">法兰螺栓</text>

              {/* x2 inner bottom wall */}
              <circle cx="240" cy="160" r="5.5" fill="var(--qi-k-tools)" />
              <line x1="246" y1="162" x2="342" y2="162" stroke="var(--qi-k-tools)" strokeWidth="1.5" />
              <text x="348" y="166" fontSize="11.5" fontWeight="600" fill="var(--qi-k-tools)">内下壁温 x₂（传热给 x₃，可观）</text>

              {/* x3 = y outer bottom wall sensor */}
              <circle cx="240" cy="182" r="6" fill="var(--qi-k-chat)" />
              <line x1="246" y1="186" x2="342" y2="196" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
              <text x="348" y="200" fontSize="11.5" fontWeight="600" fill="var(--qi-k-chat)">外下壁温 x₃ = y（实际测温点）</text>
            </svg>
          </div>
        </div>

        <ExerciseBox
          source="Lecture 10 Part 1 · Slides 18–19 工业不可观案例"
          title="检验汽轮机三阶壁温系统的可观测性矩阵 Q_o 并解释物理根因"
          prompt={
            <div>
              对上述高压汽缸壁温系统（状态 <M>{String.raw`\mathbf{x} = [x_1,\, x_2,\, x_3]^T`}</M>，测量 <M>{String.raw`y = x_3`}</M>），其热传递状态矩阵与可观测性矩阵如下。验证其秩为何亏缺，并给出工程修复方案。
            </div>
          }
          thinking={
            <p>
              上缸与下缸被厚重法兰螺栓隔开，内上壁温 <M>x_1</M> 和内下壁温 <M>x_2</M> 各自独立吸热，只有下壁内部热量 <M>x_2</M> 传到外下壁 <M>x_3</M>！用数学语言看：<M>x_1</M> 根本没进入 <M>{String.raw`\dot{x}_2`}</M> 或 <M>{String.raw`\dot{x}_3`}</M> 的方程，所以 <M>{String.raw`\mathbf{Q}_o`}</M> 的第一列必然全是 0！
            </p>
          }
          solution={
            <>
              <p><strong>热传导三阶状态方程与输出矩阵：</strong></p>
              <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix}
-\dfrac{1}{\tau_1} & 0 & 0 \\[8pt]
0 & -\dfrac{1}{\tau_2} & 0 \\[8pt]
0 & \dfrac{K_3}{\tau_3} & -\dfrac{1}{\tau_3}
\end{bmatrix},
\qquad
\mathbf{C} = \begin{bmatrix}0 & 0 & 1\end{bmatrix}`}</MathBlock>
              <p><strong>逐行计算可观测性矩阵 <M>{String.raw`\mathbf{Q}_o`}</M>（与 L10P1 Slide 19 原式完全一致）：</strong></p>
              <MathBlock>{String.raw`\mathbf{Q}_o = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\\ \mathbf{C}\mathbf{A}^2\end{bmatrix}
=
\begin{bmatrix}
0 & 0 & 1 \\[6pt]
0 & \dfrac{K_3}{\tau_3} & -\dfrac{1}{\tau_3} \\[10pt]
0 & -\dfrac{K_3}{\tau_2\tau_3} - \dfrac{K_3}{\tau_3^2} & \dfrac{1}{\tau_3^2}
\end{bmatrix}`}</MathBlock>
              <p>
                <strong>秩判据诊断：</strong>第一列全为 <M>0</M>，故 <M>{String.raw`\det(\mathbf{Q}_o) = 0`}</M>；而右上角 <M>{String.raw`2\times 2`}</M> 子块 <M>{String.raw`\begin{vmatrix}0 & 1\\ K_3/\tau_3 & -1/\tau_3\end{vmatrix} = -\frac{K_3}{\tau_3} \neq 0`}</M>，所以 <M>{String.raw`\operatorname{rank}(\mathbf{Q}_o) = 2 < 3`}</M>！
              </p>
              <p>
                <strong>结论与工程修复：</strong>测量值 <M>y = x_3</M> 完全不包含内上壁温 <M>x_1</M> 的任何信息，<strong>系统不完全可观测，无法设计全维极点配置观测器</strong>。工程修复方法是在<strong>汽缸外上壁加装第二只热电偶</strong>，打通上壁温度的观测通道！
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>与第 9 章联动思考：</strong>从严格理论看，不可观模态 <M>x_1</M> 的自然特征值为 <M>{String.raw`-\frac{1}{\tau_1} < 0`}</M>（热散失自然稳定），因此系统在 Lecture 9 意义下其实是<strong>可检测的（Detectable）</strong>；但因为我们无法对 <M>x_1</M> 施加任何测量纠偏（增益矩阵对 <M>x_1</M> 失效），若上壁局部过热或初始温度未知，靠下壁传感器完全抓瞎，工业上必须补传感器！
            </p>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch10-noise"
        num="03"
        title="从确定性迈向噪声世界：固定增益的两难困境"
        bridge="上半场假设模型和传感器都绝对干净；下半场进入真实机器人的含噪环境，先看清固定增益观测器为何会陷入两难。"
      >
        <Prose>
          <p>
            到目前为止，我们一直活在<strong>确定性（Deterministic）理想国</strong>里：同样的初值永远演化出分毫不差的轨迹，传感器读数 <M>{String.raw`\mathbf{y}=\mathbf{C}\mathbf{x}`}</M> 干净得没有一丝杂波。
          </p>
          <p>
            然而一旦把机器人放进现实世界（Lecture 10 Part 2 Slides 3–8：SLAM、Clearpath 多传感器融合定位、鼠标追踪），<strong>两股不可避免的随机噪声</strong>就会立刻杀进来：
          </p>
          <MathBlock label="STOCHASTIC STATE-SPACE MODEL（CONTINUOUS & DISCRETE · L10P2 P7–P8）">{String.raw`\begin{cases}
\dot{\mathbf{x}} = \mathbf{A}\mathbf{x} + \mathbf{B}\mathbf{u} + \mathbf{w} \\
\mathbf{y} = \mathbf{C}\mathbf{x} + \mathbf{v}
\end{cases}
\qquad\Longleftrightarrow\qquad
\begin{cases}
\mathbf{x}_k = \mathbf{A}_k\mathbf{x}_{k-1} + \mathbf{B}_k\mathbf{u}_k + \mathbf{w}_k \\
\mathbf{y}_k = \mathbf{C}_k\mathbf{x}_k + \mathbf{v}_k
\end{cases}`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>
              <strong>过程噪声 <M>{String.raw`\mathbf{w}_k \sim \mathcal{N}(\mathbf{0}, \mathbf{Q}_k)`}</M>（Process Noise）：</strong>机器人轮子打滑、阵风吹偏无人机、建模未考虑的摩擦力——让动力学预测越跑越漂！
            </li>
            <li>
              <strong>观测噪声 <M>{String.raw`\mathbf{v}_k \sim \mathcal{N}(\mathbf{0}, \mathbf{R}_k)`}</M>（Measurement Noise）：</strong>GPS 多径漂移、IMU 零偏抖动、激光雷达测距误差——让传感器读数上下乱跳！
            </li>
          </ul>
          <p>
            <strong>此时固定增益 Luenberger 观测器立刻陷入“左右为难”的死局：</strong>把噪声代进误差方程 <M>{String.raw`\dot{\mathbf{e}} = (\mathbf{A} - \mathbf{K}\mathbf{C})\mathbf{e} + \mathbf{w} - \mathbf{K}\mathbf{v}`}</M> 一目了然：
          </p>
          <ul className="qi-arrow-list">
            <li>如果你把增益 <M>{String.raw`\mathbf{K}`}</M> 调得<strong>很大</strong>（极点推得很左）：收敛很快、压制过程噪声 <M>{String.raw`\mathbf{w}`}</M> 很猛，但<strong><M>{String.raw`-\mathbf{K}\mathbf{v}`}</M> 会把传感器噪声疯狂放大</strong>，估计曲线抖得没法控制！</li>
            <li>如果你把增益 <M>{String.raw`\mathbf{K}`}</M> 调得<strong>很小</strong>：滤波很平滑，但<strong>追随真实状态慢半拍</strong>，过程噪声 <M>{String.raw`\mathbf{w}`}</M> 不断累积把估计拉偏！</li>
          </ul>
          <p>
            怎么找到在噪声强度 <M>{String.raw`\mathbf{Q}`}</M> 与 <M>{String.raw`\mathbf{R}`}</M> 之间<strong>数学上严格最优的动态折中增益</strong>？这就是<strong>随机状态估计（Stochastic Estimation）与卡尔曼滤波（Kalman Filter）</strong>诞生的原因！先记住 L10P2 Slide 8 的文献符号对照字典：
          </p>
        </Prose>

        <BlogCallout kind="intuition" title="文献符号对照字典（L10P2 Slide 8）：看懂不同论文与教材">
          <p>
            状态估计论文常把离散模型写成 <M>{String.raw`\mathbf{x}_k = \mathbf{F}_k\mathbf{x}_{k-1} + \mathbf{B}_k\mathbf{u}_k + \mathbf{w}_k,\; \mathbf{z}_k = \mathbf{H}_k\mathbf{x}_k + \mathbf{v}_k`}</M>，只是换了字母马甲，物理意义完全一一对应：
          </p>
          <p className="font-mono text-xs text-foreground">
            状态转移矩阵：A_k ⇔ F_k　｜　传感器观测：y_k ⇔ z_k　｜　观测矩阵：C_k ⇔ H_k
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch10-prob-bayes"
        num="04"
        title="概率密度、贝叶斯推断与期望/协方差矩"
        bridge="要量化“系统模型有多不确定、传感器有多靠谱”，必须用概率分布代替单一确定数字。先用一分钟把概率密度、条件概率、贝叶斯公式与期望方差协方差彻底补齐。"
      >
        <PrereqBox title="前置补课：零基础概率论速通——PDF、条件概率、贝叶斯定理与期望/方差/协方差">
          <ul className="qi-arrow-list">
            <li>
              <strong>随机变量（Random Variable）<M>X</M>：</strong>取值受随机噪声影响而不确定的量（例如机器人真实坐标或带噪激光测距读数）。
            </li>
            <li>
              <strong>概率密度函数（PDF）<M>p(x)</M>：</strong>刻画数值落在 <M>x</M> 附近的“密集程度”。真正的概率等于<strong>曲线下的面积</strong>：<M>{String.raw`\Pr(c \le X \le d) = \int_c^d p(x)\,dx`}</M>，且整条曲线下总面积恒等于 1（<M>{String.raw`\int_{-\infty}^{\infty} p(x)\,dx = 1`}</M>）。<strong>常见误区：</strong>某一点处的高度 <M>p(x_0)</M> 是密度而非概率，因此<strong>完全可以大于 1</strong>（例如区间 <M>[0, 0.5]</M> 上的均匀分布高度恒为 <M>p(x)=2</M>，面积 <M>{String.raw`0.5\times 2 = 1`}</M>）。
            </li>
            <li>
              <strong>条件概率 <M>{String.raw`p(x\mid y)`}</M> 与贝叶斯公式（Bayes&apos; Rule）：</strong>竖杠读作“在已知……的条件下”，<M>{String.raw`p(x\mid y)`}</M> 表示“已经看到传感器读数 <M>y</M> 后，真实状态 <M>x</M> 的分布”。由联合密度对称拆分 <M>{String.raw`p(x,y) = p(x\mid y)p(y) = p(y\mid x)p(x)`}</M> 两边同除 <M>p(y)</M>，立即得到：
              <MathBlock>{String.raw`p(x\mid y) = \frac{p(y\mid x)\,p(x)}{p(y)} \quad\Longleftrightarrow\quad \text{后验 Posterior} = \frac{\text{似然 Likelihood}\times\text{先验 Prior}}{\text{归一化证据 Evidence}}`}</MathBlock>
            </li>
            <li>
              <strong>期望、方差与协方差：</strong>
              <strong>期望（均值）</strong> <M>{String.raw`\mu = \mathbb{E}[X] = \int x\,p(x)\,dx`}</M> 是分布的重心位置；
              <strong>方差</strong> <M>{String.raw`\sigma^2 = \mathbb{E}\!\left[(X-\mu)^2\right]`}</M> 衡量围绕重心的离散程度（方差越小越集中、越可靠）；
              <strong>协方差</strong> <M>{String.raw`\operatorname{Cov}(X,Y) = \mathbb{E}\!\left[(X-\mu_X)(Y-\mu_Y)\right]`}</M> 衡量两个随机变量的联动方向（正值同增同减、负值此消彼长、0 表示线性不相关）。
            </li>
          </ul>
        </PrereqBox>

        <Prose>
          <p>
            在含噪世界里，我们不再说“机器人此刻一定在 <M>x = 5.0</M> 米”，而是用一条<strong>概率密度函数（PDF, <M>p(x)</M>）</strong>来描述我们对机器人位置的“信念分布”（Belief，L10P2 Slides 11–14）：
          </p>
          <MathBlock label="AXIOM OF TOTAL PROBABILITY & INTERVAL PROBABILITY">{String.raw`\int_a^b p(x)\,dx = 1 \quad (p(x)\ge 0), \qquad \Pr(c \le x \le d) = \int_c^d p(x)\,dx`}</MathBlock>
          <p>
            <strong>零基础易错点：</strong>单点处的函数值 <M>p(x_0)</M> 是<strong>概率密度</strong>（可以大于 1！比如极窄的高斯尖峰），只有曲线下面积积分才是真正的概率！同理，条件密度满足 <M>{String.raw`(\forall y)\;\int p(x|y)\,dx = 1`}</M>，<M>N</M> 维联合密度满足多重积分 <M>{String.raw`\int p(x_1,\dots,x_N)\,dx_1\cdots dx_N = 1`}</M>。
          </p>
          <p>
            把联合密度按两种顺序拆开 <M>{String.raw`p(\mathbf{x},\mathbf{y}) = p(\mathbf{x}|\mathbf{y})p(\mathbf{y}) = p(\mathbf{y}|\mathbf{x})p(\mathbf{x})`}</M>（独立时 <M>{String.raw`p(\mathbf{x},\mathbf{y})=p(\mathbf{x})p(\mathbf{y})`}</M>），两边同除以 <M>{String.raw`p(\mathbf{y})`}</M>，就得到整个概率机器人学的总引擎——<strong>贝叶斯定理（Bayes’ Rule，L10P2 Slides 15–17）</strong>：
          </p>
          <MathBlock label="BAYES' RULE FOR ROBOT STATE ESTIMATION">{String.raw`\underbrace{p(\mathbf{x}\mid\mathbf{y})}_{\text{后验 Posterior}}
=
\frac{\overbrace{p(\mathbf{y}\mid\mathbf{x})}^{\text{传感器模型 Likelihood}}\;\overbrace{p(\mathbf{x})}^{\text{先验 Prior}}}{\underbrace{p(\mathbf{y})}_{\text{归一化证据 Evidence}}}
\;\propto\;
p(\mathbf{y}\mid\mathbf{x})\,p(\mathbf{x})`}</MathBlock>
          <ul className="qi-arrow-list">
            <li><strong>先验（A Priori, <M>{String.raw`p(\mathbf{x})`}</M>）：</strong>看新传感器读数<strong>之前</strong>，仅靠运动学模型推测的机器人位置分布。</li>
            <li><strong>似然 / 传感器模型（Likelihood, <M>{String.raw`p(\mathbf{y}\mid\mathbf{x})`}</M>）：</strong>假如机器人真在 <M>{String.raw`\mathbf{x}`}</M>，传感器输出读数 <M>{String.raw`\mathbf{y}`}</M> 的概率密度。</li>
            <li><strong>后验（A Posteriori, <M>{String.raw`p(\mathbf{x}\mid\mathbf{y})`}</M>）：</strong>看完实测数据 <M>{String.raw`\mathbf{y}`}</M> <strong>之后</strong>，修正更新出的全新、更精确的状态分布！</li>
            <li><strong>分母 <M>{String.raw`p(\mathbf{y}) = \int p(\mathbf{y}\mid\mathbf{x})p(\mathbf{x})\,d\mathbf{x}`}</M>：</strong>与状态 <M>{String.raw`\mathbf{x}`}</M> 无关的常数，唯一作用是把分子乘积重新缩放回总面积等于 1！</li>
          </ul>
          <p>
            为了用有限几个数字概括一整条概率分布，我们定义<strong>概率矩（Probability Moments，L10P2 Slide 18）</strong>：
          </p>
          <MathBlock label="0TH, 1ST (MEAN) & 2ND (COVARIANCE) MOMENTS">{String.raw`\text{零阶矩：}\int p(\mathbf{x})\,d\mathbf{x} = 1, \qquad
\text{一阶矩（均值）：}\boldsymbol{\mu} = \mathbb{E}[\mathbf{x}] = \int \mathbf{x}\,p(\mathbf{x})\,d\mathbf{x}`}</MathBlock>
          <MathBlock>{String.raw`\text{二阶中心矩（协方差矩阵）：}\boldsymbol{\Sigma} = \mathbb{E}\!\left[(\mathbf{x}-\boldsymbol{\mu})(\mathbf{x}-\boldsymbol{\mu})^T\right]`}</MathBlock>
          <p>
            <strong>协方差矩阵 <M>{String.raw`\boldsymbol{\Sigma}`}</M> 为什么必是对称半正定（非退化时正定）矩阵？</strong>
            首先 <M>{String.raw`(\mathbf{x}-\boldsymbol{\mu})(\mathbf{x}-\boldsymbol{\mu})^T`}</M> 本身转置不变，故 <M>{String.raw`\boldsymbol{\Sigma}^T = \boldsymbol{\Sigma}`}</M>；其次对任意向量 <M>{String.raw`\mathbf{v}\in\mathbb{R}^N`}</M>，有 <M>{String.raw`\mathbf{v}^T\boldsymbol{\Sigma}\mathbf{v} = \mathbb{E}\!\left[(\mathbf{v}^T(\mathbf{x}-\boldsymbol{\mu}))^2\right] \ge 0`}</M>（平方的期望绝不为负！）——这就和第 4 章对称正定矩阵与谱分解彻底接上头了！
          </p>
        </Prose>
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch10-gauss-1d"
        num="05"
        title="一维高斯贝叶斯融合：卡尔曼增益的诞生（交互实验 + 例题）"
        bridge="把贝叶斯公式落到最经典的高斯分布上：两个高斯钟形曲线相乘时，指数上的配方法会自然推导出卡尔曼增益 K。"
      >
        <Prose>
          <p>
            高斯分布（正态分布）是随机估计的绝对主角，因为它的全部信息只由两个参数完全钉死——中心位置<strong>均值 <M>{String.raw`\mu`}</M></strong> 和离散程度<strong>方差 <M>{String.raw`\sigma^2`}</M></strong>（标准差 <M>{String.raw`\sigma`}</M>）（L10P2 Slide 19）：
          </p>
          <MathBlock label="1D GAUSSIAN PROBABILITY DENSITY FUNCTION">{String.raw`p(x \mid \mu, \sigma^2) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\!\left(-\frac{1}{2}\frac{(x - \mu)^2}{\sigma^2}\right), \qquad x \sim \mathcal{N}(\mu, \sigma^2)`}</MathBlock>
          <p>
            （细心提示：L10P2 Slide 19 标题简写成了 <M>{String.raw`\mathcal{N}(\mu,\sigma)`}</M>，而主体公式严格使用的是方差 <M>{String.raw`\sigma^2`}</M>；做题时务必看清第二项给的是方差还是标准差。）
          </p>
        </Prose>

        <VisualFigure
          src="images/math/ch10_normal_pdf.png"
          alt="不同均值与方差下的一维正态分布概率密度曲线对比"
          title="一维高斯（正态）概率密度曲线：均值 μ 决定中心位置，方差 σ² 决定胖瘦（不确定度）"
          maxWidth={480}
          caption={
            <>
              均值 <M>{String.raw`\mu`}</M> 决定钟形曲线的水平对称轴；方差 <M>{String.raw`\sigma^2`}</M> 越小，曲线越瘦高、峰值越高（例如 <M>{String.raw`\sigma^2 = 0.2`}</M> 的蓝色曲线峰值接近 <M>0.9</M>，若再缩小到 <M>{String.raw`\sigma^2 = 0.1`}</M> 峰值即可超过 1），但每一条曲线下方的总面积都严格等于 1。
            </>
          }
        />

        <PrereqBox title="前置补课：指数上的配方法——为什么两个高斯相乘仍是更窄的高斯，并直接生出卡尔曼增益 K？">
          <p>
            回忆中学两条基本代数法则：① 同底数幂相乘等于指数相加 <M>{String.raw`e^{A}\cdot e^{B} = e^{A+B}`}</M>；② 对任意开口向上的二次式 <M>{String.raw`ax^2 - 2bx + c`}</M>（<M>{String.raw`a > 0`}</M>），<strong>配方法（Completing the Square）</strong>把它整理成完全平方：
          </p>
          <MathBlock>{String.raw`ax^2 - 2bx + c = a\!\left(x - \frac{b}{a}\right)^2 + \text{const}`}</MathBlock>
          <p>
            对照高斯指数 <M>{String.raw`-\frac{1}{2}\cdot\frac{(x-\mu)^2}{\sigma^2}`}</M> 一眼看出：系数 <M>{String.raw`a`}</M> 就是新分布的<strong>精度 <M>{String.raw`1/\sigma_{\text{post}}^2`}</M></strong>，而括号里的中心 <M>{String.raw`\frac{b}{a}`}</M> 就是<strong>新均值 <M>{String.raw`\mu_{\text{post}}`}</M></strong>！
          </p>
          <p>
            现在把先验高斯 <M>{String.raw`\exp\!\bigl(-\frac{(x-\mu_1)^2}{2\sigma_1^2}\bigr)`}</M> 与观测高斯 <M>{String.raw`\exp\!\bigl(-\frac{(x-\mu_2)^2}{2\sigma_2^2}\bigr)`}</M> 相乘，指数直接相加并按 <M>x^2</M> 和 <M>x</M> 合并同类项，立刻读出：
          </p>
          <MathBlock>{String.raw`a = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2} = \frac{1}{\sigma_{\text{post}}^2}, \qquad b = \frac{\mu_1}{\sigma_1^2} + \frac{\mu_2}{\sigma_2^2}`}</MathBlock>
          <p>
            马上得到两个震撼结论：① <strong>精度相加</strong> <M>{String.raw`\frac{1}{\sigma_{\text{post}}^2} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}`}</M>，因此新方差一定严格更小（钟形曲线变得更窄更尖）；② <strong>均值是按精度（<M>{String.raw`1/\sigma^2`}</M>）加权的平均</strong>：
          </p>
          <MathBlock>{String.raw`\mu_{\text{post}} = \frac{b}{a} = \frac{\frac{1}{\sigma_1^2}\mu_1 + \frac{1}{\sigma_2^2}\mu_2}{\frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}} = \frac{\sigma_2^2\mu_1 + \sigma_1^2\mu_2}{\sigma_1^2 + \sigma_2^2} = \mu_1 + \underbrace{\frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2}}_{K}(\mu_2 - \mu_1)`}</MathBlock>
          <p>
            最后一步只需把分子凑成 <M>{String.raw`(\sigma_1^2 + \sigma_2^2)\mu_1 + \sigma_1^2(\mu_2 - \mu_1)`}</M>——这就是大名鼎鼎的<strong>卡尔曼增益 <M>K</M></strong>！
          </p>
        </PrereqBox>

        <Prose>
          <p>
            <strong>完整公式收束：</strong>假设机器人先验位置服从 <M>{String.raw`\mathcal{N}(\mu_1, \sigma_1^2)`}</M>，此刻又来了一个独立传感器观测 <M>{String.raw`\mathcal{N}(\mu_2, \sigma_2^2)`}</M>。由贝叶斯定理 <M>{String.raw`p_{\text{post}}(x) \propto p_1(x)\cdot p_2(x)`}</M> 配方得：
          </p>
          <MathBlock label="COMPLETING THE SQUARE → BAYESIAN GAUSSIAN FUSION">{String.raw`\frac{(x-\mu_1)^2}{\sigma_1^2} + \frac{(x-\mu_2)^2}{\sigma_2^2}
= \left(\frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}\right)x^2 - 2\left(\frac{\mu_1}{\sigma_1^2} + \frac{\mu_2}{\sigma_2^2}\right)x + \text{const}
= \frac{(x - \mu_{\text{post}})^2}{\sigma_{\text{post}}^2} + \text{const}'`}</MathBlock>
          <p>
            <strong>配方结果令人拍案叫绝——两个高斯相乘之后依然是严格的高斯分布！</strong>而且新方差和新均值满足无比优美的公式：
          </p>
          <MathBlock label="EXACT 1D GAUSSIAN FUSION & KALMAN GAIN K">{String.raw`\frac{1}{\sigma_{\text{post}}^2} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}
\implies
\sigma_{\text{post}}^2 = \frac{\sigma_1^2 \sigma_2^2}{\sigma_1^2 + \sigma_2^2} = (1 - K)\sigma_1^2`}</MathBlock>
          <MathBlock>{String.raw`\mu_{\text{post}} = \frac{\sigma_2^2\mu_1 + \sigma_1^2\mu_2}{\sigma_1^2 + \sigma_2^2} = \mu_1 + \underbrace{\frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2}}_{K\text{（卡尔曼增益！）}}(\mu_2 - \mu_1)`}</MathBlock>
          <p>
            盯紧这两个结论，它们是整个卡尔曼滤波最震撼的物理直觉：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>信息永不倒退定理（精度直接相加）：</strong>由于 <M>{String.raw`\frac{1}{\sigma_{\text{post}}^2} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2} > \max\!\left(\frac{1}{\sigma_1^2},\,\frac{1}{\sigma_2^2}\right)`}</M>，<strong>融合后的不确定性 <M>{String.raw`\sigma_{\text{post}}`}</M> 严格小于任意单个传感器</strong>！哪怕第二个传感器很烂，只要它的噪声无偏且方差已知，融合它依然让估计更准！
            </li>
            <li>
              <strong>卡尔曼增益 <M>{String.raw`K = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2} \in (0, 1)`}</M> 的本质就是“信任天平”：</strong>谁方差小（更靠谱），融合均值就向谁靠拢！如果传感器极准（<M>{String.raw`\sigma_2 \to 0`}</M>），则 <M>{String.raw`K \to 1`}</M>，直接采信测量值 <M>{String.raw`\mu_2`}</M>；如果传感器噪声爆炸（<M>{String.raw`\sigma_2 \to \infty`}</M>），则 <M>{String.raw`K \to 0`}</M>，安心维持先验预测 <M>{String.raw`\mu_1`}</M>！
            </li>
          </ul>
        </Prose>

        <GaussianBayesFusionDemo />

        <ExerciseBox
          source="Chapter 10 核心手算例题 · 机器人里程计与激光雷达一维高斯融合"
          title="贝叶斯高斯融合手算：求卡尔曼增益 K、融合后均值 μ_post 与方差 σ²_post"
          defaultOpenSolution
          prompt={
            <div>
              某移动机器人沿直线走廊前进。里程计先验预测其位置服从高斯分布 <M>{String.raw`x \sim \mathcal{N}(\mu_1 = 10.0\,\text{m},\; \sigma_1^2 = 4.0\,\text{m}^2)`}</M>（即标准差 <M>{String.raw`\sigma_1 = 2.0\,\text{m}`}</M>）；同时激光雷达测得其位置服从 <M>{String.raw`z \sim \mathcal{N}(\mu_2 = 11.5\,\text{m},\; \sigma_2^2 = 1.0\,\text{m}^2)`}</M>（标准差 <M>{String.raw`\sigma_2 = 1.0\,\text{m}`}</M>）。
              求贝叶斯融合后的卡尔曼增益 <M>K</M>、后验均值 <M>{String.raw`\mu_{\text{post}}`}</M>、后验方差 <M>{String.raw`\sigma_{\text{post}}^2`}</M> 与后验标准差 <M>{String.raw`\sigma_{\text{post}}`}</M>。
            </div>
          }
          thinking={
            <p>
              激光雷达的方差只有里程计的四分之一（1 vs 4），说明雷达靠谱得多，所以卡尔曼增益 <M>K</M> 一定很大（接近 1），融合后的位置应该紧紧贴着 11.5 m，且标准差一定比 1.0 m 还小！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：计算卡尔曼增益 <M>K</M></strong></p>
              <MathBlock>{String.raw`K = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2} = \frac{4.0}{4.0 + 1.0} = \frac{4}{5} = 0.80`}</MathBlock>
              <p>说明融合时赋予激光雷达 80% 的权重、里程计先验 20% 的权重。</p>

              <p className="mt-2"><strong>第 2 步：计算融合后验均值 <M>{String.raw`\mu_{\text{post}}`}</M>（新息更新形式）</strong></p>
              <MathBlock>{String.raw`\mu_{\text{post}} = \mu_1 + K(\mu_2 - \mu_1) = 10.0 + 0.80 \times (11.5 - 10.0) = 10.0 + 1.2 = 11.2\,\text{m}`}</MathBlock>

              <p className="mt-2"><strong>第 3 步：计算融合后验方差 <M>{String.raw`\sigma_{\text{post}}^2`}</M> 与标准差 <M>{String.raw`\sigma_{\text{post}}`}</M></strong></p>
              <MathBlock>{String.raw`\sigma_{\text{post}}^2 = (1 - K)\sigma_1^2 = (1 - 0.80)\times 4.0 = 0.80\,\text{m}^2 \implies \sigma_{\text{post}} = \sqrt{0.80} \approx 0.8944\,\text{m}`}</MathBlock>
              <p>
                验证信息增益：<M>{String.raw`\sigma_{\text{post}} \approx 0.894\,\text{m} < \min(2.0,\, 1.0) = 1.0\,\text{m}`}</M> ✓！
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>精度倒数双重验算：</strong><M>{String.raw`\frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2} = \frac{1}{4} + \frac{1}{1} = \frac{5}{4} \implies \sigma_{\text{post}}^2 = \frac{4}{5} = 0.80`}</M> ✓；加权平均公式 <M>{String.raw`\frac{1\times 10.0 + 4\times 11.5}{4 + 1} = \frac{56.0}{5} = 11.2`}</M> ✓！两个公式互相锁死，绝不会算错！
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch10-gauss-nd"
        num="06"
        title="多元高斯、协方差椭球与线性变换闭环（交互实验 + 例题）"
        bridge="真实机器人的状态是包含位置、姿态与速度的 N 维向量。把一维高斯推广到高维，并用第 4 章的谱分解看透协方差椭球的几何形状与线性传播规律。"
      >
        <Prose>
          <p>
            真实的机器人状态从来不是一维标量，而是包含位置、姿态、速度的 <M>N</M> 维向量 <M>{String.raw`\mathbf{x}\in\mathbb{R}^N`}</M>（比如 2D 平面的 <M>{String.raw`[p_x,\, p_y]`}</M> 或 1D 运动体的 <M>{String.raw`[p,\, v]`}</M>）。把一维高斯自然推广到 <M>N</M> 维，就得到 <strong>Lecture 10 Part 2 Slides 20–21 的压轴核心公式——多元高斯概率密度（Multivariate Gaussian PDF）</strong>：
          </p>
          <MathBlock label="MULTIVARIATE GAUSSIAN PDF（L10P2 SLIDE 20）">{String.raw`p(\mathbf{x}\mid \boldsymbol{\mu}, \boldsymbol{\Sigma})
=
\frac{1}{\sqrt{(2\pi)^N \det\boldsymbol{\Sigma}}}
\exp\!\left(-\frac{1}{2}(\mathbf{x}-\boldsymbol{\mu})^T \boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu})\right)`}</MathBlock>
          <p>
            其中 <M>{String.raw`\boldsymbol{\mu}\in\mathbb{R}^N`}</M> 是均值向量，<M>{String.raw`\boldsymbol{\Sigma}\in\mathbb{R}^{N\times N}`}</M> 是<strong>对称正定协方差矩阵</strong>（非对角元 <M>{String.raw`\Sigma_{ij} = \rho_{ij}\sigma_i\sigma_j`}</M> 刻画两个状态变量之间的联动相关性！）。
          </p>
          <p>
            <strong>全课程最惊艳的几何闭环（直连第 4 章谱分解！）：</strong>
            多元高斯在空间里长什么样？令指数里的<strong>马氏距离平方（Mahalanobis Distance Squared）</strong>等于常数 <M>c^2</M>，对对称正定阵 <M>{String.raw`\boldsymbol{\Sigma}`}</M> 做第 4 章学过的正交谱分解 <M>{String.raw`\boldsymbol{\Sigma} = \mathbf{Q}\boldsymbol{\Lambda}\mathbf{Q}^T`}</M>（从而 <M>{String.raw`\boldsymbol{\Sigma}^{-1} = \mathbf{Q}\boldsymbol{\Lambda}^{-1}\mathbf{Q}^T`}</M>），并换到特征坐标系 <M>{String.raw`\mathbf{z} = \mathbf{Q}^T(\mathbf{x}-\boldsymbol{\mu})`}</M>：
          </p>
          <MathBlock label="CONFIDENCE ELLIPSOID VIA SPECTRAL DECOMPOSITION">{String.raw`(\mathbf{x}-\boldsymbol{\mu})^T \boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu}) = c^2
\;\Longleftrightarrow\;
\frac{z_1^2}{\lambda_1} + \frac{z_2^2}{\lambda_2} + \cdots + \frac{z_N^2}{\lambda_N} = c^2`}</MathBlock>
          <p>
            <strong>这就是一个旋转的 <M>N</M> 维不确定性置信椭球！</strong>它的几何密码彻底揭晓：
          </p>
          <ul className="qi-arrow-list">
            <li><strong>椭球中心：</strong>均值 <M>{String.raw`\boldsymbol{\mu}`}</M>。</li>
            <li><strong>椭球主轴方向：</strong>协方差矩阵 <M>{String.raw`\boldsymbol{\Sigma}`}</M> 的单位正交特征向量 <M>{String.raw`\mathbf{q}_1, \dots, \mathbf{q}_N`}</M>！</li>
            <li><strong>椭球半轴长度：</strong>沿第 <M>i</M> 主轴的 <M>{String.raw`c\sigma`}</M> 半轴长度恰好等于 <M>{String.raw`c\sqrt{\lambda_i}`}</M>！</li>
          </ul>
          <p>
            <strong>多元高斯的另一大超能力——线性变换保高斯性（卡尔曼预测步的数学基石！）：</strong>
            若随机向量 <M>{String.raw`\mathbf{x} \sim \mathcal{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})`}</M> 经过任意线性运动方程 <M>{String.raw`\mathbf{y} = \mathbf{A}\mathbf{x} + \mathbf{b}`}</M>，那么新状态 <M>{String.raw`\mathbf{y}`}</M> <strong>依然严格服从多元高斯分布</strong>，且均值和协方差直接按三行期望运算法则传播：
          </p>
          <MathBlock label="AFFINE TRANSFORMATION OF A MULTIVARIATE GAUSSIAN">{String.raw`\mathbf{x} \sim \mathcal{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma}),\;\; \mathbf{y} = \mathbf{A}\mathbf{x} + \mathbf{b}
\;\Longrightarrow\;
\mathbf{y} \sim \mathcal{N}\!\left(\mathbf{A}\boldsymbol{\mu} + \mathbf{b},\;\; \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}^T\right)`}</MathBlock>
          <p>
            （证明极短：<M>{String.raw`\mathbb{E}[\mathbf{y}] = \mathbf{A}\mathbb{E}[\mathbf{x}]+\mathbf{b} = \mathbf{A}\boldsymbol{\mu}+\mathbf{b}`}</M>，<M>{String.raw`\boldsymbol{\Sigma}_{\mathbf{y}} = \mathbb{E}[\mathbf{A}(\mathbf{x}-\boldsymbol{\mu})(\mathbf{x}-\boldsymbol{\mu})^T\mathbf{A}^T] = \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}^T`}</M>！记住那个经典的三明治结构 <M>{String.raw`\mathbf{A}\boldsymbol{\Sigma}\mathbf{A}^T`}</M>！）
          </p>
        </Prose>

        <VisualFigure
          src="images/math/ch10_bivariate.png"
          alt="二元高斯分布散点云、边缘分布与协方差等概率椭圆示意"
          title="二元高斯分布散点云、边缘分布与协方差等概率椭圆示意"
          maxWidth={460}
          caption={
            <>
              当二维状态的两个分量存在非零相关性（非对角协方差 <M>{String.raw`\Sigma_{12} \ne 0`}</M>）时，采样点云与等概率轮廓呈现倾斜椭圆：椭圆长短轴方向由协方差矩阵 <M>{String.raw`\boldsymbol{\Sigma}`}</M> 的单位特征向量决定，半轴长度与特征值平方根 <M>{String.raw`\sqrt{\lambda_i}`}</M> 成正比；投影到两根坐标轴上则各自退化为一维边缘高斯钟形曲线。
            </>
          }
        />

        <MultivariateEllipseDemo />

        <ExerciseBox
          source="Chapter 10 核心手算例题 · 2D 协方差椭球谱分解 & 线性运动传播"
          title="求 Σ = [[5,2],[2,2]] 的置信椭球主轴，并用 y = Ax + b 传播到下一时刻"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                Suppose a robot’s 2D state <M>{String.raw`\mathbf{x} = [p,\; v]^T`}</M> (position and velocity) follows a multivariate Gaussian{' '}
                <M>{String.raw`\mathbf{x} \sim \mathcal{N}(\boldsymbol{\mu}, \boldsymbol{\Sigma})`}</M> with:
              </p>
              <MathBlock>{String.raw`\boldsymbol{\mu} = \begin{bmatrix}2\\ 1\end{bmatrix}, \qquad \boldsymbol{\Sigma} = \begin{bmatrix}5 & 2\\ 2 & 2\end{bmatrix}`}</MathBlock>
              <p>
                <strong>(1)</strong> 求 <M>{String.raw`\boldsymbol{\Sigma}`}</M> 的特征值、单位特征向量与 <M>{String.raw`1\sigma`}</M> 置信椭球的半轴长度。
              </p>
              <p>
                <strong>(2)</strong> 经过 <M>{String.raw`\Delta t = 1\,\text{s}`}</M> 匀加速运动（加速度 <M>u = 1</M>），新状态为 <M>{String.raw`\mathbf{y} = \mathbf{A}\mathbf{x} + \mathbf{b}`}</M>，其中 <M>{String.raw`\mathbf{A} = \begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix},\; \mathbf{b} = \begin{bmatrix}0.5\\ 1\end{bmatrix}`}</M>。求新分布 <M>{String.raw`\mathcal{N}(\boldsymbol{\mu}_y, \boldsymbol{\Sigma}_y)`}</M>。
              </p>
            </div>
          }
          thinking={
            <p>
              第 (1) 问就是第 4 章的 2×2 对称矩阵谱分解！第 (2) 问直接套公式 <M>{String.raw`\boldsymbol{\mu}_y = \mathbf{A}\boldsymbol{\mu}+\mathbf{b}`}</M> 和三明治公式 <M>{String.raw`\boldsymbol{\Sigma}_y = \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}^T`}</M>，注意观察速度的不确定性如何在 1 秒内“渗入”位置方差里！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 求 <M>{String.raw`\boldsymbol{\Sigma}`}</M> 的特征值与置信椭球主轴：</strong></p>
              <MathBlock>{String.raw`\det(\lambda\mathbf{I} - \boldsymbol{\Sigma}) = (\lambda - 5)(\lambda - 2) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0`}</MathBlock>
              <p>得特征值 <M>{String.raw`\lambda_1 = 6,\; \lambda_2 = 1`}</M>（全为正，确认对称正定 ✓！）。对应单位特征向量：</p>
              <MathBlock>{String.raw`\lambda_1 = 6:\; \begin{bmatrix}-1 & 2\\ 2 & -4\end{bmatrix}\mathbf{v}_1 = \mathbf{0} \implies \mathbf{q}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix}2\\ 1\end{bmatrix},
\qquad
\lambda_2 = 1:\; \mathbf{q}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix}-1\\ 2\end{bmatrix}`}</MathBlock>
              <p>
                因此 <M>{String.raw`1\sigma`}</M> 椭球长半轴长度为 <M>{String.raw`\sqrt{\lambda_1} = \sqrt{6} \approx 2.449`}</M>（沿 <M>{String.raw`\mathbf{q}_1`}</M>，倾角 <M>{String.raw`\arctan(1/2)\approx 26.6^\circ`}</M>），短半轴长度为 <M>{String.raw`\sqrt{\lambda_2} = 1`}</M>（沿 <M>{String.raw`\mathbf{q}_2`}</M>）！点击上方交互实验 2 的按钮 <code>例题 Σ=[[5,2],[2,2]]</code> 即可直接看到它！
              </p>

              <p className="mt-2"><strong>(2) 线性变换传播均值与协方差：</strong></p>
              <MathBlock>{String.raw`\boldsymbol{\mu}_y = \mathbf{A}\boldsymbol{\mu} + \mathbf{b} = \begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix}\begin{bmatrix}2\\ 1\end{bmatrix} + \begin{bmatrix}0.5\\ 1\end{bmatrix} = \begin{bmatrix}3.5\\ 2\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\boldsymbol{\Sigma}_y = \mathbf{A}\boldsymbol{\Sigma}\mathbf{A}^T
= \begin{bmatrix}1 & 1\\ 0 & 1\end{bmatrix}\begin{bmatrix}5 & 2\\ 2 & 2\end{bmatrix}\begin{bmatrix}1 & 0\\ 1 & 1\end{bmatrix}
= \begin{bmatrix}7 & 4\\ 2 & 2\end{bmatrix}\begin{bmatrix}1 & 0\\ 1 & 1\end{bmatrix}
= \begin{bmatrix}11 & 4\\ 4 & 2\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>神级面积守恒验算：</strong>因为剪切矩阵 <M>{String.raw`\det(\mathbf{A}) = 1`}</M>，变换前后椭球面积（正比于 <M>{String.raw`\sqrt{\det\boldsymbol{\Sigma}}`}</M>）必须严格不变！核验：<M>{String.raw`\det(\boldsymbol{\Sigma}_y) = 11\times 2 - 4^2 = 22 - 16 = 6 = \det(\boldsymbol{\Sigma})`}</M> ✓！但位置方差从 5 暴涨到 11（<M>{String.raw`5 + 2 + 2\times 2 = 11`}</M>），这就是机器人纯靠预测越跑越发散的数学真相！
            </p>
          }
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch10-kalman-bridge"
        num="07"
        title="收官桥梁：卡尔曼滤波五公式直觉总览与全课程闭环"
        bridge="把“高斯线性传播（预测）”与“高斯贝叶斯融合（更新）”首尾相连，就得到了贯穿整个现代机器人状态估计的卡尔曼滤波闭环。"
      >
        <Prose>
          <p>
            现在把第 05 节的<strong>高斯贝叶斯融合</strong>和第 06 节的<strong>高斯线性变换传播</strong>拼在一起，就自然得到了<strong>卡尔曼滤波器（Kalman Filter）五大核心公式</strong>：它就是一个不断循环的<strong>「预测（Predict）↔ 更新（Update）」</strong>两步闭环。
          </p>
        </Prose>

        <VisualFigure
          src="images/math/ch10_kalman.png"
          alt="卡尔曼滤波预测与更新交替迭代闭环结构图"
          title="卡尔曼滤波核心闭环：模型预测（Prediction）与传感器测量更新（Update）交替迭代"
          maxWidth={520}
          caption={
            <>
              每一拍循环都由两步衔接：① <strong>预测步</strong>利用状态转移矩阵 <M>{String.raw`\mathbf{F}_k`}</M> 向前推进均值，并按 <M>{String.raw`\mathbf{F}_k\mathbf{P}\mathbf{F}_k^T + \mathbf{Q}_k`}</M> 传播协方差（不确定椭球膨胀）；② <strong>更新步</strong>计算最优卡尔曼增益 <M>{String.raw`\mathbf{K}_k`}</M>，用传感器残差修正估计并按 <M>{String.raw`(\mathbf{I}-\mathbf{K}_k\mathbf{H}_k)\mathbf{P}_{k|k-1}`}</M> 收缩协方差，送入下一时刻。
            </>
          }
        />

        <TheoremCard
          title="一维到高维卡尔曼滤波核心对应"
          formula={String.raw`\mathbf{K}_k = \mathbf{P}_{k|k-1}\mathbf{H}_k^T\bigl(\mathbf{H}_k\mathbf{P}_{k|k-1}\mathbf{H}_k^T + \mathbf{R}_k\bigr)^{-1}, \qquad \mathbf{P}_{k|k} = (\mathbf{I} - \mathbf{K}_k\mathbf{H}_k)\mathbf{P}_{k|k-1}`}
          parts={[
            {
              token: <M>{String.raw`\mathbf{P}_{k|k-1}`}</M>,
              meaning: <>先验协方差：对应一维的 <M>{String.raw`\sigma_1^2`}</M>（模型预测的不确定度）。</>,
            },
            {
              token: <M>{String.raw`\mathbf{R}_k`}</M>,
              meaning: <>测量噪声协方差：对应一维的 <M>{String.raw`\sigma_2^2`}</M>（传感器的不确定度）。</>,
            },
            {
              token: <M>{String.raw`\mathbf{K}_k`}</M>,
              meaning: <>时变最优增益：退化到标量 <M>{String.raw`\mathbf{H}_k=1`}</M> 时即为 <M>{String.raw`K = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2}`}</M>。</>,
            },
          ]}
        />

        <BlogCallout kind="pitfall" title="期末考纲边界提醒">
          <p>
            本课程 <strong>Lecture 10 Part 2</strong> 课件的直接教学落脚点是<strong>含噪状态空间模型、贝叶斯推断、概率矩（均值/协方差）与一维/多元高斯分布</strong>，并用卡尔曼滤波作为引子与核心应用（Slide 9）。下面给出标准五公式直觉总览，帮助你与 Day 5 的 DR_CAN 卡尔曼视频（<code>D5_07</code>–<code>D5_10</code>）无缝打通；实际期末考题请以老师最终划定的考纲范围为准！
          </p>
        </BlogCallout>

        {/* Clean side-by-side Predict & Update card */}
        <div className="qi-blog-prose grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-2xl bg-card p-5 ring-1 ring-inset ring-border shade-1">
            <div className="font-mono text-[11px] font-semibold tracking-wider text-(--qi-k-tools) uppercase">
              PHASE 1 · 预测步（A Priori 先验传播）
            </div>
            <p className="text-small text-(--qi-ink-2)">
              本质就是第 06 节的<strong>线性变换保高斯性</strong> + 叠加过程噪声方差 <M>{String.raw`\mathbf{Q}_k`}</M>（不确定椭球膨胀！）：
            </p>
            <MathBlock className="my-1">{String.raw`\hat{\mathbf{x}}_{k|k-1} = \mathbf{F}_k\hat{\mathbf{x}}_{k-1|k-1} + \mathbf{B}_k\mathbf{u}_k`}</MathBlock>
            <MathBlock className="my-1">{String.raw`\mathbf{P}_{k|k-1} = \mathbf{F}_k\mathbf{P}_{k-1|k-1}\mathbf{F}_k^T + \mathbf{Q}_k`}</MathBlock>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-card p-5 ring-1 ring-inset ring-border shade-1">
            <div className="font-mono text-[11px] font-semibold tracking-wider text-(--qi-k-chat) uppercase">
              PHASE 2 · 更新步（A Posteriori 贝叶斯融合）
            </div>
            <p className="text-small text-(--qi-ink-2)">
              本质就是第 05 节的<strong>高斯贝叶斯乘法</strong>的矩阵推广（拿到新测量 <M>{String.raw`\mathbf{z}_k`}</M>，不确定椭球瞬间收缩！）：
            </p>
            <MathBlock className="my-1">{String.raw`\mathbf{K}_k = \mathbf{P}_{k|k-1}\mathbf{H}_k^T\bigl(\mathbf{H}_k\mathbf{P}_{k|k-1}\mathbf{H}_k^T + \mathbf{R}_k\bigr)^{-1}`}</MathBlock>
            <MathBlock className="my-1">{String.raw`\hat{\mathbf{x}}_{k|k} = \hat{\mathbf{x}}_{k|k-1} + \mathbf{K}_k\bigl(\mathbf{z}_k - \mathbf{H}_k\hat{\mathbf{x}}_{k|k-1}\bigr)`}</MathBlock>
            <MathBlock className="my-1">{String.raw`\mathbf{P}_{k|k} = (\mathbf{I} - \mathbf{K}_k\mathbf{H}_k)\mathbf{P}_{k|k-1}`}</MathBlock>
          </div>
        </div>

        <ExerciseBox
          source="Kalman Bridge 闭环热身 · 一维卡尔曼滤波单步全流程手算"
          title="从 0 到 1 完整走通一轮「预测 → 卡尔曼增益 → 更新」"
          prompt={
            <div>
              一维小车状态方程 <M>{String.raw`x_k = x_{k-1} + u_k + w_k`}</M>（过程噪声方差 <M>Q = 1</M>），观测方程 <M>{String.raw`z_k = x_k + v_k`}</M>（观测噪声方差 <M>R = 4</M>）。已知初始估计 <M>{String.raw`\hat{x}_{0|0} = 0,\; P_{0|0} = 2`}</M>。在第 1 步控制输入 <M>{String.raw`u_1 = 5`}</M>，传感器读数 <M>{String.raw`z_1 = 6.4`}</M>。手算一轮完整卡尔曼滤波后的 <M>{String.raw`\hat{x}_{1|1}`}</M> 与 <M>{String.raw`P_{1|1}`}</M>！
            </div>
          }
          thinking={
            <p>
              此时 <M>{String.raw`F = 1,\; B = 1,\; H = 1`}</M>，五条矩阵公式全部退化成中学加减乘除！先“预测”让方差从 2 膨胀到 3，再“融合”把传感器读数 6.4 按最优权重吸进来，把方差压得比初始值 2 还要小！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：预测（先验膨胀）</strong></p>
              <MathBlock>{String.raw`\hat{x}_{1|0} = 0 + 5 = 5.0, \qquad P_{1|0} = P_{0|0} + Q = 2 + 1 = 3.0`}</MathBlock>
              <p><strong>第 2 步：计算最优卡尔曼增益 <M>K_1</M></strong></p>
              <MathBlock>{String.raw`K_1 = \frac{P_{1|0}}{P_{1|0} + R} = \frac{3}{3 + 4} = \frac{3}{7} \approx 0.4286`}</MathBlock>
              <p><strong>第 3 步：更新后验估计与后验方差（椭球收缩）</strong></p>
              <MathBlock>{String.raw`\hat{x}_{1|1} = 5.0 + \frac{3}{7}(6.4 - 5.0) = 5.0 + \frac{3}{7}\times\frac{7}{5} = 5.0 + 0.6 = 5.6`}</MathBlock>
              <MathBlock>{String.raw`P_{1|1} = (1 - K_1)P_{1|0} = \frac{4}{7}\times 3 = \frac{12}{7} \approx 1.7143 < P_{0|0} = 2.0`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              看懂这一个循环，你就彻底看透了为什么卡尔曼滤波被称作<strong>“时变最优观测器”</strong>：Luenberger 观测器用<strong>固定增益</strong> <M>{String.raw`\mathbf{K}`}</M> 配置极点，而卡尔曼滤波在每一步根据当前先验方差 <M>{String.raw`\mathbf{P}_{k|k-1}`}</M> 与噪声方差 <M>{String.raw`\mathbf{R}_k`}</M> 的比值，自动算出最小化后验均方误差的最优增益 <M>{String.raw`\mathbf{K}_k`}</M>！
            </p>
          }
        />

        <ConceptCheck
          question={
            <>
              在一维高斯贝叶斯融合中，机器人里程计先验为 <M>{String.raw`\mathcal{N}(\mu_1 = 10,\; \sigma_1^2 = 9)`}</M>，某无偏传感器的测量为 <M>{String.raw`\mathcal{N}(\mu_2 = 16,\; \sigma_2^2 = 3)`}</M>。若该传感器因环境变差导致测量方差 <M>{String.raw`\sigma_2^2`}</M> 骤增至原来的 10 倍（变为 <M>30</M>），关于融合后的后验分布与卡尔曼增益 <M>K</M>，以下哪项判断正确？
            </>
          }
          options={[
            {
              id: 'a',
              correct: true,
              label: (
                <>
                  后验方差 <M>{String.raw`\sigma_{\text{post}}^2`}</M> 仍严格小于先验方差 <M>9</M>，且卡尔曼增益 <M>K</M> 显著减小（融合结果更贴近先验 <M>10</M>）。
                </>
              ),
              feedback: (
                <>
                  完全正确。因为精度相加 <M>{String.raw`\frac{1}{\sigma_{\text{post}}^2} = \frac{1}{9} + \frac{1}{30} > \frac{1}{9}`}</M>，故 <M>{String.raw`\sigma_{\text{post}}^2 = \frac{270}{39} \approx 6.92 < 9`}</M>（融合已知方差的无偏传感器绝不会让估计变差）；同时 <M>{String.raw`K = \frac{\sigma_1^2}{\sigma_1^2+\sigma_2^2}`}</M> 从 <M>{String.raw`\frac{9}{12}=0.75`}</M> 降至 <M>{String.raw`\frac{9}{39}\approx 0.23`}</M>，自动降低对噪声大传感器的信任权重。
                </>
              ),
            },
            {
              id: 'b',
              label: (
                <>
                  因为传感器方差 <M>30</M> 远大于先验方差 <M>9</M>，融合后的后验方差 <M>{String.raw`\sigma_{\text{post}}^2`}</M> 会被拖累得比 <M>9</M> 更大。
                </>
              ),
              feedback: (
                <>
                  这是最常见的直觉误区！只要传感器无偏且方差已知，贝叶斯融合满足精度直接相加 <M>{String.raw`\frac{1}{\sigma_{\text{post}}^2} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}`}</M>，因此后验方差永远严格小于 <M>{String.raw`\min(\sigma_1^2, \sigma_2^2)`}</M>。
                </>
              ),
            },
            {
              id: 'c',
              label: (
                <>
                  卡尔曼增益 <M>{String.raw`K = \frac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}`}</M> 会增大到接近 <M>1</M>，融合均值会紧贴传感器读数 <M>16</M>。
                </>
              ),
              feedback: (
                <>
                  把分子写反了！卡尔曼增益的正确公式是 <M>{String.raw`K = \frac{\sigma_1^2}{\sigma_1^2+\sigma_2^2}`}</M>（分子是先验方差 <M>{String.raw`\sigma_1^2`}</M>）。当传感器噪声 <M>{String.raw`\sigma_2^2 \to \infty`}</M> 时，<M>{String.raw`K \to 0`}</M>，算法应当忽略不可靠的测量、维持先验预测。
                </>
              ),
            },
            {
              id: 'd',
              label: (
                <>
                  融合后验均值始终等于两者的算术平均 <M>{String.raw`\frac{10+16}{2}=13`}</M>，方差只影响曲线宽窄。
                </>
              ),
              feedback: (
                <>
                  只有在两个方差完全相等（<M>{String.raw`\sigma_1^2 = \sigma_2^2`}</M>）时均值才是简单算术平均；一般情形下后验均值严格按精度 <M>{String.raw`1/\sigma^2`}</M> 加权，偏向方差更小、更可信的那一方。
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="template" title="恭喜通关 AIR 5023 全部 10 章精讲博客！">
          <p>
            回头看你走过的完整机器人数学地图：<strong>第 1–4 章</strong>用逻辑证明、向量空间、正交投影最小二乘与谱分解/SVD 锻造了线性代数武器库；<strong>第 5–7 章</strong>用齐次变换、DH 参数、逆运动学雅可比伪逆与牛顿-欧拉/拉格朗日方程给机器人装上了骨骼和肌肉；<strong>第 8–10 章</strong>则用 PID、计算力矩法、Lyapunov 稳定性、Luenberger 状态观测器、分离原理与贝叶斯高斯估计给机器人注入了清醒的大脑与抗噪的感官！
          </p>
          <p>
            考前冲刺强烈建议点击右下角前往<strong>「开卷公式速查卡（全 10 章总复习）」</strong>，配合打印功能整理出你的考场一页纸防错清单——祝你 AIR 5023 期末高分通关！
          </p>
        </BlogCallout>

        <ReferenceVideos
          codes={['D5_03', 'D5_04', 'D5_05', 'D5_06', 'D5_07', 'D5_08', 'D5_09', 'D5_10', 'D5_11', 'L10']}
        />
      </BlogSection>
    </BlogArticleShell>
  );
}
