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
import {
  DecompositionSelectorDemo,
  SvdGeometryDemo,
} from '@/src/components/demos/Chapter4Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch4-why', num: '01–02', title: '五大分解总览与 LU', role: '高斯消元存档' },
  { id: 'ch4-spd-chol', num: '03–04', title: 'SPD、Cholesky 与 QR', role: '对称与正交加速' },
  { id: 'ch4-spectral', num: '05–06', title: '谱分解与奇异值 SVD', role: '几何旋转拉伸' },
  { id: 'ch4-a1q5', num: '07', title: 'Assignment 1 Q5 精解', role: '40 分压轴实战' },
];

const TOC: TocHeading[] = [
  { id: 'ch4-why', num: '01', title: '为什么拆矩阵？五大分解一张决策总表' },
  { id: 'ch4-lu', num: '02', title: 'LU 分解与部分主元 PA = LU（高斯消元存档）' },
  { id: 'ch4-spd-chol', num: '03', title: '特殊矩阵、二次型、SPD 与 Cholesky 分解' },
  { id: 'ch4-qr', num: '04', title: 'QR 分解 A = QR：稳定解最小二乘' },
  { id: 'ch4-spectral', num: '05', title: '谱分解 S = QΛQᵀ 与相似对角化' },
  { id: 'ch4-svd', num: '06', title: '奇异值分解 SVD：旋转 → 拉伸 → 再旋转' },
  { id: 'ch4-a1q5', num: '07', title: '作业压轴精解：Assignment 1 Q5 (40 pts!)' },
];

export function Chapter4Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 04 · LECTURE 4 + ASSIGNMENT 1 Q5"
      title="矩阵分解全家桶与奇异值分解（SVD）"
      subtitle="零基础完全自洽版：在讲每个分解算法之前，先把初等行变换、三角矩阵代换、对称与正交矩阵、二次型能量碗以及 AᵀA 为何恒半正定用具体小例子与几何图示补齐；再系统打通 LU、Cholesky、QR、谱分解与 SVD 五大工具，逐行拿下 Assignment 1 分值最高的 Q5（40 分）。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 4 part 1-Matrix Decomposition', label: 'Lecture 4 Part 1' },
        { id: 'Lecture 4 part 2-Spectral and SVD', label: 'Lecture 4 Part 2' },
        { id: 'Assignment 1', label: 'Assignment 1 (Q5 · 40分)' },
      ]}
      prevChapter={{ route: 'blog-ch3', label: '第 3 章 · 内积与最小二乘' }}
      nextChapter={{ route: 'blog-ch5', label: '第 5 章 · 刚体位姿与标准 DH' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch4-why"
        num="01"
        title="为什么拆矩阵？五大分解一张决策总表"
        bridge="前两章我们学会了用矩阵描述坐标变换和最小二乘，但直接硬算逆矩阵 A⁻¹ 既慢又容易放大误差。把复杂矩阵拆成性质简单的基本零件，是所有高效数值算法的核心。"
      >
        <ConceptCard
          term="矩阵分解的底层思想"
          english="Matrix Decomposition / Factorization"
        >
          <p>
            在机器人控制与计算机视觉中，我们频繁求解线性方程 <M>{String.raw`\mathbf{A}\mathbf{x}=\mathbf{b}`}</M>、计算最小二乘、压缩点云或分析系统能量。若每次都直接求逆 <M>{String.raw`\mathbf{A}^{-1}`}</M>，不仅计算量大，而且当矩阵接近奇异（病态）时，浮点舍入误差会被急剧放大。
          </p>
          <p>
            <strong>矩阵分解</strong>的逻辑与整数的质因数分解（如 <M>{String.raw`12 = 2 \times 2 \times 3`}</M>）完全一致：把一个难以直接处理的矩阵 <M>{String.raw`\mathbf{A}`}</M>，改写成两三个<strong>结构极简</strong>的矩阵乘积：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>三角矩阵（<M>{String.raw`\mathbf{L}, \mathbf{U}, \mathbf{R}`}</M>）：</strong>解方程无需再消元，逐行代入即可在 <M>{String.raw`O(n^2)`}</M> 时间内求得精确解。
            </li>
            <li>
              <strong>正交矩阵（<M>{String.raw`\mathbf{Q}, \mathbf{U}, \mathbf{V}`}</M>）：</strong>几何上是刚体旋转或镜像，求逆只需转置 <M>{String.raw`\mathbf{Q}^{-1}=\mathbf{Q}^T`}</M>，且完全不放大误差（<M>{String.raw`\|\mathbf{Q}\mathbf{x}\|_2 = \|\mathbf{x}\|_2`}</M>）。
            </li>
            <li>
              <strong>对角矩阵（<M>{String.raw`\mathbf{\Lambda}, \mathbf{\Sigma}, \mathbf{D}`}</M>）：</strong>各个坐标维度彻底解耦，求幂、求逆、判断正定或截断小噪声只需逐个查看对角元素。
            </li>
          </ul>
        </ConceptCard>

        {/* Clean decision summary table */}
        <div className="qi-blog-prose my-1 overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-2xl bg-card text-left text-small shade-1 ring-1 ring-inset ring-border">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-3.5 py-2.5">分解方法</th>
                <th className="px-3.5 py-2.5">公式</th>
                <th className="px-3.5 py-2.5">适用前提</th>
                <th className="px-3.5 py-2.5">核心用途 / 机器人场景</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-(--qi-ink-2)">
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">LU 分解</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = LU (PA = LU)</td>
                <td className="px-3.5 py-2.5">方阵 <M>{String.raw`n\times n`}</M></td>
                <td className="px-3.5 py-2.5">同一 <M>{String.raw`\mathbf{A}`}</M> 反复解多个右端项 <M>{String.raw`\mathbf{A}\mathbf{x}=\mathbf{b}_k`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">Cholesky</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = LLᵀ / L₁DL₁ᵀ</td>
                <td className="px-3.5 py-2.5">对称正定 (SPD)</td>
                <td className="px-3.5 py-2.5">速度约为 LU 两倍；解正规方程 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M>、协方差、卡尔曼滤波</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">QR 分解</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = QR</td>
                <td className="px-3.5 py-2.5">列满秩 <M>{String.raw`m\times n\;(m\ge n)`}</M></td>
                <td className="px-3.5 py-2.5">数值最稳的最小二乘解法 <M>{String.raw`\mathbf{R}\hat{\mathbf{x}}=\mathbf{Q}^T\mathbf{b}`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">谱分解</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">S = QΛQᵀ</td>
                <td className="px-3.5 py-2.5">实对称方阵 <M>{String.raw`\mathbf{S}^T=\mathbf{S}`}</M></td>
                <td className="px-3.5 py-2.5">二次型能量椭球主轴、正定性判定、协方差主成分</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">SVD (通用)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = UΣVᵀ</td>
                <td className="px-3.5 py-2.5"><strong>任意 <M>{String.raw`m\times n`}</M> 矩阵</strong></td>
                <td className="px-3.5 py-2.5">伪逆 <M>{String.raw`\mathbf{A}^+`}</M>（逆运动学奇异区）、ICP 点云配准、PCA 降维压缩</td>
              </tr>
            </tbody>
          </table>
        </div>

        <DecompositionSelectorDemo />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch4-lu"
        num="02"
        title="LU 分解与部分主元 PA = LU（高斯消元存档）"
        bridge="第一种分解专门针对一般方阵方程 Ax = b。先用一个 2×2 算术例子看懂「初等行变换」和「三角矩阵代换」，再看 LU 分解就会一目了然。"
      >
        <PrereqBox title="前置补课：初等行变换、上下三角矩阵与前代 / 回代（2×2 实例）">
          <p>
            <strong>1. 初等行变换（Row Elimination）：</strong>解方程组时，把「某一行减去另一行的 <M>m</M> 倍」写成 <M>{String.raw`R_2 \leftarrow R_2 - m R_1`}</M>，方程组的解保持不变，目标是把主对角线下方的数字逐个清零。
          </p>
          <p>
            <strong>2. 什么是上三角矩阵 <M>{String.raw`\mathbf{U}`}</M> 与下三角矩阵 <M>{String.raw`\mathbf{L}`}</M>？</strong>
            <M>{String.raw`\mathbf{U}`}</M>（Upper）的主对角线<strong>下方全为 0</strong>；<M>{String.raw`\mathbf{L}`}</M>（Lower）的主对角线<strong>上方全为 0</strong>。若 <M>{String.raw`\mathbf{L}`}</M> 对角线全是 1，称为<strong>单位下三角矩阵</strong>。
          </p>
          <p>
            <strong>3. 为什么三角方程能瞬间解出？看一个具体 2×2 例子：</strong>
            设 <M>{String.raw`\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}`}</M>，<M>{String.raw`\mathbf{b} = \begin{bmatrix} 5 \\ 17 \end{bmatrix}`}</M>。
            做一次行变换 <M>{String.raw`R_2 \leftarrow R_2 - 3 R_1`}</M>（乘子 <M>{String.raw`m = 6/2 = 3`}</M>）清零左下角，同时把乘子 <M>3</M> 记入 <M>{String.raw`\mathbf{L}`}</M>：
          </p>
          <MathBlock>{String.raw`\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix} = \underbrace{\begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}}_{\mathbf{L}\text{（下三角）}} \underbrace{\begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}}_{\mathbf{U}\text{（上三角）}}`}</MathBlock>
          <p>
            现在解 <M>{String.raw`\mathbf{L}\mathbf{y}=\mathbf{b}`}</M>（<strong>前代 Forward Substitution</strong>，从上往下，每行只多 1 个未知数）和 <M>{String.raw`\mathbf{U}\mathbf{x}=\mathbf{y}`}</M>（<strong>回代 Backward Substitution</strong>，从下往上）：
          </p>
          <MathBlock>{String.raw`\begin{cases} 1\cdot y_1 = 5 \implies y_1 = 5 \\ 3y_1 + y_2 = 17 \implies y_2 = 17 - 15 = 2 \end{cases} \qquad\Longrightarrow\qquad \begin{cases} 2x_2 = 2 \implies x_2 = 1 \\ 2x_1 + x_2 = 5 \implies x_1 = 2 \end{cases}`}</MathBlock>
          <p>
            验算：<M>{String.raw`2(2)+1(1)=5,\; 6(2)+5(1)=17`}</M>。全程没有求逆、没有再消元，哪怕矩阵换成 <M>{String.raw`1000\times 1000`}</M>，换一组新 <M>{String.raw`\mathbf{b}`}</M> 也只需重复这两步 <M>{String.raw`O(n^2)`}</M> 的简单加减乘除！
          </p>
        </PrereqBox>

        <TheoremCard
          title="LU 分解与两步三角求解（Lecture 4 Part 1 · P7–P13）"
          formula={String.raw`\mathbf{A} = \mathbf{E}_1^{-1} \mathbf{E}_2^{-1} \cdots \mathbf{U} = \mathbf{L}\mathbf{U}, \qquad \mathbf{A}\mathbf{x} = \mathbf{b} \iff \begin{cases} \mathbf{L}\mathbf{y} = \mathbf{b} & \text{（前代：} y_1 \to y_n\text{）} \\ \mathbf{U}\mathbf{x} = \mathbf{y} & \text{（回代：} x_n \to x_1\text{）} \end{cases}`}
          parts={[
            {
              token: <M>{String.raw`\mathbf{U}`}</M>,
              meaning: <>上三角矩阵：就是对 <M>{String.raw`\mathbf{A}`}</M> 做完标准高斯消元后得到的阶梯形矩阵。</>,
            },
            {
              token: <M>{String.raw`\mathbf{L}`}</M>,
              meaning: <>单位下三角矩阵：主对角线全为 1，下三角第 <M>(i, j)</M> 格直接填入消元时的<strong>正乘子 <M>{String.raw`l_{ij}`}</M></strong>。</>,
            },
            {
              token: <>为何填正号？</>,
              meaning: <>消元等价于左乘含负乘子 <M>{String.raw`-l_{ij}`}</M> 的初等阵 <M>{String.raw`\mathbf{E}_k`}</M>，移到等号右侧求逆 <M>{String.raw`\mathbf{E}_k^{-1}`}</M> 恰好把负号变正号，且按列右乘互不干扰。</>,
            },
          ]}
        />

        <BlogCallout kind="pitfall" title="两大必考追问：LU 唯一吗？主元遇到 0 怎么办？">
          <p>
            <strong>① 唯一性（L4P1 P13）：</strong>如果不规定对角线，LU 分解<strong>不唯一</strong>。例如把 <M>{String.raw`\mathbf{L}`}</M> 的第 1 列乘 6、同时把 <M>{String.raw`\mathbf{U}`}</M> 的第 1 行除以 6，乘积 <M>{String.raw`\mathbf{L}\mathbf{U}`}</M> 不变。只有固定 <M>{String.raw`\mathbf{L}`}</M> 对角线全为 1（<strong>Doolittle 分解</strong>）或固定 <M>{String.raw`\mathbf{U}`}</M> 对角线全为 1（<strong>Crout 分解</strong>）时，无行交换的 LU 分解才唯一。
          </p>
          <p>
            <strong>② 部分主元选择（Partial Pivoting, <M>{String.raw`\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}`}</M>）：</strong>若消元过程中对角主元为 <M>0</M>（或极小如 <M>{String.raw`10^{-12}`}</M> 导致除法误差剧增），应先把当前列下方绝对值最大的行换到主元行。记录行交换的置换矩阵记为 <M>{String.raw`\mathbf{P}`}</M>，关系式变为 <M>{String.raw`\mathbf{P}\mathbf{A} = \mathbf{L}\mathbf{U}`}</M>，求解时先算 <M>{String.raw`\mathbf{L}\mathbf{y} = \mathbf{P}\mathbf{b}`}</M> 再回代 <M>{String.raw`\mathbf{U}\mathbf{x} = \mathbf{y}`}</M>。
          </p>
        </BlogCallout>

        <ExerciseBox
          source="Lecture 4 Part 1 · P7–P13 原题"
          title="3×3 矩阵完整 LU 分解并两步代入求解 Ax = b"
          prompt={
            <p>
              对矩阵 <M>{String.raw`A = \begin{bmatrix} 6 & -2 & 2 \\ 12 & -8 & 6 \\ 3 & -13 & 2 \end{bmatrix}`}</M> 做 LU 分解（要求 <M>L</M> 为单位下三角矩阵），并用分解结果求解 <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M>，其中 <M>{String.raw`\mathbf{b} = \begin{bmatrix} 8 \\ 14 \\ -17 \end{bmatrix}`}</M>。
            </p>
          }
          thinking={
            <p>
              按标准高斯消元自左向右消去下三角。草稿纸可左右分栏：左侧做消元生成 <M>U</M>，右侧先画好单位下三角模板 <M>L</M>（对角填 1、右上填 0），每做一次 <M>{String.raw`R_i \leftarrow R_i - l_{ij} R_j`}</M>，随手把正乘子 <M>{String.raw`l_{ij}`}</M> 填进 <M>L</M> 的第 <M>(i, j)</M> 格。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '消去第 1 列主元下方（主元 = 6）',
                  body: (
                    <>
                      <p>
                        第 2 行减去 <M>{String.raw`l_{21} = \frac{12}{6} = 2`}</M> 倍第 1 行；第 3 行减去 <M>{String.raw`l_{31} = \frac{3}{6} = \frac{1}{2}`}</M> 倍第 1 行：
                      </p>
                      <MathBlock>{String.raw`E_1 A = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ -\tfrac{1}{2} & 0 & 1 \end{bmatrix} \begin{bmatrix} 6 & -2 & 2 \\ 12 & -8 & 6 \\ 3 & -13 & 2 \end{bmatrix} = \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & -12 & 1 \end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '消去第 2 列主元下方（主元 = −4），得到 U',
                  body: (
                    <>
                      <p>
                        第 3 行减去 <M>{String.raw`l_{32} = \frac{-12}{-4} = 3`}</M> 倍第 2 行，立即得到上三角矩阵 <M>U</M>：
                      </p>
                      <MathBlock>{String.raw`U = E_2 (E_1 A) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -3 & 1 \end{bmatrix} \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & -12 & 1 \end{bmatrix} = \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & 0 & -5 \end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '直接拼装 L = E₁⁻¹E₂⁻¹（把正乘子原样填入下三角）',
                  body: (
                    <MathBlock>{String.raw`L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ \tfrac{1}{2} & 3 & 1 \end{bmatrix}, \qquad U = \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & 0 & -5 \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '正向代入求解 Ly = b',
                  body: (
                    <MathBlock>{String.raw`\begin{cases} y_1 = 8 \\ 2y_1 + y_2 = 14 \implies y_2 = 14 - 16 = -2 \\ \tfrac{1}{2}y_1 + 3y_2 + y_3 = -17 \implies y_3 = -17 - 4 - (-6) = -15 \end{cases} \implies \mathbf{y} = \begin{bmatrix} 8 \\ -2 \\ -15 \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '回代求解 Ux = y',
                  body: (
                    <MathBlock>{String.raw`\begin{cases} -5x_3 = -15 \implies x_3 = 3 \\ -4x_2 + 2x_3 = -2 \implies -4x_2 = -8 \implies x_2 = 2 \\ 6x_1 - 2x_2 + 2x_3 = 8 \implies 6x_1 = 6 \implies x_1 = 1 \end{cases} \implies \mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>快速验算：</strong>将 <M>{String.raw`\mathbf{x}=[1,2,3]^T`}</M> 代回 <M>{String.raw`A\mathbf{x}`}</M>：第 1 行 <M>{String.raw`6(1)-2(2)+2(3)=8`}</M>、第 2 行 <M>{String.raw`12(1)-8(2)+6(3)=14`}</M>、第 3 行 <M>{String.raw`3(1)-13(2)+2(3)=-17`}</M>，全部吻合。同时由 <M>{String.raw`\det(A)=\det(L)\det(U)=1\times(6\times(-4)\times(-5))=120`}</M>，LU 分解也同步给出了行列式。
            </p>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch4-spd-chol"
        num="03"
        title="特殊矩阵、二次型、SPD 与 Cholesky 分解"
        bridge="一般方阵用 LU 分解；如果矩阵具备「对称」和「正定」两大优良结构（例如最小二乘的 AᵀA、协方差矩阵、动能惯量阵），就可以用速度翻倍且完全无需选主元的 Cholesky 分解。"
      >
        <PrereqBox title="前置补课：对称矩阵、正交矩阵，以及二次型 xᵀAx 展开后长什么样？">
          <p>
            <strong>1. 对称矩阵（Symmetric Matrix, <M>{String.raw`\mathbf{A}^T = \mathbf{A}`}</M>）：</strong>沿主对角线镜像对称，即任意位置都满足 <M>{String.raw`a_{ij} = a_{ji}`}</M>（例如 <M>{String.raw`\begin{bmatrix}2 & 1\\ 1 & 2\end{bmatrix}`}</M>）。
          </p>
          <p>
            <strong>2. 正交矩阵（Orthogonal Matrix, <M>{String.raw`\mathbf{Q}^T\mathbf{Q} = \mathbf{I}`}</M>）：</strong>各列都是互相垂直、长度为 1 的单位向量，因此 <M>{String.raw`\mathbf{Q}^{-1} = \mathbf{Q}^T`}</M>。它在几何上就是<strong>刚体旋转或镜像</strong>——完全保持向量长度和夹角不变：
          </p>
          <MathBlock>{String.raw`\|\mathbf{Q}\mathbf{x}\|_2^2 = (\mathbf{Q}\mathbf{x})^T(\mathbf{Q}\mathbf{x}) = \mathbf{x}^T\underbrace{\mathbf{Q}^T\mathbf{Q}}_{\mathbf{I}}\mathbf{x} = \mathbf{x}^T\mathbf{x} = \|\mathbf{x}\|_2^2`}</MathBlock>
          <p>
            <strong>3. 二次型（Quadratic Form）<M>{String.raw`\mathbf{x}^T\mathbf{A}\mathbf{x}`}</M> 到底是什么？</strong>
            拿一个具体的 <M>{String.raw`2\times 2`}</M> 对称矩阵 <M>{String.raw`\mathbf{A} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}`}</M> 与向量 <M>{String.raw`\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}`}</M> 实际乘开：
          </p>
          <MathBlock>{String.raw`\mathbf{x}^T\mathbf{A}\mathbf{x} = \begin{bmatrix} x_1 & x_2 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = 2x_1^2 + 2x_1 x_2 + 2x_2^2 = (x_1 + x_2)^2 + x_1^2 + x_2^2`}</MathBlock>
          <p>
            结果是一个关于 <M>x_1, x_2</M> 的纯二次标量函数！因为右边是三个平方相加，只要 <M>{String.raw`\mathbf{x}\neq\mathbf{0}`}</M> 就<strong>严格大于 0</strong>——在三维空间画出高度 <M>{String.raw`z = \mathbf{x}^T\mathbf{A}\mathbf{x}`}</M>，它正好是一只<strong>开口向上的能量碗（唯一最低点在原点）</strong>，这就是<strong>正定（Positive Definite）</strong>的几何本质！
            反观 <M>{String.raw`\mathbf{B} = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}`}</M>，展开为 <M>{String.raw`x_1^2 - x_2^2`}</M>，沿 <M>x_1</M> 方向向上翘、沿 <M>x_2</M> 方向向下弯，形成<strong>马鞍面（不定矩阵）</strong>。
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch4_spd_bowl.png"
          alt="不定二次型的马鞍面与对称正定矩阵的能量碗三维曲面对比图"
          title="几何直觉：不定二次型的马鞍面 vs 正定矩阵（SPD）的能量碗"
          maxWidth={500}
          caption={
            <>
              <strong>左图（不定矩阵）：</strong>曲面既有高于 0 的暖色区域，也有跌破 0 的蓝色凹陷，形如马鞍，不存在全局最低点；<strong>右图（对称正定矩阵 SPD）：</strong>对任意非零向量恒有 <M>{String.raw`\mathbf{x}^T\mathbf{A}\mathbf{x} > 0`}</M>，曲面呈开口向上的严格凸抛物面碗，在原点处取得唯一全局最小值 0（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <ConceptCard
          term="特殊矩阵与二次型核心性质"
          english="Symmetric, Skew-Symmetric & Quadratic Forms (L4P1 P25–P39)"
          example={
            <>
              <strong>从二次型写回对称矩阵（L4P1 P36）：</strong>平方项系数放主对角线，交叉项 <M>{String.raw`c_{ij} x_i x_j`}</M> <strong>平分两半</strong>放进 <M>(i, j)</M> 与 <M>(j, i)</M>：
              <MathBlock className="my-2">{String.raw`Q(\mathbf{x}) = 5x_1^2 + 3x_2^2 + 2x_3^2 - x_1 x_2 + 8x_2 x_3 = \mathbf{x}^T \begin{bmatrix} 5 & -\tfrac{1}{2} & 0 \\ -\tfrac{1}{2} & 3 & 4 \\ 0 & 4 & 2 \end{bmatrix} \mathbf{x}`}</MathBlock>
            </>
          }
        >
          <ul className="qi-arrow-list">
            <li>
              <strong>实对称矩阵（<M>{String.raw`\mathbf{A}^T = \mathbf{A}`}</M>）：</strong>三大核心性质——① 所有特征值必为<strong>实数</strong>；② 不同特征值对应的特征向量<strong>自动正交</strong>；③ 必存在正交矩阵 <M>{String.raw`\mathbf{Q}`}</M> 将其对角化为 <M>{String.raw`\mathbf{Q}^T \mathbf{A} \mathbf{Q} = \mathbf{\Lambda}`}</M>。
            </li>
            <li>
              <strong>反对称矩阵（Skew-Symmetric, <M>{String.raw`\mathbf{W}^T = -\mathbf{W}`}</M>）：</strong>主对角元必全为 0，且对任意向量恒有 <M>{String.raw`\mathbf{x}^T \mathbf{W} \mathbf{x} = 0`}</M>（因为标量的转置等于自身：<M>{String.raw`\mathbf{x}^T \mathbf{W} \mathbf{x} = (\mathbf{x}^T \mathbf{W} \mathbf{x})^T = \mathbf{x}^T \mathbf{W}^T \mathbf{x} = -\mathbf{x}^T \mathbf{W} \mathbf{x}`}</M>）。因此，任意方阵可唯一拆为对称部与反对称部之和 <M>{String.raw`\mathbf{M} = \frac{\mathbf{M}+\mathbf{M}^T}{2} + \frac{\mathbf{M}-\mathbf{M}^T}{2}`}</M>，且二次型 <M>{String.raw`\mathbf{x}^T\mathbf{M}\mathbf{x}`}</M> <strong>仅由对称部决定</strong>。
            </li>
            <li>
              <strong><M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 与 <M>{String.raw`\mathbf{A}\mathbf{A}^T`}</M> 恒对称半正定：</strong>对任意实矩阵 <M>{String.raw`\mathbf{A}`}</M>（含长方形矩阵），有 <M>{String.raw`\mathbf{x}^T(\mathbf{A}^T\mathbf{A})\mathbf{x} = \|\mathbf{A}\mathbf{x}\|_2^2 \ge 0`}</M>，所有特征值必满足 <M>{String.raw`\lambda_i \ge 0`}</M>；当且仅当 <M>{String.raw`\mathbf{A}`}</M> 列满秩（<M>{String.raw`\mathbf{A}\mathbf{x}=\mathbf{0} \iff \mathbf{x}=\mathbf{0}`}</M>）时，<M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 严格<strong>对称正定（SPD）</strong>。
            </li>
          </ul>
        </ConceptCard>

        <BlogCallout kind="template" title="考试高频：判断实对称矩阵 A 是否正定（SPD）的 4 条等价法则">
          <p>
            对实对称矩阵 <M>{String.raw`\mathbf{A} = \mathbf{A}^T`}</M>，以下四条条件<strong>完全等价</strong>（考试任选最易计算的一条验证即可）：
          </p>
          <p>
            ① <strong>能量定义：</strong>对一切非零 <M>{String.raw`\mathbf{x}\neq\mathbf{0}`}</M>，<M>{String.raw`\mathbf{x}^T \mathbf{A} \mathbf{x} > 0`}</M>（开口向上的严格凸能量碗）。<br />
            ② <strong>特征值判据：</strong>所有特征值严格大于零（<M>{String.raw`\lambda_1, \dots, \lambda_n > 0`}</M>）。<em>（Assignment 1 Q5(4) 中最快捷。）</em><br />
            ③ <strong>Sylvester 顺序主子式判据：</strong>左上角各阶子矩阵行列式均严格大于零（<M>{String.raw`\Delta_1, \Delta_2, \dots, \Delta_n > 0`}</M>）。<br />
            ④ <strong>Cholesky 存在性：</strong>存在唯一主对角元全为正的下三角矩阵 <M>{String.raw`\mathbf{L}`}</M> 使 <M>{String.raw`\mathbf{A} = \mathbf{L}\mathbf{L}^T`}</M>（等价地，存在满秩矩阵 <M>{String.raw`\mathbf{N}`}</M> 使 <M>{String.raw`\mathbf{A} = \mathbf{N}^T\mathbf{N}`}</M>）。
          </p>
        </BlogCallout>

        <TheoremCard
          title="Cholesky 分解（A = LLᵀ）与免开方变体（A = L₁DL₁ᵀ）"
          formula={String.raw`\mathbf{A} = \mathbf{L}\mathbf{L}^T \quad\text{与}\quad l_{kk} = \sqrt{a_{kk} - \sum_{s=1}^{k-1} l_{ks}^2}, \qquad l_{jk} = \frac{a_{jk} - \sum_{s=1}^{k-1} l_{js}\,l_{ks}}{l_{kk}} \;\;(j > k)`}
          parts={[
            {
              token: <>为何高效</>,
              meaning: <>可视作「给正定矩阵开平方根」。因 <M>{String.raw`\mathbf{U}=\mathbf{L}^T`}</M>，只需算一个下三角阵，计算量仅约 LU 的一半（<M>{String.raw`\frac{1}{3}n^3`}</M>），且<strong>绝对无需选主元</strong>。</>,
            },
            {
              token: <>按列手算口诀</>,
              meaning: <><strong>对角元：</strong>原对角元减去本行左侧已算元素的平方和，再开根号；<strong>对角下方元：</strong>原元素减去本行左侧与主元行左侧的点积，再除以 <M>{String.raw`l_{kk}`}</M>。</>,
            },
            {
              token: <M>{String.raw`\mathbf{A} = \mathbf{L}_1\mathbf{D}\mathbf{L}_1^T`}</M>,
              meaning: <>免开方变体（L4P2 P13）：令 <M>{String.raw`\mathbf{L} = \mathbf{L}_1\sqrt{\mathbf{D}}`}</M>，将 <M>{String.raw`\mathbf{L}`}</M> 第 <M>k</M> 列整体除以 <M>{String.raw`l_{kk}`}</M> 得单位下三角 <M>{String.raw`\mathbf{L}_1`}</M>，将 <M>{String.raw`l_{kk}^2`}</M> 存入对角阵 <M>{String.raw`\mathbf{D}`}</M>。</>,
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 4 Part 2 · P9 & P13 原题"
          title="3×3 对称正定矩阵 Cholesky (LLᵀ) 与 L₁DL₁ᵀ 双重分解"
          prompt={
            <p>
              验证对称矩阵 <M>{String.raw`A = \begin{bmatrix} 4 & 2 & -2 \\ 2 & 10 & 2 \\ -2 & 2 & 5 \end{bmatrix}`}</M> 为正定矩阵，求其 Cholesky 分解 <M>{String.raw`A = LL^T`}</M> 以及无平方根形式 <M>{String.raw`A = L_1 D L_1^T`}</M>。
            </p>
          }
          thinking={
            <p>
              先算左上角 3 个顺序主子式确认 SPD，然后从左到右按「第 1 列 → 第 2 列 → 第 3 列」依次填出下三角矩阵 <M>L</M> 的 6 个非零元。最后将每列除以该列对角元即可直接得到 <M>{String.raw`L_1`}</M> 与 <M>D</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '利用顺序主子式验证 SPD',
                  body: (
                    <MathBlock>{String.raw`\Delta_1 = 4 > 0, \quad \Delta_2 = \det\begin{bmatrix}4&2\\2&10\end{bmatrix} = 36 > 0, \quad \Delta_3 = \det(A) = 108 > 0 \implies A \text{ 是 SPD ✓}`}</MathBlock>
                  ),
                },
                {
                  title: '按列递推计算下三角矩阵 L（共 6 个元素）',
                  body: (
                    <>
                      <ul className="qi-arrow-list">
                        <li>
                          <strong>第 1 列：</strong><M>{String.raw`l_{11} = \sqrt{4} = 2`}</M>，<M>{String.raw`l_{21} = \frac{2}{2} = 1`}</M>，<M>{String.raw`l_{31} = \frac{-2}{2} = -1`}</M>。
                        </li>
                        <li>
                          <strong>第 2 列：</strong><M>{String.raw`l_{22} = \sqrt{10 - 1^2} = \sqrt{9} = 3`}</M>，<M>{String.raw`l_{32} = \frac{2 - (-1)(1)}{3} = \frac{3}{3} = 1`}</M>。
                        </li>
                        <li>
                          <strong>第 3 列：</strong><M>{String.raw`l_{33} = \sqrt{5 - (-1)^2 - 1^2} = \sqrt{3}`}</M>。
                        </li>
                      </ul>
                      <MathBlock>{String.raw`A = L L^T = \begin{bmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ -1 & 1 & \sqrt{3} \end{bmatrix} \begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 1 \\ 0 & 0 & \sqrt{3} \end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '提取对角平方，得到无平方根形式 A = L₁DL₁ᵀ',
                  body: (
                    <>
                      <p>
                        第 1 列除以 2（<M>{String.raw`d_1=2^2=4`}</M>），第 2 列除以 3（<M>{String.raw`d_2=3^2=9`}</M>），第 3 列除以 <M>{String.raw`\sqrt{3}`}</M>（<M>{String.raw`d_3=3`}</M>）：
                      </p>
                      <MathBlock>{String.raw`L_1 = \begin{bmatrix} 1 & 0 & 0 \\ \tfrac{1}{2} & 1 & 0 \\ -\tfrac{1}{2} & \tfrac{1}{3} & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 4 & 0 & 0 \\ 0 & 9 & 0 \\ 0 & 0 & 3 \end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>行列式交叉验算：</strong><M>{String.raw`\det(A) = \det(L)^2 = (2 \times 3 \times \sqrt{3})^2 = 108`}</M>，恰好等于 <M>{String.raw`d_1 d_2 d_3 = 4 \times 9 \times 3 = 108`}</M>。考场上算完 <M>L</M> 后顺手将 <M>{String.raw`L L^T`}</M> 的下三角 6 格乘回检查，能有效避免符号和开方笔误。
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch4-qr"
        num="04"
        title="QR 分解 A = QR：把 Gram–Schmidt 装进矩阵，稳解最小二乘"
        bridge="如果矩阵不是方阵，而是超定最小二乘中常见的「高瘦」列满秩矩阵（m ≥ n），LU 和 Cholesky 均不再适用。把第 3 章的 Gram–Schmidt 正交化写成矩阵乘法，就得到数值最稳的 QR 分解。"
      >
        <Prose>
          <p>
            回顾第 3 章的 <strong>Gram–Schmidt 正交化</strong>：我们将一组线性无关的列向量 <M>{String.raw`\mathbf{a}_1, \mathbf{a}_2, \dots, \mathbf{a}_n`}</M> 逐列扣除投影并单位化，得到标准正交基 <M>{String.raw`\mathbf{q}_1, \mathbf{q}_2, \dots, \mathbf{q}_n`}</M>。
          </p>
          <p>
            反向写回原列向量：每个 <M>{String.raw`\mathbf{a}_k`}</M> 恰好只依赖前 <M>k</M> 根正交基 <M>{String.raw`\mathbf{q}_1, \dots, \mathbf{q}_k`}</M>，把系数按列拼成矩阵，天然出现一个<strong>上三角矩阵 <M>{String.raw`\mathbf{R}`}</M></strong>：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\mathbf{a}_1 &= r_{11}\mathbf{q}_1 \\
\mathbf{a}_2 &= r_{12}\mathbf{q}_1 + r_{22}\mathbf{q}_2 \\
\mathbf{a}_3 &= r_{13}\mathbf{q}_1 + r_{23}\mathbf{q}_2 + r_{33}\mathbf{q}_3
\end{aligned}
\quad\Longleftrightarrow\quad
\underbrace{\begin{bmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \mathbf{a}_3 \end{bmatrix}}_{A\;(m\times n)}
=
\underbrace{\begin{bmatrix} \mathbf{q}_1 & \mathbf{q}_2 & \mathbf{q}_3 \end{bmatrix}}_{Q\;(m\times n,\; Q^TQ=I_n)}
\underbrace{\begin{bmatrix} r_{11} & r_{12} & r_{13} \\ 0 & r_{22} & r_{23} \\ 0 & 0 & r_{33} \end{bmatrix}}_{R\;(n\times n\text{ 上三角})}`}</MathBlock>
        </Prose>

        <TheoremCard
          title="QR 分解与稳定求解最小二乘（Lecture 4 Part 1 · P19–P23）"
          formula={String.raw`(QR)^T (QR)\hat{\mathbf{x}} = (QR)^T \mathbf{b} \implies R^T \underbrace{(Q^T Q)}_{I_n} R \hat{\mathbf{x}} = R^T Q^T \mathbf{b} \implies \boxed{R\hat{\mathbf{x}} = Q^T \mathbf{b}}`}
          parts={[
            {
              token: <M>{String.raw`r_{ij} = \mathbf{q}_i^T \mathbf{a}_j`}</M>,
              meaning: <>上三角非对角元（<M>{String.raw`i < j`}</M>）：正是 Gram–Schmidt 中已算过的投影系数。</>,
            },
            {
              token: <M>{String.raw`r_{jj} = \|\hat{\mathbf{q}}_j\|_2 > 0`}</M>,
              meaning: <>对角元：减去投影后垂直残差的长度；列满秩保证对角元严格大于 0，故 <M>R</M> 必可逆。</>,
            },
            {
              token: <>为何优于正规方程？</>,
              meaning: <>约去 <M>{String.raw`R^T`}</M> 后只需一次乘法 <M>{String.raw`Q^T\mathbf{b}`}</M> 与上三角回代，彻底绕开 <M>{String.raw`A^T A`}</M>（<M>{String.raw`A^T A`}</M> 会将条件数平方，放大传感器病态误差）。</>,
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 4 Part 1 · P19–P23 原题"
          title="4×3 高瘦矩阵完整 QR 分解 + 用 Rx̂ = Qᵀb 求解最小二乘"
          prompt={
            <p>
              求高瘦矩阵 <M>{String.raw`A = \begin{bmatrix} 1 & -1 & -1 \\ 1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & -1 \end{bmatrix}`}</M> 的经济型 QR 分解（<M>{String.raw`Q\in\mathbb{R}^{4\times 3},\; R\in\mathbb{R}^{3\times 3}`}</M>），并用 <M>{String.raw`R\hat{\mathbf{x}} = Q^T\mathbf{b}`}</M> 求 <M>{String.raw`\mathbf{b} = [1, 2, 0, 1]^T`}</M> 的最小二乘解。
            </p>
          }
          thinking={
            <p>
              按列执行 3 轮 Gram–Schmidt：每算出一个投影系数 <M>{String.raw`r_{ik} = \mathbf{q}_i^T \mathbf{a}_k`}</M> 和残差模长 <M>{String.raw`r_{kk} = \|\hat{\mathbf{q}}_k\|`}</M>，直接抄进 <M>R</M> 的第 <M>k</M> 列，无需最后再额外计算 <M>{String.raw`R = Q^T A`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '第 1 列：单位化 a₁ = [1, 1, 1, 0]ᵀ',
                  body: (
                    <MathBlock>{String.raw`r_{11} = \|\mathbf{a}_1\| = \sqrt{3}, \qquad \mathbf{q}_1 = \frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\\0\end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '第 2 列：从 a₂ = [−1, 0, −1, 0]ᵀ 扣除沿 q₁ 的投影并单位化',
                  body: (
                    <>
                      <MathBlock>{String.raw`r_{12} = \mathbf{q}_1^T \mathbf{a}_2 = -\frac{2}{\sqrt{3}}, \qquad \hat{\mathbf{q}}_2 = \mathbf{a}_2 - r_{12}\mathbf{q}_1 = \begin{bmatrix}-1\\0\\-1\\0\end{bmatrix} + \frac{2}{3}\begin{bmatrix}1\\1\\1\\0\end{bmatrix} = \begin{bmatrix}-\tfrac{1}{3}\\\tfrac{2}{3}\\-\tfrac{1}{3}\\0\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`r_{22} = \|\hat{\mathbf{q}}_2\| = \sqrt{\frac{1+4+1}{9}} = \sqrt{\frac{2}{3}} = \frac{2}{\sqrt{6}}, \qquad \mathbf{q}_2 = \frac{\hat{\mathbf{q}}_2}{r_{22}} = \frac{1}{\sqrt{6}}\begin{bmatrix}-1\\2\\-1\\0\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '第 3 列：从 a₃ = [−1, 0, 0, −1]ᵀ 扣除沿 q₁, q₂ 的投影并单位化',
                  body: (
                    <>
                      <MathBlock>{String.raw`r_{13} = \mathbf{q}_1^T\mathbf{a}_3 = -\frac{1}{\sqrt{3}}, \qquad r_{23} = \mathbf{q}_2^T\mathbf{a}_3 = \frac{1}{\sqrt{6}}`}</MathBlock>
                      <MathBlock>{String.raw`\hat{\mathbf{q}}_3 = \mathbf{a}_3 - r_{13}\mathbf{q}_1 - r_{23}\mathbf{q}_2 = \begin{bmatrix}-1\\0\\0\\-1\end{bmatrix} + \frac{1}{3}\begin{bmatrix}1\\1\\1\\0\end{bmatrix} - \frac{1}{6}\begin{bmatrix}-1\\2\\-1\\0\end{bmatrix} = \begin{bmatrix}-\tfrac{1}{2}\\0\\\tfrac{1}{2}\\-1\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`r_{33} = \|\hat{\mathbf{q}}_3\| = \sqrt{\frac{1}{4}+0+\frac{1}{4}+1} = \frac{\sqrt{6}}{2}, \qquad \mathbf{q}_3 = \frac{1}{\sqrt{6}}\begin{bmatrix}-1\\0\\1\\-2\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '组装经济型 QR 分解矩阵',
                  body: (
                    <MathBlock>{String.raw`Q = \begin{bmatrix} \tfrac{1}{\sqrt{3}} & -\tfrac{1}{\sqrt{6}} & -\tfrac{1}{\sqrt{6}} \\ \tfrac{1}{\sqrt{3}} & \tfrac{2}{\sqrt{6}} & 0 \\ \tfrac{1}{\sqrt{3}} & -\tfrac{1}{\sqrt{6}} & \tfrac{1}{\sqrt{6}} \\ 0 & 0 & -\tfrac{2}{\sqrt{6}} \end{bmatrix}, \qquad R = \begin{bmatrix} \sqrt{3} & -\tfrac{2}{\sqrt{3}} & -\tfrac{1}{\sqrt{3}} \\ 0 & \sqrt{\tfrac{2}{3}} & \tfrac{1}{\sqrt{6}} \\ 0 & 0 & \tfrac{\sqrt{6}}{2} \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '利用 Rx̂ = Qᵀb 回代求解 b = [1, 2, 0, 1]ᵀ',
                  body: (
                    <MathBlock>{String.raw`Q^T \mathbf{b} = \begin{bmatrix} \tfrac{1+2+0+0}{\sqrt{3}} \\ \tfrac{-1+4+0+0}{\sqrt{6}} \\ \tfrac{-1+0+0-2}{\sqrt{6}} \end{bmatrix} = \begin{bmatrix} \sqrt{3} \\ \tfrac{3}{\sqrt{6}} \\ -\tfrac{3}{\sqrt{6}} \end{bmatrix} \xrightarrow{\text{回代 } R\hat{\mathbf{x}}=Q^T\mathbf{b}} \begin{cases} \tfrac{\sqrt{6}}{2}\hat{x}_3 = -\tfrac{3}{\sqrt{6}} \implies \hat{x}_3 = -1 \\ \tfrac{2}{\sqrt{6}}\hat{x}_2 + \tfrac{1}{\sqrt{6}}(-1) = \tfrac{3}{\sqrt{6}} \implies \hat{x}_2 = 2 \\ \sqrt{3}\hat{x}_1 - \tfrac{2}{\sqrt{3}}(2) - \tfrac{1}{\sqrt{3}}(-1) = \sqrt{3} \implies \hat{x}_1 = 2 \end{cases}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>两步快速验算：</strong>① 检查列正交性：<M>{String.raw`\mathbf{q}_1^T\mathbf{q}_2 = (-1+2-1)/\sqrt{18} = 0`}</M>、<M>{String.raw`\mathbf{q}_2^T\mathbf{q}_3 = (1+0-1)/6 = 0`}</M>；② 将 <M>{String.raw`\hat{\mathbf{x}}=[2,2,-1]^T`}</M> 代回 <M>{String.raw`A\hat{\mathbf{x}}`}</M>，精确得到 <M>{String.raw`[1,2,0,1]^T = \mathbf{b}`}</M>（说明本例中的 <M>{String.raw`\mathbf{b}`}</M> 恰好位于 <M>A</M> 的列空间内，残差为 0）。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch4-spectral"
        num="05"
        title="谱分解 S = QΛQᵀ 与相似对角化 A = PΛP⁻¹"
        bridge="前面的 LU、Cholesky 和 QR 主要服务于高效解方程；接下来的谱分解与奇异值分解（SVD）则直接透视矩阵的几何本质——它在哪些正交方向上做了多大的拉伸。"
      >
        <PrereqBox title="前置补课：两行证明为何 AᵀA 恒对称半正定（连接谱分解与 SVD 的桥梁）">
          <p>
            后面学 SVD 时，我们要对任意（甚至长方形 <M>{String.raw`m\times n`}</M>）矩阵 <M>{String.raw`\mathbf{A}`}</M> 先构造方阵 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M>，求其特征值 <M>{String.raw`\lambda_i`}</M>，再开平方根得到奇异值 <M>{String.raw`\sigma_i = \sqrt{\lambda_i}`}</M>。凭什么保证特征值一定是实数、而且绝不会出现负数导致无法开方？只需两行证明：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\text{第 1 行（必对称）：}\quad & (\mathbf{A}^T\mathbf{A})^T = \mathbf{A}^T(\mathbf{A}^T)^T = \mathbf{A}^T\mathbf{A} \implies \text{实对称矩阵，所有特征值必为实数且特征向量正交} \\
\text{第 2 行（必半正定）：}\quad & \mathbf{x}^T(\mathbf{A}^T\mathbf{A})\mathbf{x} = (\mathbf{A}\mathbf{x})^T(\mathbf{A}\mathbf{x}) = \|\mathbf{A}\mathbf{x}\|_2^2 \ge 0 \quad (\forall\,\mathbf{x}\in\mathbb{R}^n)
\end{aligned}`}</MathBlock>
          <p>
            把 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 的任意单位特征向量 <M>{String.raw`\mathbf{v}_i`}</M>（满足 <M>{String.raw`\mathbf{A}^T\mathbf{A}\mathbf{v}_i = \lambda_i\mathbf{v}_i,\;\|\mathbf{v}_i\|_2=1`}</M>）代入第 2 行，立得：
            <M>{String.raw`\lambda_i = \mathbf{v}_i^T(\mathbf{A}^T\mathbf{A})\mathbf{v}_i = \|\mathbf{A}\mathbf{v}_i\|_2^2 \ge 0`}</M>！
            因此 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M>（同理还有 <M>{String.raw`\mathbf{A}\mathbf{A}^T`}</M>）的每一个特征值都<strong>必然是实数且 <M>{String.raw`\ge 0`}</M></strong>，开根号取 <M>{String.raw`\sigma_i = \sqrt{\lambda_i}`}</M> 永远合法有效。
          </p>
        </PrereqBox>

        <TheoremCard
          title="实对称矩阵的谱定理（Spectral Theorem, L4P2 P16–P18）"
          formula={String.raw`S = Q \Lambda Q^T = \lambda_1 \mathbf{q}_1 \mathbf{q}_1^T + \lambda_2 \mathbf{q}_2 \mathbf{q}_2^T + \cdots + \lambda_n \mathbf{q}_n \mathbf{q}_n^T`}
          parts={[
            {
              token: <M>{String.raw`Q^T Q = I`}</M>,
              meaning: <>任意 <M>{String.raw`n\times n`}</M> 实对称矩阵 <M>{String.raw`S=S^T`}</M> 必存在一组<strong>单位正交特征基</strong> <M>{String.raw`Q=[\mathbf{q}_1,\dots,\mathbf{q}_n]`}</M>。</>,
            },
            {
              token: <M>{String.raw`\mathbf{q}_i\mathbf{q}_i^T`}</M>,
              meaning: <>秩 1 正交投影矩阵：<M>{String.raw`S\mathbf{x}`}</M> 等价于将 <M>{String.raw`\mathbf{x}`}</M> 投影到 <M>n</M> 根正交主轴上，分别缩放 <M>{String.raw`\lambda_i`}</M> 倍再叠加。</>,
            },
            {
              token: <>能量椭球主轴</>,
              meaning: <>换元 <M>{String.raw`\mathbf{y}=Q^T\mathbf{x}`}</M> 后二次型消去所有交叉项：<M>{String.raw`\mathbf{x}^T S\mathbf{x} = \sum \lambda_i y_i^2`}</M>；当 <M>{String.raw`\lambda_i>0`}</M> 时，等值面 <M>{String.raw`\mathbf{x}^T S\mathbf{x}=1`}</M> 为椭球，主轴方向 <M>{String.raw`\mathbf{q}_i`}</M>、半轴长 <M>{String.raw`1/\sqrt{\lambda_i}`}</M>。</>,
            },
          ]}
        />

        <CompareDuo
          leftLabel="实对称方阵：正交谱分解 S = QΛQᵀ"
          rightLabel="非对称方阵：相似对角化 A = PΛP⁻¹"
          left={
            <p>
              <strong>100% 保证存在</strong>，所有特征值必为实数，特征向量可永远选成单位正交基（<M>{String.raw`Q^{-1}=Q^T`}</M>），无须求逆。
            </p>
          }
          right={
            <p>
              <strong>不一定存在</strong>（L4P2 P19–P20）。充要条件是 <M>A</M> 恰好拥有 <strong><M>n</M> 个线性无关的特征向量</strong>（即每个重特征值的几何重数等于代数重数），且列基矩阵 <M>P</M> 一般不正交。
            </p>
          }
        />

        <ExerciseBox
          source="Lecture 4 Part 2 · P20 原题"
          title="非对称 3×3 矩阵（含二重特征值）的相似对角化 A = P D P⁻¹"
          prompt={
            <p>
              对非对称矩阵 <M>{String.raw`A = \begin{bmatrix} 1 & 2 & -3 \\ -1 & 4 & -3 \\ 1 & -2 & 5 \end{bmatrix}`}</M> 进行对角化，求出可逆矩阵 <M>P</M> 与对角矩阵 <M>D</M>，使 <M>{String.raw`P^{-1} A P = D`}</M>。
            </p>
          }
          thinking={
            <p>
              先算特征多项式 <M>{String.raw`\det(\lambda I - A) = 0`}</M> 求出特征值；遇到二重根 <M>{String.raw`\lambda = 2`}</M> 时，必须检验齐次方程 <M>{String.raw`(A - 2I)\mathbf{x}=\mathbf{0}`}</M> 是否给出 2 个自由变量（几何重数 = 2 = 代数重数），确认可对角化后再按对应列顺序组装 <M>P</M> 与 <M>D</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '求特征多项式与特征值',
                  body: (
                    <MathBlock>{String.raw`\det(\lambda I - A) = \det\begin{bmatrix} \lambda-1 & -2 & 3 \\ 1 & \lambda-4 & 3 \\ -1 & 2 & \lambda-5 \end{bmatrix} = (\lambda - 2)^2(\lambda - 6) = 0 \implies \lambda_1 = \lambda_2 = 2,\; \lambda_3 = 6`}</MathBlock>
                  ),
                },
                {
                  title: '求 λ = 2 的特征空间（检验几何重数是否为 2）',
                  body: (
                    <>
                      <MathBlock>{String.raw`A - 2I = \begin{bmatrix} -1 & 2 & -3 \\ -1 & 2 & -3 \\ 1 & -2 & 3 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & -2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} \implies x_1 = 2x_2 - 3x_3`}</MathBlock>
                      <p>
                        秩为 1，有 2 个自由变量 <M>x_2, x_3</M>（几何重数 = 2 = 代数重数，<strong>可对角化</strong>）：
                      </p>
                      <ul className="qi-arrow-list">
                        <li>令 <M>{String.raw`x_2=0, x_3=1`}</M> 得 <M>{String.raw`\mathbf{p}_1 = [-3, 0, 1]^T`}</M>；</li>
                        <li>令 <M>{String.raw`x_2=1, x_3=0`}</M> 得 <M>{String.raw`\mathbf{p}_2 = [2, 1, 0]^T`}</M>。</li>
                      </ul>
                    </>
                  ),
                },
                {
                  title: '求 λ = 6 对应的特征向量',
                  body: (
                    <MathBlock>{String.raw`A - 6I = \begin{bmatrix} -5 & 2 & -3 \\ -1 & -2 & -3 \\ 1 & -2 & -1 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix} \implies \mathbf{p}_3 = \begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '按一一对应的列顺序组装 P 与 D',
                  body: (
                    <MathBlock>{String.raw`P = \begin{bmatrix} -3 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 0 & -1 \end{bmatrix}, \qquad D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 6 \end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>免求 <M>{String.raw`P^{-1}`}</M> 的快捷验算：</strong>只需逐列核对 <M>{String.raw`A\mathbf{p}_i = \lambda_i \mathbf{p}_i`}</M>（即 <M>{String.raw`AP = PD`}</M>），并检查 <M>{String.raw`\det(P) = 4 \neq 0`}</M> 确保 <M>P</M> 可逆即可。
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch4-svd"
        num="06"
        title="奇异值分解 SVD：任何矩阵的「旋转 → 拉伸 → 再旋转」"
        bridge="谱分解要求矩阵既是方阵又必须对称；可机器人雅可比矩阵 J 和传感器观测阵常常是长方形甚至缺秩。SVD 打破了所有限制，对任意 m×n 实矩阵全部适用。"
      >
        <TheoremCard
          title="奇异值分解定理（Singular Value Decomposition, Full SVD）"
          formula={String.raw`A = U \Sigma V^T = \sum_{i=1}^{r} \sigma_i \mathbf{u}_i \mathbf{v}_i^T \qquad (A \in \mathbb{R}^{m\times n},\; r = \operatorname{rank}(A))`}
          parts={[
            {
              token: <M>{String.raw`V \in \mathbb{R}^{n\times n}`}</M>,
              meaning: <><strong>右奇异向量：</strong>输入空间 <M>{String.raw`\mathbb{R}^n`}</M> 的单位正交基（<M>{String.raw`V^T V = I_n`}</M>），即 <M>{String.raw`A^T A`}</M> 的单位特征向量。</>,
            },
            {
              token: <M>{String.raw`\Sigma \in \mathbb{R}^{m\times n}`}</M>,
              meaning: <><strong>奇异值对角阵：</strong>与 <M>A</M> <strong>同形状</strong>，主对角线上降序排列 <M>{String.raw`\sigma_1 \ge \dots \ge \sigma_r > 0`}</M>，其余位置全为 0。</>,
            },
            {
              token: <M>{String.raw`U \in \mathbb{R}^{m\times m}`}</M>,
              meaning: <><strong>左奇异向量：</strong>输出空间 <M>{String.raw`\mathbb{R}^m`}</M> 的单位正交基（<M>{String.raw`U^T U = I_m`}</M>），即 <M>{String.raw`AA^T`}</M> 的特征向量，满足联动式 <M>{String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`}</M>。</>,
            },
          ]}
        />

        <VisualFigure
          src="images/math/ch4_svd_geo.png"
          alt="SVD 将矩阵变换拆解为旋转 V*、沿坐标轴拉伸 Σ 与再旋转 U 的几何图解"
          title="SVD 几何图解：任意矩阵 M 都可以拆成「旋转 V* → 拉伸 Σ → 再旋转 U」"
          maxWidth={400}
          caption={
            <>
              对实矩阵而言共轭转置 <M>{String.raw`V^*`}</M> 即普通转置 <M>{String.raw`V^T`}</M>。左上角单位圆先经正交阵 <M>{String.raw`V^*`}</M> 刚性旋转到主输入方向（左下，仍是圆），再经对角阵 <M>{String.raw`\Sigma`}</M> 沿两轴分别拉伸 <M>{String.raw`\sigma_1, \sigma_2`}</M> 倍变成正椭圆（右下），最后经正交阵 <M>U</M> 旋转到最终朝向（右上），与直接施加矩阵 <M>M</M> 完全等价（图源：Wikimedia Commons, CC BY-SA 4.0）。
            </>
          }
        />

        <VisualFigure
          src="images/math/ch4_svd_vis.png"
          alt="SVD 矩阵维度 m×n = (m×m)(m×n)(n×n) 与 U、V 正交性结构示意图"
          title="SVD 矩阵维度与正交性结构图（M = UΣV*）"
          maxWidth={360}
          caption={
            <>
              以 <M>{String.raw`4\times 3`}</M> 高瘦矩阵为例（实矩阵中 <M>{String.raw`U^*=U^T,\; V^*=V^T`}</M>）：<M>U</M> 为 <M>{String.raw`m\times m`}</M> 正交方阵（<M>{String.raw`UU^T=I_m`}</M>），<M>{String.raw`\Sigma`}</M> 保持与原矩阵相同的 <M>{String.raw`m\times n`}</M> 维度（下方补零行），<M>{String.raw`V^T`}</M> 为 <M>{String.raw`n\times n`}</M> 正交方阵（<M>{String.raw`VV^T=I_n`}</M>）（图源：Wikimedia Commons, CC BY-SA 4.0）。
            </>
          }
        />

        <SvdGeometryDemo />

        <ConceptCard
          term="考场手算 SVD 五步标准流程（零符号失误 SOP）"
          english="5-Step Exam Procedure for Exact SVD"
        >
          <StepList
            steps={[
              {
                title: '选尺寸更小的对称阵起步',
                body: (
                  <p>
                    比较 <M>A</M> 的行数 <M>m</M> 与列数 <M>n</M>，优先计算维度较小的对称阵（作业与考题多为高瘦矩阵 <M>{String.raw`m > n`}</M>，故先算 <M>{String.raw`A^T A`}</M>），并将其特征值按<strong>从大到小</strong>排序：<M>{String.raw`\lambda_1 \ge \lambda_2 \ge \dots \ge 0`}</M>。
                  </p>
                ),
              },
              {
                title: '开方得降序奇异值 σᵢ，填入同尺寸 Σ',
                body: (
                  <p>
                    对全部正特征值取算术平方根 <M>{String.raw`\sigma_i = \sqrt{\lambda_i} > 0`}</M>，按降序填入与 <M>A</M> 同维度的 <M>{String.raw`\Sigma \in \mathbb{R}^{m\times n}`}</M> 主对角线，其余位置全填 0。
                  </p>
                ),
              },
              {
                title: '求单位正交特征向量，拼出 V（代入公式时记得转置 Vᵀ）',
                body: (
                  <p>
                    求 <M>{String.raw`A^T A`}</M> 对应各 <M>{String.raw`\lambda_i`}</M> 的单位正交特征向量 <M>{String.raw`\mathbf{v}_1,\dots,\mathbf{v}_n`}</M>（若遇重特征值，在特征子空间内做 Gram–Schmidt 正交化），按列拼成 <M>V</M>；写出 <M>{String.raw`U\Sigma V^T`}</M> 时务必写<strong>转置 <M>{String.raw`V^T`}</M></strong>。
                  </p>
                ),
              },
              {
                title: '用 uᵢ = (1/σᵢ)Avᵢ 严格锁死左奇异向量符号',
                body: (
                  <p>
                    <strong>最关键防错步：</strong>对每个 <M>{String.raw`\sigma_i > 0`}</M>，直接通过 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i`}</M> 算出前 <M>r</M> 列左奇异向量。切忌单独解 <M>{String.raw`AA^T`}</M> 后随意选定正负号，否则 <M>{String.raw`U\Sigma V^T`}</M> 会与原矩阵相差负号。
                  </p>
                ),
              },
              {
                title: '补齐 U 的剩余正交列并乘回验算',
                body: (
                  <p>
                    若 <M>{String.raw`r < m`}</M>（写 Full SVD），再补足 <M>{String.raw`m - r`}</M> 个同时垂直于 <M>{String.raw`\mathbf{u}_1,\dots,\mathbf{u}_r`}</M> 的单位向量（它们位于 <M>{String.raw`\mathcal{N}(A^T)`}</M>，对应 <M>{String.raw`AA^T`}</M> 的 0 特征值）。最后核对 <M>{String.raw`\sum_{i=1}^r \sigma_i \mathbf{u}_i \mathbf{v}_i^T = A`}</M>。
                  </p>
                ),
              },
            ]}
          />
        </ConceptCard>

        <BlogCallout kind="pitfall" title="重要概念辨析（含 Lecture 4 Part 2 P26 & P28 两处勘误与陷阱）">
          <p>
            <strong>① Full SVD vs Compact (Thin) SVD：</strong>Full SVD 中 <M>U</M> 为 <M>{String.raw`m\times m`}</M>、<M>{String.raw`\Sigma`}</M> 为 <M>{String.raw`m\times n`}</M>、<M>V</M> 为 <M>{String.raw`n\times n`}</M>；Compact SVD 仅保留非零奇异值对应的前 <M>r</M> 列，尺寸缩为 <M>{String.raw`U_r(m\times r)\,\Sigma_r(r\times r)\,V_r^T(r\times n)`}</M>。两者乘积完全相等，<strong>考试建议写出 Full SVD（把零特征值对应的 <M>{String.raw`\mathbf{u}_k`}</M> 补齐），表述最完整。</strong>
          </p>
          <p>
            <strong>② 课件 P26 严谨澄清：</strong>原课件 P26 曾简写过 “only SPD matrices have spectral decomposition” 和 “Spectral(<M>{String.raw`\lambda_i`}</M>) = SVD(<M>{String.raw`\sigma_i^2`}</M>)”。严格准确的关系应为：
          </p>
          <p>
            • <strong>所有实对称矩阵</strong>（即使特征值有负或零）都存在谱分解 <M>{String.raw`S = Q\Lambda Q^T`}</M>；<br />
            • 当 <M>S</M> 为 <strong>SPD（对称正定）</strong>时，<M>S</M> 自身的特征值与奇异值直接相等：<M>{String.raw`\sigma_i(S) = \lambda_i(S) > 0`}</M> 且 <M>{String.raw`U = V = Q`}</M>；<br />
            • 对任意矩阵 <M>A</M>，是 <M>{String.raw`A^T A`}</M> 的特征值等于 <M>A</M> 奇异值的平方：<M>{String.raw`\lambda_i(A^T A) = \sigma_i(A)^2`}</M>。
          </p>
          <p>
            <strong>③ 课件 P28 符号与降序陷阱：</strong>矩阵 <M>{String.raw`A = \begin{bmatrix}2&0\\0&-3\\0&0\end{bmatrix}`}</M> 的奇异值<strong>不是</strong> <M>(2, -3)</M>！奇异值必须非负且降序，因此是 <M>{String.raw`\sigma_1 = 3,\; \sigma_2 = 2`}</M>，负号与列序交换均被吸收进正交阵 <M>U, V</M>：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix}2&0\\0&-3\\0&0\end{bmatrix} = \begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix} \begin{bmatrix}3&0\\0&2\\0&0\end{bmatrix} \begin{bmatrix}0&1\\1&0\end{bmatrix}^T`}</MathBlock>
        </BlogCallout>

        <ConceptCard
          term="低秩逼近与 Eckart–Young 定理"
          english="Low-Rank Approximation (L4P2 P29)"
        >
          <p>
            将 <M>{String.raw`A = \sum_{i=1}^{r} \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M> 按奇异值降序仅保留前 <M>k</M> 项，得到秩为 <M>k</M> 的截断矩阵 <M>{String.raw`A_k = \sum_{i=1}^{k} \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M>。Eckart–Young 定理证明：<M>A_k</M> 是所有秩不超过 <M>k</M> 的矩阵中与原矩阵 <M>A</M> 误差最小的最优逼近，其 Frobenius 范数误差恰好等于丢弃奇异值的平方和开方 <M>{String.raw`\sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}`}</M>。这正是课件 P29 中一幅秩 720 的图像仅保留前 72 个奇异值即可节省约 80% 存储且几乎保持视觉清晰的数学原理。
          </p>
        </ConceptCard>
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch4-a1q5"
        num="07"
        title="作业压轴大题精解：Assignment 1 Q5 (40 pts!)"
        bridge="这道 40 分压轴大题把整章核心考点串联在一起：特征值、正交单位化、两种形式的 SVD、正定性与谱分解对比，以及机器人与 AI 工程应用。下面按完整评分点逐行展开。"
      >
        <ExerciseBox
          source="Assignment 1 · Q5 (压轴必考题)"
          points="40 pts"
          title="3×2 矩阵完整 SVD、谱分解、正定性及机器人/AI 应用"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                Given the matrix <M>{String.raw`A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \\ 1 & 1 \end{bmatrix}`}</M>:
              </p>
              <p>
                <strong>(1) [10 pts]</strong> Compute the eigenvalues and eigenvectors of <M>{String.raw`A^T A`}</M> and <M>{String.raw`A A^T`}</M>.<br />
                <strong>(2) [2 pts]</strong> Compute the singular values of <M>A</M>.<br />
                <strong>(3) [8 pts]</strong> Write the Singular Value Decomposition (SVD) of <M>A</M> in two forms: matrix form <M>{String.raw`A = U \Sigma V^T`}</M> and the sum of rank-one matrices.<br />
                <strong>(4) [8 pts]</strong> Determine whether <M>{String.raw`A^T A`}</M> is a positive definite matrix, provide its spectral decomposition, and briefly explain the similarities and differences between spectral decomposition and SVD.<br />
                <strong>(5) [12 pts]</strong> Give at least 3 applications of SVD in robotics or AI (briefly describe each).
              </p>
            </div>
          }
          thinking={
            <p>
              严格按「SVD 五步标准流程」推进：先算尺寸更小的 <M>{String.raw`2\times 2`}</M> 对称阵 <M>{String.raw`A^T A`}</M>，快速解出 <M>{String.raw`\lambda_1=6,\;\lambda_2=4`}</M> 与 <M>{String.raw`\mathbf{v}_1,\mathbf{v}_2`}</M>；随后<strong>不必展开 3×3 三次方程硬解 <M>{String.raw`AA^T`}</M> 的前两个特征向量</strong>，直接用 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i`}</M> 一举两得——既得到 <M>{String.raw`AA^T`}</M> 对应 6 和 4 的单位特征向量，又严格锁死 SVD 正负号。最后因 <M>{String.raw`\operatorname{rank}(AA^T) \le 2 < 3`}</M>，第三个特征值必为 <M>{String.raw`\lambda_3 = 0`}</M>，求出同时垂直于 <M>{String.raw`\mathbf{u}_1, \mathbf{u}_2`}</M> 的单位向量 <M>{String.raw`\mathbf{u}_3`}</M> 即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) [10 pts] 求 AᵀA 和 AAᵀ 的特征值与单位特征向量',
                  body: (
                    <>
                      <p><strong>① 先算 <M>{String.raw`A^T A \in \mathbb{R}^{2\times 2}`}</M>：</strong></p>
                      <MathBlock>{String.raw`A^T A = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 2 & 1 \end{bmatrix} \begin{bmatrix} 2 & 0 \\ 0 & 2 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 1 \\ 1 & 5 \end{bmatrix}`}</MathBlock>
                      <p>特征多项式：</p>
                      <MathBlock>{String.raw`\det(A^T A - \lambda I_2) = (5 - \lambda)^2 - 1^2 = (\lambda - 6)(\lambda - 4) = 0 \implies \lambda_1 = 6,\; \lambda_2 = 4`}</MathBlock>
                      <p>分别解齐次方程并单位化（满足 <M>{String.raw`\|\mathbf{v}_i\|=1`}</M>）：</p>
                      <MathBlock>{String.raw`\begin{aligned}
\lambda_1 = 6:\quad (A^TA - 6I)\mathbf{v} = \begin{bmatrix}-1&1\\1&-1\end{bmatrix}\mathbf{v} = \mathbf{0} &\implies \mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\1\end{bmatrix} \\
\lambda_2 = 4:\quad (A^TA - 4I)\mathbf{v} = \begin{bmatrix}1&1\\1&1\end{bmatrix}\mathbf{v} = \mathbf{0} &\implies \mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\end{bmatrix}
\end{aligned}`}</MathBlock>

                      <p><strong>② 再算 <M>{String.raw`A A^T \in \mathbb{R}^{3\times 3}`}</M>：</strong></p>
                      <MathBlock>{String.raw`A A^T = \begin{bmatrix} 2 & 0 \\ 0 & 2 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 2 & 0 & 1 \\ 0 & 2 & 1 \end{bmatrix} = \begin{bmatrix} 4 & 0 & 2 \\ 0 & 4 & 2 \\ 2 & 2 & 2 \end{bmatrix}`}</MathBlock>
                      <p>
                        因为 <M>{String.raw`AA^T`}</M> 与 <M>{String.raw`A^TA`}</M> 共享全部非零特征值，且 <M>{String.raw`\operatorname{rank}(AA^T)=\operatorname{rank}(A)=2 < 3`}</M>，故特征值为（可由迹 <M>{String.raw`\operatorname{tr}(AA^T)=4+4+2=10=6+4+0`}</M> 及特征多项式 <M>{String.raw`-\lambda(\lambda-6)(\lambda-4)=0`}</M> 双重验证）：
                      </p>
                      <MathBlock>{String.raw`\lambda_1 = 6,\qquad \lambda_2 = 4,\qquad \lambda_3 = 0`}</MathBlock>
                      <p>
                        利用 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i`}</M>（其中 <M>{String.raw`\sigma_1 = \sqrt{6},\;\sigma_2 = 2`}</M>）求出前两个单位特征向量，<strong>确保符号与 <M>{String.raw`\mathbf{v}_i`}</M> 严格配对</strong>：
                      </p>
                      <MathBlock>{String.raw`\begin{aligned}
\mathbf{u}_1 &= \frac{1}{\sqrt{6}} \begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix} \frac{1}{\sqrt{2}}\begin{bmatrix}1\\1\end{bmatrix} = \frac{1}{\sqrt{12}}\begin{bmatrix}2\\2\\2\end{bmatrix} = \frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\end{bmatrix} \\
\mathbf{u}_2 &= \frac{1}{2} \begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix} \frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\end{bmatrix} = \frac{1}{2\sqrt{2}}\begin{bmatrix}2\\-2\\0\end{bmatrix} = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\\0\end{bmatrix}
\end{aligned}`}</MathBlock>
                      <p>
                        再求 <M>{String.raw`\lambda_3 = 0`}</M> 的单位特征向量（即解 <M>{String.raw`A^T \mathbf{u}_3 = \mathbf{0}`}</M>，等价于 <M>{String.raw`2x_1 + x_3 = 0,\; 2x_2 + x_3 = 0`}</M>）：取 <M>{String.raw`[1, 1, -2]^T`}</M> 单位化得：
                      </p>
                      <MathBlock>{String.raw`\mathbf{u}_3 = \frac{1}{\sqrt{6}}\begin{bmatrix}1\\1\\-2\end{bmatrix} \qquad (\text{检验：}\mathbf{u}_3\perp\mathbf{u}_1,\; \mathbf{u}_3\perp\mathbf{u}_2,\; \|\mathbf{u}_3\|=1\;\checkmark)`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(2) [2 pts] 计算 A 的奇异值（Singular Values）',
                  body: (
                    <MathBlock>{String.raw`\sigma_1 = \sqrt{\lambda_1} = \sqrt{6} \approx 2.4495, \qquad \sigma_2 = \sqrt{\lambda_2} = \sqrt{4} = 2`}</MathBlock>
                  ),
                },
                {
                  title: '(3) [8 pts] 写出 A 的两种 SVD 形式（矩阵形式 + 秩 1 矩阵之和）',
                  body: (
                    <>
                      <p><strong>形式一 · 矩阵形式（Full SVD <M>{String.raw`A = U \Sigma V^T`}</M>）：</strong></p>
                      <MathBlock>{String.raw`A = U \Sigma V^T = \begin{bmatrix} \tfrac{1}{\sqrt{3}} & \tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{6}} \\ \tfrac{1}{\sqrt{3}} & -\tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{6}} \\ \tfrac{1}{\sqrt{3}} & 0 & -\tfrac{2}{\sqrt{6}} \end{bmatrix} \begin{bmatrix} \sqrt{6} & 0 \\ 0 & 2 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} \tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}} \end{bmatrix}`}</MathBlock>
                      <p><em>（注：Compact SVD 删去 <M>U</M> 的第 3 列和 <M>{String.raw`\Sigma`}</M> 的第 3 零行，结果等价；写出 Full SVD 最完整。）</em></p>

                      <p><strong>形式二 · 秩 1 矩阵之和（Sum of Rank-One Matrices）：</strong></p>
                      <MathBlock>{String.raw`\begin{aligned}
A &= \sigma_1 \mathbf{u}_1 \mathbf{v}_1^T + \sigma_2 \mathbf{u}_2 \mathbf{v}_2^T \\
  &= \sqrt{6}\left(\frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & 1\end{bmatrix}\right) + 2\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\\0\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & -1\end{bmatrix}\right) \\
  &= \underbrace{\begin{bmatrix} 1 & 1 \\ 1 & 1 \\ 1 & 1 \end{bmatrix}}_{\text{rank 1}} + \underbrace{\begin{bmatrix} 1 & -1 \\ -1 & 1 \\ 0 & 0 \end{bmatrix}}_{\text{rank 1}} = \begin{bmatrix} 2 & 0 \\ 0 & 2 \\ 1 & 1 \end{bmatrix} \;\checkmark
\end{aligned}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(4) [8 pts] 判定 AᵀA 正定性、写出谱分解并对比谱分解与 SVD',
                  body: (
                    <>
                      <p>
                        • <strong>正定性判定：</strong><M>{String.raw`A^T A = \begin{bmatrix}5&1\\1&5\end{bmatrix}`}</M> 是实对称矩阵，且全部特征值 <M>{String.raw`\lambda_1 = 6 > 0,\; \lambda_2 = 4 > 0`}</M>（亦可验顺序主子式 <M>{String.raw`\Delta_1=5>0,\; \Delta_2=24>0`}</M>，或由 <M>A</M> 列满秩推得 <M>{String.raw`\mathbf{x}^T A^T A \mathbf{x} = \|A\mathbf{x}\|_2^2 > 0\;(\forall \mathbf{x}\neq\mathbf{0})`}</M>）→ <strong><M>{String.raw`A^T A`}</M> 是对称正定矩阵（Positive Definite）✓</strong>。
                      </p>
                      <p><strong>• <M>{String.raw`A^T A`}</M> 的谱分解（矩阵式 + 秩 1 外积和）：</strong></p>
                      <MathBlock>{String.raw`A^T A = V \Lambda V^T = \begin{bmatrix}\tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}}\end{bmatrix} \begin{bmatrix}6 & 0 \\ 0 & 4\end{bmatrix} \begin{bmatrix}\tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}}\end{bmatrix} = 6\,\mathbf{v}_1\mathbf{v}_1^T + 4\,\mathbf{v}_2\mathbf{v}_2^T = \begin{bmatrix}3&3\\3&3\end{bmatrix} + \begin{bmatrix}2&-2\\-2&2\end{bmatrix}`}</MathBlock>
                      <p><strong>• 谱分解（Spectral Decomposition）与 SVD 的异同（考场英文参考要点）：</strong></p>
                      <ul className="qi-arrow-list">
                        <li>
                          <strong>Similarities（相同点）：</strong>Both factorize a matrix into orthogonal transformations and a diagonal scaling matrix, and both can be expanded as a weighted sum of rank-one outer products (<M>{String.raw`\sum \lambda_i \mathbf{q}_i \mathbf{q}_i^T`}</M> vs <M>{String.raw`\sum \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M>).
                        </li>
                        <li>
                          <strong>Differences（不同点）：</strong>① <em>Applicability</em>: Spectral decomposition only applies to square symmetric (or normal) matrices, whereas SVD exists for <strong>any</strong> rectangular <M>{String.raw`m\times n`}</M> matrix. ② <em>Bases</em>: Spectral decomposition uses a <strong>single</strong> orthonormal basis <M>Q</M> (<M>{String.raw`Q\Lambda Q^T`}</M>), while SVD uses <strong>two</strong> potentially different orthonormal bases <M>U</M> (output space) and <M>V</M> (input space). ③ <em>Scaling values</em>: Eigenvalues <M>{String.raw`\lambda_i \in \mathbb{R}`}</M> can be negative or zero, whereas singular values <M>{String.raw`\sigma_i \ge 0`}</M> are always real, non-negative, and ordered descending. ④ <em>Connection</em>: When a matrix is symmetric positive semi-definite (e.g., <M>{String.raw`A^T A`}</M>), its spectral decomposition and SVD coincide (<M>{String.raw`U=V=Q,\; \sigma_i=\lambda_i`}</M>).
                        </li>
                      </ul>
                    </>
                  ),
                },
                {
                  title: '(5) [12 pts] SVD 在机器人或 AI 中的核心应用（任选 3–4 条完整作答）',
                  body: (
                    <ul className="qi-arrow-list">
                      <li>
                        <strong>1. Moore–Penrose Pseudoinverse &amp; Numerical Inverse Kinematics（伪逆与机械臂逆运动学防奇异）：</strong>For a redundant or singular manipulator Jacobian <M>{String.raw`J = U\Sigma V^T`}</M>, SVD computes the pseudoinverse <M>{String.raw`J^+ = V\Sigma^+ U^T`}</M> to solve <M>{String.raw`\dot{\mathbf{q}} = J^+ \dot{\mathbf{x}}`}</M> with minimum joint-velocity norm. By damping or truncating tiny singular values <M>{String.raw`\sigma_i \approx 0`}</M>, robots avoid unbounded joint velocity spikes near kinematic singularities.
                      </li>
                      <li>
                        <strong>2. 3D Point-Cloud Registration / ICP &amp; Kabsch Algorithm（3D 点云配准与机器人 SLAM 位姿估计）：</strong>In LiDAR/RGB-D SLAM, aligning two point clouds requires solving the orthogonal Procrustes problem <M>{String.raw`\min_{R\in SO(3)} \sum \|R\mathbf{p}_i + \mathbf{t} - \mathbf{q}_i\|_2^2`}</M>. Taking the SVD of the cross-covariance matrix <M>{String.raw`H = U\Sigma V^T`}</M> directly yields the closed-form optimal rotation matrix <M>{String.raw`R^* = V\operatorname{diag}(1,1,\det(VU^T))U^T`}</M>.
                      </li>
                      <li>
                        <strong>3. PCA, Dimensionality Reduction &amp; Low-Rank Compression（主成分分析与图像/视觉特征压缩）：</strong>Applying SVD to a centered data matrix <M>X</M> directly extracts principal directions (columns of <M>V</M>) without forming the ill-conditioned covariance matrix <M>{String.raw`X^T X`}</M>. Keeping only the top-<M>k</M> singular triplets <M>{String.raw`A_k = \sum_{i=1}^k \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M> gives the optimal rank-<M>k</M> compression for images, robot trajectories, and neural network weight compression (e.g., LoRA).
                      </li>
                      <li>
                        <strong>4. Sensor Denoising &amp; Signal Filtering（传感器去噪与推荐系统矩阵补全）：</strong>In noisy robotics perception or recommender systems, true physical structure lives in a low-rank subspace captured by large singular values, while random noise spreads across small singular values. Truncating small <M>{String.raw`\sigma_i`}</M> cleanly filters noise while preserving dominant geometry.
                      </li>
                    </ul>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>终极验算：</strong>第 (3) 问的秩 1 矩阵之和 <M>{String.raw`\begin{bmatrix}1&1\\1&1\\1&1\end{bmatrix} + \begin{bmatrix}1&-1\\-1&1\\0&0\end{bmatrix} = \begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix} = A`}</M> 将所有无理数根号精确还原为原整数矩阵；再配合验证 <M>{String.raw`U^TU=I_3`}</M> 与 <M>{String.raw`V^TV=I_2`}</M>，即可确认全部 40 分计算无误。
            </p>
          }
        />

        <ConceptCheck
          question={
            <>
              给定矩阵 <M>{String.raw`\mathbf{A} = \begin{bmatrix} 2 & 0 \\ 0 & -3 \\ 0 & 0 \end{bmatrix}`}</M>，关于它的奇异值分解（SVD）与 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 的性质，以下哪一项完全正确？
            </>
          }
          options={[
            {
              id: 'neg-sigma',
              label: (
                <>
                  因为矩阵本身已经是对角形状，直接取奇异值 <M>{String.raw`\sigma_1 = 2,\; \sigma_2 = -3`}</M>，且 <M>{String.raw`\mathbf{U}=\mathbf{I}_3,\; \mathbf{V}=\mathbf{I}_2`}</M>
                </>
              ),
              feedback:
                '这是课件 P28 的经典陷阱：奇异值定义要求必须非负且降序排列（σ₁ ≥ σ₂ ≥ 0），绝不能取负数，也必须把较大的 3 排在首位。',
            },
            {
              id: 'correct-svd',
              label: (
                <>
                  奇异值必须非负且降序，即 <M>{String.raw`\sigma_1 = 3,\; \sigma_2 = 2`}</M>；负号与列序交换由正交矩阵 <M>{String.raw`\mathbf{U}, \mathbf{V}`}</M> 吸收，且用 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i}\mathbf{A}\mathbf{v}_i`}</M> 可锁死符号配对
                </>
              ),
              correct: true,
              feedback:
                '正确。AᵀA = diag(4, 9) 为实对称正定矩阵，其特征值降序为 9, 4，开方得奇异值 3, 2；通过 uᵢ = (1/σᵢ)Avᵢ 计算左奇异向量可保证 UΣVᵀ 精确还原原矩阵符号。',
            },
            {
              id: 'no-spectral',
              label: (
                <>
                  由于 <M>{String.raw`\mathbf{A}`}</M> 是 3×2 长方形矩阵，所以 <M>{String.raw`\mathbf{A}^T\mathbf{A}`}</M> 也没有谱分解，且仅对称正定（SPD）矩阵才有谱分解
                </>
              ),
              feedback:
                '两处皆误：① 无论 A 是否为方阵，AᵀA 恒为 n×n 实对称半正定方阵，必然拥有谱分解；② 所有实对称矩阵（即使含负特征值或零特征值）均拥有谱分解 S = QΛQᵀ。',
            },
          ]}
        />

        <CompareDuo
          leftLabel="Assignment 1 全部完结"
          rightLabel="下一章衔接"
          left={
            <p>
              至此前 4 章已完整覆盖 <strong>Assignment 1 全部 100 分</strong>（Q1–Q4 共 60 分 + 本章压轴 Q5 共 40 分），所有线性代数基础工具全部备齐。
            </p>
          }
          right={
            <p>
              从<strong>第 5 章 · 刚体位姿与标准 DH 正运动学</strong>起，正式把正交矩阵和矩阵连乘投入三维机器人学，推导机械臂末端执行器的精确 3D 位姿。
            </p>
          }
        />

        <ReferenceVideos codes={['D2_01', 'D2_02', 'D2_03', 'D2_04', 'D2_05', 'D2_06', 'D2_07', 'D2_08', 'D2_09', 'L4']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
