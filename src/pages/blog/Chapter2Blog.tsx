import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  CompareDuo,
  ExerciseBox,
  FlipCardDeck,
  FormulaBreakdown,
  InlineVideoStrip,
  MicroQuiz,
  Prose,
  StepWalkthrough,
  StoryHook,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  BasisPickerDemo,
  EigenExplorerDemo,
  RobotBasisDemo,
} from '@/src/components/demos/Chapter2Demos';

const TOC: TocHeading[] = [
  { id: 'ch2-field', num: '01', title: '域俱乐部 & 子空间 3 秒安检' },
  { id: 'ch2-basis', num: '02', title: '翻牌秒懂：线性无关、张成与基' },
  { id: 'ch2-cob', num: '03', title: '换基矩阵 P 与机器人旋转实验' },
  { id: 'ch2-op', num: '04', title: '线性算子矩阵（L2 核心例题）' },
  { id: 'ch2-eigen', num: '05', title: '特征值与“只拉不转”的神奇方向' },
  { id: 'ch2-a1q1', num: '06', title: '作业实战：Assignment 1 Q1 (10 pts)' },
  { id: 'ch2-a1q4', num: '07', title: '作业实战：Assignment 1 Q4(1) (10 pts)' },
];

export function Chapter2Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 02 · LECTURE 2 + ASSIGNMENT 1"
      title="向量空间、基变换与特征值：矩阵就是空间运动"
      subtitle="Lecture 2 第一页只写了一句话：Matrices describe motion!!! 这一章用「选尺子、换视角、找不动方向」三条爽线，直接打通 A1 Q1 与 Q4(1) 共 20 分。"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 2 part 1', label: 'Lecture 2 Part 1' },
        { id: 'Lecture 2 part 2', label: 'Lecture 2 Part 2' },
        { id: 'Assignment 1', label: 'Assignment 1 (Q1, Q4)' },
      ]}
      prevChapter={{ route: 'blog-ch1', label: '第 1 章 · 数学语言与五大证明' }}
      nextChapter={{ route: 'blog-ch3', label: '第 3 章 · 内积、投影与最小二乘' }}
    >
      {/* 01 */}
      <BlogSection id="ch2-field" num="01" title="域俱乐部 & 子空间 3 秒安检">
        <StoryHook
          label="场景切入"
          title="为什么机器人明明收到「向前走 2 米」，却一头撞向斜后方？"
          scene={
            <>
              激光雷达报出的障碍物坐标用的是<strong>机器人自己的车头方向</strong>，而导航地图用的是<strong>整个房间的东西南北</strong>。两套尺子转了个角度，如果不先做坐标翻译，机器人就会直接指鹿为马。
            </>
          }
          takeaway={
            <>
              <strong>本章核心主线：</strong>先搞懂数字池子（域）和向量地盘（子空间），再掌握「换尺子（换基矩阵 <M>{String.raw`\mathbf{P}`}</M>）」和「看穿空间变形（特征值）」。
            </>
          }
        />

        <FlipCardDeck
          title="「域」俱乐部安检门：谁能进，谁会被保安拦下？"
          columns={2}
          cards={[
            {
              id: 'field-ok',
              badge: '放行 ✓',
              front: <M>{String.raw`\mathbb{R},\; \mathbb{C},\; \mathbb{Q}`}</M>,
              prompt: '实数、复数、有理数凭什么畅通无阻？',
              backTitle: '加减乘除（除 0 外）全在池子里，且乘法可交换',
              back: (
                <>
                  随便拿两个数做加减乘除，结果绝不跑出集合，且 <M>ab = ba</M>。它们就是向量空间最常用的<strong>标量池（Field <M>{String.raw`\mathbb{F}`}</M>）</strong>。
                </>
              ),
            },
            {
              id: 'field-z',
              badge: '被拒 ✗',
              front: <M>{String.raw`\mathbb{Z}`}</M>,
              prompt: '整数集看起来很齐整，为什么被一脚踢出域俱乐部？',
              backTitle: '违反第 7 条：没有乘法逆元（倒数）',
              back: (
                <>
                  整数 2 在 <M>{String.raw`\mathbb{Z}`}</M> 里，但它的倒数 <M>{String.raw`\frac{1}{2}`}</M> 不是整数！除法一做就掉出集合了。
                </>
              ),
            },
            {
              id: 'field-mat',
              badge: '被拒 ✗',
              front: <M>{String.raw`\mathbb{R}^{2\times 2}`}</M>,
              prompt: '2×2 实矩阵能加能乘，为什么也不是域？',
              backTitle: '两条红线全踩：不可交换 + 并非人人可逆',
              back: (
                <>
                  一般矩阵 <M>{String.raw`AB \ne BA`}</M>（违反交换律），而且行列式为 0 的矩阵根本没有逆矩阵！
                </>
              ),
            },
            {
              id: 'vec-not-arrow',
              badge: '大招认知',
              front: '向量 ≠ 只有箭头',
              prompt: '多项式、矩阵、连续函数，凭什么也能当「向量」？',
              backTitle: '只要能「相加 + 数乘缩放且不跑出集合」就是向量空间',
              back: (
                <>
                  记作 <M>{String.raw`(\mathcal{X}, \mathbb{F})`}</M>。无论是 2D 箭头、2×2 矩阵还是 <M>{String.raw`1 + 2t + 3t^2`}</M>，规则完全通用！
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="intuition" title="考场 10 秒判定「子空间 Subspace」的 3 步安检（Lecture 2 P16–18）">
          <p>别傻傻去验 10 条公理！按 Proposition 2.8 只查 <strong>3 步</strong>：</p>
          <ol className="flex flex-col gap-1.5 pl-4 list-decimal">
            <li>
              <strong>先查原点 <M>{String.raw`\mathbf{0} \in \mathcal{Y}`}</M>：</strong>
              不含零向量 → <strong>直接一票否决！</strong>
            </li>
            <li>
              <strong>加法封闭：</strong>任意 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2 \in \mathcal{Y}`}</M> ⇒ <M>{String.raw`\mathbf{v}_1 + \mathbf{v}_2 \in \mathcal{Y}`}</M>。
            </li>
            <li>
              <strong>数乘封闭：</strong>任意 <M>{String.raw`\alpha \in \mathbb{F},\; \mathbf{v} \in \mathcal{Y}`}</M> ⇒ <M>{String.raw`\alpha \mathbf{v} \in \mathcal{Y}`}</M>（2、3 可合并为 <M>{String.raw`\alpha_1\mathbf{v}_1 + \alpha_2\mathbf{v}_2 \in \mathcal{Y}`}</M>）。
            </li>
          </ol>
        </BlogCallout>

        <MicroQuiz
          id="ch2-q-subspace"
          tag="3 秒安检小测"
          question={
            <>
              下面哪个集合可以凭<strong>第 1 条安检</strong>直接一票否决，肯定<strong>不是</strong> <M>{String.raw`\mathbb{R}^2`}</M> 的子空间？
            </>
          }
          options={[
            {
              id: 'line-shift',
              label: (
                <>
                  直线 <M>{String.raw`\{(x, y)^T \mid y = x + 1\}`}</M>
                </>
              ),
              correct: true,
              feedback: '秒杀！把原点 (0, 0) 代进去：0 ≠ 0 + 1，连零向量都不在里面，直接出局！',
            },
            {
              id: 'line-origin',
              label: (
                <>
                  过原点的斜线 <M>{String.raw`\{[\beta, 2\beta]^T \mid \beta \in \mathbb{R}\}`}</M>
                </>
              ),
              feedback: '取 β = 0 就有零向量 [0, 0]ᵀ，而且加法、数乘都保持「下 = 2×上」，它是货真价实的子空间（看下面例题）。',
            },
            {
              id: 'zero-only',
              label: (
                <>
                  只含原点的集合 <M>{String.raw`\{[0, 0]^T\}`}</M>
                </>
              ),
              feedback: '别小看零集合！0 + 0 = 0，α·0 = 0，三条全过，它是最小的子空间（平凡子空间）。',
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 2 Part 1 · P18 Example 2.9"
          title="证明过原点的斜线 Y = {[β, 2β]ᵀ} 是 ℝ² 的子空间"
          prompt={
            <div>
              Let <M>{String.raw`(\mathcal{X}, \mathbb{F}) = (\mathbb{R}^2, \mathbb{R})`}</M> and{' '}
              <M>{String.raw`\mathcal{Y} = \left\{ \begin{bmatrix}\beta \\ 2\beta\end{bmatrix} \;\middle|\; \beta \in \mathbb{R} \right\}`}</M>. Show that <M>{String.raw`\mathcal{Y}`}</M> is a subspace of <M>{String.raw`\mathbb{R}^2`}</M>.
            </div>
          }
          thinking={
            <p>
              集合门槛只有一条：「下分量 = 2 × 上分量」。套完 3 步安检（零向量、相加、数乘），只要结果还满足「下 = 2×上」就直接满分。
            </p>
          }
          solution={
            <>
              <p>
                <strong>(1) 含零向量：</strong>取 <M>{String.raw`\beta = 0`}</M>，得 <M>{String.raw`\begin{bmatrix}0\\0\end{bmatrix} \in \mathcal{Y}`}</M>。
              </p>
              <p>
                <strong>(2) 加法封闭：</strong>任取 <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}\beta_1\\2\beta_1\end{bmatrix}, \mathbf{v}_2 = \begin{bmatrix}\beta_2\\2\beta_2\end{bmatrix} \in \mathcal{Y}`}</M>，有：
              </p>
              <MathBlock>{String.raw`\mathbf{v}_1 + \mathbf{v}_2 = \begin{bmatrix}\beta_1 + \beta_2 \\ 2\beta_1 + 2\beta_2\end{bmatrix} = \begin{bmatrix}\beta_1 + \beta_2 \\ 2(\beta_1 + \beta_2)\end{bmatrix} \in \mathcal{Y}`}</MathBlock>
              <p>
                <strong>(3) 数乘封闭：</strong>任取 <M>{String.raw`\alpha \in \mathbb{R}`}</M> 与 <M>{String.raw`\mathbf{v} = \begin{bmatrix}\beta\\2\beta\end{bmatrix} \in \mathcal{Y}`}</M>，有：
              </p>
              <MathBlock>{String.raw`\alpha \mathbf{v} = \begin{bmatrix}\alpha\beta \\ 2(\alpha\beta)\end{bmatrix} \in \mathcal{Y}`}</MathBlock>
              <p>由 Proposition 2.8，<M>{String.raw`\mathcal{Y}`}</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的子空间（<M>{String.raw`\square`}</M>）。</p>
            </>
          }
        />

        <InlineVideoStrip codes={['D1_06', 'D1_07', 'D1_11', 'L2']} />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch2-basis" num="02" title="翻牌秒懂：线性无关、张成与基">
        <Prose>
          <p>
            把自己想象成站在房间原点的机器人，手里握着几根步进箭头 <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M>。翻开这 4 张牌，一口气串通全章核心名词：
          </p>
        </Prose>

        <FlipCardDeck
          title="线代四大核心名词（点击翻牌看人话 + 考场暗坑）"
          columns={2}
          cards={[
            {
              id: 'term-lc',
              badge: 'Linear Combination',
              front: '线性组合',
              prompt: '为什么 eᵗ 有无穷泰勒级数，却不算 {1, t, t², …} 的线性组合？',
              backTitle: '有限步走到的位置 α₁v₁ + … + αₖvₖ',
              back: (
                <>
                  定义死抠<strong>「有限项之和」</strong>！所以课件 P26 特别提醒：<M>e^t</M> 需要无穷多项，<strong>不属于</strong> <M>{String.raw`\operatorname{span}\{1, t, t^2, \dots\}`}</M>！
                </>
              ),
            },
            {
              id: 'term-span',
              badge: 'Span',
              front: '张成空间',
              prompt: '拿着几根步进箭头，最多能探索多大一片地盘？',
              backTitle: '靠它们线性组合能走遍的全部地盘',
              back: (
                <>
                  记作 <M>{String.raw`\operatorname{span}\{B\}`}</M>。若 <M>{String.raw`\operatorname{span}\{B\} = \mathcal{X}`}</M>，就说明这组箭头“够用”，整个空间处处可达。
                </>
              ),
            },
            {
              id: 'term-li',
              badge: 'Linear Independence',
              front: '线性无关',
              prompt: '怎么用一条方程揪出队伍里「多余的摸鱼向量」？',
              backTitle: 'α₁v₁ + … + αₖvₖ = 0 只有唯一全零解',
              back: (
                <>
                  谁也不能由别人凑出来才叫线性无关。（<strong>课件勘误：</strong>L2P1 P20 幻灯片把 linearly <em>dependent</em> 误印成了 independent——存在不全为零的系数凑出 0 是<strong>线性相关</strong>！）
                </>
              ),
            },
            {
              id: 'term-basis',
              badge: 'Basis & Dim',
              front: '基与维数',
              prompt: '什么叫「不多也不少」的完美极简坐标尺子？',
              backTitle: '① 线性无关（没废话）+ ② 张成全空间（够用）',
              back: (
                <>
                  基里向量的个数就是<strong>维数（Dimension）</strong>。在 2D 平面 <M>{String.raw`\mathbb{R}^2`}</M> 里，<strong>最多只能塞 2 根</strong>线性无关向量——给 3 根必有一根是卧底！
                </>
              ),
            },
          ]}
        />

        <MicroQuiz
          id="ch2-q-field-trap"
          tag="高能暗坑小测（Remark 2.19）"
          question={
            <>
              集合 <M>{String.raw`\{1,\; j\}`}</M>（其中 <M>{String.raw`j = \sqrt{-1}`}</M>）在实数域 <M>{String.raw`\mathbb{R}`}</M> 上线性无关。如果把允许使用的标量池换成复数域 <M>{String.raw`\mathbb{C}`}</M>，它还是线性无关的吗？
            </>
          }
          options={[
            {
              id: 'dep-c',
              label: '变成线性相关了！因为可以取复系数 j 和 −1',
              correct: true,
              feedback: (
                <>
                  太稳了！在 <M>{String.raw`\mathbb{C}`}</M> 上可以合法地写出 <M>{String.raw`j \cdot 1 + (-1)\cdot j = 0`}</M>（系数不全为 0），瞬间暴露线性相关！判断线性无关<strong>一定要先看标量域 <M>{String.raw`\mathbb{F}`}</M></strong>。
                </>
              ),
            },
            {
              id: 'indep-c',
              label: '依然线性无关，1 和虚数单位 j 在复平面上互相垂直',
              feedback: '垂直只是实数坐标下的几何直觉！一旦允许乘以复数标量，j 乘 1 直接等于 j，1 和 j 瞬间共线相关！',
            },
          ]}
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch2-cob" num="03" title="换基矩阵 P 与机器人旋转实验">
        <Prose>
          <p>
            同一个障碍物 <M>{String.raw`\mathbf{x}`}</M>，用旧基 <M>u</M> 量出来的坐标记为 <M>{String.raw`[\mathbf{x}]_u`}</M>，用新基 <M>{String.raw`\bar{u}`}</M> 量出来的记为 <M>{String.raw`[\mathbf{x}]_{\bar{u}}`}</M>。别死背左乘还是右乘，把公式拆成 3 块积木：
          </p>
        </Prose>

        <FormulaBreakdown
          label="CHANGE OF BASIS COLUMN RULE（一辈子不写反方向的铁律）"
          formula={String.raw`[\mathbf{x}]_{\bar{u}} = \mathbf{P}\,[\mathbf{x}]_u, \qquad \mathbf{P} = \Big[\; [\mathbf{u}_1]_{\bar{u}} \;\Big|\; [\mathbf{u}_2]_{\bar{u}} \;\Big|\; \cdots \;\Big|\; [\mathbf{u}_n]_{\bar{u}} \;\Big]`}
          parts={[
            {
              token: <M>{String.raw`[\mathbf{x}]_{\bar{u}}`}</M>,
              meaning: <><strong>左边（目标语言）：</strong>你想翻译成的坐标系（例如世界坐标系 W）。</>,
            },
            {
              token: <M>{String.raw`\mathbf{P}`}</M>,
              meaning: <><strong>翻译官矩阵：</strong>把「右边基的每一根单位轴」用「左边基」写出来，<strong>竖着排成每一列</strong>！</>,
            },
            {
              token: <M>{String.raw`[\mathbf{x}]_u`}</M>,
              meaning: <><strong>右边（原始读数）：</strong>手里现有的局部坐标（例如机器人雷达读数 R）。</>,
            },
          ]}
        />

        <RobotBasisDemo />

        <InlineVideoStrip codes={['D1_09']} />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch2-op" num="04" title="线性算子矩阵（L2 核心例题）">
        <Prose>
          <p>
            <strong>线性算子（Linear Operator）</strong>就是遵守叠加原理的“函数机器”：<M>{String.raw`L(\alpha \mathbf{x} + \beta \mathbf{z}) = \alpha L(\mathbf{x}) + \beta L(\mathbf{z})`}</M>（矩阵乘向量、求导都是它）。
          </p>
        </Prose>

        <CompareDuo
          leftLabel="换基矩阵 P（刚刚学的）"
          rightLabel="线性算子矩阵 A（现在学的）"
          left={
            <>
              <p><M>{String.raw`[\mathbf{x}]_{\bar{u}} = \mathbf{P}\,[\mathbf{x}]_u`}</M></p>
              <p>第 <M>i</M> 列 = 把 <M>{String.raw`\mathbf{u}_i`}</M> 用新基 <M>{String.raw`\bar{u}`}</M> 写出来。</p>
            </>
          }
          right={
            <>
              <p><M>{String.raw`[L(\mathbf{x})]_v = \mathbf{A}\,[\mathbf{x}]_u`}</M></p>
              <p>第 <M>i</M> 列 = 把 <strong><M>{String.raw`L(\mathbf{u}_i)`}</M></strong> 用输出基 <M>v</M> 写出来！</p>
              <p className="text-small text-muted-foreground">发现了吗？换基只是 <M>{String.raw`L(\mathbf{x})=\mathbf{x}`}</M> 的特例！</p>
            </>
          }
        />

        <ExerciseBox
          source="Lecture 2 Part 2 · P15–17 核心例题"
          title="在不同基下求同一线性算子 L 的矩阵表示 A 与 Ā"
          prompt={
            <div>
              Let <M>{String.raw`L: \mathbb{R}^2 \to \mathbb{R}^2`}</M> be defined by{' '}
              <M>{String.raw`L(\mathbf{e}_1) = 3\mathbf{e}_1 + 4\mathbf{e}_2`}</M> and{' '}
              <M>{String.raw`L(\mathbf{e}_2) = -\mathbf{e}_1 + 6\mathbf{e}_2`}</M>.
              <br />
              (a) Find the matrix representation <M>{String.raw`\mathbf{A}`}</M> with respect to canonical basis <M>{String.raw`\{\mathbf{e}_1, \mathbf{e}_2\}`}</M>.
              <br />
              (b) Find the matrix representation <M>{String.raw`\bar{\mathbf{A}}`}</M> with respect to{' '}
              <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2\}`}</M> where{' '}
              <M>{String.raw`\mathbf{v}_1 = \mathbf{e}_1 + \mathbf{e}_2,\; \mathbf{v}_2 = 3\mathbf{e}_1 - 4\mathbf{e}_2`}</M>.
            </div>
          }
          thinking={
            <ol className="flex flex-col gap-1 pl-4 list-decimal">
              <li>把新基 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2`}</M> 丢进 <M>L(\cdot)</M> 算出输出向量。</li>
              <li>左乘 <M>{String.raw`\mathbf{V}^{-1}`}</M> 把输出向量翻译成新基坐标。</li>
              <li>快捷记忆：同空间换基等价于相似变换 <M>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\mathbf{A}\mathbf{V}`}</M>！</li>
            </ol>
          }
          solution={
            <>
              <p><strong>(a) 标准基下的矩阵 <M>{String.raw`\mathbf{A}`}</M>：</strong>直接把 <M>{String.raw`L(\mathbf{e}_1)`}</M> 和 <M>{String.raw`L(\mathbf{e}_2)`}</M> 的系数竖着排成两列：</p>
              <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix} 3 & -1 \\ 4 & 6 \end{bmatrix}`}</MathBlock>
              <p><strong>(b) 新基 <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2\}`}</M> 下的矩阵 <M>{String.raw`\bar{\mathbf{A}}`}</M>：</strong></p>
              <p>第 1 步，用线性性计算 <M>{String.raw`L(\mathbf{v}_1)`}</M> 与 <M>{String.raw`L(\mathbf{v}_2)`}</M>：</p>
              <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{v}_1) &= L(\mathbf{e}_1) + L(\mathbf{e}_2) = (3\mathbf{e}_1 + 4\mathbf{e}_2) + (-\mathbf{e}_1 + 6\mathbf{e}_2) = \begin{bmatrix}2\\10\end{bmatrix} \\
L(\mathbf{v}_2) &= 3L(\mathbf{e}_1) - 4L(\mathbf{e}_2) = 3\begin{bmatrix}3\\4\end{bmatrix} - 4\begin{bmatrix}-1\\6\end{bmatrix} = \begin{bmatrix}13\\-12\end{bmatrix}
\end{aligned}`}</MathBlock>
              <p>
                第 2 步，把上述结果用 <M>{String.raw`\mathbf{V} = [\mathbf{v}_1\;\mathbf{v}_2] = \begin{bmatrix}1 & 3\\ 1 & -4\end{bmatrix}`}</M> 表示。先求逆（<M>{String.raw`\det \mathbf{V} = -4 - 3 = -7`}</M>）：
              </p>
              <MathBlock>{String.raw`\mathbf{V}^{-1} = -\frac{1}{7}\begin{bmatrix}-4 & -3\\ -1 & 1\end{bmatrix} = \frac{1}{7}\begin{bmatrix}4 & 3\\ 1 & -1\end{bmatrix}`}</MathBlock>
              <p>第 3 步，左乘 <M>{String.raw`\mathbf{V}^{-1}`}</M> 一次性得到两列：</p>
              <MathBlock>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\begin{bmatrix}2 & 13\\ 10 & -12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}4 & 3\\ 1 & -1\end{bmatrix}\begin{bmatrix}2 & 13\\ 10 & -12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}38 & 16\\ -8 & 25\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>3 秒验算迹（Trace）不变：</strong><M>{String.raw`\operatorname{tr}(\mathbf{A}) = 3 + 6 = 9`}</M>，而 <M>{String.raw`\operatorname{tr}(\bar{\mathbf{A}}) = \frac{38 + 25}{7} = \frac{63}{7} = 9`}</M> ✓！
            </p>
          }
        />

        <InlineVideoStrip codes={['D1_15']} />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch2-eigen" num="05" title="特征值与“只拉不转”的神奇方向">
        <StoryHook
          label="几何直觉"
          title="矩阵把整个平面拧成了麻花，谁是纹丝不动的「定海神针」？"
          scene={
            <>
              绝大多数向量乘上矩阵 <M>{String.raw`\mathbf{A}`}</M> 后都会歪掉方向；唯独极少数非零方向 <M>{String.raw`\mathbf{v}`}</M>，被作用后<strong>方向完全不变，只像弹簧一样拉伸或缩短了 <M>{String.raw`\lambda`}</M> 倍</strong>。
            </>
          }
          takeaway={
            <>
              后面第 8–9 章判断机器人系统 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}`}</M> 会不会炸掉失稳，看的就是所有特征值 <M>{String.raw`\lambda`}</M> 的实部！
            </>
          }
        />

        <FormulaBreakdown
          label="EIGENVALUE EQUATION（三步机械求法）"
          formula={String.raw`\mathbf{A}\mathbf{v} = \lambda \mathbf{v} \;\;(\mathbf{v} \ne \mathbf{0}) \iff (\lambda \mathbf{I} - \mathbf{A})\mathbf{v} = \mathbf{0} \iff \det(\lambda \mathbf{I} - \mathbf{A}) = 0`}
          parts={[
            {
              token: <M>{String.raw`\det(\lambda\mathbf{I}-\mathbf{A})=0`}</M>,
              meaning: <><strong>第 1 步找 λ：</strong>令行列式等于 0，解多项式方程拿到所有特征值。</>,
            },
            {
              token: <M>{String.raw`(\mathbf{A}-\lambda_i\mathbf{I})\mathbf{v}=\mathbf{0}`}</M>,
              meaning: <><strong>第 2 步找 v：</strong>把每个 <M>{String.raw`\lambda_i`}</M> 逐个代回，求非零解向量。</>,
            },
            {
              token: <M>{String.raw`\mathbf{P}^{-1}\mathbf{A}\mathbf{P}=\boldsymbol{\Lambda}`}</M>,
              meaning: <><strong>第 3 步对角化：</strong>凑齐 <M>n</M> 根线性无关特征向量拼成 <M>{String.raw`\mathbf{P}`}</M>，瞬间化简成对角阵！</>,
            },
          ]}
        />

        <EigenExplorerDemo />

        <MicroQuiz
          id="ch2-q-rot-eigen"
          tag="10 秒直觉检验"
          question={
            <>
              在上面的实验里切到 <strong>「L2 例题 [0,1;−1,0]」</strong> 转一圈。为什么无论怎么转角度，输出箭头 <M>{String.raw`\mathbf{A}\mathbf{v}`}</M> 都永远不会变绿（不共线）？
            </>
          }
          options={[
            {
              id: 'rot-90',
              label: '因为它把每根实向量都转了 90°，实平面上没有不变方向，特征值是纯复数 ±j',
              correct: true,
              feedback: '精准命中！纯旋转在实平面里“谁都别想原地不动”，所以特征方程 λ² + 1 = 0 逼出了复共轭特征值 ±j！',
            },
            {
              id: 'rot-zero',
              label: '因为这个矩阵行列式等于 0，不可逆',
              feedback: '算一下 det = 0 − (−1) = +1 ≠ 0，旋转矩阵是可逆的！只是它把每个方向都转歪了 90°，所以没有实特征向量。',
            },
            {
              id: 'rot-bug',
              label: '因为步长 1° 太粗，没踩中真实角度',
              feedback: '就算精度调到 0.0001° 也踩不中！旋转 90° 让每根箭头都垂直于自己，永远无法共线。',
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 2 Part 2 · P23–24 例题"
          title="求旋转矩阵的复特征值与复特征向量"
          prompt={
            <div>
              Find the eigenvalues and eigenvectors of <M>{String.raw`\mathbf{A} = \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}`}</M>.
            </div>
          }
          thinking={
            <p>
              实矩阵一旦出现复特征值，必然<strong>成对共轭</strong>（<M>{String.raw`\alpha \pm \beta j`}</M>），连特征向量也成对共轭——算出一半，另一半直接把 <M>j</M> 变 <M>-j</M>！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：列特征方程求特征值 <M>{String.raw`\lambda`}</M>：</strong></p>
              <MathBlock>{String.raw`\det(\lambda\mathbf{I} - \mathbf{A}) = \det\begin{bmatrix}\lambda & -1\\ 1 & \lambda\end{bmatrix} = \lambda^2 + 1 = 0 \implies \lambda_1 = j,\quad \lambda_2 = -j`}</MathBlock>
              <p><strong>第 2 步：代入 <M>{String.raw`(\mathbf{A} - \lambda_i\mathbf{I})\mathbf{v}_i = \mathbf{0}`}</M> 求特征向量：</strong></p>
              <p>当 <M>{String.raw`\lambda_1 = j`}</M> 时：<M>{String.raw`\begin{bmatrix}-j & 1\\ -1 & -j\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \mathbf{0} \implies -jx + y = 0 \implies y = jx`}</M>。取 <M>x = 1</M>，得 <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}1\\ j\end{bmatrix}`}</M>。</p>
              <p>当 <M>{String.raw`\lambda_2 = -j`}</M> 时：共轭配对，直接得 <M>{String.raw`\mathbf{v}_2 = \begin{bmatrix}1\\ -j\end{bmatrix}`}</M>（验证：<M>{String.raw`\mathbf{A}\mathbf{v}_2 = \begin{bmatrix}-j\\ -1\end{bmatrix} = -j\begin{bmatrix}1\\ -j\end{bmatrix}`}</M>，完美吻合！）。</p>
            </>
          }
        />

        <BlogCallout kind="intuition" title="对角化一句话通关条件（Lecture 2 Part 2 P31–34）">
          <p>
            <M>{String.raw`n \times n`}</M> 矩阵 <M>{String.raw`\mathbf{A}`}</M> 能对角化（<M>{String.raw`\mathbf{P}^{-1}\mathbf{A}\mathbf{P} = \boldsymbol{\Lambda} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`}</M>）的充要条件是：<strong>凑够 <M>n</M> 根线性无关的特征向量</strong>（每个特征值的几何重数 <M>{String.raw`\eta_i = \dim\operatorname{null}(\mathbf{A}-\lambda_i\mathbf{I})`}</M> 等于代数重数 <M>m_i</M>；特例：若 <M>n</M> 个特征值互不相同则必可对角化）。
          </p>
        </BlogCallout>

        <InlineVideoStrip codes={['D1_10']} />
      </BlogSection>

      {/* 06: Assignment 1 Q1 */}
      <BlogSection id="ch2-a1q1" num="06" title="作业实战：Assignment 1 Q1 (10 pts)">
        <Prose>
          <p>
            先别急着看答案！这道 10 分真题藏着一个<strong>让无数人全军覆没的维度陷阱</strong>：题目把 3 个向量从 <M>{String.raw`\mathbb{R}^3`}</M> 映射到了 <M>{String.raw`\mathbb{R}^2`}</M>。在下面亲自点一点，把多余的卧底向量踢出去：
          </p>
        </Prose>

        <BasisPickerDemo />

        <ExerciseBox
          source="Assignment 1 · Q1"
          points="10 pts"
          title="Linear maps and change of basis（完整满分推导）"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                (1) Let <M>{String.raw`E = (\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3)`}</M> in <M>{String.raw`\mathbb{R}^3`}</M> and <M>{String.raw`F = (\mathbf{v}_1, \mathbf{v}_2)`}</M> in <M>{String.raw`\mathbb{R}^2`}</M>, where:
              </p>
              <MathBlock>{String.raw`\mathbf{u}_1 = \begin{bmatrix}-2\\0\\1\end{bmatrix},\;\mathbf{u}_2 = \begin{bmatrix}1\\1\\2\end{bmatrix},\;\mathbf{u}_3 = \begin{bmatrix}1\\-1\\1\end{bmatrix},\qquad \mathbf{v}_1 = \begin{bmatrix}1\\1\end{bmatrix},\;\mathbf{v}_2 = \begin{bmatrix}2\\-1\end{bmatrix}`}</MathBlock>
              <p>
                Consider <M>{String.raw`L: \mathbb{R}^3 \to \mathbb{R}^2`}</M> with matrix{' '}
                <M>{String.raw`\mathbf{B} = \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}`}</M> so that <M>{String.raw`L(\mathbf{x}) = \mathbf{B}\mathbf{x}`}</M>.
              </p>
              <p><strong>(1) [5 pts]</strong> Use the linear transformation <M>{String.raw`L(\mathbf{x})`}</M> for <M>E</M> to generate a new basis <M>G</M>.</p>
              <p><strong>(2) [5 pts]</strong> Find the matrix representation of <M>G</M> with respect to <M>F</M>.</p>
            </div>
          }
          thinking={
            <>
              <p>
                <strong>Part (1)：</strong>算出 3 个像向量后，必须踢掉线性相关的 1 根，只留 2 根 <M>{String.raw`\det \ne 0`}</M> 构成 <M>{String.raw`\mathbb{R}^2`}</M> 的基 <M>G</M>！
              </p>
              <p>
                <strong>Part (2)：</strong>套列规则「把 <M>G</M> 用 <M>F</M> 写出来」→ 直接算 <M>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G}`}</M>！
              </p>
            </>
          }
          solution={
            <>
              <p><strong>Part (1)：算出 3 个像向量，筛选出 2 个线性无关向量构成 <M>{String.raw`\mathbb{R}^2`}</M> 的基 <M>G</M></strong></p>
              <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{u}_1) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}-2\\0\\1\end{bmatrix} = \begin{bmatrix}-2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_2) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\1\\2\end{bmatrix} = \begin{bmatrix}2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_3) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\-1\\1\end{bmatrix} = \begin{bmatrix}0\\-2\end{bmatrix}
\end{aligned}`}</MathBlock>
              <p>
                观察发现 <M>{String.raw`L(\mathbf{u}_1) + L(\mathbf{u}_2) = \begin{bmatrix}-2+2\\ -1-1\end{bmatrix} = \begin{bmatrix}0\\-2\end{bmatrix} = L(\mathbf{u}_3)`}</M>，三者线性相关。
              </p>
              <p>
                选取前两个向量组成 <M>{String.raw`G = (\mathbf{g}_1, \mathbf{g}_2) = \left(\begin{bmatrix}-2\\-1\end{bmatrix}, \begin{bmatrix}2\\-1\end{bmatrix}\right)`}</M>，验证线性无关：
              </p>
              <MathBlock>{String.raw`\det\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = (-2)(-1) - (2)(-1) = 2 + 2 = 4 \ne 0`}</MathBlock>
              <p>两向量线性无关且个数等于 <M>{String.raw`\dim(\mathbb{R}^2) = 2`}</M>，故 <M>G</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组新基。（任选另外两根如 <M>{String.raw`(L(\mathbf{u}_1), L(\mathbf{u}_3))`}</M> 同样成立。）</p>

              <p className="mt-2"><strong>Part (2)：求 <M>G</M> 相对于 <M>F</M> 的矩阵表示 <M>{String.raw`\mathbf{P} = \bigl[\,[\mathbf{g}_1]_F \;\big|\; [\mathbf{g}_2]_F\,\bigr]`}</M></strong></p>
              <p>
                记 <M>{String.raw`\mathbf{F} = \begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</M>，<M>{String.raw`\det(\mathbf{F}) = -1 - 2 = -3`}</M>，求逆：
              </p>
              <MathBlock>{String.raw`\mathbf{F}^{-1} = -\frac{1}{3}\begin{bmatrix}-1 & -2\\ -1 & 1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</MathBlock>
              <p>将 <M>{String.raw`\mathbf{G} = \begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix}`}</M> 左乘 <M>{String.raw`\mathbf{F}^{-1}`}</M>：</p>
              <MathBlock>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}-2-2 & 2-2\\ -2+1 & 2+1\end{bmatrix} = \begin{bmatrix}-\frac{4}{3} & 0 \\[4pt] -\frac{1}{3} & 1\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>10 秒乘回验算：</strong>
                第 1 列 <M>{String.raw`-\frac{4}{3}\mathbf{v}_1 - \frac{1}{3}\mathbf{v}_2 = \begin{bmatrix}-2\\-1\end{bmatrix} = \mathbf{g}_1`}</M> ✓；
                第 2 列 <M>{String.raw`0\cdot\mathbf{v}_1 + 1\cdot\mathbf{v}_2 = \begin{bmatrix}2\\-1\end{bmatrix} = \mathbf{g}_2`}</M> ✓！
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 07: Assignment 1 Q4(1) */}
      <BlogSection id="ch2-a1q4" num="07" title="作业实战：Assignment 1 Q4(1) (10 pts)">
        <ExerciseBox
          source="Assignment 1 · Q4 (1)"
          points="10 pts"
          title="移动机器人旋转坐标系换基矩阵 [x]_W = P [x]_R"
          defaultOpenSolution
          prompt={
            <div>
              A mobile robot rotates counterclockwise by an angle <M>{String.raw`\theta`}</M> relative to the world frame <M>(X_W, Y_W)</M>. Let <M>(X_R, Y_R)</M> denote the robot frame. Find the change-of-basis matrix <M>{String.raw`\mathbf{P}`}</M> such that
              <MathBlock>{String.raw`[\mathbf{x}]_W = \mathbf{P}\,[\mathbf{x}]_R, \qquad \mathbf{x} \in \mathbb{R}^2`}</MathBlock>
              Write <M>{String.raw`\mathbf{P}`}</M> explicitly in terms of <M>{String.raw`\theta`}</M>.
            </div>
          }
          thinking={
            <p>
              千万别硬背负号在右上还是左下！直接把机器人的两根单位轴 <M>{String.raw`\hat{\mathbf{x}}_R`}</M>（转角 <M>{String.raw`\theta`}</M>）和 <M>{String.raw`\hat{\mathbf{y}}_R`}</M>（转角 <M>{String.raw`\theta + 90^\circ`}</M>）投影到世界轴，竖着写进两列就永不写反！
            </p>
          }
          solution={
            <>
              <p>
                设世界坐标系标准基为 <M>{String.raw`(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2)`}</M>，机器人坐标系逆时针旋转角度 <M>{String.raw`\theta`}</M> 后的单位基向量为 <M>{String.raw`(\hat{\mathbf{x}}_R, \hat{\mathbf{y}}_R)`}</M>：
              </p>
              <ul className="qi-arrow-list">
                <li>
                  <M>{String.raw`\hat{\mathbf{x}}_R`}</M> 指向角度 <M>{String.raw`\theta`}</M>：<M>{String.raw`[\hat{\mathbf{x}}_R]_W = \begin{bmatrix}\cos\theta\\ \sin\theta\end{bmatrix}`}</M>。
                </li>
                <li>
                  <M>{String.raw`\hat{\mathbf{y}}_R`}</M> 指向角度 <M>{String.raw`\theta + 90^\circ`}</M>：由 <M>{String.raw`\cos(\theta+90^\circ) = -\sin\theta,\; \sin(\theta+90^\circ) = \cos\theta`}</M>，得 <M>{String.raw`[\hat{\mathbf{y}}_R]_W = \begin{bmatrix}-\sin\theta\\ \cos\theta\end{bmatrix}`}</M>。
                </li>
              </ul>
              <p>
                对任意点 <M>{String.raw`\mathbf{x} = x_R\hat{\mathbf{x}}_R + y_R\hat{\mathbf{y}}_R`}</M> 取世界坐标：
              </p>
              <MathBlock>{String.raw`[\mathbf{x}]_W = x_R[\hat{\mathbf{x}}_R]_W + y_R[\hat{\mathbf{y}}_R]_W = \underbrace{\begin{bmatrix}\cos\theta & -\sin\theta \\[4pt] \sin\theta & \cos\theta\end{bmatrix}}_{\mathbf{P}}\begin{bmatrix}x_R\\ y_R\end{bmatrix} = \mathbf{P}\,[\mathbf{x}]_R`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>特值防反验算：</strong>令 <M>{String.raw`\theta = 90^\circ`}</M>（车头朝正北 <M>Y_W</M>）。车正前方 <M>{String.raw`[1, 0]^T`}</M> 在世界里显然是 <M>{String.raw`[0, 1]^T`}</M>，代入 <M>{String.raw`\begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix} = \begin{bmatrix}0\\1\end{bmatrix}`}</M> ✓！反方向 <M>{String.raw`[\mathbf{x}]_R = \mathbf{P}^T[\mathbf{x}]_W`}</M> 直接转置！
            </p>
          }
        />

        <StepWalkthrough
          title="进度通关 · 第 2 章 → 第 3 章衔接"
          steps={[
            {
              label: '已拿下 A1 的 20 分',
              content: (
                <p>
                  Q1 (10分) 和 Q4(1) (10分) 全是同一招：<strong>「把旧基用新基写出来，竖着排成列」</strong>。
                </p>
              ),
            },
            {
              label: '下一关：传感器有噪声怎么办？',
              content: (
                <p>
                  现实中旋转角 <M>{String.raw`\theta`}</M> 根本测不准！下一章（内积、正交投影与最小二乘）教你从带噪数据里拟合最佳矩阵，一口气拿下 <strong>A1 Q2、Q3、Q4(2) 共 40 分</strong>！
                </p>
              ),
            },
          ]}
        />
      </BlogSection>
    </BlogArticleShell>
  );
}
