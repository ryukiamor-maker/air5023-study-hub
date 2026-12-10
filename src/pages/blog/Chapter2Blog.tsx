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
import { EigenExplorerDemo, RobotBasisDemo } from '@/src/components/demos/Chapter2Demos';

const TOC: TocHeading[] = [
  { id: 'ch2-field', num: '01', title: '域、向量空间与子空间（3 步快检法）' },
  { id: 'ch2-basis', num: '02', title: '线性组合、线性无关、张成空间与基' },
  { id: 'ch2-cob', num: '03', title: '坐标表示与换基矩阵 P（含机器人交互实验）' },
  { id: 'ch2-op', num: '04', title: '线性算子与矩阵表示（Lecture 2 例题精解）' },
  { id: 'ch2-eigen', num: '05', title: '特征值、特征向量与对角化（交互实验）' },
  { id: 'ch2-a1q1', num: '06', title: '作业真题精解：Assignment 1 Q1 (10 pts)' },
  { id: 'ch2-a1q4', num: '07', title: '作业真题精解：Assignment 1 Q4(1) (10 pts)' },
];

export function Chapter2Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 02 · LECTURE 2 + ASSIGNMENT 1"
      metaLine="Lecture 2 Part 1 & 2 · 覆盖全部核心例题 + A1 Q1 (10分) & Q4(1) (10分)"
      title="向量空间、基变换、线性算子与特征值：看懂「矩阵就是运动」"
      subtitle="Lecture 2 第一页只有一句话：Matrices describe motion!!! 这一章用「选尺子、换坐标系、描述空间扭曲」三条主线，把抽象的域、基变换、矩阵表示与复特征值彻底讲透，并手把手带你拿下 Assignment 1 的 Q1 与 Q4(1)。"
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
      <BlogSection id="ch2-field" num="01" title="域、向量空间与子空间（3 步快检法）">
        <Prose>
          <p>
            不要被「域（Field）7 条公理」「向量空间（Vector Space）10 条公理」吓住。零基础只需先抓一句话直觉：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>域 <M>{String.raw`\mathbb{F}`}</M>（标量池）：</strong>
              就是一套“加减乘除（除 0 外）都绝不跑出池子、且乘法可交换”的数字集合。记死三个典型例子：<strong>实数 <M>{String.raw`\mathbb{R}`}</M>、复数 <M>{String.raw`\mathbb{C}`}</M>、有理数 <M>{String.raw`\mathbb{Q}`}</M> 都是域</strong>。
            </li>
            <li>
              <strong>为什么整数 <M>{String.raw`\mathbb{Z}`}</M> 不是域？</strong>
              违反第 7 条（乘法逆元）：整数 2 的倒数 <M>{String.raw`\frac{1}{2}`}</M> 不在整数里！
            </li>
            <li>
              <strong>为什么 <M>{String.raw`2\times 2`}</M> 实矩阵不是域？</strong>
              违反第 2 条（乘法交换律）：一般 <M>{String.raw`AB \ne BA`}</M>（而且零行列式矩阵没有逆，还违反第 7 条）。
            </li>
          </ul>
          <p>
            有了“标量池 <M>{String.raw`\mathbb{F}`}</M>”，把一堆能<strong>相加</strong>、能<strong>乘以标量缩放</strong>的对象放进集合 <M>{String.raw`\mathcal{X}`}</M>，只要怎么加、怎么缩都不跑出集合，它就是<strong>向量空间 <M>{String.raw`(\mathcal{X}, \mathbb{F})`}</M></strong>。注意：<strong>向量不只是箭头</strong>！矩阵 <M>{String.raw`\mathbb{R}^{2\times 2}`}</M>、多项式、连续函数全都可以当成“向量”。
          </p>
        </Prose>

        <BlogCallout kind="intuition" title="考场 10 秒判定「子空间 Subspace」的 3 步快检法（Lecture 2 P16–18）">
          <p>
            按定义验证 10 条公理太慢了！课件 Proposition 2.8 给出了等价快捷定理——只要检查 <strong>3 件事</strong>：
          </p>
          <ol className="flex flex-col gap-1.5 pl-4 list-decimal">
            <li>
              <strong>先查零向量 <M>{String.raw`\mathbf{0} \in \mathcal{Y}`}</M>：</strong>
              如果连原点都不在里面（比如不过原点的直线 <M>y = x + 1</M>），<strong>直接一票否决，不是子空间！</strong>
            </li>
            <li>
              <strong>加法封闭：</strong>任取 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2 \in \mathcal{Y}`}</M>，验证 <M>{String.raw`\mathbf{v}_1 + \mathbf{v}_2 \in \mathcal{Y}`}</M>。
            </li>
            <li>
              <strong>数乘封闭：</strong>任取标量 <M>{String.raw`\alpha \in \mathbb{F}`}</M> 与 <M>{String.raw`\mathbf{v} \in \mathcal{Y}`}</M>，验证 <M>{String.raw`\alpha \mathbf{v} \in \mathcal{Y}`}</M>（第 2、3 步也可以合并成一步验证 <M>{String.raw`\alpha_1\mathbf{v}_1 + \alpha_2\mathbf{v}_2 \in \mathcal{Y}`}</M>）。
            </li>
          </ol>
        </BlogCallout>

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
              特征非常明确：集合里的向量满足「第 2 个分量 = 第 1 个分量的 2 倍」。只要证明两个这样的向量相加、乘以常数后，依然保持「下 = 2×上」的形状，就自动落回 <M>{String.raw`\mathcal{Y}`}</M>！
            </p>
          }
          solution={
            <>
              <p>
                <strong>(1) 非空/含零向量：</strong>取 <M>{String.raw`\beta = 0`}</M>，得 <M>{String.raw`\begin{bmatrix}0\\0\end{bmatrix} \in \mathcal{Y}`}</M>。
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

        <InlineVideoStrip
          label="本节配套本地视频（3Blue1Brown 几何直觉 + MIT 18.06）"
          codes={['D1_06', 'D1_07', 'D1_11', 'L2']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch2-basis" num="02" title="线性组合、线性无关、张成空间与基">
        <Prose>
          <p>
            想象你是一个站在房间原点的机器人，手上有几根不同方向的“步进矢量” <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M>：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>线性组合（Linear Combination）：</strong>
              沿每根矢量各走若干步后到达的位置 <M>{String.raw`\alpha_1 \mathbf{v}_1 + \cdots + \alpha_k \mathbf{v}_k`}</M>（注意定义要求是<strong>有限项之和</strong>！这就是为什么课件 P26 强调 <M>e^t</M> 虽然有无穷泰勒展开，却<strong>不属于</strong> <M>{String.raw`\operatorname{span}\{1, t, t^2, \dots\}`}</M>）。
            </li>
            <li>
              <strong>张成空间（Span）：</strong>
              靠这几根矢量能走到的<strong>全部地盘</strong>。如果能走遍整个空间 <M>{String.raw`\mathcal{X}`}</M>，就说 <M>{String.raw`\operatorname{span}\{B\} = \mathcal{X}`}</M>。
            </li>
            <li>
              <strong>线性无关（Linear Independence）：</strong>
              没有任何一根矢量是“多余的”（谁也不能由别人凑出来）。代数判据：方程
              <M>{String.raw`\alpha_1\mathbf{v}_1 + \cdots + \alpha_k\mathbf{v}_k = \mathbf{0}`}</M>
              <strong>只有唯一零解</strong> <M>{String.raw`\alpha_1 = \cdots = \alpha_k = 0`}</M>！（注意：课件 P20 幻灯片英文有一处小笔误把 linearly <em>dependent</em> 写成了 independent，正确含义是：存在不全为零的系数凑出 0 = 线性相关；只有全 0 解 = 线性无关！）
            </li>
            <li>
              <strong>基（Basis）= 「不缺」且「不多」的极简坐标尺子：</strong>
              同时满足两条——① <strong>线性无关</strong>（没废话）；② <strong>张成整个空间</strong>（够用）。基里向量的个数，就是空间的<strong>维数（Dimension）</strong>。
            </li>
          </ul>
        </Prose>

        <BlogCallout kind="pitfall" title="高频考题陷阱：2D 平面里最多只有 2 根线性无关的向量！">
          <p>
            如果在 <M>{String.raw`\mathbb{R}^2`}</M> 里给你 3 根向量（比如马上要做的 <strong>Assignment 1 Q1</strong>！），它们<strong>必然线性相关</strong>，绝不可能全部塞进 <M>{String.raw`\mathbb{R}^2`}</M> 的基里——你必须挑出其中 <strong>2 根线性无关</strong>（行列式 <M>{String.raw`\det \ne 0`}</M>）的组成基！
          </p>
          <p>
            此外注意域 <M>{String.raw`\mathbb{F}`}</M> 的影响（课件 Remark 2.19）：<M>{String.raw`\{1, j\}`}</M> 在实数域 <M>{String.raw`\mathbb{R}`}</M> 上线性无关，但在复数域 <M>{String.raw`\mathbb{C}`}</M> 上因为 <M>{String.raw`j \cdot 1 + (-1)\cdot j = 0`}</M> 而是<strong>线性相关</strong>的！
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch2-cob" num="03" title="坐标表示与换基矩阵 P（含机器人交互实验）">
        <Prose>
          <p>
            同一个物理点 <M>{String.raw`\mathbf{x}`}</M>（比如房间里的一张桌子），在世界坐标系 <M>W</M> 里和在机器人车体坐标系 <M>R</M> 里读出来的坐标数字是不一样的！
            记号 <M>{String.raw`[\mathbf{x}]_u`}</M> 的意思就是：<strong>用基 <M>{String.raw`u = \{\mathbf{u}_1, \dots, \mathbf{u}_n\}`}</M> 这把尺子量出来的坐标列向量</strong>。
          </p>
          <p>
            假设有两套基：旧基 <M>{String.raw`u = \{\mathbf{u}_1, \dots, \mathbf{u}_n\}`}</M> 和新基 <M>{String.raw`\bar{u} = \{\bar{\mathbf{u}}_1, \dots, \bar{\mathbf{u}}_n\}`}</M>。怎么把旧坐标 <M>{String.raw`[\mathbf{x}]_u`}</M> 换算成新坐标 <M>{String.raw`[\mathbf{x}]_{\bar{u}}`}</M>？记住这句<strong>一辈子不会搞反方向的铁律</strong>：
          </p>
          <MathBlock label="CHANGE OF BASIS COLUMN RULE（换基矩阵核心列规则）">{String.raw`[\mathbf{x}]_{\bar{u}} = \mathbf{P}\,[\mathbf{x}]_u, \qquad \text{其中 } \mathbf{P} = \Big[\; [\mathbf{u}_1]_{\bar{u}} \;\Big|\; [\mathbf{u}_2]_{\bar{u}} \;\Big|\; \cdots \;\Big|\; [\mathbf{u}_n]_{\bar{u}} \;\Big]`}</MathBlock>
          <p>
            白话翻译：<strong>要把「右边的基 <M>u</M>」翻译成「左边的基 <M>{String.raw`\bar{u}`}</M>」，就把「右边基的每一根基向量」用「左边的基」写出来，竖着排成矩阵 <M>{String.raw`\mathbf{P}`}</M> 的每一列！</strong>
          </p>
        </Prose>

        {/* Interactive 2D Mobile Robot Frame Playground */}
        <RobotBasisDemo />

        <InlineVideoStrip
          label="3Blue1Brown 基变换动画（12 分钟看透几何本质）"
          codes={['D1_09']}
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch2-op" num="04" title="线性算子与矩阵表示（Lecture 2 例题精解）">
        <Prose>
          <p>
            <strong>线性算子（Linear Operator）</strong>就是一个遵守「叠加原理」的映射 <M>{String.raw`L: \mathcal{X} \to \mathcal{Y}`}</M>：先线性组合再映射，等于先映射再线性组合：
          </p>
          <MathBlock>{String.raw`L(\alpha \mathbf{x} + \beta \mathbf{z}) = \alpha L(\mathbf{x}) + \beta L(\mathbf{z})`}</MathBlock>
          <p>
            矩阵乘向量 <M>{String.raw`L(\mathbf{x}) = \mathbf{A}\mathbf{x}`}</M>、求导 <M>{String.raw`L(p) = \frac{dp}{dt}`}</M> 都是线性算子。一旦给输入空间选定基 <M>{String.raw`u = \{\mathbf{u}_1, \dots, \mathbf{u}_m\}`}</M>、给输出空间选定基 <M>{String.raw`v = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M>，任何抽象线性算子都能写成一张 <M>{String.raw`n \times m`}</M> 矩阵表 <M>{String.raw`\mathbf{A}`}</M>：
          </p>
          <MathBlock label="MATRIX REPRESENTATION THEOREM（Lecture 2 Part 2 P12–13）">{String.raw`[L(\mathbf{x})]_v = \mathbf{A}\,[\mathbf{x}]_u, \qquad \text{第 } i \text{ 列 } \mathbf{A}_i = [L(\mathbf{u}_i)]_v \quad (1 \le i \le m)`}</MathBlock>
          <p>
            你会发现：<strong>换基矩阵 <M>{String.raw`\mathbf{P}`}</M> 其实就是把算子取成恒等映射 <M>{String.raw`L(\mathbf{x}) = \mathbf{x}`}</M> 时的特例！</strong>两者是完全同一条列规则！
          </p>
        </Prose>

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
            <>
              <p>
                套死 <strong>3 步机械流水线</strong>（零基础闭眼套用不出错）：
              </p>
              <ol className="flex flex-col gap-1 pl-4 list-decimal">
                <li>把新基的每一根向量 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2`}</M> 分别丢进算子 <M>{String.raw`L(\cdot)`}</M>，算出结果向量。</li>
                <li>把算出来的结果写成 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2`}</M> 的线性组合（即解 <M>{String.raw`\mathbf{V}\mathbf{c} = L(\mathbf{v}_i)`}</M>）。</li>
                <li>把解出的系数列向量竖着拼起来，就是矩阵 <M>{String.raw`\bar{\mathbf{A}}`}</M>！等价快捷公式：<M>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\mathbf{A}\mathbf{V}`}</M>！</li>
              </ol>
            </>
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
              <strong>快捷相似公式核验：</strong>因为输入基和输出基相同，必然满足 <M>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\mathbf{A}\mathbf{V}`}</M>。计算器验证迹（Trace）不变：<M>{String.raw`\operatorname{tr}(\mathbf{A}) = 3 + 6 = 9`}</M>，而 <M>{String.raw`\operatorname{tr}(\bar{\mathbf{A}}) = \frac{38 + 25}{7} = \frac{63}{7} = 9`}</M>，100% 吻合！
            </p>
          }
        />

        <InlineVideoStrip label="MIT 18.06 Lec31 线性变换与对应矩阵" codes={['D1_15']} />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch2-eigen" num="05" title="特征值、特征向量与对角化（交互实验）">
        <Prose>
          <p>
            当一个方阵 <M>{String.raw`\mathbf{A}`}</M> 作用在空间里的向量上时，绝大多数向量会被拧歪方向；但总有少数“定海神针”般的特殊非零方向 <M>{String.raw`\mathbf{v}`}</M>，被 <M>{String.raw`\mathbf{A}`}</M> 作用后<strong>方向完全不变，只做了拉伸或缩短</strong>：
          </p>
          <MathBlock label="EIGENVALUE EQUATION">{String.raw`\mathbf{A}\mathbf{v} = \lambda \mathbf{v} \;\;(\mathbf{v} \ne \mathbf{0}) \iff (\lambda \mathbf{I} - \mathbf{A})\mathbf{v} = \mathbf{0} \iff \det(\lambda \mathbf{I} - \mathbf{A}) = 0`}</MathBlock>
          <p>
            为什么这在机器人控制（Lecture 8–9）里极其重要？因为系统状态演化 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}`}</M> 的稳定性完全由 <M>{String.raw`\mathbf{A}`}</M> 的特征值实部决定！先用下面的交互探测器亲手转一转不同矩阵的特征方向：
          </p>
        </Prose>

        <EigenExplorerDemo />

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
              这是一个顺时针旋转 <M>{String.raw`90^\circ`}</M> 的矩阵。实平面上每根向量都会被转 90°，不可能保持原方向，所以特征值<strong>一定是复数</strong>（且实矩阵的复特征值必然成对出现共轭对 <M>{String.raw`\alpha \pm \beta j`}</M>）！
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

        <BlogCallout kind="intuition" title="对角化与相似矩阵一句话总结（Lecture 2 Part 2 P31–34）">
          <p>
            如果 <M>{String.raw`n \times n`}</M> 矩阵 <M>{String.raw`\mathbf{A}`}</M> 有 <strong><M>n</M> 个线性无关的特征向量</strong>（充分条件：<M>n</M> 个特征值互不相同；充要条件：每个特征值的几何重数 <M>{String.raw`\eta_i = \dim\operatorname{null}(\mathbf{A}-\lambda_i\mathbf{I})`}</M> 等于代数重数 <M>m_i</M>），就把它们拼成矩阵 <M>{String.raw`\mathbf{P}`}</M>，就能把 <M>{String.raw`\mathbf{A}`}</M> 变成最简单的对角阵：
            <M>{String.raw`\mathbf{P}^{-1}\mathbf{A}\mathbf{P} = \boldsymbol{\Lambda} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`}</M>。
          </p>
        </BlogCallout>

        <InlineVideoStrip label="3Blue1Brown 特征向量与特征值几何动画" codes={['D1_10']} />
      </BlogSection>

      {/* 06: Assignment 1 Q1 */}
      <BlogSection id="ch2-a1q1" num="06" title="作业真题精解：Assignment 1 Q1 (10 pts)">
        <ExerciseBox
          source="Assignment 1 · Q1"
          points="10 pts"
          title="Linear maps and change of basis（含隐藏线性相关陷阱！）"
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
                <strong>千万注意 (1) 里的经典陷阱！</strong>
                <M>E</M> 里有 <strong>3 个</strong>向量，但映射 <M>L</M> 把它们送进了二维空间 <M>{String.raw`\mathbb{R}^2`}</M>！二维空间的基<strong>只能有 2 个线性无关向量</strong>——如果你把 <M>{String.raw`L(\mathbf{u}_1), L(\mathbf{u}_2), L(\mathbf{u}_3)`}</M> 三个全写进去当基 <M>G</M>，就会直接丢分！
              </p>
              <p>
                第 (2) 问问「<M>G</M> 相对于 <M>F</M> 的矩阵表示」：就是套用我们的列规则——把 <M>G</M> 中的每一根向量都写成 <M>{String.raw`F = (\mathbf{v}_1, \mathbf{v}_2)`}</M> 的线性组合，把系数竖着拼成 <M>{String.raw`2\times 2`}</M> 矩阵 <M>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G}`}</M>！
              </p>
            </>
          }
          solution={
            <>
              <p><strong>Part (1)：先算出 3 个像向量，再筛选出 2 个线性无关向量构成 <M>{String.raw`\mathbb{R}^2`}</M> 的基 <M>G</M></strong></p>
              <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{u}_1) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}-2\\0\\1\end{bmatrix} = \begin{bmatrix}-2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_2) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\1\\2\end{bmatrix} = \begin{bmatrix}2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_3) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\-1\\1\end{bmatrix} = \begin{bmatrix}0\\-2\end{bmatrix}
\end{aligned}`}</MathBlock>
              <p>
                观察发现 <M>{String.raw`L(\mathbf{u}_1) + L(\mathbf{u}_2) = \begin{bmatrix}-2+2\\ -1-1\end{bmatrix} = \begin{bmatrix}0\\-2\end{bmatrix} = L(\mathbf{u}_3)`}</M>，所以三者线性相关（无法全部作为 <M>{String.raw`\mathbb{R}^2`}</M> 的基）。
              </p>
              <p>
                我们选取前两个向量组成有序集合 <M>{String.raw`G = (\mathbf{g}_1, \mathbf{g}_2) = \left(\begin{bmatrix}-2\\-1\end{bmatrix}, \begin{bmatrix}2\\-1\end{bmatrix}\right)`}</M>。验证线性无关：
              </p>
              <MathBlock>{String.raw`\det\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = (-2)(-1) - (2)(-1) = 2 + 2 = 4 \ne 0`}</MathBlock>
              <p>两向量线性无关且个数等于 <M>{String.raw`\dim(\mathbb{R}^2) = 2`}</M>，因此 <M>G</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组新基。（注：任选两根如 <M>{String.raw`(L(\mathbf{u}_1), L(\mathbf{u}_3))`}</M> 同样成立，只要写明判别式非零即可。）</p>

              <p className="mt-2"><strong>Part (2)：求 <M>G</M> 相对于 <M>F</M> 的矩阵表示 <M>{String.raw`\mathbf{P} = \bigl[\,[\mathbf{g}_1]_F \;\big|\; [\mathbf{g}_2]_F\,\bigr]`}</M></strong></p>
              <p>
                记矩阵 <M>{String.raw`\mathbf{F} = \begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</M>。先算行列式 <M>{String.raw`\det(\mathbf{F}) = (1)(-1) - (2)(1) = -3`}</M>，求逆：
              </p>
              <MathBlock>{String.raw`\mathbf{F}^{-1} = -\frac{1}{3}\begin{bmatrix}-1 & -2\\ -1 & 1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</MathBlock>
              <p>将 <M>{String.raw`\mathbf{G} = \begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix}`}</M> 左乘 <M>{String.raw`\mathbf{F}^{-1}`}</M>：</p>
              <MathBlock>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}-2-2 & 2-2\\ -2+1 & 2+1\end{bmatrix} = \begin{bmatrix}-\frac{4}{3} & 0 \\[4pt] -\frac{1}{3} & 1\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>10 秒乘回验算（绝对不丢计算分！）：</strong>
              </p>
              <p>
                第 1 列验证：<M>{String.raw`-\frac{4}{3}\mathbf{v}_1 - \frac{1}{3}\mathbf{v}_2 = -\frac{4}{3}\begin{bmatrix}1\\1\end{bmatrix} - \frac{1}{3}\begin{bmatrix}2\\-1\end{bmatrix} = \begin{bmatrix}-6/3\\ -3/3\end{bmatrix} = \begin{bmatrix}-2\\-1\end{bmatrix} = \mathbf{g}_1`}</M> ✓
              </p>
              <p>
                第 2 列验证：<M>{String.raw`0\cdot\mathbf{v}_1 + 1\cdot\mathbf{v}_2 = \begin{bmatrix}2\\-1\end{bmatrix} = \mathbf{g}_2`}</M> ✓
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 07: Assignment 1 Q4(1) */}
      <BlogSection id="ch2-a1q4" num="07" title="作业真题精解：Assignment 1 Q4(1) (10 pts)">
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
            <>
              <p>
                不要死背「到底是 <M>{String.raw`-\sin\theta`}</M> 在右上角还是左下角」——死背考试一定紧张写反！
                直接用第 3 节的<strong>换基列规则</strong>：要算 <M>{String.raw`[\mathbf{x}]_W = \mathbf{P}[\mathbf{x}]_R`}</M>，矩阵 <M>{String.raw`\mathbf{P}`}</M> 的两列就是<strong>机器人坐标系的两根单位轴在世界坐标系下的读数</strong>！
              </p>
            </>
          }
          solution={
            <>
              <p>
                设世界坐标系标准基为 <M>{String.raw`(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2)`}</M>，机器人坐标系逆时针旋转角度 <M>{String.raw`\theta`}</M> 后的单位基向量为 <M>{String.raw`(\hat{\mathbf{x}}_R, \hat{\mathbf{y}}_R)`}</M>：
              </p>
              <ul className="qi-arrow-list">
                <li>
                  <M>{String.raw`\hat{\mathbf{x}}_R`}</M> 指向角度 <M>{String.raw`\theta`}</M>，它在世界坐标系下的分量是 <M>{String.raw`[\hat{\mathbf{x}}_R]_W = \begin{bmatrix}\cos\theta\\ \sin\theta\end{bmatrix}`}</M>。
                </li>
                <li>
                  <M>{String.raw`\hat{\mathbf{y}}_R`}</M> 指向角度 <M>{String.raw`\theta + 90^\circ`}</M>，由三角诱导公式 <M>{String.raw`\cos(\theta+90^\circ) = -\sin\theta,\; \sin(\theta+90^\circ) = \cos\theta`}</M>，得 <M>{String.raw`[\hat{\mathbf{y}}_R]_W = \begin{bmatrix}-\sin\theta\\ \cos\theta\end{bmatrix}`}</M>。
                </li>
              </ul>
              <p>
                根据换基定理，对于任意点 <M>{String.raw`\mathbf{x} = x_R\hat{\mathbf{x}}_R + y_R\hat{\mathbf{y}}_R`}</M>，取世界坐标：
              </p>
              <MathBlock>{String.raw`[\mathbf{x}]_W = x_R[\hat{\mathbf{x}}_R]_W + y_R[\hat{\mathbf{y}}_R]_W = \underbrace{\begin{bmatrix}\cos\theta & -\sin\theta \\[4pt] \sin\theta & \cos\theta\end{bmatrix}}_{\mathbf{P}}\begin{bmatrix}x_R\\ y_R\end{bmatrix} = \mathbf{P}\,[\mathbf{x}]_R`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>特值防反验算：</strong>令 <M>{String.raw`\theta = 90^\circ`}</M>（车头朝正北 <M>Y_W</M>）。车正前方 1 米处有一障碍物 <M>{String.raw`[\mathbf{x}]_R = [1, 0]^T`}</M>，它在世界坐标里显然是 <M>{String.raw`[0, 1]^T`}</M>。代入我们的矩阵：<M>{String.raw`\begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix} = \begin{bmatrix}0\\1\end{bmatrix}`}</M> ✓！若求反方向 <M>{String.raw`[\mathbf{x}]_R = \mathbf{P}^{-1}[\mathbf{x}]_W = \mathbf{P}^T[\mathbf{x}]_W`}</M>，直接转置即可！
            </p>
          }
        />

        <StepWalkthrough
          title="总结串联 · Chapter 2 到 Chapter 3 的无缝过渡"
          steps={[
            {
              label: '你已拿下 A1 的 20 分',
              content: (
                <p>
                  到目前为止，你已经彻底搞懂了 <strong>Assignment 1 的 Q1 (10分)</strong> 和 <strong>Q4(1) (10分)</strong>。所有题目的底层逻辑全都是同一句列规则：「把旧基用新基写出来竖着排成矩阵」。
                </p>
              ),
            },
            {
              label: '下一章要解决什么？',
              content: (
                <p>
                  刚做完的 Q4(1) 假设我们精确知道旋转角 <M>{String.raw`\theta`}</M>；但在真实机器人里，传感器有噪声、角度不准！这时就需要 <strong>Chapter 3（内积、正交投影与最小二乘）</strong>，直接从带噪数据里拟合出最佳变换矩阵——一举拿下 <strong>Assignment 1 Q2、Q3 和 Q4(2) 共 40 分</strong>！
                </p>
              ),
            },
          ]}
        />
      </BlogSection>
    </BlogArticleShell>
  );
}
