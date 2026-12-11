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
  StoryHook,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  LeastSquaresA1Q4Demo,
  NormShapeExplorer,
  ProjectionGramSchmidtDemo,
} from '@/src/components/demos/Chapter3Demos';

const TOC: TocHeading[] = [
  { id: 'ch3-norm', num: '01', title: '互动尺子：出租车 L1、无人机 L2 与双电机 L∞' },
  { id: 'ch3-inner', num: '02', title: '点积翻牌与加权内积验真伪' },
  { id: 'ch3-proj', num: '03', title: '正交投影、正交基捷径与帮教授抓笔误' },
  { id: 'ch3-gs', num: '04', title: 'Gram–Schmidt：三步把斜坐标系掰直' },
  { id: 'ch3-ls', num: '05', title: '最小二乘：方程无解时的最优救场' },
  { id: 'ch3-a1q2', num: '06', title: '作业实战：Assignment 1 Q2 (15 pts)' },
  { id: 'ch3-a1q3', num: '07', title: '作业实战：Assignment 1 Q3 (15 pts)' },
  { id: 'ch3-a1q4', num: '08', title: '作业实战：Assignment 1 Q4(2) (10 pts)' },
];

export function Chapter3Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 03 · LECTURE 3 + ASSIGNMENT 1"
      title="内积、正交投影与最小二乘：在带噪数据里找最优解"
      subtitle="投影 = 太阳打影子，Gram–Schmidt = 把歪坐标系掰成 90°，最小二乘 = 找误差垂线最短的最佳拟合。打通本章直接拿下 A1 Q2、Q3、Q4(2) 整整 40 分。"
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
      <BlogSection id="ch3-norm" num="01" title="互动尺子：出租车 L1、无人机 L2 与双电机 L∞">
        <StoryHook
          label="场景切入"
          title="激光雷达测出 3 组带噪数据，列出的方程组根本无解怎么办？"
          scene={
            <>
              第 2 章里我们只有加法和缩放，连“谁离谁更近”、“两根线是不是成 90°”都量不出来。一旦装上<strong>范数（量长度）</strong>和<strong>内积（量角度）</strong>，机器人就能在无解的带噪世界里锁定误差最小的最优解。
            </>
          }
          takeaway={
            <>
              <strong>先玩一把尺子：</strong>下面同一个目标点 <code>(3, 4)</code>，出租车走 <code>7</code>，无人机飞 <code>5</code>，双电机只花 <code>4</code>——拖动滑块秒懂三种范数！
            </>
          }
        />

        <NormShapeExplorer />

        <CompareDuo
          leftLabel="范数 3 条常识公理"
          rightLabel="归一化 & 距离公式"
          left={
            <p>
              ① 非负且仅零向量为 0；② 缩放 <M>{String.raw`\|\alpha \mathbf{x}\| = |\alpha|\,\|\mathbf{x}\|`}</M>；③ 三角不等式 <M>{String.raw`\|\mathbf{x}+\mathbf{y}\| \le \|\mathbf{x}\| + \|\mathbf{y}\|`}</M>（两点之间直线最短）。
            </p>
          }
          right={
            <p>
              <strong>单位向量：</strong><M>{String.raw`\hat{\mathbf{u}} = \frac{\mathbf{v}}{\|\mathbf{v}\|}`}</M>（除以自身长度，恒为 1）。
              <br />
              <strong>两点距离：</strong><M>{String.raw`d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\|`}</M>。
            </p>
          }
        />

        <InlineVideoStrip codes={['D1_08', 'D1_12', 'D1_13', 'D1_14', 'D1_16', 'L3']} />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch3-inner" num="02" title="点积翻牌与加权内积验真伪">
        <Prose>
          <p>
            点积 <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = u_1v_1 + \cdots + u_nv_n = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`}</M> 就像测两根向量“默契度”的仪表盘。点开 3 张牌记牢它的三大绝招：
          </p>
        </Prose>

        <FlipCardDeck
          title="点积三大几何定理（点开记考场用法）"
          columns={3}
          wide
          cards={[
            {
              id: 'ip-ortho',
              badge: 'Orthogonality',
              front: <M>{String.raw`\mathbf{u} \perp \mathbf{v}`}</M>,
              prompt: '两根向量成 90° 垂直，点积等于几？',
              backTitle: '内积等于 0',
              back: (
                <>
                  <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = 0`}</M>（因为 <M>{String.raw`\cos 90^\circ = 0`}</M>）。A1 Q2(1) 直接列这个方程解参数！
                </>
              ),
            },
            {
              id: 'ip-cs',
              badge: 'Cauchy–Schwarz',
              front: <M>{String.raw`|\langle\mathbf{u},\mathbf{v}\rangle|`}</M>,
              prompt: '两个向量的内积最大绝对不会超过什么？',
              backTitle: '不超过两者长度之积',
              back: (
                <>
                  <M>{String.raw`|\langle\mathbf{u},\mathbf{v}\rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`}</M>（本质就是 <M>{String.raw`|\cos\theta| \le 1`}</M>！）。
                </>
              ),
            },
            {
              id: 'ip-pyth',
              badge: 'Pythagorean',
              front: <M>{String.raw`\|\mathbf{u}+\mathbf{v}\|^2`}</M>,
              prompt: '什么条件下才能直接拆成平方和？',
              backTitle: '当且仅当 u ⊥ v（勾股定理）',
              back: (
                <>
                  <M>{String.raw`\|\mathbf{u}+\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`}</M>；多维正交基下就是等下要用的帕塞瓦尔验算！
                </>
              ),
            },
          ]}
        />

        <Prose>
          <p>
            把点积推广到抽象空间，只要同时满足<strong>对称性、线性性、正定性</strong>（<M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle \ge 0`}</M>，且仅零向量取 0），都叫<strong>一般内积</strong>。考场秒判加权内积 <M>{String.raw`\sum c_i u_i v_i`}</M>：<strong>权重必须全大于 0</strong>！
          </p>
        </Prose>

        <MicroQuiz
          id="ch3-q-weighted-ip"
          tag="3 秒验真伪"
          question={
            <>
              函数 <M>{String.raw`\langle\mathbf{u},\mathbf{v}\rangle = u_1v_1 - 2u_2v_2 + u_3v_3`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 上的合法内积吗？
            </>
          }
          options={[
            {
              id: 'not-ip',
              label: '不是！因为第二项权重 −2 < 0，容易凑出 ⟨v, v⟩ < 0',
              correct: true,
              feedback: (
                <>
                  秒杀！随手拿个反例 <M>{String.raw`\mathbf{v}=(1,2,1)`}</M> 一代：<M>{String.raw`1^2 - 2(2^2) + 1^2 = -6 < 0`}</M>，长度平方怎么能是负数？直接一票否决！
                </>
              ),
            },
            {
              id: 'is-ip',
              label: '是合法内积，因为它满足对称性和分配律',
              feedback: '对称和线性确实都过了，但它踩了第 3 条红线「正定性」——出现负权重立刻拿反例 v=(0,1,0) 或 (1,2,1) 就能推翻！',
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 3 Part 1 · P15 & P28–32 例题合集"
          title="点积展开 & 判定加权内积是否合法"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [P15]</strong> Given <M>{String.raw`\mathbf{u}\cdot\mathbf{u}=10,\; \mathbf{u}\cdot\mathbf{v}=-5,\; \mathbf{v}\cdot\mathbf{v}=23`}</M>, find <M>{String.raw`(\mathbf{u}+2\mathbf{v})\cdot(3\mathbf{u}+\mathbf{v})`}</M>.</p>
              <p><strong>(2) [P28–32]</strong> Is <M>{String.raw`\langle\mathbf{u},\mathbf{v}\rangle = u_1v_1 + 2u_2v_2`}</M> an inner product on <M>{String.raw`\mathbb{R}^2`}</M>? What about <M>{String.raw`u_1v_1 - 2u_2v_2 + u_3v_3`}</M> on <M>{String.raw`\mathbb{R}^3`}</M>?</p>
            </div>
          }
          thinking={
            <p>
              (1) 像多项式乘法直接展开；(2) 正权重全过，出现负权重立刻给一个反例让 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle < 0`}</M> 即可！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 利用双线性性与对称性展开：</strong></p>
              <MathBlock>{String.raw`(\mathbf{u}+2\mathbf{v})\cdot(3\mathbf{u}+\mathbf{v}) = 3(\mathbf{u}\cdot\mathbf{u}) + 7(\mathbf{u}\cdot\mathbf{v}) + 2(\mathbf{v}\cdot\mathbf{v}) = 3(10) + 7(-5) + 2(23) = 41`}</MathBlock>
              <p><strong>(2) 权重检查：</strong></p>
              <p>
                • <M>{String.raw`u_1v_1 + 2u_2v_2`}</M> 满足对称、加法、数乘，且 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle = v_1^2 + 2v_2^2 \ge 0`}</M>（仅当 <M>v_1=v_2=0</M> 取 0）→ <strong>是合法内积 ✓</strong>。
              </p>
              <p>
                • <M>{String.raw`u_1v_1 - 2u_2v_2 + u_3v_3`}</M>：取反例 <M>{String.raw`\mathbf{v} = (1, 2, 1)`}</M>，得 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle = 1^2 - 2(2^2) + 1^2 = -6 < 0`}</M>，违反非负性 → <strong>不是内积 ✗</strong>。
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch3-proj" num="03" title="正交投影、正交基捷径与帮教授抓笔误">
        <Prose>
          <p>
            正午太阳垂直照射到直线 <M>{String.raw`\mathbf{v}`}</M> 上，向量 <M>{String.raw`\mathbf{u}`}</M> 落下来的影子就是<strong>正交投影</strong>。拆成 3 块积木就永不会把分子分母写反：
          </p>
        </Prose>

        <FormulaBreakdown
          label="VECTOR PROJECTION FORMULA（太阳打影子公式）"
          formula={String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\langle \mathbf{u}, \mathbf{v}\rangle}{\langle \mathbf{v}, \mathbf{v}\rangle}\,\mathbf{v}`}
          parts={[
            {
              token: <M>{String.raw`\langle \mathbf{u}, \mathbf{v}\rangle`}</M>,
              meaning: <><strong>分子：</strong>看 <M>{String.raw`\mathbf{u}`}</M> 在 <M>{String.raw`\mathbf{v}`}</M> 方向上有多顺路。</>,
            },
            {
              token: <M>{String.raw`\langle \mathbf{v}, \mathbf{v}\rangle`}</M>,
              meaning: <><strong>分母（一定是底座 v！）：</strong>消掉底座 <M>{String.raw`\mathbf{v}`}</M> 自身的长度影响。</>,
            },
            {
              token: <M>{String.raw`\times\,\mathbf{v}`}</M>,
              meaning: <><strong>乘回底座向量：</strong>影子落在 <M>{String.raw`\mathbf{v}`}</M> 上，所以方向一定跟 <M>{String.raw`\mathbf{v}`}</M> 一样！</>,
            },
          ]}
        />

        <CompareDuo
          leftLabel="普通斜基求坐标（慢）"
          rightLabel="单位正交基求坐标（核武器捷径！）"
          left={
            <p>
              把 <M>{String.raw`\mathbf{w}`}</M> 写成斜基的线性组合，必须痛苦地列方程组、求逆矩阵、消元……
            </p>
          }
          right={
            <>
              <p>
                若 <M>{String.raw`\{\mathbf{u}_1,\dots,\mathbf{u}_n\}`}</M> 两两垂直且长度全为 1，直接<strong>做点积就是坐标</strong>：
              </p>
              <p className="font-mono text-xs text-foreground">
                <M>{String.raw`\mathbf{w} = \langle\mathbf{w},\mathbf{u}_1\rangle\mathbf{u}_1 + \cdots + \langle\mathbf{w},\mathbf{u}_n\rangle\mathbf{u}_n`}</M>
              </p>
              <p className="text-small text-muted-foreground">
                子空间投影同理直接相加，且剩余误差 <M>{String.raw`\mathbf{v}-\operatorname{proj}_S(\mathbf{v}) \in S^\perp`}</M>，满足直和 <M>{String.raw`V = S \oplus S^\perp`}</M>。
              </p>
            </>
          }
        />

        <MicroQuiz
          id="ch3-q-slide-bug"
          tag="帮教授抓笔误"
          question={
            <>
              在 Lecture 3 Part 2 P24 中，要把 <M>{String.raw`\mathbf{v}=(1,1,3)`}</M> 投影到正交基 <M>{String.raw`\mathbf{w}_1=(0,3,1),\; \mathbf{w}_2=(2,0,0)`}</M> 张成的平面上。算式是 <M>{String.raw`\frac{6}{10}(0,3,1) + \frac{2}{4}(2,0,0)`}</M>，课件原稿却印成了 <M>{String.raw`(1, \frac{9}{5}, \frac{3}{3})`}</M>——正确结果应该是？
            </>
          }
          options={[
            {
              id: 'bug-35',
              label: <M>{String.raw`\left(1,\; \frac{9}{5},\; \frac{3}{5}\right)`}</M>,
              correct: true,
              feedback: (
                <>
                  抓到现行！<M>{String.raw`\frac{6}{10} \times 1 = \frac{3}{5}`}</M>，课件把分母 5 手滑打成了 3！用残差 <M>{String.raw`\mathbf{e}=(0, -\frac{4}{5}, \frac{12}{5})`}</M> 与 <M>{String.raw`\mathbf{w}_1=(0,3,1)`}</M> 点积为 0 可以 100% 实锤！
                </>
              ),
            },
            {
              id: 'bug-33',
              label: <M>{String.raw`\left(1,\; \frac{9}{5},\; 1\right)`}</M>,
              feedback: '再心算一下第三个分量：6/10 约分是 3/5，乘以 1 还是 3/5，不是 3/3 = 1 哦！',
            },
            {
              id: 'bug-norm',
              label: '因为 w₁ 和 w₂ 长度不是 1，不能直接相加',
              feedback: '只要两根向量互相垂直（w₁·w₂ = 0），套带分母的公式 ⟨v,wᵢ⟩/⟨wᵢ,wᵢ⟩ wᵢ 照样能直接相加，连开根号都省了！',
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 3 Part 2 · P5, P14, P24 例题合集"
          title="向量投影、正交基坐标与子空间投影（完整对照）"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [P5]</strong> Find the orthogonal projection of <M>{String.raw`\mathbf{u}=(6,2,4)`}</M> onto <M>{String.raw`\mathbf{v}=(1,2,0)`}</M>.</p>
              <p><strong>(2) [P14]</strong> Find coordinates of <M>{String.raw`\mathbf{w}=(5,-5,2)`}</M> relative to orthonormal basis <M>{String.raw`B = \left\{(\frac{3}{5},\frac{4}{5},0),\; (-\frac{4}{5},\frac{3}{5},0),\; (0,0,1)\right\}`}</M>.</p>
              <p><strong>(3) [P24]</strong> Project <M>{String.raw`\mathbf{v}=(1,1,3)`}</M> onto <M>{String.raw`W = \operatorname{span}\{\mathbf{w}_1=(0,3,1),\; \mathbf{w}_2=(2,0,0)\}`}</M>.</p>
            </div>
          }
          thinking={
            <p>
              先看一眼基是不是已经正交：是单位正交基 → 直接点积；是普通正交基（长度不为 1）→ 别忘除以 <M>{String.raw`\mathbf{w}_i\cdot\mathbf{w}_i`}</M>！
            </p>
          }
          solution={
            <>
              <p>
                <strong>(1)</strong> <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = 6(1)+2(2)+4(0) = 10`}</M>，<M>{String.raw`\mathbf{v}\cdot\mathbf{v} = 1^2+2^2+0^2 = 5`}</M>，故：
                <M>{String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{10}{5}(1,2,0) = (2,4,0)`}</M>。
              </p>
              <p>
                <strong>(2)</strong> <M>B</M> 为单位正交基，直接 3 次点积：
                <M>{String.raw`k_1 = 5(\frac{3}{5})-5(\frac{4}{5})+0 = -1`}</M>，
                <M>{String.raw`k_2 = 5(-\frac{4}{5})-5(\frac{3}{5})+0 = -7`}</M>，
                <M>{String.raw`k_3 = 2`}</M> → <M>{String.raw`[\mathbf{w}]_B = [-1, -7, 2]^T`}</M>。
              </p>
              <p><strong>(3)</strong> 因为 <M>{String.raw`\mathbf{w}_1 \perp \mathbf{w}_2`}</M>：</p>
              <MathBlock>{String.raw`\operatorname{proj}_W(\mathbf{v}) = \frac{\mathbf{v}\cdot\mathbf{w}_1}{\mathbf{w}_1\cdot\mathbf{w}_1}\mathbf{w}_1 + \frac{\mathbf{v}\cdot\mathbf{w}_2}{\mathbf{w}_2\cdot\mathbf{w}_2}\mathbf{w}_2 = \frac{0+3+3}{0+9+1}(0,3,1) + \frac{2}{4}(2,0,0) = \left(1,\; \frac{9}{5},\; \frac{3}{5}\right)`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>笔误核验：</strong>残差 <M>{String.raw`\mathbf{e} = (0, -\frac{4}{5}, \frac{12}{5})`}</M> 与 <M>{String.raw`\mathbf{w}_1=(0,3,1)`}</M> 点积为 <M>{String.raw`-\frac{12}{5}+\frac{12}{5}=0`}</M>，与 <M>{String.raw`\mathbf{w}_2=(2,0,0)`}</M> 点积为 0 ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch3-gs" num="04" title="Gram–Schmidt：三步把斜坐标系掰直">
        <CompareDuo
          leftLabel="手里的歪斜基 {v₁, v₂, v₃}"
          rightLabel="Gram–Schmidt 掰直口诀"
          left={
            <p>
              夹角既不是 90°、长度也不是 1，用起来每次都要解大方程组。
            </p>
          }
          right={
            <p>
              <strong>每来一根新向量，就剪掉它在前面所有已掰直向量上的影子</strong>；等全部垂直了，最后一步再统一除以模长（全程免根号！）。
            </p>
          }
        />

        <ProjectionGramSchmidtDemo />

        <ExerciseBox
          source="Lecture 3 Part 2 · P31–32 经典 3D 例题"
          title="手算三维基 B = {(1,1,0), (1,2,0), (0,1,2)} 的 Gram–Schmidt 正交化"
          prompt={
            <div>
              Apply the Gram–Schmidt process to transform{' '}
              <M>{String.raw`B = \{\mathbf{v}_1=(1,1,0),\; \mathbf{v}_2=(1,2,0),\; \mathbf{v}_3=(0,1,2)\}`}</M>{' '}
              into an orthonormal basis for <M>{String.raw`\mathbb{R}^3`}</M>.
            </div>
          }
          thinking={
            <p>
              手算秘诀：<strong>先正交、最后一步才开根号归一化！</strong>这样前面全是干净的小分数，不容易算错。
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步（正交化，找 <M>{String.raw`\mathbf{w}_1, \mathbf{w}_2, \mathbf{w}_3`}</M>）：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
\mathbf{w}_1 &= \mathbf{v}_1 = (1, 1, 0) \\[4pt]
\mathbf{w}_2 &= \mathbf{v}_2 - \frac{\mathbf{v}_2\cdot\mathbf{w}_1}{\mathbf{w}_1\cdot\mathbf{w}_1}\mathbf{w}_1 = (1,2,0) - \frac{3}{2}(1,1,0) = \left(-\frac{1}{2},\; \frac{1}{2},\; 0\right) \\[4pt]
\mathbf{w}_3 &= \mathbf{v}_3 - \frac{\mathbf{v}_3\cdot\mathbf{w}_1}{\mathbf{w}_1\cdot\mathbf{w}_1}\mathbf{w}_1 - \frac{\mathbf{v}_3\cdot\mathbf{w}_2}{\mathbf{w}_2\cdot\mathbf{w}_2}\mathbf{w}_2 = (0,1,2) - \frac{1}{2}(1,1,0) - \frac{1/2}{1/2}\!\left(-\frac{1}{2},\frac{1}{2},0\right) = (0,0,2)
\end{aligned}`}</MathBlock>
              <p><strong>第 2 步（归一化，各自除以模长）：</strong><M>{String.raw`\|\mathbf{w}_1\|=\sqrt{2},\; \|\mathbf{w}_2\|=\frac{1}{\sqrt{2}},\; \|\mathbf{w}_3\|=2`}</M>：</p>
              <MathBlock>{String.raw`B'' = \left\{ \left(\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}},0\right),\; \left(-\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}},0\right),\; (0,0,1) \right\}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>3 秒心算验算：</strong>3 对点积全为 0，3 个模长平方和全为 1 ✓！配套手写演示见上方 <code>D1_16</code>。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch3-ls" num="05" title="最小二乘：方程无解时的最优救场">
        <Prose>
          <p>
            方程比未知数多（如 3 个带噪采样点、2 个参数），<M>{String.raw`\mathbf{A}\mathbf{x}=\mathbf{b}`}</M> 往往<strong>无精确解</strong>——因为 <M>{String.raw`\mathbf{b}`}</M> 飘在了列空间 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M> 之外。救场方案？直接把 <M>{String.raw`\mathbf{b}`}</M> <strong>垂直投影</strong>到列空间里！
          </p>
        </Prose>

        <FormulaBreakdown
          label="NORMAL EQUATIONS（正规方程 3 块积木）"
          formula={String.raw`\mathbf{A}^T(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}) = \mathbf{0} \iff \mathbf{A}^T\mathbf{A}\hat{\mathbf{x}} = \mathbf{A}^T\mathbf{b} \;\xRightarrow{\text{A 列满秩}}\; \hat{\mathbf{x}} = (\mathbf{A}^T\mathbf{A})^{-1}\mathbf{A}^T\mathbf{b}`}
          parts={[
            {
              token: <M>{String.raw`\mathbf{r} = \mathbf{b}-\mathbf{A}\hat{\mathbf{x}}`}</M>,
              meaning: <><strong>误差垂线：</strong>要让距离最短，残差必须垂直于整个列空间！</>,
            },
            {
              token: <M>{String.raw`\mathbf{A}^T\mathbf{r} = \mathbf{0}`}</M>,
              meaning: <><strong>正交条件：</strong>左乘 <M>{String.raw`\mathbf{A}^T`}</M> 就是说「误差与 <M>{String.raw`\mathbf{A}`}</M> 的每一列点积全为 0」。</>,
            },
            {
              token: <M>{String.raw`\mathbf{A}^T\mathbf{A}\hat{\mathbf{x}}=\mathbf{A}^T\mathbf{b}`}</M>,
              meaning: <><strong>考场秒记：</strong>原方程无解？两边同时左乘 <M>{String.raw`\mathbf{A}^T`}</M> 立刻变成可解方阵！</>,
            },
          ]}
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
              本质是用直线 <M>y = c_0 + c_1 t</M> 拟合 3 个不共线的点 <M>(1,0), (2,1), (3,3)</M>。三步流水线：算 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> → 算 <M>{String.raw`\mathbf{A}^T\mathbf{b}`}</M> → 解 2×2 方程！
            </p>
          }
          solution={
            <>
              <MathBlock>{String.raw`\mathbf{A}^T\mathbf{A} = \begin{bmatrix}1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}\begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix} = \begin{bmatrix}3 & 6\\ 6 & 14\end{bmatrix}, \qquad \mathbf{A}^T\mathbf{b} = \begin{bmatrix}1 & 1 & 1\\ 1 & 2 & 3\end{bmatrix}\begin{bmatrix}0\\1\\3\end{bmatrix} = \begin{bmatrix}4\\ 11\end{bmatrix}`}</MathBlock>
              <p>解 <M>{String.raw`\begin{bmatrix}3 & 6\\ 6 & 14\end{bmatrix}\begin{bmatrix}\hat{c}_0\\ \hat{c}_1\end{bmatrix} = \begin{bmatrix}4\\ 11\end{bmatrix}`}</M>（<M>{String.raw`\det = 42 - 36 = 6`}</M>）：</p>
              <MathBlock>{String.raw`\hat{\mathbf{x}} = \frac{1}{6}\begin{bmatrix}14 & -6\\ -6 & 3\end{bmatrix}\begin{bmatrix}4\\11\end{bmatrix} = \frac{1}{6}\begin{bmatrix}-10\\ 9\end{bmatrix} = \begin{bmatrix}-\frac{5}{3}\\[4pt] \frac{3}{2}\end{bmatrix}`}</MathBlock>
              <p>列空间正交投影为：</p>
              <MathBlock>{String.raw`\operatorname{proj}_{\operatorname{CS}(\mathbf{A})}(\mathbf{b}) = \mathbf{A}\hat{\mathbf{x}} = \begin{bmatrix}1 & 1\\ 1 & 2\\ 1 & 3\end{bmatrix}\begin{bmatrix}-5/3\\ 3/2\end{bmatrix} = \begin{bmatrix}-\frac{1}{6}\\[3pt] \frac{4}{3}\\[3pt] \frac{17}{6}\end{bmatrix}`}</MathBlock>
            </>
          }
        />
      </BlogSection>

      {/* 06: Assignment 1 Q2 */}
      <BlogSection id="ch3-a1q2" num="06" title="作业实战：Assignment 1 Q2 (15 pts)">
        <ExerciseBox
          source="Assignment 1 · Q2"
          points="15 pts"
          title="Orthogonality and projections（15 分送分基本功）"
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
              (1) 代入 <M>a=b+1</M> 后 <M>b^2</M> 会自动抵消，一秒出数；(2) 投影到 <M>{String.raw`\mathbf{v}`}</M> 上，分母和乘数全是底座 <M>{String.raw`\mathbf{v}`}</M>；(3) 各自除以 <M>{String.raw`\|\cdot\|_2`}</M> 即可。
            </p>
          }
          solution={
            <>
              <p><strong>(1) 正交条件 <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = 0`}</M>：</strong></p>
              <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = a^2 + 3(1) + (-b)(b) = a^2 - b^2 + 3 = 0`}</MathBlock>
              <p>将 <M>a = b + 1</M> 代入：</p>
              <MathBlock>{String.raw`\begin{aligned}
(b + 1)^2 - b^2 + 3 &= (b^2 + 2b + 1) - b^2 + 3 = 2b + 4 = 0 \\
&\implies b = -2,\qquad a = b + 1 = -1
\end{aligned}`}</MathBlock>

              <p className="mt-2"><strong>(2) 当 <M>a = 3, b = 1</M> 时：</strong><M>{String.raw`\mathbf{u} = [3, 3, -1]^T,\; \mathbf{v} = [3, 1, 1]^T`}</M>：</p>
              <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = 3(3) + 3(1) + (-1)(1) = 11, \qquad \mathbf{v}\cdot\mathbf{v} = 3^2 + 1^2 + 1^2 = 11`}</MathBlock>
              <MathBlock>{String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}\mathbf{v} = \frac{11}{11}\begin{bmatrix}3\\1\\1\end{bmatrix} = \begin{bmatrix}3\\1\\1\end{bmatrix}`}</MathBlock>

              <p className="mt-2"><strong>(3) 当 <M>a = 2, b = 1</M> 时：</strong><M>{String.raw`\mathbf{u} = [2, 3, -1]^T,\; \mathbf{v} = [2, 1, 1]^T`}</M>：</p>
              <MathBlock>{String.raw`\|\mathbf{u}\| = \sqrt{2^2 + 3^2 + (-1)^2} = \sqrt{14} \implies \hat{\mathbf{u}} = \frac{1}{\sqrt{14}}\begin{bmatrix}2\\3\\-1\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\|\mathbf{v}\| = \sqrt{2^2 + 1^2 + 1^2} = \sqrt{6} \implies \hat{\mathbf{v}} = \frac{1}{\sqrt{6}}\begin{bmatrix}2\\1\\1\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              验证 (1)：<M>{String.raw`[-1,3,2]\cdot[-1,1,-2] = 1 + 3 - 4 = 0`}</M> ✓；验证 (2)：残差 <M>{String.raw`[0,2,-2]^T \cdot [3,1,1]^T = 0`}</M> ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 07: Assignment 1 Q3 */}
      <BlogSection id="ch3-a1q3" num="07" title="作业实战：Assignment 1 Q3 (15 pts)">
        <MicroQuiz
          id="ch3-q-parseval"
          tag="考场 5 秒防错神技"
          question={
            <>
              在下面 Q3(2) 里，算出 <M>{String.raw`\mathbf{x}=[1,2,3]^T`}</M> 在单位正交基下的三个系数 <M>{String.raw`c_1, c_2, c_3`}</M> 后，怎么不用代回展开、5 秒钟就确认三个系数全算对了？
            </>
          }
          options={[
            {
              id: 'parseval',
              label: (
                <>
                  算 <M>{String.raw`c_1^2 + c_2^2 + c_3^2`}</M>，必须刚好等于 <M>{String.raw`\|\mathbf{x}\|^2 = 1^2+2^2+3^2 = 14`}</M>
                </>
              ),
              correct: true,
              feedback: '帕塞瓦尔（Parseval）神技！单位正交基只是刚体旋转，绝不改变向量长度，平方和一对上，错一个负号都藏不住！',
            },
            {
              id: 'sum-1',
              label: (
                <>
                  算 <M>{String.raw`c_1 + c_2 + c_3`}</M>，必须等于 <M>1 + 2 + 3 = 6</M>
                </>
              ),
              feedback: '坐标之和会随旋转改变（比如 [1,0] 转 45° 变成 [√2/2, √2/2]，和从 1 变到了 √2），不变的是「平方和」长度！',
            },
            {
              id: 'prod-0',
              label: (
                <>
                  三个系数里必然至少有一个是 0
                </>
              ),
              feedback: '只有向量刚好和某根基向量垂直时对应系数才是 0，一般情况三个都可以非零。',
            },
          ]}
        />

        <ExerciseBox
          source="Assignment 1 · Q3"
          points="15 pts"
          title="Orthonormal basis and orthogonal matrices（完整满分推导）"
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
              (1) 验三件事：3 个模长=1 + 3 对点积=0 + 补一句「3 个非零正交向量必线性无关且个数 = <M>{String.raw`\dim(\mathbb{R}^3)=3`}</M>」；
              (2) 千万别硬解方程组，直接套 <M>{String.raw`c_i = \langle\mathbf{x},\mathbf{u}_i\rangle`}</M>！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 验证单位正交性 + 维数论证：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
\|\mathbf{u}_1\|^2 &= \frac{4+1+4}{9} = 1,\quad \|\mathbf{u}_2\|^2 = \frac{1+0+1}{2} = 1,\quad \|\mathbf{u}_3\|^2 = \frac{1+16+1}{18} = 1 \\[4pt]
\mathbf{u}_1\cdot\mathbf{u}_2 &= \frac{2}{3\sqrt{2}} + 0 - \frac{2}{3\sqrt{2}} = 0 \\
\mathbf{u}_1\cdot\mathbf{u}_3 &= \frac{2 - 4 + 2}{9\sqrt{2}} = 0 \\
\mathbf{u}_2\cdot\mathbf{u}_3 &= \frac{1 + 0 - 1}{6} = 0
\end{aligned}`}</MathBlock>
              <p>
                因此 <M>{String.raw`\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}`}</M> 是 3 个非零两两正交的单位向量，必线性无关；又因 <M>{String.raw`\dim(\mathbb{R}^3) = 3`}</M>，故它们构成 <M>{String.raw`\mathbb{R}^3`}</M> 的一组单位正交基。
              </p>

              <p className="mt-2"><strong>(2) 利用单位正交基捷径求系数与模长：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
c_1 &= \mathbf{x}\cdot\mathbf{u}_1 = 1\cdot\frac{2}{3} + 2\cdot\frac{1}{3} + 3\cdot\frac{2}{3} = \frac{10}{3} \\[4pt]
c_2 &= \mathbf{x}\cdot\mathbf{u}_2 = \frac{1 - 3}{\sqrt{2}} = -\sqrt{2} \\[4pt]
c_3 &= \mathbf{x}\cdot\mathbf{u}_3 = \frac{1 - 8 + 3}{3\sqrt{2}} = -\frac{4}{3\sqrt{2}} = -\frac{2\sqrt{2}}{3}
\end{aligned}`}</MathBlock>
              <p>于是线性组合与欧氏范数为：</p>
              <MathBlock>{String.raw`\mathbf{x} = \frac{10}{3}\mathbf{u}_1 - \sqrt{2}\,\mathbf{u}_2 - \frac{2\sqrt{2}}{3}\mathbf{u}_3, \qquad \|\mathbf{x}\| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{14}`}</MathBlock>

              <p className="mt-2"><strong>(3) 证明 <M>{String.raw`\mathbf{Q}`}</M> 为正交矩阵且 <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>：</strong></p>
              <MathBlock>{String.raw`\mathbf{Q}^T\mathbf{Q} = \begin{bmatrix}\mathbf{u}_1^T\\ \mathbf{u}_2^T\\ \mathbf{u}_3^T\end{bmatrix}\begin{bmatrix}\mathbf{u}_1 & \mathbf{u}_2 & \mathbf{u}_3\end{bmatrix} = \begin{bmatrix}\mathbf{u}_1\cdot\mathbf{u}_1 & \mathbf{u}_1\cdot\mathbf{u}_2 & \mathbf{u}_1\cdot\mathbf{u}_3\\ \mathbf{u}_2\cdot\mathbf{u}_1 & \mathbf{u}_2\cdot\mathbf{u}_2 & \mathbf{u}_2\cdot\mathbf{u}_3\\ \mathbf{u}_3\cdot\mathbf{u}_1 & \mathbf{u}_3\cdot\mathbf{u}_2 & \mathbf{u}_3\cdot\mathbf{u}_3\end{bmatrix} = \begin{bmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix} = \mathbf{I}_3`}</MathBlock>
              <p>
                因为 <M>{String.raw`\mathbf{Q}`}</M> 是 <M>{String.raw`3\times 3`}</M> 方阵且 <M>{String.raw`\mathbf{Q}^T\mathbf{Q} = \mathbf{I}_3`}</M>，故 <M>{String.raw`\mathbf{Q}`}</M> 是正交矩阵，由方阵逆的唯一性立得 <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>（<M>{String.raw`\square`}</M>）。
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>帕塞瓦尔（Parseval）验算：</strong><M>{String.raw`c_1^2 + c_2^2 + c_3^2 = \frac{100}{9} + 2 + \frac{8}{9} = \frac{126}{9} = 14 = \|\mathbf{x}\|^2`}</M> ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 08: Assignment 1 Q4(2) */}
      <BlogSection id="ch3-a1q4" num="08" title="作业实战：Assignment 1 Q4(2) (10 pts)">
        <Prose>
          <p>
            前 3 章压轴题！没有精确旋转角 <M>{String.raw`\theta`}</M>，只有 3 对带噪观测点，反推最佳 2×2 变换矩阵 <M>{String.raw`\mathbf{P}`}</M>。先拉动滑块感受一下把残差平方和压到极限的爽感，再一键吸附正规方程最优解：
          </p>
        </Prose>

        <LeastSquaresA1Q4Demo />

        <ExerciseBox
          source="Assignment 1 · Q4 (2)"
          points="10 pts"
          title="用最小二乘拟合 2D 坐标系变换矩阵 P（完整规范手算）"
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
              <strong>秒解技巧：按行拆开！</strong><M>X_R = aX_W + bY_W</M> 只管 <M>(a,b)</M>，<M>Y_R = cX_W + dY_W</M> 只管 <M>(c,d)</M>，两行共享<strong>同一张 3×2 矩阵 <M>{String.raw`\mathbf{A}`}</M></strong>，只需算一次 <M>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1}`}</M>！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：把 3 组点写成两个共享 <M>{String.raw`\mathbf{A}`}</M> 的超定线性系统：</strong></p>
              <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix},\qquad \mathbf{b}_x = \begin{bmatrix}2\\ 3\\ 3\end{bmatrix},\qquad \mathbf{b}_y = \begin{bmatrix}2\\ 5\\ 1\end{bmatrix}`}</MathBlock>
              <p>总残差平方和拆分为两项独立之和：<M>{String.raw`\min_{a,b,c,d} \bigl(\|\mathbf{A}\begin{bmatrix}a\\b\end{bmatrix} - \mathbf{b}_x\|_2^2 + \|\mathbf{A}\begin{bmatrix}c\\d\end{bmatrix} - \mathbf{b}_y\|_2^2\bigr)`}</M>。</p>

              <p><strong>第 2 步：计算共享的 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 及其逆矩阵：</strong></p>
              <MathBlock>{String.raw`\mathbf{A}^T\mathbf{A} = \begin{bmatrix}2 & 4 & 3\\ 3 & 5 & 2\end{bmatrix}\begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix} = \begin{bmatrix}4+16+9 & 6+20+6\\ 6+20+6 & 9+25+4\end{bmatrix} = \begin{bmatrix}29 & 32\\ 32 & 38\end{bmatrix}`}</MathBlock>
              <p>行列式 <M>{String.raw`\det(\mathbf{A}^T\mathbf{A}) = 29\times 38 - 32^2 = 1102 - 1024 = 78 \ne 0`}</M>（列满秩，存在唯一最小二乘解！）：</p>
              <MathBlock>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}`}</MathBlock>

              <p><strong>第 3 步：分别计算 <M>{String.raw`\mathbf{A}^T\mathbf{b}_x`}</M> 与 <M>{String.raw`\mathbf{A}^T\mathbf{b}_y`}</M> 并代入正规方程：</strong></p>
              <MathBlock>{String.raw`\mathbf{A}^T\mathbf{b}_x = \begin{bmatrix}2(2)+4(3)+3(3)\\ 3(2)+5(3)+2(3)\end{bmatrix} = \begin{bmatrix}25\\ 27\end{bmatrix}, \qquad \mathbf{A}^T\mathbf{b}_y = \begin{bmatrix}2(2)+4(5)+3(1)\\ 3(2)+5(5)+2(1)\end{bmatrix} = \begin{bmatrix}27\\ 33\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\begin{bmatrix}\hat{a}\\ \hat{b}\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}\begin{bmatrix}25\\ 27\end{bmatrix} = \frac{1}{78}\begin{bmatrix}950 - 864\\ -800 + 783\end{bmatrix} = \frac{1}{78}\begin{bmatrix}86\\ -17\end{bmatrix} = \begin{bmatrix}\frac{43}{39}\\[4pt] -\frac{17}{78}\end{bmatrix} \approx \begin{bmatrix}1.1026\\ -0.2179\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\begin{bmatrix}\hat{c}\\ \hat{d}\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}\begin{bmatrix}27\\ 33\end{bmatrix} = \frac{1}{78}\begin{bmatrix}1026 - 1056\\ -864 + 957\end{bmatrix} = \frac{1}{78}\begin{bmatrix}-30\\ 93\end{bmatrix} = \begin{bmatrix}-\frac{5}{13}\\[4pt] \frac{31}{26}\end{bmatrix} \approx \begin{bmatrix}-0.3846\\ 1.1923\end{bmatrix}`}</MathBlock>

              <p><strong>最终最优线性变换矩阵为：</strong></p>
              <MathBlock>{String.raw`\hat{\mathbf{P}} = \begin{bmatrix}\frac{43}{39} & -\frac{17}{78} \\[6pt] -\frac{5}{13} & \frac{31}{26}\end{bmatrix} \approx \begin{bmatrix}1.1026 & -0.2179 \\ -0.3846 & 1.1923\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>计算器 30 秒核验：</strong>把 <code>MatA = [[2,3],[4,5],[3,2]]</code>、<code>MatB = [[2,2],[3,5],[3,1]]</code> 存进计算器，直接按 <code>(Trn(MatA)×MatA)⁻¹ × Trn(MatA) × MatB</code>，一次吐出 <M>{String.raw`\hat{\mathbf{P}}^T`}</M> 的全部 4 个数！
              </p>
              <p>
                总残差平方和 <M>{String.raw`\mathrm{SSE} = \frac{53}{39} \approx 1.3590`}</M>，且 <M>{String.raw`\mathbf{A}^T\mathbf{r}_x = \mathbf{0},\; \mathbf{A}^T\mathbf{r}_y = \mathbf{0}`}</M> 严格正交 ✓。
              </p>
            </>
          }
        />

        <BlogCallout kind="template" title="阶段通关：Assignment 1 前 60 分全部到手">
          <p>
            Q1 (10分) + Q2 (15分) + Q3 (15分) + Q4 (20分) = <strong>60 分已经全部拿下</strong>。剩下的 Q5 (40分) 属于谱分解与 SVD，点下方进入<strong>第 4 章 · 矩阵分解与 SVD</strong>继续通关！
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
