import {
  Part,
  Prompt,
  Extra,
  Exam,
  Recap,
  SolveTwice,
  Diagram,
  Casio,
  Table,
  PrereqBox,
  Prose,
  Eq,
  M,
  t,
} from './Lesson';

export function Q1() {
  return (
    <>
      <Part id="Q1(1)" points={5} title="三个箭头到了平面上，哪两个能当坐标轴？" slide={['2.1', '22', 25]}>
        <PrereqBox title="从读懂一列数字开始">
          <p>
            把向量想成箭头。若正方向依次是右、前、上，<M>(-4,3,0)^T</M> 就是左 4、前 3、上下不动。0
            也占一个位置，所以仍是三维向量，属于 <M>{t`\mathbb R^3`}</M>。右上角 T
            表示转置，这里把横排数字竖起来读。
          </p>
          <p>
            矩阵（matrix）像表格。横着一行叫 row，竖着一列叫 column。尺寸先行后列。<M>{t`2\times3`}</M>{' '}
            矩阵每行读入 3 个数，算出 1 个数，两行就给你 2 个数。
          </p>
          <p>
            基（basis）是一组可以唯一拼出所有向量的方向。二维平面要两根不共线的箭头。左和右只能在同一直线上走，无法向上移动。把两根箭头按列并排，算
            <strong>行列式</strong>，左上乘右下，再减右上乘左下。非零就能选，负数也可以。
          </p>
          <Eq>{t`\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc`}</Eq>
        </PrereqBox>
        <Prompt
          en={
            <>
              Let <M>E=(u_1,u_2,u_3)</M> be an ordered set in <M>{t`\mathbb R^3`}</M> and <M>F=(v_1,v_2)</M>{' '}
              an ordered set in <M>{t`\mathbb R^2`}</M>, where
            </>
          }
          zh={
            <>
              E 中有三个按顺序排列的三维向量，F 中有两个二维向量。用矩阵 B 表示的线性映射 L 逐个变换 E
              中的向量，从结果中选一组新基 G。
            </>
          }
        >
          <Eq>{t`u_1=\begin{bmatrix}-2\\0\\1\end{bmatrix},\;u_2=\begin{bmatrix}1\\1\\2\end{bmatrix},\;u_3=\begin{bmatrix}1\\-1\\1\end{bmatrix}`}</Eq>
          <Eq>{t`v_1=\begin{bmatrix}1\\1\end{bmatrix},\quad v_2=\begin{bmatrix}2\\-1\end{bmatrix}`}</Eq>
          <p lang="en">
            Consider the linear map <M>{t`L:\mathbb R^3\to\mathbb R^2`}</M> with matrix
          </p>
          <Eq>{t`B=\begin{bmatrix}1&1&0\\0&1&-1\end{bmatrix}`}</Eq>
          <p lang="en">
            so that <M>L(x)=Bx</M>. Use the linear transformation <M>L(x)</M> for E to generate a new basis G.
          </p>
        </Prompt>
        <Prose>
          <p>
            <strong>1　横着取一行，竖着取一列。</strong>把 <M>u_1</M> 放到 <M>x</M>{' '}
            的位置。右边的三个数不变，左边换到第二行再做一次。
          </p>
          <Eq>{t`\begin{aligned}g_1=Bu_1&=\begin{bmatrix}1(-2)+1(0)+0(1)\\0(-2)+1(0)+(-1)(1)\end{bmatrix}\\&=\begin{bmatrix}-2\\-1\end{bmatrix}\end{aligned}`}</Eq>
          <p>看清 B 的两行就能加快速度。上面算第一个数加第二个数，下面算第二个数减第三个数。</p>
          <Eq>{t`g_2=\begin{bmatrix}1+1\\1-2\end{bmatrix}=\begin{bmatrix}2\\-1\end{bmatrix},\quad g_3=\begin{bmatrix}1-1\\-1-1\end{bmatrix}=\begin{bmatrix}0\\-2\end{bmatrix}`}</Eq>
          <p>
            <strong>2　只挑两根，先试前两根。</strong>第一个结果左 2 下 1，第二个右 2 下
            1。把两根向量按列放好。
          </p>
          <Eq>{t`\begin{aligned}\det[g_1\ g_2]&=(-2)(-1)-2(-1)\\&=2-(-2)=4\ne0\end{aligned}`}</Eq>
          <p>
            <strong>第三个去哪了？</strong>左 2 再右 2 正好抵消，总共向下
            2。第三根已经能由前两根拼出来。若前两根行列式为 0，就改试第 1、3 根或第 2、3 根。三组都为 0
            才说明这些像向量无法张成整个平面。
          </p>
        </Prose>
        <Diagram name="basis" alt="向量加法与第三根箭头">
          从 O 沿蓝色箭头走，再沿绿色虚线走。终点和橙色箭头相同，所以 <M>g_3=g_1+g_2</M>。
        </Diagram>
        <Extra title="计算器验算 · 一次算出三个结果">
          <p>
            fx-999CN CW II 主页 → 矩阵 → 工具，选择 MatA，设 2 行 3 列，确认后按行输入 B，每格按
            EXE。回到计算界面，再用工具把三个输入按列放入 3×3 的 MatB。
          </p>
          <Eq>{t`\mathrm{MatB}=\begin{bmatrix}-2&1&1\\0&1&-1\\1&2&1\end{bmatrix}`}</Eq>
          <p>
            从「目录 → 矩阵」分别调出两个变量，中间按乘号。MatA × MatB 的三列依次是三个结果。换基时，可将 V
            存入 MatC，计算 <M>{t`\mathrm{MatC}^{-1}\mathrm{MatA}\mathrm{MatB}`}</M>，取前两列验算。
          </p>
        </Extra>
        <Exam>
          <p>
            Applying B gives <M>g_1=(-2,-1)^T</M>, <M>g_2=(2,-1)^T</M> and <M>g_3=(0,-2)^T</M>. Since{' '}
            <M>{t`\det[g_1\ g_2]=4\ne0`}</M>, the first two vectors are linearly independent and form a basis{' '}
            <M>G=(g_1,g_2)</M> of <M>{t`\mathbb R^2`}</M>. Also, <M>g_3=g_1+g_2</M>.
          </p>
        </Exam>
      </Part>
      <Part id="Q1(2)" points={5} title="换基时，谁是工具，谁是目标？" slide={['2.2', '3', 2]}>
        <PrereqBox title="with respect to F · 用 F 表示">
          <p>
            把 <M>v_1,v_2</M> 想成两个移动按钮。<M>[g]_F</M>{' '}
            记录两个按钮分别要按几次，负数表示反方向，分数表示只走一部分。先写出“按几次”的方程。
          </p>
          <Eq>{t`g=av_1+bv_2\quad\Longleftrightarrow\quad [g]_F=\begin{bmatrix}a\\b\end{bmatrix}`}</Eq>
        </PrereqBox>
        <Prompt
          en="Find the matrix representation of G with respect to F."
          zh="用 F 这组基分别表示 G 的两个向量，把得到的坐标按原顺序放成两列。"
        />
        <Prose>
          <p>
            <strong>沿用刚才选的 G。</strong> 把 F 的两个按钮写成矩阵 V。每次输入的目标是 G 的一列。这里的{' '}
            <M>[G]_F</M> 是两个坐标列的简写，直接写 GF 通常表示矩阵乘积。
          </p>
          <Eq>{t`V=\begin{bmatrix}1&2\\1&-1\end{bmatrix},\qquad V[G]_F=\begin{bmatrix}-2&2\\-1&-1\end{bmatrix}`}</Eq>
          <p>
            第一列的目标是 <M>(-2,-1)^T</M>。上面一行读作 <M>1a+2b=-2</M>，下面一行读作 <M>1a-1b=-1</M>
            。第二次保持左边不动，换成 <M>g_2</M>。
          </p>
          <Eq>{t`\begin{cases}a+2b=-2\\a-b=-1\end{cases}\qquad\begin{cases}c+2d=2\\c-d=-1\end{cases}`}</Eq>
        </Prose>
        <SolveTwice
          place="列"
          runs={[
            {
              label: '目标 g₁',
              rows: [
                [1, 2, -2],
                [1, -1, -1],
              ],
              result: 'x = −4/3，y = −1/3',
            },
            {
              label: '目标 g₂',
              rows: [
                [1, 2, 2],
                [1, -1, -1],
              ],
              result: 'x = 0，y = 1',
            },
          ]}
        />
        <Prose>
          <p>
            <strong>为什么第二列是 (0, 1)？</strong> 目标 <M>g_2</M> 正好就是第二个按钮 <M>v_2</M>
            。第一个按钮用 0 次，第二个用 1 次。拿 V 乘回去就能看到原来的 (2, −1)。
          </p>
        </Prose>
        <Extra title="手算备选 · 求逆矩阵，顺便验证第三根箭头">
          <p>二阶逆矩阵把主对角的数字交换，另外两个变号，再除以行列式。这里行列式是 −3。</p>
          <Eq>{t`V^{-1}=\frac1{-3}\begin{bmatrix}-1&-2\\-1&1\end{bmatrix}=\frac13\begin{bmatrix}1&2\\1&-1\end{bmatrix}`}</Eq>
          <Eq>{t`[g_1]_F=V^{-1}g_1=\tfrac13\begin{bmatrix}-2-2\\-2+1\end{bmatrix}`}</Eq>
          <Eq>{t`[g_3]_F=[g_1]_F+[g_2]_F=\begin{bmatrix}-4/3\\2/3\end{bmatrix}`}</Eq>
          <p>最后这一列用来验算。已选的 G 只有两个向量，所以答案中没有第三列。</p>
        </Extra>
        <Exam>
          <p>
            Let <M>{t`V=[v_1\ v_2]`}</M>. Solving <M>V[g_i]_F=g_i</M> for <M>i=1,2</M> gives
          </p>
          <Eq>{t`[I]_{F\leftarrow G}=\big[[g_1]_F\ [g_2]_F\big]=\begin{bmatrix}-4/3&0\\-1/3&1\end{bmatrix}.`}</Eq>
        </Exam>
      </Part>
      <Recap
        q={1}
        question="若换成 F with respect to G，计算器每次保持不变的前两列放谁？"
        answers={[
          ['放 G 的两列', '对。with respect to 后面给出参照基，目标改为 F 的各列。', true],
          ['放 F 的两列', '再看关键词后面的 G。每次要用 G 拼出 F 中的一根向量。', false],
        ]}
      >
        <p>
          Generate a basis 先算所有像向量，再挑两根使行列式非零。With respect to F 就用 F
          做系数矩阵。换了基向量的顺序，后面的列也要跟着换。
        </p>
      </Recap>
    </>
  );
}

const uv = <M>{t`u=(a,3,-b)^T,\ v=(a,1,b)^T`}</M>;

export function Q2() {
  return (
    <>
      <Part id="Q2(1)" points={5} title="用垂直条件找出 a 和 b" slide={['3.1', '19', 19]}>
        <PrereqBox title="Orthogonal · 垂直时点积为零">
          <p>
            点积（dot product）把两个向量同位置的数字相乘，最后相加，得到一个数。例如{' '}
            <M>{t`(1,2)\cdot(2,-1)=2-2=0`}</M>。两个非零箭头的点积是 0，表示夹角是
            90°。零向量也与所有向量正交。
          </p>
          <p>
            Q1 选基看行列式<strong>不为零</strong>。这里看点积<strong>等于零</strong>。两个条件不要记反。
          </p>
        </PrereqBox>
        <Prompt
          en={
            <>
              Let {uv}. Find scalars <M>a,b</M> such that <M>u</M> and <M>v</M> are orthogonal and{' '}
              <M>a=b+1</M>.
            </>
          }
          zh={<>已知 {uv}。求两个数 a 和 b，使这两个向量正交，同时满足 a 比 b 大 1。</>}
        />
        <Prose>
          <p>
            <strong>先列式，再替换。</strong>第三个数是 −b，乘以 b 得到负的平方。用括号把整个 b+1 放进 a
            的位置。
          </p>
          <Eq>{t`\begin{aligned}u\cdot v&=a\cdot a+3\cdot1+(-b)b\\&=a^2+3-b^2=0\\&\Rightarrow (b+1)^2+3-b^2=0\end{aligned}`}</Eq>
          <p>平方就是两个括号相乘。第一个括号里的 b 和 1 都要分别乘第二个括号的两项。中间两项加起来是 2b。</p>
          <Eq>{t`(b+1)^2=b^2+b+b+1=b^2+2b+1`}</Eq>
          <p>正负两个平方抵消，常数 1 加 3 得 4。等号两边减 4，再除以 2。</p>
          <Eq>{t`2b+4=0\ \Rightarrow\ 2b=-4\ \Rightarrow\ b=-2,\quad a=-2+1=-1`}</Eq>
          <p>
            代回去检查。<M>{t`(-1,3,2)\cdot(-1,1,-2)=1+3-4=0`}</M>。
          </p>
        </Prose>
        <Casio title="只剩一个未知数 · 求解方程" page={110}>
          <p>主页 → 方程 → 求解方程。用 x 代替 b，输入左边即可，计算器默认右边为 0。</p>
          <p>
            <kbd>(</kbd> <kbd>x</kbd> <kbd>+</kbd> <kbd>1</kbd> <kbd>)</kbd> <kbd>x²</kbd> <kbd>+</kbd>{' '}
            <kbd>3</kbd> <kbd>−</kbd> <kbd>x</kbd> <kbd>x²</kbd>
          </p>
          <p>
            按 EXE，选 x 并按 OK。初始值输入 0 → EXE → 执行 → EXE。读到 x = −2 就是 b = −2。L−R 为 0
            表示方程左右相等。这里的减法用普通减号，变量 x 与乘号 × 分开看。
          </p>
        </Casio>
        <Exam>
          Since <M>{t`u\perp v`}</M>, <M>a^2+3-b^2=0</M>. Substituting <M>a=b+1</M> gives <M>2b+4=0</M>.
          Therefore <M>b=-2</M> and <M>a=-1</M>.
        </Exam>
      </Part>
      <Part id="Q2(2)" points={5} title="投影到谁，就乘回谁" slide={['3.2', '4–6', 4]}>
        <PrereqBox title="Orthogonal projection · 沿垂线找影子">
          <p>
            想象给一个零件画正投影视图。从 u 的尖端垂直落到 v 所在的直线，原点到垂足就是投影。垂足也是直线上离
            u 的尖端最近的点。看 <strong>onto 后面</strong>的非零向量。
          </p>
          <Eq>{t`\operatorname{proj}_v u=\frac{u\cdot v}{v\cdot v}\,v,\qquad v\cdot v=\|v\|^2`}</Eq>
          <p>
            课件中的 <M>{t`\langle u,v\rangle`}</M> 在欧氏空间这里就是点积。分数给出倍数，乘回 v 才得到向量。
          </p>
        </PrereqBox>
        <Diagram name="shadow" alt="从 u 向 v 所在的直线作垂线">
          蓝色是原向量，橙线与投影方向垂直。这组数据的绿色投影恰好等于 v。
        </Diagram>
        <Prompt
          en="For a = 3, b = 1, compute the orthogonal projection of u onto v."
          zh={<>沿用 {uv}，重新代入 3 和 1，求 u 在 v 上的正交投影。</>}
        />
        <Prose>
          <p>
            <strong>重置参数。</strong> 这里 <M>u=(3,3,-1)^T</M>，<M>v=(3,1,1)^T</M>。上面两个向量互乘，下面 v
            自己乘自己。
          </p>
          <Eq>{t`\begin{aligned}u\cdot v&=3(3)+3(1)+(-1)(1)=11\\v\cdot v&=3^2+1^2+1^2=11\end{aligned}`}</Eq>
          <p>
            分数等于 1。课件第 5 页的例题得到 <M>10/5=2</M>，所以每一项乘 2。本题每一项乘 1。
          </p>
          <Eq>{t`\frac{11}{11}\begin{bmatrix}3\\1\\1\end{bmatrix}=\begin{bmatrix}3\\1\\1\end{bmatrix}`}</Eq>
          <p>
            验算垂线。剩下的 <M>u-v=(0,2,-2)^T</M> 与 v 点积是 <M>0+2-2=0</M>。
          </p>
        </Prose>
        <Exam>
          Since <M>{t`u\cdot v=v\cdot v=11`}</M>, the projection is{' '}
          <M>{t`\operatorname{proj}_v u=(11/11)v=(3,1,1)^T`}</M>.
        </Exam>
      </Part>
      <Part id="Q2(3)" points={5} title="保持方向，把长度调成 1" slide={['3.1', '9–11', 9]}>
        <PrereqBox title="Unit vector · 单位向量">
          <p>
            范数（norm）在这里就是长度。每项平方、相加、开根号。长度不会是负数。单位化（normalization）把非零向量每一项除以自己的长度，结果常用小帽子标记。
          </p>
          <Eq>{t`\|u\|=\sqrt{u_1^2+u_2^2+u_3^2},\qquad \hat u=u/\|u\|`}</Eq>
        </PrereqBox>
        <Diagram name="unit" alt="单位化前后箭头在同一条射线上">
          从同一个原点出发，蓝色箭头长 √14，绿色箭头长 1。
        </Diagram>
        <Prompt
          en="For a = 2, b = 1, find the unit vectors along u and v."
          zh={<>把 2 和 1 代入 {uv}，分别求与 u、v 同方向的单位向量。</>}
        />
        <Prose>
          <p>
            这次 <M>u=(2,3,-1)^T</M>，<M>v=(2,1,1)^T</M>。负数平方要把负号括进去，<M>(-1)^2=1</M>。
          </p>
          <Eq>{t`\begin{aligned}\|u\|&=\sqrt{4+9+1}=\sqrt{14}\\\|v\|&=\sqrt{4+1+1}=\sqrt6\end{aligned}`}</Eq>
          <p>把分母提到列向量外，代表每个数都除以它。两根箭头长度不同，分母也不同。</p>
        </Prose>
        <Extra title="计算器验算 · 数量积和单位向量">
          <p>
            主页 → 向量 → 工具 → VctA，选择「维数 → 3 维」，确认后按行输入，每格按
            EXE。用同样的方法把第二个向量存入 VctB。
          </p>
          <p>
            检查第（2）问，用 (3, 3, −1) 和 (3, 1, 1)。在「目录 → 向量」选 VctA，插入「向量计算 → 数量积
            (•)」，再选 VctB 并按 EXE，应为 11。
          </p>
          <p>
            检查第（3）问，先改成 (2, 3, −1) 和 (2, 1, 1)。选「向量计算 → 单位向量 (UnitV)」并填入 VctA 或
            VctB。参见 fx-999CN CW II 中文说明书第 128–133 页。
          </p>
        </Extra>
        <Exam>
          Dividing each vector by its Euclidean norm gives
          <Eq>{t`\hat u=\frac1{\sqrt{14}}\begin{bmatrix}2\\3\\-1\end{bmatrix},\quad \hat v=\frac1{\sqrt6}\begin{bmatrix}2\\1\\1\end{bmatrix}.`}</Eq>
        </Exam>
      </Part>
      <Recap
        q={2}
        question="若题目改成 projection of v onto u，分母放哪一项？"
        answers={[
          ['v · v', '读到 onto 时再确认一次，后面的 u 才是投影方向。', false],
          ['u · u', '对。分母用目标向量自己点乘，最后还要乘回 u。', true],
        ]}
      >
        <p>
          Orthogonal 写点积等于 0。Projection 求倍数再乘回方向向量。Unit vector
          各除各的长度。每次先检查题目有没有给新的 a、b。
        </p>
      </Recap>
    </>
  );
}

const basis = (
  <Eq>{t`\begin{aligned}
u_1&=\tfrac13(2,1,2)^T\\
u_2&=\tfrac1{\sqrt2}(1,0,-1)^T\\
u_3&=\tfrac1{3\sqrt2}(1,-4,1)^T
\end{aligned}`}</Eq>
);
export function Q3() {
  return (
    <>
      <Part id="Q3(1)" points={5} title="验证标准正交基，检查三个 1 和三个 0" slide={['3.2', '7', 8]}>
        <PrereqBox title="Orthogonal 与 orthonormal 差在哪？">
          <p>
            两两垂直叫正交。再要求每一根都长 1，就叫标准正交。三维空间里有三根这样的箭头，就能组成一组基。
          </p>
        </PrereqBox>
        <Diagram name="ortho-pair" alt="两根垂直向量与两根标准正交向量的区别">
          左图的蓝箭头长 2，所以只满足正交。右图的两根箭头长度都是 1。三维时每一对都要检查。
        </Diagram>
        <Prompt en={<>Let</>} zh="给出三个三维向量，证明它们是三维空间的标准正交基。">
          <Eq>{t`u_1=\begin{bmatrix}2/3\\1/3\\2/3\end{bmatrix},\quad
 u_2=\begin{bmatrix}1/\sqrt2\\0\\-1/\sqrt2\end{bmatrix},\quad
 u_3=\begin{bmatrix}\frac{1}{3\sqrt2}\\[3pt]\frac{-4}{3\sqrt2}\\[3pt]\frac{1}{3\sqrt2}\end{bmatrix}`}</Eq>
          <p lang="en">
            Show that <M>{t`\{u_1,u_2,u_3\}`}</M> is an orthonormal basis of <M>{t`\mathbb R^3`}</M>.
          </p>
        </Prompt>
        <Prose>
          <p>先把每一列共同的分母提到外面。第二列中间的 0 除以 √2 还是 0。</p>
          {basis}
          <p>
            <strong>提出公因数会改变向量吗？</strong> <M>{t`(2/3,1/3,2/3)^T=\tfrac13(2,1,2)^T`}</M>
            ，乘回去数字完全相同。单位化则是除以模长。这三根本来就长 1，所以 <M>{t`\hat u_i=u_i`}</M>。
          </p>
          <p>
            <strong>先验长度。</strong> 长度非负，验证平方等于 1
            就够了。分数平方时，分子分母都平方。第三个分母算成 <M>{t`(3\sqrt2)^2=9\times2=18`}</M>。
          </p>
          <Eq>{t`\begin{aligned}
 \|u_1\|^2&=(4+1+4)/9=1\\
 \|u_2\|^2&=(1+0+1)/2=1\\
 \|u_3\|^2&=(1+16+1)/18=1
 \end{aligned}`}</Eq>
          <p>
            <strong>再验方向。</strong> 保留分母，先算整数部分。不同向量两两配对，交换顺序会得到相同点积。
          </p>
          <Eq>{t`\begin{aligned}
 u_1\cdot u_2&=(2+0-2)/(3\sqrt2)=0\\
 u_1\cdot u_3&=(2-4+2)/(9\sqrt2)=0\\
 u_2\cdot u_3&=(1+0-1)/6=0
 \end{aligned}`}</Eq>
        </Prose>
        <Exam>
          Each vector has norm 1 and all three pairwise dot products are zero. The three vectors are linearly
          independent, so they form an orthonormal basis of <M>{t`\mathbb R^3`}</M>.
        </Exam>
      </Part>
      <Part id="Q3(2)" points={5} title="点积算完，x 去了哪里？" slide={['3.2', '10', 12]}>
        <PrereqBox title="Linear combination · 几根箭头分别用多少次">
          <p>
            Q1 用普通基时需要解方程组。这里上一问证明了标准正交，直接点积就能得到系数。把{' '}
            <M>x=au_1+bu_2+cu_3</M> 两边都与第一根做点积，另外两根的贡献正好为零。
          </p>
          <Eq>{t`x\cdot u_1=a(1)+b(0)+c(0)=a`}</Eq>
          <p>轮流换成第二、三根就得 b、c。若基只是正交，长度不为 1，还要把点积除以相应基向量的长度平方。</p>
        </PrereqBox>
        <Prompt
          en={
            <>
              Let <M>x=(1,2,3)^T</M>. Express <M>x</M> as a linear combination of <M>{t`\{u_1,u_2,u_3\}`}</M>{' '}
              and compute its Euclidean norm <M>{t`\|x\|`}</M>.
            </>
          }
          zh="用上一问的三个基向量线性组合出 x，再算 x 的欧几里得长度。"
        />
        <Prose>
          <p>
            <strong>把 x 的三个数带进每一次点积。</strong> 第一行的 1、2、3 来自 x，2、1、2
            来自第一根箭头。外面的分母也算进去。
          </p>
          <Eq>{t`\begin{aligned}
 a&=x\cdot u_1=\frac{1(2)+2(1)+3(2)}{3}=\frac{10}3\\
 b&=x\cdot u_2=\frac{1(1)+2(0)+3(-1)}{\sqrt2}=-\sqrt2\\
 c&=x\cdot u_3=\frac{1(1)+2(-4)+3(1)}{3\sqrt2}=\frac{-4}{3\sqrt2}
 \end{aligned}`}</Eq>
          <p>
            每次点积都把两个箭头算成一个数。x 已经用过了，无需再乘一次。同一组 a、b、c
            可以写成两种答案，按题目动词决定。
          </p>
        </Prose>
        <Table
          head={['题目问什么', '写什么']}
          rows={[
            ['Linear combination', <M>x=au_1+bu_2+cu_3</M>],
            ['Coordinate representation', <M>{t`[x]_B=(a,b,c)^T`}</M>],
          ]}
        />
        <Prose>
          <p>如果考题改问坐标，把三个系数原样竖着排。两种写法用的是同一组数，三个数各有各的值。</p>
          <Eq>{t`[x]_B=\begin{bmatrix}x\cdot u_1\\x\cdot u_2\\x\cdot u_3\end{bmatrix}=\begin{bmatrix}10/3\\-\sqrt2\\-4/(3\sqrt2)\end{bmatrix}`}</Eq>
          <p>原题还要算长度。直接用原向量的三个数，逐个平方后相加，再开根号。</p>
          <Eq>{t`\|x\|=\sqrt{1^2+2^2+3^2}=\sqrt{1+4+9}=\sqrt{14}`}</Eq>
        </Prose>
        <Extra title="代回去验算 · 能否拼回原来的 x？">
          <p>
            把每个系数乘回对应的基向量。例如第一项的 10/3 乘上向量外的 1/3 得到
            10/9。三列相加应该正好回到原来的 1、2、3。
          </p>
          <Eq>{t`\begin{aligned}au_1+bu_2+cu_3
 &=\tfrac{10}9\begin{bmatrix}2\\1\\2\end{bmatrix}-\begin{bmatrix}1\\0\\-1\end{bmatrix}-\tfrac29\begin{bmatrix}1\\-4\\1\end{bmatrix}\\[4pt]
 &=\tfrac19\begin{bmatrix}20-9-2\\10+0+8\\20+9-2\end{bmatrix}=\begin{bmatrix}1\\2\\3\end{bmatrix}
 \end{aligned}`}</Eq>
        </Extra>
        <Extra title="长度交叉检查 · 帕塞瓦尔等式">
          <p>标准正交基下，各坐标平方和应与原来一样。平方会消掉正负号，所以还要回看点积的符号。</p>
          <Eq>{t`a^2+b^2+c^2=\frac{100}9+2+\frac{16}{18}=14`}</Eq>
        </Extra>
        <Exam>
          Taking dot products with the orthonormal basis vectors gives
          <Eq>{t`x=\tfrac{10}{3}u_1-\sqrt2\,u_2-\tfrac{4}{3\sqrt2}u_3.`}</Eq>
          The Euclidean norm is <M>{t`\|x\|=\sqrt{1+4+9}=\sqrt{14}`}</M>.
        </Exam>
      </Part>
      <Part id="Q3(3)" points={5} title="把六个验证结果放回矩阵" slide={['4.1', '28', 28]}>
        <PrereqBox title="Transpose、identity 与 inverse">
          <p>
            转置把第 1 行换成第 1 列，依此类推。单位矩阵 I 只有主对角线为
            1，乘上它向量不变。逆矩阵能撤销原操作，就像旋转 30° 后再转回去。
          </p>
          <Eq>{t`\begin{bmatrix}1&2\\3&4\end{bmatrix}^{T}=\begin{bmatrix}1&3\\2&4\end{bmatrix},\quad Q^{-1}Q=I`}</Eq>
          <p>
            方阵满足 <M>Q^TQ=I</M> 才叫正交矩阵。此时转置恰好可以撤销原变换。
          </p>
        </PrereqBox>
        <Prompt
          en={
            <>
              Let <M>{t`Q=[u_1\ u_2\ u_3]`}</M>. Show that <M>Q</M> is orthogonal and hence{' '}
              <M>{t`Q^{-1}=Q^T`}</M>.
            </>
          }
          zh="把三个向量依次放成 Q 的三列。证明 Q 正交，由此推出逆矩阵等于转置。"
        />
        <Prose>
          <p>
            转置后，左边的第 i 行就是原来的第 i 根向量横放。它和右边第 j
            列相乘得到一个点积。对角线是自己乘自己，其他位置是不同向量互乘。
          </p>
          <Eq>{t`Q^TQ=\begin{bmatrix}
 u_1^Tu_1&u_1^Tu_2&u_1^Tu_3\\
 u_2^Tu_1&u_2^Tu_2&u_2^Tu_3\\
 u_3^Tu_1&u_3^Tu_2&u_3^Tu_3
 \end{bmatrix}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}`}</Eq>
          <p>
            例如右上角是第 1 根与第 3 根的点积，左下角是同一对交换顺序。第（1）问的三个 0 就填满了六个位置。
          </p>
        </Prose>
        <Extra title="对照原题的数字写出转置">
          <Eq>{t`Q^{-1}=Q^T=\begin{bmatrix}
 2/3&1/3&2/3\\
 1/\sqrt2&0&-1/\sqrt2\\
 1/(3\sqrt2)&-4/(3\sqrt2)&1/(3\sqrt2)
 \end{bmatrix}`}</Eq>
        </Extra>
        <Exam>
          The columns of Q are orthonormal by part (1). Thus <M>{t`Q^TQ=[u_i^Tu_j]_{ij}=I_3`}</M>. Since Q is
          square, it is orthogonal and <M>{t`Q^{-1}=Q^T`}</M>.
        </Exam>
      </Part>
      <Recap
        q={3}
        question="把 u₁ 换成 2u₁，其他两根保持不变。新的 QᵀQ 左上角是多少？"
        answers={[
          ['1', '它仍垂直于另外两根，但长度已经改变。', false],
          ['2', '2 是长度。这里算的是自己和自己的点积。', false],
          ['4', '对。长度平方为 4，所以新矩阵不再是正交矩阵。', true],
        ]}
      >
        <p>
          Show that
          先交代验证过程。三根单位向量两两正交，就能用点积直接读系数。按列组成方阵后，转置就等于逆。三个小问共用同一组点积。
        </p>
      </Recap>
    </>
  );
}
