import { VisualFigure } from '@/src/components/BlogPrimitives';
import {
  Part,
  Prompt,
  Extra,
  Exam,
  Recap,
  Table,
  PrereqBox,
  Prose,
  Eq,
  M,
  t,
  Casio,
  CompareDuo,
} from './Lesson';

export function Q5() {
  return (
    <>
      <Part id="Q5(1)" points={10} title="找到特征值，再给每个值配一根箭头" slide={['2.2', '18–26', 22]}>
        <PrereqBox title="Eigenvalue 是倍数，eigenvector 是非零向量">
          <p>
            想象在建模软件里只把模型横向放大两倍，纵向不动。水平箭头变成原来的 2 倍，竖直箭头变成原来的 1
            倍，斜箭头通常会偏转。能用一个数 λ 乘原箭头表示结果的非零 v，叫作特征向量。λ 读
            lambda，可以为负（反向），也可以是 0（压到原点）。
          </p>
          <Eq>{t`Sv=\lambda v\quad\Rightarrow\quad(\lambda I-S)v=0`}</Eq>
          <p>
            若括号内的矩阵可逆，等式两边同时左乘它的逆矩阵就只能得到 v = 0。因此先让它不可逆，即解{' '}
            <M>{t`\det(\lambda I-S)=0`}</M>。再把每个 λ 放回去找一个非零解。
          </p>
        </PrereqBox>
        <Prompt
          en="Given"
          zh="给定 3 行 2 列的矩阵 A，分别求两个方阵的特征值和对应的特征向量。注意乘法顺序。"
        >
          <Eq>{t`A=\begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix}`}</Eq>
          <p lang="en">
            compute the eigenvalues and eigenvectors of <M>A^TA</M> and <M>AA^T</M>.
          </p>
        </Prompt>
        <Prose>
          <p>
            <strong>1　先算小的。</strong> A 把两个数变成三个数。先用转置乘回去，就能在同一维度比较方向。令{' '}
            <M>S=A^TA</M>，两列分别自己点乘得到 5，交叉点乘得到 1。
          </p>
          <Eq>{t`S=\begin{bmatrix}2&0&1\\0&2&1\end{bmatrix}\begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix}=\begin{bmatrix}5&1\\1&5\end{bmatrix}`}</Eq>
          <p>
            <strong>2　算特征方程。</strong> λI 只有对角线上是 λ，其他格是 0。逐格减去 S，再用 Q1
            的交叉相乘相减。
          </p>
          <Eq>{t`\begin{aligned}
 \det\begin{bmatrix}\lambda-5&-1\\-1&\lambda-5\end{bmatrix}
 &=(\lambda-5)^2-1\\
 &=\lambda^2-10\lambda+24\\
 &=(\lambda-6)(\lambda-4)
 \end{aligned}`}</Eq>
          <p>
            乘积等于 0，任一括号为 0 即可。两个根从大到小写 6、4。加起来 10 等于对角线之和，乘起来 24
            等于行列式。
          </p>
        </Prose>
        <Casio title="二次多项式求根" page={107}>
          <p>
            主页 → 方程 → 多项式方程 → <M>ax^2+bx+c=0</M>。把 λ 当成屏幕上的 x，按从高次到常数的顺序输入{' '}
            <kbd>1</kbd>、<kbd>(−) 10</kbd>、<kbd>24</kbd>，每格按 EXE。再按 EXE 查看根，用 ▼ 看下一根。得到
            6、4 后还要配向量。
          </p>
        </Casio>
        <Prose>
          <p>
            <strong>3　代回去看两个数之间的关系。</strong> 令 <M>v=(x,y)^T</M>。当 λ 为 6，第一行是{' '}
            <M>x-y=0</M>，选 x = 1 得 y = 1。当 λ 为 4，第一行是 <M>-x-y=0</M>，选 x = 1 得 y =
            −1。两根长度都是 √2，分别除以 √2，后面可以直接用于 SVD。
          </p>
          <Eq>{t`v_1=\tfrac1{\sqrt2}(1,1)^T,\quad v_2=\tfrac1{\sqrt2}(1,-1)^T`}</Eq>
          <p>
            <strong>4　再算大的。</strong> 交换相乘顺序后是三阶方阵。
          </p>
          <Eq>{t`AA^T=\begin{bmatrix}4&0&2\\0&4&2\\2&2&2\end{bmatrix}`}</Eq>
          <p>
            已有 <M>{t`A^TAv_i=\lambda_i v_i`}</M>，两边左乘 A，可知 <M>{t`AA^T(Av_i)=\lambda_i(Av_i)`}</M>
            。所以前两根直接算 <M>Av_i</M> 再单位化，倍数仍是 6 和 4。
          </p>
          <Eq>{t`\begin{aligned}
 Av_1&=\tfrac1{\sqrt2}(2,2,2)^T,\quad \|Av_1\|=\sqrt6\\
 Av_2&=\tfrac1{\sqrt2}(2,-2,0)^T,\quad \|Av_2\|=2
 \end{aligned}`}</Eq>
          <p>
            第三根令 <M>A^Tu=0</M>，则 <M>AA^Tu=0</M>，特征值就是 0。解 <M>2x+z=2y+z=0</M>，取 x = y = 1，得到
            z = −2。三根互相垂直，已经找全三个方向。
          </p>
        </Prose>
        <Table
          head={['特征值 λ', '小矩阵的 v', '大矩阵的 u']}
          rows={[
            ['6', <M>{t`(1,1)^T/\sqrt2`}</M>, <M>{t`(1,1,1)^T/\sqrt3`}</M>],
            ['4', <M>{t`(1,-1)^T/\sqrt2`}</M>, <M>{t`(1,-1,0)^T/\sqrt2`}</M>],
            ['0', '无', <M>{t`(1,1,-2)^T/\sqrt6`}</M>],
          ]}
        />
        <Extra title="手算复核 · 三阶行列式按第一行展开">
          <p>第一行的中间项为 0，保留首项和末项。每次划去该元素的行与列，对剩下的二阶矩阵算行列式。</p>
          <Eq>{t`\begin{aligned}
 \det(\lambda I-AA^T)
 &=(\lambda-4)[(\lambda-4)(\lambda-2)-4]\\
 &\quad-4(\lambda-4)\\
 &=(\lambda-4)(\lambda^2-6\lambda)\\
 &=\lambda(\lambda-4)(\lambda-6)
 \end{aligned}`}</Eq>
          <p>
            第三根也可用叉积得到。<M>{t`(1,1,1)\times(1,-1,0)=(1,1,-2)`}</M>，再除以 √6。
          </p>
        </Extra>
        <Exam>
          <p>
            The characteristic polynomial of <M>A^TA</M> is <M>{t`(\lambda-6)(\lambda-4)`}</M>. Corresponding
            eigenvectors are <M>(1,1)^T</M> and <M>(1,-1)^T</M>.
          </p>
          <p>
            For <M>AA^T</M>, multiplying these vectors by A gives directions <M>(1,1,1)^T</M> and{' '}
            <M>(1,-1,0)^T</M> for 6 and 4. The remaining eigenvalue is 0 since <M>A^T(1,1,-2)^T=0</M>.
          </p>
        </Exam>
      </Part>
      <Part id="Q5(2)" points={2} title="奇异值只需要开平方" slide={['4.2', '24–26', 24]}>
        <PrereqBox title="Singular values · 沿各个方向的伸缩倍数">
          <p>
            A 作用在单位向量 <M>v_i</M> 上，长度变成 <M>{t`\sigma_i=\|Av_i\|`}</M>
            。这个长度的平方就是对应的特征值。开根号取非负值，再从大到小排。
          </p>
        </PrereqBox>
        <Prompt en="Compute the singular values of A." zh="求 A 的奇异值。使用第（1）问的结果。" />
        <Prose>
          <p>A 的尺寸为 3×2，取较小的维数 2，所以列出两个奇异值。多出来的零属于三阶矩阵的第三个特征值。</p>
        </Prose>
        <Exam>
          The eigenvalues of <M>A^TA</M> are 6 and 4. Hence <M>{t`\sigma_1=\sqrt6,\ \sigma_2=\sqrt4=2`}</M>.
        </Exam>
      </Part>
      <Part id="Q5(3)" points={8} title="把同一组结果写成两种 SVD" slide={['4.2', '24–28', 24]}>
        <PrereqBox title="先看形状，再按特征值顺序填列">
          <p>
            从右往左看。<M>V^T</M> 先把输入换到适合拉伸的方向，<M>{t`\Sigma`}</M> 负责缩放并调整维度，U
            把结果放到输出空间。两端的正交变换都保持长度。
          </p>
        </PrereqBox>
        <VisualFigure
          src="images/math/ch4_svd_geo.png"
          maxWidth={344}
          alt="单位圆经过坐标变换与伸缩成为椭圆"
          title="从单位圆看懂三个因子"
          caption="顺着箭头读。图中用 M 表示整体变换。实数矩阵的 V* 就是 Vᵀ。这里用平面示意，原题的输出有三维。"
        />
        <Prompt
          en={
            <>
              Write the SVD of A in two forms. Matrix form <M>{t`A=U\Sigma V^T`}</M>. Sum of rank-one matrices{' '}
              <M>{t`A=\sum_i \sigma_i u_i v_i^T`}</M>.
            </>
          }
          zh="给出完整矩阵乘积，以及两个秩一矩阵相加的展开式。两种都要写。"
        />
        <Prose>
          <p>
            <strong>矩阵形式。</strong> 用第（1）问表格里已经单位化的向量。U 按列放三根 u，V 按列放两根 v
            再转置。Σ 与 A 同尺寸，底部补一行零。
          </p>
          <Eq>{t`U=\begin{bmatrix}
 1/\sqrt3&1/\sqrt2&1/\sqrt6\\
 1/\sqrt3&-1/\sqrt2&1/\sqrt6\\
 1/\sqrt3&0&-2/\sqrt6
 \end{bmatrix}`}</Eq>
          <Eq>{t`\Sigma=\begin{bmatrix}\sqrt6&0\\0&2\\0&0\end{bmatrix},
 \quad V^T=\tfrac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}`}</Eq>
          <p>
            <strong>秩一矩阵相加。</strong> 每次取一根竖列 u 乘一根横行 <M>v^T</M>，得到 3×2
            的外积。再乘对应的奇异值。第一项外面的数 <M>{t`\sqrt6/(\sqrt3\sqrt2)=1`}</M>，第二项也是
            1。第三行奇异值全为零，不需要第三项。
          </p>
          <Eq>{t`\begin{bmatrix}1&1\\1&1\\1&1\end{bmatrix}+\begin{bmatrix}1&-1\\-1&1\\0&0\end{bmatrix}=\begin{bmatrix}2&0\\0&2\\1&1\end{bmatrix}`}</Eq>
          <p>
            换了某个 v 的正负号，对应的 u 也要一起变。用 <M>{t`u_i=Av_i/\sigma_i`}</M>{' '}
            配对，只用在非零奇异值上。
          </p>
        </Prose>
        <Extra title="逐项展开 · 检查外积和矩阵乘积">
          <Eq>{t`A = U \Sigma V^T = \begin{bmatrix}\frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}}\\[4pt] \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}}\\[4pt] \frac{1}{\sqrt{3}} & 0 & -\frac{2}{\sqrt{6}}\end{bmatrix}\begin{bmatrix}\sqrt{6} & 0\\[4pt] 0 & 2\\[4pt] 0 & 0\end{bmatrix}\begin{bmatrix}\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}}\\[4pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}}\end{bmatrix}`}</Eq>
          <Eq>{t`\sigma_1 u_1 v_1^T = \sqrt{6} \cdot \left(\frac{1}{\sqrt{3}}\begin{bmatrix}1\\ 1\\ 1\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & 1\end{bmatrix}\right) = \frac{\sqrt{6}}{\sqrt{6}}\begin{bmatrix}1 & 1\\ 1 & 1\\ 1 & 1\end{bmatrix} = \begin{bmatrix}1 & 1\\ 1 & 1\\ 1 & 1\end{bmatrix}`}</Eq>
          <Eq>{t`\sigma_2 u_2 v_2^T = 2 \cdot \left(\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -1\\ 0\end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix}1 & -1\end{bmatrix}\right) = \frac{2}{2}\begin{bmatrix}1 & -1\\ -1 & 1\\ 0 & 0\end{bmatrix} = \begin{bmatrix}1 & -1\\ -1 & 1\\ 0 & 0\end{bmatrix}`}</Eq>
          <Eq>{t`\sigma_1 u_1 v_1^T + \sigma_2 u_2 v_2^T = \begin{bmatrix}1 & 1\\ 1 & 1\\ 1 & 1\end{bmatrix} + \begin{bmatrix}1 & -1\\ -1 & 1\\ 0 & 0\end{bmatrix} = \begin{bmatrix}2 & 0\\ 0 & 2\\ 1 & 1\end{bmatrix} = A`}</Eq>
        </Extra>
        <Casio title="矩阵乘法验算 · 可选" page={121}>
          <p>
            主页 → 矩阵 → 工具 → MatA，设 3 行 2 列并确认。按行录入 2、0、0、2、1、1，每格按
            EXE。返回计算界面，目录 → 矩阵 → 矩阵计算 → 转置矩阵 (Trn)。用 <code>Trn(MatA)×MatA</code>{' '}
            查小矩阵，用 <code>MatA×Trn(MatA)</code> 查大矩阵。
          </p>
          <p>
            要核对整式，分别把 U、Σ、Vᵀ 存入 MatB、MatC、MatD，依次相乘应还原
            A。只有近似小数时允许末位舍入误差。
          </p>
        </Casio>
        <Exam>
          Using the unit vectors above, let <M>{t`U=[u_1\ u_2\ u_3]`}</M> and <M>{t`V=[v_1\ v_2]`}</M>. With
          the displayed rectangular diagonal matrix,
          <Eq>{t`A=U\Sigma V^T=\sqrt6\,u_1v_1^T+2u_2v_2^T.`}</Eq>
        </Exam>
      </Part>
      <Part id="Q5(4)" points={8} title="判断正定，区分谱分解和 SVD" slide={['4.2', '15', 15]}>
        <PrereqBox title="Positive definite · 检查全部特征值">
          <p>
            实对称矩阵的特征值全都严格大于 0 才是正定。若都非负但至少有一个
            0，它只满足半正定。先看题目让你判断哪个矩阵。
          </p>
        </PrereqBox>
        <Prompt
          en={
            <>
              Determine whether <M>A^TA</M> is positive definite. Provide its spectral decomposition, and
              briefly explain similarities and differences between spectral decomposition and SVD.
            </>
          }
          zh="判断 AᵀA 是否正定，给出它的谱分解，并简述谱分解和奇异值分解的相同点与不同点。"
        />
        <Prose>
          <p>
            看小矩阵。它对称，6 和 4 都大于零，所以正定。不要把大矩阵里的 0 也算进来。中间的 Λ 写特征值 6 和
            4，两端用同一组正交基。
          </p>
          <Eq>{t`A^TA=V\begin{bmatrix}6&0\\0&4\end{bmatrix}V^T=6v_1v_1^T+4v_2v_2^T`}</Eq>
          <Eq>{t`=\begin{bmatrix}3&3\\3&3\end{bmatrix}+\begin{bmatrix}2&-2\\-2&2\end{bmatrix}=\begin{bmatrix}5&1\\1&5\end{bmatrix}`}</Eq>
        </Prose>
        <CompareDuo
          leftLabel="谱分解 · Spectral decomposition"
          rightLabel="奇异值分解 · SVD"
          left={<p>这里针对实对称方阵。左右共用一组正交特征向量，中间的特征值允许负数。</p>}
          right={
            <p>
              也适用于长方形矩阵。左右可用不同的正交基，奇异值都非负。实对称正定矩阵可以取 U =
              V，让两种分解一致。
            </p>
          }
        />
        <Exam>
          Since <M>A^TA</M> is symmetric with eigenvalues 6 and 4, it is positive definite. Its spectral
          decomposition is <M>{t`V\operatorname{diag}(6,4)V^T`}</M>. Both decompositions use orthonormal
          vectors and diagonal factors. The real symmetric spectral decomposition uses one basis and permits
          signed eigenvalues. SVD allows rectangular matrices, two bases and nonnegative singular values.
        </Exam>
      </Part>
      <Part id="Q5(5)" points={12} title="应用简答，每个例子说清楚 SVD 做了什么" slide={['4.2', '29', 29]}>
        <PrereqBox title="从图像压缩理解保留主方向">
          <p>
            想象 Q5（3）的两项相加还原原图。只保留较大的奇异值及其配对向量，就能用更少的项近似原图。课件第 29
            页展示了保留不同数量的项时，图像细节怎样变化。
          </p>
        </PrereqBox>
        <Prompt
          en="Give at least three applications of SVD in robotics or artificial intelligence (briefly describe each)."
          zh="至少写出三个 SVD 在机器人或人工智能中的应用，并简短描述每一个。只列名称还不够。"
        />
        <Prose>
          <p>先选三个有把握的场景。每句写清楚处理什么、保留或检查什么、结果有什么用。</p>
        </Prose>
        <Table
          head={['场景', '一句话思路']}
          rows={[
            ['PCA 降维', '数据按行放样本，减去均值后，用前几个右奇异向量提取主要变化方向。'],
            ['图像压缩', '保留最大的 k 个奇异值及对应向量，用低秩近似保留主要结构。'],
            ['机械臂奇异位形', '查看雅可比矩阵的最小奇异值。它趋近 0 时，某些方向的运动会变得困难。'],
          ]}
        />
        <Exam>
          <p>
            1. PCA uses the leading right singular vectors of a centered data matrix to project samples onto
            fewer dimensions while retaining the most variance.
          </p>
          <p>
            2. Image compression stores the largest singular values and their vector pairs to approximate an
            image using fewer numbers.
          </p>
          <p>
            3. Robot control monitors the smallest singular value of the Jacobian to detect when the arm
            approaches a singular configuration.
          </p>
        </Exam>
        <Extra title="另两个可选应用 · 最小二乘与点云配准">
          <p>
            ①
            伪逆。用非零奇异值的倒数构造伪逆。遇到很小的奇异值时，可作截断以减轻噪声放大，但截断会改变原问题的解。
          </p>
          <p lang="en">
            SVD constructs the Moore–Penrose pseudoinverse to find a minimum-norm least-squares solution even
            when the data matrix is rank deficient.
          </p>
          <p>
            ② 点云配准。拿两帧激光雷达的对应点，先去中心，再对互协方差矩阵做
            SVD，修正反射后得到匹配两个点集的旋转。
          </p>
          <p lang="en">
            In point-cloud registration, SVD of the cross-covariance matrix helps recover the best-fitting
            rotation between matched point sets.
          </p>
        </Extra>
      </Part>
      <Recap
        q={5}
        question="本题的谱分解和 A 的 SVD，中间分别放哪两个数？"
        answers={[
          ['都放 6 和 4', '6 和 4 是 AᵀA 的特征值。A 的奇异值还要开平方。', false],
          ['谱分解放 6、4，SVD 放 √6、2', '正确。按同一顺序排列对应的左右向量，乘回去应当还原原矩阵。', true],
        ]}
      >
        <p>
          先从 2×2 的小矩阵找特征对，取平方根得到奇异值。大矩阵多一根零特征值方向。写 SVD 时核对
          3×3、3×2、2×2。简答若时间紧，可以独立完成第（5）问。
        </p>
      </Recap>
    </>
  );
}
