import * as React from 'react';
import {
  BlogArticleShell,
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
import {
  LeastSquaresA1Q4Demo,
  NormShapeExplorer,
  ProjectionGramSchmidtDemo,
} from '@/src/components/demos/Chapter3Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch3-norm', num: '01–02', title: '范数、转置与内积', role: '度量长度角度' },
  { id: 'ch3-proj', num: '03', title: '正交投影与正交基', role: '垂线最短原理' },
  { id: 'ch3-gs', num: '04', title: 'Gram–Schmidt 正交化', role: '构造标准基' },
  { id: 'ch3-ls', num: '05–06', title: '最小二乘与 A1 实战', role: '求解超定系统' },
];

const TOC: TocHeading[] = [
  { id: 'ch3-norm', num: '01', title: '范数、单位化与距离' },
  { id: 'ch3-inner', num: '02', title: '矩阵转置、点积与一般内积空间' },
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
      subtitle="零基础完全自洽版：从勾股定理量长度、矩阵转置 Aᵀ 怎么翻页、列空间 CS(A) 到底长什么样讲起，配齐经典几何示意图，一步不跳地打通 Assignment 1 的 Q2、Q3 与 Q4(2)（共 40 分）。"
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
        bridge="第 2 章里我们只用到了向量的加法和缩放，还量不了“多长”和“几度角”。本章先借中学勾股定理引入度量长度的工具——范数。"
      >
        <PrereqBox title="前置补课：从勾股定理到高维向量的“长度”">
          <p>
            在平面上，从原点走到 <M>(3, 4)</M> 形成一个两直角边为 3 和 4 的直角三角形。由初中勾股定理，斜边长度是 <M>{String.raw`\sqrt{3^2 + 4^2} = \sqrt{25} = 5`}</M>。
            推广到三维向量 <M>[x_1, x_2, x_3]^T</M>，直线长度自然就是 <M>{String.raw`\sqrt{x_1^2 + x_2^2 + x_3^2}`}</M>——这就是最常用的 <strong><M>L_2</M> 欧氏范数</strong>。
          </p>
          <p>
            而在不同工程场景中，人们还会用另外两把尺子：只能横竖走的街区距离 <strong><M>L_1</M>（绝对值相加：<M>|3|+|4|=7</M>）</strong>，以及看最大单轴位移的 <strong><M>{String.raw`L_\infty`}</M>（取最大绝对值：<M>{String.raw`\max(3, 4)=4`}</M>）</strong>。
          </p>
        </PrereqBox>

        <ConceptCard
          term="范数、单位化与距离"
          english="Norm, Normalization & Distance (L3P1 P5–P7)"
        >
          <p>
            任何满足三条常识规则的长度函数 <M>{String.raw`\|\mathbf{x}\|`}</M> 都叫<strong>范数</strong>：① 非负且仅零向量长度为 0；② 缩放 <M>{String.raw`\|\alpha\mathbf{x}\| = |\alpha|\,\|\mathbf{x}\|`}</M>；③ 三角不等式 <M>{String.raw`\|\mathbf{x}+\mathbf{y}\| \le \|\mathbf{x}\| + \|\mathbf{y}\|`}</M>（两边之和大于等于第三边）。
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>单位化（Normalization）：</strong>把非零向量除以自己的长度，得到方向不变、长度恰好为 1 的单位向量：<M>{String.raw`\hat{\mathbf{u}} = \frac{\mathbf{v}}{\|\mathbf{v}\|}`}</M>（例如 <M>[3, 4]^T</M> 除以 5 得 <M>{String.raw`[\frac{3}{5}, \frac{4}{5}]^T`}</M>）。
            </li>
            <li>
              <strong>两点距离：</strong>两向量终点之间的距离等于它们差向量的长度：<M>{String.raw`d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\|`}</M>。
            </li>
          </ul>
        </ConceptCard>

        <NormShapeExplorer />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch3-inner"
        num="02"
        title="矩阵转置、点积与一般内积空间"
        bridge="会量长度后，接下来需要量两根箭头之间的「夹角」和「是否成 90° 垂直」。在讲点积与后续正规方程之前，顺手把矩阵转置 Aᵀ 彻底讲清楚。"
      >
        <PrereqBox title="前置补课：什么是矩阵转置 Aᵀ？为什么点积 u·v 可以写成 uᵀv？">
          <p>
            <strong>矩阵转置（Transpose, <M>{String.raw`\mathbf{A}^T`}</M>）</strong>只有一个动作：<strong>把原矩阵的第 1 行变成第 1 列、第 2 行变成第 2 列（行列互换）</strong>：
          </p>
          <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix}1 & 2 & 3\\ 4 & 5 & 6\end{bmatrix}_{2\times 3} \implies \mathbf{A}^T = \begin{bmatrix}1 & 4\\ 2 & 5\\ 3 & 6\end{bmatrix}_{3\times 2}`}</MathBlock>
          <p>
            特别地，把一根竖着的列向量 <M>{String.raw`\mathbf{u} = \begin{bmatrix}u_1\\ u_2\\ u_3\end{bmatrix}`}</M> 转置，它就躺平变成横排 <M>{String.raw`\mathbf{u}^T = \begin{bmatrix}u_1 & u_2 & u_3\end{bmatrix}`}</M>。按第 2 章学过的「行 × 列」矩阵乘法，把它和另一根列向量 <M>{String.raw`\mathbf{v}`}</M> 相乘：
          </p>
          <MathBlock>{String.raw`\mathbf{u}^T\mathbf{v} = \begin{bmatrix}u_1 & u_2 & u_3\end{bmatrix}\begin{bmatrix}v_1\\ v_2\\ v_3\end{bmatrix} = u_1v_1 + u_2v_2 + u_3v_3 = \mathbf{u}\cdot\mathbf{v}`}</MathBlock>
          <p>
            记住这个恒等式！后面你看到 <M>{String.raw`\mathbf{Q}^T\mathbf{Q}`}</M> 或 <M>{String.raw`\mathbf{A}^T\mathbf{r}`}</M> 时，立刻就明白：<strong>左乘一个转置矩阵，本质上就是把每一列都和右边向量批量做点积！</strong>
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch3_inner_cos.png"
          alt="向量点积与夹角余弦的关系图"
          title="图 3-1 · 点积的几何意义：把“坐标乘加”与“夹角 θ”联系在一起"
          maxWidth={340}
          caption={
            <>
              在实数空间中，<M>{String.raw`\mathbf{x}\cdot\mathbf{y} = \|\mathbf{x}\|\,\|\mathbf{y}\|\cos\theta`}</M>。当两根箭头垂直（<M>{String.raw`\theta = 90^\circ`}</M>）时，<M>{String.raw`\cos 90^\circ = 0`}</M>，因此点积精确等于 0；夹角为锐角时点积为正，钝角时为负（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <ConceptCard
          term="点积三大定理与一般内积"
          english="Dot Product & General Inner Product Space"
        >
          <ul className="qi-arrow-list">
            <li><strong>正交判定：</strong><M>{String.raw`\mathbf{u} \perp \mathbf{v} \iff \mathbf{u}\cdot\mathbf{v} = 0`}</M>。</li>
            <li><strong>柯西–施瓦茨不等式：</strong><M>{String.raw`|\langle\mathbf{u},\mathbf{v}\rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`}</M>（因为 <M>{String.raw`|\cos\theta| \le 1`}</M>）。</li>
            <li><strong>勾股定理：</strong><M>{String.raw`\mathbf{u} \perp \mathbf{v} \iff \|\mathbf{u}+\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`}</M>。</li>
          </ul>
          <p>
            把点积抽象推广：任何满足 ① 对称性 <M>{String.raw`\langle\mathbf{u},\mathbf{v}\rangle = \langle\mathbf{v},\mathbf{u}\rangle`}</M>、② 加法线性、③ 数乘线性、④ <strong>正定性</strong>（<M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle \ge 0`}</M> 且仅 <M>{String.raw`\mathbf{v}=\mathbf{0}`}</M> 取 0）的二元函数都叫<strong>内积</strong>。对加权形式 <M>{String.raw`\sum c_i u_i v_i`}</M>，<strong>所有权重 <M>{String.raw`c_i > 0`}</M></strong> 是它成为合法内积的充要条件。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 3 Part 1 · P15 & P28–32 例题合集"
          title="点积展开 & 加权内积合法性判定"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [P15]</strong> Given <M>{String.raw`\mathbf{u}\cdot\mathbf{u}=10,\; \mathbf{u}\cdot\mathbf{v}=-5,\; \mathbf{v}\cdot\mathbf{v}=23`}</M>, find <M>{String.raw`(\mathbf{u}+2\mathbf{v})\cdot(3\mathbf{u}+\mathbf{v})`}</M>.</p>
              <p><strong>(2) [P28–32]</strong> Is <M>{String.raw`\langle\mathbf{u},\mathbf{v}\rangle = u_1v_1 + 2u_2v_2`}</M> an inner product on <M>{String.raw`\mathbb{R}^2`}</M>? What about <M>{String.raw`u_1v_1 - 2u_2v_2 + u_3v_3`}</M> on <M>{String.raw`\mathbb{R}^3`}</M>?</p>
            </div>
          }
          thinking={
            <p>
              (1) 像普通多项式乘法逐项展开，再把 <M>{String.raw`\mathbf{v}\cdot\mathbf{u}`}</M> 合并成 <M>{String.raw`\mathbf{u}\cdot\mathbf{v}`}</M>；(2) 只要发现负权重，随手举一个具体向量让 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle < 0`}</M> 就能证明它违反正定性。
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
                  title: '检验两个加权表达式',
                  body: (
                    <>
                      <p>• <M>{String.raw`u_1v_1 + 2u_2v_2`}</M>：满足对称、双线性，且 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle = v_1^2 + 2v_2^2 \ge 0`}</M>（仅当 <M>v_1=v_2=0</M> 取 0）→ <strong>是合法内积</strong>。</p>
                      <p>• <M>{String.raw`u_1v_1 - 2u_2v_2 + u_3v_3`}</M>：取反例 <M>{String.raw`\mathbf{v} = (1, 2, 1)`}</M>，得 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle = 1^2 - 2(2^2) + 1^2 = -6 < 0`}</M> → <strong>不是内积</strong>。</p>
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
        bridge="有了垂直（点积 = 0）工具后，我们来解决几何逼近的核心问题：如何把一根向量拆成「沿着目标方向的影子（投影）」和「垂直误差」两部分？"
      >
        <VisualFigure
          src="images/math/ch3_proj_rej.png"
          alt="向量正交投影与垂直残差分解示意图"
          title="图 3-2 · 正交分解：任意向量 a = 投影分量 a₁ + 垂直误差分量 a₂"
          maxWidth={310}
          caption={
            <>
              将向量 <M>{String.raw`\mathbf{a}`}</M> 垂直投射到向量 <M>{String.raw`\mathbf{b}`}</M> 所在直线上：绿色 <M>{String.raw`\mathbf{a}_1`}</M> 就是正交投影 <M>{String.raw`\operatorname{proj}_{\mathbf{b}}(\mathbf{a})`}</M>，红色 <M>{String.raw`\mathbf{a}_2 = \mathbf{a} - \mathbf{a}_1`}</M> 与 <M>{String.raw`\mathbf{b}`}</M> 严格成 <M>{String.raw`90^\circ`}</M>。由中学“垂线段最短”，<M>{String.raw`\mathbf{a}_1`}</M> 是直线 <M>{String.raw`\mathbf{b}`}</M> 上离 <M>{String.raw`\mathbf{a}`}</M> 最近的点（图源：Wikimedia Commons, CC BY-SA 4.0）。
            </>
          }
        />

        <Prose>
          <p>
            <strong>投影公式是怎么推出来的（一步看懂，不用死背）：</strong>
            设向量 <M>{String.raw`\mathbf{u}`}</M> 在 <M>{String.raw`\mathbf{v}`}</M> 上的投影是 <M>{String.raw`\mathbf{v}`}</M> 的某个倍数 <M>{String.raw`a\mathbf{v}`}</M>。由图 3-2，误差向量 <M>{String.raw`\mathbf{e} = \mathbf{u} - a\mathbf{v}`}</M> 必须垂直于 <M>{String.raw`\mathbf{v}`}</M>，即点积等于 0：
          </p>
          <MathBlock>{String.raw`\langle \mathbf{u} - a\mathbf{v},\; \mathbf{v}\rangle = 0 \implies \langle \mathbf{u}, \mathbf{v}\rangle - a\langle \mathbf{v}, \mathbf{v}\rangle = 0 \implies a = \frac{\langle \mathbf{u}, \mathbf{v}\rangle}{\langle \mathbf{v}, \mathbf{v}\rangle}`}</MathBlock>
          <p>
            <strong>为什么单位正交基可以免解方程组？</strong>
            假设 <M>{String.raw`\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}`}</M> 两两垂直且长度为 1（<M>{String.raw`\mathbf{u}_i\cdot\mathbf{u}_i=1`}</M>，<M>{String.raw`\mathbf{u}_i\cdot\mathbf{u}_j=0`}</M>）。把待求展开式 <M>{String.raw`\mathbf{w} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3`}</M> 两边同时与 <M>{String.raw`\mathbf{u}_1`}</M> 做点积：
          </p>
          <MathBlock>{String.raw`\mathbf{w}\cdot\mathbf{u}_1 = c_1\underbrace{(\mathbf{u}_1\cdot\mathbf{u}_1)}_{=1} + c_2\underbrace{(\mathbf{u}_2\cdot\mathbf{u}_1)}_{=0} + c_3\underbrace{(\mathbf{u}_3\cdot\mathbf{u}_1)}_{=0} = c_1`}</MathBlock>
          <p>其余项全部因为垂直自动消成了 0！因此每个坐标系数直接就是一次点积 <M>{String.raw`c_i = \langle\mathbf{w}, \mathbf{u}_i\rangle`}</M>。</p>
        </Prose>

        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 540 184" className="h-auto w-full" role="img" aria-label="子空间正交投影与直和分解几何图">
              <polygon
                points="46,154 190,104 476,104 332,154"
                fill="var(--qi-k-chat)"
                fillOpacity="0.06"
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
              <text x="86" y="146" fontSize="11" fontWeight="600" fill="var(--qi-muted)">子空间 S</text>

              <circle cx="188" cy="134" r="3.5" fill="var(--qi-ink)" />
              <text x="174" y="147" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">0</text>

              <line x1="188" y1="134" x2="342" y2="32" stroke="var(--qi-ink)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="342" cy="32" r="4.5" fill="var(--qi-ink)" />
              <text x="252" y="72" fontSize="12" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">v</text>

              <line x1="188" y1="134" x2="342" y2="118" stroke="var(--qi-k-chat)" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="342" cy="118" r="4.2" fill="var(--qi-k-chat)" />
              <text x="272" y="144" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">proj_S(v) ∈ S</text>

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
          note={
            <>
              推广到子空间 <M>S</M>：只要 <M>{String.raw`\{\mathbf{w}_1, \dots, \mathbf{w}_t\}`}</M> 是 <M>S</M> 的正交基，子空间投影就直接等于在各基向量上投影之和，且残差 <M>{String.raw`\mathbf{v}-\operatorname{proj}_S(\mathbf{v}) \in S^\perp`}</M>，满足直和分解 <M>{String.raw`V = S \oplus S^\perp`}</M>。
            </>
          }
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
              第 (3) 问先确认 <M>{String.raw`\mathbf{w}_1\cdot\mathbf{w}_2 = 0(2)+3(0)+1(0)=0`}</M>（已正交，但长度不是 1），所以分别套用带分母的投影公式再相加即可。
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
                  title: '(2) 单位正交基下直接 3 次点积求坐标',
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
              <strong>原课件笔误校对：</strong>L3P2 P24 原稿第 3 个分量误印为 <M>{String.raw`\frac{3}{3}`}</M>，实际 <M>{String.raw`\frac{6}{10}\times 1 = \frac{3}{5}`}</M>。验算残差 <M>{String.raw`\mathbf{e} = (0, -\frac{4}{5}, \frac{12}{5})`}</M> 与 <M>{String.raw`\mathbf{w}_1=(0,3,1)`}</M> 点积为 <M>{String.raw`-\frac{12}{5}+\frac{12}{5}=0`}</M>，验证无误。
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch3-gs"
        num="04"
        title="Gram–Schmidt 正交化"
        bridge="单位正交基这么好用，但如果题目只给了一组歪斜的普通基怎么办？Gram–Schmidt 过程利用刚才图 3-2 的思想，一步步把斜基转化为单位正交基。"
      >
        <VisualFigure
          src="images/math/ch3_gram_schmidt.png"
          alt="Gram-Schmidt 正交化二维几何过程图"
          title="图 3-3 · Gram–Schmidt 几何原理：减去斜向量在基准上的投影，剩下的就是垂直分量"
          maxWidth={400}
          caption={
            <>
              给定斜交基 <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2\}`}</M>：① 先保留 <M>{String.raw`\mathbf{u}_1 = \mathbf{v}_1`}</M>；② 把 <M>{String.raw`\mathbf{v}_2`}</M> 减掉它在 <M>{String.raw`\mathbf{u}_1`}</M> 上的投影 <M>{String.raw`\operatorname{proj}_{\mathbf{u}_1}\mathbf{v}_2`}</M>，剩下的 <M>{String.raw`\mathbf{u}_2`}</M> 必然垂直于 <M>{String.raw`\mathbf{u}_1`}</M>；③ 最后把 <M>{String.raw`\mathbf{u}_1, \mathbf{u}_2`}</M> 各自除以长度，得到单位正交基 <M>{String.raw`\{\mathbf{e}_1, \mathbf{e}_2\}`}</M>（图源：Wikimedia Commons, Public Domain）。
            </>
          }
        />

        <ConceptCard term="Gram–Schmidt 两步手算流程" english="Gram–Schmidt Process">
          <p>
            手算强烈建议<strong>先全部正交（保留干净分数，不带根号），最后一步再统一除以模长归一化</strong>：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 \\
\mathbf{w}_2 &= \mathbf{v}_2 - \operatorname{proj}_{\mathbf{w}_1}(\mathbf{v}_2) \\
\mathbf{w}_3 &= \mathbf{v}_3 - \operatorname{proj}_{\mathbf{w}_1}(\mathbf{v}_3) - \operatorname{proj}_{\mathbf{w}_2}(\mathbf{v}_3), \qquad \hat{\mathbf{u}}_i = \frac{\mathbf{w}_i}{\|\mathbf{w}_i\|}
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
              按顺序逐个算出 <M>{String.raw`\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3`}</M>，每算完一个都立刻心算与前面向量的点积是否为 0，确认无误后再统一归一化。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '构造正交向量组 {w₁, w₂, w₃}',
                  body: (
                    <>
                      <p>① 固定第一根：<M>{String.raw`\mathbf{w}_1 = (1, 1, 0)`}</M>，<M>{String.raw`\mathbf{w}_1\cdot\mathbf{w}_1 = 1^2 + 1^2 + 0^2 = 2`}</M>。</p>
                      <p>② 计算 <M>{String.raw`\mathbf{w}_2`}</M>：因为 <M>{String.raw`\mathbf{v}_2\cdot\mathbf{w}_1 = 1(1) + 2(1) + 0 = 3`}</M>，故：</p>
                      <MathBlock>{String.raw`\mathbf{w}_2 = (1, 2, 0) - \frac{3}{2}(1, 1, 0) = \left(1 - \frac{3}{2},\; 2 - \frac{3}{2},\; 0\right) = \left(-\frac{1}{2},\; \frac{1}{2},\; 0\right)`}</MathBlock>
                      <p>③ 计算 <M>{String.raw`\mathbf{w}_3`}</M>：先算 <M>{String.raw`\mathbf{w}_2\cdot\mathbf{w}_2 = (-\frac{1}{2})^2+(\frac{1}{2})^2 = \frac{1}{2}`}</M>，<M>{String.raw`\mathbf{v}_3\cdot\mathbf{w}_1 = 1`}</M>，<M>{String.raw`\mathbf{v}_3\cdot\mathbf{w}_2 = \frac{1}{2}`}</M>：</p>
                      <MathBlock>{String.raw`\mathbf{w}_3 = (0, 1, 2) - \frac{1}{2}(1, 1, 0) - \frac{1/2}{1/2}\!\left(-\frac{1}{2},\; \frac{1}{2},\; 0\right) = \left(-\frac{1}{2}+\frac{1}{2},\; 1-\frac{1}{2}-\frac{1}{2},\; 2\right) = (0, 0, 2)`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '分别除以模长完成单位化',
                  body: (
                    <>
                      <p>
                        模长为 <M>{String.raw`\|\mathbf{w}_1\| = \sqrt{2}`}</M>、<M>{String.raw`\|\mathbf{w}_2\| = \sqrt{\frac{1}{2}} = \frac{1}{\sqrt{2}}`}</M>、<M>{String.raw`\|\mathbf{w}_3\| = 2`}</M>（除以 <M>{String.raw`\frac{1}{\sqrt{2}}`}</M> 等价于乘以 <M>{String.raw`\sqrt{2}`}</M>，因此 <M>{String.raw`-\frac{1}{2}\times\sqrt{2} = -\frac{1}{\sqrt{2}}`}</M>）：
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
              <strong>心算验算：</strong>三根向量两两内积均为 0，各自模长平方和全为 1，符合单位正交基定义。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch3-ls"
        num="05"
        title="最小二乘法与正规方程"
        bridge="现在把“垂线段最短（正交投影）”直接用来解决工程里最常见的数据拟合难题：当观测方程比未知数还多、方程组根本无解时，怎么找到误差最小的近似解？"
      >
        <PrereqBox title="前置补课：什么是“超定方程组”？什么是“列空间 CS(A)”？">
          <p>
            假设你想用一条直线 <M>y = c_0 + c_1 t</M>（只有 <strong>2 个未知数</strong> <M>c_0, c_1</M>）去穿过 <strong>3 个不在一条直线上的点</strong> <M>(1, 0), (2, 1), (3, 3)</M>，列出来的方程组有 3 个方程：
          </p>
          <MathBlock>{String.raw`\begin{cases} c_0 + 1\cdot c_1 = 0 \\ c_0 + 2\cdot c_1 = 1 \\ c_0 + 3\cdot c_1 = 3 \end{cases} \iff \underbrace{\begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}}_{\mathbf{A}}\begin{bmatrix}c_0\\ c_1\end{bmatrix} = \underbrace{\begin{bmatrix}0\\ 1\\ 3\end{bmatrix}}_{\mathbf{b}}`}</MathBlock>
          <p>
            前两式相减得 <M>c_1 = 1</M>，后两式相减却得 <M>c_1 = 2</M>——方程互相矛盾、<strong>无精确解</strong>！这种「方程数 &gt; 未知数个数」的系统叫<strong>超定方程组</strong>。
          </p>
          <p>
            把矩阵乘法按列拆开：<M>{String.raw`\mathbf{A}\mathbf{x} = c_0\begin{bmatrix}1\\1\\1\end{bmatrix} + c_1\begin{bmatrix}1\\2\\3\end{bmatrix}`}</M>。无论怎么选 <M>(c_0, c_1)</M>，<M>{String.raw`\mathbf{A}\mathbf{x}`}</M> 永远只能落在这两根列向量张成的二维平面——即<strong>列空间 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M></strong>里；而带噪观测 <M>{String.raw`\mathbf{b}`}</M> 飘在这个平面之外！
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch3_least_squares.png"
          alt="线性最小二乘拟合直线与竖直残差示意图"
          title="图 3-4 · 最小二乘法的直观含义：让所有数据点到拟合直线的竖直误差平方和最小"
          maxWidth={300}
          caption={
            <>
              红点是带噪观测数据，蓝色直线是拟合模型，绿色竖线段就是每个点的残差 <M>{String.raw`r_i = b_i - (\mathbf{A}\hat{\mathbf{x}})_i`}</M>。最小二乘法寻找让所有绿线段平方和 <M>{String.raw`\|\mathbf{b}-\mathbf{A}\hat{\mathbf{x}}\|_2^2`}</M> 最小的参数（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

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
          title="正规方程与最小二乘唯一解（由垂线正交直接导出）"
          formula={String.raw`\mathbf{A}^T(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}) = \mathbf{0} \iff \mathbf{A}^T\mathbf{A}\hat{\mathbf{x}} = \mathbf{A}^T\mathbf{b} \;\xRightarrow{\mathbf{A} \text{ 列满秩}}\; \hat{\mathbf{x}} = (\mathbf{A}^T\mathbf{A})^{-1}\mathbf{A}^T\mathbf{b}`}
          note={
            <>
              回顾第 02 节的转置意义：<M>{String.raw`\mathbf{A}^T\mathbf{r} = \mathbf{0}`}</M> 恰好表示残差 <M>{String.raw`\mathbf{r}`}</M> 与 <M>{String.raw`\mathbf{A}`}</M> 的每一列点积均为 0（即垂线段最短！）。两边同时左乘 <M>{String.raw`\mathbf{A}^T`}</M> 后，长方形矩阵变成可逆方阵 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M>，直接套 2×2 求逆即可得唯一最优解。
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
              就是上面前置补课的 3 点直线拟合例题！按固定三步走：先算 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M>、再算 <M>{String.raw`\mathbf{A}^T\mathbf{b}`}</M>、最后用 2×2 逆矩阵解出 <M>{String.raw`\hat{\mathbf{x}}`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '计算 AᵀA 与 Aᵀb',
                  body: (
                    <MathBlock>{String.raw`\mathbf{A}^T\mathbf{A} = \begin{bmatrix}1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}\begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix} = \begin{bmatrix}3 & 6\\ 6 & 14\end{bmatrix}, \qquad \mathbf{A}^T\mathbf{b} = \begin{bmatrix}1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}\begin{bmatrix}0\\1\\3\end{bmatrix} = \begin{bmatrix}4\\ 11\end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '解 2×2 正规方程得 x̂',
                  body: (
                    <>
                      <p>行列式 <M>{String.raw`\det(\mathbf{A}^T\mathbf{A}) = 3(14) - 6^2 = 42 - 36 = 6 \ne 0`}</M>：</p>
                      <MathBlock>{String.raw`\hat{\mathbf{x}} = \frac{1}{6}\begin{bmatrix}14 & -6\\ -6 & 3\end{bmatrix}\begin{bmatrix}4\\11\end{bmatrix} = \frac{1}{6}\begin{bmatrix}56 - 66\\ -24 + 33\end{bmatrix} = \frac{1}{6}\begin{bmatrix}-10\\ 9\end{bmatrix} = \begin{bmatrix}-\frac{5}{3}\\[4pt] \frac{3}{2}\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '求列空间正交投影 Ax̂',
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
        bridge="以下三道作业真题合计 40 分，每一步均从最基础的标量展开写起，确保零基础也能顺畅独立完成。"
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
              (1) 正交即点积为 0，代入 <M>a = b + 1</M> 后 <M>b^2</M> 自动抵消；(2) 套用投影公式，分母和乘数都是底座向量 <M>{String.raw`\mathbf{v}`}</M>；(3) 分别除以各自欧氏长度。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 列点积等于 0 方程求 a, b',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = a\cdot a + 3\cdot 1 + (-b)\cdot b = a^2 - b^2 + 3 = 0`}</MathBlock>
                      <p>将 <M>a = b + 1</M> 代入并展开 <M>(b+1)^2 = b^2 + 2b + 1</M>：</p>
                      <MathBlock>{String.raw`\begin{aligned}
(b + 1)^2 - b^2 + 3 &= (b^2 + 2b + 1) - b^2 + 3 = 2b + 4 = 0 \\
&\implies b = -2,\qquad a = b + 1 = -1
\end{aligned}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(2) 当 a = 3, b = 1 时求 u 在 v 上的投影',
                  body: (
                    <>
                      <p>代入得 <M>{String.raw`\mathbf{u} = [3, 3, -1]^T,\; \mathbf{v} = [3, 1, 1]^T`}</M>：</p>
                      <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = 3(3) + 3(1) + (-1)(1) = 11, \qquad \mathbf{v}\cdot\mathbf{v} = 3^2 + 1^2 + 1^2 = 11`}</MathBlock>
                      <MathBlock>{String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}\mathbf{v} = \frac{11}{11}\begin{bmatrix}3\\1\\1\end{bmatrix} = \begin{bmatrix}3\\1\\1\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(3) 当 a = 2, b = 1 时求单位向量',
                  body: (
                    <>
                      <p>代入得 <M>{String.raw`\mathbf{u} = [2, 3, -1]^T,\; \mathbf{v} = [2, 1, 1]^T`}</M>：</p>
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
              验证 (1)：<M>{String.raw`[-1,3,2]\cdot[-1,1,-2] = 1 + 3 - 4 = 0`}</M>；验证 (2)：残差 <M>{String.raw`[0,2,-2]^T \cdot [3,1,1]^T = 0`}</M>。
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
              (1) 验模长为 1 + 验两两正交 + 补一句「3 个两两正交的非零向量必线性无关且个数等于 <M>{String.raw`\dim(\mathbb{R}^3)=3`}</M>，故构成基」；(2) 用第 03 节公式 <M>{String.raw`c_i = \mathbf{x}\cdot\mathbf{u}_i`}</M>；(3) 用第 02 节转置规则展开 <M>{String.raw`\mathbf{Q}^T\mathbf{Q}`}</M>——其第 <M>(i, j)</M> 个元素恰好就是 <M>{String.raw`\mathbf{u}_i\cdot\mathbf{u}_j`}</M>！
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 验证各自长度为 1 且两两正交',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\|\mathbf{u}_1\|^2 &= \frac{4+1+4}{9} = 1,\quad \|\mathbf{u}_2\|^2 = \frac{1+0+1}{2} = 1,\quad \|\mathbf{u}_3\|^2 = \frac{1+16+1}{18} = 1 \\[4pt]
\mathbf{u}_1\cdot\mathbf{u}_2 &= \frac{2}{3\sqrt{2}} + 0 - \frac{2}{3\sqrt{2}} = 0 \\
\mathbf{u}_1\cdot\mathbf{u}_3 &= \frac{2 - 4 + 2}{9\sqrt{2}} = 0 \\
\mathbf{u}_2\cdot\mathbf{u}_3 &= \frac{1 + 0 - 1}{6} = 0
\end{aligned}`}</MathBlock>
                      <p>
                        3 个非零向量两两正交故必然线性无关；又因个数等于 <M>{String.raw`\dim(\mathbb{R}^3) = 3`}</M> 且各长度为 1，因此构成 <M>{String.raw`\mathbb{R}^3`}</M> 的单位正交基。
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
c_2 &= \mathbf{x}\cdot\mathbf{u}_2 = \frac{1 - 3}{\sqrt{2}} = -\frac{2}{\sqrt{2}} = -\sqrt{2} \\[4pt]
c_3 &= \mathbf{x}\cdot\mathbf{u}_3 = \frac{1 - 8 + 3}{3\sqrt{2}} = -\frac{4}{3\sqrt{2}} = -\frac{2\sqrt{2}}{3}
\end{aligned}`}</MathBlock>
                      <MathBlock>{String.raw`\mathbf{x} = \frac{10}{3}\mathbf{u}_1 - \sqrt{2}\,\mathbf{u}_2 - \frac{2\sqrt{2}}{3}\mathbf{u}_3, \qquad \|\mathbf{x}\| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{14}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(3) 展开 QᵀQ = I₃ 证明正交矩阵',
                  body: (
                    <>
                      <p>
                        <M>{String.raw`\mathbf{Q}^T`}</M> 的 3 行就是躺平后的 <M>{String.raw`\mathbf{u}_1^T, \mathbf{u}_2^T, \mathbf{u}_3^T`}</M>，与 <M>{String.raw`\mathbf{Q}`}</M> 的 3 列按「行 × 列」相乘，9 个位置正好是 9 个点积：
                      </p>
                      <MathBlock>{String.raw`\mathbf{Q}^T\mathbf{Q} = \begin{bmatrix}\mathbf{u}_1^T\\ \mathbf{u}_2^T\\ \mathbf{u}_3^T\end{bmatrix}\begin{bmatrix}\mathbf{u}_1 & \mathbf{u}_2 & \mathbf{u}_3\end{bmatrix} = \begin{bmatrix}\mathbf{u}_1\cdot\mathbf{u}_1 & \mathbf{u}_1\cdot\mathbf{u}_2 & \mathbf{u}_1\cdot\mathbf{u}_3\\ \mathbf{u}_2\cdot\mathbf{u}_1 & \mathbf{u}_2\cdot\mathbf{u}_2 & \mathbf{u}_2\cdot\mathbf{u}_3\\ \mathbf{u}_3\cdot\mathbf{u}_1 & \mathbf{u}_3\cdot\mathbf{u}_2 & \mathbf{u}_3\cdot\mathbf{u}_3\end{bmatrix} = \begin{bmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix} = \mathbf{I}_3`}</MathBlock>
                      <p>
                        方阵满足 <M>{String.raw`\mathbf{Q}^T\mathbf{Q} = \mathbf{I}_3`}</M>，故 <M>{String.raw`\mathbf{Q}`}</M> 为正交矩阵，由逆矩阵唯一性立得 <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>帕塞瓦尔（Parseval）长度守恒验算：</strong><M>{String.raw`c_1^2 + c_2^2 + c_3^2 = \frac{100}{9} + 2 + \frac{8}{9} = \frac{126}{9} = 14 = \|\mathbf{x}\|^2`}</M>，三个系数均准确。
            </p>
          }
        />

        <PrereqBox title="A1 Q4(2) 拆题铺垫：怎样把 2×2 未知矩阵拆成熟悉的超定方程组？">
          <p>
            把矩阵乘法 <M>{String.raw`\begin{bmatrix}X_R\\ Y_R\end{bmatrix} = \begin{bmatrix}a & b\\ c & d\end{bmatrix}\begin{bmatrix}X_W\\ Y_W\end{bmatrix}`}</M> 展开成两行普通代数式：
            <M>X_R = aX_W + bY_W</M> 与 <M>Y_R = cX_W + dY_W</M>。
          </p>
          <p>
            把题目给的 3 组配对点 <M>{String.raw`(2,3)\mapsto(2,2)`}</M>、<M>{String.raw`(4,5)\mapsto(3,5)`}</M>、<M>{String.raw`(3,2)\mapsto(3,1)`}</M> 逐一代入，立刻得到两组完全独立的 3 元方程：
          </p>
          <MathBlock>{String.raw`\text{第一行只含 }(a,b):\;\begin{cases}2a + 3b \approx 2\\ 4a + 5b \approx 3\\ 3a + 2b \approx 3\end{cases} \qquad\qquad \text{第二行只含 }(c,d):\;\begin{cases}2c + 3d \approx 2\\ 4c + 5d \approx 5\\ 3c + 2d \approx 1\end{cases}`}</MathBlock>
          <p>
            你会发现左边系数矩阵<strong>完全一模一样</strong>，都是 <M>{String.raw`\mathbf{A} = \begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix}`}</M>！因此只需算一次 <M>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1}`}</M>，就能分别解出 <M>(a,b)</M> 和 <M>(c,d)</M>。
          </p>
        </PrereqBox>

        <ConceptCheck
          question={
            <>
              在 Assignment 1 Q4(2) 中，为何可以把 4 个未知数 <M>a, b, c, d</M> 拆成两个共享同一张 3×2 矩阵 <M>{String.raw`\mathbf{A}`}</M> 的最小二乘问题分别求解？
            </>
          }
          options={[
            {
              id: 'decoupled',
              label: '因为 X_R 的残差只依赖 (a, b)，Y_R 的残差只依赖 (c, d)，两行平方和互不干扰',
              correct: true,
              feedback: '正确。总残差平方和是两项非负平方和相加，各自独立取最小值即得整体最小。',
            },
            {
              id: 'rot-constraint',
              label: '因为题目强制规定 P 必须是严格正交旋转矩阵（c = −b, d = a）',
              feedback: '注意审题：Q4(2) 要求的是最佳线性映射（best-fit linear map），4 个参数相互独立。',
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
              顺着上方拆好的两组超定方程，套用正规方程公式 <M>{String.raw`\hat{\mathbf{x}} = (\mathbf{A}^T\mathbf{A})^{-1}\mathbf{A}^T\mathbf{b}`}</M> 逐行算出全部 4 个分数即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '写出共享设计矩阵 A 与两个观测向量',
                  body: (
                    <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix},\qquad \mathbf{b}_x = \begin{bmatrix}2\\ 3\\ 3\end{bmatrix},\qquad \mathbf{b}_y = \begin{bmatrix}2\\ 5\\ 1\end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '计算共享的 AᵀA 及其 2×2 逆矩阵',
                  body: (
                    <>
                      <MathBlock>{String.raw`\mathbf{A}^T\mathbf{A} = \begin{bmatrix}2 & 4 & 3\\ 3 & 5 & 2\end{bmatrix}\begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix} = \begin{bmatrix}4+16+9 & 6+20+6\\ 6+20+6 & 9+25+4\end{bmatrix} = \begin{bmatrix}29 & 32\\ 32 & 38\end{bmatrix}`}</MathBlock>
                      <p>行列式 <M>{String.raw`\det(\mathbf{A}^T\mathbf{A}) = 29\times 38 - 32^2 = 1102 - 1024 = 78 \ne 0`}</M>：</p>
                      <MathBlock>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '分别计算 Aᵀb_x、Aᵀb_y 并代入正规方程',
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
                <strong>计算器核验：</strong>输入 <code>MatA = [[2,3],[4,5],[3,2]]</code> 与 <code>MatB = [[2,2],[3,5],[3,1]]</code>，计算 <code>(Trn(MatA)×MatA)⁻¹ × Trn(MatA) × MatB</code> 即可一次得出 <M>{String.raw`\hat{\mathbf{P}}^T`}</M> 的全部 4 个数。
              </p>
              <p>
                总残差平方和 <M>{String.raw`\mathrm{SSE} = \frac{53}{39} \approx 1.3590`}</M>，且 <M>{String.raw`\mathbf{A}^T\mathbf{r}_x = \mathbf{0},\; \mathbf{A}^T\mathbf{r}_y = \mathbf{0}`}</M>。
              </p>
            </>
          }
        />

        <CompareDuo
          leftLabel="Assignment 1 进度小结"
          rightLabel="下一章衔接"
          left={
            <p>
              前 3 章已完整打通 <strong>Assignment 1 的 Q1 (10分)、Q2 (15分)、Q3 (15分) 与 Q4 (20分)</strong>，合计 60 分。
            </p>
          }
          right={
            <p>
              剩余 Q5 (40分) 涉及对称矩阵谱分解、奇异值分解（SVD）与伪逆，进入<strong>第 4 章 · 矩阵分解与 SVD</strong>继续学习。
            </p>
          }
        />

        <ReferenceVideos codes={['D1_08', 'D1_12', 'D1_13', 'D1_14', 'D1_16', 'L3']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
