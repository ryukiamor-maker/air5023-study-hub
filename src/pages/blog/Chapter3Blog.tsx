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
import {
  LeastSquaresA1Q4Demo,
  NormShapeExplorer,
  ProjectionGramSchmidtDemo,
} from '@/src/components/demos/Chapter3Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch3-norm', num: '01–02', title: '范数与内积空间', role: '度量长度角度' },
  { id: 'ch3-proj', num: '03', title: '正交投影与正交基', role: '最近逼近' },
  { id: 'ch3-gs', num: '04', title: 'Gram–Schmidt 正交化', role: '构造标准基' },
  { id: 'ch3-ls', num: '05–06', title: '最小二乘与 A1 实战', role: '求解超定系统' },
];

const TOC: TocHeading[] = [
  { id: 'ch3-norm', num: '01', title: '范数、单位化与距离' },
  { id: 'ch3-inner', num: '02', title: '点积、核心几何定理与一般内积' },
  { id: 'ch3-proj', num: '03', title: '正交投影、单位正交基与直和分解' },
  { id: 'ch3-gs', num: '04', title: 'Gram–Schmidt 正交化' },
  { id: 'ch3-ls', num: '05', title: '最小二乘法与正规方程' },
  { id: 'ch3-a1', num: '06', title: '作业精解：Assignment 1 Q2、Q3 & Q4(2)' },
];

export function Chapter3Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 03 · LECTURE 3 + ASSIGNMENT 1"
      title="内积空间、正交投影、Gram–Schmidt 与最小二乘"
      subtitle="第 2 章的向量空间只有加法与数乘，尚无法度量长度与夹角。本章依次引入范数、内积、正交投影、Gram–Schmidt 正交化与最小二乘正规方程，完整打通 Assignment 1 的 Q2、Q3 与 Q4(2)（共 40 分）。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 3 part 1-Inner Product Space', label: 'Lecture 3 Part 1' },
        { id: 'Lecture 3 part 2-Orthogonal and Least Squares', label: 'Lecture 3 Part 2' },
        { id: 'Assignment 1', label: 'Assignment 1 (Q2, Q3, Q4)' },
      ]}
      prevChapter={{ route: 'blog-ch2', label: '第 2 章 · 向量空间与基变换' }}
      nextChapter={{ route: 'blog-ch4', label: '第 4 章 · 矩阵分解与 SVD' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch3-norm"
        num="01"
        title="范数、单位化与距离"
        bridge="要衡量传感器估计误差有多大、两个点相距多远，首先需要为向量空间定义严格的长度度量——范数。"
      >
        <ConceptCard
          term="范数、距离与单位化"
          english="Norm, Distance & Normalization (L3P1 P5–P7)"
          example={
            <>
              以二维向量 <M>{String.raw`\mathbf{x} = [3, 4]^T`}</M> 为例：
              <M>{String.raw`\|\mathbf{x}\|_1 = |3|+|4| = 7`}</M>，
              <M>{String.raw`\|\mathbf{x}\|_2 = \sqrt{3^2+4^2} = 5`}</M>，
              <M>{String.raw`\|\mathbf{x}\|_\infty = \max(|3|,|4|) = 4`}</M>；
              其欧氏单位向量为 <M>{String.raw`\hat{\mathbf{u}} = \frac{\mathbf{x}}{\|\mathbf{x}\|_2} = \left[\frac{3}{5}, \frac{4}{5}\right]^T`}</M>。
            </>
          }
        >
          <p>
            <strong>范数（Norm）</strong>是给每个向量赋予非负实数长度 <M>{String.raw`\|\mathbf{x}\|`}</M> 的函数，满足三条公理：① 非负性（<M>{String.raw`\|\mathbf{x}\| \ge 0`}</M>，且等于 0 当且仅当 <M>{String.raw`\mathbf{x} = \mathbf{0}`}</M>）；② 齐次性（<M>{String.raw`\|\alpha\mathbf{x}\| = |\alpha|\,\|\mathbf{x}\|`}</M>）；③ 三角不等式（<M>{String.raw`\|\mathbf{x}+\mathbf{y}\| \le \|\mathbf{x}\| + \|\mathbf{y}\|`}</M>）。
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong><M>L_1</M> 范数：</strong><M>{String.raw`\|\mathbf{x}\|_1 = \sum_{i=1}^n |x_i|`}</M>；
              <strong><M>L_2</M> 欧氏范数（默认主力）：</strong><M>{String.raw`\|\mathbf{x}\|_2 = \sqrt{\sum_{i=1}^n x_i^2}`}</M>；
              <strong><M>L_\infty</M> 范数：</strong><M>{String.raw`\|\mathbf{x}\|_\infty = \max_i |x_i|`}</M>。
            </li>
            <li>
              <strong>单位化（Normalization）：</strong>任意非零向量除以自身长度 <M>{String.raw`\hat{\mathbf{u}} = \frac{\mathbf{v}}{\|\mathbf{v}\|}`}</M> 即得同向单位向量（<M>{String.raw`\|\hat{\mathbf{u}}\| = 1`}</M>）。两向量距离定义为差向量的范数 <M>{String.raw`d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\|`}</M>。
            </li>
          </ul>
        </ConceptCard>

        <NormShapeExplorer />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch3-inner"
        num="02"
        title="点积、核心几何定理与一般内积"
        bridge="范数解决了「长度」问题，接下来需要引入内积来度量两根向量之间的「夹角」与「垂直（正交）」关系。"
      >
        <ConceptCard
          term="欧氏点积与一般内积空间"
          english="Dot Product & General Inner Product Space"
        >
          <p>
            在 <M>{String.raw`\mathbb{R}^n`}</M> 中，标准<strong>点积</strong>定义为 <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = u_1v_1 + \cdots + u_nv_n = \|\mathbf{u}\|_2\,\|\mathbf{v}\|_2\cos\theta`}</M>。它直接导出三条基本几何结论：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>正交判定：</strong><M>{String.raw`\mathbf{u} \perp \mathbf{v} \iff \mathbf{u}\cdot\mathbf{v} = 0`}</M>（夹角为 <M>{String.raw`90^\circ`}</M>）。
            </li>
            <li>
              <strong>柯西–施瓦茨不等式（Cauchy–Schwarz）：</strong><M>{String.raw`|\langle\mathbf{u},\mathbf{v}\rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`}</M>（源于 <M>{String.raw`|\cos\theta| \le 1`}</M>）。
            </li>
            <li>
              <strong>勾股定理：</strong><M>{String.raw`\mathbf{u} \perp \mathbf{v} \iff \|\mathbf{u}+\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`}</M>。
            </li>
          </ul>
          <p>
            将其推广到一般实向量空间，任何满足 ① <strong>对称性</strong> <M>{String.raw`\langle\mathbf{u},\mathbf{v}\rangle = \langle\mathbf{v},\mathbf{u}\rangle`}</M>、② <strong>加法线性</strong>、③ <strong>数乘线性</strong>、④ <strong>正定性</strong>（<M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle \ge 0`}</M>，且仅当 <M>{String.raw`\mathbf{v}=\mathbf{0}`}</M> 时取 0）的二元函数 <M>{String.raw`\langle\cdot,\cdot\rangle`}</M> 都称为<strong>内积</strong>。对于加权点积 <M>{String.raw`\sum c_i u_i v_i`}</M>，它是合法内积的充要条件是<strong>所有权重 <M>{String.raw`c_i > 0`}</M></strong>。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 3 Part 1 · P15 & P28–32 例题合集"
          title="点积双线性展开 & 加权内积合法性判定"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [P15]</strong> Given <M>{String.raw`\mathbf{u}\cdot\mathbf{u}=10,\; \mathbf{u}\cdot\mathbf{v}=-5,\; \mathbf{v}\cdot\mathbf{v}=23`}</M>, find <M>{String.raw`(\mathbf{u}+2\mathbf{v})\cdot(3\mathbf{u}+\mathbf{v})`}</M>.</p>
              <p><strong>(2) [P28–32]</strong> Is <M>{String.raw`\langle\mathbf{u},\mathbf{v}\rangle = u_1v_1 + 2u_2v_2`}</M> an inner product on <M>{String.raw`\mathbb{R}^2`}</M>? What about <M>{String.raw`u_1v_1 - 2u_2v_2 + u_3v_3`}</M> on <M>{String.raw`\mathbb{R}^3`}</M>?</p>
            </div>
          }
          thinking={
            <p>
              第 (1) 问利用内积的分配律与对称性（<M>{String.raw`\mathbf{v}\cdot\mathbf{u} = \mathbf{u}\cdot\mathbf{v}`}</M>）逐项展开；第 (2) 问遇到负权重时，只需构造一个具体向量使 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle < 0`}</M> 即可否决正定性。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '展开 (u + 2v) · (3u + v)',
                  body: (
                    <MathBlock>{String.raw`\begin{aligned}
(\mathbf{u}+2\mathbf{v})\cdot(3\mathbf{u}+\mathbf{v}) &= 3(\mathbf{u}\cdot\mathbf{u}) + (\mathbf{u}\cdot\mathbf{v}) + 6(\mathbf{v}\cdot\mathbf{u}) + 2(\mathbf{v}\cdot\mathbf{v}) \\
&= 3(10) + 7(-5) + 2(23) = 30 - 35 + 46 = 41
\end{aligned}`}</MathBlock>
                  ),
                },
                {
                  title: '逐项检验两个加权表达式',
                  body: (
                    <>
                      <p>
                        • <M>{String.raw`u_1v_1 + 2u_2v_2`}</M>：显然满足对称性与双线性，且 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle = v_1^2 + 2v_2^2 \ge 0`}</M>（仅当 <M>v_1=v_2=0</M> 时等于 0）→ <strong>是合法内积</strong>。
                      </p>
                      <p>
                        • <M>{String.raw`u_1v_1 - 2u_2v_2 + u_3v_3`}</M>：取反例 <M>{String.raw`\mathbf{v} = (1, 2, 1)`}</M>，算得 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle = 1^2 - 2(2^2) + 1^2 = -6 < 0`}</M>，违反正定性 → <strong>不是内积</strong>。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch3-proj"
        num="03"
        title="正交投影、单位正交基与直和分解"
        bridge="有了正交概念，就可以解决逼近问题的核心：在一条直线或一个子空间中，找到距离目标向量最近的那个点。"
      >
        <Prose>
          <p>
            要在非零向量 <M>{String.raw`\mathbf{v}`}</M> 所在的直线上找一点 <M>{String.raw`a\mathbf{v}`}</M>，使其到 <M>{String.raw`\mathbf{u}`}</M> 的距离最小，几何上等价于令误差向量 <M>{String.raw`\mathbf{e} = \mathbf{u} - a\mathbf{v}`}</M> 与 <M>{String.raw`\mathbf{v}`}</M> 垂直：
          </p>
          <MathBlock>{String.raw`\langle \mathbf{u} - a\mathbf{v},\; \mathbf{v}\rangle = 0 \implies \langle \mathbf{u}, \mathbf{v}\rangle - a\langle \mathbf{v}, \mathbf{v}\rangle = 0 \implies a = \frac{\langle \mathbf{u}, \mathbf{v}\rangle}{\langle \mathbf{v}, \mathbf{v}\rangle}`}</MathBlock>
        </Prose>

        {/* Orthogonal projection & direct sum geometric SVG */}
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 540 184" className="h-auto w-full" role="img" aria-label="正交投影与直和分解几何图">
              {/* Subspace parallelogram S */}
              <polygon
                points="46,154 190,104 476,104 332,154"
                fill="var(--qi-k-chat)"
                fillOpacity="0.06"
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
              <text x="86" y="146" fontSize="11" fontWeight="600" fill="var(--qi-muted)">子空间 S</text>

              {/* Origin O = (188, 134), Proj P = (342, 118), Tip V = (342, 32) */}
              <circle cx="188" cy="134" r="3.5" fill="var(--qi-ink)" />
              <text x="174" y="147" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">0</text>

              {/* Vector v */}
              <line x1="188" y1="134" x2="342" y2="32" stroke="var(--qi-ink)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="342" cy="32" r="4.5" fill="var(--qi-ink)" />
              <text x="252" y="72" fontSize="12" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">v</text>

              {/* Projection proj_S(v) */}
              <line x1="188" y1="134" x2="342" y2="118" stroke="var(--qi-k-chat)" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="342" cy="118" r="4.2" fill="var(--qi-k-chat)" />
              <text x="272" y="144" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">proj_S(v) ∈ S</text>

              {/* Residual e = v - proj_S(v) */}
              <line x1="342" y1="118" x2="342" y2="32" stroke="var(--qi-k-tools)" strokeWidth="2.4" strokeDasharray="5 3" />
              <polyline points="330,119 330,107 342,106" fill="none" stroke="var(--qi-success)" strokeWidth="1.5" />
              <text x="354" y="72" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">e = v − proj_S(v) ∈ S⊥</text>
              <text x="354" y="88" fontSize="10" fill="var(--qi-muted)">误差垂线与整个 S 垂直</text>
            </svg>
          </div>
        </div>

        <TheoremCard
          title="正交投影公式与单位正交基坐标定理"
          formula={String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\langle \mathbf{u}, \mathbf{v}\rangle}{\langle \mathbf{v}, \mathbf{v}\rangle}\,\mathbf{v}, \qquad \mathbf{w} = \sum_{i=1}^{n} \langle\mathbf{w}, \mathbf{u}_i\rangle\,\mathbf{u}_i \;\;(\{\mathbf{u}_i\} \text{ 为单位正交基})`}
          parts={[
            {
              token: '两两正交且长度为 1',
              meaning: <>满足 <M>{String.raw`\langle\mathbf{u}_i, \mathbf{u}_j\rangle = 0\;(i\ne j)`}</M> 且 <M>{String.raw`\|\mathbf{u}_i\| = 1`}</M> 的基称为<strong>单位正交基（Orthonormal Basis）</strong>。</>,
            },
            {
              token: '免解方程组求坐标',
              meaning: <>在单位正交基下，坐标系数就是点积 <M>{String.raw`c_i = \langle\mathbf{w}, \mathbf{u}_i\rangle`}</M>，无需矩阵求逆或消元。</>,
            },
            {
              token: <M>{String.raw`V = S \oplus S^\perp`}</M>,
              meaning: <>若 <M>{String.raw`\{\mathbf{w}_1,\dots,\mathbf{w}_t\}`}</M> 是 <M>S</M> 的正交基，子空间投影等于各基上投影之和，且残差必落入正交补 <M>{String.raw`S^\perp`}</M>。</>,
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 3 Part 2 · P5, P14, P24 例题合集"
          title="向量投影、正交基坐标与子空间投影（含课件 P24 笔误订正）"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [P5]</strong> Find the orthogonal projection of <M>{String.raw`\mathbf{u}=(6,2,4)`}</M> onto <M>{String.raw`\mathbf{v}=(1,2,0)`}</M>.</p>
              <p><strong>(2) [P14]</strong> Find coordinates of <M>{String.raw`\mathbf{w}=(5,-5,2)`}</M> relative to orthonormal basis <M>{String.raw`B = \left\{(\frac{3}{5},\frac{4}{5},0),\; (-\frac{4}{5},\frac{3}{5},0),\; (0,0,1)\right\}`}</M>.</p>
              <p><strong>(3) [P24]</strong> Project <M>{String.raw`\mathbf{v}=(1,1,3)`}</M> onto <M>{String.raw`W = \operatorname{span}\{\mathbf{w}_1=(0,3,1),\; \mathbf{w}_2=(2,0,0)\}`}</M>.</p>
            </div>
          }
          thinking={
            <p>
              使用子空间投影累加公式前，<strong>务必先检验基向量是否正交</strong>。第 (3) 问中 <M>{String.raw`\mathbf{w}_1\cdot\mathbf{w}_2 = 0(2)+3(0)+1(0)=0`}</M>，它们已经正交（但长度不为 1），因此每项需除以各自的 <M>{String.raw`\mathbf{w}_i\cdot\mathbf{w}_i`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 向量 u 在 v 上的投影',
                  body: (
                    <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = 6(1)+2(2)+4(0) = 10,\quad \mathbf{v}\cdot\mathbf{v} = 1^2+2^2+0^2 = 5 \implies \operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{10}{5}(1,2,0) = (2,4,0)`}</MathBlock>
                  ),
                },
                {
                  title: '(2) 单位正交基下直接做点积求坐标',
                  body: (
                    <MathBlock>{String.raw`k_1 = 5\cdot\frac{3}{5} - 5\cdot\frac{4}{5} + 0 = -1,\quad k_2 = 5\!\left(-\frac{4}{5}\right) - 5\cdot\frac{3}{5} + 0 = -7,\quad k_3 = 2 \implies [\mathbf{w}]_B = \begin{bmatrix}-1\\ -7\\ 2\end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '(3) 正交基张成子空间 W 上的投影',
                  body: (
                    <MathBlock>{String.raw`\operatorname{proj}_W(\mathbf{v}) = \frac{\mathbf{v}\cdot\mathbf{w}_1}{\mathbf{w}_1\cdot\mathbf{w}_1}\mathbf{w}_1 + \frac{\mathbf{v}\cdot\mathbf{w}_2}{\mathbf{w}_2\cdot\mathbf{w}_2}\mathbf{w}_2 = \frac{0+3+3}{0+9+1}(0,3,1) + \frac{2}{4}(2,0,0) = \left(1,\; \frac{9}{5},\; \frac{3}{5}\right)`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>原课件笔误校对：</strong>Lecture 3 Part 2 P24 原稿将第 3 个分量误印为 <M>{String.raw`\frac{3}{3}`}</M>，实际应为 <M>{String.raw`\frac{6}{10}\times 1 = \frac{3}{5}`}</M>。验算残差 <M>{String.raw`\mathbf{e} = \mathbf{v}-\operatorname{proj}_W(\mathbf{v}) = (0, -\frac{4}{5}, \frac{12}{5})`}</M>，与 <M>{String.raw`\mathbf{w}_1=(0,3,1)`}</M> 点积为 <M>{String.raw`-\frac{12}{5}+\frac{12}{5}=0`}</M>，与 <M>{String.raw`\mathbf{w}_2=(2,0,0)`}</M> 点积为 0，证明 <M>{String.raw`\frac{3}{5}`}</M> 准确无误。
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch3-gs"
        num="04"
        title="Gram–Schmidt 正交化"
        bridge="既然单位正交基计算坐标与投影如此高效，当题目只给出一组普通非正交基时，我们如何将其系统化地转化为单位正交基？"
      >
        <ConceptCard
          term="Gram–Schmidt 正交化流程"
          english="Gram–Schmidt Orthogonalization Process"
        >
          <p>
            给定线性无关基 <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k\}`}</M>，构造等价的单位正交基分为两步（强烈建议<strong>先全部正交化，最后一步再统一单位化</strong>，可避免中间过程反复带根号运算）：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 \\
\mathbf{w}_2 &= \mathbf{v}_2 - \operatorname{proj}_{\mathbf{w}_1}(\mathbf{v}_2) \\
\mathbf{w}_3 &= \mathbf{v}_3 - \operatorname{proj}_{\mathbf{w}_1}(\mathbf{v}_3) - \operatorname{proj}_{\mathbf{w}_2}(\mathbf{v}_3) \\
&\;\;\vdots \\
\hat{\mathbf{u}}_i &= \frac{\mathbf{w}_i}{\|\mathbf{w}_i\|} \quad (i = 1, \dots, k)
\end{aligned}`}</MathBlock>
        </ConceptCard>

        <ProjectionGramSchmidtDemo />

        <ExerciseBox
          source="Lecture 3 Part 2 · P31–32 经典三维例题"
          title="对三维基 B = {(1,1,0), (1,2,0), (0,1,2)} 进行 Gram–Schmidt 正交化"
          prompt={
            <div>
              Apply the Gram–Schmidt process to transform{' '}
              <M>{String.raw`B = \{\mathbf{v}_1=(1,1,0),\; \mathbf{v}_2=(1,2,0),\; \mathbf{v}_3=(0,1,2)\}`}</M>{' '}
              into an orthonormal basis for <M>{String.raw`\mathbb{R}^3`}</M>.
            </div>
          }
          thinking={
            <p>
              按“先逐个减去前面正交基上的投影，最后统一除以模长”的两步法手算，每算出一个 <M>{String.raw`\mathbf{w}_i`}</M> 就立刻与前面所有向量心算点积检查是否为 0。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '构造正交向量组 {w₁, w₂, w₃}',
                  body: (
                    <>
                      <p>固定第一根：<M>{String.raw`\mathbf{w}_1 = \mathbf{v}_1 = (1, 1, 0)`}</M>，模长平方 <M>{String.raw`\mathbf{w}_1\cdot\mathbf{w}_1 = 1^2 + 1^2 + 0^2 = 2`}</M>。</p>
                      <p>构造 <M>{String.raw`\mathbf{w}_2`}</M>：先算 <M>{String.raw`\mathbf{v}_2\cdot\mathbf{w}_1 = 1(1)+2(1)+0 = 3`}</M>，于是：</p>
                      <MathBlock>{String.raw`\mathbf{w}_2 = (1, 2, 0) - \frac{3}{2}(1, 1, 0) = \left(1 - \frac{3}{2},\; 2 - \frac{3}{2},\; 0\right) = \left(-\frac{1}{2},\; \frac{1}{2},\; 0\right)`}</MathBlock>
                      <p>
                        构造 <M>{String.raw`\mathbf{w}_3`}</M>：先算 <M>{String.raw`\mathbf{w}_2\cdot\mathbf{w}_2 = \frac{1}{4}+\frac{1}{4} = \frac{1}{2}`}</M>，<M>{String.raw`\mathbf{v}_3\cdot\mathbf{w}_1 = 0+1+0 = 1`}</M>，<M>{String.raw`\mathbf{v}_3\cdot\mathbf{w}_2 = 0 + \frac{1}{2} + 0 = \frac{1}{2}`}</M>，于是：
                      </p>
                      <MathBlock>{String.raw`\mathbf{w}_3 = (0, 1, 2) - \frac{1}{2}(1, 1, 0) - \frac{1/2}{1/2}\!\left(-\frac{1}{2},\; \frac{1}{2},\; 0\right) = \left(-\frac{1}{2}+\frac{1}{2},\; 1-\frac{1}{2}-\frac{1}{2},\; 2\right) = (0, 0, 2)`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '分别除以模长完成单位化',
                  body: (
                    <>
                      <p>
                        各向量模长为 <M>{String.raw`\|\mathbf{w}_1\| = \sqrt{2}`}</M>，<M>{String.raw`\|\mathbf{w}_2\| = \sqrt{\frac{1}{2}} = \frac{1}{\sqrt{2}}`}</M>，<M>{String.raw`\|\mathbf{w}_3\| = 2`}</M>，故最终单位正交基为：
                      </p>
                      <MathBlock>{String.raw`B'' = \left\{ \left(\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}},0\right),\; \left(-\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}},0\right),\; (0,0,1) \right\}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>快捷验算：</strong>三根向量两两内积均为 0，且各自平方和均为 <M>{String.raw`\frac{1}{2}+\frac{1}{2}=1`}</M>、<M>1</M>，满足单位正交基定义。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch3-ls"
        num="05"
        title="最小二乘法与正规方程"
        bridge="现在将正交投影应用到工程中最核心的数据拟合问题：当观测方程数量多于未知数（超定系统 Ax = b 无精确解）时，如何求误差最小的近似解？"
      >
        <Prose>
          <p>
            矩阵乘法 <M>{String.raw`\mathbf{A}\mathbf{x}`}</M> 本质上是 <M>{String.raw`\mathbf{A}`}</M> 的各列向量的线性组合，因此所有可能的 <M>{String.raw`\mathbf{A}\mathbf{x}`}</M> 恰好构成列空间 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M>。当方程组无解时，说明带噪观测向量 <M>{String.raw`\mathbf{b}`}</M> 位于 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M> 之外。
          </p>
          <p>
            要使误差平方和 <M>{String.raw`\|\mathbf{b} - \mathbf{A}\mathbf{x}\|_2^2`}</M> 最小，根据第 03 节的正交投影最短距离性质，最优预测 <M>{String.raw`\mathbf{A}\hat{\mathbf{x}}`}</M> 必须是 <M>{String.raw`\mathbf{b}`}</M> 在列空间 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M> 上的正交投影——也就是说，残差 <M>{String.raw`\mathbf{r} = \mathbf{b} - \mathbf{A}\hat{\mathbf{x}}`}</M> 必须垂直于 <M>{String.raw`\mathbf{A}`}</M> 的每一列，写成矩阵即 <M>{String.raw`\mathbf{A}^T(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}) = \mathbf{0}`}</M>。
          </p>
        </Prose>

        {/* Least-squares geometry SVG */}
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 540 184" className="h-auto w-full" role="img" aria-label="最小二乘法列空间正交投影几何图">
              <polygon
                points="46,154 190,104 476,104 332,154"
                fill="var(--qi-k-chat)"
                fillOpacity="0.06"
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
              <text x="80" y="146" fontSize="11" fontWeight="600" fill="var(--qi-muted)">列空间 CS(A)</text>

              <circle cx="188" cy="134" r="3.5" fill="var(--qi-ink)" />
              <line x1="188" y1="134" x2="346" y2="30" stroke="var(--qi-ink)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="346" cy="30" r="4.5" fill="var(--qi-ink)" />
              <text x="234" y="68" fontSize="11.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">带噪观测 b ∉ CS(A)</text>

              <line x1="188" y1="134" x2="346" y2="118" stroke="var(--qi-k-chat)" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="346" cy="118" r="4.2" fill="var(--qi-k-chat)" />
              <text x="276" y="144" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">最优投影 Ax̂</text>

              <line x1="346" y1="118" x2="346" y2="30" stroke="var(--qi-k-tools)" strokeWidth="2.4" strokeDasharray="5 3" />
              <polyline points="334,119 334,107 346,106" fill="none" stroke="var(--qi-success)" strokeWidth="1.5" />
              <text x="358" y="68" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">残差 r = b − Ax̂</text>
              <text x="358" y="84" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">Aᵀr = 0 ⇔ AᵀAx̂ = Aᵀb</text>
            </svg>
          </div>
        </div>

        <TheoremCard
          title="正规方程与最小二乘唯一解（Normal Equations）"
          formula={String.raw`\mathbf{A}^T(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}) = \mathbf{0} \iff \mathbf{A}^T\mathbf{A}\hat{\mathbf{x}} = \mathbf{A}^T\mathbf{b} \;\xRightarrow{\mathbf{A} \text{ 列满秩}}\; \hat{\mathbf{x}} = (\mathbf{A}^T\mathbf{A})^{-1}\mathbf{A}^T\mathbf{b}`}
          note={
            <>
              当且仅当矩阵 <M>{String.raw`\mathbf{A}`}</M> 的各列线性无关（列满秩）时，方阵 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 可逆，最小二乘解 <M>{String.raw`\hat{\mathbf{x}}`}</M> 存在且唯一。
            </>
          }
        />

        <ExerciseBox
          source="Lecture 3 Part 2 · P41–43 核心例题"
          title="求解超定线性系统的最小二乘解与列空间投影"
          prompt={
            <div>
              Find the least squares solution <M>{String.raw`\hat{\mathbf{x}}`}</M> and projection <M>{String.raw`\operatorname{proj}_{\operatorname{CS}(\mathbf{A})}(\mathbf{b})`}</M> for:
              <MathBlock>{String.raw`\begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}\begin{bmatrix}c_0\\ c_1\end{bmatrix} = \begin{bmatrix}0\\ 1\\ 3\end{bmatrix}`}</MathBlock>
            </div>
          }
          thinking={
            <p>
              等价于用直线 <M>y = c_0 + c_1 t</M> 拟合三个不共线点 <M>(1,0), (2,1), (3,3)</M>。直接依次计算 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M>、<M>{String.raw`\mathbf{A}^T\mathbf{b}`}</M>，再解 2×2 正规方程。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '计算正规方程系数矩阵 AᵀA 与右端项 Aᵀb',
                  body: (
                    <MathBlock>{String.raw`\mathbf{A}^T\mathbf{A} = \begin{bmatrix}1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}\begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix} = \begin{bmatrix}3 & 6\\ 6 & 14\end{bmatrix}, \qquad \mathbf{A}^T\mathbf{b} = \begin{bmatrix}1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}\begin{bmatrix}0\\1\\3\end{bmatrix} = \begin{bmatrix}4\\ 11\end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '求解 2×2 正规方程得最小二乘解 x̂',
                  body: (
                    <>
                      <p>行列式 <M>{String.raw`\det(\mathbf{A}^T\mathbf{A}) = 3(14) - 6^2 = 42 - 36 = 6 \ne 0`}</M>：</p>
                      <MathBlock>{String.raw`\hat{\mathbf{x}} = \frac{1}{6}\begin{bmatrix}14 & -6\\ -6 & 3\end{bmatrix}\begin{bmatrix}4\\11\end{bmatrix} = \frac{1}{6}\begin{bmatrix}56 - 66\\ -24 + 33\end{bmatrix} = \frac{1}{6}\begin{bmatrix}-10\\ 9\end{bmatrix} = \begin{bmatrix}-\frac{5}{3}\\[4pt] \frac{3}{2}\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '计算 b 在列空间 CS(A) 上的正交投影 Ax̂',
                  body: (
                    <MathBlock>{String.raw`\operatorname{proj}_{\operatorname{CS}(\mathbf{A})}(\mathbf{b}) = \mathbf{A}\hat{\mathbf{x}} = \begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}\begin{bmatrix}-5/3\\ 3/2\end{bmatrix} = \begin{bmatrix}-\frac{1}{6}\\[3pt] \frac{4}{3}\\[3pt] \frac{17}{6}\end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
        />
      </BlogSection>

      {/* 06: Assignment 1 Q2, Q3, Q4(2) */}
      <BlogSection
        id="ch3-a1"
        num="06"
        title="作业精解：Assignment 1 Q2、Q3 & Q4(2)"
        bridge="以下三道作业真题（合计 40 分）完整覆盖了本章的正交投影、单位正交基与最小二乘拟合三大核心考点。"
      >
        <ExerciseBox
          source="Assignment 1 · Q2"
          points="15 pts"
          title="Orthogonality and projections"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                Let <M>{String.raw`\mathbf{u} = \begin{bmatrix}a\\ 3\\ -b\end{bmatrix}`}</M> and <M>{String.raw`\mathbf{v} = \begin{bmatrix}a\\ 1\\ b\end{bmatrix}`}</M>.
              </p>
              <p><strong>(1) [5 pts]</strong> Find scalars <M>a, b</M> such that <M>{String.raw`\mathbf{u}`}</M> and <M>{String.raw`\mathbf{v}`}</M> are orthogonal and <M>a = b + 1</M>.</p>
              <p><strong>(2) [5 pts]</strong> For <M>a = 3, b = 1</M>, compute the orthogonal projection of <M>{String.raw`\mathbf{u}`}</M> onto <M>{String.raw`\mathbf{v}`}</M>.</p>
              <p><strong>(3) [5 pts]</strong> For <M>a = 2, b = 1</M>, find the unit vectors along <M>{String.raw`\mathbf{u}`}</M> and <M>{String.raw`\mathbf{v}`}</M>.</p>
            </div>
          }
          thinking={
            <p>
              (1) 由正交条件 <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = 0`}</M> 联立 <M>a = b + 1</M>，平方项 <M>b^2</M> 会自动消去；(2) 注意投影到 <M>{String.raw`\mathbf{v}`}</M> 上时分母和外乘向量均为 <M>{String.raw`\mathbf{v}`}</M>；(3) 分别除以各自欧氏范数。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 联立正交方程求 a, b',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = a^2 + 3(1) + (-b)(b) = a^2 - b^2 + 3 = 0`}</MathBlock>
                      <p>代入 <M>a = b + 1</M>：</p>
                      <MathBlock>{String.raw`\begin{aligned}
(b + 1)^2 - b^2 + 3 &= (b^2 + 2b + 1) - b^2 + 3 = 2b + 4 = 0 \\
&\implies b = -2,\qquad a = b + 1 = -1
\end{aligned}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(2) 当 a = 3, b = 1 时求 u 在 v 上的正交投影',
                  body: (
                    <>
                      <p>此时 <M>{String.raw`\mathbf{u} = [3, 3, -1]^T,\; \mathbf{v} = [3, 1, 1]^T`}</M>：</p>
                      <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = 3(3) + 3(1) + (-1)(1) = 11, \qquad \mathbf{v}\cdot\mathbf{v} = 3^2 + 1^2 + 1^2 = 11`}</MathBlock>
                      <MathBlock>{String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}\mathbf{v} = \frac{11}{11}\begin{bmatrix}3\\1\\1\end{bmatrix} = \begin{bmatrix}3\\1\\1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(3) 当 a = 2, b = 1 时求单位向量',
                  body: (
                    <>
                      <p>此时 <M>{String.raw`\mathbf{u} = [2, 3, -1]^T,\; \mathbf{v} = [2, 1, 1]^T`}</M>：</p>
                      <MathBlock>{String.raw`\|\mathbf{u}\| = \sqrt{2^2 + 3^2 + (-1)^2} = \sqrt{14} \implies \hat{\mathbf{u}} = \frac{1}{\sqrt{14}}\begin{bmatrix}2\\3\\-1\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`\|\mathbf{v}\| = \sqrt{2^2 + 1^2 + 1^2} = \sqrt{6} \implies \hat{\mathbf{v}} = \frac{1}{\sqrt{6}}\begin{bmatrix}2\\1\\1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              验证 (1)：<M>{String.raw`[-1,3,2]\cdot[-1,1,-2] = 1 + 3 - 4 = 0`}</M>；验证 (2)：残差 <M>{String.raw`\mathbf{u} - \operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = [0, 2, -2]^T`}</M> 与 <M>{String.raw`\mathbf{v} = [3, 1, 1]^T`}</M> 点积为 <M>0 + 2 - 2 = 0</M>。
            </p>
          }
        />

        <ExerciseBox
          source="Assignment 1 · Q3"
          points="15 pts"
          title="Orthonormal basis and orthogonal matrices"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [5 pts]</strong> Show that <M>{String.raw`\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}`}</M> is an orthonormal basis of <M>{String.raw`\mathbb{R}^3`}</M>, where:</p>
              <MathBlock>{String.raw`\mathbf{u}_1 = \begin{bmatrix}\frac{2}{3}\\[2pt] \frac{1}{3}\\[2pt] \frac{2}{3}\end{bmatrix},\qquad \mathbf{u}_2 = \begin{bmatrix}\frac{1}{\sqrt{2}}\\[2pt] 0\\[2pt] -\frac{1}{\sqrt{2}}\end{bmatrix},\qquad \mathbf{u}_3 = \begin{bmatrix}\frac{1}{3\sqrt{2}}\\[2pt] -\frac{4}{3\sqrt{2}}\\[2pt] \frac{1}{3\sqrt{2}}\end{bmatrix}`}</MathBlock>
              <p><strong>(2) [5 pts]</strong> Let <M>{String.raw`\mathbf{x} = [1, 2, 3]^T`}</M>. Express <M>{String.raw`\mathbf{x}`}</M> as a linear combination of <M>{String.raw`\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}`}</M> and compute <M>{String.raw`\|\mathbf{x}\|`}</M>.</p>
              <p><strong>(3) [5 pts]</strong> Let <M>{String.raw`\mathbf{Q} = [\mathbf{u}_1\;\mathbf{u}_2\;\mathbf{u}_3]`}</M>. Show that <M>{String.raw`\mathbf{Q}`}</M> is orthogonal and hence <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>.</p>
            </div>
          }
          thinking={
            <p>
              (1) 证明「单位正交基」包含三个要点：3 个模长为 1、3 对内积为 0，以及「两两正交的非零向量必线性无关，且个数等于 <M>{String.raw`\dim(\mathbb{R}^3) = 3`}</M>，因此张成全空间」；(2) 直接应用单位正交基坐标公式 <M>{String.raw`c_i = \langle\mathbf{x}, \mathbf{u}_i\rangle`}</M>；(3) 直接按分块矩阵乘法展开 <M>{String.raw`\mathbf{Q}^T\mathbf{Q}`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 验证单位长度、两两正交与基条件',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\|\mathbf{u}_1\|^2 &= \frac{4+1+4}{9} = 1,\quad \|\mathbf{u}_2\|^2 = \frac{1+0+1}{2} = 1,\quad \|\mathbf{u}_3\|^2 = \frac{1+16+1}{18} = 1 \\[4pt]
\mathbf{u}_1\cdot\mathbf{u}_2 &= \frac{2}{3\sqrt{2}} + 0 - \frac{2}{3\sqrt{2}} = 0 \\
\mathbf{u}_1\cdot\mathbf{u}_3 &= \frac{2 - 4 + 2}{9\sqrt{2}} = 0 \\
\mathbf{u}_2\cdot\mathbf{u}_3 &= \frac{1 + 0 - 1}{6} = 0
\end{aligned}`}</MathBlock>
                      <p>
                        3 个非零向量两两正交，故必然线性无关；又因个数等于 <M>{String.raw`\dim(\mathbb{R}^3) = 3`}</M>，且各自模长为 1，因此 <M>{String.raw`\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}`}</M> 构成 <M>{String.raw`\mathbb{R}^3`}</M> 的单位正交基。
                      </p>
                    </>
                  ),
                },
                {
                  title: '(2) 用点积公式求线性组合系数与模长',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
c_1 &= \mathbf{x}\cdot\mathbf{u}_1 = 1\cdot\frac{2}{3} + 2\cdot\frac{1}{3} + 3\cdot\frac{2}{3} = \frac{10}{3} \\[4pt]
c_2 &= \mathbf{x}\cdot\mathbf{u}_2 = \frac{1 - 3}{\sqrt{2}} = -\sqrt{2} \\[4pt]
c_3 &= \mathbf{x}\cdot\mathbf{u}_3 = \frac{1 - 8 + 3}{3\sqrt{2}} = -\frac{4}{3\sqrt{2}} = -\frac{2\sqrt{2}}{3}
\end{aligned}`}</MathBlock>
                      <MathBlock>{String.raw`\mathbf{x} = \frac{10}{3}\mathbf{u}_1 - \sqrt{2}\,\mathbf{u}_2 - \frac{2\sqrt{2}}{3}\mathbf{u}_3, \qquad \|\mathbf{x}\| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{14}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(3) 证明 Q 为正交矩阵且 Q⁻¹ = Qᵀ',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{Q}^T\mathbf{Q} = \begin{bmatrix}\mathbf{u}_1^T\\ \mathbf{u}_2^T\\ \mathbf{u}_3^T\end{bmatrix}\begin{bmatrix}\mathbf{u}_1 & \mathbf{u}_2 & \mathbf{u}_3\end{bmatrix} = \begin{bmatrix}\mathbf{u}_1\cdot\mathbf{u}_1 & \mathbf{u}_1\cdot\mathbf{u}_2 & \mathbf{u}_1\cdot\mathbf{u}_3\\ \mathbf{u}_2\cdot\mathbf{u}_1 & \mathbf{u}_2\cdot\mathbf{u}_2 & \mathbf{u}_2\cdot\mathbf{u}_3\\ \mathbf{u}_3\cdot\mathbf{u}_1 & \mathbf{u}_3\cdot\mathbf{u}_2 & \mathbf{u}_3\cdot\mathbf{u}_3\end{bmatrix} = \begin{bmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix} = \mathbf{I}_3`}</MathBlock>
                      <p>
                        因为 <M>{String.raw`\mathbf{Q}`}</M> 是 <M>{String.raw`3\times 3`}</M> 方阵且满足 <M>{String.raw`\mathbf{Q}^T\mathbf{Q} = \mathbf{I}_3`}</M>，故 <M>{String.raw`\mathbf{Q}`}</M> 是正交矩阵，由逆矩阵唯一性立得 <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>帕塞瓦尔（Parseval）长度守恒验算：</strong>正交基下的坐标平方和必等于原向量长度平方：<M>{String.raw`c_1^2 + c_2^2 + c_3^2 = \frac{100}{9} + 2 + \frac{8}{9} = \frac{126}{9} = 14 = \|\mathbf{x}\|^2`}</M>，三个系数均准确。
            </p>
          }
        />

        <ConceptCheck
          question={
            <>
              在 Assignment 1 Q4(2) 中，待估变换矩阵 <M>{String.raw`\mathbf{P} = \begin{bmatrix}a & b\\ c & d\end{bmatrix}`}</M> 共有 4 个未知参数，为何不必构造 4×4 方程组，而是可以拆成两个共享同一张 3×2 矩阵 <M>{String.raw`\mathbf{A}`}</M> 的最小二乘问题？
            </>
          }
          options={[
            {
              id: 'decoupled',
              label: '因为 X_R = aX_W + bY_W 只依赖 (a, b)，Y_R = cX_W + dY_W 只依赖 (c, d)，两行残差平方和互不耦合',
              correct: true,
              feedback: '正确。总目标函数拆分为两项非负平方和，各自独立取最小即得整体最小，且共享同一设计矩阵 A，只需计算一次 (AᵀA)⁻¹。',
            },
            {
              id: 'rot-constraint',
              label: '因为题目强制要求 P 必须是严格正交旋转矩阵，所以 c = −b, d = a',
              feedback: '注意审题：Q4(2) 要求的是「best-fit linear map（最佳线性映射）」，不限制 P 为正交矩阵，4 个元素相互独立。',
            },
          ]}
        />

        <LeastSquaresA1Q4Demo />

        <ExerciseBox
          source="Assignment 1 · Q4 (2)"
          points="10 pts"
          title="用最小二乘拟合 2D 坐标系变换矩阵 P"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                Suppose <M>{String.raw`\theta`}</M> is imprecise; instead, estimate a best-fit linear map from three correspondences{' '}
                <M>{String.raw`(X_W, Y_W) \mapsto (X_R, Y_R)`}</M>:
                <M>{String.raw`(2,3)\mapsto(2,2),\; (4,5)\mapsto(3,5),\; (3,2)\mapsto(3,1)`}</M>.
              </p>
              <MathBlock>{String.raw`\begin{bmatrix}X_R\\ Y_R\end{bmatrix} = \underbrace{\begin{bmatrix}a & b\\ c & d\end{bmatrix}}_{\mathbf{P}}\begin{bmatrix}X_W\\ Y_W\end{bmatrix}`}</MathBlock>
              <p>Formulate and solve the least-squares problem to obtain <M>{String.raw`\mathbf{P}`}</M> that minimizes the sum of squared residuals.</p>
            </div>
          }
          thinking={
            <p>
              按行解耦：将 3 组世界坐标 <M>(2,3), (4,5), (3,2)</M> 逐行排成 3×2 设计矩阵 <M>{String.raw`\mathbf{A}`}</M>，目标观测拆为 <M>{String.raw`\mathbf{b}_x = [2,3,3]^T`}</M> 与 <M>{String.raw`\mathbf{b}_y = [2,5,1]^T`}</M>，求出一次 <M>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1}`}</M> 即可同时解出两行参数。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '将 3 组观测写成两个共享设计矩阵 A 的超定系统',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix},\qquad \mathbf{b}_x = \begin{bmatrix}2\\ 3\\ 3\end{bmatrix},\qquad \mathbf{b}_y = \begin{bmatrix}2\\ 5\\ 1\end{bmatrix}`}</MathBlock>
                      <p>总残差平方和写作两项独立之和：<M>{String.raw`\min_{a,b,c,d}\left(\left\|\mathbf{A}\begin{bmatrix}a\\b\end{bmatrix}-\mathbf{b}_x\right\|_2^2 + \left\|\mathbf{A}\begin{bmatrix}c\\d\end{bmatrix}-\mathbf{b}_y\right\|_2^2\right)`}</M>。</p>
                    </>
                  ),
                },
                {
                  title: '计算共享矩阵 AᵀA 及其逆矩阵',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{A}^T\mathbf{A} = \begin{bmatrix}2 & 4 & 3\\ 3 & 5 & 2\end{bmatrix}\begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix} = \begin{bmatrix}4+16+9 & 6+20+6\\ 6+20+6 & 9+25+4\end{bmatrix} = \begin{bmatrix}29 & 32\\ 32 & 38\end{bmatrix}`}</MathBlock>
                      <p>行列式 <M>{String.raw`\det(\mathbf{A}^T\mathbf{A}) = 29\times 38 - 32^2 = 1102 - 1024 = 78 \ne 0`}</M>（列满秩，存在唯一解）：</p>
                      <MathBlock>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '分别计算 Aᵀb_x、Aᵀb_y 并解正规方程',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{A}^T\mathbf{b}_x = \begin{bmatrix}2(2)+4(3)+3(3)\\ 3(2)+5(3)+2(3)\end{bmatrix} = \begin{bmatrix}25\\ 27\end{bmatrix}, \qquad \mathbf{A}^T\mathbf{b}_y = \begin{bmatrix}2(2)+4(5)+3(1)\\ 3(2)+5(5)+2(1)\end{bmatrix} = \begin{bmatrix}27\\ 33\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`\begin{bmatrix}\hat{a}\\ \hat{b}\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}\begin{bmatrix}25\\ 27\end{bmatrix} = \frac{1}{78}\begin{bmatrix}950 - 864\\ -800 + 783\end{bmatrix} = \frac{1}{78}\begin{bmatrix}86\\ -17\end{bmatrix} = \begin{bmatrix}\frac{43}{39}\\[4pt] -\frac{17}{78}\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`\begin{bmatrix}\hat{c}\\ \hat{d}\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}\begin{bmatrix}27\\ 33\end{bmatrix} = \frac{1}{78}\begin{bmatrix}1026 - 1056\\ -864 + 957\end{bmatrix} = \frac{1}{78}\begin{bmatrix}-30\\ 93\end{bmatrix} = \begin{bmatrix}-\frac{5}{13}\\[4pt] \frac{31}{26}\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '组装最优变换矩阵 P̂',
                  body: (
                    <MathBlock>{String.raw`\hat{\mathbf{P}} = \begin{bmatrix}\frac{43}{39} & -\frac{17}{78} \\[6pt] -\frac{5}{13} & \frac{31}{26}\end{bmatrix} \approx \begin{bmatrix}1.1026 & -0.2179 \\ -0.3846 & 1.1923\end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <>
              <p>
                <strong>计算器核验：</strong>输入 <code>MatA = [[2,3],[4,5],[3,2]]</code> 与 <code>MatB = [[2,2],[3,5],[3,1]]</code>，一次计算 <code>(Trn(MatA)×MatA)⁻¹ × Trn(MatA) × MatB</code> 即可直接得出 <M>{String.raw`\hat{\mathbf{P}}^T`}</M> 的全部 4 个数值。
              </p>
              <p>
                总残差平方和 <M>{String.raw`\mathrm{SSE} = \frac{53}{39} \approx 1.3590`}</M>，且 <M>{String.raw`\mathbf{A}^T\mathbf{r}_x = \mathbf{0},\; \mathbf{A}^T\mathbf{r}_y = \mathbf{0}`}</M> 严格成立。
              </p>
            </>
          }
        />

        <CompareDuo
          leftLabel="Assignment 1 进度小结"
          rightLabel="下一章衔接"
          left={
            <p>
              前 3 章已完整覆盖 <strong>Assignment 1 的 Q1 (10分)、Q2 (15分)、Q3 (15分) 与 Q4 (20分)</strong>，合计 60 分。
            </p>
          }
          right={
            <p>
              剩余 Q5 (40分) 涉及对称矩阵谱分解、奇异值分解（SVD）与伪逆，将在<strong>第 4 章 · 矩阵分解与 SVD</strong>中完整推导。
            </p>
          }
        />

        <ReferenceVideos codes={['D1_08', 'D1_12', 'D1_13', 'D1_14', 'D1_16', 'L3']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
