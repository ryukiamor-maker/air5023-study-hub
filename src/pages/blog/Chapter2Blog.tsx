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
  TheoremCard,
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import { EigenExplorerDemo, RobotBasisDemo } from '@/src/components/demos/Chapter2Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch2-prereq', num: '01', title: '零基础前置补课', role: '矩阵与行列式' },
  { id: 'ch2-space', num: '02–03', title: '向量空间、无关与基', role: '核心概念' },
  { id: 'ch2-cob', num: '04–05', title: '换基矩阵与线性算子', role: '坐标与映射' },
  { id: 'ch2-eigen', num: '06–07', title: '特征值与 A1 实战', role: '完整解题' },
];

const TOC: TocHeading[] = [
  { id: 'ch2-prereq', num: '01', title: '零基础前置补课：向量、矩阵乘法、行列式与逆矩阵' },
  { id: 'ch2-space', num: '02', title: '域、向量空间与子空间判定' },
  { id: 'ch2-basis', num: '03', title: '线性组合、张成空间、线性无关与基' },
  { id: 'ch2-cob', num: '04', title: '坐标表示与基变换矩阵 P' },
  { id: 'ch2-op', num: '05', title: '线性算子与矩阵表示' },
  { id: 'ch2-eigen', num: '06', title: '特征值、特征向量与对角化' },
  { id: 'ch2-a1', num: '07', title: '作业精解：Assignment 1 Q1 & Q4(1)' },
];

export function Chapter2Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 02 · LECTURE 2 + ASSIGNMENT 1"
      title="向量空间、基变换、线性算子与特征值"
      subtitle="零基础完全自洽版：在讲抽象定义之前，第 01 节先用图示和具体数字把「向量运算、矩阵乘法、行列式面积、逆矩阵」全部补齐；随后层层递进到基变换、线性算子与特征值，手把手解完 Assignment 1 的 Q1 与 Q4(1)。"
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
      {/* 01: Dedicated Zero-Foundation Prerequisites */}
      <BlogSection
        id="ch2-prereq"
        num="01"
        title="零基础前置补课：向量、矩阵乘法、行列式与逆矩阵"
        bridge="如果以前没学过线性代数，直接看「域、线性无关、det ≠ 0、F⁻¹G」一定会一头雾水。先把这 4 个基础工具彻底看懂，后面整章都会顺理成章。"
      >
        <PrereqBox title="前置 1：什么是向量？向量加法与数乘怎么算？">
          <p>
            <strong>向量（Vector）</strong>可以同时从两种角度理解：在算术上，它就是一竖排有序数字，例如 <M>{String.raw`\mathbf{a} = \begin{bmatrix}1\\ 3\end{bmatrix}`}</M>（右上角写 <M>T</M> 表示把横排转成竖排，如 <M>[1, 3]^T</M>）；在几何上，它是从原点 <M>(0, 0)</M> 指向坐标 <M>(1, 3)</M> 的箭头。
          </p>
          <p>
            <strong>向量加法</strong> = 对应位置相加，几何上是把两根箭头拼成平行四边形的对角线；<strong>数乘（缩放）</strong> = 每个数字同乘一个常数：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix}1\\ 3\end{bmatrix} + \begin{bmatrix}2\\ 1\end{bmatrix} = \begin{bmatrix}1+2\\ 3+1\end{bmatrix} = \begin{bmatrix}3\\ 4\end{bmatrix}, \qquad 2\begin{bmatrix}1\\ 3\end{bmatrix} = \begin{bmatrix}2\\ 6\end{bmatrix}`}</MathBlock>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch2_vec_add.png"
          alt="向量加法的平行四边形法则示意图"
          title="图 2-1 · 向量加法的几何含义：平行四边形法则"
          maxWidth={270}
          caption={
            <>
              先沿蓝色向量 <M>{String.raw`\mathbf{a}`}</M> 走、再沿红色向量 <M>{String.raw`\mathbf{b}`}</M> 走，与先走 <M>{String.raw`\mathbf{b}`}</M> 再走 <M>{String.raw`\mathbf{a}`}</M> 到达同一个终点，合向量就是紫色对角线 <M>{String.raw`\mathbf{a}+\mathbf{b}`}</M>（图源：Wikimedia Commons, Public Domain）。
            </>
          }
        />

        <PrereqBox title="前置 2：矩阵是什么？矩阵乘法到底怎么算？">
          <p>
            <strong>矩阵（Matrix）</strong>就是一张由行和列组成的数字表。有 <M>m</M> 行、<M>n</M> 列的矩阵叫做 <M>{String.raw`m \times n`}</M> 矩阵（永远先说行、再说列）。
          </p>
          <p>
            <strong>矩阵乘法规则（行 × 列，对应相乘再相加）：</strong>
            要计算 <M>{String.raw`\mathbf{A}\mathbf{B}`}</M>，必须满足「左边 <M>{String.raw`\mathbf{A}`}</M> 的列数 = 右边 <M>{String.raw`\mathbf{B}`}</M> 的行数」。结果矩阵第 <M>i</M> 行、第 <M>j</M> 列的那一个数，就等于<strong>「<M>{String.raw`\mathbf{A}`}</M> 的第 <M>i</M> 行」与「<M>{String.raw`\mathbf{B}`}</M> 的第 <M>j</M> 列」逐位对应相乘后求和</strong>：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix}1 & 2\\ 3 & 4\end{bmatrix}\begin{bmatrix}5\\ 6\end{bmatrix} = \begin{bmatrix}1\times 5 + 2\times 6\\ 3\times 5 + 4\times 6\end{bmatrix} = \begin{bmatrix}17\\ 39\end{bmatrix}`}</MathBlock>
          <p>
            <strong>重要性质：</strong>矩阵乘法一般<strong>不满足交换律</strong>，即通常 <M>{String.raw`\mathbf{A}\mathbf{B} \ne \mathbf{B}\mathbf{A}`}</M>（顺序颠倒后，行和列的配对完全不同）。
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch2_matmul.png"
          alt="矩阵乘法行乘列对应位置示意图"
          title="图 2-2 · 矩阵乘法图解：左取一行、右取一列，交点即结果"
          maxWidth={340}
          caption={
            <>
              结果中红黄圆点位于第 1 行第 2 列，它等于 <M>{String.raw`\mathbf{A}`}</M> 第 1 行 <M>{String.raw`(a_{1,1}, a_{1,2})`}</M> 与 <M>{String.raw`\mathbf{B}`}</M> 第 2 列 <M>{String.raw`(b_{1,2}, b_{2,2})`}</M> 对应相乘再相加：<M>{String.raw`a_{1,1}b_{1,2} + a_{1,2}b_{2,2}`}</M>（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <PrereqBox title="前置 3：2×2 行列式 det 的几何意义，以及什么是逆矩阵 A⁻¹？">
          <p>
            <strong>1. 行列式（Determinant）：</strong>对一个 <M>{String.raw`2\times 2`}</M> 矩阵 <M>{String.raw`\begin{bmatrix}a & c\\ b & d\end{bmatrix}`}</M>，它的行列式定义为交叉相乘再相减：<strong><M>ad - bc</M></strong>。几何上，它的绝对值恰好等于两根列向量 <M>(a, b)</M> 和 <M>(c, d)</M> 所围成的<strong>平行四边形面积</strong>！
          </p>
          <p>
            想一想：什么时候两根向量围出的平行四边形<strong>面积等于 0（即 <M>{String.raw`\det = 0`}</M>）</strong>？恰好是两根向量<strong>压扁在同一条直线上（共线）</strong>的时候！这就是为什么后面一看到 <M>{String.raw`\det \ne 0`}</M>，就立刻知道两根二维向量不共线（线性无关）。
          </p>
          <p>
            <strong>2. 单位矩阵 <M>{String.raw`\mathbf{I}`}</M> 与逆矩阵 <M>{String.raw`\mathbf{A}^{-1}`}</M>：</strong>
            普通数字里，「1」乘以任何数不变，而 5 的倒数 <M>{String.raw`5^{-1} = \frac{1}{5}`}</M> 用来撤销乘 5（<M>{String.raw`5 \times 5^{-1} = 1`}</M>）。矩阵里也有对应的「1」，叫<strong>单位矩阵</strong> <M>{String.raw`\mathbf{I} = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}`}</M>（主对角线全是 1，其余全是 0）。能把方阵 <M>{String.raw`\mathbf{A}`}</M> 撤销回单位矩阵的矩阵（满足 <M>{String.raw`\mathbf{A}^{-1}\mathbf{A} = \mathbf{A}\mathbf{A}^{-1} = \mathbf{I}`}</M>），就叫<strong>逆矩阵</strong>。
          </p>
          <MathBlock>{String.raw`\text{当 } \det(\mathbf{M}) = ad - bc \ne 0 \text{ 时，}\quad \begin{bmatrix}a & b\\ c & d\end{bmatrix}^{-1} = \frac{1}{ad - bc}\begin{bmatrix}d & -b\\ -c & a\end{bmatrix}`}</MathBlock>
          <p>
            记忆口诀：<strong>主对角线互换（<M>a, d</M> 换位），副对角线变号（<M>b, c</M> 加负号），整体除以行列式</strong>。若 <M>{String.raw`\det = 0`}</M>，分母为 0，矩阵没有逆矩阵（因为空间被压扁后信息丢失，无法还原）。
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch2_det_area.png"
          alt="2x2 矩阵行列式等于平行四边形面积的几何图解"
          title="图 2-3 · 2×2 行列式的几何本质：平行四边形面积 ad − bc"
          maxWidth={270}
          caption={
            <>
              向量 <M>(a, b)</M> 与 <M>(c, d)</M> 围出的粉色平行四边形面积正是 <M>|ad - bc|</M>。只要两根向量不重合在一条线上，面积就大于 0（<M>{String.raw`\det \ne 0`}</M>），矩阵也就可逆（图源：Wikimedia Commons, Public Domain）。
            </>
          }
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch2-space"
        num="02"
        title="域、向量空间与子空间判定"
        bridge="补齐了向量与矩阵的运算规则，现在正式进入 Lecture 2 的理论框架：先定义允许使用的数字集合（域），再定义能做加法和缩放的集合（向量空间与子空间）。"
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
          term="定义 1：域（标量池）"
          english="Field 𝔽"
          example={
            <>
              <strong>常见反例（常考判断）：</strong>
              <br />
              • <strong>整数集 <M>{String.raw`\mathbb{Z}`}</M> 不是域：</strong>整数 2 的倒数 <M>{String.raw`\frac{1}{2}`}</M> 不是整数，做除法会跑出集合（缺少乘法逆元）。
              <br />
              • <strong><M>{String.raw`2\times 2`}</M> 矩阵集 <M>{String.raw`\mathbb{R}^{2\times 2}`}</M> 不是域：</strong>刚才前置 2 和前置 3 刚见过——矩阵乘法一般 <M>{String.raw`AB \ne BA`}</M>（不满足交换律），且 <M>{String.raw`\det = 0`}</M> 的矩阵没有逆矩阵！
            </>
          }
        >
          <p>
            <strong>域 <M>{String.raw`\mathbb{F}`}</M></strong> 就是一套加、减、乘、除（除 0 外）都始终留在集合内部、且乘法满足交换律的数字集合。最典型的三个域是：<strong>实数 <M>{String.raw`\mathbb{R}`}</M>、复数 <M>{String.raw`\mathbb{C}`}</M>、有理数 <M>{String.raw`\mathbb{Q}`}</M></strong>。
          </p>
        </ConceptCard>

        <ConceptCard
          term="定义 2：向量空间与子空间"
          english="Vector Space (𝒳, 𝔽) & Subspace"
        >
          <p>
            如果一个非空集合 <M>{String.raw`\mathcal{X}`}</M> 里的元素可以做<strong>加法</strong>和<strong>乘以域 <M>{String.raw`\mathbb{F}`}</M> 中的标量</strong>，且怎么加、怎么缩放结果都留在集合内（满足 10 条运算公理），就称为<strong>向量空间 <M>{String.raw`(\mathcal{X}, \mathbb{F})`}</M></strong>。不仅几何箭头是向量，<strong>矩阵、多项式（如 <M>a + bt + ct^2</M>）、连续函数</strong>都能相加和数乘，所以它们全都能构成向量空间。
          </p>
          <p>
            若 <M>{String.raw`\mathcal{Y}`}</M> 是 <M>{String.raw`\mathcal{X}`}</M> 的一部分（子集），且 <M>{String.raw`\mathcal{Y}`}</M> 自己也自成向量空间，就叫<strong>子空间（Subspace）</strong>。按课件 <strong>Proposition 2.8</strong>，判定子空间只需检验 <strong>3 条</strong>：
          </p>
          <ol className="flex flex-col gap-1.5 pl-5 list-decimal">
            <li><strong>含零向量：</strong><M>{String.raw`\mathbf{0} \in \mathcal{Y}`}</M>（不含原点直接否定）。</li>
            <li><strong>加法封闭：</strong>任意 <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2 \in \mathcal{Y}`}</M> ⇒ <M>{String.raw`\mathbf{v}_1 + \mathbf{v}_2 \in \mathcal{Y}`}</M>。</li>
            <li><strong>数乘封闭：</strong>任意标量 <M>{String.raw`\alpha \in \mathbb{F}`}</M> 与 <M>{String.raw`\mathbf{v} \in \mathcal{Y}`}</M> ⇒ <M>{String.raw`\alpha\mathbf{v} \in \mathcal{Y}`}</M>。</li>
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
              竖线 <code>|</code> 读作「满足……条件」。这个集合装着所有形如「下面数字 = 2 × 上面数字」的二维向量（比如 <M>[1, 2]^T, [-3, -6]^T</M>）。只要检查零向量、两个此类向量相加、以及乘常数后是否依然满足「下 = 2×上」即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '验证包含零向量',
                  body: (
                    <p>取 <M>{String.raw`\beta = 0 \in \mathbb{R}`}</M>，得 <M>{String.raw`\begin{bmatrix}0\\ 0\end{bmatrix} \in \mathcal{Y}`}</M>。</p>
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
                      <p>任取 <M>{String.raw`\alpha \in \mathbb{R}`}</M> 与 <M>{String.raw`\mathbf{v} = \begin{bmatrix}\beta\\ 2\beta\end{bmatrix} \in \mathcal{Y}`}</M>：</p>
                      <MathBlock>{String.raw`\alpha\mathbf{v} = \begin{bmatrix}\alpha\beta \\ 2(\alpha\beta)\end{bmatrix} \in \mathcal{Y}`}</MathBlock>
                      <p>三条全过，由 Proposition 2.8 得 <M>{String.raw`\mathcal{Y}`}</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的子空间（<M>{String.raw`\square`}</M>）。</p>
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
              下列集合中，哪一个可以凭第 1 条（含零向量）直接判断<strong>不是</strong> <M>{String.raw`\mathbb{R}^2`}</M> 的子空间？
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
              feedback: '正确。把原点 (0, 0) 代入 y = x + 1 得 0 = 1，不成立，不含零向量，因此不是子空间。',
            },
            {
              id: 'zero',
              label: (
                <>
                  仅含原点的集合 <M>{String.raw`\{[0, 0]^T\}`}</M>
                </>
              ),
              feedback: '零集合包含零向量且满足 0+0=0、α·0=0，是最简单的合法子空间。',
            },
            {
              id: 'x-axis',
              label: (
                <>
                  横轴 <M>{String.raw`\{[x, 0]^T \mid x \in \mathbb{R}\}`}</M>
                </>
              ),
              feedback: '横轴过原点，且相加或数乘后纵坐标仍为 0，是合法子空间。',
            },
          ]}
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch2-basis"
        num="03"
        title="线性组合、张成空间、线性无关与基"
        bridge="确定了向量空间后，下一步是用尽量少的几根基准向量，唯一且无冗余地表示空间里的每一个向量。这四个概念是环环相扣的。"
      >
        <ConceptCard
          term="四个环环相扣的核心概念"
          english="Linear Combination, Span, Linear Independence & Basis"
          example={
            <>
              <strong>用具体二维数字看懂「线性无关」与「线性相关」：</strong>
              <br />
              • <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}1\\ 2\end{bmatrix}`}</M> 和 <M>{String.raw`\mathbf{v}_2 = \begin{bmatrix}2\\ 4\end{bmatrix}`}</M>：因为 <M>{String.raw`\mathbf{v}_2 = 2\mathbf{v}_1`}</M>（即 <M>{String.raw`2\mathbf{v}_1 - 1\mathbf{v}_2 = \mathbf{0}`}</M>，系数不全为 0），两根箭头重合在一条线上，<M>{String.raw`\det = 1\times 4 - 2\times 2 = 0`}</M> → <strong>线性相关（有冗余）</strong>。
              <br />
              • <M>{String.raw`\mathbf{e}_1 = \begin{bmatrix}1\\ 0\end{bmatrix}`}</M> 和 <M>{String.raw`\mathbf{e}_2 = \begin{bmatrix}0\\ 1\end{bmatrix}`}</M>：只有 <M>{String.raw`\alpha_1=\alpha_2=0`}</M> 才能凑出 <M>{String.raw`\mathbf{0}`}</M>，<M>{String.raw`\det = 1\times 1 - 0 = 1 \ne 0`}</M> → <strong>线性无关（无冗余）</strong>，而且任何 <M>{String.raw`[x, y]^T = x\mathbf{e}_1 + y\mathbf{e}_2`}</M> 都能由它们凑出来，所以它们是 <M>{String.raw`\mathbb{R}^2`}</M> 的<strong>标准基</strong>！
            </>
          }
        >
          <ol className="flex flex-col gap-2.5 pl-5 list-decimal">
            <li>
              <strong>线性组合（Linear Combination）：</strong>把<strong>有限个</strong>向量分别缩放后再相加，即 <M>{String.raw`\alpha_1\mathbf{v}_1 + \cdots + \alpha_k\mathbf{v}_k`}</M>。（因为要求有限项，课件 P26 强调有无穷泰勒展开的 <M>e^t</M> 不属于 <M>{String.raw`\operatorname{span}\{1, t, t^2, \dots\}`}</M>。）
            </li>
            <li>
              <strong>张成空间（Span）：</strong>靠这几根向量的线性组合所能到达的全部点，记作 <M>{String.raw`\operatorname{span}\{B\}`}</M>。若能覆盖整个空间 <M>{String.raw`\mathcal{X}`}</M>，说明这组向量“够用”。
            </li>
            <li>
              <strong>线性无关（Linear Independence）：</strong>没有任何一根向量能由其余向量凑出来。等价的代数判据是：方程 <M>{String.raw`\alpha_1\mathbf{v}_1 + \cdots + \alpha_k\mathbf{v}_k = \mathbf{0}`}</M> <strong>仅有唯一全零解</strong> <M>{String.raw`\alpha_1 = \cdots = \alpha_k = 0`}</M>。如果存在不全为零的系数能凑出零向量，就叫<strong>线性相关（Linearly Dependent）</strong>。
            </li>
            <li>
              <strong>基（Basis）与维数（Dimension）：</strong>同时满足 ① <strong>线性无关（无冗余）</strong> 和 ② <strong>张成整个空间（够用）</strong> 的向量组称为基。基所含向量的个数就是空间的<strong>维数</strong>（如 <M>{String.raw`\dim(\mathbb{R}^2) = 2,\; \dim(\mathbb{R}^3) = 3`}</M>）。
            </li>
          </ol>
        </ConceptCard>

        <BlogCallout kind="pitfall" title="三个常考细节与原课件笔误校对">
          <ul className="qi-arrow-list">
            <li>
              <strong>维度上限（直通 A1 Q1）：</strong>在 <M>n</M> 维空间中，最多只能找到 <M>n</M> 根线性无关的向量。例如在二维平面 <M>{String.raw`\mathbb{R}^2`}</M> 里给你 3 根向量，它们<strong>必然线性相关</strong>，必须踢掉多余的 1 根，只留 2 根 <M>{String.raw`\det \ne 0`}</M> 的构成基。
            </li>
            <li>
              <strong>标量域的影响（Remark 2.19）：</strong><M>{String.raw`\{1, j\}`}</M> 在实数域 <M>{String.raw`\mathbb{R}`}</M> 上线性无关（实系数凑不出 <M>{String.raw`a\cdot 1 + b\cdot j = 0`}</M> 除非 <M>a=b=0</M>），但换成复数域 <M>{String.raw`\mathbb{C}`}</M> 后，允许用复系数写出 <M>{String.raw`j\cdot 1 + (-1)\cdot j = 0`}</M>，于是变成<strong>线性相关</strong>！
            </li>
            <li>
              <strong>课件笔误：</strong>Lecture 2 Part 1 P20 原稿在阐述「存在非零系数使线性组合为零」时误印成了 linearly <em>independent</em>，正确含义应为 linearly <strong>dependent</strong>（线性相关）。
            </li>
          </ul>
        </BlogCallout>
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch2-cob"
        num="04"
        title="坐标表示与基变换矩阵 P"
        bridge="选好一组基，空间中的每个点就都有了唯一的坐标读数。机器人有自己的车体坐标系 R，房间有世界坐标系 W，怎么把同一障碍物在两套坐标系下的读数准确互换？"
      >
        <PrereqBox title="前置补课：单位圆上的 (cos θ, sin θ) 与旋转 90° 公式">
          <p>
            在平面直角坐标系中，画一个半径为 1 的圆（单位圆）。从原点出发、与 <M>X</M> 轴正方向逆时针夹角为 <M>{String.raw`\theta`}</M> 的单位箭头，其终点坐标就是 <strong><M>{String.raw`(\cos\theta,\; \sin\theta)`}</M></strong>。
          </p>
          <p>
            特别地，若把一根箭头<strong>再逆时针多转 <M>{String.raw`90^\circ`}</M></strong>（指向角度 <M>{String.raw`\theta + 90^\circ`}</M>）：结合下方单位圆检查两个特例——从 <M>{String.raw`0^\circ`}</M> 的 <M>(1, 0)</M> 转到 <M>{String.raw`90^\circ`}</M> 变成 <M>(0, 1)</M>；从 <M>{String.raw`30^\circ`}</M> 的 <M>{String.raw`(\frac{\sqrt{3}}{2}, \frac{1}{2})`}</M> 转到 <M>{String.raw`120^\circ`}</M> 变成 <M>{String.raw`(-\frac{1}{2}, \frac{\sqrt{3}}{2})`}</M>！规律非常清晰：
          </p>
          <MathBlock>{String.raw`\cos(\theta + 90^\circ) = -\sin\theta, \qquad \sin(\theta + 90^\circ) = \cos\theta`}</MathBlock>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch2_unit_circle.png"
          alt="单位圆上各个特殊角的余弦和正弦坐标"
          title="图 2-4 · 单位圆坐标速查：任意角度 θ 的单位向量坐标均为 (cos θ, sin θ)"
          maxWidth={360}
          caption={
            <>
              对比任意相差 <M>{String.raw`90^\circ`}</M> 的两点（例如 <M>{String.raw`30^\circ`}</M> 与 <M>{String.raw`120^\circ`}</M>），横纵坐标恰好遵循 <M>{String.raw`(x, y) \mapsto (-y, x)`}</M>，这就是旋转矩阵第二列 <M>{String.raw`[-\sin\theta, \cos\theta]^T`}</M> 的直接几何来源（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <Prose>
          <p>
            现在推导通用的换基公式。设点 <M>{String.raw`\mathbf{x}`}</M> 在旧基 <M>{String.raw`u = (\mathbf{u}_1, \dots, \mathbf{u}_n)`}</M> 下的坐标为 <M>{String.raw`[\mathbf{x}]_u = [c_1, \dots, c_n]^T`}</M>，意思就是：
            <M>{String.raw`\mathbf{x} = c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n`}</M>。
            两边同时改用新基 <M>{String.raw`\bar{u}`}</M> 来读数，根据矩阵乘法「列组合」规则：
          </p>
          <MathBlock>{String.raw`[\mathbf{x}]_{\bar{u}} = c_1[\mathbf{u}_1]_{\bar{u}} + \cdots + c_n[\mathbf{u}_n]_{\bar{u}} = \underbrace{\Big[\,[\mathbf{u}_1]_{\bar{u}} \;\Big|\; \cdots \;\Big|\; [\mathbf{u}_n]_{\bar{u}}\,\Big]}_{\mathbf{P}}\begin{bmatrix}c_1\\ \vdots\\ c_n\end{bmatrix} = \mathbf{P}\,[\mathbf{x}]_u`}</MathBlock>
        </Prose>

        <TheoremCard
          title="换基矩阵列规则（一辈子不会写反方向的法则）"
          formula={String.raw`[\mathbf{x}]_{\bar{u}} = \mathbf{P}\,[\mathbf{x}]_u, \qquad \mathbf{P} = \Big[\; [\mathbf{u}_1]_{\bar{u}} \;\Big|\; [\mathbf{u}_2]_{\bar{u}} \;\Big|\; \cdots \;\Big|\; [\mathbf{u}_n]_{\bar{u}} \;\Big]`}
          parts={[
            {
              token: <M>{String.raw`[\mathbf{x}]_{\bar{u}}`}</M>,
              meaning: <>左边：你想换算成的目标坐标系（如世界坐标系 <M>W</M>）。</>,
            },
            {
              token: <M>{String.raw`\mathbf{P}`}</M>,
              meaning: <>把<strong>右边基的每一根基向量</strong>用<strong>左边基</strong>写出来，<strong>竖着排成每一列</strong>。</>,
            },
            {
              token: <M>{String.raw`[\mathbf{x}]_u`}</M>,
              meaning: <>右边：目前已知的原始坐标（如机器人雷达坐标 <M>R</M>）。</>,
            },
          ]}
        />

        <RobotBasisDemo />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch2-op"
        num="05"
        title="线性算子与矩阵表示"
        bridge="换基只是从不同视角观察同一个静止的点；如果我们把空间里的每个向量真正地做一次拉伸、旋转或投影，这种映射就是线性算子。"
      >
        <ConceptCard
          term="线性算子与矩阵表示定理"
          english="Linear Operator & Matrix Representation (L2P2 P12–13)"
        >
          <p>
            映射 <M>{String.raw`L: \mathcal{X} \to \mathcal{Y}`}</M> 称为<strong>线性算子</strong>，如果它满足叠加性：<M>{String.raw`L(\alpha\mathbf{x} + \beta\mathbf{z}) = \alpha L(\mathbf{x}) + \beta L(\mathbf{z})`}</M>（先组合再变换 = 先变换再组合）。
          </p>
          <p>
            给定输入基 <M>{String.raw`u = (\mathbf{u}_1, \dots, \mathbf{u}_m)`}</M> 与输出基 <M>{String.raw`v = (\mathbf{v}_1, \dots, \mathbf{v}_n)`}</M>，算子 <M>L</M> 对应的矩阵 <M>{String.raw`\mathbf{A}`}</M> 遵守与换基完全相同的列规则：
          </p>
          <MathBlock>{String.raw`[L(\mathbf{x})]_v = \mathbf{A}\,[\mathbf{x}]_u, \qquad \text{第 } i \text{ 列 } \mathbf{A}_i = [L(\mathbf{u}_i)]_v`}</MathBlock>
          <p>
            <strong>为什么换一套基 <M>{String.raw`\mathbf{V}`}</M> 后，矩阵会变成 <M>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\mathbf{A}\mathbf{V}`}</M>？</strong>
            从右往左看这三步：① 先乘 <M>{String.raw`\mathbf{V}`}</M>（把新基坐标翻译回标准基）→ ② 再乘 <M>{String.raw`\mathbf{A}`}</M>（在标准基下执行变换）→ ③ 最后乘 <M>{String.raw`\mathbf{V}^{-1}`}</M>（把结果翻译回新基坐标）。两张矩阵描述的是同一个几何变换，称为<strong>相似矩阵</strong>，它们的迹（主对角线之和）和行列式恒相等！
          </p>
        </ConceptCard>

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
            <p>
              (a) 直接把 <M>{String.raw`L(\mathbf{e}_1), L(\mathbf{e}_2)`}</M> 的系数竖着排成两列；(b) 先用线性性算出 <M>{String.raw`L(\mathbf{v}_1), L(\mathbf{v}_2)`}</M>，再左乘 <M>{String.raw`\mathbf{V}^{-1}`}</M> 把它们换算成新基 <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2\}`}</M> 下的坐标。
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
                  title: '用线性性计算 L(v₁) 与 L(v₂)',
                  body: (
                    <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{v}_1) &= L(\mathbf{e}_1 + \mathbf{e}_2) = L(\mathbf{e}_1) + L(\mathbf{e}_2) = \begin{bmatrix}3\\4\end{bmatrix} + \begin{bmatrix}-1\\6\end{bmatrix} = \begin{bmatrix}2\\10\end{bmatrix} \\
L(\mathbf{v}_2) &= L(3\mathbf{e}_1 - 4\mathbf{e}_2) = 3L(\mathbf{e}_1) - 4L(\mathbf{e}_2) = 3\begin{bmatrix}3\\4\end{bmatrix} - 4\begin{bmatrix}-1\\6\end{bmatrix} = \begin{bmatrix}13\\-12\end{bmatrix}
\end{aligned}`}</MathBlock>
                  ),
                },
                {
                  title: '套用第 01 节 2×2 求逆公式求 V⁻¹',
                  body: (
                    <>
                      <p>
                        <M>{String.raw`\mathbf{V} = [\mathbf{v}_1\;\mathbf{v}_2] = \begin{bmatrix}1 & 3\\ 1 & -4\end{bmatrix}`}</M>，行列式 <M>{String.raw`\det(\mathbf{V}) = 1(-4) - 3(1) = -7`}</M>：
                      </p>
                      <MathBlock>{String.raw`\mathbf{V}^{-1} = \frac{1}{-7}\begin{bmatrix}-4 & -3\\ -1 & 1\end{bmatrix} = \frac{1}{7}\begin{bmatrix}4 & 3\\ 1 & -1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '左乘 V⁻¹ 把输出翻译成新基坐标，得 Ā',
                  body: (
                    <MathBlock>{String.raw`\bar{\mathbf{A}} = \mathbf{V}^{-1}\begin{bmatrix}2 & 13\\ 10 & -12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}4 & 3\\ 1 & -1\end{bmatrix}\begin{bmatrix}2 & 13\\ 10 & -12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}8+30 & 52-36\\ 2-10 & 13+12\end{bmatrix} = \frac{1}{7}\begin{bmatrix}38 & 16\\ -8 & 25\end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>迹不变量验算：</strong><M>{String.raw`\operatorname{tr}(\mathbf{A}) = 3 + 6 = 9`}</M>，而 <M>{String.raw`\operatorname{tr}(\bar{\mathbf{A}}) = \frac{38 + 25}{7} = \frac{63}{7} = 9`}</M>，结果一致。
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch2-eigen"
        num="06"
        title="特征值、特征向量与对角化"
        bridge="既然更换坐标系可以把同一算子变成不同矩阵，那么有没有一组特殊的方向，矩阵作用在它们上面时完全不扭歪方向、只做简单伸缩？这就是特征向量。"
      >
        <VisualFigure
          src="images/math/ch2_mona_eigen.jpg"
          alt="蒙娜丽莎剪切变换下的特征向量示意图"
          title="图 2-5 · 经典图解：一眼看懂什么是特征向量（剪切变换下的蒙娜丽莎）"
          maxWidth={480}
          photo
          caption={
            <>
              对比左右两图：整幅画被向右推斜（水平剪切）。<strong>红色竖直箭头被推歪了方向</strong>，所以它不是特征向量；而<strong>蓝色水平箭头方向纹丝不动</strong>（长度也保持 1 倍），所以它就是该变换的<strong>特征向量</strong>，对应特征值 <M>{String.raw`\lambda = 1`}</M>（图源：Wikimedia Commons, CC0）。
            </>
          }
        />

        <PrereqBox title="前置补课：为什么求特征值一定要解 det(λI − A) = 0？以及复数 j 怎么算？">
          <p>
            <strong>1. 为什么突然冒出行列式等于 0？</strong>
            特征方程 <M>{String.raw`\mathbf{A}\mathbf{v} = \lambda\mathbf{v}`}</M> 移项并提出 <M>{String.raw`\mathbf{v}`}</M>，得 <M>{String.raw`(\lambda\mathbf{I} - \mathbf{A})\mathbf{v} = \mathbf{0}`}</M>。
            注意我们<strong>要求 <M>{String.raw`\mathbf{v}`}</M> 是非零向量</strong>！想一想：如果矩阵 <M>{String.raw`\mathbf{M} = \lambda\mathbf{I} - \mathbf{A}`}</M> 可逆（即 <M>{String.raw`\det \mathbf{M} \ne 0`}</M>），两边同时左乘 <M>{String.raw`\mathbf{M}^{-1}`}</M> 就会强迫 <M>{String.raw`\mathbf{v} = \mathbf{M}^{-1}\mathbf{0} = \mathbf{0}`}</M>，找不到非零解！
            因此要存在非零特征向量，<M>{String.raw`\lambda\mathbf{I} - \mathbf{A}`}</M> <strong>必须不可逆</strong>，也就是必须满足 <strong><M>{String.raw`\det(\lambda\mathbf{I} - \mathbf{A}) = 0`}</M></strong>！
          </p>
          <p>
            <strong>2. 复数单位 <M>j</M> 的两条运算规则：</strong>
            规定 <M>{String.raw`j^2 = -1`}</M>（所以 <M>{String.raw`\lambda^2 + 1 = 0`}</M> 的两个根是 <M>{String.raw`\lambda = j`}</M> 和 <M>{String.raw`\lambda = -j`}</M>）；检验时常用 <M>{String.raw`-j \cdot j = -(j^2) = -(-1) = +1`}</M>。把虚部变号叫「共轭」（<M>a + bj</M> 的共轭是 <M>a - bj</M>）。
          </p>
        </PrereqBox>

        <TheoremCard
          title="特征值求解与对角化（L2P2 P23–34）"
          formula={String.raw`\mathbf{A}\mathbf{v} = \lambda \mathbf{v} \;\;(\mathbf{v} \ne \mathbf{0}) \iff (\lambda \mathbf{I} - \mathbf{A})\mathbf{v} = \mathbf{0} \iff \det(\lambda \mathbf{I} - \mathbf{A}) = 0`}
          parts={[
            {
              token: <M>{String.raw`\det(\lambda\mathbf{I}-\mathbf{A})=0`}</M>,
              meaning: <>第 1 步：解特征方程，求出全部特征值 <M>{String.raw`\lambda_1, \dots, \lambda_n`}</M>。</>,
            },
            {
              token: <M>{String.raw`(\mathbf{A}-\lambda_i\mathbf{I})\mathbf{v}=\mathbf{0}`}</M>,
              meaning: <>第 2 步：逐个代入 <M>{String.raw`\lambda_i`}</M>，解齐次方程组求非零特征向量 <M>{String.raw`\mathbf{v}_i`}</M>。</>,
            },
            {
              token: <M>{String.raw`\mathbf{P}^{-1}\mathbf{A}\mathbf{P} = \boldsymbol{\Lambda}`}</M>,
              meaning: <>第 3 步：若有 <M>n</M> 根线性无关特征向量（几何重数 <M>{String.raw`\eta_i =`}</M> 代数重数 <M>m_i</M>），拼成 <M>{String.raw`\mathbf{P}`}</M> 即可对角化。</>,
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
              平面内每根箭头旋转 <M>{String.raw`90^\circ`}</M> 后都不可能停在原方向，所以特征值必定是一对共轭复数 <M>{String.raw`\pm j`}</M>，特征向量也互为复共轭。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '列出特征方程求 λ',
                  body: (
                    <MathBlock>{String.raw`\det(\lambda\mathbf{I} - \mathbf{A}) = \det\left(\begin{bmatrix}\lambda & 0\\ 0 & \lambda\end{bmatrix} - \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}\right) = \det\begin{bmatrix}\lambda & -1\\ 1 & \lambda\end{bmatrix} = \lambda^2 + 1 = 0 \implies \lambda_1 = j,\; \lambda_2 = -j`}</MathBlock>
                  ),
                },
                {
                  title: '代入 λ₁ = j 求特征向量 v₁',
                  body: (
                    <>
                      <MathBlock>{String.raw`(\mathbf{A} - j\mathbf{I})\mathbf{v}_1 = \begin{bmatrix}-j & 1\\ -1 & -j\end{bmatrix}\begin{bmatrix}x\\ y\end{bmatrix} = \begin{bmatrix}0\\ 0\end{bmatrix}`}</MathBlock>
                      <p>
                        第一行展开得 <M>{String.raw`-jx + y = 0 \implies y = jx`}</M>（代回第二行检验：<M>-x - j(jx) = -x - (-1)x = 0</M>，自动成立）。任取非零自由变量 <M>x = 1</M>，得 <M>{String.raw`\mathbf{v}_1 = \begin{bmatrix}1\\ j\end{bmatrix}`}</M>。
                      </p>
                    </>
                  ),
                },
                {
                  title: '由复共轭得 λ₂ = −j 的特征向量 v₂',
                  body: (
                    <p>
                      把虚部变号直接得 <M>{String.raw`\mathbf{v}_2 = \begin{bmatrix}1\\ -j\end{bmatrix}`}</M>。验算：<M>{String.raw`\mathbf{A}\mathbf{v}_2 = \begin{bmatrix}0 & 1\\ -1 & 0\end{bmatrix}\begin{bmatrix}1\\ -j\end{bmatrix} = \begin{bmatrix}-j\\ -1\end{bmatrix} = -j\begin{bmatrix}1\\ -j\end{bmatrix}`}</M>（因为 <M>{String.raw`(-j)(-j) = j^2 = -1`}</M>），完全吻合。
                    </p>
                  ),
                },
              ]}
            />
          }
        />
      </BlogSection>

      {/* 07: Assignment 1 Q1 & Q4(1) */}
      <BlogSection
        id="ch2-a1"
        num="07"
        title="作业精解：Assignment 1 Q1 & Q4(1)"
        bridge="现在把前面全部工具（矩阵乘法、行列式判无关、2×2 求逆、单位圆旋转列规则）直接用于拿下 Assignment 1 的前两道大题（共 20 分）。"
      >
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <div className="mb-3 text-xs font-semibold text-muted-foreground">
              A1 Q1 几何示意：3 个像向量落入 ℝ² 平面必然线性相关
            </div>
            <svg viewBox="0 0 540 168" className="h-auto w-full" role="img" aria-label="A1 Q1 三个输出向量的共面线性相关示意图">
              <rect x="14" y="34" width="118" height="96" rx="12" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="73" y="58" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">输入基 E ⊂ ℝ³</text>
              <text x="73" y="79" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">u₁ = [-2, 0, 1]ᵀ</text>
              <text x="73" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">u₂ = [ 1, 1, 2]ᵀ</text>
              <text x="73" y="113" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">u₃ = [ 1,-1, 1]ᵀ</text>

              <line x1="138" y1="82" x2="212" y2="82" stroke="var(--qi-k-chat)" strokeWidth="1.6" />
              <text x="175" y="72" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-k-chat)">L(x) = Bx</text>
              <text x="175" y="98" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">ℝ³ → ℝ² 降维</text>

              <rect x="220" y="12" width="306" height="144" rx="12" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <line x1="250" y1="42" x2="496" y2="42" stroke="var(--qi-line-strong)" strokeWidth="1" />
              <line x1="373" y1="22" x2="373" y2="146" stroke="var(--qi-line-strong)" strokeWidth="1" />
              <polygon
                points="373,42 293,82 373,122 453,82"
                fill="var(--qi-k-chat)"
                fillOpacity="0.08"
                stroke="var(--qi-k-chat)"
                strokeOpacity="0.4"
                strokeDasharray="4 3"
              />
              <line x1="373" y1="42" x2="293" y2="82" stroke="var(--qi-k-chat)" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="293" cy="82" r="4" fill="var(--qi-k-chat)" />
              <text x="235" y="96" fontSize="10" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-k-chat)">L(u₁)=[-2,-1]ᵀ</text>

              <line x1="373" y1="42" x2="453" y2="82" stroke="var(--qi-success)" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="453" cy="82" r="4" fill="var(--qi-success)" />
              <text x="424" y="98" fontSize="10" fontFamily="var(--qi-font-mono)" fontWeight="600" fill="var(--qi-success)">L(u₂)=[2,-1]ᵀ</text>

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
                <strong>Part (1)：</strong>像空间是二维平面 <M>{String.raw`\mathbb{R}^2`}</M>，一组基只能放 2 根线性无关向量。先用矩阵乘法算出全部 3 个像向量，指出它们线性相关，再挑 2 根用 <M>{String.raw`\det \ne 0`}</M> 证明线性无关。
              </p>
              <p>
                <strong>Part (2)：</strong>「把 <M>G</M> 用 <M>F</M> 表示」的意思就是找系数 <M>c_1, c_2</M> 使得 <M>{String.raw`c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{g}_1`}</M>（矩阵写法即 <M>{String.raw`\mathbf{F}\mathbf{c} = \mathbf{g}_1 \implies \mathbf{c} = \mathbf{F}^{-1}\mathbf{g}_1`}</M>）。两列合在一起算就是 <M>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G}`}</M>。
              </p>
            </>
          }
          solution={
            <StepList
              steps={[
                {
                  title: 'Part (1)：按“行 × 列”算出三个像向量并筛选合法基 G',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
L(\mathbf{u}_1) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}-2\\0\\1\end{bmatrix} = \begin{bmatrix}1(-2) + 1(0) + 0(1)\\ 0(-2) + 1(0) + (-1)(1)\end{bmatrix} = \begin{bmatrix}-2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_2) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\1\\2\end{bmatrix} = \begin{bmatrix}1(1) + 1(1) + 0(2)\\ 0(1) + 1(1) + (-1)(2)\end{bmatrix} = \begin{bmatrix}2\\-1\end{bmatrix} \\[4pt]
L(\mathbf{u}_3) &= \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\-1\\1\end{bmatrix} = \begin{bmatrix}1(1) + 1(-1) + 0(1)\\ 0(1) + 1(-1) + (-1)(1)\end{bmatrix} = \begin{bmatrix}0\\-2\end{bmatrix}
\end{aligned}`}</MathBlock>
                      <p>
                        由于 <M>{String.raw`L(\mathbf{u}_1) + L(\mathbf{u}_2) = L(\mathbf{u}_3)`}</M>，三者线性相关。选取前两根组成 <M>{String.raw`G = (\mathbf{g}_1, \mathbf{g}_2) = \left(\begin{bmatrix}-2\\-1\end{bmatrix}, \begin{bmatrix}2\\-1\end{bmatrix}\right)`}</M>，验证行列式非零：
                      </p>
                      <MathBlock>{String.raw`\det\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = (-2)(-1) - (2)(-1) = 2 + 2 = 4 \ne 0`}</MathBlock>
                      <p>两向量线性无关且个数等于 <M>{String.raw`\dim(\mathbb{R}^2) = 2`}</M>，因此 <M>G</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组新基。</p>
                    </>
                  ),
                },
                {
                  title: 'Part (2)：求基矩阵 F 的逆矩阵',
                  body: (
                    <>
                      <p>记 <M>{String.raw`\mathbf{F} = \begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</M>，行列式 <M>{String.raw`\det(\mathbf{F}) = 1(-1) - 2(1) = -3`}</M>，由 2×2 求逆公式：</p>
                      <MathBlock>{String.raw`\mathbf{F}^{-1} = \frac{1}{-3}\begin{bmatrix}-1 & -2\\ -1 & 1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '一次性求两列坐标：[G]_F = F⁻¹G',
                  body: (
                    <>
                      <MathBlock>{String.raw`[\mathbf{G}]_F = \mathbf{F}^{-1}\mathbf{G} = \frac{1}{3}\begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}-2-2 & 2-2\\ -2+1 & 2+1\end{bmatrix} = \begin{bmatrix}-\frac{4}{3} & 0 \\[4pt] -\frac{1}{3} & 1\end{bmatrix}`}</MathBlock>
                      <p>
                        （等价检验：用小学二元一次方程直接解第 1 列 <M>{String.raw`c_1 + 2c_2 = -2,\; c_1 - c_2 = -1`}</M>，两式相减得 <M>{String.raw`3c_2 = -1 \Rightarrow c_2 = -\frac{1}{3},\; c_1 = -\frac{4}{3}`}</M>，完全相同！）
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>乘回验算：</strong>
              第 1 列 <M>{String.raw`-\frac{4}{3}\mathbf{v}_1 - \frac{1}{3}\mathbf{v}_2 = \begin{bmatrix}-2\\-1\end{bmatrix} = \mathbf{g}_1`}</M>；
              第 2 列 <M>{String.raw`0\cdot\mathbf{v}_1 + 1\cdot\mathbf{v}_2 = \begin{bmatrix}2\\-1\end{bmatrix} = \mathbf{g}_2`}</M>。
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
              直接结合第 04 节的单位圆（图 2-4）与换基列规则：把机器人的两根单位轴用世界坐标系写出来，竖着排成 <M>{String.raw`\mathbf{P}`}</M> 的第 1 列与第 2 列。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '读出机器人两根单位坐标轴在世界坐标系下的坐标',
                  body: (
                    <ul className="qi-arrow-list">
                      <li>
                        <M>{String.raw`\hat{\mathbf{x}}_R`}</M> 指向角度 <M>{String.raw`\theta`}</M>：<M>{String.raw`[\hat{\mathbf{x}}_R]_W = \begin{bmatrix}\cos\theta\\ \sin\theta\end{bmatrix}`}</M>。
                      </li>
                      <li>
                        <M>{String.raw`\hat{\mathbf{y}}_R`}</M> 指向角度 <M>{String.raw`\theta + 90^\circ`}</M>：由图 2-4 推导的 <M>{String.raw`\cos(\theta+90^\circ)=-\sin\theta,\; \sin(\theta+90^\circ)=\cos\theta`}</M>，得 <M>{String.raw`[\hat{\mathbf{y}}_R]_W = \begin{bmatrix}-\sin\theta\\ \cos\theta\end{bmatrix}`}</M>。
                      </li>
                    </ul>
                  ),
                },
                {
                  title: '按列组装换基矩阵 P',
                  body: (
                    <MathBlock>{String.raw`[\mathbf{x}]_W = x_R[\hat{\mathbf{x}}_R]_W + y_R[\hat{\mathbf{y}}_R]_W = \underbrace{\begin{bmatrix}\cos\theta & -\sin\theta \\[4pt] \sin\theta & \cos\theta\end{bmatrix}}_{\mathbf{P}}\begin{bmatrix}x_R\\ y_R\end{bmatrix} = \mathbf{P}\,[\mathbf{x}]_R`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>特值防反检验：</strong>令 <M>{String.raw`\theta = 90^\circ`}</M>（车头朝向 <M>Y_W</M>）。车正前方 <M>[1, 0]^T</M> 在世界里显然是 <M>[0, 1]^T</M>，代入 <M>{String.raw`\begin{bmatrix}0 & -1\\ 1 & 0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix} = \begin{bmatrix}0\\1\end{bmatrix}`}</M>，符号无误。
            </p>
          }
        />

        <CompareDuo
          leftLabel="下一章衔接"
          rightLabel="第 3 章核心目标"
          left={
            <p>
              Q4(1) 假设转角 <M>{String.raw`\theta`}</M> 精确已知；但现实中传感器总带噪声，需要从多组带噪观测点反推最佳矩阵。
            </p>
          }
          right={
            <p>
              第 3 章先补齐矩阵转置与勾股投影直觉，再系统掌握内积、Gram–Schmidt 与最小二乘，完整拿下 <strong>A1 Q2、Q3、Q4(2) 共 40 分</strong>。
            </p>
          }
        />

        <ReferenceVideos codes={['D1_06', 'D1_07', 'D1_09', 'D1_10', 'D1_11', 'D1_15', 'L2']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
