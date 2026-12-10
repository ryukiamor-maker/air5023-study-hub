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
import {
  DecompositionSelectorDemo,
  SvdGeometryDemo,
} from '@/src/components/demos/Chapter4Demos';
import type { RouteId } from '@/src/context/StudyContext';

const TOC: TocHeading[] = [
  { id: 'ch4-why', num: '01', title: '为什么拆矩阵？五大分解一张决策总表' },
  { id: 'ch4-lu', num: '02', title: 'LU 分解与部分主元 PA = LU（高斯消元存档）' },
  { id: 'ch4-spd-chol', num: '03', title: '特殊矩阵、二次型、SPD 与 Cholesky 分解' },
  { id: 'ch4-qr', num: '04', title: 'QR 分解 A = QR：稳定解最小二乘' },
  { id: 'ch4-spectral', num: '05', title: '谱分解 S = QΛQᵀ 与相似对角化' },
  { id: 'ch4-svd', num: '06', title: '奇异值分解 SVD：旋转→拉伸→旋转' },
  { id: 'ch4-a1q5', num: '07', title: '作业压轴精解：Assignment 1 Q5 (40 pts!)' },
];

export function Chapter4Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 04 · LECTURE 4 + ASSIGNMENT 1 Q5"
      metaLine="Lecture 4 Part 1 & 2 · 矩阵分解全家桶 + 40 分压轴大题 Assignment 1 Q5 逐行精解"
      title="矩阵分解全家桶与奇异值分解（SVD）：把复杂线性变换彻底解剖"
      subtitle="整数可以质因数分解（12 = 2×2×3），矩阵同样可以拆成几个性格极简单的零件——三角阵（秒解方程）、正交阵（纯旋转不放大误差）、对角阵（独立拉伸）。这一章不仅打通 LU / Cholesky / QR / Spectral / SVD 五大算法，更直接拿下 Assignment 1 分值最高的 Q5（整整 40 分！）"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 4 part 1-Matrix Decomposition', label: 'Lecture 4 Part 1' },
        { id: 'Lecture 4 part 2-Spectral and SVD', label: 'Lecture 4 Part 2' },
        { id: 'Assignment 1', label: 'Assignment 1 (Q5 · 40分)' },
      ]}
      prevChapter={{ route: 'blog-ch3', label: '第 3 章 · 内积与最小二乘' }}
      nextChapter={{ route: 'blog-ch5' as RouteId, label: '第 5 章 · 刚体位姿与标准 DH' }}
    >
      {/* 01 */}
      <BlogSection id="ch4-why" num="01" title="为什么拆矩阵？五大分解一张决策总表">
        <Prose>
          <p>
            在机器人控制与计算机视觉中，我们每天都在算 <M>{String.raw`A\mathbf{x}=\mathbf{b}`}</M>、求最小二乘、压缩点云或分析动力学能量。如果每次都硬算逆矩阵 <M>{String.raw`A^{-1}`}</M>，不仅速度慢，而且一旦矩阵接近奇异（病态），浮点误差会瞬间爆炸。
          </p>
          <p>
            <strong>矩阵分解（Matrix Decomposition / Factorization）</strong>的底层哲学和小学“质因数分解”一模一样：把一个难啃的大矩阵 <M>A</M>，拆成两三个<strong>性质极好</strong>的小矩阵乘积——比如：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>三角矩阵（<M>L, U, R</M>）：</strong>解方程不用消元，从头到尾直接代入（<M>{String.raw`O(n^2)`}</M> 瞬间出解）。
            </li>
            <li>
              <strong>正交矩阵（<M>Q, U, V</M>）：</strong>纯刚体旋转/反射，求逆只需转置 <M>{String.raw`Q^{-1}=Q^T`}</M>，且完全不放大噪声（<M>{String.raw`\|Q\mathbf{x}\|_2 = \|\mathbf{x}\|_2`}</M>）。
            </li>
            <li>
              <strong>对角矩阵（<M>{String.raw`\Lambda, \Sigma, D`}</M>）：</strong>各个维度完全解耦，求幂、求逆、判正定、删掉小噪声分量只需逐个看对角线数字！
            </li>
          </ul>
          <p>
            开卷考试看到一道矩阵题，第一秒该选哪把武器？直接对照下面这张<strong>五大分解选型决策总表</strong>（整合自 Lecture 4 Part 1 P2 决策流图与 Part 2）：
          </p>
        </Prose>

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
                <td className="px-3.5 py-2.5">同一 <M>A</M> 反复解多个 <M>{String.raw`A\mathbf{x}=\mathbf{b}_k`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">Cholesky</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = LLᵀ / L₁DL₁ᵀ</td>
                <td className="px-3.5 py-2.5">对称正定 (SPD)</td>
                <td className="px-3.5 py-2.5">速度是 LU 两倍；解正规方程 <M>{String.raw`A^TA`}</M>、协方差、卡尔曼滤波</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">QR 分解</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = QR</td>
                <td className="px-3.5 py-2.5">列满秩 <M>{String.raw`m\times n\;(m\ge n)`}</M></td>
                <td className="px-3.5 py-2.5">数值最稳的最小二乘解法 <M>{String.raw`R\hat{\mathbf{x}}=Q^T\mathbf{b}`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">谱分解</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">S = QΛQᵀ</td>
                <td className="px-3.5 py-2.5">实对称方阵 <M>{String.raw`S^T=S`}</M></td>
                <td className="px-3.5 py-2.5">二次型能量椭球主轴、正定性判定、协方差主成分</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">SVD (万能)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">A = UΣVᵀ</td>
                <td className="px-3.5 py-2.5"><strong>任意 <M>{String.raw`m\times n`}</M> 矩阵！</strong></td>
                <td className="px-3.5 py-2.5">伪逆 <M>{String.raw`A^+`}</M>（逆运动学奇异区）、ICP 点云配准、PCA 降维压缩</td>
              </tr>
            </tbody>
          </table>
        </div>

        <DecompositionSelectorDemo />

        <InlineVideoStrip
          label="本章全套本地视频（矩阵分解动画总览 + LU / Cholesky / QR 精剪 + MIT 对称/正定/SVD + 原课导学）"
          codes={['D2_06', 'D2_01', 'D2_02', 'D2_03', 'D2_04', 'D2_05', 'L4']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch4-lu" num="02" title="LU 分解与部分主元 PA = LU（高斯消元存档）">
        <Prose>
          <p>
            很多零基础同学一看到 <strong>LU 分解</strong> 就发怵，其实你早在第 1 章就已经会了！<strong>LU 分解不过是把高斯消元做过的每一步“录像存档”</strong>：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong><M>U</M>（Upper triangular，上三角矩阵）：</strong>就是你做完高斯消元之后剩下的阶梯形结果。
            </li>
            <li>
              <strong><M>L</M>（Lower triangular，单位下三角矩阵）：</strong>对角线全是 1，下方第 <M>(i, j)</M> 格就填你在消元时“第 <M>i</M> 行减去多少倍的第 <M>j</M> 行”那个<strong>正乘子 <M>{String.raw`l_{ij}`}</M></strong>！
            </li>
          </ul>
          <p>
            为什么是<strong>正乘子</strong>而不是负号？因为每次向下消元等价于左乘一个下三角初等消元矩阵 <M>{String.raw`E_k`}</M>（里面写着负乘子 <M>{String.raw`-l_{ij}`}</M>），连乘得到 <M>{String.raw`E_2 E_1 A = U`}</M>。把它们移到右边就得：
          </p>
          <MathBlock label="LU FACTORIZATION FROM ELIMINATION">{String.raw`A = E_1^{-1} E_2^{-1} U = L U`}</MathBlock>
          <p>
            而下三角消元矩阵求逆，只需要把<strong>下三角的负号全部改成正号</strong>！而且 <M>{String.raw`E_1^{-1} E_2^{-1}`}</M> 按列从左到右乘起来<strong>不会互相干扰</strong>，直接按位置拼成 <M>L</M>！
          </p>
          <p>
            拿到 <M>{String.raw`A = LU`}</M> 后，解 <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 拆成两步“顺水推舟”的三角方程：
          </p>
          <MathBlock label="TWO-STEP TRIANGULAR SOLVE">{String.raw`LU\mathbf{x} = \mathbf{b} \iff \begin{cases} L\mathbf{y} = \mathbf{b} & \text{（正向代入 Forward Substitution，从 } y_1 \text{ 算到 } y_n\text{）} \\ U\mathbf{x} = \mathbf{y} & \text{（回代 Backward Substitution，从 } x_n \text{ 算回 } x_1\text{）} \end{cases}`}</MathBlock>
        </Prose>

        <BlogCallout kind="pitfall" title="两大必考追问：LU 唯一吗？主元遇到 0 怎么办？">
          <p>
            <strong>① 唯一性（L4P1 P13）：</strong>如果不规定对角线，LU 分解<strong>不唯一</strong>！比如把 <M>L</M> 的第 1 列乘 6、同时把 <M>U</M> 的第 1 行除以 6，乘积 <M>LU</M> 不变。只有固定 <M>L</M> 对角线全为 1（称为 <strong>Doolittle 分解</strong>）或固定 <M>U</M> 对角线全为 1（<strong>Crout 分解</strong>）时，无行交换的 LU 才唯一。
          </p>
          <p>
            <strong>② 部分主元选择（Partial Pivoting, <M>{String.raw`PA = LU`}</M>）：</strong>如果消元过程中对角线主元变成 <M>0</M>（甚至很小如 <M>{String.raw`10^{-12}`}</M> 导致除数误差爆炸），就先把当前列下方绝对值最大的行换上来！记录行交换的置换矩阵叫 <M>P</M>，方程变为 <M>{String.raw`PA = LU`}</M>，解方程时先算 <M>{String.raw`L\mathbf{y} = P\mathbf{b}`}</M> 再回代 <M>{String.raw`U\mathbf{x} = \mathbf{y}`}</M>。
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
              完全按照高斯消元往下消就行！唯一要养成的好习惯是：<strong>草稿纸左右分栏</strong>——左边消元生成 <M>U</M>，右边开一个空框架 <M>L</M>（对角先填 1、右上先填 0），每做一次 <M>{String.raw`R_i \leftarrow R_i - m_{ij} R_j`}</M>，立刻把乘子 <M>{String.raw`m_{ij}`}</M> 填进 <M>L</M> 的 <M>(i, j)</M> 格里。
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：消第 1 列（主元 = 6）。</strong></p>
              <p>
                第 2 行减去 <M>{String.raw`l_{21} = \frac{12}{6} = 2`}</M> 倍第 1 行；第 3 行减去 <M>{String.raw`l_{31} = \frac{3}{6} = \frac{1}{2}`}</M> 倍第 1 行：
              </p>
              <MathBlock>{String.raw`E_1 A = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ -\tfrac{1}{2} & 0 & 1 \end{bmatrix} \begin{bmatrix} 6 & -2 & 2 \\ 12 & -8 & 6 \\ 3 & -13 & 2 \end{bmatrix} = \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & -12 & 1 \end{bmatrix}`}</MathBlock>

              <p><strong>第 2 步：消第 2 列（主元 = −4）。</strong></p>
              <p>
                第 3 行减去 <M>{String.raw`l_{32} = \frac{-12}{-4} = 3`}</M> 倍第 2 行，立刻得到上三角 <M>U</M>：
              </p>
              <MathBlock>{String.raw`U = E_2 (E_1 A) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -3 & 1 \end{bmatrix} \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & -12 & 1 \end{bmatrix} = \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & 0 & -5 \end{bmatrix}`}</MathBlock>

              <p><strong>第 3 步：直接读出 <M>{String.raw`L = E_1^{-1} E_2^{-1}`}</M>（把乘子原样填入下三角）。</strong></p>
              <MathBlock>{String.raw`L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ \tfrac{1}{2} & 3 & 1 \end{bmatrix}, \qquad U = \begin{bmatrix} 6 & -2 & 2 \\ 0 & -4 & 2 \\ 0 & 0 & -5 \end{bmatrix}`}</MathBlock>

              <p><strong>第 4 步：正向代入解 <M>{String.raw`L\mathbf{y} = \mathbf{b}`}</M>。</strong></p>
              <MathBlock>{String.raw`\begin{cases} y_1 = 8 \\ 2y_1 + y_2 = 14 \implies y_2 = 14 - 16 = -2 \\ \tfrac{1}{2}y_1 + 3y_2 + y_3 = -17 \implies y_3 = -17 - 4 - (-6) = -15 \end{cases} \implies \mathbf{y} = \begin{bmatrix} 8 \\ -2 \\ -15 \end{bmatrix}`}</MathBlock>

              <p><strong>第 5 步：回代解 <M>{String.raw`U\mathbf{x} = \mathbf{y}`}</M>。</strong></p>
              <MathBlock>{String.raw`\begin{cases} -5x_3 = -15 \implies x_3 = 3 \\ -4x_2 + 2x_3 = -2 \implies -4x_2 = -8 \implies x_2 = 2 \\ 6x_1 - 2x_2 + 2x_3 = 8 \implies 6x_1 = 6 \implies x_1 = 1 \end{cases} \implies \mathbf{x} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>两秒验算：</strong>把 <M>{String.raw`\mathbf{x}=[1,2,3]^T`}</M> 代回原矩阵 <M>A</M>：第 1 行 <M>{String.raw`6(1)-2(2)+2(3)=8`}</M> ✓，第 2 行 <M>{String.raw`12(1)-8(2)+6(3)=14`}</M> ✓，第 3 行 <M>{String.raw`3(1)-13(2)+2(3)=-17`}</M> ✓。同时记住 <M>{String.raw`\det(A)=\det(L)\det(U)=1\times(6\times(-4)\times(-5))=120`}</M>，LU 分解顺带白送行列式！
            </p>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch4-spd-chol" num="03" title="特殊矩阵、二次型、SPD 与 Cholesky 分解">
        <Prose>
          <p>
            在机器人与优化里，有一类“贵族矩阵”性能极其优越：<strong>对称正定矩阵（Symmetric Positive Definite, SPD）</strong>。为了彻底吃透它，我们先快速梳理 Lecture 4 Part 1 P25–39 的 4 个基石概念：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>对称矩阵（Symmetric, <M>{String.raw`A^T = A`}</M>）：</strong>三大黄金性质——① 所有特征值必为<strong>实数</strong>；② 不同特征值对应的特征向量<strong>自动 90° 正交</strong>；③ 必存在正交矩阵 <M>Q</M> 使其对角化 <M>{String.raw`Q^T A Q = \Lambda`}</M>。
            </li>
            <li>
              <strong>反对称矩阵（Skew-Symmetric, <M>{String.raw`W^T = -W`}</M>）：</strong>对角元必全为 0，且对任意向量恒有 <M>{String.raw`\mathbf{x}^T W \mathbf{x} = 0`}</M>（证明：标量的转置等于自身，<M>{String.raw`\mathbf{x}^T W \mathbf{x} = (\mathbf{x}^T W \mathbf{x})^T = \mathbf{x}^T W^T \mathbf{x} = -\mathbf{x}^T W \mathbf{x}`}</M>）。因此，任何方阵都能唯一拆成对称部 + 反对称部：
              <M>{String.raw`M = \frac{M+M^T}{2} + \frac{M-M^T}{2}`}</M>，而二次型 <M>{String.raw`\mathbf{x}^T M \mathbf{x}`}</M> <strong>只取决于对称部</strong>！
            </li>
            <li>
              <strong><M>{String.raw`A^T A`}</M> 与 <M>{String.raw`A A^T`}</M> 永远对称半正定：</strong>对任意实矩阵 <M>A</M>（哪怕长方形！），有 <M>{String.raw`\mathbf{x}^T(A^T A)\mathbf{x} = \|A\mathbf{x}\|_2^2 \ge 0`}</M>，故其所有特征值必满足 <M>{String.raw`\lambda_i \ge 0`}</M>！若 <M>A</M> 列满秩（即 <M>{String.raw`A\mathbf{x}=\mathbf{0} \iff \mathbf{x}=\mathbf{0}`}</M>），则 <M>{String.raw`A^T A`}</M> 严格<strong>对称正定（SPD）</strong>！
            </li>
            <li>
              <strong>二次型（Quadratic Form, <M>{String.raw`Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}`}</M>）：</strong>把平方项系数放对角线，把交叉项 <M>{String.raw`c_{ij} x_i x_j`}</M> <strong>平分两半</strong>放进 <M>(i, j)</M> 和 <M>(j, i)</M> 两格！例如 L4P1 P36：
            </li>
          </ul>
          <MathBlock label="QUADRATIC FORM TO SYMMETRIC MATRIX (L4P1 P36)">{String.raw`Q(\mathbf{x}) = 5x_1^2 + 3x_2^2 + 2x_3^2 - x_1 x_2 + 8x_2 x_3 = \mathbf{x}^T \begin{bmatrix} 5 & -\tfrac{1}{2} & 0 \\ -\tfrac{1}{2} & 3 & 4 \\ 0 & 4 & 2 \end{bmatrix} \mathbf{x}`}</MathBlock>
        </Prose>

        <BlogCallout kind="template" title="考试高频：判断对称矩阵 A 是否正定（SPD）的 4 大等价法则">
          <p>
            对实对称矩阵 <M>{String.raw`A = A^T`}</M>，以下四条<strong>完全等价</strong>（考试挑最好算的一条证就行！）：
          </p>
          <p>
            ① <strong>能量定义：</strong>对一切非零 <M>{String.raw`\mathbf{x}\neq\mathbf{0}`}</M>，<M>{String.raw`\mathbf{x}^T A \mathbf{x} > 0`}</M>（碗口朝上的严格凸抛物面）。<br />
            ② <strong>特征值法：</strong>所有特征值严格大于零（<M>{String.raw`\lambda_1, \dots, \lambda_n > 0`}</M>）。<em>（A1 Q5(4) 最快！）</em><br />
            ③ <strong>Sylvester 顺序主子式法：</strong>左上角 <M>{String.raw`1\times 1, 2\times 2, \dots, n\times n`}</M> 子矩阵行列式 <M>{String.raw`\Delta_k > 0`}</M>。<br />
            ④ <strong>Cholesky 存在性：</strong>存在唯一对角元全为正的下三角矩阵 <M>L</M>，使得 <M>{String.raw`A = L L^T`}</M>（或等价地，存在满秩矩阵 <M>N</M> 使 <M>{String.raw`A = N^T N`}</M>）。
          </p>
        </BlogCallout>

        <Prose>
          <p>
            <strong>Cholesky 分解（<M>{String.raw`A = L L^T`}</M>）</strong>可以直观理解为“给正定矩阵开平方根”！相比普通 LU 要算 <M>L</M> 和 <M>U</M> 两个不同矩阵，Cholesky 利用对称性让 <M>{String.raw`U = L^T`}</M>，<strong>计算量直接砍半（<M>{String.raw`\frac{1}{3}n^3`}</M>）、内存省一半</strong>，而且<strong>绝对不需要选主元</strong>！
          </p>
          <p>
            手算 <M>L</M> 只需死记下面两条<strong>按列递推口诀</strong>（L4P2 P9）：
          </p>
          <MathBlock label="CHOLESKY COLUMN-BY-COLUMN FORMULAS">{String.raw`l_{kk} = \sqrt{a_{kk} - \sum_{s=1}^{k-1} l_{ks}^2}, \qquad l_{jk} = \frac{a_{jk} - \sum_{s=1}^{k-1} l_{js}\,l_{ks}}{l_{kk}} \quad (j > k)`}</MathBlock>
          <p>
            人话翻译：<strong>算对角元</strong> = 原对角元减去本行左边已算元素的平方和，再开根号；<strong>算对角下方元素</strong> = 原元素减去“本行左边”与“主元行左边”的点积，再除以本列对角元 <M>{String.raw`l_{kk}`}</M>！
          </p>
          <p>
            如果不想带根号（或在嵌入式芯片里省开方耗时），可以把每列对角元抽出来变成<strong>无平方根变体 <M>{String.raw`A = L_1 D L_1^T`}</M></strong>（L4P2 P13）：只需令 <M>{String.raw`L = L_1 \sqrt{D}`}</M>，即把 <M>L</M> 的第 <M>k</M> 列整体除以 <M>{String.raw`l_{kk}`}</M> 存入单位下三角 <M>{String.raw`L_1`}</M>，把 <M>{String.raw`l_{kk}^2`}</M> 存入对角阵 <M>D</M>！
          </p>
        </Prose>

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
              先算左上角 3 个顺序主子式确认 SPD，然后从左到右按第 1 列 → 第 2 列 → 第 3 列填入下三角矩阵 <M>L</M> 的 6 个格子。最后把每列除以它的对角元就瞬间白嫖出 <M>{String.raw`L_1`}</M> 和 <M>D</M>！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：顺序主子式验证 SPD。</strong></p>
              <MathBlock>{String.raw`\Delta_1 = 4 > 0, \quad \Delta_2 = \det\begin{bmatrix}4&2\\2&10\end{bmatrix} = 36 > 0, \quad \Delta_3 = \det(A) = 108 > 0 \implies A \text{ 是 SPD ✓}`}</MathBlock>

              <p><strong>第 2 步：按列手算下三角 <M>L</M>（共 6 个数）。</strong></p>
              <p>
                • <strong>第 1 列：</strong><M>{String.raw`l_{11} = \sqrt{4} = 2`}</M>，<M>{String.raw`l_{21} = \frac{2}{2} = 1`}</M>，<M>{String.raw`l_{31} = \frac{-2}{2} = -1`}</M>。<br />
                • <strong>第 2 列：</strong><M>{String.raw`l_{22} = \sqrt{10 - 1^2} = \sqrt{9} = 3`}</M>，<M>{String.raw`l_{32} = \frac{2 - (-1)(1)}{3} = \frac{3}{3} = 1`}</M>。<br />
                • <strong>第 3 列：</strong><M>{String.raw`l_{33} = \sqrt{5 - (-1)^2 - 1^2} = \sqrt{3}`}</M>。
              </p>
              <MathBlock>{String.raw`A = L L^T = \begin{bmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ -1 & 1 & \sqrt{3} \end{bmatrix} \begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 1 \\ 0 & 0 & \sqrt{3} \end{bmatrix}`}</MathBlock>

              <p><strong>第 3 步：抽出对角线平方得到 <M>{String.raw`A = L_1 D L_1^T`}</M>（免根号版）。</strong></p>
              <p>
                第 1 列除以 2（<M>{String.raw`d_1=2^2=4`}</M>），第 2 列除以 3（<M>{String.raw`d_2=3^2=9`}</M>），第 3 列除以 <M>{String.raw`\sqrt{3}`}</M>（<M>{String.raw`d_3=3`}</M>）：
              </p>
              <MathBlock>{String.raw`L_1 = \begin{bmatrix} 1 & 0 & 0 \\ \tfrac{1}{2} & 1 & 0 \\ -\tfrac{1}{2} & \tfrac{1}{3} & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 4 & 0 & 0 \\ 0 & 9 & 0 \\ 0 & 0 & 3 \end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>行列式交叉验算：</strong><M>{String.raw`\det(A) = \det(L)^2 = (2 \times 3 \times \sqrt{3})^2 = 108`}</M>，恰好等于 <M>{String.raw`d_1 d_2 d_3 = 4 \times 9 \times 3 = 108`}</M> ✓！考场上算完 <M>L</M> 一定要顺手把 <M>{String.raw`L L^T`}</M> 的下三角 6 格口算乘回去，30 秒保满分。
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch4-qr" num="04" title="QR 分解 A = QR：把 Gram–Schmidt 装进矩阵，稳解最小二乘">
        <Prose>
          <p>
            还记得第 3 章的 <strong>Gram–Schmidt 正交化</strong>吗？当时我们把一组歪斜的列向量 <M>{String.raw`\mathbf{a}_1, \mathbf{a}_2, \dots, \mathbf{a}_n`}</M> 一根根掰直并拉成单位长度，得到了单位正交基 <M>{String.raw`\mathbf{q}_1, \mathbf{q}_2, \dots, \mathbf{q}_n`}</M>。
          </p>
          <p>
            现在反过来写：每个原列向量 <M>{String.raw`\mathbf{a}_k`}</M> 都能用前 <M>k</M> 个标准正交基 <M>{String.raw`\mathbf{q}_1, \dots, \mathbf{q}_k`}</M> 线性表出（这就是正交基坐标公式！）：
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
          <p>
            其中每一格数字都不用重新算，Gram–Schmidt 过程中顺手就出炉了：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>上三角非对角元：</strong><M>{String.raw`r_{ij} = \mathbf{q}_i^T \mathbf{a}_j`}</M>（<M>{String.raw`i < j`}</M>，即 <M>{String.raw`\mathbf{a}_j`}</M> 在第 <M>i</M> 根正交轴上的投影长度）。
            </li>
            <li>
              <strong>对角元：</strong><M>{String.raw`r_{jj} = \|\hat{\mathbf{q}}_j\|_2 > 0`}</M>（减去所有投影后剩下的垂直残差长度；列满秩保证它严格大于 0！）。
            </li>
          </ul>
          <p>
            <strong>QR 分解的最大杀手锏（L4P1 P23）：极速稳定解最小二乘！</strong>把 <M>{String.raw`A = QR`}</M> 代入第 3 章的正规方程 <M>{String.raw`A^T A \hat{\mathbf{x}} = A^T \mathbf{b}`}</M>：
          </p>
          <MathBlock label="LEAST SQUARES VIA QR (NO A^T A NEEDED!)">{String.raw`(QR)^T (QR)\hat{\mathbf{x}} = (QR)^T \mathbf{b} \implies R^T \underbrace{(Q^T Q)}_{I_n} R \hat{\mathbf{x}} = R^T Q^T \mathbf{b} \implies \boxed{R\hat{\mathbf{x}} = Q^T \mathbf{b}}`}</MathBlock>
          <p>
            因为 <M>R</M> 可逆，左边的 <M>{String.raw`R^T`}</M> 直接约掉！结果连矩阵求逆都不用，只做一次乘法 <M>{String.raw`Q^T \mathbf{b}`}</M> 再回代上三角 <M>R</M> 就解完了！更妙的是，它彻底绕开了计算 <M>{String.raw`A^T A`}</M>（<M>{String.raw`A^T A`}</M> 会把矩阵条件数平方，导致病态传感器数据精度崩盘）。
          </p>
        </Prose>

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
              按列跑 3 轮 Gram–Schmidt！每算完一列 <M>{String.raw`\mathbf{q}_k`}</M>，立刻把算过的 <M>{String.raw`r_{ik} = \mathbf{q}_i^T \mathbf{a}_k`}</M> 和 <M>{String.raw`r_{kk} = \|\hat{\mathbf{q}}_k\|`}</M> 抄进 <M>R</M> 的第 <M>k</M> 列，千万不要等全算完再算 <M>{String.raw`R = Q^T A`}</M>——那样白做一遍乘法！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 列：归一化 <M>{String.raw`\mathbf{a}_1 = [1,1,1,0]^T`}</M>。</strong></p>
              <MathBlock>{String.raw`r_{11} = \|\mathbf{a}_1\| = \sqrt{3}, \qquad \mathbf{q}_1 = \frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\\0\end{bmatrix}`}</MathBlock>

              <p><strong>第 2 列：从 <M>{String.raw`\mathbf{a}_2 = [-1,0,-1,0]^T`}</M> 中扣掉沿 <M>{String.raw`\mathbf{q}_1`}</M> 的分量。</strong></p>
              <MathBlock>{String.raw`r_{12} = \mathbf{q}_1^T \mathbf{a}_2 = -\frac{2}{\sqrt{3}}, \qquad \hat{\mathbf{q}}_2 = \mathbf{a}_2 - r_{12}\mathbf{q}_1 = \begin{bmatrix}-1\\0\\-1\\0\end{bmatrix} + \frac{2}{3}\begin{bmatrix}1\\1\\1\\0\end{bmatrix} = \begin{bmatrix}-\tfrac{1}{3}\\\tfrac{2}{3}\\-\tfrac{1}{3}\\0\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`r_{22} = \|\hat{\mathbf{q}}_2\| = \sqrt{\frac{1+4+1}{9}} = \sqrt{\frac{2}{3}} = \frac{2}{\sqrt{6}}, \qquad \mathbf{q}_2 = \frac{\hat{\mathbf{q}}_2}{r_{22}} = \frac{1}{\sqrt{6}}\begin{bmatrix}-1\\2\\-1\\0\end{bmatrix}`}</MathBlock>

              <p><strong>第 3 列：从 <M>{String.raw`\mathbf{a}_3 = [-1,0,0,-1]^T`}</M> 中扣掉沿 <M>{String.raw`\mathbf{q}_1, \mathbf{q}_2`}</M> 的分量。</strong></p>
              <MathBlock>{String.raw`r_{13} = \mathbf{q}_1^T\mathbf{a}_3 = -\frac{1}{\sqrt{3}}, \qquad r_{23} = \mathbf{q}_2^T\mathbf{a}_3 = \frac{1}{\sqrt{6}}`}</MathBlock>
              <MathBlock>{String.raw`\hat{\mathbf{q}}_3 = \mathbf{a}_3 - r_{13}\mathbf{q}_1 - r_{23}\mathbf{q}_2 = \begin{bmatrix}-1\\0\\0\\-1\end{bmatrix} + \frac{1}{3}\begin{bmatrix}1\\1\\1\\0\end{bmatrix} - \frac{1}{6}\begin{bmatrix}-1\\2\\-1\\0\end{bmatrix} = \begin{bmatrix}-\tfrac{1}{2}\\0\\\tfrac{1}{2}\\-1\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`r_{33} = \|\hat{\mathbf{q}}_3\| = \sqrt{\frac{1}{4}+0+\frac{1}{4}+1} = \frac{\sqrt{6}}{2}, \qquad \mathbf{q}_3 = \frac{1}{\sqrt{6}}\begin{bmatrix}-1\\0\\1\\-2\end{bmatrix}`}</MathBlock>

              <p><strong>拼装 <M>Q</M> 与 <M>R</M>：</strong></p>
              <MathBlock>{String.raw`Q = \begin{bmatrix} \tfrac{1}{\sqrt{3}} & -\tfrac{1}{\sqrt{6}} & -\tfrac{1}{\sqrt{6}} \\ \tfrac{1}{\sqrt{3}} & \tfrac{2}{\sqrt{6}} & 0 \\ \tfrac{1}{\sqrt{3}} & -\tfrac{1}{\sqrt{6}} & \tfrac{1}{\sqrt{6}} \\ 0 & 0 & -\tfrac{2}{\sqrt{6}} \end{bmatrix}, \qquad R = \begin{bmatrix} \sqrt{3} & -\tfrac{2}{\sqrt{3}} & -\tfrac{1}{\sqrt{3}} \\ 0 & \sqrt{\tfrac{2}{3}} & \tfrac{1}{\sqrt{6}} \\ 0 & 0 & \tfrac{\sqrt{6}}{2} \end{bmatrix}`}</MathBlock>

              <p><strong>附赠演示——用 <M>{String.raw`R\hat{\mathbf{x}} = Q^T \mathbf{b}`}</M> 求解 <M>{String.raw`\mathbf{b}=[1,2,0,1]^T`}</M>：</strong></p>
              <MathBlock>{String.raw`Q^T \mathbf{b} = \begin{bmatrix} \tfrac{1+2+0+0}{\sqrt{3}} \\ \tfrac{-1+4+0+0}{\sqrt{6}} \\ \tfrac{-1+0+0-2}{\sqrt{6}} \end{bmatrix} = \begin{bmatrix} \sqrt{3} \\ \tfrac{3}{\sqrt{6}} \\ -\tfrac{3}{\sqrt{6}} \end{bmatrix} \xrightarrow{\text{回代 } R\hat{\mathbf{x}}=Q^T\mathbf{b}} \begin{cases} \tfrac{\sqrt{6}}{2}\hat{x}_3 = -\tfrac{3}{\sqrt{6}} \implies \hat{x}_3 = -1 \\ \tfrac{2}{\sqrt{6}}\hat{x}_2 + \tfrac{1}{\sqrt{6}}(-1) = \tfrac{3}{\sqrt{6}} \implies \hat{x}_2 = 2 \\ \sqrt{3}\hat{x}_1 - \tfrac{2}{\sqrt{3}}(2) - \tfrac{1}{\sqrt{3}}(-1) = \sqrt{3} \implies \hat{x}_1 = 2 \end{cases}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>快速验算两步：</strong>① 随意挑两列点积 <M>{String.raw`\mathbf{q}_1^T\mathbf{q}_2 = (-1+2-1)/\sqrt{18} = 0`}</M>、<M>{String.raw`\mathbf{q}_2^T\mathbf{q}_3 = (1+0-1)/6 = 0`}</M> ✓；② 把 <M>{String.raw`\hat{\mathbf{x}}=[2,2,-1]^T`}</M> 代回 <M>{String.raw`A\hat{\mathbf{x}}`}</M>，竟然精确等于 <M>{String.raw`[1,2,0,1]^T = \mathbf{b}`}</M>（说明该 <M>{String.raw`\mathbf{b}`}</M> 刚好落在 <M>A</M> 的列空间内，残差为 0）✓！
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch4-spectral" num="05" title="谱分解 S = QΛQᵀ 与相似对角化 A = PΛP⁻¹">
        <Prose>
          <p>
            前面 LU、Cholesky、QR 偏向“解方程”，而<strong>谱分解（Spectral Decomposition）</strong>和接下来的 <strong>SVD</strong>，则是用 X 光把矩阵的<strong>几何本质（旋转与拉伸方向）</strong>照得一清二楚！
          </p>
          <p>
            <strong>情况 A · 实对称矩阵的谱定理（Spectral Theorem, L4P2 P16–18）：</strong>任何 <M>{String.raw`n\times n`}</M> 实对称矩阵 <M>{String.raw`S = S^T`}</M>，总能找到一组<strong>单位正交特征基</strong> <M>{String.raw`Q = [\mathbf{q}_1, \dots, \mathbf{q}_n]`}</M>（满足 <M>{String.raw`Q^T Q = I`}</M>），把 <M>S</M> 拆成：
          </p>
          <MathBlock label="SPECTRAL DECOMPOSITION (MATRIX & RANK-1 SUM)">{String.raw`S = Q \Lambda Q^T = \lambda_1 \mathbf{q}_1 \mathbf{q}_1^T + \lambda_2 \mathbf{q}_2 \mathbf{q}_2^T + \cdots + \lambda_n \mathbf{q}_n \mathbf{q}_n^T`}</MathBlock>
          <p>
            这个展开式美得令人窒息：每一项 <M>{String.raw`\mathbf{q}_i \mathbf{q}_i^T`}</M> 都是第 3 章学过的“向单位向量 <M>{String.raw`\mathbf{q}_i`}</M> 做正交投影”的秩 1 投影矩阵！所以 <M>{String.raw`S\mathbf{x}`}</M> 的本质就是：<strong>把 <M>{String.raw`\mathbf{x}`}</M> 投影到 <M>n</M> 根互相垂直的主轴上，第 <M>i</M> 根主轴放大 <M>{String.raw`\lambda_i`}</M> 倍，再拼回去！</strong>
          </p>
          <p>
            同时，二次型 <M>{String.raw`\mathbf{x}^T S \mathbf{x} = \mathbf{y}^T \Lambda \mathbf{y} = \lambda_1 y_1^2 + \cdots + \lambda_n y_n^2`}</M>（其中 <M>{String.raw`\mathbf{y} = Q^T\mathbf{x}`}</M>）瞬间消除了所有交叉项！当 <M>{String.raw`\lambda_i > 0`}</M> 时，等值面 <M>{String.raw`\mathbf{x}^T S \mathbf{x} = 1`}</M> 就是一个<strong>标准椭球</strong>，主轴方向就是 <M>{String.raw`\mathbf{q}_i`}</M>，半轴长度是 <M>{String.raw`1/\sqrt{\lambda_i}`}</M>！
          </p>
          <p>
            <strong>情况 B · 非对称方阵的相似对角化（Similar Diagonalization, L4P2 P19–20）：</strong>如果方阵 <M>A</M> 不对称，就不能保证特征向量互相垂直，也不能保证一定能对角化。它能写成 <M>{String.raw`A = P \Lambda P^{-1}`}</M> 的充要条件是：<strong><M>A</M> 恰好拥有 <M>n</M> 个线性无关的特征向量</strong>（即每个重特征值的几何重数 = 代数重数）。
          </p>
        </Prose>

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
              ① 先求特征多项式 <M>{String.raw`\det(\lambda I - A) = 0`}</M> 拿到特征值；② 遇到重根（这里是 <M>{String.raw`\lambda = 2`}</M> 二重根）一定要数清楚解空间 <M>{String.raw`\mathcal{N}(A - 2I)`}</M> 有几个自由变量——必须凑出 2 个线性无关特征向量，矩阵才可对角化！③ 把 3 个特征向量按列拼成 <M>P</M>，特征值按对应顺序填进 <M>D</M>。
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：求特征值。</strong></p>
              <MathBlock>{String.raw`\det(\lambda I - A) = \det\begin{bmatrix} \lambda-1 & -2 & 3 \\ 1 & \lambda-4 & 3 \\ -1 & 2 & \lambda-5 \end{bmatrix} = (\lambda - 2)^2(\lambda - 6) = 0 \implies \lambda_1 = \lambda_2 = 2,\; \lambda_3 = 6`}</MathBlock>

              <p><strong>第 2 步：解 <M>{String.raw`\lambda = 2`}</M> 对应的特征空间 <M>{String.raw`(A - 2I)\mathbf{x} = \mathbf{0}`}</M>。</strong></p>
              <MathBlock>{String.raw`A - 2I = \begin{bmatrix} -1 & 2 & -3 \\ -1 & 2 & -3 \\ 1 & -2 & 3 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & -2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} \implies x_1 = 2x_2 - 3x_3`}</MathBlock>
              <p>
                秩为 1，有 2 个自由变量 <M>x_2, x_3</M>（几何重数 = 2 = 代数重数，<strong>可对角化 ✓</strong>）：<br />
                • 令 <M>{String.raw`x_2=0, x_3=1`}</M> 得 <M>{String.raw`\mathbf{p}_1 = [-3, 0, 1]^T`}</M>；<br />
                • 令 <M>{String.raw`x_2=1, x_3=0`}</M> 得 <M>{String.raw`\mathbf{p}_2 = [2, 1, 0]^T`}</M>。
              </p>

              <p><strong>第 3 步：解 <M>{String.raw`\lambda = 6`}</M> 对应的特征向量 <M>{String.raw`(A - 6I)\mathbf{x} = \mathbf{0}`}</M>。</strong></p>
              <MathBlock>{String.raw`A - 6I = \begin{bmatrix} -5 & 2 & -3 \\ -1 & -2 & -3 \\ 1 & -2 & -1 \end{bmatrix} \xrightarrow{\text{RREF}} \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix} \implies \mathbf{p}_3 = \begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}`}</MathBlock>

              <p><strong>第 4 步：组装 <M>P</M> 和 <M>D</M>（列顺序一一对应！）。</strong></p>
              <MathBlock>{String.raw`P = \begin{bmatrix} -3 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 0 & -1 \end{bmatrix}, \qquad D = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 6 \end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>无需算 <M>{String.raw`P^{-1}`}</M> 的验算神技：</strong>直接验证 <M>{String.raw`A P = P D`}</M>（即检查每一列 <M>{String.raw`A\mathbf{p}_i = \lambda_i \mathbf{p}_i`}</M>）以及 <M>{String.raw`\det(P) = 4 \neq 0`}</M>（确保 <M>P</M> 可逆）即可！
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection id="ch4-svd" num="06" title="奇异值分解 SVD：任何矩阵的「旋转 → 拉伸 → 再旋转」">
        <Prose>
          <p>
            谱分解虽美，却有两个致命局限：① 矩阵必须是<strong>方阵</strong>；② 矩阵必须<strong>对称</strong>。可现实世界里，传感器数据矩阵是 <M>{String.raw`1000\times 6`}</M> 的长方形，机械臂雅可比矩阵 <M>J</M> 可能是 <M>{String.raw`6\times 7`}</M> 甚至在奇异位形下缺秩——这时特征值根本不存在！
          </p>
          <p>
            <strong>奇异值分解（Singular Value Decomposition, SVD）</strong>横空出世：<strong>任何实矩阵 <M>{String.raw`A \in \mathbb{R}^{m\times n}`}</M>（无论高瘦、矮胖还是奇异缺秩）都 100% 可以写成：</strong>
          </p>
          <MathBlock label="FULL SVD & RANK-1 OUTER PRODUCT EXPANSION">{String.raw`A = U \Sigma V^T = \sum_{i=1}^{r} \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>
              <strong><M>{String.raw`V = [\mathbf{v}_1,\dots,\mathbf{v}_n] \in \mathbb{R}^{n\times n}`}</M>（右奇异向量）：</strong>输入空间 <M>{String.raw`\mathbb{R}^n`}</M> 的单位正交基（满足 <M>{String.raw`V^T V = I_n`}</M>），是 <M>{String.raw`A^T A`}</M> 的特征向量。
            </li>
            <li>
              <strong><M>{String.raw`\Sigma \in \mathbb{R}^{m\times n}`}</M>（奇异值对角阵）：</strong>和 <M>A</M> <strong>同形状</strong>！主对角线上按降序排着非负奇异值 <M>{String.raw`\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0`}</M>（<M>{String.raw`r = \operatorname{rank}(A)`}</M>），其余位置全填 0。
            </li>
            <li>
              <strong><M>{String.raw`U = [\mathbf{u}_1,\dots,\mathbf{u}_m] \in \mathbb{R}^{m\times m}`}</M>（左奇异向量）：</strong>输出空间 <M>{String.raw`\mathbb{R}^m`}</M> 的单位正交基（满足 <M>{String.raw`U^T U = I_m`}</M>），是 <M>{String.raw`A A^T`}</M> 的特征向量，且满足核心联动关系 <M>{String.raw`A\mathbf{v}_i = \sigma_i \mathbf{u}_i`}</M>！
            </li>
          </ul>
          <p>
            先玩一遍下面的二维几何流水线，亲眼看着单位圆怎么被拆成“旋转 <M>{String.raw`V^T`}</M> → 拉伸 <M>{String.raw`\Sigma`}</M> → 再旋转 <M>U</M>”三步曲，以及为什么删掉小奇异值就能做图像/轨迹压缩！
          </p>
        </Prose>

        <SvdGeometryDemo />

        <InlineVideoStrip
          label="SVD 几何直觉与 MIT Gilbert Strang 经典手算演示（必看！）"
          codes={['D2_07', 'D2_08', 'D2_09']}
        />

        <StepWalkthrough
          title="考场手算 SVD 五步铁律（零符号失误 SOP）"
          steps={[
            {
              label: '选小阵起步',
              content: (
                <p>
                  比较 <M>A</M> 的行数 <M>m</M> 和列数 <M>n</M>，先算维度更小的那个对称阵（通常是 <M>{String.raw`A^T A`}</M>，因为作业与考题多为高瘦矩阵 <M>{String.raw`m > n`}</M>）。把它的特征值按<strong>从大到小</strong>排序：<M>{String.raw`\lambda_1 \ge \lambda_2 \ge \dots \ge 0`}</M>。
                </p>
              ),
            },
            {
              label: '求奇异值 σ',
              content: (
                <p>
                  对所有正特征值开算术平方根，得到降序奇异值 <M>{String.raw`\sigma_i = \sqrt{\lambda_i} > 0`}</M>，填入和 <M>A</M> 同尺寸的 <M>{String.raw`\Sigma\;(m\times n)`}</M> 主对角线上，其余全填 0。
                </p>
              ),
            },
            {
              label: '凑齐正交阵 V',
              content: (
                <p>
                  求 <M>{String.raw`A^T A`}</M> 对应各 <M>{String.raw`\lambda_i`}</M> 的<strong>单位正交特征向量</strong> <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_n`}</M>（重根要 Gram–Schmidt 正交化），按列拼成 <M>V</M>（别忘最后在 <M>{String.raw`U\Sigma V^T`}</M> 里要写<strong>转置 <M>{String.raw`V^T`}</M></strong>！）。
                </p>
              ),
            },
            {
              label: '锁死 uᵢ 符号',
              content: (
                <p>
                  <strong>最关键防坑步！</strong>对每个 <M>{String.raw`\sigma_i > 0`}</M>，直接用 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i`}</M> 算出前 <M>r</M> 列左奇异向量！千万不要单独解 <M>{String.raw`AA^T`}</M> 后随意挑正负号，否则 <M>{String.raw`U\Sigma V^T`}</M> 会差一个负号！
                </p>
              ),
            },
            {
              label: '补齐 U 并验算',
              content: (
                <p>
                  如果 <M>{String.raw`r < m`}</M>（求 Full SVD），再补 <M>{String.raw`m - r`}</M> 个与已有 <M>{String.raw`\mathbf{u}_1,\dots,\mathbf{u}_r`}</M> 垂直的单位向量（它们恰好在 <M>{String.raw`\mathcal{N}(A^T)`}</M> 中，对应 <M>{String.raw`AA^T`}</M> 的 0 特征值）。最后乘一遍 <M>{String.raw`\sum \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M> 确认等于 <M>A</M>！
                </p>
              ),
            },
          ]}
        />

        <BlogCallout kind="pitfall" title="重要概念辨析（含 Lecture 4 Part 2 P26 & P28 两处易混点）">
          <p>
            <strong>① Full SVD vs Compact (Thin) SVD：</strong>Full SVD 中 <M>U</M> 是 <M>{String.raw`m\times m`}</M> 方阵、<M>{String.raw`\Sigma`}</M> 是 <M>{String.raw`m\times n`}</M>、<M>V</M> 是 <M>{String.raw`n\times n`}</M>；Compact SVD 只保留非零奇异值对应的前 <M>r</M> 列，尺寸缩为 <M>{String.raw`U_r(m\times r)\,\Sigma_r(r\times r)\,V_r^T(r\times n)`}</M>。两者乘出来完全相等，<strong>考试求 SVD 建议写出 Full SVD（把 <M>{String.raw`\mathbf{u}_3`}</M> 补齐），最稳妥绝不丢分！</strong>
          </p>
          <p>
            <strong>② 课件 P26 严谨澄清：</strong>原课件 P26 曾简写过 “only SPD matrices have spectral decomposition” 和 “Spectral(<M>{String.raw`\lambda_i`}</M>) = SVD(<M>{String.raw`\sigma_i^2`}</M>)”。严格记住准确版本：
          </p>
          <p>
            • <strong>所有实对称矩阵</strong>（哪怕特征值有负或零）都有谱分解 <M>{String.raw`S = Q\Lambda Q^T`}</M>；<br />
            • 当 <M>S</M> 是 <strong>SPD（对称正定）</strong>时，<M>S</M> 自身的特征值与奇异值直接相等：<M>{String.raw`\sigma_i(S) = \lambda_i(S) > 0`}</M> 且 <M>{String.raw`U = V = Q`}</M>；<br />
            • 而对任意矩阵 <M>A</M>，是 <M>{String.raw`A^T A`}</M> 的特征值等于 <M>A</M> 奇异值的平方：<M>{String.raw`\lambda_i(A^T A) = \sigma_i(A)^2`}</M>！
          </p>
          <p>
            <strong>③ 课件 P28 符号与降序陷阱：</strong>对角状矩阵 <M>{String.raw`A = \begin{bmatrix}2&0\\0&-3\\0&0\end{bmatrix}`}</M> 的奇异值<strong>不是</strong> <M>(2, -3)</M>！奇异值必须非负且降序，因此是 <M>{String.raw`\sigma_1 = 3,\; \sigma_2 = 2`}</M>，负号和列重排全部吸收进正交阵 <M>U, V</M>：
          </p>
          <MathBlock>{String.raw`\begin{bmatrix}2&0\\0&-3\\0&0\end{bmatrix} = \begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix} \begin{bmatrix}3&0\\0&2\\0&0\end{bmatrix} \begin{bmatrix}0&1\\1&0\end{bmatrix}^T`}</MathBlock>
        </BlogCallout>

        <Prose>
          <p>
            <strong>低秩逼近（Low-Rank Approximation, Eckart–Young 定理，L4P2 P29）：</strong>把 <M>{String.raw`A = \sum_{i=1}^{r} \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M> 按奇异值从大到小只保留前 <M>k</M> 项 <M>{String.raw`A_k = \sum_{i=1}^{k} \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M>，它在所有秩不超过 <M>k</M> 的矩阵中，距离原矩阵 <M>A</M> 的误差最小（Frobenius 误差恰好等于丢掉的奇异值平方和开根号 <M>{String.raw`\sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}`}</M>）。这就是课件 P29 中一张 720 秩的高清照片，只留 72 个奇异值就能省下 80% 存储且肉眼几乎看不出失真的秘密！
          </p>
        </Prose>
      </BlogSection>

      {/* 07 */}
      <BlogSection id="ch4-a1q5" num="07" title="作业压轴大题精解：Assignment 1 Q5 (40 pts!)">
        <Prose>
          <p>
            这道题占了 <strong>Assignment 1 总分的整整 40%</strong>，几乎是期中/期末大题的“母题蓝本”——把特征值、正交化、SVD 两种表达、正定判定、谱分解对比以及机器人/AI 应用一网打尽。下面逐小问给出<strong>零跳步满分推导 + 考场英文作答模板</strong>！
          </p>
        </Prose>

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
              严格按照我们总结的「SVD 五步铁律」走：先算小阵 <M>{String.raw`A^T A`}</M>（才 <M>{String.raw`2\times 2`}</M>！），两秒口算出 <M>{String.raw`\lambda_1=6,\;\lambda_2=4`}</M> 和 <M>{String.raw`\mathbf{v}_1,\mathbf{v}_2`}</M>；然后<strong>不要傻傻硬解 3×3 三次方程去算 <M>{String.raw`AA^T`}</M> 的前两个特征向量</strong>，直接用 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i`}</M> 一箭双雕——既拿到 <M>{String.raw`AA^T`}</M> 对应 6 和 4 的单位特征向量，又 100% 锁死了 SVD 符号！最后一个特征值必是 <M>{String.raw`\lambda_3 = 0`}</M>（因为 <M>{String.raw`\operatorname{rank}(AA^T) \le 2 < 3`}</M>），只要找一个同时垂直于 <M>{String.raw`\mathbf{u}_1, \mathbf{u}_2`}</M> 的单位向量 <M>{String.raw`\mathbf{u}_3`}</M> 就大功告成！
            </p>
          }
          solution={
            <>
              <p><strong>(1) [10 pts] 求 <M>{String.raw`A^T A`}</M> 和 <M>{String.raw`A A^T`}</M> 的特征值与（单位）特征向量：</strong></p>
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
                因为 <M>{String.raw`AA^T`}</M> 与 <M>{String.raw`A^TA`}</M> 共享全部非零特征值，且 <M>{String.raw`\operatorname{rank}(AA^T)=\operatorname{rank}(A)=2 < 3`}</M>，故特征值立即可得（也可用 <M>{String.raw`\operatorname{tr}(AA^T)=4+4+2=10=6+4+0`}</M> 与特征多项式 <M>{String.raw`-\lambda(\lambda-6)(\lambda-4)=0`}</M> 验证）：
              </p>
              <MathBlock>{String.raw`\lambda_1 = 6,\qquad \lambda_2 = 4,\qquad \lambda_3 = 0`}</MathBlock>
              <p>
                利用 <M>{String.raw`\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i`}</M>（其中 <M>{String.raw`\sigma_1 = \sqrt{6},\;\sigma_2 = 2`}</M>）精准计算前两个单位特征向量，<strong>彻底锁死正负号</strong>：
              </p>
              <MathBlock>{String.raw`\begin{aligned}
\mathbf{u}_1 &= \frac{1}{\sqrt{6}} \begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix} \frac{1}{\sqrt{2}}\begin{bmatrix}1\\1\end{bmatrix} = \frac{1}{\sqrt{12}}\begin{bmatrix}2\\2\\2\end{bmatrix} = \frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\end{bmatrix} \\
\mathbf{u}_2 &= \frac{1}{2} \begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix} \frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\end{bmatrix} = \frac{1}{2\sqrt{2}}\begin{bmatrix}2\\-2\\0\end{bmatrix} = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\\0\end{bmatrix}
\end{aligned}`}</MathBlock>
              <p>
                再求 <M>{String.raw`\lambda_3 = 0`}</M> 的单位特征向量（即解 <M>{String.raw`A^T \mathbf{u}_3 = \mathbf{0}`}</M>，等价于 <M>{String.raw`2x_1 + x_3 = 0,\; 2x_2 + x_3 = 0`}</M>）：取 <M>{String.raw`[1, 1, -2]^T`}</M> 归一化得：
              </p>
              <MathBlock>{String.raw`\mathbf{u}_3 = \frac{1}{\sqrt{6}}\begin{bmatrix}1\\1\\-2\end{bmatrix} \qquad (\text{检验：}\mathbf{u}_3\perp\mathbf{u}_1,\; \mathbf{u}_3\perp\mathbf{u}_2,\; \|\mathbf{u}_3\|=1\;\checkmark)`}</MathBlock>

              <p><strong>(2) [2 pts] 奇异值（Singular Values）：</strong></p>
              <MathBlock>{String.raw`\sigma_1 = \sqrt{\lambda_1} = \sqrt{6} \approx 2.4495, \qquad \sigma_2 = \sqrt{\lambda_2} = \sqrt{4} = 2`}</MathBlock>

              <p><strong>(3) [8 pts] 写出 <M>A</M> 的两种 SVD 形式：</strong></p>
              <p><strong>形式一 · 矩阵形式（Full SVD <M>{String.raw`A = U \Sigma V^T`}</M>）：</strong></p>
              <MathBlock>{String.raw`A = U \Sigma V^T = \begin{bmatrix} \tfrac{1}{\sqrt{3}} & \tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{6}} \\ \tfrac{1}{\sqrt{3}} & -\tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{6}} \\ \tfrac{1}{\sqrt{3}} & 0 & -\tfrac{2}{\sqrt{6}} \end{bmatrix} \begin{bmatrix} \sqrt{6} & 0 \\ 0 & 2 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} \tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}} \end{bmatrix}`}</MathBlock>
              <p><em>（注：Compact SVD 只需删去 <M>U</M> 的第 3 列和 <M>{String.raw`\Sigma`}</M> 的第 3 零行，结果完全等价；写出 Full SVD 更全面。）</em></p>

              <p><strong>形式二 · 秩 1 矩阵之和（Sum of Rank-One Matrices）：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
A &= \sigma_1 \mathbf{u}_1 \mathbf{v}_1^T + \sigma_2 \mathbf{u}_2 \mathbf{v}_2^T \\
  &= \sqrt{6}\left(\frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & 1\end{bmatrix}\right) + 2\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1\\-1\\0\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & -1\end{bmatrix}\right) \\
  &= \underbrace{\begin{bmatrix} 1 & 1 \\ 1 & 1 \\ 1 & 1 \end{bmatrix}}_{\text{rank 1}} + \underbrace{\begin{bmatrix} 1 & -1 \\ -1 & 1 \\ 0 & 0 \end{bmatrix}}_{\text{rank 1}} = \begin{bmatrix} 2 & 0 \\ 0 & 2 \\ 1 & 1 \end{bmatrix} \;\checkmark
\end{aligned}`}</MathBlock>

              <p><strong>(4) [8 pts] 判断 <M>{String.raw`A^T A`}</M> 正定性、写出谱分解、对比谱分解与 SVD：</strong></p>
              <p>
                • <strong>正定性判定：</strong><M>{String.raw`A^T A = \begin{bmatrix}5&1\\1&5\end{bmatrix}`}</M> 是实对称矩阵，且它的全部特征值 <M>{String.raw`\lambda_1 = 6 > 0,\; \lambda_2 = 4 > 0`}</M>（亦可验顺序主子式 <M>{String.raw`\Delta_1=5>0,\; \Delta_2=24>0`}</M>，或由 <M>A</M> 列满秩推得 <M>{String.raw`\mathbf{x}^T A^T A \mathbf{x} = \|A\mathbf{x}\|_2^2 > 0\;(\forall \mathbf{x}\neq\mathbf{0})`}</M>）→ <strong><M>{String.raw`A^T A`}</M> 是对称正定矩阵（Positive Definite）✓</strong>。
              </p>
              <p><strong>• <M>{String.raw`A^T A`}</M> 的谱分解（矩阵式 + 外积和式）：</strong></p>
              <MathBlock>{String.raw`A^T A = V \Lambda V^T = \begin{bmatrix}\tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}}\end{bmatrix} \begin{bmatrix}6 & 0 \\ 0 & 4\end{bmatrix} \begin{bmatrix}\tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}}\end{bmatrix} = 6\,\mathbf{v}_1\mathbf{v}_1^T + 4\,\mathbf{v}_2\mathbf{v}_2^T = \begin{bmatrix}3&3\\3&3\end{bmatrix} + \begin{bmatrix}2&-2\\-2&2\end{bmatrix}`}</MathBlock>
              <p><strong>• 谱分解（Spectral Decomposition）与 SVD 的异同（考场英文要点）：</strong></p>
              <ul className="qi-arrow-list">
                <li>
                  <strong>Similarities（相同点）：</strong>Both factorize a matrix into orthogonal transformations and a diagonal scaling matrix, and both can be expanded as a weighted sum of rank-one outer products (<M>{String.raw`\sum \lambda_i \mathbf{q}_i \mathbf{q}_i^T`}</M> vs <M>{String.raw`\sum \sigma_i \mathbf{u}_i \mathbf{v}_i^T`}</M>).
                </li>
                <li>
                  <strong>Differences（不同点）：</strong>① <em>Applicability</em>: Spectral decomposition only applies to square symmetric (or normal) matrices, whereas SVD exists for <strong>any</strong> rectangular <M>{String.raw`m\times n`}</M> matrix. ② <em>Bases</em>: Spectral decomposition uses a <strong>single</strong> orthonormal basis <M>Q</M> (<M>{String.raw`Q\Lambda Q^T`}</M>), while SVD uses <strong>two</strong> potentially different orthonormal bases <M>U</M> (output space) and <M>V</M> (input space). ③ <em>Scaling values</em>: Eigenvalues <M>{String.raw`\lambda_i \in \mathbb{R}`}</M> can be negative or zero, whereas singular values <M>{String.raw`\sigma_i \ge 0`}</M> are always real, non-negative, and ordered descending. ④ <em>Connection</em>: When a matrix is symmetric positive semi-definite (e.g., <M>{String.raw`A^T A`}</M>), its spectral decomposition and SVD coincide (<M>{String.raw`U=V=Q,\; \sigma_i=\lambda_i`}</M>).
                </li>
              </ul>

              <p><strong>(5) [12 pts] SVD 在机器人或 AI 中的应用（写足 3–4 个，每个 3–4 分稳拿满分！）：</strong></p>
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
            </>
          }
          checkAndTemplate={
            <p>
              <strong>终极神仙验算：</strong>看看第 (3) 问秩 1 矩阵之和：<M>{String.raw`\begin{bmatrix}1&1\\1&1\\1&1\end{bmatrix} + \begin{bmatrix}1&-1\\-1&1\\0&0\end{bmatrix} = \begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix} = A`}</M>！所有恼人的 <M>{String.raw`\sqrt{6}, \sqrt{3}, \sqrt{2}`}</M> 竟然严丝合缝地全消成了整数——只要你最后加出原矩阵 <M>A</M>，而且验证了 <M>{String.raw`U^TU=I_3`}</M>、<M>{String.raw`V^TV=I_2`}</M>，这 40 分就是铁打的满分！
            </p>
          }
        />
      </BlogSection>
    </BlogArticleShell>
  );
}
