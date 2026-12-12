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
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';

const TOC: TocHeading[] = [
  { id: 'hw1-q1', num: 'Q1', title: '线性映射、基的判定与基变换矩阵（10 pts）' },
  { id: 'hw1-q2', num: 'Q2', title: '向量正交、正交投影与单位化（15 pts）' },
  { id: 'hw1-q3', num: 'Q3', title: '标准正交基、坐标展开与正交矩阵（15 pts）' },
  { id: 'hw1-q4', num: 'Q4', title: '机器人二维坐标变换与最小二乘估计（20 pts）' },
  { id: 'hw1-q5', num: 'Q5', title: '奇异值分解（SVD）、谱分解与应用（40 pts）' },
];

function ProblemBox({
  code,
  points,
  children,
}: {
  code: string;
  points: string;
  children: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-5 shade-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
          <span className="font-mono text-xs font-semibold tracking-wide text-foreground">
            {code} · 原题题意
          </span>
          <span className="rounded-md bg-(--qi-wash) px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground ring-1 ring-inset ring-border tabular-nums">
            {points}
          </span>
        </div>
        <div className="flex flex-col gap-2.5 text-body leading-[1.78] text-(--qi-ink-2) [&_strong]:font-medium [&_strong]:text-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}

function SolutionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="qi-blog-prose">
      <div className="flex flex-col gap-4 rounded-2xl bg-card p-5 shade-2 sm:p-6">
        <div className="border-b border-border pb-2.5 text-[14.5px] font-semibold text-foreground">
          {title}
        </div>
        {children}
      </div>
    </div>
  );
}

export function Homework1Page() {
  return (
    <BlogArticleShell
      chapterBadge="ASSIGNMENT 1 · 100 PTS"
      title="Assignment 1 零基础逐题精解"
      subtitle="完整拆解 AIR 5023 作业一全部 5 道大题（满分 100 分）。每一题动手演算之前，先按需补齐该题直接用到的线性代数基础，再展示不跳步的算术推导、Casio fx-999CN CW 计算器验算路径以及考场可直接照写的英文答题模板。"
      toc={TOC}
      sourcePdfs={[{ id: 'Assignment 1', label: 'Assignment 1 原题 PDF' }]}
      prevChapter={{ route: 'hw-index', label: '返回作业总览' }}
      nextChapter={{ route: 'hw-2', label: 'Assignment 2 精解' }}
    >
      {/* 导读与分值总览 */}
      <Prose>
        <p>
          Assignment 1 对应本课程的线性代数基础模块（Lectures 2–4），涵盖从二维、三维向量的几何直观到矩阵奇异值分解（SVD）的完整链条。下面这张速览表标出了每道题的分值权重与核心主线，便于你合理分配复习精力——尤其是占 40 分的 Q5 与占 20 分的 Q4，合计占去整份作业六成篇幅。
        </p>
      </Prose>

      <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card shade-2">
        <table className="w-full border-collapse text-left text-body">
          <thead>
            <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-foreground">
              <th className="px-4 py-2.5">题号</th>
              <th className="px-4 py-2.5">分值</th>
              <th className="px-4 py-2.5">核心考点</th>
              <th className="px-4 py-2.5">关键结论预览</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-[13.5px]">
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q1</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-muted-foreground">10 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">线性映射、基的判定、基变换矩阵</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">
                <M>{String.raw`g_3 = g_1 + g_2`}</M>；<M>{String.raw`[I]_{F \leftarrow G} = \begin{bmatrix}-4/3 & 0\\ -1/3 & 1\end{bmatrix}`}</M>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q2</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-muted-foreground">15 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">点积正交、正交投影、向量单位化</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">
                <M>{String.raw`(a,b)=(-1,-2)`}</M>；<M>{String.raw`\operatorname{proj}_v(u)=[3,1,1]^T`}</M>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q3</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-muted-foreground">15 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">标准正交基、坐标投影、正交矩阵</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">
                <M>{String.raw`\|x\|=\sqrt{14}`}</M>；<M>{String.raw`Q^T Q = I_3`}</M>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q4</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-muted-foreground">20 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">二维旋转坐标变换、最小二乘估计</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">
                <M>{String.raw`\hat{P}=\begin{bmatrix}43/39 & -17/78\\ -5/13 & 31/26\end{bmatrix}`}</M>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-mono font-medium text-foreground">Q5</td>
              <td className="px-4 py-2.5 font-mono tabular-nums text-muted-foreground">40 pts</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">SVD 分解、正定性与谱分解、工程应用</td>
              <td className="px-4 py-2.5 text-(--qi-ink-2)">
                <M>{String.raw`\sigma_1=\sqrt{6},\; \sigma_2=2`}</M>；<M>{String.raw`A^T A \succ 0`}</M>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* =====================================================================
          Q1 (10 pts)
      ===================================================================== */}
      <BlogSection
        id="hw1-q1"
        num="Q1"
        title="线性映射、基的判定与基变换矩阵（10 pts）"
        bridge="这道题把三维向量通过一个 2×3 矩阵压扁到二维平面，再请你从得到的三个二维向量中挑出一组“合法坐标系（基）”，并用另一组坐标系重新记录它们的坐标。"
      >
        <ProblemBox code="Question 1" points="10 pts">
          <p>
            已知 <M>{String.raw`\mathbb{R}^3`}</M> 中的三个向量 <M>{String.raw`E = (u_1, u_2, u_3)`}</M> 与 <M>{String.raw`\mathbb{R}^2`}</M> 中的一组基 <M>{String.raw`F = (v_1, v_2)`}</M>：
          </p>
          <MathBlock>{String.raw`u_1 = \begin{bmatrix}-2\\ 0\\ 1\end{bmatrix},\quad u_2 = \begin{bmatrix}1\\ 1\\ 2\end{bmatrix},\quad u_3 = \begin{bmatrix}1\\ -1\\ 1\end{bmatrix};\qquad v_1 = \begin{bmatrix}1\\ 1\end{bmatrix},\quad v_2 = \begin{bmatrix}2\\ -1\end{bmatrix}`}</MathBlock>
          <p>
            定义线性映射 <M>{String.raw`L:\mathbb{R}^3 \to \mathbb{R}^2`}</M> 为 <M>{String.raw`L(x) = Bx`}</M>，其中 <M>{String.raw`B = \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}`}</M>。
          </p>
          <p>
            <strong>(1)</strong> 计算 <M>{String.raw`g_i = L(u_i)`}</M>（<M>{String.raw`i = 1, 2, 3`}</M>），并从中选出 <M>{String.raw`\mathbb{R}^2`}</M> 的一组基 <M>G</M>，说明为什么剩下的向量是多余的。
          </p>
          <p>
            <strong>(2)</strong> 求出 <M>{String.raw`g_1, g_2, g_3`}</M> 在基 <M>F</M> 下的坐标 <M>{String.raw`[g_1]_F, [g_2]_F, [g_3]_F`}</M>，并写出从基 <M>G</M> 到基 <M>F</M> 的基变换矩阵 <M>{String.raw`[I]_{F \leftarrow G}`}</M>。
          </p>
        </ProblemBox>

        <PrereqBox title="前置补课：线性映射、矩阵乘向量、二维基与坐标">
          <p>
            <strong>1. 线性映射 <M>{String.raw`L(x)=Bx`}</M> 做什么？</strong> <M>B</M> 有 2 行 3 列，所以吃进一个 3 维列向量 <M>{String.raw`x = [x_1, x_2, x_3]^T`}</M>，吐出一个 2 维列向量。它的作用就是把三维空间里的点投影/压缩到二维平面上。
          </p>
          <p>
            <strong>2. 矩阵乘向量怎么算（行 × 列）？</strong> 结果的第 1 个数，等于矩阵第 1 行与列向量逐项相乘再相加；结果的第 2 个数，等于矩阵第 2 行与列向量逐项相乘再相加：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix}b_{11} & b_{12} & b_{13}\\ b_{21} & b_{22} & b_{23}\end{bmatrix}\begin{bmatrix}x_1\\ x_2\\ x_3\end{bmatrix} = \begin{bmatrix}b_{11}x_1 + b_{12}x_2 + b_{13}x_3\\ b_{21}x_1 + b_{22}x_2 + b_{23}x_3\end{bmatrix}`}</MathBlock>
          <p>
            <strong>3. 什么是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组“基（Basis）”？</strong> 可以把基理解成二维平面里的“两根坐标尺”。要在平面上唯一标出任意一个点，恰好需要 <strong>2 根不共线</strong>（线性无关）的向量：少于 2 根铺不满平面，多于 2 根则必然至少有一根能被另外两根拼出来（冗余、线性相关）。
          </p>
          <p>
            检查两根二维向量 <M>{String.raw`a = [a_1, a_2]^T`}</M> 和 <M>{String.raw`b = [b_1, b_2]^T`}</M> 是否共线，最直接的判据是把它们并排拼成 <M>{String.raw`2\times 2`}</M> 矩阵并计算<strong>行列式（Determinant）</strong>：
          </p>
          <MathBlock>{String.raw`\det\begin{bmatrix}a_1 & b_1\\ a_2 & b_2\end{bmatrix} = a_1 b_2 - b_1 a_2`}</MathBlock>
          <p>
            几何上，行列式的绝对值是两根向量围成的平行四边形面积。只要面积不为 0（<M>{String.raw`\det \neq 0`}</M>），它们就没被压成一条直线，必然线性无关，从而构成 <M>{String.raw`\mathbb{R}^2`}</M> 的一组基。
          </p>
          <p>
            <strong>4. 什么是向量 <M>g</M> 在基 <M>{String.raw`F=(v_1, v_2)`}</M> 下的“坐标”？</strong> 就是问“沿着 <M>v_1</M> 走几步、沿着 <M>v_2</M> 走几步，才能拼出 <M>g</M>”。把这两步的系数记作 <M>{String.raw`c = [c_1, c_2]^T`}</M>，写成方程就是 <M>{String.raw`g = c_1 v_1 + c_2 v_2`}</M>。把 <M>{String.raw`v_1, v_2`}</M> 拼成矩阵 <M>{String.raw`V = [v_1\;\; v_2]`}</M>，这个组合正好写成矩阵乘法 <M>{String.raw`V c = g`}</M>，两边左乘逆矩阵 <M>{String.raw`V^{-1}`}</M> 立刻解出坐标 <M>{String.raw`c = V^{-1} g`}</M>。
          </p>
        </PrereqBox>

        <TheoremCard
          title="Q1 核心公式：2×2 逆矩阵与基变换矩阵"
          formula={String.raw`V = \begin{bmatrix}p & q\\ r & s\end{bmatrix} \implies V^{-1} = \frac{1}{ps - qr}\begin{bmatrix}s & -q\\ -r & p\end{bmatrix}, \qquad [I]_{F \leftarrow G} = \Big[\,[g_1]_F \;\; [g_2]_F\,\Big] = V^{-1}\big[g_1 \;\; g_2\big]`}
          parts={[
            {
              token: <M>{String.raw`V^{-1}`}</M>,
              meaning: '记忆口诀：主对角线（p 与 s）互换，副对角线（q 与 r）变号，整体除以行列式 ps − qr。',
            },
            {
              token: <M>{String.raw`[g_i]_F = V^{-1}g_i`}</M>,
              meaning: '把向量 g_i 从标准坐标系翻译到 F 坐标系下的坐标列向量。',
            },
            {
              token: <M>{String.raw`[I]_{F \leftarrow G}`}</M>,
              meaning: '每一列放的都是“旧基 G 的基向量在新基 F 下的坐标”，左乘 [x]_G 即可得到 [x]_F。',
            },
          ]}
        />

        <SolutionCard title="Q1 完整步步推导">
          <StepList
            steps={[
              {
                title: 'Part (1) 第一步：逐个计算 g₁ = Bu₁、g₂ = Bu₂、g₃ = Bu₃',
                body: (
                  <>
                    <p>严格按照“第 1 行乘以列向量、第 2 行乘以列向量”展开每一项乘积，避免心算漏掉负号：</p>
                    <MathBlock>{String.raw`g_1 = B u_1 = \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}-2\\ 0\\ 1\end{bmatrix} = \begin{bmatrix}1\cdot(-2) + 1\cdot 0 + 0\cdot 1\\ 0\cdot(-2) + 1\cdot 0 + (-1)\cdot 1\end{bmatrix} = \begin{bmatrix}-2\\ -1\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`g_2 = B u_2 = \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\ 1\\ 2\end{bmatrix} = \begin{bmatrix}1\cdot 1 + 1\cdot 1 + 0\cdot 2\\ 0\cdot 1 + 1\cdot 1 + (-1)\cdot 2\end{bmatrix} = \begin{bmatrix}2\\ -1\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`g_3 = B u_3 = \begin{bmatrix}1 & 1 & 0\\ 0 & 1 & -1\end{bmatrix}\begin{bmatrix}1\\ -1\\ 1\end{bmatrix} = \begin{bmatrix}1\cdot 1 + 1\cdot(-1) + 0\cdot 1\\ 0\cdot 1 + 1\cdot(-1) + (-1)\cdot 1\end{bmatrix} = \begin{bmatrix}0\\ -2\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: 'Part (1) 第二步：识别冗余向量并验证 G = (g₁, g₂) 是 ℝ² 的一组基',
                body: (
                  <>
                    <p>
                      观察三个结果向量，把 <M>g_1</M> 与 <M>g_2</M> 对应位置相加：
                    </p>
                    <MathBlock>{String.raw`g_1 + g_2 = \begin{bmatrix}-2\\ -1\end{bmatrix} + \begin{bmatrix}2\\ -1\end{bmatrix} = \begin{bmatrix}-2 + 2\\ -1 + (-1)\end{bmatrix} = \begin{bmatrix}0\\ -2\end{bmatrix} = g_3`}</MathBlock>
                    <p>
                      可见 <M>g_3</M> 恰好是 <M>g_1</M> 与 <M>g_2</M> 的线性组合，属于冗余向量（同时，<M>{String.raw`\dim(\mathbb{R}^2) = 2`}</M>，任何 3 个二维向量必定线性相关，不可能共同构成基）。
                    </p>
                    <p>
                      接下来检查前两个向量 <M>{String.raw`g_1, g_2`}</M> 是否线性无关——计算它们拼成的 <M>{String.raw`2\times 2`}</M> 矩阵行列式：
                    </p>
                    <MathBlock>{String.raw`\det\big([g_1 \;\; g_2]\big) = \det\begin{bmatrix}-2 & 2\\ -1 & -1\end{bmatrix} = (-2)\cdot(-1) - 2\cdot(-1) = 2 - (-2) = 4 \neq 0`}</MathBlock>
                    <p>
                      行列式不等于 0，说明 <M>{String.raw`g_1, g_2`}</M> 线性无关；又因为 <M>{String.raw`\mathbb{R}^2`}</M> 中任意 2 个线性无关的向量都自动张成整个平面，所以 <M>{String.raw`G = (g_1, g_2)`}</M> 是 <M>{String.raw`\mathbb{R}^2`}</M> 的一组基。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (2) 第一步：构造基矩阵 V 并求逆矩阵 V⁻¹',
                body: (
                  <>
                    <p>
                      把基 <M>{String.raw`F = (v_1, v_2)`}</M> 的两根向量按列拼成矩阵 <M>V</M>：
                    </p>
                    <MathBlock>{String.raw`V = \big[v_1 \;\; v_2\big] = \begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}`}</MathBlock>
                    <p>
                      先算行列式 <M>{String.raw`\det(V)`}</M>，再套用 2×2 逆矩阵公式（主对角互换、副对角变号、同除行列式）：
                    </p>
                    <MathBlock>{String.raw`\det(V) = 1\cdot(-1) - 2\cdot 1 = -1 - 2 = -3 \neq 0`}</MathBlock>
                    <MathBlock>{String.raw`V^{-1} = \frac{1}{-3}\begin{bmatrix}-1 & -2\\ -1 & 1\end{bmatrix} = \begin{bmatrix}1/3 & 2/3\\ 1/3 & -1/3\end{bmatrix}`}</MathBlock>
                    <p>
                      立刻做一步乘积验算，确保逆矩阵完全无误：
                    </p>
                    <MathBlock>{String.raw`V V^{-1} = \begin{bmatrix}1 & 2\\ 1 & -1\end{bmatrix}\begin{bmatrix}1/3 & 2/3\\ 1/3 & -1/3\end{bmatrix} = \begin{bmatrix}\frac{1}{3}+\frac{2}{3} & \frac{2}{3}-\frac{2}{3}\\ \frac{1}{3}-\frac{1}{3} & \frac{2}{3}+\frac{1}{3}\end{bmatrix} = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: 'Part (2) 第二步：用 [gᵢ]_F = V⁻¹gᵢ 逐个算出三个坐标',
                body: (
                  <>
                    <MathBlock>{String.raw`[g_1]_F = V^{-1} g_1 = \begin{bmatrix}1/3 & 2/3\\ 1/3 & -1/3\end{bmatrix}\begin{bmatrix}-2\\ -1\end{bmatrix} = \begin{bmatrix}\frac{1}{3}(-2) + \frac{2}{3}(-1)\\ \frac{1}{3}(-2) + \left(-\frac{1}{3}\right)(-1)\end{bmatrix} = \begin{bmatrix}-\frac{4}{3}\\ -\frac{1}{3}\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`[g_2]_F = V^{-1} g_2 = \begin{bmatrix}1/3 & 2/3\\ 1/3 & -1/3\end{bmatrix}\begin{bmatrix}2\\ -1\end{bmatrix} = \begin{bmatrix}\frac{1}{3}(2) + \frac{2}{3}(-1)\\ \frac{1}{3}(2) + \left(-\frac{1}{3}\right)(-1)\end{bmatrix} = \begin{bmatrix}0\\ 1\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`[g_3]_F = V^{-1} g_3 = \begin{bmatrix}1/3 & 2/3\\ 1/3 & -1/3\end{bmatrix}\begin{bmatrix}0\\ -2\end{bmatrix} = \begin{bmatrix}\frac{1}{3}(0) + \frac{2}{3}(-2)\\ \frac{1}{3}(0) + \left(-\frac{1}{3}\right)(-2)\end{bmatrix} = \begin{bmatrix}-\frac{4}{3}\\ \frac{2}{3}\end{bmatrix}`}</MathBlock>
                    <p>
                      这里有两个极好的顺手自检：第一，<M>{String.raw`g_2 = [2, -1]^T`}</M> 本身正好等于 <M>v_2</M>，所以它当然等于 <M>{String.raw`0\cdot v_1 + 1\cdot v_2`}</M>，坐标必为 <M>{String.raw`[0, 1]^T`}</M>；第二，由于 <M>{String.raw`g_3 = g_1 + g_2`}</M>，坐标也应满足加法关系：<M>{String.raw`[-4/3, -1/3]^T + [0, 1]^T = [-4/3, 2/3]^T = [g_3]_F`}</M>，完全吻合。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (2) 第三步：拼出基变换矩阵 [I]_{F ← G}',
                body: (
                  <>
                    <p>
                      把旧基 <M>{String.raw`G = (g_1, g_2)`}</M> 的两个基向量在目标基 <M>F</M> 下的坐标按列排在一起，即得基变换矩阵：
                    </p>
                    <MathBlock>{String.raw`[I]_{F \leftarrow G} = \Big[\,[g_1]_F \;\; [g_2]_F\,\Big] = \begin{bmatrix}-4/3 & 0\\ -1/3 & 1\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </SolutionCard>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW 验算路径（Q1 矩阵乘法与求逆）">
          <p>
            按 <code>HOME</code> 选择「矩阵（Matrix）」应用，按 <code>OK</code> 进入：
          </p>
          <ul className="qi-arrow-list">
            <li>
              按 <code>TOOLS</code> 依次定义 <code>MatA</code>（2×3，输入 <M>B</M>）、<code>MatB</code>（3×3，把 <M>{String.raw`u_1, u_2, u_3`}</M> 作为三列）、<code>MatC</code>（2×2，输入 <M>V</M>）。
            </li>
            <li>
              返回计算界面，按 <code>CATALOG</code> →「矩阵」调用 <code>MatA</code> × <code>MatB</code>，按 <code>EXE</code> 一次性得到三列 <M>{String.raw`[g_1\;\; g_2\;\; g_3]`}</M>；保存为 <code>MatD</code> 或直接输入。
            </li>
            <li>
              输入 <code>MatC</code> 后按 <code>x⁻¹</code> 键，再乘以 <code>MatA</code> × <code>MatB</code>，按 <code>EXE</code> 直接得出三列 <M>{String.raw`[[g_1]_F\;\; [g_2]_F\;\; [g_3]_F]`}</M>；若显示小数，可按 <code>FORMAT</code> 切换为分数（Standard）核对 <M>{String.raw`-4/3`}</M> 等精确值。
            </li>
          </ul>
        </BlogCallout>

        <BlogCallout kind="template" title="考场英文作答模板（Q1）">
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (1) Computing g_i = B u_i gives g_1 = [-2, -1]^T, g_2 = [2, -1]^T, and g_3 = [0, -2]^T. Since g_3 = g_1 + g_2, the three vectors are linearly dependent and g_3 is redundant. Because det([g_1 g_2]) = (-2)(-1) - 2(-1) = 4 != 0, g_1 and g_2 are linearly independent in R^2; hence G = (g_1, g_2) forms a basis of R^2.
          </p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (2) Let V = [v_1 v_2] = [[1, 2], [1, -1]]. Then det(V) = -3 and V^(-1) = (1/3)[[1, 2], [1, -1]]. Therefore [g_1]_F = V^(-1)g_1 = [-4/3, -1/3]^T, [g_2]_F = V^(-1)g_2 = [0, 1]^T, and [g_3]_F = V^(-1)g_3 = [-4/3, 2/3]^T. The change-of-basis matrix from G to F is [I]_(F &lt;- G) = [[ -4/3, 0 ], [ -1/3, 1 ]].
          </p>
        </BlogCallout>
      </BlogSection>

      {/* =====================================================================
          Q2 (15 pts)
      ===================================================================== */}
      <BlogSection
        id="hw1-q2"
        num="Q2"
        title="向量正交、正交投影与单位化（15 pts）"
        bridge="这一题专门训练三维欧氏空间里最常用的三个几何工具：用点积判断是否垂直（正交）、把一根向量投影到另一根向量上（求影子），以及把任意非零向量缩放成长度为 1 的单位向量。"
      >
        <ProblemBox code="Question 2" points="15 pts">
          <p>
            给定 <M>{String.raw`\mathbb{R}^3`}</M> 中的两个向量：
          </p>
          <MathBlock>{String.raw`u = \begin{bmatrix}a\\ 3\\ -b\end{bmatrix}, \qquad v = \begin{bmatrix}a\\ 1\\ b\end{bmatrix}`}</MathBlock>
          <p>
            <strong>(1)</strong> 若 <M>u</M> 与 <M>v</M> 正交（orthogonal）且满足 <M>{String.raw`a = b + 1`}</M>，求实数 <M>a, b</M> 的值。
          </p>
          <p>
            <strong>(2)</strong> 令 <M>{String.raw`a = 3, b = 1`}</M>，求向量 <M>u</M> 在向量 <M>v</M> 方向上的正交投影 <M>{String.raw`\operatorname{proj}_v(u)`}</M>。
          </p>
          <p>
            <strong>(3)</strong> 令 <M>{String.raw`a = 2, b = 1`}</M>，分别计算 <M>u</M> 和 <M>v</M> 的欧氏范数（长度）并求出对应的单位向量 <M>{String.raw`\hat{u}, \hat{v}`}</M>。
          </p>
        </ProblemBox>

        <PrereqBox title="前置补课：点积、为什么垂直等价于点积为 0、正交投影的由来与范数">
          <p>
            <strong>1. 点积（Dot Product / Inner Product）：</strong>把两个同维向量的对应分量相乘再求和，得到一个普通实数：
          </p>
          <MathBlock>{String.raw`u \cdot v = u^T v = u_1 v_1 + u_2 v_2 + u_3 v_3`}</MathBlock>
          <p>
            <strong>2. 为什么 <M>{String.raw`u \cdot v = 0`}</M> 就代表两根向量互相垂直？</strong> 点积还有一个几何表达式 <M>{String.raw`u \cdot v = \|u\|\,\|v\|\cos\theta`}</M>，其中 <M>\theta</M> 是两根向量的夹角。当两根非零向量成直角（<M>{String.raw`\theta = 90^\circ`}</M>）时，<M>{String.raw`\cos 90^\circ = 0`}</M>，所以点积必然为 0；反之，只要点积为 0，夹角就是 <M>{String.raw`90^\circ`}</M>，在线性代数里称为<strong>正交（Orthogonal）</strong>，记作 <M>{String.raw`u \perp v`}</M>。
          </p>
          <p>
            <strong>3. 正交投影 <M>{String.raw`\operatorname{proj}_v(u)`}</M> 是怎么推出来的？</strong> 想象一束垂直于 <M>v</M> 的平行光把 <M>u</M> 照在 <M>v</M> 所在的直线上，得到的“影子”向量记作 <M>{String.raw`p = c\,v`}</M>（因为影子沿着 <M>v</M> 的方向，所以一定是 <M>v</M> 的某个实数倍 <M>c</M>）。
          </p>
          <p>
            怎么定出这个倍数 <M>c</M>？从 <M>u</M> 的尖端垂直落到影子尖端的那条连线（误差向量 <M>{String.raw`u - c\,v`}</M>）必须与直线 <M>v</M> 垂直！用刚刚学过的正交条件写出来：
          </p>
          <MathBlock>{String.raw`(u - c\,v) \cdot v = 0 \implies u \cdot v - c\,(v \cdot v) = 0 \implies c = \frac{u \cdot v}{v \cdot v}`}</MathBlock>
          <p>
            把 <M>c</M> 代回 <M>{String.raw`p = c\,v`}</M>，就无需死记硬背地推出了正交投影公式。注意：分母一定是被投影目标 <M>v</M> 自己的点积 <M>{String.raw`v \cdot v`}</M>，外面乘的也是 <M>v</M>。
          </p>
          <p>
            <strong>4. 欧氏范数（长度）与单位向量：</strong>由三维勾股定理，向量 <M>{String.raw`x = [x_1, x_2, x_3]^T`}</M> 的长度写作 <M>{String.raw`\|x\| = \sqrt{x_1^2 + x_2^2 + x_3^2} = \sqrt{x \cdot x}`}</M>。把它整体除以自己的长度，得到方向不变、长度恰好为 1 的<strong>单位向量</strong> <M>{String.raw`\hat{x} = \frac{x}{\|x\|}`}</M>。
          </p>
        </PrereqBox>

        <TheoremCard
          title="Q2 必备三公式：正交、投影与单位化"
          formula={String.raw`u \perp v \iff u \cdot v = 0, \qquad \operatorname{proj}_v(u) = \frac{u \cdot v}{v \cdot v}\,v, \qquad \hat{u} = \frac{u}{\|u\|}`}
          parts={[
            {
              token: <M>{String.raw`u \cdot v = 0`}</M>,
              meaning: '把几何上的垂直关系转化为一个可直接解未知数的代数方程。',
            },
            {
              token: <M>{String.raw`\frac{u \cdot v}{v \cdot v}`}</M>,
              meaning: '一个标量缩放倍数，表示影子长度是向量 v 的多少倍（负数代表影子落在反方向）。',
            },
            {
              token: <M>{String.raw`\|u\| = \sqrt{u \cdot u}`}</M>,
              meaning: '向量的欧氏长度（2-范数），除以自身长度即完成单位化（Normalization）。',
            },
          ]}
        />

        <SolutionCard title="Q2 完整步步推导">
          <StepList
            steps={[
              {
                title: 'Part (1)：利用正交条件 u · v = 0 联立求解 a 和 b',
                body: (
                  <>
                    <p>先按分量写出点积 <M>{String.raw`u \cdot v`}</M> 并令其等于 0：</p>
                    <MathBlock>{String.raw`u \cdot v = a \cdot a + 3 \cdot 1 + (-b) \cdot b = a^2 + 3 - b^2 = 0`}</MathBlock>
                    <p>
                      把已知关系 <M>{String.raw`a = b + 1`}</M> 代入上式，展开平方项：
                    </p>
                    <MathBlock>{String.raw`(b + 1)^2 + 3 - b^2 = 0`}</MathBlock>
                    <MathBlock>{String.raw`(b^2 + 2b + 1) + 3 - b^2 = 0 \implies 2b + 4 = 0 \implies b = -2`}</MathBlock>
                    <p>
                      代回 <M>{String.raw`a = b + 1`}</M>，得 <M>{String.raw`a = -2 + 1 = -1`}</M>。
                    </p>
                    <p>
                      <strong>代入原向量验算：</strong>此时 <M>{String.raw`u = [-1, 3, 2]^T`}</M>，<M>{String.raw`v = [-1, 1, -2]^T`}</M>，点积为 <M>{String.raw`(-1)(-1) + 3(1) + 2(-2) = 1 + 3 - 4 = 0`}</M>，确认正交。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (2)：代入 a = 3, b = 1 计算正交投影 proj_v(u)',
                body: (
                  <>
                    <p>
                      先写出具体的两个向量：<M>{String.raw`u = [3, 3, -1]^T`}</M>，<M>{String.raw`v = [3, 1, 1]^T`}</M>。分别计算分子 <M>{String.raw`u \cdot v`}</M> 和分母 <M>{String.raw`v \cdot v`}</M>：
                    </p>
                    <MathBlock>{String.raw`u \cdot v = 3 \cdot 3 + 3 \cdot 1 + (-1) \cdot 1 = 9 + 3 - 1 = 11`}</MathBlock>
                    <MathBlock>{String.raw`v \cdot v = 3^2 + 1^2 + 1^2 = 9 + 1 + 1 = 11`}</MathBlock>
                    <p>套入正交投影公式：</p>
                    <MathBlock>{String.raw`\operatorname{proj}_v(u) = \frac{u \cdot v}{v \cdot v}\,v = \frac{11}{11}\begin{bmatrix}3\\ 1\\ 1\end{bmatrix} = \begin{bmatrix}3\\ 1\\ 1\end{bmatrix}`}</MathBlock>
                    <p>
                      <strong>几何验算：</strong>检查误差向量 <M>{String.raw`u - \operatorname{proj}_v(u) = [3-3, 3-1, -1-1]^T = [0, 2, -2]^T`}</M> 是否与 <M>v</M> 垂直：<M>{String.raw`0\cdot 3 + 2\cdot 1 + (-2)\cdot 1 = 0`}</M>，完全垂直！
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (3)：代入 a = 2, b = 1 求范数与单位向量',
                body: (
                  <>
                    <p>
                      此时 <M>{String.raw`u = [2, 3, -1]^T`}</M>，<M>{String.raw`v = [2, 1, 1]^T`}</M>。分别计算两者的长度：
                    </p>
                    <MathBlock>{String.raw`\|u\| = \sqrt{2^2 + 3^2 + (-1)^2} = \sqrt{4 + 9 + 1} = \sqrt{14}`}</MathBlock>
                    <MathBlock>{String.raw`\|v\| = \sqrt{2^2 + 1^2 + 1^2} = \sqrt{4 + 1 + 1} = \sqrt{6}`}</MathBlock>
                    <p>分别除以各自的长度，得到单位向量（保留根号精确形式）：</p>
                    <MathBlock>{String.raw`\hat{u} = \frac{u}{\|u\|} = \frac{1}{\sqrt{14}}\begin{bmatrix}2\\ 3\\ -1\end{bmatrix}, \qquad \hat{v} = \frac{v}{\|v\|} = \frac{1}{\sqrt{6}}\begin{bmatrix}2\\ 1\\ 1\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </SolutionCard>

        <BlogCallout kind="pitfall" title="常见失分点：分母写错成 u · u 或漏掉最后一个 v">
          <p>
            计算 <M>{String.raw`\operatorname{proj}_v(u)`}</M> 时，下标 <M>v</M> 是“地面（被投影的方向）”，括号里的 <M>u</M> 是“空中物体”。如果把公式误写成 <M>{String.raw`\frac{u \cdot v}{u \cdot u}v`}</M>，相当于把 <M>v</M> 投影到了 <M>u</M> 上；如果只算出标量 <M>{String.raw`\frac{u\cdot v}{v\cdot v}`}</M> 而忘了乘以向量 <M>v</M>，得到的只是倍数而不是投影向量。
          </p>
        </BlogCallout>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW 验算路径（Q2 向量点积与单位向量）">
          <p>
            按 <code>HOME</code> 进入「向量（Vector）」应用，按 <code>TOOLS</code> 定义三维向量 <code>VctA</code>（即 <M>u</M>）和 <code>VctB</code>（即 <M>v</M>）：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>算点积：</strong>按 <code>CATALOG</code> →「向量」→「向量计算」→「点积（Dot Product）」，输入 <code>VctA</code>、点积符号、<code>VctB</code>，按 <code>EXE</code> 核对 11。
            </li>
            <li>
              <strong>算单位向量：</strong>按 <code>CATALOG</code> →「向量」→「向量计算」→「单位向量（Unit Vector）」，填入 <code>VctA</code> 按 <code>EXE</code> 可核对小数形式（与 <M>{String.raw`2/\sqrt{14} \approx 0.5345`}</M> 比对）。
            </li>
          </ul>
        </BlogCallout>
      </BlogSection>

      {/* =====================================================================
          Q3 (15 pts)
      ===================================================================== */}
      <BlogSection
        id="hw1-q3"
        num="Q3"
        title="标准正交基、坐标展开与正交矩阵（15 pts）"
        bridge="在 Q1 里，为了把向量换算到基 F 下，我们还必须费力求逆矩阵 V⁻¹。这一题展示“标准正交基”的巨大威力：一旦基向量两两垂直且长度都是 1，求坐标彻底免去求逆，直接做点积即可。"
      >
        <ProblemBox code="Question 3" points="15 pts">
          <p>
            已知 <M>{String.raw`\mathbb{R}^3`}</M> 中的三个向量与待分解向量 <M>x</M>：
          </p>
          <MathBlock>{String.raw`u_1 = \frac{1}{3}\begin{bmatrix}2\\ 1\\ 2\end{bmatrix},\quad u_2 = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\ 0\\ -1\end{bmatrix},\quad u_3 = \frac{1}{3\sqrt{2}}\begin{bmatrix}1\\ -4\\ 1\end{bmatrix},\qquad x = \begin{bmatrix}1\\ 2\\ 3\end{bmatrix}`}</MathBlock>
          <p>
            <strong>(1)</strong> 验证 <M>{String.raw`\{u_1, u_2, u_3\}`}</M> 构成 <M>{String.raw`\mathbb{R}^3`}</M> 的一组标准正交基（orthonormal basis）。
          </p>
          <p>
            <strong>(2)</strong> 求 <M>x</M> 在该基下的线性展开 <M>{String.raw`x = \alpha_1 u_1 + \alpha_2 u_2 + \alpha_3 u_3`}</M> 中的系数 <M>{String.raw`\alpha_1, \alpha_2, \alpha_3`}</M>，并利用帕塞瓦尔等式检验 <M>{String.raw`\|x\|`}</M>。
          </p>
          <p>
            <strong>(3)</strong> 令 <M>{String.raw`Q = [u_1\;\; u_2\;\; u_3]`}</M>，验证 <M>Q</M> 是正交矩阵（<M>{String.raw`Q^T Q = I_3`}</M>），并说明 <M>{String.raw`Q^{-1}`}</M> 的值。
          </p>
        </ProblemBox>

        <PrereqBox title="前置补课：什么是“标准正交”？为什么求坐标不需要求逆？">
          <p>
            <strong>1. 拆解“标准正交（Orthonormal）”四个字：</strong>它包含两层要求——<strong>正交（Orthogonal）</strong>指不同向量两两垂直（<M>{String.raw`u_i \cdot u_j = 0,\; i \neq j`}</M>）；<strong>标准（Normal）</strong>指每个向量自身长度为 1（<M>{String.raw`\|u_i\| = 1`}</M>）。对于 3 根向量，一共需要做 <strong>6 项检查</strong>（3 个长度 + 3 组两两点积）。
          </p>
          <p>
            <strong>2. 为什么这 6 项满足后，自动就能当 <M>{String.raw`\mathbb{R}^3`}</M> 的基？</strong> 因为互不平行的非零垂直向量不可能拼出彼此（线性无关），3 根线性无关的向量在三维空间里刚好构成一组基。
          </p>
          <p>
            <strong>3. 为什么展开系数直接等于点积 <M>{String.raw`\alpha_i = u_i^T x`}</M>？</strong> 把等式 <M>{String.raw`x = \alpha_1 u_1 + \alpha_2 u_2 + \alpha_3 u_3`}</M> 两边同时与 <M>u_1</M> 做点积：
          </p>
          <MathBlock>{String.raw`u_1 \cdot x = \alpha_1 \underbrace{(u_1 \cdot u_1)}_{=1} + \alpha_2 \underbrace{(u_1 \cdot u_2)}_{=0} + \alpha_3 \underbrace{(u_1 \cdot u_3)}_{=0} = \alpha_1`}</MathBlock>
          <p>
            其余两项因为垂直全部自动清零！这就像把一根三维木棒分别投射到互相垂直的 <M>x, y, z</M> 三条轴上，直接量出三个影子长度就是坐标，完全不用解方程组。
          </p>
          <p>
            <strong>4. 正交矩阵的本质：</strong>把标准正交基按列排成方阵 <M>{String.raw`Q = [u_1\;\; u_2\;\; u_3]`}</M>，转置 <M>Q^T</M> 就把三根列向量横过来变成三行。计算 <M>{String.raw`Q^T Q`}</M> 时，第 <M>i</M> 行乘第 <M>j</M> 列恰好就是点积 <M>{String.raw`u_i^T u_j`}</M>：对角线（<M>{String.raw`i=j`}</M>）全是 1，非对角线（<M>{String.raw`i\neq j`}</M>）全是 0，所以 <M>{String.raw`Q^T Q = I_3`}</M>。对比逆矩阵的定义 <M>{String.raw`Q^{-1}Q = I_3`}</M>，立刻得到黄金性质：<M>{String.raw`Q^{-1} = Q^T`}</M>（求逆只要把矩阵转置一下！）。
          </p>
        </PrereqBox>

        <TheoremCard
          title="Q3 核心恒等式：坐标展开、帕塞瓦尔等式与正交矩阵"
          formula={String.raw`\alpha_i = u_i^T x, \qquad \|x\|^2 = \alpha_1^2 + \alpha_2^2 + \alpha_3^2, \qquad Q^T Q = I_3 \iff Q^{-1} = Q^T`}
          parts={[
            {
              token: <M>{String.raw`\alpha_i = u_i^T x`}</M>,
              meaning: '仅当 {u_i} 是标准正交基时成立；若只是普通基，仍必须用 V⁻¹x。',
            },
            {
              token: '帕塞瓦尔等式',
              meaning: '换到另一组垂直且单位长度的坐标系后，勾股定理照样成立，向量总长度保持不变。',
            },
            {
              token: <M>{String.raw`Q^{-1} = Q^T`}</M>,
              meaning: '工程计算中最受欢迎的性质：转置零成本，且数值极其稳定。',
            },
          ]}
        />

        <SolutionCard title="Q3 完整步步推导">
          <StepList
            steps={[
              {
                title: 'Part (1) 前三项：逐一验证每个向量长度为 1（Normal）',
                body: (
                  <>
                    <p>先算平方长度 <M>{String.raw`\|u_i\|^2`}</M>，避免频繁写大根号，再开方：</p>
                    <MathBlock>{String.raw`\|u_1\|^2 = \left(\frac{1}{3}\right)^2\big(2^2 + 1^2 + 2^2\big) = \frac{1}{9}(4 + 1 + 4) = \frac{9}{9} = 1 \implies \|u_1\| = 1`}</MathBlock>
                    <MathBlock>{String.raw`\|u_2\|^2 = \left(\frac{1}{\sqrt{2}}\right)^2\big(1^2 + 0^2 + (-1)^2\big) = \frac{1}{2}(1 + 0 + 1) = \frac{2}{2} = 1 \implies \|u_2\| = 1`}</MathBlock>
                    <MathBlock>{String.raw`\|u_3\|^2 = \left(\frac{1}{3\sqrt{2}}\right)^2\big(1^2 + (-4)^2 + 1^2\big) = \frac{1}{18}(1 + 16 + 1) = \frac{18}{18} = 1 \implies \|u_3\| = 1`}</MathBlock>
                  </>
                ),
              },
              {
                title: 'Part (1) 后三项：逐一验证两两互相垂直（Orthogonal）',
                body: (
                  <>
                    <p>把前面的标量系数先提到括号外，只算整数向量内部的点积，既快又不容易出错：</p>
                    <MathBlock>{String.raw`u_1 \cdot u_2 = \frac{1}{3\sqrt{2}}\big(2\cdot 1 + 1\cdot 0 + 2\cdot(-1)\big) = \frac{2 + 0 - 2}{3\sqrt{2}} = 0`}</MathBlock>
                    <MathBlock>{String.raw`u_1 \cdot u_3 = \frac{1}{9\sqrt{2}}\big(2\cdot 1 + 1\cdot(-4) + 2\cdot 1\big) = \frac{2 - 4 + 2}{9\sqrt{2}} = 0`}</MathBlock>
                    <MathBlock>{String.raw`u_2 \cdot u_3 = \frac{1}{6}\big(1\cdot 1 + 0\cdot(-4) + (-1)\cdot 1\big) = \frac{1 + 0 - 1}{6} = 0`}</MathBlock>
                    <p>
                      3 个非零向量两两正交，因此必然线性无关；又因为 <M>{String.raw`\dim(\mathbb{R}^3)=3`}</M>，且每个向量模长为 1，故 <M>{String.raw`\{u_1, u_2, u_3\}`}</M> 是 <M>{String.raw`\mathbb{R}^3`}</M> 的一组标准正交基。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (2)：用点积算出坐标 α₁, α₂, α₃ 并用帕塞瓦尔等式验算长度',
                body: (
                  <>
                    <p>将 <M>{String.raw`x = [1, 2, 3]^T`}</M> 分别与三个基向量做点积：</p>
                    <MathBlock>{String.raw`\alpha_1 = u_1^T x = \frac{1}{3}\big(2\cdot 1 + 1\cdot 2 + 2\cdot 3\big) = \frac{2 + 2 + 6}{3} = \frac{10}{3}`}</MathBlock>
                    <MathBlock>{String.raw`\alpha_2 = u_2^T x = \frac{1}{\sqrt{2}}\big(1\cdot 1 + 0\cdot 2 + (-1)\cdot 3\big) = \frac{1 - 3}{\sqrt{2}} = -\frac{2}{\sqrt{2}} = -\sqrt{2}`}</MathBlock>
                    <MathBlock>{String.raw`\alpha_3 = u_3^T x = \frac{1}{3\sqrt{2}}\big(1\cdot 1 + (-4)\cdot 2 + 1\cdot 3\big) = \frac{1 - 8 + 3}{3\sqrt{2}} = -\frac{4}{3\sqrt{2}} = -\frac{2\sqrt{2}}{3}`}</MathBlock>
                    <p>
                      因此线性展开为 <M>{String.raw`x = \frac{10}{3}u_1 - \sqrt{2}\,u_2 - \frac{4}{3\sqrt{2}}u_3`}</M>。现在用两种方式计算 <M>{String.raw`\|x\|`}</M> 做交叉验证：
                    </p>
                    <MathBlock>{String.raw`\text{直接计算：}\; \|x\| = \sqrt{1^2 + 2^2 + 3^2} = \sqrt{1 + 4 + 9} = \sqrt{14}`}</MathBlock>
                    <MathBlock>{String.raw`\text{帕塞瓦尔等式：}\; \alpha_1^2 + \alpha_2^2 + \alpha_3^2 = \left(\frac{10}{3}\right)^2 + (-\sqrt{2})^2 + \left(-\frac{4}{3\sqrt{2}}\right)^2 = \frac{100}{9} + 2 + \frac{16}{18} = \frac{100 + 18 + 8}{9} = \frac{126}{9} = 14 = \|x\|^2`}</MathBlock>
                    <p>
                      两边精确相等，既验证了 <M>{String.raw`\|x\| = \sqrt{14}`}</M>，也证明三个坐标 <M>{String.raw`\alpha_1, \alpha_2, \alpha_3`}</M> 没有任何算术失误。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (3)：验证 QᵀQ = I₃ 并写出 Q⁻¹',
                body: (
                  <>
                    <p>
                      按列拼出 <M>{String.raw`Q = [u_1\;\; u_2\;\; u_3]`}</M>：
                    </p>
                    <MathBlock>{String.raw`Q = \begin{bmatrix}\frac{2}{3} & \frac{1}{\sqrt{2}} & \frac{1}{3\sqrt{2}}\\[4pt] \frac{1}{3} & 0 & -\frac{4}{3\sqrt{2}}\\[4pt] \frac{2}{3} & -\frac{1}{\sqrt{2}} & \frac{1}{3\sqrt{2}}\end{bmatrix}`}</MathBlock>
                    <p>
                      按照分块矩阵乘法计算 <M>{String.raw`Q^T Q`}</M>，每个元素就是 Part (1) 已逐项算出的点积：
                    </p>
                    <MathBlock>{String.raw`Q^T Q = \begin{bmatrix}u_1^T\\ u_2^T\\ u_3^T\end{bmatrix}\begin{bmatrix}u_1 & u_2 & u_3\end{bmatrix} = \begin{bmatrix}u_1^T u_1 & u_1^T u_2 & u_1^T u_3\\ u_2^T u_1 & u_2^T u_2 & u_2^T u_3\\ u_3^T u_1 & u_3^T u_2 & u_3^T u_3\end{bmatrix} = \begin{bmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix} = I_3`}</MathBlock>
                    <p>
                      因为 <M>Q</M> 是 <M>{String.raw`3\times 3`}</M> 方阵且 <M>{String.raw`Q^T Q = I_3`}</M>，所以 <M>Q</M> 是正交矩阵，并且它的逆矩阵无需任何消元计算，直接等于其转置：
                    </p>
                    <MathBlock>{String.raw`Q^{-1} = Q^T = \begin{bmatrix}\frac{2}{3} & \frac{1}{3} & \frac{2}{3}\\[4pt] \frac{1}{\sqrt{2}} & 0 & -\frac{1}{\sqrt{2}}\\[4pt] \frac{1}{3\sqrt{2}} & -\frac{4}{3\sqrt{2}} & \frac{1}{3\sqrt{2}}\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </SolutionCard>

        <BlogCallout kind="template" title="考场英文作答模板（Q3）">
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (1) Checking unit norms: ||u_1||^2 = (4+1+4)/9 = 1, ||u_2||^2 = (1+0+1)/2 = 1, ||u_3||^2 = (1+16+1)/18 = 1. Checking pairwise orthogonality: u_1^T u_2 = (2+0-2)/(3sqrt(2)) = 0, u_1^T u_3 = (2-4+2)/(9sqrt(2)) = 0, u_2^T u_3 = (1+0-1)/6 = 0. Since three mutually orthogonal unit vectors in R^3 are linearly independent and dim(R^3) = 3, &#123;u_1, u_2, u_3&#125; is an orthonormal basis of R^3.
          </p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (2) By orthonormality, alpha_i = u_i^T x, giving alpha_1 = 10/3, alpha_2 = -sqrt(2), alpha_3 = -4/(3sqrt(2)). Parseval check: alpha_1^2 + alpha_2^2 + alpha_3^2 = 100/9 + 2 + 8/9 = 14 = 1^2 + 2^2 + 3^2 = ||x||^2, so ||x|| = sqrt(14).
          </p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (3) Since (Q^T Q)_(ij) = u_i^T u_j = delta_(ij), we have Q^T Q = I_3. Because Q is square, Q is orthogonal and Q^(-1) = Q^T.
          </p>
        </BlogCallout>
      </BlogSection>

      {/* =====================================================================
          Q4 (20 pts)
      ===================================================================== */}
      <BlogSection
        id="hw1-q4"
        num="Q4"
        title="机器人二维坐标变换与最小二乘估计（20 pts）"
        bridge="这道 20 分大题把抽象的线性代数放进真实的移动机器人场景：上半题推导“无噪声时的理想旋转变换矩阵”，下半题用 3 组带噪声的传感器测量数据，通过最小二乘法拟合出最贴合数据的线性变换矩阵。"
      >
        <ProblemBox code="Question 4" points="20 pts">
          <p>
            <strong>(1)</strong> 一台平面移动机器人的机体坐标系 <M>{String.raw`(X_R, Y_R)`}</M> 相对于世界坐标系 <M>{String.raw`(X_W, Y_W)`}</M> 原点重合，且逆时针（CCW）旋转了角度 <M>\theta</M>。求将机器人坐标 <M>{String.raw`[x]_R`}</M> 变换到世界坐标 <M>{String.raw`[x]_W`}</M> 的变换矩阵 <M>P</M>（满足 <M>{String.raw`[x]_W = P [x]_R`}</M>）。
          </p>
          <p>
            <strong>(2)</strong> 实际标定时，测得 3 个路标点在世界坐标系 <M>{String.raw`(X_W, Y_W)`}</M> 与机器人坐标系 <M>{String.raw`(X_R, Y_R)`}</M> 下的对应坐标：
          </p>
          <MathBlock>{String.raw`(2, 3) \to (2, 2), \qquad (4, 5) \to (3, 5), \qquad (3, 2) \to (3, 1)`}</MathBlock>
          <p>
            假设线性映射模型为 <M>{String.raw`\begin{bmatrix}X_R\\ Y_R\end{bmatrix} = \begin{bmatrix}a & b\\ c & d\end{bmatrix}\begin{bmatrix}X_W\\ Y_W\end{bmatrix}`}</M>，利用最小二乘法（Least Squares）估计参数矩阵 <M>{String.raw`\hat{P} = \begin{bmatrix}\hat{a} & \hat{b}\\ \hat{c} & \hat{d}\end{bmatrix}`}</M>。
          </p>
        </ProblemBox>

        <PrereqBox title="前置补课：两招彻底记住旋转矩阵符号 + 最小二乘正规方程是怎么来的">
          <p>
            <strong>1. 永远不再背混旋转矩阵负号的“坐标轴列向量法”：</strong>要写出把 <M>{String.raw`[x]_R`}</M> 翻译成 <M>{String.raw`[x]_W`}</M> 的矩阵 <M>P</M>，根本不需要死背哪一个 <M>{String.raw`\sin\theta`}</M> 带负号，只需问一句：<strong>机器人自己的两根单位轴 <M>{String.raw`X_R, Y_R`}</M>，在世界坐标系里分别指向哪里？</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              机器人前向单位轴 <M>X_R</M> 逆时针转了 <M>\theta</M>，按单位圆三角定义，它在世界坐标系里的坐标就是 <M>{String.raw`e_{X_R} = [\cos\theta,\; \sin\theta]^T`}</M>。
            </li>
            <li>
              机器人左侧单位轴 <M>Y_R</M> 再逆时针转 <M>{String.raw`90^\circ`}</M>（总角度 <M>{String.raw`\theta + 90^\circ`}</M>），它在世界坐标系里的坐标就是 <M>{String.raw`e_{Y_R} = [\cos(\theta+90^\circ),\; \sin(\theta+90^\circ)]^T = [-\sin\theta,\; \cos\theta]^T`}</M>。
            </li>
          </ul>
          <p>
            机器人看到的点 <M>{String.raw`[x_R, y_R]^T`}</M> 意味着“沿 <M>X_R</M> 走 <M>x_R</M> 步，再沿 <M>Y_R</M> 走 <M>y_R</M> 步”，因此世界坐标必然是 <M>{String.raw`x_R e_{X_R} + y_R e_{Y_R}`}</M>——把两根轴直接按列拼起来，负号天然在右上角！
          </p>
          <p>
            <strong>2. 为什么 3 个点求 2 个未知数需要最小二乘？</strong> 看模型第一行 <M>{String.raw`a X_W + b Y_W = X_R`}</M>：有 2 个未知数 <M>(a, b)</M>，却有 3 个观测点给出 3 条方程（写成 <M>{String.raw`W z = r`}</M>，其中 <M>W</M> 是 <M>{String.raw`3\times 2`}</M> 矩阵）。方程比未知数多（<strong>超定方程组 Overdetermined System</strong>），受测量误差影响，一般不存在让 3 条等式同时精确成立的解。
          </p>
          <p>
            <strong>3. 正规方程 <M>{String.raw`W^T W z = W^T r`}</M> 的几何直观：</strong> 既然找不到精确解，我们就退一步，寻找让总平方误差 <M>{String.raw`\|W z - r\|^2`}</M> 最小的 <M>{String.raw`\hat{z}`}</M>。集合 <M>{String.raw`\{W z\}`}</M> 是 <M>W</M> 两列向量在三维空间张成的一张二维平面，点 <M>r</M> 漂浮在平面外。从平面外一点 <M>r</M> 到平面的<strong>最短距离是垂线段</strong>！也就是说，残差向量 <M>{String.raw`e = W\hat{z} - r`}</M> 必须垂直于 <M>W</M> 的每一列：
          </p>
          <MathBlock>{String.raw`W^T (W \hat{z} - r) = 0 \iff W^T W \hat{z} = W^T r \iff \hat{z} = (W^T W)^{-1} W^T r`}</MathBlock>
          <p>
            这一步推导把“求极小值”直接等价成“误差与列空间正交”——和 Q2 推投影公式用的是完全相同的几何思想！
          </p>
        </PrereqBox>

        <TheoremCard
          title="Q4 核心公式：2D 旋转矩阵与最小二乘正规方程"
          formula={String.raw`P = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}, \qquad \hat{z} = (W^T W)^{-1} W^T r`}
          parts={[
            {
              token: <M>{String.raw`[x]_W = P[x]_R`}</M>,
              meaning: '把机器人坐标系坐标转为世界坐标系坐标；反向转换则用 P⁻¹ = Pᵀ。',
            },
            {
              token: <M>{String.raw`W^T W`}</M>,
              meaning: '把 3×2 长方形矩阵乘成 2×2 对称方阵，只要两列线性无关就可逆。',
            },
            {
              token: '解耦技巧',
              meaning: '(a, b) 和 (c, d) 共用同一个设计矩阵 W，所以 (WᵀW)⁻¹ 只需算一次，复用于两组右端向量 r_x 与 r_y！',
            },
          ]}
        />

        <SolutionCard title="Q4 完整步步推导">
          <StepList
            steps={[
              {
                title: 'Part (1)：由机器人单位坐标轴直接导出世界坐标变换矩阵 P',
                body: (
                  <>
                    <p>
                      设世界坐标系下某点在机器人坐标系中的坐标为 <M>{String.raw`[x]_R = [x_R, y_R]^T`}</M>。因为机器人坐标轴 <M>{String.raw`(X_R, Y_R)`}</M> 由 <M>{String.raw`(X_W, Y_W)`}</M> 逆时针旋转 <M>\theta</M> 得到，两根单位基向量在世界坐标系下的表示分别为：
                    </p>
                    <MathBlock>{String.raw`[e_{X_R}]_W = \begin{bmatrix}\cos\theta\\ \sin\theta\end{bmatrix}, \qquad [e_{Y_R}]_W = \begin{bmatrix}\cos(\theta + 90^\circ)\\ \sin(\theta + 90^\circ)\end{bmatrix} = \begin{bmatrix}-\sin\theta\\ \cos\theta\end{bmatrix}`}</MathBlock>
                    <p>
                      根据向量分解，该点在世界坐标系下的坐标为两根轴向分量的线性组合：
                    </p>
                    <MathBlock>{String.raw`[x]_W = x_R \begin{bmatrix}\cos\theta\\ \sin\theta\end{bmatrix} + y_R \begin{bmatrix}-\sin\theta\\ \cos\theta\end{bmatrix} = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}\begin{bmatrix}x_R\\ y_R\end{bmatrix} = P [x]_R`}</MathBlock>
                    <p>
                      故所求变换矩阵为 <M>{String.raw`P = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}`}</M>。
                      （补充：由于 <M>{String.raw`P^T P = I_2`}</M>，若题目需要反过来由世界坐标求机器人坐标，直接转置即可得 <M>{String.raw`[x]_R = P^T [x]_W = \begin{bmatrix}\cos\theta & \sin\theta\\ -\sin\theta & \cos\theta\end{bmatrix}[x]_W`}</M>。）
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (2) 第一步：把 3 组点拆写成两个共享矩阵 W 的最小二乘问题',
                body: (
                  <>
                    <p>
                      把模型 <M>{String.raw`\begin{bmatrix}X_R\\ Y_R\end{bmatrix} = \begin{bmatrix}a & b\\ c & d\end{bmatrix}\begin{bmatrix}X_W\\ Y_W\end{bmatrix}`}</M> 拆成上下两行，分别代入 3 组数据 <M>(2,3)\to(2,2)</M>、<M>(4,5)\to(3,5)</M>、<M>(3,2)\to(3,1)</M>：
                    </p>
                    <MathBlock>{String.raw`\text{第一行（求 } a, b\text{）：}\; \underbrace{\begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix}}_{W}\begin{bmatrix}a\\ b\end{bmatrix} \approx \underbrace{\begin{bmatrix}2\\ 3\\ 3\end{bmatrix}}_{r_x}, \qquad \text{第二行（求 } c, d\text{）：}\; \underbrace{\begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix}}_{W}\begin{bmatrix}c\\ d\end{bmatrix} \approx \underbrace{\begin{bmatrix}2\\ 5\\ 1\end{bmatrix}}_{r_y}`}</MathBlock>
                    <p>
                      两个子问题共享完全相同的 <M>W</M>，只需算一次 <M>{String.raw`W^T W`}</M> 和它的逆矩阵。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (2) 第二步：计算法矩阵 WᵀW 及其逆矩阵 (WᵀW)⁻¹',
                body: (
                  <>
                    <p>写出 <M>{String.raw`W^T`}</M>（2×3）与 <M>W</M>（3×2）相乘的每一个内积项：</p>
                    <MathBlock>{String.raw`W^T W = \begin{bmatrix}2 & 4 & 3\\ 3 & 5 & 2\end{bmatrix}\begin{bmatrix}2 & 3\\ 4 & 5\\ 3 & 2\end{bmatrix} = \begin{bmatrix}2^2 + 4^2 + 3^2 & 2\cdot 3 + 4\cdot 5 + 3\cdot 2\\ 3\cdot 2 + 5\cdot 4 + 2\cdot 3 & 3^2 + 5^2 + 2^2\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`= \begin{bmatrix}4 + 16 + 9 & 6 + 20 + 6\\ 6 + 20 + 6 & 9 + 25 + 4\end{bmatrix} = \begin{bmatrix}29 & 32\\ 32 & 38\end{bmatrix}`}</MathBlock>
                    <p>
                      计算行列式与逆矩阵（注意 <M>{String.raw`29 \times 38 = 29 \times (40 - 2) = 1160 - 58 = 1102`}</M>，<M>{String.raw`32^2 = 1024`}</M>）：
                    </p>
                    <MathBlock>{String.raw`\det(W^T W) = 29 \times 38 - 32 \times 32 = 1102 - 1024 = 78 \neq 0`}</MathBlock>
                    <MathBlock>{String.raw`(W^T W)^{-1} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: 'Part (2) 第三步：计算右端项 Wᵀr_x 与 Wᵀr_y',
                body: (
                  <>
                    <MathBlock>{String.raw`W^T r_x = \begin{bmatrix}2 & 4 & 3\\ 3 & 5 & 2\end{bmatrix}\begin{bmatrix}2\\ 3\\ 3\end{bmatrix} = \begin{bmatrix}2\cdot 2 + 4\cdot 3 + 3\cdot 3\\ 3\cdot 2 + 5\cdot 3 + 2\cdot 3\end{bmatrix} = \begin{bmatrix}4 + 12 + 9\\ 6 + 15 + 6\end{bmatrix} = \begin{bmatrix}25\\ 27\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`W^T r_y = \begin{bmatrix}2 & 4 & 3\\ 3 & 5 & 2\end{bmatrix}\begin{bmatrix}2\\ 5\\ 1\end{bmatrix} = \begin{bmatrix}2\cdot 2 + 4\cdot 5 + 3\cdot 1\\ 3\cdot 2 + 5\cdot 5 + 2\cdot 1\end{bmatrix} = \begin{bmatrix}4 + 20 + 3\\ 6 + 25 + 2\end{bmatrix} = \begin{bmatrix}27\\ 33\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
              {
                title: 'Part (2) 第四步：分别求解 (â, b̂) 与 (ĉ, d̂) 并化简分数',
                body: (
                  <>
                    <p>先算第一行参数 <M>{String.raw`[\hat{a}, \hat{b}]^T`}</M>：</p>
                    <MathBlock>{String.raw`\begin{bmatrix}\hat{a}\\ \hat{b}\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}\begin{bmatrix}25\\ 27\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38\times 25 - 32\times 27\\ -32\times 25 + 29\times 27\end{bmatrix} = \frac{1}{78}\begin{bmatrix}950 - 864\\ -800 + 783\end{bmatrix} = \frac{1}{78}\begin{bmatrix}86\\ -17\end{bmatrix} = \begin{bmatrix}43/39\\ -17/78\end{bmatrix}`}</MathBlock>
                    <p>再算第二行参数 <M>{String.raw`[\hat{c}, \hat{d}]^T`}</M>：</p>
                    <MathBlock>{String.raw`\begin{bmatrix}\hat{c}\\ \hat{d}\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38 & -32\\ -32 & 29\end{bmatrix}\begin{bmatrix}27\\ 33\end{bmatrix} = \frac{1}{78}\begin{bmatrix}38\times 27 - 32\times 33\\ -32\times 27 + 29\times 33\end{bmatrix} = \frac{1}{78}\begin{bmatrix}1026 - 1056\\ -864 + 957\end{bmatrix} = \frac{1}{78}\begin{bmatrix}-30\\ 93\end{bmatrix} = \begin{bmatrix}-5/13\\ 31/26\end{bmatrix}`}</MathBlock>
                    <p>
                      把两组结果按行拼回 <M>{String.raw`2\times 2`}</M> 参数矩阵（同时保留分数与四位小数，方便核对）：
                    </p>
                    <MathBlock>{String.raw`\hat{P} = \begin{bmatrix}\hat{a} & \hat{b}\\ \hat{c} & \hat{d}\end{bmatrix} = \begin{bmatrix}43/39 & -17/78\\[4pt] -5/13 & 31/26\end{bmatrix} \approx \begin{bmatrix}1.1026 & -0.2179\\ -0.3846 & 1.1923\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </SolutionCard>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW 验算路径（Q4 一步算出整个最小二乘矩阵）">
          <p>
            把 <M>{String.raw`r_x, r_y`}</M> 并排拼成 <M>{String.raw`3\times 2`}</M> 矩阵 <M>{String.raw`R = [r_x\;\; r_y]`}</M>，可以一次算完四个参数：
          </p>
          <ul className="qi-arrow-list">
            <li>
              按 <code>HOME</code> 进入「矩阵（Matrix）」，按 <code>TOOLS</code> 定义 <code>MatA</code>（3×2，输入 <M>W</M>）与 <code>MatB</code>（3×2，输入 <M>{String.raw`R = \begin{bmatrix}2 & 2\\ 3 & 5\\ 3 & 1\end{bmatrix}`}</M>）。
            </li>
            <li>
              用 <code>CATALOG</code> →「矩阵」→「矩阵计算」→「转置（Trn）」计算 <code>(Trn(MatA)×MatA)⁻¹×Trn(MatA)×MatB</code>，按 <code>EXE</code> 得到 <M>{String.raw`\hat{P}^T`}</M>（第 1 列为 <M>{String.raw`[\hat{a}, \hat{b}]^T`}</M>，第 2 列为 <M>{String.raw`[\hat{c}, \hat{d}]^T`}</M>）。
            </li>
            <li>
              移动光标选中矩阵单元格，屏幕底部会显示精确分数（如 <code>43/39</code>、<code>-17/78</code>），也可按 <code>FORMAT</code> 在分数与小数间切换。
            </li>
          </ul>
        </BlogCallout>

        <BlogCallout kind="template" title="考场英文作答模板（Q4）">
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (1) Expressing the robot frame unit axes in the world frame gives e_(X_R) = [cos(theta), sin(theta)]^T and e_(Y_R) = [-sin(theta), cos(theta)]^T. Hence [x]_W = x_R e_(X_R) + y_R e_(Y_R) = P [x]_R, where P = [[cos(theta), -sin(theta)], [sin(theta), cos(theta)]].
          </p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (2) Stacking the three pairs yields W = [[2,3],[4,5],[3,2]], r_x = [2,3,3]^T, and r_y = [2,5,1]^T. Solving the normal equations (W^T W) z = W^T r with W^T W = [[29,32],[32,38]], det(W^T W) = 78, W^T r_x = [25,27]^T, and W^T r_y = [27,33]^T yields [a_hat, b_hat]^T = [43/39, -17/78]^T and [c_hat, d_hat]^T = [-5/13, 31/26]^T. Thus P_hat = [[43/39, -17/78], [-5/13, 31/26]].
          </p>
        </BlogCallout>
      </BlogSection>

      {/* =====================================================================
          Q5 (40 pts)
      ===================================================================== */}
      <BlogSection
        id="hw1-q5"
        num="Q5"
        title="奇异值分解（SVD）、谱分解与应用（40 pts）"
        bridge="压轴的 40 分大题是全作业的核心，也是考试最高频的大题模板。我们先把特征值、特征向量与 SVD 的几何含义讲清楚，再手把手完整算出每一个向量、每一个奇异值与每一项秩一分解，确保不丢一分。"
      >
        <ProblemBox code="Question 5" points="40 pts">
          <p>
            给定 <M>{String.raw`3 \times 2`}</M> 矩阵：
          </p>
          <MathBlock>{String.raw`A = \begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix}`}</MathBlock>
          <p>
            <strong>(1)</strong> 计算 <M>{String.raw`A^T A`}</M> 和 <M>{String.raw`A A^T`}</M>，并分别求出它们的特征值与标准正交特征向量。
          </p>
          <p>
            <strong>(2)</strong> 求出矩阵 <M>A</M> 的奇异值（singular values）<M>{String.raw`\sigma_1, \sigma_2`}</M>。
          </p>
          <p>
            <strong>(3)</strong> 写出 <M>A</M> 的完整奇异值分解 <M>{String.raw`A = U \Sigma V^T`}</M> 以及外积（秩一矩阵之和）展开形式，并乘回验证结果等于 <M>A</M>。
          </p>
          <p>
            <strong>(4)</strong> 判断 <M>{String.raw`A^T A`}</M> 是否正定（positive definite），写出它的谱分解（spectral decomposition），并比较谱分解与 SVD 的联系与区别。
          </p>
          <p>
            <strong>(5)</strong> 列举并解释 SVD 在机器人与人工智能领域的 5 项典型应用。
          </p>
        </ProblemBox>

        <PrereqBox title="前置补课：特征值/特征向量、为什么用 det(λI − S) = 0、SVD 几何意义">
          <p>
            <strong>1. 特征值与特征向量（Eigenvalues &amp; Eigenvectors）：</strong>绝大多数向量被方阵 <M>S</M> 乘过之后，方向都会偏转。但总有几根特殊的非零方向 <M>v</M>，乘上 <M>S</M> 之后<strong>方向完全不变，只发生纯拉伸或缩放</strong>，即满足 <M>{String.raw`S v = \lambda v`}</M>。这个缩放倍数 <M>\lambda</M> 就叫特征值，方向 <M>v</M> 就叫特征向量。
          </p>
          <p>
            <strong>2. 为什么 <M>{String.raw`\det(\lambda I - S) = 0`}</M> 能把 <M>\lambda</M> 找出来？</strong> 把 <M>{String.raw`S v = \lambda v`}</M> 移项写成 <M>{String.raw`(\lambda I - S)v = 0`}</M>。我们要找<strong>非零</strong>向量 <M>v</M>。想一想：如果矩阵 <M>{String.raw`(\lambda I - S)`}</M> 可逆，两边左乘它的逆矩阵就会强行推出 <M>{String.raw`v = 0`}</M>，找不到非零解！因此，必须让 <M>{String.raw`(\lambda I - S)`}</M> 不可逆，而矩阵不可逆的充要条件恰好就是它的行列式等于 0：<M>{String.raw`\det(\lambda I - S) = 0`}</M>。
          </p>
          <p>
            <strong>3. 为什么非方阵不能直接做特征分解，而需要 SVD？</strong> 本题的 <M>A</M> 是 <M>{String.raw`3 \times 2`}</M> 长方形矩阵，输入在二维空间 <M>{String.raw`\mathbb{R}^2`}</M>，输出在三维空间 <M>{String.raw`\mathbb{R}^3`}</M>，输入输出根本不在同一个空间，谈不上“方向不变”。
          </p>
          <p>
            <strong>SVD（奇异值分解）</strong>巧妙地绕过了这个限制：任意矩阵 <M>A</M> 都可以分解为 <M>{String.raw`A = U \Sigma V^T`}</M>，几何上把一次矩阵变换拆成三步干净动作——
            先在输入空间 <M>{String.raw`\mathbb{R}^2`}</M> 用正交矩阵 <M>V^T</M> <strong>旋转/对齐坐标轴</strong>，再用对角矩阵 <M>\Sigma</M> 沿各轴分别<strong>拉伸 <M>{String.raw`\sigma_1, \sigma_2`}</M> 倍并补零升维到 <M>{String.raw`\mathbb{R}^3`}</M></strong>，最后在输出空间 <M>{String.raw`\mathbb{R}^3`}</M> 用正交矩阵 <M>U</M> <strong>旋转到最终朝向</strong>。
          </p>
        </PrereqBox>

        <ConceptCard
          term="零失误黄金技巧：先算小矩阵 AᵀA，再用 uᵢ = (1/σᵢ)Avᵢ 定出 U"
          english="Sign-Safe SVD Workflow"
          example={
            <>
              如果分别独立解 <M>{String.raw`A^T A`}</M> 和 <M>{String.raw`A A^T`}</M> 的特征向量，每个特征向量都可以任意乘 <M>+1</M> 或 <M>-1</M>，极易出现 <M>{String.raw`U\Sigma V^T \neq A`}</M> 的符号错配！正确流程是：先算出 <M>{String.raw`A^T A`}</M> 的单位特征向量 <M>{String.raw`v_1, v_2`}</M>，然后直接用公式 <M>{String.raw`u_i = \frac{1}{\sigma_i} A v_i`}</M> 算出前两个左奇异向量，<strong>符号自动锁死绝对不会错</strong>；最后一个对应 <M>{String.raw`\lambda_3 = 0`}</M> 的 <M>u_3</M>，用叉积 <M>{String.raw`u_1 \times u_2`}</M> 或解 <M>{String.raw`A^T u_3 = 0`}</M> 补全即可。
            </>
          }
        >
          <p>
            原因在于 <M>{String.raw`A = U\Sigma V^T`}</M> 两边右乘 <M>V</M> 等价于 <M>{String.raw`A V = U \Sigma`}</M>，按列对比就是 <M>{String.raw`A v_i = \sigma_i u_i`}</M>。因此只要 <M>{String.raw`\sigma_i > 0`}</M>，<M>u_i</M> 的正负号就由 <M>v_i</M> 唯一决定。
          </p>
        </ConceptCard>

        <TheoremCard
          title="Q5 核心公式：SVD 构造与对称正定谱分解"
          formula={String.raw`A = U \Sigma V^T = \sum_{i=1}^{r} \sigma_i u_i v_i^T, \qquad \sigma_i = \sqrt{\lambda_i(A^T A)}, \qquad u_i = \frac{1}{\sigma_i} A v_i`}
          parts={[
            {
              token: <M>{String.raw`V`}</M>,
              meaning: '2×2 正交矩阵，列向量是 AᵀA 按特征值降序排列的标准正交特征向量（右奇异向量）。',
            },
            {
              token: <M>{String.raw`\Sigma`}</M>,
              meaning: '3×2 对角矩阵，主对角线上按降序放入奇异值 σ₁ ≥ σ₂ ≥ 0，其余位置补 0。',
            },
            {
              token: <M>{String.raw`U`}</M>,
              meaning: '3×3 正交矩阵，列向量是 AAᵀ 的标准正交特征向量（左奇异向量）。',
            },
          ]}
        />

        <SolutionCard title="Q5 完整步步推导（Parts 1–4）">
          <StepList
            steps={[
              {
                title: 'Part (1) 第一步：计算 AᵀA、特征值 λ₁, λ₂ 及标准正交特征向量 v₁, v₂',
                body: (
                  <>
                    <p>先写出转置 <M>A^T</M> 并计算 <M>{String.raw`2\times 2`}</M> 对称矩阵 <M>{String.raw`A^T A`}</M>：</p>
                    <MathBlock>{String.raw`A^T A = \begin{bmatrix}2 & 0 & 1\\ 0 & 2 & 1\end{bmatrix}\begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix} = \begin{bmatrix}2\cdot 2 + 0\cdot 0 + 1\cdot 1 & 2\cdot 0 + 0\cdot 2 + 1\cdot 1\\ 0\cdot 2 + 2\cdot 0 + 1\cdot 1 & 0\cdot 0 + 2\cdot 2 + 1\cdot 1\end{bmatrix} = \begin{bmatrix}5 & 1\\ 1 & 5\end{bmatrix}`}</MathBlock>
                    <p>列特征方程 <M>{String.raw`\det(\lambda I_2 - A^T A) = 0`}</M> 求解特征值：</p>
                    <MathBlock>{String.raw`\det\begin{bmatrix}\lambda - 5 & -1\\ -1 & \lambda - 5\end{bmatrix} = (\lambda - 5)^2 - (-1)(-1) = (\lambda - 5)^2 - 1 = 0`}</MathBlock>
                    <MathBlock>{String.raw`(\lambda - 5 - 1)(\lambda - 5 + 1) = (\lambda - 6)(\lambda - 4) = 0 \implies \lambda_1 = 6,\quad \lambda_2 = 4`}</MathBlock>
                    <p>
                      顺手核对迹与行列式：<M>{String.raw`\lambda_1 + \lambda_2 = 6 + 4 = 10 = 5 + 5 = \operatorname{tr}(A^T A)`}</M>，<M>{String.raw`\lambda_1\lambda_2 = 24 = 25 - 1 = \det(A^T A)`}</M>，确认无误。接着逐个求单位特征向量：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        当 <M>{String.raw`\lambda_1 = 6`}</M> 时，解 <M>{String.raw`(6I_2 - A^T A)v = 0`}</M>：
                        <MathBlock>{String.raw`\begin{bmatrix}1 & -1\\ -1 & 1\end{bmatrix}\begin{bmatrix}x\\ y\end{bmatrix} = \begin{bmatrix}0\\ 0\end{bmatrix} \implies x - y = 0 \implies x = y`}</MathBlock>
                        取最简整数解 <M>{String.raw`[1, 1]^T`}</M>，模长 <M>{String.raw`\sqrt{1^2+1^2} = \sqrt{2}`}</M>，单位化得 <M>{String.raw`v_1 = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\ 1\end{bmatrix}`}</M>。
                      </li>
                      <li>
                        当 <M>{String.raw`\lambda_2 = 4`}</M> 时，解 <M>{String.raw`(4I_2 - A^T A)v = 0`}</M>：
                        <MathBlock>{String.raw`\begin{bmatrix}-1 & -1\\ -1 & -1\end{bmatrix}\begin{bmatrix}x\\ y\end{bmatrix} = \begin{bmatrix}0\\ 0\end{bmatrix} \implies x + y = 0 \implies y = -x`}</MathBlock>
                        取最简整数解 <M>{String.raw`[1, -1]^T`}</M>，模长 <M>{String.raw`\sqrt{2}`}</M>，单位化得 <M>{String.raw`v_2 = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -1\end{bmatrix}`}</M>。
                      </li>
                    </ul>
                    <p>检查正交性：<M>{String.raw`v_1 \cdot v_2 = \frac{1}{2}(1 - 1) = 0`}</M>。</p>
                  </>
                ),
              },
              {
                title: 'Part (1) 第二步 & Part (2)：求奇异值、AAᵀ 及其标准正交特征向量 u₁, u₂, u₃',
                body: (
                  <>
                    <p>
                      <strong>先算奇异值（Part 2）：</strong>奇异值等于 <M>{String.raw`A^T A`}</M> 特征值的算术平方根，按从大到小排列：
                    </p>
                    <MathBlock>{String.raw`\sigma_1 = \sqrt{\lambda_1} = \sqrt{6}, \qquad \sigma_2 = \sqrt{\lambda_2} = \sqrt{4} = 2`}</MathBlock>
                    <p>
                      <strong>再算 <M>{String.raw`3\times 3`}</M> 对称矩阵 <M>{String.raw`A A^T`}</M>：</strong>
                    </p>
                    <MathBlock>{String.raw`A A^T = \begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix}\begin{bmatrix}2 & 0 & 1\\ 0 & 2 & 1\end{bmatrix} = \begin{bmatrix}4 & 0 & 2\\ 0 & 4 & 2\\ 2 & 2 & 2\end{bmatrix}`}</MathBlock>
                    <p>
                      按定义验证 <M>{String.raw`A A^T`}</M> 的特征值（按第 1 行展开 3×3 行列式）：
                    </p>
                    <MathBlock>{String.raw`\det(\lambda I_3 - A A^T) = \det\begin{bmatrix}\lambda - 4 & 0 & -2\\ 0 & \lambda - 4 & -2\\ -2 & -2 & \lambda - 2\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`= (\lambda - 4)\Big((\lambda - 4)(\lambda - 2) - (-2)(-2)\Big) - 2\Big(0 - (-2)(\lambda - 4)\Big)`}</MathBlock>
                    <MathBlock>{String.raw`= (\lambda - 4)(\lambda^2 - 6\lambda + 4) - 4(\lambda - 4) = (\lambda - 4)(\lambda^2 - 6\lambda) = \lambda(\lambda - 4)(\lambda - 6) = 0`}</MathBlock>
                    <p>
                      三个特征值为 <M>{String.raw`\lambda_1 = 6,\; \lambda_2 = 4,\; \lambda_3 = 0`}</M>（非零特征值与 <M>{String.raw`A^T A`}</M> 完全一致，迹 <M>{String.raw`4+4+2 = 10 = 6+4+0`}</M>）。
                    </p>
                    <p>
                      <strong>用黄金公式 <M>{String.raw`u_i = \frac{1}{\sigma_i} A v_i`}</M> 求前两个左奇异向量：</strong>
                    </p>
                    <MathBlock>{String.raw`A v_1 = \begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix}\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ 1\end{bmatrix}\right) = \frac{1}{\sqrt{2}}\begin{bmatrix}2\\ 2\\ 2\end{bmatrix} = \sqrt{2}\begin{bmatrix}1\\ 1\\ 1\end{bmatrix} \implies u_1 = \frac{1}{\sqrt{6}} A v_1 = \frac{\sqrt{2}}{\sqrt{6}}\begin{bmatrix}1\\ 1\\ 1\end{bmatrix} = \frac{1}{\sqrt{3}}\begin{bmatrix}1\\ 1\\ 1\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`A v_2 = \begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix}\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -1\end{bmatrix}\right) = \frac{1}{\sqrt{2}}\begin{bmatrix}2\\ -2\\ 0\end{bmatrix} = \sqrt{2}\begin{bmatrix}1\\ -1\\ 0\end{bmatrix} \implies u_2 = \frac{1}{2} A v_2 = \frac{\sqrt{2}}{2}\begin{bmatrix}1\\ -1\\ 0\end{bmatrix} = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -1\\ 0\end{bmatrix}`}</MathBlock>
                    <p>
                      <strong>求第三个左奇异向量 <M>u_3</M>（对应 <M>{String.raw`\lambda_3 = 0`}</M>）：</strong>它必须同时垂直于 <M>u_1</M> 和 <M>u_2</M>（等价于解 <M>{String.raw`A^T u_3 = 0`}</M>）。这里同时展示两种方法供核对：
                    </p>
                    <ul className="qi-arrow-list">
                      <li>
                        <strong>方法 A（解 <M>{String.raw`A^T u_3 = 0`}</M>）：</strong><M>{String.raw`\begin{bmatrix}2 & 0 & 1\\ 0 & 2 & 1\end{bmatrix}\begin{bmatrix}x\\ y\\ z\end{bmatrix} = 0`}</M> 得 <M>{String.raw`2x + z = 0`}</M> 且 <M>{String.raw`2y + z = 0`}</M>，取 <M>{String.raw`x = 1, y = 1`}</M> 得 <M>{String.raw`z = -2`}</M>，即 <M>{String.raw`[1, 1, -2]^T`}</M>。
                      </li>
                      <li>
                        <strong>方法 B（三维叉积 <M>{String.raw`[1,1,1]^T \times [1,-1,0]^T`}</M>）：</strong>
                        <M>{String.raw`[1\cdot 0 - 1\cdot(-1),\; 1\cdot 1 - 1\cdot 0,\; 1\cdot(-1) - 1\cdot 1]^T = [1, 1, -2]^T`}</M>。
                      </li>
                    </ul>
                    <p>
                      计算模长 <M>{String.raw`\sqrt{1^2 + 1^2 + (-2)^2} = \sqrt{6}`}</M>，单位化得 <M>{String.raw`u_3 = \frac{1}{\sqrt{6}}\begin{bmatrix}1\\ 1\\ -2\end{bmatrix}`}</M>。
                      顺手核对三者两两垂直：<M>{String.raw`u_1 \cdot u_2 = (1-1+0)/\sqrt{6} = 0`}</M>，<M>{String.raw`u_1 \cdot u_3 = (1+1-2)/\sqrt{18} = 0`}</M>，<M>{String.raw`u_2 \cdot u_3 = (1-1+0)/\sqrt{12} = 0`}</M>。
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (3)：写出完整 SVD 矩阵形式与秩一外积和，并乘回验证',
                body: (
                  <>
                    <p>
                      <strong>完整矩阵形式 <M>{String.raw`A = U \Sigma V^T`}</M>：</strong>注意 <M>\Sigma</M> 的尺寸必须与 <M>A</M> 相同（<M>{String.raw`3 \times 2`}</M>），底部补一整行 0；且右侧放的是 <M>V^T</M>（每一行是 <M>{String.raw`v_i^T`}</M>）：
                    </p>
                    <MathBlock>{String.raw`A = U \Sigma V^T = \begin{bmatrix}\frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}}\\[4pt] \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}}\\[4pt] \frac{1}{\sqrt{3}} & 0 & -\frac{2}{\sqrt{6}}\end{bmatrix}\begin{bmatrix}\sqrt{6} & 0\\[4pt] 0 & 2\\[4pt] 0 & 0\end{bmatrix}\begin{bmatrix}\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}}\\[4pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}}\end{bmatrix}`}</MathBlock>
                    <p>
                      <strong>秩一外积之和（Rank-one Sum）及回乘验证：</strong>因为 <M>\Sigma</M> 第三行全为 0，<M>u_3</M> 在乘法中乘以 0 自动消失，只保留两项：
                    </p>
                    <MathBlock>{String.raw`\sigma_1 u_1 v_1^T = \sqrt{6} \cdot \left(\frac{1}{\sqrt{3}}\begin{bmatrix}1\\ 1\\ 1\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & 1\end{bmatrix}\right) = \frac{\sqrt{6}}{\sqrt{6}}\begin{bmatrix}1 & 1\\ 1 & 1\\ 1 & 1\end{bmatrix} = \begin{bmatrix}1 & 1\\ 1 & 1\\ 1 & 1\end{bmatrix}`}</MathBlock>
                    <MathBlock>{String.raw`\sigma_2 u_2 v_2^T = 2 \cdot \left(\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -1\\ 0\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & -1\end{bmatrix}\right) = \frac{2}{2}\begin{bmatrix}1 & -1\\ -1 & 1\\ 0 & 0\end{bmatrix} = \begin{bmatrix}1 & -1\\ -1 & 1\\ 0 & 0\end{bmatrix}`}</MathBlock>
                    <p>两项相加，一步还原原矩阵 <M>A</M>：</p>
                    <MathBlock>{String.raw`\sigma_1 u_1 v_1^T + \sigma_2 u_2 v_2^T = \begin{bmatrix}1 & 1\\ 1 & 1\\ 1 & 1\end{bmatrix} + \begin{bmatrix}1 & -1\\ -1 & 1\\ 0 & 0\end{bmatrix} = \begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix} = A`}</MathBlock>
                    <p>
                      这一步既给出了题目要求的秩一展开，也 100% 证明了前面求出的 <M>{String.raw`U, \Sigma, V`}</M> 连一个正负号都没有错！
                    </p>
                  </>
                ),
              },
              {
                title: 'Part (4)：判定 AᵀA 的正定性并写出谱分解',
                body: (
                  <>
                    <p>
                      <strong>正定性判定（Positive Definiteness）：</strong>实矩阵 <M>{String.raw`S = A^T A = \begin{bmatrix}5 & 1\\ 1 & 5\end{bmatrix}`}</M> 满足对称性（<M>{String.raw`S^T = S`}</M>），且它的全部特征值都严格大于 0（<M>{String.raw`\lambda_1 = 6 > 0,\; \lambda_2 = 4 > 0`}</M>）。从二次型定义看同样成立：对任意非零向量 <M>{String.raw`x \in \mathbb{R}^2`}</M>，有 <M>{String.raw`x^T (A^T A) x = (Ax)^T(Ax) = \|Ax\|^2 > 0`}</M>（因为 <M>A</M> 列满秩，<M>{String.raw`Ax = 0 \iff x = 0`}</M>）。因此 <M>{String.raw`A^T A`}</M> 是<strong>正定矩阵</strong>（记作 <M>{String.raw`A^T A \succ 0`}</M>）。
                    </p>
                    <p>
                      <strong>谱分解（Spectral Decomposition）：</strong>实对称矩阵一定可以正交对角化为 <M>{String.raw`A^T A = V \Lambda V^T`}</M>：
                    </p>
                    <MathBlock>{String.raw`A^T A = V \Lambda V^T = \begin{bmatrix}\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}}\\[4pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}}\end{bmatrix}\begin{bmatrix}6 & 0\\[4pt] 0 & 4\end{bmatrix}\begin{bmatrix}\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}}\\[4pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}}\end{bmatrix}`}</MathBlock>
                    <p>展开成谱外积之和并验算：</p>
                    <MathBlock>{String.raw`A^T A = \lambda_1 v_1 v_1^T + \lambda_2 v_2 v_2^T = 6\cdot\frac{1}{2}\begin{bmatrix}1 & 1\\ 1 & 1\end{bmatrix} + 4\cdot\frac{1}{2}\begin{bmatrix}1 & -1\\ -1 & 1\end{bmatrix} = \begin{bmatrix}3 & 3\\ 3 & 3\end{bmatrix} + \begin{bmatrix}2 & -2\\ -2 & 2\end{bmatrix} = \begin{bmatrix}5 & 1\\ 1 & 5\end{bmatrix}`}</MathBlock>
                  </>
                ),
              },
            ]}
          />
        </SolutionCard>

        <CompareDuo
          leftLabel="谱分解（Spectral Decomposition）"
          rightLabel="奇异值分解（SVD）"
          left={
            <>
              <p>
                <strong>适用范围：</strong>仅适用于<strong>对称方阵</strong>（如 <M>{String.raw`A^T A`}</M>、<M>{String.raw`A A^T`}</M> 或协方差矩阵），尺寸必须是 <M>{String.raw`n \times n`}</M>。
              </p>
              <p>
                <strong>分解形式：</strong><M>{String.raw`S = V \Lambda V^T`}</M>，输入空间与输出空间共用<strong>同一组</strong>正交基 <M>V</M>。
              </p>
              <p>
                <strong>对角元特征：</strong>特征值 <M>\lambda_i</M> 为实数，可以取正、零或<strong>负数</strong>。
              </p>
            </>
          }
          right={
            <>
              <p>
                <strong>适用范围：</strong>适用于<strong>任意实矩阵或复矩阵</strong>，无论是否为方阵（如本题 <M>{String.raw`3\times 2`}</M> 矩阵 <M>A</M>），永远存在。
              </p>
              <p>
                <strong>分解形式：</strong><M>{String.raw`A = U \Sigma V^T`}</M>，输入空间与输出空间各自使用一组正交基（<M>V</M> 与 <M>U</M>）。
              </p>
              <p>
                <strong>对角元特征：</strong>奇异值 <M>{String.raw`\sigma_i \ge 0`}</M> 恒为非负实数；当 <M>A</M> 是对称正定方阵时，两者完全重合（<M>{String.raw`U = V,\; \sigma_i = \lambda_i`}</M>）。
              </p>
            </>
          }
        />

        <SolutionCard title="Q5 Part (5)：SVD 在机器人与人工智能中的 5 项核心应用">
          <StepList
            steps={[
              {
                title: '主成分分析（PCA）与高维数据降维',
                body: (
                  <>
                    <p>
                      对中心化数据矩阵 <M>X</M> 做 SVD，右奇异向量 <M>v_i</M> 直接给出方差最大的主成分方向，奇异值平方 <M>{String.raw`\sigma_i^2`}</M> 正比于各方向保留的信息量。无需显式构造大尺寸协方差矩阵 <M>{String.raw`X^T X`}</M>，数值精度更高。
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Exam bullet: Principal Component Analysis (PCA) — right singular vectors of the centered data matrix directly yield principal directions without forming X^T X, improving numerical conditioning for dimensionality reduction.
                    </p>
                  </>
                ),
              },
              {
                title: '超定/病态最小二乘与 Moore-Penrose 伪逆',
                body: (
                  <>
                    <p>
                      当 <M>{String.raw`W^T W`}</M> 接近奇异（列近乎共线）或矩阵不满秩时，直接求逆会严重放大噪声。用 SVD 构造伪逆 <M>{String.raw`A^+ = V \Sigma^+ U^T`}</M>（把极小奇异值截断为 0），可稳定求出最小范数最小二乘解 <M>{String.raw`\hat{x} = A^+ b`}</M>。
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Exam bullet: Least-squares and Moore-Penrose pseudoinverse — computing A^+ = V Sigma^+ U^T solves rank-deficient or ill-conditioned linear systems stably via minimum-norm least squares.
                    </p>
                  </>
                ),
              },
              {
                title: '低秩近似、图像/点云去噪与 SLAM 地图压缩',
                body: (
                  <>
                    <p>
                      根据 Eckart–Young 定理，只保留前 <M>k</M> 个最大奇异值构成截断和 <M>{String.raw`A_k = \sum_{i=1}^k \sigma_i u_i v_i^T`}</M>，是在所有秩不超过 <M>k</M> 的矩阵中与原矩阵误差最小的近似。大奇异值对应主结构，小奇异值对应随机噪声，可用于图像压缩、点云去噪与视觉特征降维。
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Exam bullet: Low-rank approximation and denoising — by the Eckart-Young theorem, keeping the top-k singular triplets yields the optimal rank-k approximation for image compression, sensor denoising, and SLAM map storage reduction.
                    </p>
                  </>
                ),
              },
              {
                title: '机械臂雅可比分析：可操作度、奇异位形检测与阻尼逆运动学',
                body: (
                  <>
                    <p>
                      对机械臂速度雅可比矩阵 <M>{String.raw`J(q) = U \Sigma V^T`}</M> 做 SVD：奇异值 <M>{String.raw`\sigma_i`}</M> 决定了末端执行器可操作度椭球的半轴长。一旦最小奇异值 <M>{String.raw`\sigma_{\min} \to 0`}</M>，说明机械臂逼近运动学奇异点（失去某方向自由度）；工程中通过对奇异值加阻尼 <M>{String.raw`\frac{\sigma_i}{\sigma_i^2 + \lambda^2}`}</M> 防止关节速度爆炸。
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Exam bullet: Robot manipulator Jacobian analysis — SVD of J(q) characterizes the manipulability ellipsoid, detects kinematic singularities when sigma_min approaches zero, and supports damped least-squares inverse kinematics.
                    </p>
                  </>
                ),
              },
              {
                title: '立体视觉本质矩阵分解与点云刚体配准（ICP / Procrustes）',
                body: (
                  <>
                    <p>
                      在视觉 SLAM 中，两帧相机之间的本质矩阵 <M>E</M> 经 SVD 投影到合法流形 <M>{String.raw`U \operatorname{diag}(1,1,0) V^T`}</M> 后，可直接提取相机相对旋转 <M>R</M> 与平移方向 <M>t</M>；在激光雷达点云配准（ICP）中，对跨协方差矩阵做 SVD 可一步求得最优旋转矩阵 <M>{String.raw`R = U \operatorname{diag}(1,1,\det(UV^T)) V^T`}</M>。
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Exam bullet: Stereo vision &amp; 3D registration — SVD enforces essential-matrix constraints to recover relative camera pose (R, t), and solves the orthogonal Procrustes problem inside ICP point-cloud alignment.
                    </p>
                  </>
                ),
              },
            ]}
          />
        </SolutionCard>

        <BlogCallout kind="calculator" title="Casio fx-999CN CW 验算路径（Q5 完整闭环检验）">
          <ul className="qi-arrow-list">
            <li>
              <strong>验证 <M>{String.raw`A^T A`}</M> 与 <M>{String.raw`A A^T`}</M>：</strong>按 <code>HOME</code> →「矩阵（Matrix）」→ <code>TOOLS</code> 定义 <code>MatA</code>（3×2），用 <code>CATALOG</code> →「矩阵」→「转置」分别算 <code>Trn(MatA)×MatA</code> 与 <code>MatA×Trn(MatA)</code>。
            </li>
            <li>
              <strong>验证特征值：</strong>按 <code>HOME</code> →「方程（Equation）」→「多项式（Polynomial）」→ 2 次，输入特征方程 <M>{String.raw`\lambda^2 - 10\lambda + 24 = 0`}</M> 的系数 <code>1, -10, 24</code>，按 <code>EXE</code> 确认根为 6 与 4。
            </li>
            <li>
              <strong>终极验证 <M>{String.raw`U\Sigma V^T = A`}</M>：</strong>把你算出的 <M>U</M>（3×3）、<M>\Sigma</M>（3×2）、<M>V^T</M>（2×2）依次存入 <code>MatB</code>、<code>MatC</code>、<code>MatD</code>，计算 <code>MatB×MatC×MatD</code>，按 <code>EXE</code> 若精确还原 <M>{String.raw`\begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix}`}</M>，即可放心交卷。
            </li>
          </ul>
        </BlogCallout>

        <BlogCallout kind="template" title="考场英文作答模板（Q5 核心得分句）">
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (1)-(2) A^T A = [[5, 1], [1, 5]] has eigenvalues lambda_1 = 6, lambda_2 = 4 with orthonormal eigenvectors v_1 = (1/sqrt(2))[1, 1]^T and v_2 = (1/sqrt(2))[1, -1]^T. Hence the singular values of A are sigma_1 = sqrt(6) and sigma_2 = 2. For A A^T = [[4,0,2],[0,4,2],[2,2,2]], the eigenvalues are 6, 4, 0. Using u_i = (1/sigma_i) A v_i gives u_1 = (1/sqrt(3))[1, 1, 1]^T and u_2 = (1/sqrt(2))[1, -1, 0]^T; solving A^T u_3 = 0 gives u_3 = (1/sqrt(6))[1, 1, -2]^T.
          </p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (3) Therefore A = U Sigma V^T = sigma_1 u_1 v_1^T + sigma_2 u_2 v_2^T = [[1,1],[1,1],[1,1]] + [[1,-1],[-1,1],[0,0]] = A.
          </p>
          <p className="font-mono text-xs leading-relaxed text-foreground">
            (4) Since A^T A is real symmetric and all its eigenvalues (6, 4) are strictly positive, A^T A is positive definite. Its spectral decomposition is A^T A = V Lambda V^T = 6 v_1 v_1^T + 4 v_2 v_2^T. Unlike spectral decomposition (restricted to symmetric square matrices with a single orthogonal basis and possibly negative eigenvalues), SVD applies to any rectangular matrix with two orthogonal bases (U, V) and non-negative singular values.
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
