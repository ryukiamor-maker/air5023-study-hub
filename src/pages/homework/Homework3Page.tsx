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
  { id: 'hw3-q1', num: 'Q1', title: '直流电机建模与极点配置', role: '45 pts · 核心大题' },
  { id: 'hw3-q2', num: 'Q2', title: 'MIMO 维度、能控与能观', role: '15 pts · 秩判据' },
  { id: 'hw3-q3', num: 'Q3', title: '二次型正定 / 负定判定', role: '10 pts · Sylvester' },
  { id: 'hw3-q4', num: 'Q4', title: 'Lyapunov 稳定性与 LaSalle', role: '15 pts · 间接+直接' },
  { id: 'hw3-q5', num: 'Q5', title: '高斯二阶矩公式证明', role: '15 pts · 期望线性' },
];

const TOC: TocHeading[] = [
  { id: 'hw3-q1', num: 'Q1', title: '直流电机状态空间建模、状态反馈与输出反馈极点配置（45 pts）' },
  { id: 'hw3-q2', num: 'Q2', title: 'MIMO 系统维度、能控性与能观性判定（15 pts）' },
  { id: 'hw3-q3', num: 'Q3', title: '三次元二次型的定号性检验（10 pts）' },
  { id: 'hw3-q4', num: 'Q4', title: 'Lyapunov 间接法、直接法、LaSalle 原理与函数构造（15 pts）' },
  { id: 'hw3-q5', num: 'Q5', title: '多维高斯分布二阶矩恒等式证明（15 pts）' },
];

export function Homework3Page() {
  return (
    <BlogArticleShell
      chapterBadge="ASSIGNMENT 3 · 100 PTS"
      title="Assignment 3 全题零基础精解"
      subtitle="完整覆盖 AIR 5023 第三次作业全部 5 道大题（满分 100 分）。每一题均先补齐当前题目所需的线性系统、控制论或概率前置概念，再一步不跳地展开全部代数推导，并标注助教手写答案勘误、Casio fx-999CN CW 计算器验算路径与考场英文答题模板。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 8 part 1-Robot Control', label: 'Lecture 8 Part 1 · Robot Control' },
        { id: 'Lecture 8 part 2-Control Case Study', label: 'Lecture 8 Part 2 · Case Study' },
        { id: 'Lecture 9 Observers', label: 'Lecture 9 · Observers' },
        {
          id: 'Lecture 10 part 2-Probability for Stochastic Estimation',
          label: 'Lecture 10 Part 2 · Probability',
        },
      ]}
      prevChapter={{ route: 'hw-2', label: 'Assignment 2 精解' }}
      nextChapter={{ route: 'vault-playbook', label: '查看 8 页开卷实战 PDF' }}
    >
      {/* Overview Table */}
      <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card shade-2">
        <table className="w-full border-collapse text-left text-body">
          <thead>
            <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-foreground">
              <th className="px-4 py-2.5">题号</th>
              <th className="px-4 py-2.5">分值</th>
              <th className="px-4 py-2.5">核心考点</th>
              <th className="px-4 py-2.5">本页重点提示</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-[13.5px]">
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q1</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-foreground">45 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">DC 电机状态空间建模 + 状态/输出反馈极点配置</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">含助教手写答案两处勘误 + 符号约定对照</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q2</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-foreground">15 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">MIMO 向量维度 + 能控性矩阵 + 能观性矩阵</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">零基础读懂矩阵秩与不可控的物理含义</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q3</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-foreground">10 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">二次型对称矩阵化 + Sylvester 顺序主子式</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">交叉项系数必须除以 2；3×3 行列式逐项手算</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q4</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-foreground">15 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">Lyapunov 间接法、直接法、LaSalle 与函数构造</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">负半定必须补 LaSalle；待定系数法构造严格负定</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q5</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-foreground">15 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">多维高斯分布二阶矩恒等式证明</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">四行标准代数推导，注意矩阵乘法不可交换</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ================================================================= */}
      {/* QUESTION 1 (45 PTS)                                               */}
      {/* ================================================================= */}
      <BlogSection
        id="hw3-q1"
        num="Q1"
        title="直流电机建模与极点配置（45 pts）"
        bridge="这道题占整份作业接近一半的分值，横跨物理建模、状态反馈和输出反馈三步。只要按顺序走完「列物理方程 → 整理为一阶矩阵 → 算特征多项式 → 对应系数解 k」，全程都是可机械执行的确定代数。"
      >
        <ConceptCard term="原题条件与三问拆解" english="Q1 · 45 pts (15 + 15 + 15)">
          <p>
            考虑一台直流电机（DC Motor），其物理参数给定为：电枢电阻 <M>R = 3</M>、电枢电感{' '}
            <M>L = 0.4</M>、力矩常数 <M>K_m = 0.1</M>、粘滞阻尼系数 <M>K_f = 0.1</M>、反电动势常数{' '}
            <M>K_b = 0.2</M>、转子转动惯量 <M>J = 0.02</M>。选取状态向量{' '}
            <M>{String.raw`x = [\theta,\ \dot{\theta},\ i]^T`}</M>（转角、角速度、电枢电流），控制输入为外加电压{' '}
            <M>u = V</M>。
          </p>
          <ul className="qi-arrow-list">
            <li>
              (1) 15 pts：写出该直流电机的状态空间模型 <M>{String.raw`\dot{x} = Ax + Bu`}</M>，并代入数值得到矩阵{' '}
              <M>A, B</M>。
            </li>
            <li>
              (2) 15 pts：设计状态反馈控制律 <M>u = Kx + w</M>（其中{' '}
              <M>{String.raw`K = [k_1,\ k_2,\ k_3]`}</M>），将闭环系统极点配置到{' '}
              <M>{String.raw`-5 \pm i,\ -5`}</M>。
            </li>
            <li>
              (3) 15 pts：若改用输出反馈 <M>u = Ky + w</M>（其中输出方程为 <M>y = Cx</M>），希望将闭环极点配置到{' '}
              <M>{String.raw`-10 \pm i,\ -10`}</M>，请给出求解方法与具体数值结果。
            </li>
          </ul>
        </ConceptCard>

        <PrereqBox title="零基础补课：状态空间、直流电机物理定律与「极点」到底是什么？">
          <p>
            <strong>1. 什么是状态空间模型（State-Space Model）？</strong>
            物理系统通常包含高阶微分方程（比如既有二阶导数 <M>{String.raw`\ddot{\theta}`}</M>，又有一阶导数{' '}
            <M>{String.raw`\dot{i}`}</M>）。状态空间法的做法非常朴素：把描述系统「此刻完整状态」的最小变量集合打包成一个列向量{' '}
            <M>x</M>，再把所有方程改写成<strong>每个状态的一阶时间导数</strong>的线性组合，从而合并成一条简洁的矩阵方程：
          </p>
          <MathBlock>{String.raw`\dot{x} = Ax + Bu`}</MathBlock>
          <p>
            这里 <M>x</M> 是「当前状态」，<M>{String.raw`\dot{x}`}</M> 是「下一瞬间的变化速度」，<M>u</M> 是「外部施加的控制量」（本例是电压 <M>V</M>）。只要把{' '}
            <M>{String.raw`\dot{x}_1, \dot{x}_2, \dot{x}_3`}</M> 各自单独移到等号左边，右边只留{' '}
            <M>x_1, x_2, x_3</M> 和 <M>u</M>，把系数按行抄进矩阵就是 <M>A</M> 和 <M>B</M>。
          </p>
          <p>
            <strong>2. 直流电机的两条基础物理方程（机、电各一条）：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              机械侧（牛顿旋转定律 <M>{String.raw`\text{转动惯量}\times\text{角加速度} = \text{合力矩}`}</M>）：
              通入电流 <M>i</M> 产生电磁驱动力矩 <M>K_m i</M>，同时旋转受到与角速度成正比的粘滞阻力矩{' '}
              <M>{String.raw`K_f \dot{\theta}`}</M>，因此{' '}
              <M>{String.raw`J\ddot{\theta} + K_f\dot{\theta} = K_m i`}</M>。
            </li>
            <li>
              电气侧（基尔霍夫电压定律：外加电压等于回路各元件压降之和）：
              电源电压 <M>V</M> 用来克服三部分压降——电感压降 <M>{String.raw`L\frac{di}{dt}`}</M>、电阻压降{' '}
              <M>Ri</M>，以及转子切割磁感线产生的反电动势 <M>{String.raw`K_b\dot{\theta}`}</M>，因此{' '}
              <M>{String.raw`L\frac{di}{dt} + Ri + K_b\dot{\theta} = V`}</M>。
            </li>
          </ul>
          <p>
            <strong>3. 什么是「极点（Poles）」？为什么状态反馈能移动极点？</strong>
            线性系统 <M>{String.raw`\dot{x} = A_{cl} x`}</M> 的解由指数函数{' '}
            <M>{String.raw`e^{\lambda_k t}`}</M> 叠加而成，其中的指数 <M>{String.raw`\lambda_k`}</M> 就是矩阵{' '}
            <M>{String.raw`A_{cl}`}</M> 的特征值，在控制论中称为<strong>极点</strong>。若极点是复数{' '}
            <M>{String.raw`\lambda = \alpha \pm \beta i`}</M>，根据欧拉公式{' '}
            <M>{String.raw`e^{(\alpha + \beta i)t} = e^{\alpha t}(\cos\beta t + i\sin\beta t)`}</M>：
            实部 <M>{String.raw`\alpha`}</M> 决定衰减快慢（<M>{String.raw`\alpha < 0`}</M> 才稳定，<M>{String.raw`\alpha`}</M> 越负衰减越快，比如 <M>-10</M> 比 <M>-5</M> 收敛快一倍）；虚部 <M>{String.raw`\beta`}</M> 决定振荡频率。
          </p>
          <p>
            原本电机的开环矩阵 <M>A</M> 物理参数已经焊死，极点改不了。但如果我们用传感器读出当前状态 <M>x</M>，按{' '}
            <M>u = Kx + w</M> 动态调节电压（<M>w</M> 为外部参考输入），代入 <M>{String.raw`\dot{x} = Ax + Bu`}</M> 立刻得到：
          </p>
          <MathBlock>{String.raw`\dot{x} = Ax + B(Kx + w) = (A + BK)x + Bw`}</MathBlock>
          <p>
            系统的新动态矩阵变成了 <M>{String.raw`A_{cl} = A + BK`}</M>。通过挑选反馈增益行向量{' '}
            <M>{String.raw`K = [k_1,\ k_2,\ k_3]`}</M> 的数值，我们就能把 <M>{String.raw`A_{cl}`}</M> 的特征值（闭环极点）精准搬到想要的位置——这就是<strong>极点配置（Pole Placement）</strong>。
          </p>
        </PrereqBox>

        <TheoremCard
          title="极点配置的核心方程：闭环特征多项式 = 期望特征多项式"
          formula={String.raw`\det\!\big(sI - (A + BK)\big) \;\equiv\; (s - p_1)(s - p_2)(s - p_3)`}
          parts={[
            {
              token: <M>{String.raw`sI - A_{cl}`}</M>,
              meaning: '把标量 s 放在主对角线上，减去闭环矩阵 A+BK 得到的 3×3 符号矩阵。',
            },
            {
              token: <M>{String.raw`p_1, p_2, p_3`}</M>,
              meaning: '题目指定的三个目标极点；若有共轭复根 a ± bi，优先先两两相乘消去虚数 i。',
            },
            {
              token: '对比系数',
              meaning: '把左右两边都展开成 s³ + c₂s² + c₁s + c₀，令 s²、s¹、s⁰ 系数分别相等即得方程组。',
            },
          ]}
          note={
            <>
              若课程或考题采用负反馈约定 <M>u = -Kx + w</M>，闭环矩阵变为 <M>A - BK</M>，此时解出的{' '}
              <M>K</M> 与 <M>A + BK</M> 版本恰好整体相差一个负号。作答前务必明确写出你采用的控制律符号。
            </>
          }
        />

        {/* Q1 Part 1 */}
        <Prose>
          <p>
            下面按三大问逐步推导。先完成第 (1) 问：把两条物理方程整理为标准状态空间矩阵。
          </p>
        </Prose>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '定义三个状态分量并写出第一条状态方程',
                body: (
                  <>
                    <p>
                      按题意设 <M>{String.raw`x_1 = \theta`}</M>、<M>{String.raw`x_2 = \dot{\theta}`}</M>、
                      <M>{String.raw`x_3 = i`}</M>，输入 <M>u = V</M>。对 <M>x_1</M> 求时间导数，直接得到第一条一阶方程：
                    </p>
                    <MathBlock>{String.raw`\dot{x}_1 = \dot{\theta} = 0\cdot x_1 + 1\cdot x_2 + 0\cdot x_3 + 0\cdot u`}</MathBlock>
                  </>
                ),
              },
              {
                title: '整理机械方程，得到角加速度（第二条状态方程）',
                body: (
                  <>
                    <p>
                      由机械侧方程 <M>{String.raw`J\ddot{\theta} + K_f\dot{\theta} = K_m i`}</M>，把{' '}
                      <M>{String.raw`K_f\dot{\theta}`}</M> 移到右边，再两边同除以 <M>J</M>：
                    </p>
                    <MathBlock>{String.raw`\dot{x}_2 = \ddot{\theta} = -\frac{K_f}{J}\dot{\theta} + \frac{K_m}{J}i = -\frac{K_f}{J}x_2 + \frac{K_m}{J}x_3`}</MathBlock>
                    <p>
                      代入 <M>K_f = 0.1,\ K_m = 0.1,\ J = 0.02</M>：
                      <M>{String.raw`-\frac{K_f}{J} = -\frac{0.1}{0.02} = -5`}</M>，
                      <M>{String.raw`\frac{K_m}{J} = \frac{0.1}{0.02} = 5`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: '整理电气方程，得到电流变化率（第三条状态方程）',
                body: (
                  <>
                    <p>
                      由电气侧方程 <M>{String.raw`L\frac{di}{dt} + Ri + K_b\dot{\theta} = V`}</M>，把{' '}
                      <M>{String.raw`K_b\dot{\theta}`}</M> 与 <M>Ri</M> 移到右边，再两边同除以 <M>L</M>：
                    </p>
                    <MathBlock>{String.raw`\dot{x}_3 = \frac{di}{dt} = -\frac{K_b}{L}\dot{\theta} - \frac{R}{L}i + \frac{1}{L}V = -\frac{K_b}{L}x_2 - \frac{R}{L}x_3 + \frac{1}{L}u`}</MathBlock>
                    <p>
                      代入 <M>K_b = 0.2,\ R = 3,\ L = 0.4</M>：
                      <M>{String.raw`-\frac{K_b}{L} = -\frac{0.2}{0.4} = -0.5`}</M>，
                      <M>{String.raw`-\frac{R}{L} = -\frac{3}{0.4} = -7.5`}</M>，
                      <M>{String.raw`\frac{1}{L} = \frac{1}{0.4} = 2.5`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: '按行拼装状态空间矩阵 A 与输入矩阵 B',
                body: (
                  <>
                    <p>将三条方程的系数依次按 <M>x_1, x_2, x_3</M> 和 <M>u</M> 的列顺序排好，即完成第 (1) 问：</p>
                    <MathBlock label="Q1(1) 最终结果">{String.raw`\dot{x} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & -\dfrac{K_f}{J} & \dfrac{K_m}{J} \\ 0 & -\dfrac{K_b}{L} & -\dfrac{R}{L} \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ \dfrac{1}{L} \end{bmatrix} u = \begin{bmatrix} 0 & 1 & 0 \\ 0 & -5 & 5 \\ 0 & -0.5 & -7.5 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ 2.5 \end{bmatrix} u`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        {/* Q1 Part 2 */}
        <Prose>
          <p>
            接下来做第 (2) 问：状态反馈极点配置。在动手之前，请先看清一份流传甚广的助教手写解答中的两处错误，以免对答案时陷入困惑。
          </p>
        </Prose>

        <BlogCallout kind="pitfall" title="重要勘误：助教手写 HW3 solutions.pdf 中的两处错误">
          <p>
            原作业 PDF 附带的助教手写解答在 Q1(2) 存在两处明显失误，切勿直接背诵其结果：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>符号约定自相矛盾：</strong>题干提示写的是正号形式 <M>u = Kx + w</M>（对应闭环矩阵{' '}
              <M>A + BK</M>），但手写解答在中途直接套用了 <M>A - BK</M>，导致整体符号相反。
            </li>
            <li>
              <strong>行列式展开算错：</strong>手写解答展开 3×3 行列式时系数算错，算出了{' '}
              <M>k_3 = 4,\ k_2 = 5,\ k_1 = 26</M>。把这组数代回闭环矩阵检验：若按{' '}
              <M>A - BK</M> 算，特征多项式是{' '}
              <M>{String.raw`s^3 + 22.5s^2 + 152.5s + 325`}</M>；若按 <M>A + BK</M> 算更是{' '}
              <M>{String.raw`s^3 + 2.5s^2 - 72.5s - 325`}</M>（甚至不稳定），两者都与期望多项式{' '}
              <M>{String.raw`s^3 + 15s^2 + 76s + 130`}</M> 完全不符！
            </li>
          </ul>
          <p>
            下面的推导经过逐项代数与多项式求根双重验算，保证 100% 准确；同时会给出 <M>A + BK</M> 与{' '}
            <M>A - BK</M> 两种约定的对应答案。
          </p>
        </BlogCallout>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '写出闭环矩阵 A + BK 与符号矩阵 sI − (A + BK)',
                body: (
                  <>
                    <p>
                      设状态反馈增益 <M>{String.raw`K = [k_1,\ k_2,\ k_3]`}</M>，按题干提示{' '}
                      <M>u = Kx + w</M>，先计算外积 <M>BK</M>：
                    </p>
                    <MathBlock>{String.raw`BK = \begin{bmatrix} 0 \\ 0 \\ 2.5 \end{bmatrix} \begin{bmatrix} k_1 & k_2 & k_3 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 2.5k_1 & 2.5k_2 & 2.5k_3 \end{bmatrix}`}</MathBlock>
                    <p>
                      注意到 <M>BK</M> 只有第三行非零，因此相加后仅第三行发生变化：
                    </p>
                    <MathBlock>{String.raw`A_{cl} = A + BK = \begin{bmatrix} 0 & 1 & 0 \\ 0 & -5 & 5 \\ 2.5k_1 & -0.5 + 2.5k_2 & -7.5 + 2.5k_3 \end{bmatrix}`}</MathBlock>
                    <p>
                      用 <M>sI</M> 减去 <M>{String.raw`A_{cl}`}</M>（对角线用 <M>s</M> 减，非对角线全部变号）：
                    </p>
                    <MathBlock>{String.raw`sI - (A + BK) = \begin{bmatrix} s & -1 & 0 \\ 0 & s + 5 & -5 \\ -2.5k_1 & 0.5 - 2.5k_2 & s + 7.5 - 2.5k_3 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '沿第一列展开 3×3 行列式（利用第 2 行第 1 列的 0）',
                body: (
                  <>
                    <p>
                      第一列有三个元素：<M>s</M>（位置 1,1，代数余子式符号为 <M>+</M>）、<M>0</M>（跳过）、
                      <M>-2.5k_1</M>（位置 3,1，符号为 <M>{String.raw`(-1)^{3+1} = +`}</M>）。因此只需算两个 2×2 行列式：
                    </p>
                    <MathBlock>{String.raw`\det\!\big(sI - (A+BK)\big) = s \cdot \det\begin{bmatrix} s+5 & -5 \\ 0.5 - 2.5k_2 & s + 7.5 - 2.5k_3 \end{bmatrix} + (-2.5k_1)\cdot \det\begin{bmatrix} -1 & 0 \\ s+5 & -5 \end{bmatrix}`}</MathBlock>
                    <p>先仔细展开第一个 2×2 行列式（主对角线相乘减去副对角线相乘）：</p>
                    <MathBlock>{String.raw`\begin{aligned}
&(s+5)(s + 7.5 - 2.5k_3) - (-5)(0.5 - 2.5k_2) \\
&= s^2 + (5 + 7.5 - 2.5k_3)s + 5(7.5 - 2.5k_3) + 5(0.5 - 2.5k_2) \\
&= s^2 + (12.5 - 2.5k_3)s + (37.5 - 12.5k_3 + 2.5 - 12.5k_2) \\
&= s^2 + (12.5 - 2.5k_3)s + (40 - 12.5k_3 - 12.5k_2)
\end{aligned}`}</MathBlock>
                    <p>再算第二个 2×2 行列式：</p>
                    <MathBlock>{String.raw`(-2.5k_1)\cdot\big[(-1)(-5) - 0\cdot(s+5)\big] = (-2.5k_1)\cdot 5 = -12.5k_1`}</MathBlock>
                    <p>将第一部分乘以 <M>s</M> 后与第二部分合并，得到闭环特征多项式（记好这条通用式，第 3 问还能直接复用）：</p>
                    <MathBlock label="闭环特征多项式（A + BK）">{String.raw`p_{cl}(s) = s^3 + (12.5 - 2.5k_3)s^2 + (40 - 12.5k_3 - 12.5k_2)s - 12.5k_1`}</MathBlock>
                  </>
                ),
              },
              {
                title: '展开期望极点 −5 ± i, −5 对应的目标多项式',
                body: (
                  <>
                    <p>
                      先把一对共轭复根相乘（利用平方差公式 <M>{String.raw`(a-bi)(a+bi) = a^2 + b^2`}</M> 立刻消去虚数{' '}
                      <M>i</M>）：
                    </p>
                    <MathBlock>{String.raw`\big(s - (-5 + i)\big)\big(s - (-5 - i)\big) = \big((s+5) - i\big)\big((s+5) + i\big) = (s+5)^2 + 1 = s^2 + 10s + 26`}</MathBlock>
                    <p>再乘以第三个实极点因子 <M>(s + 5)</M>：</p>
                    <MathBlock>{String.raw`\begin{aligned}
p_d(s) &= (s^2 + 10s + 26)(s + 5) \\
&= s^3 + 5s^2 + 10s^2 + 50s + 26s + 130 \\
&= s^3 + 15s^2 + 76s + 130
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '逐项比对系数，由高次向低次依次解出 k₃, k₂, k₁',
                body: (
                  <>
                    <p>令 <M>{String.raw`p_{cl}(s) \equiv p_d(s)`}</M>，三个幂次的系数逐一相等：</p>
                    <MathBlock>{String.raw`\begin{aligned}
s^2\text{ 项：}\quad & 12.5 - 2.5k_3 = 15 &&\implies -2.5k_3 = 2.5 &&\implies k_3 = -1 \\[4pt]
s^1\text{ 项：}\quad & 40 - 12.5k_3 - 12.5k_2 = 76 &&\implies 40 - 12.5(-1) - 12.5k_2 = 76 \\
& &&\implies 52.5 - 12.5k_2 = 76 \\
& &&\implies -12.5k_2 = 23.5 &&\implies k_2 = -\frac{23.5}{12.5} = -1.88 \\[4pt]
s^0\text{ 项：}\quad & -12.5k_1 = 130 &&\implies k_1 = -\frac{130}{12.5} = -10.4
\end{aligned}`}</MathBlock>
                    <p>因此状态反馈增益向量为：</p>
                    <MathBlock label="Q1(2) 最终结果">{String.raw`\begin{aligned}
\text{若 } u = Kx + w \;(A + BK):\quad & K = \begin{bmatrix} -10.4 & -1.88 & -1 \end{bmatrix} \\
\text{若 } u = -Kx + w \;(A - BK):\quad & K = \begin{bmatrix} 10.4 & 1.88 & 1 \end{bmatrix}
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW：10 秒验算 3 次特征多项式">
          <p>
            解完 <M>k_1, k_2, k_3</M> 后，先把它代回 <M>{String.raw`p_{cl}(s)`}</M> 算出三个数字系数（应得{' '}
            <M>1,\ 15,\ 76,\ 130</M>），然后用计算器反查根是否正好是 <M>{String.raw`-5 \pm i, -5`}</M>：
          </p>
          <p>
            按 <strong>HOME</strong> → 选择 <strong>方程</strong> → <strong>多项式</strong> → 选 <strong>3 次</strong> → 依次输入{' '}
            <M>1,\ 15,\ 76,\ 130</M> 并每次按 <strong>EXE</strong>。屏幕直接给出{' '}
            <M>x_1 = -5</M>、<M>x_2 = -5 + i</M>、<M>x_3 = -5 - i</M>，100% 确认展开与解方程零误差。
          </p>
        </BlogCallout>

        {/* Q1 Part 3 */}
        <Prose>
          <p>
            最后看第 (3) 问：输出反馈极点配置到 <M>{String.raw`-10 \pm i,\ -10`}</M>。先通过左右对比彻底分清「状态反馈」和「输出反馈」的差异。
          </p>
        </Prose>

        <CompareDuo
          leftLabel="状态反馈（State Feedback）"
          rightLabel="输出反馈（Output Feedback）"
          left={
            <>
              <p>假设所有状态 <M>{String.raw`x = [\theta, \dot{\theta}, i]^T`}</M> 都能直接测到。</p>
              <p>
                控制律 <M>{String.raw`u = K_{\text{state}} x + w`}</M>，闭环矩阵为 <M>{String.raw`A + B K_{\text{state}}`}</M>。
              </p>
              <p>只要系统能控，任意目标极点都一定有唯一解。</p>
            </>
          }
          right={
            <>
              <p>现实中传感器只能测到输出 <M>y = Cx</M>（可能维度少于状态数，或是状态的线性组合）。</p>
              <p>
                控制律 <M>{String.raw`u = K_{out} y + w = K_{out} C x + w`}</M>，闭环矩阵为{' '}
                <M>{String.raw`A + B K_{out} C`}</M>。
              </p>
              <p>
                本质上是把「等效状态增益」限制为 <M>{String.raw`K_{out} C`}</M> 的形式，能否配准取决于矩阵 <M>C</M>。
              </p>
            </>
          }
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '展开新期望极点 −10 ± i, −10 对应的目标多项式',
                body: (
                  <>
                    <p>先乘共轭复根，再乘实根 <M>(s + 10)</M>：</p>
                    <MathBlock>{String.raw`\begin{aligned}
p_d^{(3)}(s) &= \big((s+10)^2 + 1\big)(s + 10) \\
&= (s^2 + 20s + 101)(s + 10) \\
&= s^3 + 10s^2 + 20s^2 + 200s + 101s + 1010 \\
&= s^3 + 30s^2 + 301s + 1010
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '直接复用第 (2) 问的特征多项式，求出等效状态反馈增益 K_state = K_out C',
                body: (
                  <>
                    <p>
                      记 <M>{String.raw`\tilde{K} = K_{out} C = [\tilde{k}_1,\ \tilde{k}_2,\ \tilde{k}_3]`}</M>。
                      因为 <M>{String.raw`A + B K_{out} C = A + B\tilde{K}`}</M>，其闭环特征多项式与第 (2) 问完全同形：
                    </p>
                    <MathBlock>{String.raw`s^3 + (12.5 - 2.5\tilde{k}_3)s^2 + (40 - 12.5\tilde{k}_3 - 12.5\tilde{k}_2)s - 12.5\tilde{k}_1 \;\equiv\; s^3 + 30s^2 + 301s + 1010`}</MathBlock>
                    <p>逐项比对系数：</p>
                    <MathBlock>{String.raw`\begin{aligned}
s^2\text{ 项：}\quad & 12.5 - 2.5\tilde{k}_3 = 30 &&\implies -2.5\tilde{k}_3 = 17.5 &&\implies \tilde{k}_3 = -7 \\[4pt]
s^1\text{ 项：}\quad & 40 - 12.5(-7) - 12.5\tilde{k}_2 = 301 &&\implies 127.5 - 12.5\tilde{k}_2 = 301 \\
& &&\implies -12.5\tilde{k}_2 = 173.5 &&\implies \tilde{k}_2 = -\frac{173.5}{12.5} = -13.88 \\[4pt]
s^0\text{ 项：}\quad & -12.5\tilde{k}_1 = 1010 &&\implies \tilde{k}_1 = -\frac{1010}{12.5} = -80.8
\end{aligned}`}</MathBlock>
                    <p>因此所需等效状态反馈增益为：</p>
                    <MathBlock>{String.raw`K_{\text{state}} = \begin{bmatrix} -80.8 & -13.88 & -7 \end{bmatrix} \quad\text{（若用 } A - BKC \text{ 则为 } \begin{bmatrix} 80.8 & 13.88 & 7 \end{bmatrix}\text{）}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '根据考题给出的输出矩阵 C，分两种情形给出输出反馈增益 K_out',
                body: (
                  <>
                    <p>原题未给出具体的 <M>C</M> 矩阵，考场上按 <M>C</M> 的形状分两种情况收尾：</p>
                    <ul className="qi-arrow-list">
                      <li>
                        <strong>情形 A：<M>C</M> 是可逆的 3×3 方阵（<M>{String.raw`\det C \neq 0`}</M>）</strong>——
                        直接右乘 <M>{String.raw`C^{-1}`}</M> 解出精确输出反馈增益：
                        <MathBlock>{String.raw`K_{out} C = K_{\text{state}} \implies K_{out} = K_{\text{state}}\, C^{-1} = \begin{bmatrix} -80.8 & -13.88 & -7 \end{bmatrix} C^{-1}`}</MathBlock>
                        （特别地，若 <M>C = I_3</M>，则 <M>{String.raw`K_{out} = K_{\text{state}}`}</M>。）
                      </li>
                      <li>
                        <strong>情形 B：<M>{String.raw`C \in \mathbb{R}^{p \times 3}`}</M> 是扁矩阵（<M>{String.raw`p < 3`}</M>，例如只测位置 <M>{String.raw`C = [1, 0, 0]`}</M>）</strong>——
                        将 <M>{String.raw`K_{out} C`}</M> 直接代入 <M>{String.raw`\det(sI - (A + B K_{out} C)) = s^3 + 30s^2 + 301s + 1010`}</M>。
                        由于未知数个数 <M>p</M> 少于 3 个独立系数方程，方程组通常无精确解——此时静态输出反馈无法任意配置全部极点，工程上需结合 <strong>状态观测器（State Observer）</strong>与分离原理先估计出 <M>{String.raw`\hat{x}`}</M>，再施加 <M>{String.raw`u = K_{\text{state}}\hat{x} + w`}</M>。
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="template" title="Q1 考场英文标准答法">
          <p>
            <strong>(1)</strong> Defining the state vector <M>{String.raw`x = [\theta, \dot{\theta}, i]^T`}</M> and input{' '}
            <M>u = V</M>, the mechanical and electrical equations{' '}
            <M>{String.raw`J\ddot{\theta} + K_f\dot{\theta} = K_m i`}</M> and{' '}
            <M>{String.raw`L\dot{i} + Ri + K_b\dot{\theta} = V`}</M> yield{' '}
            <M>{String.raw`\dot{x} = Ax + Bu`}</M> with the numerical matrices above.
          </p>
          <p>
            <strong>(2)</strong> With state feedback <M>u = Kx + w</M>, the closed-loop system matrix is{' '}
            <M>{String.raw`A_{cl} = A + BK`}</M>. Equating{' '}
            <M>{String.raw`\det(sI - (A+BK)) = s^3 + (12.5-2.5k_3)s^2 + (40-12.5k_3-12.5k_2)s - 12.5k_1`}</M> to the desired polynomial{' '}
            <M>{String.raw`((s+5)^2+1)(s+5) = s^3 + 15s^2 + 76s + 130`}</M> gives{' '}
            <M>{String.raw`K = [-10.4,\ -1.88,\ -1]`}</M> (or <M>{String.raw`[10.4,\ 1.88,\ 1]`}</M> under{' '}
            <M>u = -Kx + w</M>).
          </p>
          <p>
            <strong>(3)</strong> With output feedback <M>{String.raw`u = K_{out}y + w = K_{out}Cx + w`}</M>, matching{' '}
            <M>{String.raw`((s+10)^2+1)(s+10) = s^3 + 30s^2 + 301s + 1010`}</M> requires{' '}
            <M>{String.raw`K_{out}C = [-80.8,\ -13.88,\ -7]`}</M>. If <M>C</M> is invertible,{' '}
            <M>{String.raw`K_{out} = [-80.8,\ -13.88,\ -7]C^{-1}`}</M>; if <M>C</M> is rectangular (<M>p &lt; 3</M>), static output feedback generally has no exact solution and a state observer is required.
          </p>
        </BlogCallout>
      </BlogSection>

      {/* ================================================================= */}
      {/* QUESTION 2 (15 PTS)                                               */}
      {/* ================================================================= */}
      <BlogSection
        id="hw3-q2"
        num="Q2"
        title="MIMO 系统维度、能控性与能观性判定（15 pts）"
        bridge="这道题检验多输入多输出（MIMO）系统的三件基本功：看懂矩阵尺寸、构造能控性矩阵与能观性矩阵、判定矩阵的秩是否满秩。"
      >
        <ConceptCard term="原题条件与三问拆解" english="Q2 · 15 pts">
          <p>给定线性时不变（LTI）系统：</p>
          <MathBlock>{String.raw`\dot{x} = \begin{bmatrix} -3 & 1 \\ 1 & -3 \end{bmatrix} x + \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} u, \qquad y = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} x`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>(1) 确定向量 <M>x, u, y</M> 各自的维度。</li>
            <li>(2) 判断该系统是否能控（Controllable）。</li>
            <li>(3) 判断该系统是否能观（Observable）。</li>
          </ul>
        </ConceptCard>

        <PrereqBox title="零基础补课：矩阵尺寸匹配、能控 / 能观直觉与「矩阵的秩」">
          <p>
            <strong>1. 矩阵乘法尺寸口诀：「内标相等才能乘，外标决定新尺寸」。</strong>
            在标准状态空间方程 <M>{String.raw`\dot{x} = Ax + Bu`}</M> 与 <M>y = Cx</M> 中，只要记清三个字母：
            状态数 <M>n</M>、输入数 <M>m</M>、输出数 <M>p</M>，则必然有：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <M>A</M> 是 <M>n \times n</M> 方阵，<M>x</M> 是 <M>n \times 1</M> 列向量；
            </li>
            <li>
              <M>B</M> 是 <M>n \times m</M> 矩阵，<M>u</M> 是 <M>m \times 1</M> 列向量（<M>B</M> 的列数 = 输入个数）；
            </li>
            <li>
              <M>C</M> 是 <M>p \times n</M> 矩阵，<M>y</M> 是 <M>p \times 1</M> 列向量（<M>C</M> 的行数 = 输出个数）。
            </li>
          </ul>
          <p>
            <strong>2. 能控性 vs 能观性（一句白话）：</strong>
            <strong>能控性（Controllability）</strong>问的是「手里的控制旋钮 <M>u</M> 够不够力，能不能把系统状态 <M>x</M> 从任意起点开到任意目标点？」；
            <strong>能观性（Observability）</strong>问的是「只靠盯着传感器读数 <M>y(t)</M> 的变化，能不能反推出内部隐藏的全部状态 <M>x(t)</M>？」。
          </p>
          <p>
            <strong>3. 什么是矩阵的秩（Rank）？</strong>
            秩就是矩阵里<strong>真正互相独立（不成比例、不能互相线性凑出来）的行（或列）的最大个数</strong>。
            对于本题这种 <M>n = 2</M> 的系统，判满秩（<M>{String.raw`\operatorname{rank} = 2`}</M>）非常简单：
            只要能从矩阵里挑出一个 2×2 子块，其行列式 <M>{String.raw`\det \neq 0`}</M>（等价于两行不成比例），就立刻说明满秩 <M>{String.raw`\operatorname{rank} = 2`}</M>；反之如果所有行都成比例（甚至完全相同），那秩就只有 1。
          </p>
        </PrereqBox>

        <TheoremCard
          title="Kalman 能控性与能观性秩判据（n 维系统）"
          formula={String.raw`\mathcal{C} = \begin{bmatrix} B & AB & \cdots & A^{n-1}B \end{bmatrix}, \qquad \mathcal{O} = \begin{bmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{bmatrix}`}
          parts={[
            {
              token: '能控判定',
              meaning: (
                <>
                  系统能控 <M>{String.raw`\iff \operatorname{rank}(\mathcal{C}) = n`}</M>（横向拼接）。
                </>
              ),
            },
            {
              token: '能观判定',
              meaning: (
                <>
                  系统能观 <M>{String.raw`\iff \operatorname{rank}(\mathcal{O}) = n`}</M>（纵向堆叠）。
                </>
              ),
            },
            {
              token: '本题 n = 2',
              meaning: (
                <>
                  只需算到一次幂：<M>{String.raw`\mathcal{C} = [B\;\; AB]`}</M>、<M>{String.raw`\mathcal{O} = [C;\ CA]`}</M>。
                </>
              ),
            },
          ]}
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '第 (1) 问：由矩阵尺寸直接读出 x, u, y 的维度',
                body: (
                  <>
                    <p>
                      读出已知矩阵的行列数：<M>A</M> 是 <M>2 \times 2</M>，<M>B</M> 是 <M>2 \times 2</M>，<M>C</M> 是{' '}
                      <M>2 \times 2</M>。因此状态数 <M>n = 2</M>、输入数 <M>m = 2</M>、输出数 <M>p = 2</M>：
                    </p>
                    <MathBlock label="Q2(1) 最终结果">{String.raw`x \in \mathbb{R}^{2 \times 1}, \qquad u \in \mathbb{R}^{2 \times 1}, \qquad y \in \mathbb{R}^{2 \times 1}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (2) 问：计算 AB 并构造能控性矩阵 𝒞 = [B  AB]',
                body: (
                  <>
                    <p>按行乘列逐元素计算 <M>AB</M>：</p>
                    <MathBlock>{String.raw`AB = \begin{bmatrix} -3 & 1 \\ 1 & -3 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} (-3)(1) + (1)(1) & (-3)(1) + (1)(1) \\ (1)(1) + (-3)(1) & (1)(1) + (-3)(1) \end{bmatrix} = \begin{bmatrix} -2 & -2 \\ -2 & -2 \end{bmatrix}`}</MathBlock>
                    <p>横向拼出 2×4 能控性矩阵：</p>
                    <MathBlock>{String.raw`\mathcal{C} = \begin{bmatrix} B & AB \end{bmatrix} = \begin{bmatrix} 1 & 1 & -2 & -2 \\ 1 & 1 & -2 & -2 \end{bmatrix}`}</MathBlock>
                    <p>
                      观察可见：第 2 行与第 1 行完全相同！做一次初等行变换 <M>R_2 \leftarrow R_2 - R_1</M> 得到{' '}
                      <M>{String.raw`\begin{bmatrix} 1 & 1 & -2 & -2 \\ 0 & 0 & 0 & 0 \end{bmatrix}`}</M>，仅剩 1 个非零行。
                    </p>
                    <MathBlock label="Q2(2) 最终结果">{String.raw`\operatorname{rank}(\mathcal{C}) = 1 < n = 2 \implies \text{系统不可控（Uncontrollable）}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (3) 问：计算 CA 并构造能观性矩阵 𝒪 = [C; CA]',
                body: (
                  <>
                    <p>先逐元素计算 <M>CA</M>：</p>
                    <MathBlock>{String.raw`CA = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} -3 & 1 \\ 1 & -3 \end{bmatrix} = \begin{bmatrix} (1)(-3)+(1)(1) & (1)(1)+(1)(-3) \\ (1)(-3)+(-1)(1) & (1)(1)+(-1)(-3) \end{bmatrix} = \begin{bmatrix} -2 & -2 \\ -4 & 4 \end{bmatrix}`}</MathBlock>
                    <p>纵向堆叠成 4×2 能观性矩阵：</p>
                    <MathBlock>{String.raw`\mathcal{O} = \begin{bmatrix} C \\ CA \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 1 & -1 \\ -2 & -2 \\ -4 & 4 \end{bmatrix}`}</MathBlock>
                    <p>
                      取前两行构成 2×2 子矩阵（其实就是 <M>C</M> 本身），计算其行列式：
                    </p>
                    <MathBlock>{String.raw`\det\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = (1)(-1) - (1)(1) = -2 \neq 0`}</MathBlock>
                    <p>
                      因为 <M>{String.raw`\mathcal{O}`}</M> 只有 2 列，秩最大不超过 2，而已经找到了一个行列式非零的 2×2 子块，所以满秩：
                    </p>
                    <MathBlock label="Q2(3) 最终结果">{String.raw`\operatorname{rank}(\mathcal{O}) = 2 = n \implies \text{系统可观（Observable）}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="intuition" title="直觉洞察：为什么这个系统「不可控」却「直接可观」？">
          <p>
            把方程拆开写：
            <M>{String.raw`\dot{x}_1 = -3x_1 + x_2 + (u_1 + u_2)`}</M>，
            <M>{String.raw`\dot{x}_2 = x_1 - 3x_2 + (u_1 + u_2)`}</M>。
            两行相减得到差值 <M>z = x_1 - x_2</M> 的演化规律：
            <M>{String.raw`\dot{z} = \dot{x}_1 - \dot{x}_2 = -4(x_1 - x_2) = -4z`}</M>。
            控制量 <M>u_1, u_2</M> <strong>完全抵消了</strong>！因为 <M>B</M> 的两行一模一样，不管怎么拧旋钮，对 <M>x_1</M> 和 <M>x_2</M> 永远施加完全相同的推力，永远无法主动改变两者的差值 <M>x_1 - x_2</M>——这就是「不可控」的真实物理原因。
          </p>
          <p>
            反观输出：<M>y_1 = x_1 + x_2,\ y_2 = x_1 - x_2</M>。两式相加除以 2 立刻得到 <M>x_1 = (y_1 + y_2)/2</M>，相减除以 2 立刻得到 <M>x_2 = (y_1 - y_2)/2</M>——连时间导数都不用等，当下就能把全部状态算得一清二楚，所以自然「完全可观」。
          </p>
        </BlogCallout>

        <BlogCallout kind="template" title="Q2 考场英文标准答法">
          <p>
            <strong>(1)</strong> Since <M>{String.raw`A \in \mathbb{R}^{2\times 2}`}</M>,{' '}
            <M>{String.raw`B \in \mathbb{R}^{2\times 2}`}</M>, and <M>{String.raw`C \in \mathbb{R}^{2\times 2}`}</M>, we have{' '}
            <M>{String.raw`x \in \mathbb{R}^{2\times 1}`}</M>, <M>{String.raw`u \in \mathbb{R}^{2\times 1}`}</M>, and{' '}
            <M>{String.raw`y \in \mathbb{R}^{2\times 1}`}</M>.
          </p>
          <p>
            <strong>(2)</strong> The controllability matrix is{' '}
            <M>{String.raw`\mathcal{C} = [B\;\; AB] = \begin{bmatrix} 1 & 1 & -2 & -2 \\ 1 & 1 & -2 & -2 \end{bmatrix}`}</M>. Since both rows are identical,{' '}
            <M>{String.raw`\operatorname{rank}(\mathcal{C}) = 1 < 2`}</M>, so the system is <strong>uncontrollable</strong>.
          </p>
          <p>
            <strong>(3)</strong> The observability matrix is <M>{String.raw`\mathcal{O} = [C;\ CA]`}</M>. Because the top{' '}
            <M>2 \times 2</M> block satisfies <M>{String.raw`\det(C) = -2 \neq 0`}</M>,{' '}
            <M>{String.raw`\operatorname{rank}(\mathcal{O}) = 2 = n`}</M>, so the system is <strong>observable</strong>.
          </p>
        </BlogCallout>
      </BlogSection>

      {/* ================================================================= */}
      {/* QUESTION 3 (10 PTS)                                               */}
      {/* ================================================================= */}
      <BlogSection
        id="hw3-q3"
        num="Q3"
        title="二次型的定号性判定（10 pts）"
        bridge="判断一个多元二次多项式是否恒正或恒负，是下一题 Lyapunov 稳定性证明的必备工具。核心动作只有两步：对称矩阵化 + 算顺序主子式。"
      >
        <ConceptCard term="原题条件与两问拆解" english="Q3 · 10 pts">
          <ul className="qi-arrow-list">
            <li>
              (1) 检验二次型{' '}
              <M>{String.raw`q_1(x) = -x_1^2 - 3x_2^2 - 11x_3^2 + 2x_1x_2 - x_2x_3 - 2x_1x_3`}</M> 是否为负定（Negative Definite）。
            </li>
            <li>
              (2) 检验二次型{' '}
              <M>{String.raw`q_2(x) = x_1^2 + 4x_2^2 + x_3^2 - 2x_1x_2 - 6x_2x_3 - 2x_1x_3`}</M> 是否为正定（Positive Definite）。
            </li>
          </ul>
        </ConceptCard>

        <PrereqBox title="零基础补课：二次型 xᵀQx、交叉项「对半拆」与 Sylvester 顺序主子式">
          <p>
            <strong>1. 什么是二次型（Quadratic Form）？</strong>
            像 <M>{String.raw`x_1^2 + 4x_2^2 - 2x_1x_2`}</M> 这样每一项次数都是 2 的多项式，都可以写成矩阵夹心形式{' '}
            <M>q(x) = x^T Q x</M>，其中 <M>Q</M> 是对称矩阵（<M>Q^T = Q</M>）。几何上它是一张过原点的曲面：
            <strong>正定（PD）</strong>像一只开口朝上的碗，除原点外处处高于 0；
            <strong>负定（ND）</strong>像一只扣过来的碗，除原点外处处低于 0；
            <strong>不定（Indefinite）</strong>像马鞍，往某些方向走为正、往另一些方向走为负。
          </p>
          <p>
            <strong>2. 为什么对称矩阵 Q 的非对角元素必须取交叉项系数的「一半」？</strong>
            把 <M>x^T Q x</M> 乘开来看一个 2×2 例子就明白了：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix} x_1 & x_2 \end{bmatrix} \begin{bmatrix} q_{11} & q_{12} \\ q_{21} & q_{22} \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = q_{11}x_1^2 + (q_{12} + q_{21})x_1 x_2 + q_{22}x_2^2`}</MathBlock>
          <p>
            因为 <M>x_1 x_2</M> 和 <M>x_2 x_1</M> 是同一个项，矩阵里对称的两个位置 <M>{String.raw`q_{12}`}</M> 和{' '}
            <M>{String.raw`q_{21}`}</M> 会加在一起变成 <M>{String.raw`2q_{12} x_1 x_2`}</M>！所以反过来从多项式抄矩阵 <M>Q</M> 时：
            <strong>平方项 <M>x_i^2</M> 的系数直接放进对角线 <M>{String.raw`q_{ii}`}</M>；交叉项 <M>x_i x_j</M> 的系数必须除以 2，分别放进 <M>{String.raw`q_{ij}`}</M> 和 <M>{String.raw`q_{ji}`}</M>。</strong>
          </p>
          <p>
            <strong>3. 什么是顺序主子式（Leading Principal Minors）？</strong>
            从对称矩阵 <M>Q</M> 的左上角开始，依次切出 1×1、2×2、3×3 的正方形子矩阵并算它们的行列式，分别记为{' '}
            <M>{String.raw`\Delta_1,\ \Delta_2,\ \Delta_3`}</M>。
          </p>
        </PrereqBox>

        <TheoremCard
          title="Sylvester 判据（西尔维斯特准则，适用于对称矩阵 Q）"
          formula={String.raw`\begin{aligned}
Q \text{ 正定 (PD)} &\iff \Delta_1 > 0,\;\; \Delta_2 > 0,\;\; \Delta_3 > 0 \quad (+,\; +,\; +) \\
Q \text{ 负定 (ND)} &\iff \Delta_1 < 0,\;\; \Delta_2 > 0,\;\; \Delta_3 < 0 \quad (-,\; +,\; -)
\end{aligned}`}
          note={
            <>
              记忆口诀：正定是「全正」<M>(+, +, +)</M>；负定等价于 <M>-Q</M> 正定，每扩一阶乘一次 <M>-1</M>，所以是「负正交替、以负开头」<M>(-, +, -, \dots)</M>。
            </>
          }
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '第 (1) 问：写出 q₁(x) 的对称矩阵 Q₁',
                body: (
                  <>
                    <p>
                      原式 <M>{String.raw`q_1(x) = -x_1^2 - 3x_2^2 - 11x_3^2 + 2x_1x_2 - x_2x_3 - 2x_1x_3`}</M>。
                      逐项填表：对角线直接抄平方项系数 <M>-1, -3, -11</M>；交叉项全部除以 2：
                      <M>x_1 x_2</M> 系数 <M>+2 \to +1</M>，<M>x_1 x_3</M> 系数 <M>-2 \to -1</M>，
                      <M>x_2 x_3</M> 系数 <M>{String.raw`-1 \to -\frac{1}{2}`}</M>：
                    </p>
                    <MathBlock>{String.raw`Q_1 = \begin{bmatrix} -1 & 1 & -1 \\ 1 & -3 & -\frac{1}{2} \\ -1 & -\frac{1}{2} & -11 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (1) 问：依次计算 Q₁ 的三个顺序主子式 Δ₁, Δ₂, Δ₃',
                body: (
                  <>
                    <MathBlock>{String.raw`\begin{aligned}
\Delta_1 &= -1 < 0 \\[6pt]
\Delta_2 &= \det\begin{bmatrix} -1 & 1 \\ 1 & -3 \end{bmatrix} = (-1)(-3) - (1)(1) = 3 - 1 = 2 > 0 \\[6pt]
\Delta_3 &= \det(Q_1) \quad\text{（沿第一行展开，符号依次为 } +,-,+ \text{）} \\
&= (-1)\det\begin{bmatrix} -3 & -\frac{1}{2} \\ -\frac{1}{2} & -11 \end{bmatrix} - (1)\det\begin{bmatrix} 1 & -\frac{1}{2} \\ -1 & -11 \end{bmatrix} + (-1)\det\begin{bmatrix} 1 & -3 \\ -1 & -\frac{1}{2} \end{bmatrix} \\
&= (-1)\!\left(33 - \frac{1}{4}\right) - (1)\!\left(-11 - \frac{1}{2}\right) - (1)\!\left(-\frac{1}{2} - 3\right) \\
&= -\frac{131}{4} + \frac{23}{2} + \frac{7}{2} = -\frac{131}{4} + \frac{60}{4} = -\frac{71}{4} = -17.75 < 0
\end{aligned}`}</MathBlock>
                    <p>
                      符号序列为 <M>(-,\ +,\ -)</M>，完全满足 Sylvester 负定判据：
                    </p>
                    <MathBlock label="Q3(1) 最终结果">{String.raw`\Delta_1 = -1 < 0,\quad \Delta_2 = 2 > 0,\quad \Delta_3 = -\frac{71}{4} < 0 \implies q_1(x)\text{ 是负定的（Negative Definite）}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (2) 问：写出 q₂(x) 的对称矩阵 Q₂',
                body: (
                  <>
                    <p>
                      原式 <M>{String.raw`q_2(x) = x_1^2 + 4x_2^2 + x_3^2 - 2x_1x_2 - 6x_2x_3 - 2x_1x_3`}</M>。
                      对角线抄 <M>1, 4, 1</M>；交叉项除以 2：<M>x_1 x_2: -2 \to -1</M>，
                      <M>x_1 x_3: -2 \to -1</M>，<M>x_2 x_3: -6 \to -3</M>：
                    </p>
                    <MathBlock>{String.raw`Q_2 = \begin{bmatrix} 1 & -1 & -1 \\ -1 & 4 & -3 \\ -1 & -3 & 1 \end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (2) 问：依次计算 Q₂ 的三个顺序主子式 Δ₁, Δ₂, Δ₃',
                body: (
                  <>
                    <MathBlock>{String.raw`\begin{aligned}
\Delta_1 &= 1 > 0 \\[6pt]
\Delta_2 &= \det\begin{bmatrix} 1 & -1 \\ -1 & 4 \end{bmatrix} = (1)(4) - (-1)(-1) = 4 - 1 = 3 > 0 \\[6pt]
\Delta_3 &= \det(Q_2) \\
&= (1)\det\begin{bmatrix} 4 & -3 \\ -3 & 1 \end{bmatrix} - (-1)\det\begin{bmatrix} -1 & -3 \\ -1 & 1 \end{bmatrix} + (-1)\det\begin{bmatrix} -1 & 4 \\ -1 & -3 \end{bmatrix} \\
&= (1)(4 - 9) + (1)(-1 - 3) - (1)(3 - (-4)) \\
&= -5 - 4 - 7 = -16 < 0
\end{aligned}`}</MathBlock>
                    <p>
                      虽然前两阶均为正，但第三阶 <M>{String.raw`\Delta_3 = -16 < 0`}</M>，破坏了正定条件 <M>(+,+,+)</M>（同时也非负定）。
                      可以顺手验一个反例向量：<M>{String.raw`q_2(1, 0, 0) = 1 > 0`}</M>，但{' '}
                      <M>{String.raw`q_2(0, 1, 1) = 0 + 4 + 1 - 6 = -1 < 0`}</M>，有正有负，确实是「不定」。
                    </p>
                    <MathBlock label="Q3(2) 最终结果">{String.raw`\Delta_1 = 1 > 0,\quad \Delta_2 = 3 > 0,\quad \Delta_3 = -16 < 0 \implies q_2(x)\text{ 不是正定的（Indefinite）}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="pitfall" title="Q3 最高频扣分坑：顺序别看错！">
          <p>
            题目里交叉项常按 <M>x_1 x_2,\ x_2 x_3,\ x_1 x_3</M> 的顺序书写（<M>x_2 x_3</M> 排在 <M>x_1 x_3</M> 前面！）。
            抄矩阵时一定先看清楚下标再填位置：<M>x_1 x_3</M> 去第 1 行第 3 列，<M>x_2 x_3</M> 去第 2 行第 3 列，千万别顺手填反；并且别忘了除以 2。
          </p>
        </BlogCallout>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW：5 秒核对 3×3 行列式">
          <p>
            按 <strong>HOME</strong> → 选择 <strong>矩阵</strong> → <strong>TOOLS</strong> → 定义 <strong>MatA</strong> 为 3×3 并录入 <M>Q_1</M>（<M>-0.5</M> 直接输小数）→ 返回计算界面，按{' '}
            <strong>CATALOG</strong> → <strong>矩阵</strong> → <strong>矩阵计算</strong> → <strong>行列式</strong> → 填入{' '}
            <strong>MatA</strong> → <strong>EXE</strong>。屏幕直接输出 <M>-17.75</M>（按 <strong>FORMAT</strong> 可切分数{' '}
            <M>-71/4</M>），同样方法验算 <M>Q_2</M> 得 <M>-16</M>。
          </p>
        </BlogCallout>

        <BlogCallout kind="template" title="Q3 考场英文标准答法">
          <p>
            <strong>(1)</strong> Writing <M>q_1(x) = x^T Q_1 x</M> with symmetric{' '}
            <M>{String.raw`Q_1 = \begin{bmatrix} -1 & 1 & -1 \\ 1 & -3 & -0.5 \\ -1 & -0.5 & -11 \end{bmatrix}`}</M>, the leading principal minors are{' '}
            <M>{String.raw`\Delta_1 = -1 < 0`}</M>, <M>{String.raw`\Delta_2 = 2 > 0`}</M>, and{' '}
            <M>{String.raw`\Delta_3 = -71/4 < 0`}</M>. By Sylvester&apos;s criterion, <M>q_1(x)</M> is <strong>negative definite</strong>.
          </p>
          <p>
            <strong>(2)</strong> Writing <M>q_2(x) = x^T Q_2 x</M> with symmetric{' '}
            <M>{String.raw`Q_2 = \begin{bmatrix} 1 & -1 & -1 \\ -1 & 4 & -3 \\ -1 & -3 & 1 \end{bmatrix}`}</M>, we obtain{' '}
            <M>{String.raw`\Delta_1 = 1 > 0`}</M>, <M>{String.raw`\Delta_2 = 3 > 0`}</M>, and{' '}
            <M>{String.raw`\Delta_3 = -16 < 0`}</M>. Since <M>{String.raw`\Delta_3 \le 0`}</M>, <M>q_2(x)</M> is <strong>not positive definite</strong> (it is indefinite).
          </p>
        </BlogCallout>
      </BlogSection>

      {/* ================================================================= */}
      {/* QUESTION 4 (15 PTS)                                               */}
      {/* ================================================================= */}
      <BlogSection
        id="hw3-q4"
        num="Q4"
        title="Lyapunov 稳定性分析与能量函数构造（15 pts）"
        bridge="这道题把稳定性分析的三板斧串在一起：间接法算特征值、直接法算 V̇ 并用 LaSalle 堵住负半定漏洞、最后亲手构造一个让 Ẇ 严格负定的二次型 Lyapunov 函数。"
      >
        <ConceptCard term="原题条件与三问拆解" english="Q4 · 15 pts">
          <p>给定二维线性自治系统：</p>
          <MathBlock>{String.raw`\dot{x} = \begin{bmatrix} 0 & 2 \\ -2 & -1 \end{bmatrix} x, \qquad \text{即 } \begin{cases} \dot{x}_1 = 2x_2 \\ \dot{x}_2 = -2x_1 - x_2 \end{cases}`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>(1) 使用 Lyapunov 间接法（Indirect Method）分析原点平衡点的稳定性。</li>
            <li>
              (2) 取候选能量函数 <M>{String.raw`V(x) = x_1^2 + x_2^2`}</M>，使用 Lyapunov 直接法（Direct Method）证明系统渐近稳定。
            </li>
            <li>(3) 请再构造另一个不同的 Lyapunov 函数 <M>W(x)</M>（推荐使其导数严格负定），并证明其有效性。</li>
          </ul>
        </ConceptCard>

        <PrereqBox title="零基础补课：什么是「渐近稳定」？间接法与直接法（能量碗）直觉">
          <p>
            <strong>1. 什么是渐近稳定（Asymptotically Stable）？</strong>
            把平衡点 <M>x = 0</M> 想象成山谷最低点。如果在初始时刻轻轻推系统一把（给一个非零初值 <M>x(0)</M>），
            系统不仅不会越跑越远（稳定），而且随着时间 <M>{String.raw`t \to \infty`}</M>，最终一定会自己回到原点{' '}
            <M>{String.raw`x(t) \to 0`}</M>——这就是渐近稳定。
          </p>
          <p>
            <strong>2. 间接法（Indirect Method）：看特征值的实部。</strong>
            对于线性系统 <M>{String.raw`\dot{x} = Ax`}</M>，解由 <M>{String.raw`e^{\lambda_i t}`}</M> 组合而成。
            设特征值 <M>{String.raw`\lambda = \alpha + \beta i`}</M>，其模长为{' '}
            <M>{String.raw`|e^{(\alpha + \beta i)t}| = e^{\alpha t}`}</M>。
            只要<strong>所有特征值的实部都严格小于 0（<M>{String.raw`\operatorname{Re}(\lambda_i) < 0`}</M>）</strong>，
            <M>{String.raw`e^{\alpha t}`}</M> 就会随时间指数衰减到 0，系统必然渐近稳定。
          </p>
          <p>
            <strong>3. 直接法（Direct Method）：经典的「碗与滚珠」模型。</strong>
            不解微分方程，而是构造一个类比「机械能」的标量函数 <M>V(x)</M>：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>碗的形状（正定性）：</strong><M>V(0) = 0</M>，且对所有 <M>{String.raw`x \neq 0`}</M> 有{' '}
              <M>V(x) &gt; 0</M>——这意味着 <M>V(x)</M> 是一只以原点为唯一碗底的碗。
            </li>
            <li>
              <strong>能量消耗（沿轨线求导）：</strong>沿着系统运动方向，用多元链式法则算出能量变化率{' '}
              <M>{String.raw`\dot{V}(x) = \frac{\partial V}{\partial x_1}\dot{x}_1 + \frac{\partial V}{\partial x_2}\dot{x}_2`}</M>。
              如果处处 <M>{String.raw`\dot{V}(x) < 0`}</M>（严格负定），说明滚珠每时每刻都在丢能量，除了停在碗底原点外别无去处，因此直接得出渐近稳定！
            </li>
          </ul>
        </PrereqBox>

        <TheoremCard
          title="LaSalle 不变集原理（当 V̇ 仅负半定时的必杀补丁）"
          formula={String.raw`\dot{V}(x) \le 0 \quad\text{且}\quad S = \{x : \dot{V}(x) = 0\}\text{ 中唯一能长期停留的轨线是 } x(t) \equiv 0 \implies \text{渐近稳定}`}
          note={
            <>
              直觉理解：如果碗里某条线上摩擦力暂时为 0（<M>{String.raw`\dot{V} = 0`}</M>），只要系统动力学不允许滚珠「一直粘在这条线上不动」（除了原点本身），滚珠经过该线后还是会立刻滑走并继续丢能量，最终依然只能停在原点。
            </>
          }
        />

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '第 (1) 问：用间接法求 A 的特征值并检查实部',
                body: (
                  <>
                    <p>计算特征多项式 <M>{String.raw`\det(\lambda I - A) = 0`}</M>：</p>
                    <MathBlock>{String.raw`\det(\lambda I - A) = \det\begin{bmatrix} \lambda & -2 \\ 2 & \lambda + 1 \end{bmatrix} = \lambda(\lambda + 1) - (-2)(2) = \lambda^2 + \lambda + 4 = 0`}</MathBlock>
                    <p>用一元二次方程求根公式（判别式 <M>{String.raw`1^2 - 4\times 1\times 4 = -15 < 0`}</M>）：</p>
                    <MathBlock>{String.raw`\lambda_{1,2} = \frac{-1 \pm \sqrt{-15}}{2} = -\frac{1}{2} \pm \frac{\sqrt{15}}{2}\,i`}</MathBlock>
                    <p>
                      两个特征值的实部均为 <M>{String.raw`\operatorname{Re}(\lambda_{1,2}) = -\frac{1}{2} < 0`}</M>，严格位于复平面左半边：
                    </p>
                    <MathBlock label="Q4(1) 最终结果">{String.raw`\operatorname{Re}(\lambda_1) = \operatorname{Re}(\lambda_2) = -\frac{1}{2} < 0 \implies \text{原点渐近稳定（Asymptotically Stable）}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (2) 问：验证 V(x) = x₁² + x₂² 正定并求导 V̇(x)',
                body: (
                  <>
                    <p>
                      首先检查碗形条件：<M>V(0, 0) = 0</M>；对任意 <M>{String.raw`x \neq 0`}</M>，平方和{' '}
                      <M>{String.raw`V(x) = x_1^2 + x_2^2 > 0`}</M>，且当 <M>{String.raw`\|x\| \to \infty`}</M> 时{' '}
                      <M>{String.raw`V(x) \to \infty`}</M>（径向无界）。
                    </p>
                    <p>
                      再用多元链式法则求时间导数，并代入 <M>{String.raw`\dot{x}_1 = 2x_2`}</M>、
                      <M>{String.raw`\dot{x}_2 = -2x_1 - x_2`}</M>：
                    </p>
                    <MathBlock>{String.raw`\begin{aligned}
\dot{V}(x) &= \frac{\partial V}{\partial x_1}\dot{x}_1 + \frac{\partial V}{\partial x_2}\dot{x}_2 \\
&= 2x_1(2x_2) + 2x_2(-2x_1 - x_2) \\
&= 4x_1 x_2 - 4x_1 x_2 - 2x_2^2 \\
&= -2x_2^2 \le 0
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '第 (2) 问关键收尾：补齐 3 行 LaSalle 不变集论证',
                body: (
                  <>
                    <p>
                      注意此时 <M>{String.raw`\dot{V}(x) = -2x_2^2`}</M> 只是<strong>负半定</strong>（而非严格负定）！
                      因为整条 <M>x_1</M> 轴上的非零点（例如 <M>(5, 0)</M>）都满足 <M>x_2 = 0</M>，使{' '}
                      <M>{String.raw`\dot{V} = 0`}</M>。因此单靠基础 Lyapunov 定理只能得「稳定」，必须补上 3 行 LaSalle 论证才能升格为「渐近稳定」：
                    </p>
                    <MathBlock label="LaSalle 三行标准证明">{String.raw`\begin{aligned}
&\text{1. 令 } S = \{x \in \mathbb{R}^2 : \dot{V}(x) = 0\} = \{(x_1, x_2) : x_2 = 0\}。 \\
&\text{2. 假设某条轨线始终停留在 } S \text{ 内，则 } x_2(t) \equiv 0 \implies \dot{x}_2(t) \equiv 0。 \\
&\text{3. 代入系统第二方程 } \dot{x}_2 = -2x_1 - x_2 \text{ 得 } 0 = -2x_1(t) - 0 \implies x_1(t) \equiv 0。
\end{aligned}`}</MathBlock>
                    <p>
                      因此 <M>S</M> 中包含的最大不变集只有原点单点 <M>{String.raw`\{0\}`}</M>。由 LaSalle 不变集原理，原点<strong>全局渐近稳定</strong>。
                    </p>
                  </>
                ),
              },
              {
                title: '第 (3) 问：用待定系数法系统构造严格负定的 W(x)',
                body: (
                  <>
                    <p>
                      第 (2) 问的 <M>V(x)</M> 缺少交叉项 <M>x_1 x_2</M>，所以 <M>{String.raw`\dot{V}`}</M> 丢掉了{' '}
                      <M>x_1^2</M> 项。只要引入一般二次型 <M>{String.raw`W(x) = a x_1^2 + 2b x_1 x_2 + c x_2^2`}</M>，沿系统求导看看各项系数：
                    </p>
                    <MathBlock>{String.raw`\begin{aligned}
\dot{W}(x) &= (2ax_1 + 2bx_2)\dot{x}_1 + (2bx_1 + 2cx_2)\dot{x}_2 \\
&= (2ax_1 + 2bx_2)(2x_2) + (2bx_1 + 2cx_2)(-2x_1 - x_2) \\
&= (4ax_1 x_2 + 4bx_2^2) + (-4bx_1^2 - 2bx_1 x_2 - 4cx_1 x_2 - 2cx_2^2) \\
&= (-4b)x_1^2 + (4a - 2b - 4c)x_1 x_2 + (4b - 2c)x_2^2
\end{aligned}`}</MathBlock>
                    <p>为了让 <M>{String.raw`\dot{W}`}</M> 干净利落地严格负定（把交叉项直接清零），只需让系数满足三条极简单的条件：</p>
                    <ul className="qi-arrow-list">
                      <li>
                        <M>x_1^2</M> 系数为负：<M>-4b &lt; 0 \implies b &gt; 0</M>；
                      </li>
                      <li>
                        <M>x_2^2</M> 系数为负：<M>4b - 2c &lt; 0 \implies c &gt; 2b</M>；
                      </li>
                      <li>
                        消去交叉项 <M>x_1 x_2</M>：<M>4a - 2b - 4c = 0 \implies 2a = b + 2c</M>。
                      </li>
                    </ul>
                    <p>
                      随便挑一组最整洁的正整数：取 <M>b = 2</M>，取 <M>c = 5</M>（满足 <M>5 &gt; 2\times 2</M>），立即解得{' '}
                      <M>a = (2 + 10)/2 = 6</M>，于是得到：
                    </p>
                    <MathBlock label="构造的另一个 Lyapunov 函数">{String.raw`W(x) = 6x_1^2 + 4x_1 x_2 + 5x_2^2 = x^T \begin{bmatrix} 6 & 2 \\ 2 & 5 \end{bmatrix} x`}</MathBlock>
                  </>
                ),
              },
              {
                title: '验证 W(x) 严格正定且 Ẇ(x) 严格负定',
                body: (
                  <>
                    <p>
                      <strong>验证正定性（Sylvester 判据）：</strong>
                      <M>{String.raw`\Delta_1 = 6 > 0`}</M>，
                      <M>{String.raw`\Delta_2 = 6\times 5 - 2^2 = 26 > 0`}</M>，因此 <M>W(x)</M> 严格正定（亦可配方为{' '}
                      <M>{String.raw`6(x_1 + \tfrac{1}{3}x_2)^2 + \tfrac{13}{3}x_2^2 > 0`}</M>）。
                    </p>
                    <p>
                      <strong>验证导数严格负定：</strong>代入 <M>a=6, b=2, c=5</M> 得：
                    </p>
                    <MathBlock label="Q4(3) 最终验证">{String.raw`\dot{W}(x) = -8x_1^2 - 2x_2^2 < 0 \quad (\forall\, x \neq 0)`}</MathBlock>
                    <p>
                      因为 <M>W(x)</M> 严格正定且 <M>{String.raw`\dot{W}(x)`}</M> 严格负定，直接由 Lyapunov 稳定性定理即可得出原点全局渐近稳定，甚至不需要再调用 LaSalle 原理。
                    </p>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="pitfall" title="Q4 阅卷最常见扣分点：把 −2x₂² 当成负定！">
          <p>
            很多同学在第 (2) 问算完 <M>{String.raw`\dot{V} = -2x_2^2 \le 0`}</M> 后直接写 “Therefore asymptotically stable”，这会被扣分。
            原因是 <M>-2x_2^2</M> 在 <M>(x_1, 0)</M>（<M>x_1 \neq 0</M>）处等于 0，<strong>只是负半定（negative semi-definite）</strong>。
            遇到「只剩部分变量平方」的 <M>{String.raw`\dot{V}`}</M>，一定要反射性地补上那 3 行 LaSalle 论证。
          </p>
        </BlogCallout>

        <BlogCallout kind="template" title="Q4 考场英文标准答法">
          <p>
            <strong>(1)</strong> The eigenvalues of <M>A</M> satisfy <M>{String.raw`\det(\lambda I - A) = \lambda^2 + \lambda + 4 = 0`}</M>, yielding{' '}
            <M>{String.raw`\lambda = -\tfrac{1}{2} \pm \tfrac{\sqrt{15}}{2}i`}</M>. Since{' '}
            <M>{String.raw`\operatorname{Re}(\lambda) = -\tfrac{1}{2} < 0`}</M>, the origin is <strong>asymptotically stable</strong> by Lyapunov&apos;s indirect method.
          </p>
          <p>
            <strong>(2)</strong> <M>{String.raw`V(x) = x_1^2 + x_2^2`}</M> is positive definite and radially unbounded, with{' '}
            <M>{String.raw`\dot{V}(x) = 2x_1(2x_2) + 2x_2(-2x_1 - x_2) = -2x_2^2 \le 0`}</M> (negative semi-definite). On{' '}
            <M>{String.raw`S = \{x : \dot{V}(x) = 0\} = \{x : x_2 = 0\}`}</M>, staying in <M>S</M> implies{' '}
            <M>{String.raw`x_2(t) \equiv 0 \implies \dot{x}_2(t) = -2x_1(t) \equiv 0 \implies x_1(t) \equiv 0`}</M>. Thus the largest invariant set in <M>S</M> is{' '}
            <M>{String.raw`\{0\}`}</M>, proving global asymptotic stability by <strong>LaSalle&apos;s invariance principle</strong>.
          </p>
          <p>
            <strong>(3)</strong> Choose <M>{String.raw`W(x) = 6x_1^2 + 4x_1 x_2 + 5x_2^2`}</M>. Since{' '}
            <M>{String.raw`\Delta_1 = 6 > 0`}</M> and <M>{String.raw`\Delta_2 = 26 > 0`}</M>, <M>W(x)</M> is positive definite. Along trajectories,{' '}
            <M>{String.raw`\dot{W}(x) = -8x_1^2 - 2x_2^2 < 0`}</M> for all <M>{String.raw`x \neq 0`}</M> (strictly negative definite), directly proving global asymptotic stability.
          </p>
        </BlogCallout>
      </BlogSection>

      {/* ================================================================= */}
      {/* QUESTION 5 (15 PTS)                                               */}
      {/* ================================================================= */}
      <BlogSection
        id="hw3-q5"
        num="Q5"
        title="多维高斯分布二阶矩公式证明（15 pts）"
        bridge="最后一道题是整份作业最清爽的 15 分送分证明题，也是后续 Kalman Filter 协方差推导的底座。全程仅需 4 行代数展开，完全不需要碰高斯密度函数的复杂积分。"
      >
        <ConceptCard term="原题条件" english="Q5 · 15 pts">
          <p>
            设随机向量 <M>{String.raw`x \sim \mathcal{N}(\mu, \Sigma)`}</M> 服从多维高斯分布，其均值向量为{' '}
            <M>{String.raw`\mu = \mathbb{E}[x] \in \mathbb{R}^n`}</M>，协方差矩阵为{' '}
            <M>{String.raw`\Sigma = \mathbb{E}\big[(x - \mu)(x - \mu)^T\big] \in \mathbb{R}^{n \times n}`}</M>。请证明：
          </p>
          <MathBlock>{String.raw`\mathbb{E}[x x^T] = \Sigma + \mu\mu^T`}</MathBlock>
        </ConceptCard>

        <PrereqBox title="零基础补课：均值、协方差矩阵与期望算子的三条铁律">
          <p>
            <strong>1. 先回想高中一维方差公式：</strong>
            对单个随机变量 <M>X</M>，我们学过 <M>{String.raw`\operatorname{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2`}</M>，移项就是{' '}
            <M>{String.raw`\mathbb{E}[X^2] = \sigma^2 + \mu^2`}</M>。
            本题要证的 <M>{String.raw`\mathbb{E}[xx^T] = \Sigma + \mu\mu^T`}</M> 正是这条公式的高维矩阵版本：标量平方 <M>X^2</M> 换成了外积矩阵 <M>x x^T</M>（<M>n\times 1</M> 乘 <M>1\times n</M> 得 <M>n\times n</M> 矩阵）。
          </p>
          <p>
            <strong>2. 证明中只用到以下三条基本运算法则：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>期望的可加性（Linearity）：</strong>和的期望等于期望的和，即{' '}
              <M>{String.raw`\mathbb{E}[A + B] = \mathbb{E}[A] + \mathbb{E}[B]`}</M>（对矩阵逐元素同样成立）。
            </li>
            <li>
              <strong>确定性常数可以直接提出期望符号：</strong>均值 <M>{String.raw`\mu`}</M> 是算完后的固定常数向量，<strong>不再是随机变量</strong>！
              因此 <M>{String.raw`\mathbb{E}[x \mu^T] = \mathbb{E}[x]\mu^T`}</M>（右边的 <M>{String.raw`\mu^T`}</M> 留在右边提出），
              <M>{String.raw`\mathbb{E}[\mu x^T] = \mu\,\mathbb{E}[x^T]`}</M>（左边的 <M>{String.raw`\mu`}</M> 留在左边提出），且常数的期望等于自身{' '}
              <M>{String.raw`\mathbb{E}[\mu\mu^T] = \mu\mu^T`}</M>。
            </li>
            <li>
              <strong>矩阵分配律与转置：</strong>
              <M>{String.raw`(x - \mu)^T = x^T - \mu^T`}</M>，展开乘积时保持左右顺序不变：
              <M>{String.raw`(a - b)(c - d)^T = ac^T - ad^T - bc^T + bd^T`}</M>。
            </li>
          </ul>
        </PrereqBox>

        <div className="qi-blog-prose">
          <StepList
            steps={[
              {
                title: '从协方差矩阵的定义出发',
                body: (
                  <>
                    <p>写下多维协方差矩阵的定义式：</p>
                    <MathBlock>{String.raw`\Sigma = \mathbb{E}\!\big[(x - \mu)(x - \mu)^T\big]`}</MathBlock>
                  </>
                ),
              },
              {
                title: '展开转置并用矩阵分配律乘开（严格保持左右顺序）',
                body: (
                  <>
                    <p>
                      先用 <M>{String.raw`(x - \mu)^T = x^T - \mu^T`}</M>，再逐项相乘展开为四项：
                    </p>
                    <MathBlock>{String.raw`\begin{aligned}
\Sigma &= \mathbb{E}\!\big[(x - \mu)(x^T - \mu^T)\big] \\
&= \mathbb{E}\!\big[x x^T - x \mu^T - \mu x^T + \mu \mu^T\big]
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '利用期望的线性性拆项，并将常数向量 μ, μᵀ 提到期望外面',
                body: (
                  <>
                    <p>
                      因为 <M>{String.raw`\mu`}</M> 是确定性常向量，可以按原本的左右位置直接提出 <M>{String.raw`\mathbb{E}[\cdot]`}</M>；
                      同时利用 <M>{String.raw`\mathbb{E}[x] = \mu`}</M> 及 <M>{String.raw`\mathbb{E}[x^T] = (\mathbb{E}[x])^T = \mu^T`}</M>：
                    </p>
                    <MathBlock>{String.raw`\begin{aligned}
\Sigma &= \mathbb{E}[x x^T] - \mathbb{E}[x \mu^T] - \mathbb{E}[\mu x^T] + \mathbb{E}[\mu \mu^T] \\
&= \mathbb{E}[x x^T] - \mathbb{E}[x]\mu^T - \mu\,\mathbb{E}[x^T] + \mu\mu^T \\
&= \mathbb{E}[x x^T] - \mu\mu^T - \mu\mu^T + \mu\mu^T \\
&= \mathbb{E}[x x^T] - \mu\mu^T
\end{aligned}`}</MathBlock>
                  </>
                ),
              },
              {
                title: '移项完成证明',
                body: (
                  <>
                    <p>将等号右边的 <M>{String.raw`-\mu\mu^T`}</M> 移到左边，即得目标恒等式：</p>
                    <MathBlock label="Q5 证毕（Q.E.D.）">{String.raw`\mathbb{E}[x x^T] = \Sigma + \mu\mu^T`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </div>

        <BlogCallout kind="pitfall" title="Q5 细节提醒：切勿把 −xμᵀ − μxᵀ 合并成 −2xμᵀ！">
          <p>
            在取期望之前，<M>x\mu^T</M> 和 <M>\mu x^T</M> 是互为转置的两个不同矩阵（除非 <M>n = 1</M>），<strong>不能</strong>合并成{' '}
            <M>-2x\mu^T</M>！必须先各自取完期望，分别变成 <M>{String.raw`\mu\mu^T`}</M> 和 <M>{String.raw`\mu\mu^T`}</M> 之后，才能合并抵消掉一个{' '}
            <M>{String.raw`\mu\mu^T`}</M>。另外，这一证明其实对任意具有有限均值与协方差的随机向量都成立，高斯分布保证了二者存在且唯一确定分布。
          </p>
        </BlogCallout>

        <BlogCallout kind="template" title="Q5 考场英文标准答法">
          <p>
            <strong>Proof.</strong> By definition of the mean <M>{String.raw`\mu = \mathbb{E}[x]`}</M> and covariance matrix{' '}
            <M>{String.raw`\Sigma = \mathbb{E}[(x - \mu)(x - \mu)^T]`}</M>, expanding the outer product gives:
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\Sigma &= \mathbb{E}\!\big[(x - \mu)(x^T - \mu^T)\big] \\
&= \mathbb{E}\!\big[x x^T - x\mu^T - \mu x^T + \mu\mu^T\big] \\
&= \mathbb{E}[x x^T] - \mathbb{E}[x]\mu^T - \mu\,\mathbb{E}[x^T] + \mu\mu^T \\
&= \mathbb{E}[x x^T] - \mu\mu^T - \mu\mu^T + \mu\mu^T \\
&= \mathbb{E}[x x^T] - \mu\mu^T.
\end{aligned}`}</MathBlock>
          <p>
            Rearranging terms yields <M>{String.raw`\mathbb{E}[x x^T] = \Sigma + \mu\mu^T`}</M>, which completes the proof.
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
