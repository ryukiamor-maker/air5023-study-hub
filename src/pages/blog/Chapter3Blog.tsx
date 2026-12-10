import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  ExerciseBox,
  InlineVideoStrip,
  Prose,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  LeastSquaresA1Q4Demo,
  ProjectionGramSchmidtDemo,
} from '@/src/components/demos/Chapter3Demos';

const TOC: TocHeading[] = [
  { id: 'ch3-norm', num: '01', title: '范数与距离：为什么有 L1、L2 和 L∞？' },
  { id: 'ch3-inner', num: '02', title: '点积、柯西不等式与一般内积空间' },
  { id: 'ch3-proj', num: '03', title: '正交投影、单位正交基捷径与直和' },
  { id: 'ch3-gs', num: '04', title: 'Gram–Schmidt 正交化（交互实验 + 例题）' },
  { id: 'ch3-ls', num: '05', title: '最小二乘与正规方程 AᵀAx̂ = Aᵀb' },
  { id: 'ch3-a1q2', num: '06', title: '作业真题精解：Assignment 1 Q2 (15 pts)' },
  { id: 'ch3-a1q3', num: '07', title: '作业真题精解：Assignment 1 Q3 (15 pts)' },
  { id: 'ch3-a1q4', num: '08', title: '作业真题精解：Assignment 1 Q4(2) (10 pts)' },
];

export function Chapter3Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 03 · LECTURE 3 + ASSIGNMENT 1"
      metaLine="Lecture 3 Part 1 & 2 · 覆盖全部核心例题 + A1 Q2 (15分)、Q3 (15分)、Q4(2) (10分)"
      title="内积空间、正交投影、Gram–Schmidt 与最小二乘：机器人拟合的核心武器"
      subtitle="第 2 章只有加法和缩放，还量不了“多长”、也量不了“成多少度角”。第 3 章引入内积与范数后，几何直觉瞬间拉满：投影 = 太阳打影子，Gram–Schmidt = 把歪坐标系掰直，最小二乘 = 找误差垂线最短的最佳拟合。读完本章直接拿下 Assignment 1 的 Q2、Q3、Q4(2) 整整 40 分！"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 3 part 1-Inner Product Space', label: 'Lecture 3 Part 1' },
        { id: 'Lecture 3 part 2-Orthogonal and Least Squares', label: 'Lecture 3 Part 2' },
        { id: 'Assignment 1', label: 'Assignment 1 (Q2, Q3, Q4)' },
      ]}
      prevChapter={{ route: 'blog-ch2', label: '第 2 章 · 向量空间与基变换' }}
      nextChapter={{ route: 'plan-day2', label: '前往 Day 2 · 矩阵分解与 SVD' }}
    >
      {/* 01 */}
      <BlogSection id="ch3-norm" num="01" title="范数与距离：为什么有 L1、L2 和 L∞？">
        <Prose>
          <p>
            <strong>范数（Norm, <M>{String.raw`\|\mathbf{x}\|`}</M>）</strong>就是“给任意向量量身高”的尺子，任何尺子只要满足 3 条常识公理就能叫范数：① 非负且仅零向量长度为 0；② 缩放 <M>{String.raw`\|\alpha \mathbf{x}\| = |\alpha|\,\|\mathbf{x}\|`}</M>；③ 三角不等式 <M>{String.raw`\|\mathbf{x}+\mathbf{y}\| \le \|\mathbf{x}\| + \|\mathbf{y}\|`}</M>（两点之间直线最短）。
          </p>
          <p>
            机器人规划里最常用 3 把尺子（Lecture 3 Part 1 P5–P6）：
          </p>
        </Prose>

        {/* Unvalley-style monochrome SVG comparing L1, L2, Linf unit balls */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[560px] rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 510 175" className="h-auto w-full" role="img" aria-label="L1 L2 L无穷 单位球几何形状对比">
              {/* L1 Diamond */}
              <g transform="translate(85, 82)">
                <line x1="-58" y1="0" x2="58" y2="0" stroke="var(--qi-line-strong)" />
                <line x1="0" y1="-58" x2="0" y2="58" stroke="var(--qi-line-strong)" />
                <polygon points="0,-45 45,0 0,45 -45,0" fill="var(--qi-wash)" stroke="var(--qi-ink)" strokeWidth="1.8" />
                <text x="0" y="74" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">L₁ 曼哈顿范数</text>
                <text x="0" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">|x₁| + |x₂| = 1</text>
              </g>
              {/* L2 Circle */}
              <g transform="translate(255, 82)">
                <line x1="-58" y1="0" x2="58" y2="0" stroke="var(--qi-line-strong)" />
                <line x1="0" y1="-58" x2="0" y2="58" stroke="var(--qi-line-strong)" />
                <circle cx="0" cy="0" r="45" fill="var(--qi-k-chat)" fillOpacity="0.12" stroke="var(--qi-k-chat)" strokeWidth="2.2" />
                <text x="0" y="74" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-k-chat)">L₂ 欧氏范数 (本课主力)</text>
                <text x="0" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">√(x₁² + x₂²) = 1</text>
              </g>
              {/* L_inf Square */}
              <g transform="translate(425, 82)">
                <line x1="-58" y1="0" x2="58" y2="0" stroke="var(--qi-line-strong)" />
                <line x1="0" y1="-58" x2="0" y2="58" stroke="var(--qi-line-strong)" />
                <rect x="-45" y="-45" width="90" height="90" fill="var(--qi-wash)" stroke="var(--qi-ink)" strokeWidth="1.8" />
                <text x="0" y="74" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">L∞ 无穷范数</text>
                <text x="0" y="88" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">max(|x₁|,|x₂|) = 1</text>
              </g>
            </svg>
          </div>
        </div>

        <Prose>
          <p>
            把任意非零向量 <M>{String.raw`\mathbf{v}`}</M> 除以自己的长度，就得到同方向的<strong>单位向量（Normalization）</strong>：
            <M>{String.raw`\hat{\mathbf{u}} = \frac{\mathbf{v}}{\|\mathbf{v}\|}`}</M>（长度恒等于 1）。两向量距离就是差向量的长度：<M>{String.raw`d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\|`}</M>。
          </p>
        </Prose>

        <InlineVideoStrip
          label="本章配套本地视频（3B1B 点积直觉 + MIT 投影/最小二乘/Gram–Schmidt + 精剪例题）"
          codes={['D1_08', 'D1_12', 'D1_13', 'D1_14', 'D1_16', 'L3']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch3-inner" num="02" title="点积、柯西不等式与一般内积空间">
        <Prose>
          <p>
            在熟悉的 <M>{String.raw`\mathbb{R}^n`}</M> 里，<strong>点积（Dot Product）</strong>就是对应分量相乘再求和：
            <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = u_1v_1 + \cdots + u_nv_n = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`}</M>。
            由此立刻得到本课最重要的 3 个几何定理：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>正交判定（Orthogonality）：</strong><M>{String.raw`\mathbf{u} \perp \mathbf{v} \iff \mathbf{u}\cdot\mathbf{v} = 0`}</M>（90° 垂直，夹角余弦为 0）。
            </li>
            <li>
              <strong>柯西–施瓦茨不等式（Cauchy–Schwarz）：</strong><M>{String.raw`|\langle\mathbf{u},\mathbf{v}\rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`}</M>（因为 <M>{String.raw`|\cos\theta| \le 1`}</M>！）。
            </li>
            <li>
              <strong>勾股定理（Pythagorean Theorem）：</strong><M>{String.raw`\mathbf{u}\perp\mathbf{v} \iff \|\mathbf{u}+\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`}</M>。
            </li>
          </ul>
          <p>
            把点积推广到抽象空间，任何满足<strong>对称性、线性性、正定性</strong>（<M>{String.raw`\langle \mathbf{v},\mathbf{v}\rangle \ge 0`}</M> 且等于 0 当且仅当 <M>{String.raw`\mathbf{v}=\mathbf{0}`}</M>）的二元函数 <M>{String.raw`\langle\cdot,\cdot\rangle`}</M>，都叫<strong>一般内积</strong>！
          </p>
        </Prose>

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
              第 (1) 问像中学多项式乘法一样用分配律展开即可！第 (2) 问记死规律：加权点积 <M>{String.raw`\sum c_i u_i v_i`}</M> 成为合法内积的充要条件是<strong>所有权重 <M>{String.raw`c_i > 0`}</M></strong>；只要有一个负权重，立刻找一个反例让 <M>{String.raw`\langle\mathbf{v},\mathbf{v}\rangle < 0`}</M> 就能秒杀否决！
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
      <BlogSection id="ch3-proj" num="03" title="正交投影、单位正交基捷径与直和">
        <Prose>
          <p>
            想象正午太阳垂直照射到一条直线 <M>{String.raw`\mathbf{v}`}</M> 上，向量 <M>{String.raw`\mathbf{u}`}</M> 在 <M>{String.raw`\mathbf{v}`}</M> 上留下的影子，就是<strong>正交投影（Orthogonal Projection）</strong>：
          </p>
          <MathBlock label="VECTOR PROJECTION FORMULA">{String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\langle \mathbf{u}, \mathbf{v}\rangle}{\langle \mathbf{v}, \mathbf{v}\rangle}\,\mathbf{v}`}</MathBlock>
          <p>
            如果一组基 <M>{String.raw`B = \{\mathbf{u}_1, \dots, \mathbf{u}_n\}`}</M> 既<strong>两两垂直</strong>（<M>{String.raw`\langle\mathbf{u}_i,\mathbf{u}_j\rangle = 0`}</M>）又<strong>各自长度为 1</strong>（<M>{String.raw`\|\mathbf{u}_i\| = 1`}</M>），就叫<strong>单位正交基（Orthonormal Basis）</strong>！它给解题带来一个<strong>核武器级捷径</strong>：
          </p>
          <MathBlock label="ORTHONORMAL COORDINATE SHORTCUT（无需解方程组！）">{String.raw`\mathbf{w} = \langle\mathbf{w}, \mathbf{u}_1\rangle\mathbf{u}_1 + \langle\mathbf{w}, \mathbf{u}_2\rangle\mathbf{u}_2 + \cdots + \langle\mathbf{w}, \mathbf{u}_n\rangle\mathbf{u}_n`}</MathBlock>
          <p>
            同理，把一个向量 <M>{String.raw`\mathbf{v}`}</M> 投影到由单位正交基张成的子空间 <M>S</M> 上，也只需把它在每根基上的投影直接加起来：<M>{String.raw`\operatorname{proj}_S(\mathbf{v}) = \sum_{i=1}^{t} \langle\mathbf{v},\mathbf{u}_i\rangle\mathbf{u}_i`}</M>！并且剩余误差 <M>{String.raw`\mathbf{v} - \operatorname{proj}_S(\mathbf{v}) \in S^\perp`}</M> 与整个子空间垂直，从而有直和分解 <M>{String.raw`V = S \oplus S^\perp`}</M>。
          </p>
        </Prose>

        <ExerciseBox
          source="Lecture 3 Part 2 · P5, P14, P24 例题合集"
          title="向量投影、正交基坐标与子空间投影（含课件小笔误订正！）"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p><strong>(1) [P5]</strong> Find the orthogonal projection of <M>{String.raw`\mathbf{u}=(6,2,4)`}</M> onto <M>{String.raw`\mathbf{v}=(1,2,0)`}</M>.</p>
              <p><strong>(2) [P14]</strong> Find coordinates of <M>{String.raw`\mathbf{w}=(5,-5,2)`}</M> relative to orthonormal basis <M>{String.raw`B = \left\{(\frac{3}{5},\frac{4}{5},0),\; (-\frac{4}{5},\frac{3}{5},0),\; (0,0,1)\right\}`}</M>.</p>
              <p><strong>(3) [P24]</strong> Project <M>{String.raw`\mathbf{v}=(1,1,3)`}</M> onto <M>{String.raw`W = \operatorname{span}\{\mathbf{w}_1=(0,3,1),\; \mathbf{w}_2=(2,0,0)\}`}</M>.</p>
            </div>
          }
          thinking={
            <p>
              第 (3) 问先一眼检查 <M>{String.raw`\mathbf{w}_1\cdot\mathbf{w}_2 = 0`}</M>（它们已经正交！），所以直接套正交基投影公式 <M>{String.raw`\frac{\langle\mathbf{v},\mathbf{w}_1\rangle}{\langle\mathbf{w}_1,\mathbf{w}_1\rangle}\mathbf{w}_1 + \frac{\langle\mathbf{v},\mathbf{w}_2\rangle}{\langle\mathbf{w}_2,\mathbf{w}_2\rangle}\mathbf{w}_2`}</M>，甚至连开根号都不用！
            </p>
          }
          solution={
            <>
              <p>
                <strong>(1)</strong> <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = 6(1)+2(2)+4(0) = 10`}</M>，<M>{String.raw`\mathbf{v}\cdot\mathbf{v} = 1^2+2^2+0^2 = 5`}</M>，故：
                <M>{String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{10}{5}(1,2,0) = (2,4,0)`}</M>。
              </p>
              <p>
                <strong>(2)</strong> 因为 <M>B</M> 是单位正交基，直接做 3 次点积：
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
              <strong>课件小笔误提示：</strong>Lecture 3 Part 2 原稿 P24 最后一个分量印成了 <M>{String.raw`\frac{3}{3}`}</M>，实际 <M>{String.raw`\frac{6}{10} \times 1 = \frac{3}{5}`}</M>（验证残差 <M>{String.raw`\mathbf{e} = \mathbf{v} - \operatorname{proj}_W(\mathbf{v}) = (0, -\frac{4}{5}, \frac{12}{5})`}</M> 与 <M>{String.raw`\mathbf{w}_1=(0,3,1)`}</M> 点积为 <M>{String.raw`-\frac{12}{5} + \frac{12}{5} = 0`}</M> ✓！）。
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch3-gs" num="04" title="Gram–Schmidt 正交化（交互实验 + 例题）">
        <Prose>
          <p>
            单位正交基这么好用，那如果题目给我们的是一组歪歪扭扭的普通基 <M>{String.raw`\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}`}</M> 怎么办？
            <strong>Gram–Schmidt 过程</strong>就是一台“把斜坐标系拉直成 90° 单位正交基”的机器！核心动作只有一句：<strong>每进来一根新向量，就减掉它在前面所有已拉直向量上的影子，最后统一除以各自长度！</strong>
          </p>
        </Prose>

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
              零基础手算强烈推荐<strong>先正交（不算根号），最后一步统一归一化</strong>！这样全程只有干净分数，绝不会被根号绕晕。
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
              <strong>快捷验算：</strong>心算 3 对点积全为 0，3 个模长平方和全为 1，完美过关！如果想看手写规范步骤，可点上面的 <code>D1_16 精剪版</code>（仅 4 分钟）。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch3-ls" num="05" title="最小二乘与正规方程 AᵀAx̂ = Aᵀb">
        <Prose>
          <p>
            当方程个数多于未知数（比如 3 个传感器采样点，只有 2 个待定参数）时，方程组 <M>{String.raw`\mathbf{A}\mathbf{x} = \mathbf{b}`}</M> 往往<strong>无精确解</strong>——因为带噪观测向量 <M>{String.raw`\mathbf{b}`}</M> 飘在了列空间 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M> 之外！
          </p>
          <p>
            怎么办？既然到不了 <M>{String.raw`\mathbf{b}`}</M>，我们就在列空间 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M> 里找离 <M>{String.raw`\mathbf{b}`}</M> <strong>最近的那个点 <M>{String.raw`\mathbf{A}\hat{\mathbf{x}}`}</M></strong>——由第 3 节的投影最短距离定理，它就是 <M>{String.raw`\mathbf{b}`}</M> 在 <M>{String.raw`\operatorname{CS}(\mathbf{A})`}</M> 上的<strong>正交投影</strong>！
          </p>
          <p>
            此时误差向量 <M>{String.raw`\mathbf{r} = \mathbf{b} - \mathbf{A}\hat{\mathbf{x}}`}</M> 垂直于 <M>{String.raw`\mathbf{A}`}</M> 的每一列（即落入左零空间 <M>{String.raw`\operatorname{NS}(\mathbf{A}^T)`}</M>），写成矩阵就是<strong>大名鼎鼎的正规方程（Normal Equations）</strong>：
          </p>
          <MathBlock label="NORMAL EQUATIONS & UNIQUE LEAST SQUARES SOLUTION">{String.raw`\mathbf{A}^T(\mathbf{b} - \mathbf{A}\hat{\mathbf{x}}) = \mathbf{0} \iff \mathbf{A}^T\mathbf{A}\hat{\mathbf{x}} = \mathbf{A}^T\mathbf{b} \;\xRightarrow{\text{A 列满秩}}\; \hat{\mathbf{x}} = (\mathbf{A}^T\mathbf{A})^{-1}\mathbf{A}^T\mathbf{b}`}</MathBlock>
        </Prose>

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
              这其实就是拿直线 <M>y = c_0 + c_1 t</M> 去拟合 3 个不共线的点 <M>(1,0), (2,1), (3,3)</M>！直接 3 步出数：算 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> → 算 <M>{String.raw`\mathbf{A}^T\mathbf{b}`}</M> → 解 <M>{String.raw`2\times 2`}</M> 方程组！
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
      <BlogSection id="ch3-a1q2" num="06" title="作业真题精解：Assignment 1 Q2 (15 pts)">
        <ExerciseBox
          source="Assignment 1 · Q2"
          points="15 pts"
          title="Orthogonality and projections（全部 3 小问逐行精解）"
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
              这道 15 分题是纯粹的送分基本功！注意 <strong>第 (1) 问里 <M>b^2</M> 会神奇地互相抵消</strong>，瞬间降成一次方程；第 (2) 问别把分子分母搞反（投影到 <M>{String.raw`\mathbf{v}`}</M> 上，分母一定是 <M>{String.raw`\mathbf{v}\cdot\mathbf{v}`}</M>，后面乘的向量也是 <M>{String.raw`\mathbf{v}`}</M>！）。
            </p>
          }
          solution={
            <>
              <p><strong>(1) 正交条件 <M>{String.raw`\mathbf{u}\cdot\mathbf{v} = 0`}</M>：</strong></p>
              <MathBlock>{String.raw`\mathbf{u}\cdot\mathbf{v} = a^2 + 3(1) + (-b)(b) = a^2 - b^2 + 3 = 0`}</MathBlock>
              <p>将 <M>a = b + 1</M> 代入：</p>
              <MathBlock>{String.raw`(b + 1)^2 - b^2 + 3 = (b^2 + 2b + 1) - b^2 + 3 = 2b + 4 = 0 \implies b = -2,\quad a = b + 1 = -1`}</MathBlock>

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
              验证 (1)：<M>{String.raw`[-1,3,2]\cdot[-1,1,-2] = 1 + 3 - 4 = 0`}</M> ✓；验证 (2)：残差 <M>{String.raw`\mathbf{u}-\operatorname{proj}_{\mathbf{v}}\mathbf{u} = [0,2,-2]^T`}</M> 与 <M>{String.raw`\mathbf{v}=[3,1,1]^T`}</M> 点积为 <M>0 + 2 - 2 = 0</M> ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 07: Assignment 1 Q3 */}
      <BlogSection id="ch3-a1q3" num="07" title="作业真题精解：Assignment 1 Q3 (15 pts)">
        <ExerciseBox
          source="Assignment 1 · Q3"
          points="15 pts"
          title="Orthonormal basis and orthogonal matrices（全部 3 小问逐行精解）"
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
            <>
              <p>
                第 (1) 问要同时验证三件事：<strong>① 两两正交（3 个点积 = 0）；② 各自单位长度（3 个模长 = 1）；③ 补一句“3 个非零正交向量必线性无关，且个数等于 <M>{String.raw`\dim(\mathbb{R}^3)=3`}</M>，故构成单位正交基”</strong>（这句话是满分关键！）。
              </p>
              <p>
                第 (2) 问<strong>千万别硬解 3×3 方程组</strong>！直接用第 3 节的正交基捷径 <M>{String.raw`c_i = \langle\mathbf{x}, \mathbf{u}_i\rangle`}</M>，30 秒出答案！
              </p>
            </>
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
                因此 <M>{String.raw`\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}`}</M> 是由 3 个非零两两正交的单位向量组成的集合，必线性无关；又因 <M>{String.raw`\dim(\mathbb{R}^3) = 3`}</M>，故它们构成 <M>{String.raw`\mathbb{R}^3`}</M> 的一组单位正交基。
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
                因为 <M>{String.raw`\mathbf{Q}`}</M> 是 <M>{String.raw`3\times 3`}</M> 方阵且 <M>{String.raw`\mathbf{Q}^T\mathbf{Q} = \mathbf{I}_3`}</M>，故 <M>{String.raw`\mathbf{Q}`}</M> 是正交矩阵，且由方阵逆的唯一性立得 <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>（<M>{String.raw`\square`}</M>）。
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>帕塞瓦尔（Parseval）神级验算：</strong>旋转/正交基不改变向量长度！检查系数平方和：<M>{String.raw`c_1^2 + c_2^2 + c_3^2 = \frac{100}{9} + 2 + \frac{8}{9} = \frac{126}{9} = 14 = \|\mathbf{x}\|^2`}</M> ✓！三个系数连小数点都不会错！
            </p>
          }
        />
      </BlogSection>

      {/* 08: Assignment 1 Q4(2) */}
      <BlogSection id="ch3-a1q4" num="08" title="作业真题精解：Assignment 1 Q4(2) (10 pts)">
        <Prose>
          <p>
            终于来到前 3 章的压轴综合题！这里没有精确角度 <M>{String.raw`\theta`}</M>，而是给了你 3 对带噪的雷达观测配对点，要求用最小二乘反推出最佳 2×2 线性变换矩阵 <M>{String.raw`\mathbf{P}`}</M>。先在下面的交互实验里亲自调一调参数，感受一下「正规方程最优解」的威力：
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
            <>
              <p>
                <strong>零基础最怕卡壳的地方：</strong>矩阵 <M>{String.raw`\mathbf{P}`}</M> 里有 4 个未知数 <M>a,b,c,d</M>，怎么写成熟悉的 <M>{String.raw`\mathbf{A}\mathbf{x} \approx \mathbf{b}`}</M>？
              </p>
              <p>
                <strong>秒解技巧：按行拆开！</strong>
                <M>X_R = a X_W + b Y_W</M> 只含 <M>(a, b)</M>，<M>Y_R = c X_W + d Y_W</M> 只含 <M>(c, d)</M>，互不干扰！而且它们共享<strong>完全同一张 3×2 设计矩阵 <M>{String.raw`\mathbf{A}`}</M></strong>，只需算一次 <M>{String.raw`(\mathbf{A}^T\mathbf{A})^{-1}`}</M>，两行参数一起出炉！
              </p>
            </>
          }
          solution={
            <>
              <p><strong>第 1 步：把 3 组点写成两个共享 <M>{String.raw`\mathbf{A}`}</M> 的超定线性系统：</strong></p>
              <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix},\qquad \mathbf{b}_x = \begin{bmatrix}2\\ 3\\ 3\end{bmatrix},\qquad \mathbf{b}_y = \begin{bmatrix}2\\ 5\\ 1\end{bmatrix}`}</MathBlock>
              <p>总残差平方和自然拆分为两项独立之和：<M>{String.raw`\min_{a,b,c,d} \bigl(\|\mathbf{A}\begin{bmatrix}a\\b\end{bmatrix} - \mathbf{b}_x\|_2^2 + \|\mathbf{A}\begin{bmatrix}c\\d\end{bmatrix} - \mathbf{b}_y\|_2^2\bigr)`}</M>。</p>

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
                <strong>计算器 30 秒必做核验：</strong>把 <code>MatA = [[2,3],[4,5],[3,2]]</code> 存入计算器，直接按 <code>(Trn(MatA)×MatA)⁻¹ × Trn(MatA) × MatB</code>（其中 <code>MatB = [[2,2],[3,5],[3,1]]</code> 是 3×2 矩阵！），一次按键直接吐出 <M>{String.raw`\hat{\mathbf{P}}^T`}</M> 的全部 4 个数，零心算失误！
              </p>
              <p>
                总残差平方和 <M>{String.raw`\mathrm{SSE} = \frac{53}{39} \approx 1.3590`}</M>，且 <M>{String.raw`\mathbf{A}^T\mathbf{r}_x = \mathbf{0},\; \mathbf{A}^T\mathbf{r}_y = \mathbf{0}`}</M> 严格正交 ✓。
              </p>
            </>
          }
        />

        <BlogCallout kind="template" title="恭喜通关前 3 章！你现在已经彻底拿下 Assignment 1 的前 60 分">
          <p>
            Assignment 1 全卷 100 分里，Q1 (10分) + Q2 (15分) + Q3 (15分) + Q4 (20分) = <strong>60 分已经全部被前 3 章精讲打通</strong>！剩下的 Q5 (40分) 属于 Lecture 4（谱分解与 SVD），你可以先去「五天计划 · Day 2」配合本地视频拿下它，随时想继续让我把第 4–10 章也写成同款图文精讲博客，告诉我一声即可！
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
