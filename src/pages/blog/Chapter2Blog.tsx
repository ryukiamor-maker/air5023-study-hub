import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  CompareDuo,
  ConceptCard,
  ConceptCheck,
  ExerciseBox,
  Prose,
  ReferenceVideos,
  StepList,
  TheoremCard,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import { EigenExplorerDemo, RobotBasisDemo } from '@/src/components/demos/Chapter2Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch2-space', num: '01', title: '域、向量空间与子空间', role: '代数舞台' },
  { id: 'ch2-basis', num: '02', title: '线性无关与基', role: '极简骨架' },
  { id: 'ch2-cob', num: '03–04', title: '基变换与线性算子', role: '坐标与矩阵' },
  { id: 'ch2-eigen', num: '05–06', title: '特征值与 A1 实战', role: '空间不变性' },
];

const TOC: TocHeading[] = [
  { id: 'ch2-space', num: '01', title: '域、向量空间与子空间判定' },
  { id: 'ch2-basis', num: '02', title: '线性组合、张成空间、线性无关与基' },
  { id: 'ch2-cob', num: '03', title: '坐标表示与基变换矩阵 P' },
  { id: 'ch2-op', num: '04', title: '线性算子与矩阵表示' },
  { id: 'ch2-eigen', num: '05', title: '特征值、特征向量与对角化' },
  { id: 'ch2-a1', num: '06', title: '作业精解：Assignment 1 Q1 & Q4(1)' },
];

export function Chapter2Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 02 · LECTURE 2 + ASSIGNMENT 1"
      title="向量空间、基变换、线性算子与特征值"
      subtitle="在机器人学中，矩阵用于描述坐标系变换与空间运动。本章按照「代数结构 → 基与维数 → 坐标与算子矩阵 → 特征值分析」的顺序展开，所有前置代数步骤全部写明，并完整求解 Assignment 1 的 Q1 与 Q4(1)。"
      roadmap={ROADMAP}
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
      <BlogSection
        id="ch2-space"
        num="01"
        title="域、向量空间与子空间判定"
        bridge="在讨论坐标系与矩阵之前，先从最底层明确：允许使用哪些标量做缩放（域），哪些对象可以参与线性运算（向量空间），以及如何快速判定子空间。"
      >
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 560 112" className="h-auto w-full" role="img" aria-label="本章代数概念递进关系链">
              <rect x="10" y="24" width="96" height="58" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="58" y="48" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">标量域 𝔽</text>
              <text x="58" y="66" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">ℝ, ℂ, ℚ</text>

              <line x1="106" y1="53" x2="124" y2="53" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="124" y="24" width="102" height="58" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="175" y="48" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">向量空间 𝒳</text>
              <text x="175" y="66" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">加法与数乘封闭</text>

              <line x1="226" y1="53" x2="244" y2="53" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="244" y="24" width="92" height="58" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="290" y="48" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">基 B 与维数 n</text>
              <text x="290" y="66" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">极简坐标系</text>

              <line x1="336" y1="53" x2="354" y2="53" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="354" y="24" width="94" height="58" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="401" y="48" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">换基矩阵 P</text>
              <text x="401" y="66" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">[x]_ū = P[x]_u</text>

              <line x1="448" y1="53" x2="466" y2="53" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="466" y="24" width="84" height="58" rx="10" fill="var(--qi-solid)" />
              <text x="508" y="48" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-solid-ink)">算子与特征值</text>
              <text x="508" y="66" textAnchor="middle" fontSize="9.5" fill="var(--qi-solid-ink)" fillOpacity="0.78">Av = λv</text>
            </svg>
          </div>
        </div>

        <ConceptCard
          term="定义 1：域（标量集合）"
          english="Field 𝔽"
          example={
            <>
              <strong>常见反例（常考判断）：</strong>
              <br />
              • <strong>整数集 <M>{String.raw`\mathbb{Z}`}</M> 不是域：</strong>整数 2 的乘法逆元（倒数）<M>{String.raw`\frac{1}{2}`}</M> 不在整数集内，不满足乘法逆元公理。
              <br />
              • <strong><M>{String.raw`2\times 2`}</M> 实矩阵集 <M>{String.raw`\mathbb{R}^{2\times 2}`}</M> 不是域：</strong>矩阵乘法一般不可交换（<M>{String.raw`AB \ne BA`}</M>），且奇异矩阵没有逆矩阵。
            </>
          }
        >
          <p>
            <strong>域 <M>{String.raw`\mathbb{F}`}</M></strong> 是一个可以进行加、减、乘、除（除 0 外）且运算结果始终留在集合内部、同时满足结合律、交换律与分配律的数字集合。
          </p>
          <p>
            本课程最常用的三个域是：<strong>实数域 <M>{String.raw`\mathbb{R}`}</M></strong>、<strong>复数域 <M>{String.raw`\mathbb{C}`}</M></strong> 与<strong>有理数域 <M>{String.raw`\mathbb{Q}`}</M></strong>。
          </p>
        </ConceptCard>

        <ConceptCard
          term="定义 2：向量空间与子空间"
          english="Vector Space (𝒳, 𝔽) & Subspace"
        >
          <p>
            给定标量域 <M>{String.raw`\mathbb{F}`}</M>，如果一个非空集合 <M>{String.raw`\mathcal{X}`}</M> 上定义了<strong>向量加法</strong>和<strong>标量数乘</strong>，且满足交换律、结合律、存在零向量 <M>{String.raw`\mathbf{0}`}</M>、存在负向量等 10 条公理，则称 <M>{String.raw`(\mathcal{X}, \mathbb{F})`}</M> 为向量空间。注意：向量不仅限于几何箭头，<strong>矩阵空间 <M>{String.raw`\mathbb{R}^{m\times n}`}</M>、多项式空间与连续函数空间</strong>都是向量空间。
          </p>
          <p>
            若 <M>{String.raw`\mathcal{Y} \subseteq \mathcal{X}`}</M> 本身也构成向量空间，则称 <M>{String.raw`\mathcal{Y}`}</M> 为 <M>{String.raw`\mathcal{X}`}</M> 的<strong>子空间（Subspace）</strong>。根据课件 <strong>Proposition 2.8</strong>，无需逐条验证 10 条公理，只需检查以下 <strong>3 个充要条件</strong>：
          </p>
          <ol className="flex flex-col gap-1.5 pl-5 list-decimal">
            <li>
              <strong>包含零向量：</strong><M>{String.raw`\mathbf{0} \in \mathcal{Y}`}</M>（若不含零向量，可直接否定）。
            </li>
            <li>
              <strong>加法封闭：</strong>对任意 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2 \in \mathcal{Y}`}</M>，有 <M>{String.raw`\mathbf{v}_1 + \mathbf{v}_2 \in \mathcal{Y}`}</M>。
            </li>
            <li>
              <strong>数乘封闭：</strong>对任意 <M>{String.raw`\alpha \in \mathbb{F}`}</M> 与 <M>{String.raw`\mathbf{v} \in \mathcal{Y}`}</M>，有 <M>{String.raw`\alpha\mathbf{v} \in \mathcal{Y}`}</M>（第 2、3 条也可合并验证 <M>{String.raw`\alpha_1\mathbf{v}_1 + \alpha_2\mathbf{v}_2 \in \mathcal{Y}`}</M>）。
            </li>
          </ol>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 2 Part 1 · P18 Example 2.9"
          title="子空间判定：证明过原点的直线 Y = {[β, 2β]ᵀ} 是 ℝ² 的子空间"
          prompt={
            <div>
              Let <M>{String.raw`(\mathcal{X}, \mathbb{F}) = (\mathbb{R}^2, \mathbb{R})`}</M> and{' '}
              <M>{String.raw`\mathcal{Y} = \left\{ \begin{bmatrix}\beta \\ 2\beta\end{bmatrix} \;\middle|\; \beta \in \mathbb{R} \right\}`}</M>. Show that <M>{String.raw`\mathcal{Y}`}</M> is a subspace of <M>{String.raw`\mathbb{R}^2`}</M>.
            </div>
          }
          thinking={
            <p>
              集合 <M>{String.raw`\mathcal{Y}`}</M> 中向量的结构特征是「第 2 个分量恒为第 1 个分量的 2 倍」。逐一检验 Proposition 2.8 的三个条件即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '验证包含零向量',
                  body: (
                    <p>
                      取 <M>{String.raw`\beta = 0 \in \mathbb{R}`}</M>，得 <M>{String.raw`\begin{bmatrix}0\\ 0\end{bmatrix} \in \mathcal{Y}`}</M>，因此 <M>{String.raw`\mathcal{Y}`}</M> 非空且含零向量。
                    </p>
                  ),
                },
                {
                  title: '验证加法封闭',
                  body: (
                    <>
                      <p>任取 <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}\beta_1\\ 2\beta_1\end{bmatrix}, \mathbf{v}_2 = \begin{bmatrix}\beta_2\\ 2\beta_2\end{bmatrix} \in \mathcal{Y}`}</M>：</p>
                      <MathBlock>{String.raw`\mathbf{v}_1 + \mathbf{v}_2 = \begin{bmatrix}\beta_1 + \beta_2 \\ 2\beta_1 + 2\beta_2\end{bmatrix} = \begin{bmatrix}\beta_1 + \beta_2 \\ 2(\beta_1 + \beta_2)\end{bmatrix} \in \mathcal{Y}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '验证数乘封闭',
                  body: (
                    <>
                      <p>任取标量 <M>{String.raw`\alpha \in \mathbb{R}`}</M> 与 <M>{String.raw`\mathbf{v} = \begin{bmatrix}\beta\\ 2\beta\end{bmatrix} \in \mathcal{Y}`}</M>：</p>
                      <MathBlock>{String.raw`\alpha\mathbf{v} = \begin{bmatrix}\alpha\beta \\ 2(\alpha\beta)\end{bmatrix} \in \mathcal{Y}`}</MathBlock>
                      <p>综上，由 Proposition 2.8 可知 <M>{String.raw`\mathcal{Y}`}</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的子空间（<M>{String.raw`\square`}</M>）。</p>
                    </>
                  ),
                },
              ]}
            />
          }
        />

        <ConceptCheck
          question={
            <>
              根据子空间的三条判别条件，下列集合中<strong>不是</strong> <M>{String.raw`\mathbb{R}^2`}</M> 子空间的是哪一个？
            </>
          }
          options={[
            {
              id: 'shift',
              label: (
                <>
                  不过原点的直线 <M>{String.raw`\{(x, y)^T \mid y = x + 1\}`}</M>
                </>
              ),
              correct: true,
              feedback: '正确。将零向量 (0, 0) 代入得 0 ≠ 0 + 1，不满足第 1 条「含零向量」，直接排除。',
            },
            {
              id: 'zero',
              label: (
                <>
                  仅含原点的集合 <M>{String.raw`\{[0, 0]^T\}`}</M>
                </>
              ),
              feedback: '零集合满足含零向量、0 + 0 = 0 与 α·0 = 0，是合法的子空间（称为平凡子空间）。',
            },
            {
              id: 'x-axis',
              label: (
                <>
                  横轴 <M>{String.raw`\{[x, 0]^T \mid x \in \mathbb{R}\}`}</M>
                </>
              ),
              feedback: '横轴过原点，且任意两向量相加或数乘后第二个分量仍为 0，是合法子空间。',
            },
          ]}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch2-basis"
        num="02"
        title="线性组合、张成空间、线性无关与基"
        bridge="确定了向量空间后，下一个核心问题是：如何用尽量少的几根向量作为标尺，唯一且无冗余地表示空间里的每一个向量？这就引出基与维数。"
      >
        <ConceptCard
          term="四个紧密相连的核心定义"
          english="Linear Combination, Span, Linear Independence & Basis"
          example={
            <>
              <strong>二维平面 <M>{String.raw`\mathbb{R}^2`}</M> 的具体判别技巧：</strong>
              两根二维向量 <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}a\\ c\end{bmatrix}, \mathbf{v}_2 = \begin{bmatrix}b\\ d\end{bmatrix}`}</M> 线性无关，当且仅当它们拼成的 <M>2\times 2</M> 矩阵行列式非零：<M>{String.raw`\det\begin{bmatrix}a & b\\ c & d\end{bmatrix} = ad - bc \ne 0`}</M>（几何含义：两向量不共线）。
            </>
          }
        >
          <ol className="flex flex-col gap-2.5 pl-5 list-decimal">
            <li>
              <strong>线性组合（Linear Combination）：</strong>由集合中<strong>有限个</strong>向量经数乘与加法得到的表达式 <M>{String.raw`\alpha_1\mathbf{v}_1 + \alpha_2\mathbf{v}_2 + \cdots + \alpha_k\mathbf{v}_k`}</M>（<M>{String.raw`\alpha_i \in \mathbb{F}`}</M>）。注意定义严格要求「有限项」：因此虽然 <M>e^t</M> 有无穷级数展开，但课件 P26 强调 <M>{String.raw`e^t \notin \operatorname{span}\{1, t, t^2, \dots\}`}</M>。
            </li>
            <li>
              <strong>张成空间（Span）：</strong>集合 <M>B</M> 中所有可能线性组合构成的集合，记作 <M>{String.raw`\operatorname{span}\{B\}`}</M>。若 <M>{String.raw`\operatorname{span}\{B\} = \mathcal{X}`}</M>，则称 <M>B</M> 能够张成整个空间（即“够用”）。
            </li>
            <li>
              <strong>线性无关（Linear Independence）：</strong>向量组 <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_k\}`}</M> 线性无关，当且仅当齐次方程
              <div className="my-1.5 text-center">
                <M>{String.raw`\alpha_1\mathbf{v}_1 + \alpha_2\mathbf{v}_2 + \cdots + \alpha_k\mathbf{v}_k = \mathbf{0}`}</M>
              </div>
              <strong>仅有唯一零解</strong> <M>{String.raw`\alpha_1 = \alpha_2 = \cdots = \alpha_k = 0`}</M>（意味着没有任何向量是其余向量的线性组合，即“无冗余”）。反之，若存在不全为零的系数使其成立，则称该向量组<strong>线性相关（Linearly Dependent）</strong>。
            </li>
            <li>
              <strong>基（Basis）与维数（Dimension）：</strong>若向量集合 <M>B</M> 同时满足 ① <strong>线性无关</strong> 与 ② <strong>张成整个空间 <M>{String.raw`\mathcal{X}`}</M></strong>，则称 <M>B</M> 是 <M>{String.raw`\mathcal{X}`}</M> 的一组基。基中向量的个数恒定不变，称为空间的<strong>维数</strong> <M>{String.raw`\dim(\mathcal{X})`}</M>。
            </li>
          </ol>
        </ConceptCard>

        <BlogCallout kind="pitfall" title="三个常考细节与原课件笔误提醒">
          <ul className="qi-arrow-list">
            <li>
              <strong>维度上限规律（直通 Assignment 1 Q1）：</strong>在 <M>n</M> 维空间（例如 <M>{String.raw`\mathbb{R}^2`}</M>，<M>n=2</M>）中，最多只有 <M>n</M> 根线性无关向量。若题目给出 3 根二维向量，它们必然线性相关，不能全部作为基，必须筛选出其中 2 根线性无关向量。
            </li>
            <li>
              <strong>域依赖性（Remark 2.19）：</strong>判断线性无关必须指明标量域 <M>{String.raw`\mathbb{F}`}</M>。例如集合 <M>{String.raw`\{1, j\}`}</M> 在实数域 <M>{String.raw`\mathbb{R}`}</M> 上线性无关，但在复数域 <M>{String.raw`\mathbb{C}`}</M> 上因为存在非零复系数满足 <M>{String.raw`j\cdot 1 + (-1)\cdot j = 0`}</M>，而是<strong>线性相关</strong>的。
            </li>
            <li>
              <strong>课件笔误校对：</strong>Lecture 2 Part 1 P20 原稿在阐述存在非零系数使线性组合为零时误印成了 linearly <em>independent</em>，正确定义应为 linearly <strong>dependent</strong>（线性相关）。
            </li>
          </ul>
        </BlogCallout>
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch2-cob"
        num="03"
        title="坐标表示与基变换矩阵 P"
        bridge="一旦选定一组基，空间中的每个向量都唯一对应一组坐标数字；当机器人坐标系与世界坐标系存在旋转时，如何换算同一物理点在两套基下的坐标？"
      >
        <Prose>
          <p>
            设 <M>{String.raw`u = (\mathbf{u}_1, \dots, \mathbf{u}_n)`}</M> 是空间的一组有序基。由于基既能张成全空间又线性无关，任意向量 <M>{String.raw`\mathbf{x}`}</M> 都可以<strong>唯一地</strong>表示为 <M>{String.raw`\mathbf{x} = c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n`}</M>。我们将这组唯一系数排成列向量，称为 <M>{String.raw`\mathbf{x}`}</M> 在基 <M>u</M> 下的<strong>坐标表示</strong>，记为 <M>{String.raw`[\mathbf{x}]_u = [c_1, \dots, c_n]^T`}</M>。
          </p>
          <p>
            现在假设存在另一组基 <M>{String.raw`\bar{u} = (\bar{\mathbf{u}}_1, \dots, \bar{\mathbf{u}}_n)`}</M>。对等式 <M>{String.raw`\mathbf{x} = c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n`}</M> 两边同时取在基 <M>{String.raw`\bar{u}`}</M> 下的坐标，利用坐标映射的线性性：
          </p>
          <MathBlock>{String.raw`[\mathbf{x}]_{\bar{u}} = c_1[\mathbf{u}_1]_{\bar{u}} + c_2[\mathbf{u}_2]_{\bar{u}} + \cdots + c_n[\mathbf{u}_n]_{\bar{u}} = \Big[\,[\mathbf{u}_1]_{\bar{u}} \;\Big|\; \cdots \;\Big|\; [\mathbf{u}_n]_{\bar{u}}\,\Big]\begin{bmatrix}c_1\\ \vdots\\ c_n\end{bmatrix} = \mathbf{P}\,[\mathbf{x}]_u`}</MathBlock>
        </Prose>

        <TheoremCard
          title="换基矩阵列规则（Change of Basis Column Rule）"
          formula={String.raw`[\mathbf{x}]_{\bar{u}} = \mathbf{P}\,[\mathbf{x}]_u, \qquad \mathbf{P} = \Big[\; [\mathbf{u}_1]_{\bar{u}} \;\Big|\; [\mathbf{u}_2]_{\bar{u}} \;\Big|\; \cdots \;\Big|\; [\mathbf{u}_n]_{\bar{u}} \;\Big]`}
          parts={[
            {
              token: <M>{String.raw`[\mathbf{x}]_{\bar{u}}`}</M>,
              meaning: <>等式左边：目标基 <M>{String.raw`\bar{u}`}</M>（如世界坐标系 <M>W</M>）下的坐标。</>,
            },
            {
              token: <M>{String.raw`\mathbf{P}`}</M>,
              meaning: <>第 <M>i</M> 列是<strong>右边基的第 <M>i</M> 根基向量</strong>在<strong>左边基</strong>下的坐标列向量。</>,
            },
            {
              token: <M>{String.raw`[\mathbf{x}]_u`}</M>,
              meaning: <>等式右边：原始基 <M>u</M>（如机器人局部坐标系 <M>R</M>）下的坐标。</>,
            },
          ]}
          note={
            <>
              记忆口诀：<strong>“把右边的基用左边的基表示，竖着排成矩阵 P 的各列”</strong>。通过这条推导规则，不会混淆矩阵方向或转置。
            </>
          }
        />

        <RobotBasisDemo />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch2-op"
        num="04"
        title="线性算子与矩阵表示"
        bridge="换基矩阵保持向量本身不变，仅更换观察坐标系；若我们对向量施加真正的空间变换（如旋转、缩放、投影、求导），则推广为一般线性算子。"
      >
        <ConceptCard
          term="线性算子与矩阵表示定理"
          english="Linear Operator & Matrix Representation (L2P2 P12–13)"
        >
          <p>
            映射 <M>{String.raw`L: \mathcal{X} \to \mathcal{Y}`}</M> 称为<strong>线性算子</strong>，当且仅当对任意 <M>{String.raw`\mathbf{x}, \mathbf{z} \in \mathcal{X}`}</M> 与标量 <M>{String.raw`\alpha, \beta \in \mathbb{F}`}</M>，满足叠加性：
          </p>
          <MathBlock>{String.raw`L(\alpha\mathbf{x} + \beta\mathbf{z}) = \alpha L(\mathbf{x}) + \beta L(\mathbf{z})`}</MathBlock>
          <p>
            一旦为输入空间选定基 <M>{String.raw`u = (\mathbf{u}_1, \dots, \mathbf{u}_m)`}</M>、为输出空间选定基 <M>{String.raw`v = (\mathbf{v}_1, \dots, \mathbf{v}_n)`}</M>，线性算子 <M>L</M> 就唯一对应一张 <M>{String.raw`n \times m`}</M> 矩阵 <M>{String.raw`\mathbf{A}`}</M>，满足：
          </p>
          <MathBlock emphasis>{String.raw`[L(\mathbf{x})]_v = \mathbf{A}\,[\mathbf{x}]_u, \qquad \text{其中第 } i \text{ 列 } \mathbf{A}_i = [L(\mathbf{u}_i)]_v \;\;(1 \le i \le m)`}</MathBlock>
        </ConceptCard>

        <CompareDuo
          leftLabel="2×2 矩阵求逆必备公式"
          rightLabel="同一算子在不同基下的相似关系"
          left={
            <>
              <p>
                若 <M>{String.raw`\mathbf{M} = \begin{bmatrix}a & b\\ c & d\end{bmatrix}`}</M> 且 <M>{String.raw`\det(\mathbf{M}) = ad - bc \ne 0`}</M>，则其逆矩阵为：
              </p>
              <MathBlock className="my-1">{String.raw`\mathbf{M}^{-1} = \frac{1}{ad - bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix}`}</MathBlock>
              <p className="text-small text-muted-foreground">口诀：主对角线互换，副对角线变号，再除以行列式。</p>
            </>
          }
          right={
            <>
              <p>
                当输入基与输出基相同，由标准基换为新基 <M>{String.raw`\mathbf{V} = [\mathbf{v}_1\;\cdots\;\mathbf{v}_n]`}</M> 时，算子矩阵满足<strong>相似变换</strong>：
              </p>
              <MathBlock className="my-1">{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\mathbf{A}\mathbf{V}`}</MathBlock>
              <p className="text-small text-muted-foreground">相似矩阵具有完全相同的迹（主对角线之和）、行列式与特征值，可用于快速验算。</p>
            </>
          }
        />

        <ExerciseBox
          source="Lecture 2 Part 2 · P15–17 核心例题"
          title="在不同基下求线性算子 L 的矩阵表示 A 与 Ā"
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
            <p>
              按矩阵表示定理的列规则执行：第 (a) 问直接将 <M>{String.raw`L(\mathbf{e}_1), L(\mathbf{e}_2)`}</M> 按列排布；第 (b) 问先用线性性算出 <M>{String.raw`L(\mathbf{v}_1), L(\mathbf{v}_2)`}</M>，再左乘 <M>{String.raw`\mathbf{V}^{-1}`}</M> 将它们转化为新基 <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2\}`}</M> 下的坐标。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '求标准基下的矩阵 A',
                  body: (
                    <MathBlock>{String.raw`\mathbf{A} = \Big[\,[L(\mathbf{e}_1)]_e \;\Big|\; [L(\mathbf{e}_2)]_e\,\Big] = \begin{bmatrix} 3 & -1 \\ 4 & 6 \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '利用线性性计算 L(v₁) 与 L(v₂)',
                  body: (
                    <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{v}_1) &= L(\mathbf{e}_1 + \mathbf{e}_2) = L(\mathbf{e}_1) + L(\mathbf{e}_2) = \begin{bmatrix}3\\4\end{bmatrix} + \begin{bmatrix}-1\\6\end{bmatrix} = \begin{bmatrix}2\\10\end{bmatrix} \\
L(\mathbf{v}_2) &= L(3\mathbf{e}_1 - 4\mathbf{e}_2) = 3L(\mathbf{e}_1) - 4L(\mathbf{e}_2) = 3\begin{bmatrix}3\\4\end{bmatrix} - 4\begin{bmatrix}-1\\6\end{bmatrix} = \begin{bmatrix}13\\-12\end{bmatrix}
\end{aligned}`}</MathBlock>
                  ),
                },
                {
                  title: '求新基矩阵 V 的逆矩阵',
                  body: (
                    <>
                      <p>
                        记 <M>{String.raw`\mathbf{V} = [\mathbf{v}_1\;\mathbf{v}_2] = \begin{bmatrix}1 & 3\\ 1 & -4\end{bmatrix}`}</M>，其行列式 <M>{String.raw`\det(\mathbf{V}) = (1)(-4) - (3)(1) = -7`}</M>，由 <M>2\times 2</M> 求逆公式：
                      </p>
                      <MathBlock>{String.raw`\mathbf{V}^{-1} = \frac{1}{-7}\begin{bmatrix}-4 & -3\\ -1 & 1\end{bmatrix} = \frac{1}{7}\begin{bmatrix}4 & 3\\ 1 & -1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '将 L(v₁), L(v₂) 转换为新基坐标，得到 Ā',
                  body: (
                    <MathBlock>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\begin{bmatrix}2 & 13\\ 10 & -12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}4 & 3\\ 1 & -1\end{bmatrix}\begin{bmatrix}2 & 13\\ 10 & -12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}8+30 & 52-36\\ 2-10 & 13+12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}38 & 16\\ -8 & 25\end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>相似不变量验算：</strong><M>{String.raw`\operatorname{tr}(\mathbf{A}) = 3 + 6 = 9`}</M>，而 <M>{String.raw`\operatorname{tr}(\bar{\mathbf{A}}) = \frac{38 + 25}{7} = \frac{63}{7} = 9`}</M>，迹严格相等，计算无误。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch2-eigen"
        num="05"
        title="特征值、特征向量与对角化"
        bridge="上一节表明，更换基可以把算子矩阵变为 V⁻¹AV。自然的问题是：是否存在一组最理想的基，使得矩阵在这组基下退化为最简洁的对角矩阵？答案就是特征向量。"
      >
        <ConceptCard
          term="特征值、特征向量与对角化条件"
          english="Eigenvalues, Eigenvectors & Diagonalization"
        >
          <p>
            对于 <M>{String.raw`n \times n`}</M> 方阵 <M>{String.raw`\mathbf{A}`}</M>，如果存在标量 <M>{String.raw`\lambda`}</M> 和<strong>非零向量</strong> <M>{String.raw`\mathbf{v} \ne \mathbf{0}`}</M>，使得矩阵作用在 <M>{String.raw`\mathbf{v}`}</M> 上仅产生比例缩放而不改变方向，即 <M>{String.raw`\mathbf{A}\mathbf{v} = \lambda\mathbf{v}`}</M>，则称 <M>{String.raw`\lambda`}</M> 为<strong>特征值</strong>，<M>{String.raw`\mathbf{v}`}</M> 为对应的<strong>特征向量</strong>。
          </p>
          <p>
            <strong>对角化定理（L2P2 P31–34）：</strong>方阵 <M>{String.raw`\mathbf{A}`}</M> 可对角化（即存在可逆矩阵 <M>{String.raw`\mathbf{P}`}</M> 使得 <M>{String.raw`\mathbf{P}^{-1}\mathbf{A}\mathbf{P} = \boldsymbol{\Lambda} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`}</M>）的充要条件是：<M>{String.raw`\mathbf{A}`}</M> 拥有 <strong><M>n</M> 个线性无关的特征向量</strong>（等价于每个特征值的几何重数 <M>{String.raw`\eta_i = \dim\operatorname{null}(\mathbf{A} - \lambda_i\mathbf{I})`}</M> 等于其代数重数 <M>m_i</M>；若 <M>n</M> 个特征值互不相同则必可对角化）。
          </p>
        </ConceptCard>

        <TheoremCard
          title="特征值与特征向量的标准求解步骤"
          formula={String.raw`\mathbf{A}\mathbf{v} = \lambda \mathbf{v} \;\;(\mathbf{v} \ne \mathbf{0}) \iff (\lambda \mathbf{I} - \mathbf{A})\mathbf{v} = \mathbf{0} \iff \det(\lambda \mathbf{I} - \mathbf{A}) = 0`}
          parts={[
            {
              token: <M>{String.raw`\det(\lambda\mathbf{I}-\mathbf{A})=0`}</M>,
              meaning: <>列出特征多项式方程，解出全部特征值 <M>{String.raw`\lambda_1, \dots, \lambda_n`}</M>。</>,
            },
            {
              token: <M>{String.raw`(\mathbf{A}-\lambda_i\mathbf{I})\mathbf{v}=\mathbf{0}`}</M>,
              meaning: <>逐个代入 <M>{String.raw`\lambda_i`}</M>，解齐次线性方程组得到非零特征向量 <M>{String.raw`\mathbf{v}_i`}</M>。</>,
            },
            {
              token: <M>{String.raw`\mathbf{P} = [\mathbf{v}_1 \cdots \mathbf{v}_n]`}</M>,
              meaning: <>若特征向量线性无关，按列拼成 <M>{String.raw`\mathbf{P}`}</M>，即可实现 <M>{String.raw`\mathbf{P}^{-1}\mathbf{A}\mathbf{P} = \boldsymbol{\Lambda}`}</M>。</>,
            },
          ]}
        />

        <EigenExplorerDemo />

        <ExerciseBox
          source="Lecture 2 Part 2 · P23–24 例题"
          title="复特征值计算：求 90° 旋转矩阵的特征值与特征向量"
          prompt={
            <div>
              Find the eigenvalues and eigenvectors of <M>{String.raw`\mathbf{A} = \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}`}</M>.
            </div>
          }
          thinking={
            <p>
              该矩阵对应平面顺时针旋转 <M>{String.raw`90^\circ`}</M>，实平面上不存在保持方向不变的向量，因此特征方程必然在复数域 <M>{String.raw`\mathbb{C}`}</M> 内给出共轭复根 <M>{String.raw`\pm j`}</M>（工程课中以 <M>j</M> 表示虚数单位，<M>{String.raw`j^2 = -1`}</M>）。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '列出特征方程求解 λ',
                  body: (
                    <MathBlock>{String.raw`\det(\lambda\mathbf{I} - \mathbf{A}) = \det\begin{bmatrix}\lambda & -1\\ 1 & \lambda\end{bmatrix} = \lambda^2 - (-1)(1) = \lambda^2 + 1 = 0 \implies \lambda_1 = j,\quad \lambda_2 = -j`}</MathBlock>
                  ),
                },
                {
                  title: '代入 λ₁ = j 求对应特征向量 v₁',
                  body: (
                    <>
                      <MathBlock>{String.raw`(\mathbf{A} - j\mathbf{I})\mathbf{v}_1 = \begin{bmatrix}-j & 1\\ -1 & -j\end{bmatrix}\begin{bmatrix}x\\ y\end{bmatrix} = \begin{bmatrix}0\\ 0\end{bmatrix}`}</MathBlock>
                      <p>
                        第一行给出 <M>-jx + y = 0 \implies y = jx</M>（第二行 <M>-x - jy = -x - j(jx) = -x + x = 0</M> 自动满足）。取自由变量 <M>x = 1</M>，得 <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}1\\ j\end{bmatrix}`}</M>。
                      </p>
                    </>
                  ),
                },
                {
                  title: '由复共轭性质得 λ₂ = −j 的特征向量 v₂',
                  body: (
                    <p>
                      实矩阵的共轭特征值对应共轭特征向量，直接得 <M>{String.raw`\mathbf{v}_2 = \begin{bmatrix}1\\ -j\end{bmatrix}`}</M>。验算：<M>{String.raw`\mathbf{A}\mathbf{v}_2 = \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}\begin{bmatrix}1\\ -j\end{bmatrix} = \begin{bmatrix}-j\\ -1\end{bmatrix} = -j\begin{bmatrix}1\\ -j\end{bmatrix}`}</M>，完全吻合。
                    </p>
                  ),
                },
              ]}
            />
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch2-a1"
        num="06"
        title="作业精解：Assignment 1 Q1 & Q4(1)"
        bridge="将本章建立的基判别法则与换基矩阵列规则直接应用于 Assignment 1 的前两道大题（共 20 分）。"
      >
        {/* Geometric diagram explaining A1 Q1 R^3 -> R^2 dimension collapse */}
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <div className="mb-3 text-xs font-semibold text-muted-foreground">
              A1 Q1 几何示意：3 个像向量落入 ℝ² 平面必然线性相关
            </div>
            <svg viewBox="0 0 540 168" className="h-auto w-full" role="img" aria-label="A1 Q1 三个输出向量的共面线性相关示意图">
              {/* Left domain label */}
              <rect x="14" y="34" width="118" height="96" rx="12" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="73" y="58" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">输入基 E ⊂ ℝ³</text>
              <text x="73" y="79" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">u₁ = [-2, 0, 1]ᵀ</text>
              <text x="73" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">u₂ = [ 1, 1, 2]ᵀ</text>
              <text x="73" y="113" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">u₃ = [ 1,-1, 1]ᵀ</text>

              {/* Mapping arrow */}
              <line x1="138" y1="82" x2="212" y2="82" stroke="var(--qi-k-chat)" strokeWidth="1.6" />
              <text x="175" y="72" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-k-chat)">L(x) = Bx</text>
              <text x="175" y="98" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">ℝ³ → ℝ² 降维</text>

              {/* Right R^2 plane */}
              <rect x="220" y="12" width="306" height="144" rx="12" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <line x1="250" y1="42" x2="496" y2="42" stroke="var(--qi-line-strong)" strokeWidth="1" />
              <line x1="373" y1="22" x2="373" y2="146" stroke="var(--qi-line-strong)" strokeWidth="1" />
              {/* Parallelogram */}
              <polygon
                points="373,42 293,82 373,122 453,82"
                fill="var(--qi-k-chat)"
                fillOpacity="0.08"
                stroke="var(--qi-k-chat)"
                strokeOpacity="0.4"
                strokeDasharray="4 3"
              />
              {/* L(u1) = (-2,-1) -> (-80, +40) */}
              <line x1="373" y1="42" x2="293" y2="82" stroke="var(--qi-k-chat)" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="293" cy="82" r="4" fill="var(--qi-k-chat)" />
              <text x="235" y="96" fontSize="10" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-k-chat)">L(u₁)=[-2,-1]ᵀ</text>

              {/* L(u2) = (2,-1) -> (+80, +40) */}
              <line x1="373" y1="42" x2="453" y2="82" stroke="var(--qi-success)" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="453" cy="82" r="4" fill="var(--qi-success)" />
              <text x="424" y="98" fontSize="10" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-success)">L(u₂)=[2,-1]ᵀ</text>

              {/* L(u3) = (0,-2) -> (0, +80) */}
              <line x1="373" y1="42" x2="373" y2="122" stroke="var(--qi-k-tools)" strokeWidth="2.4" strokeDasharray="4 3" strokeLinecap="round" />
              <circle cx="373" cy="122" r="4" fill="var(--qi-k-tools)" />
              <text x="373" y="141" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-k-tools)">L(u₃) = L(u₁) + L(u₂) = [0,-2]ᵀ（冗余）</text>
            </svg>
          </div>
        </div>

        <ExerciseBox
          source="Assignment 1 · Q1"
          points="10 pts"
          title="Linear maps and change of basis"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                Let <M>{String.raw`E = (\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3)`}</M> in <M>{String.raw`\mathbb{R}^3`}</M> and <M>{String.raw`F = (\mathbf{v}_1, \mathbf{v}_2)`}</M> in <M>{String.raw`\mathbb{R}^2`}</M>, where:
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
                <strong>Part (1)：</strong>像空间是 <M>{String.raw`\mathbb{R}^2`}</M>（维数为 2），因此新基 <M>G</M> 只能包含 2 根线性无关的像向量。先算出全部 3 个像向量，指出它们的线性相关关系，再选出 2 根并用 <M>{String.raw`\det \ne 0`}</M> 证明线性无关。
              </p>
              <p>
                <strong>Part (2)：</strong>求基 <M>G</M> 相对于基 <M>F</M> 的矩阵表示，即按第 03 节的换基列规则将 <M>G</M> 的每一列写成 <M>F</M> 的线性组合，矩阵形式为 <M>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G}`}</M>。
              </p>
            </>
          }
          solution={
            <StepList
              steps={[
                {
                  title: 'Part (1)：计算三个像向量并筛选出合法基 G',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{u}_1) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}-2\\0\\1\end{bmatrix} = \begin{bmatrix}-2 + 0 + 0\\ 0 + 0 - 1\end{bmatrix} = \begin{bmatrix}-2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_2) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\1\\2\end{bmatrix} = \begin{bmatrix}1 + 1 + 0\\ 0 + 1 - 2\end{bmatrix} = \begin{bmatrix}2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_3) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\-1\\1\end{bmatrix} = \begin{bmatrix}1 - 1 + 0\\ 0 - 1 - 1\end{bmatrix} = \begin{bmatrix}0\\-2\end{bmatrix}
\end{aligned}`}</MathBlock>
                      <p>
                        因为 <M>{String.raw`L(\mathbf{u}_1) + L(\mathbf{u}_2) = L(\mathbf{u}_3)`}</M>，三者线性相关，不能共同构成 <M>{String.raw`\mathbb{R}^2`}</M> 的基。选取前两根组成有序集合 <M>{String.raw`G = (\mathbf{g}_1, \mathbf{g}_2) = \left(\begin{bmatrix}-2\\-1\end{bmatrix}, \begin{bmatrix}2\\-1\end{bmatrix}\right)`}</M>，验证线性无关：
                      </p>
                      <MathBlock>{String.raw`\det\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = (-2)(-1) - (2)(-1) = 2 + 2 = 4 \ne 0`}</MathBlock>
                      <p>
                        两向量线性无关且个数等于 <M>{String.raw`\dim(\mathbb{R}^2) = 2`}</M>，因此 <M>G</M> 构成 <M>{String.raw`\mathbb{R}^2`}</M> 的一组新基。（注：另选任意两根如 <M>{String.raw`(L(\mathbf{u}_1), L(\mathbf{u}_3))`}</M> 同样正确，只需写明行列式非零即可。）
                      </p>
                    </>
                  ),
                },
                {
                  title: 'Part (2)：求基矩阵 F 的逆矩阵',
                  body: (
                    <>
                      <p>
                        将 <M>F</M> 写成矩阵 <M>{String.raw`\mathbf{F} = [\mathbf{v}_1\;\mathbf{v}_2] = \begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</M>，算得 <M>{String.raw`\det(\mathbf{F}) = (1)(-1) - (2)(1) = -3`}</M>：
                      </p>
                      <MathBlock>{String.raw`\mathbf{F}^{-1} = -\frac{1}{3}\begin{bmatrix}-1 & -2\\ -1 & 1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '计算 [G]_F = F⁻¹G',
                  body: (
                    <MathBlock>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}-2-2 & 2-2\\ -2+1 & 2+1\end{bmatrix} = \begin{bmatrix}-\frac{4}{3} & 0 \\[4pt] -\frac{1}{3} & 1\end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>乘回验算：</strong>
              第 1 列 <M>{String.raw`-\frac{4}{3}\mathbf{v}_1 - \frac{1}{3}\mathbf{v}_2 = -\frac{4}{3}\begin{bmatrix}1\\1\end{bmatrix} - \frac{1}{3}\begin{bmatrix}2\\-1\end{bmatrix} = \begin{bmatrix}-2\\-1\end{bmatrix} = \mathbf{g}_1`}</M>；
              第 2 列 <M>{String.raw`0\cdot\mathbf{v}_1 + 1\cdot\mathbf{v}_2 = \begin{bmatrix}2\\-1\end{bmatrix} = \mathbf{g}_2`}</M>，两列完全吻合。
            </p>
          }
        />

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
              直接套用第 03 节的换基列规则：要把右边坐标系 <M>R</M> 的读数转换为左边坐标系 <M>W</M> 的读数，矩阵 <M>{String.raw`\mathbf{P}`}</M> 的两列就是机器人两根单位坐标轴 <M>{String.raw`\hat{\mathbf{x}}_R, \hat{\mathbf{y}}_R`}</M> 在世界坐标系下的分量。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '写出机器人坐标轴在世界坐标系下的单位向量',
                  body: (
                    <ul className="qi-arrow-list">
                      <li>
                        <M>{String.raw`\hat{\mathbf{x}}_R`}</M> 相对 <M>X_W</M> 逆时针旋转角度 <M>{String.raw`\theta`}</M>，其世界坐标为 <M>{String.raw`[\hat{\mathbf{x}}_R]_W = \begin{bmatrix}\cos\theta\\ \sin\theta\end{bmatrix}`}</M>。
                      </li>
                      <li>
                        <M>{String.raw`\hat{\mathbf{y}}_R`}</M> 相对 <M>X_W</M> 逆时针旋转角度 <M>{String.raw`\theta + 90^\circ`}</M>，由三角恒等式 <M>{String.raw`\cos(\theta + 90^\circ) = -\sin\theta,\; \sin(\theta + 90^\circ) = \cos\theta`}</M>，得 <M>{String.raw`[\hat{\mathbf{y}}_R]_W = \begin{bmatrix}-\sin\theta\\ \cos\theta\end{bmatrix}`}</M>。
                      </li>
                    </ul>
                  ),
                },
                {
                  title: '按列拼成换基矩阵 P',
                  body: (
                    <>
                      <p>对任意向量 <M>{String.raw`\mathbf{x} = x_R\hat{\mathbf{x}}_R + y_R\hat{\mathbf{y}}_R`}</M> 取世界坐标：</p>
                      <MathBlock>{String.raw`[\mathbf{x}]_W = x_R[\hat{\mathbf{x}}_R]_W + y_R[\hat{\mathbf{y}}_R]_W = \underbrace{\begin{bmatrix}\cos\theta & -\sin\theta \\[4pt] \sin\theta & \cos\theta\end{bmatrix}}_{\mathbf{P}}\begin{bmatrix}x_R\\ y_R\end{bmatrix} = \mathbf{P}\,[\mathbf{x}]_R`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>特值检验：</strong>令 <M>{String.raw`\theta = 90^\circ`}</M>（车头朝向 <M>Y_W</M> 正方向）。车正前方点 <M>{String.raw`[\mathbf{x}]_R = [1, 0]^T`}</M> 代入得 <M>{String.raw`\begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix} = \begin{bmatrix}0\\1\end{bmatrix}`}</M>，与几何直觉一致。若需反求 <M>{String.raw`[\mathbf{x}]_R`}</M>，因旋转矩阵正交，直接取转置 <M>{String.raw`\mathbf{P}^{-1} = \mathbf{P}^T`}</M> 即可。
            </p>
          }
        />

        <CompareDuo
          leftLabel="下一章衔接"
          rightLabel="第 3 章核心目标"
          left={
            <p>
              Q4(1) 假设旋转角 <M>{String.raw`\theta`}</M> 精确已知；但在真实机器人传感中，角度往往存在测量噪声，只能得到若干组带噪配对观测点。
            </p>
          }
          right={
            <p>
              引入范数、内积、正交投影与最小二乘法，从带噪超定方程中求解最优变换矩阵，完成 <strong>Assignment 1 的 Q2、Q3 与 Q4(2)</strong>（共 40 分）。
            </p>
          }
        />

        <ReferenceVideos codes={['D1_06', 'D1_07', 'D1_09', 'D1_10', 'D1_11', 'D1_15', 'L2']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
