import { useState } from 'react';
import {
  Part,
  Prompt,
  Extra,
  Exam,
  Recap,
  SolveTwice,
  Diagram,
  Table,
  PrereqBox,
  Prose,
  Eq,
  M,
  t,
  Lecture,
} from './Lesson';

function RotationDemo() {
  const [deg, setDeg] = useState(90);
  const theta = (deg * Math.PI) / 180;
  const c = Math.cos(theta),
    s = Math.sin(theta);
  const fmt = (v: number) => String(Number(v.toFixed(3)));
  // In screen coordinates positive y points down. The world point (0,1) never moves.
  return (
    <figure className="qi-blog-prose rounded-2xl bg-card p-4 shade-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <strong className="text-sm">坐标轴转了，点在哪里？</strong>
        <output className="font-mono text-sm tabular-nums">{deg}°</output>
      </div>
      <div className="grid items-center gap-3 sm:grid-cols-[1.05fr_1fr]">
        <svg
          className="mx-auto w-full max-w-[320px] rounded-xl bg-[#f5f8fb]"
          viewBox="-145 -136 290 272"
          role="img"
          aria-label={`世界坐标固定为 (0,1)，坐标轴旋转 ${deg} 度，机器人读数 (${fmt(s)}, ${fmt(c)})`}
        >
          <defs>
            {['#245cba', '#087865'].map((fill, i) => (
              <marker
                key={fill}
                id={`hw1-tip-${i}`}
                markerUnits="userSpaceOnUse"
                markerWidth="10"
                markerHeight="10"
                refX="10"
                refY="5"
                orient="auto"
              >
                <path fill={fill} d="M0 0L10 5L0 10Z" />
              </marker>
            ))}
          </defs>
          <circle r="72" fill="none" stroke="#c3d1df" strokeDasharray="3 4" />
          <g stroke="#245cba" strokeWidth="2.4" markerEnd="url(#hw1-tip-0)">
            <path d="M-110 0H115" />
            <path d="M0 110V-115" />
          </g>
          <g fill="#245cba" fontSize="13">
            <text x="110" y="17">
              X
              <tspan dy="3" fontSize="10">
                W
              </tspan>
            </text>
            <text x="10" y="-110">
              Y
              <tspan dy="3" fontSize="10">
                W
              </tspan>
            </text>
          </g>
          <g transform={`rotate(${-deg})`}>
            <path
              d={`M${72 * s} 0V${-72 * c}H0`}
              fill="none"
              stroke="#c55b27"
              strokeDasharray="4 3"
              strokeWidth="1.6"
            />
            <g stroke="#087865" strokeWidth="3" markerEnd="url(#hw1-tip-1)">
              <path d="M0 0H92" />
              <path d="M0 0V-92" />
            </g>
          </g>
          {[
            [98 * c - 14 * s, -98 * s - 14 * c, 'X'],
            [-98 * s - 14 * c, -98 * c + 14 * s, 'Y'],
          ].map(([x, y, label]) => (
            <text
              key={label}
              textAnchor="middle"
              x={x}
              y={y}
              fill="#087865"
              fontSize="13"
              stroke="#f5f8fb"
              strokeWidth="3"
              paintOrder="stroke"
            >
              {label}
              <tspan fontSize="10" dy="3">
                R
              </tspan>
            </text>
          ))}
          <circle r="3" fill="#152e48" />
          <circle cy="-72" r="6" stroke="white" strokeWidth="2" fill="#c55b27" />
        </svg>
        <div className="flex flex-col gap-2.5 text-small leading-relaxed">
          <p>
            <strong>橙点</strong> 在原点正上方 1 个单位。拖动角度，观察绿色的机器人坐标轴。
          </p>
          <div className="flex justify-between gap-1 rounded-lg bg-(--qi-wash) p-2">
            <span>蓝 · 世界 W</span>
            <span className="font-mono">(0, 1)</span>
          </div>
          <div className="flex justify-between gap-1 rounded-lg bg-(--qi-wash) p-2">
            <span>绿 · 机器人 R</span>
            <span className="font-mono">
              ({fmt(s)}, {fmt(c)})
            </span>
          </div>
          <p className="text-muted-foreground">
            先选 0° 再选 90°。当机器人 X 轴朝上，橙点就在它的 X 正方向走一步的位置。
          </p>
        </div>
      </div>
      <input
        type="range"
        aria-label="机器人逆时针旋转角度"
        aria-valuetext={`${deg} 度`}
        className="mt-4 w-full cursor-pointer accent-(--qi-solid)"
        min={0}
        max={360}
        value={deg}
        onChange={(e) => setDeg(Number(e.target.value))}
      />
      <div className="mt-1 flex justify-between">
        {[0, 30, 90, 180, 270, 360].map((a) => (
          <button
            type="button"
            key={a}
            aria-pressed={deg === a}
            className="rounded-md p-1.5 font-mono text-xs hover:bg-(--qi-wash) aria-pressed:bg-(--qi-solid) aria-pressed:text-(--qi-solid-ink)"
            onClick={() => setDeg(a)}
          >
            {a}°
          </button>
        ))}
      </div>
    </figure>
  );
}

export function Q4() {
  return (
    <>
      <Part id="Q4(1)" points={10} title="坐标轴转了，坐标读数往哪边换？" slide={['2.1', '3', 3]}>
        <PrereqBox title="World frame 固定在地图上，robot frame 跟着机器人">
          <p>
            想象你正对着椅子，自己向左转
            90°。椅子还在房间原来的位置，现在却在你的右侧。课件图里的实线是原坐标轴，虚线是旋转后的坐标轴。这一问两套轴共用同一个原点。
          </p>
          <p>
            <M>X_R</M> 表示机器人的 X 轴。<M>[x]_R</M> 表示用这套轴读出的两个数。一个是方向，一个是位置读数。
          </p>
        </PrereqBox>
        <RotationDemo />
        <Prose>
          <p>
            <strong>怎么读 sin 和 cos？</strong> θ 读作 theta。把一根长度为 1 的箭头当作直角三角形的斜边，挨着
            θ 的直角边长 cos θ，正对 θ 的边长 sin θ（图中为锐角）。箭头长度为 L 时，两项都乘 L。
          </p>
        </Prose>
        <Diagram name="q4-two-angles" alt="两根单位轴旋转后在世界坐标中分别走了多少">
          左图从水平量角，右图从竖直量角。右图向左走 sin θ，所以水平坐标带负号。等价地，任意 (a,b) 逆时针转
          90° 就是 (−b,a)。
        </Diagram>
        <Extra title="90° 图解 · 为什么转轴和读数方向相反？">
          <Diagram name="same-point-90" alt="世界与机器人分别描述同一橙点">
            左边读作 (0, 1)，右边读作 (1, 0)。用旋转矩阵的第一列就能把右边的读数换回左边。
          </Diagram>
          <Eq>{t`\begin{aligned}
 P&=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}\\
 P^{-1}=P^T&=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}
 \end{aligned}`}</Eq>
        </Extra>
        <Extra title="查表 · 角度、弧度和反方向转换">
          <p>180° 等于 π 弧度。题目给 ° 就用 Degree，给 π 的倍数就用 Radian。顺时针旋转 θ 可以代入 −θ。</p>
          <Table
            head={['角度', '弧度', 'cos', 'sin']}
            rows={[
              ['0°', '0', '1', '0'],
              ['30°', 'π/6', '√3/2', '1/2'],
              ['45°', 'π/4', '√2/2', '√2/2'],
              ['60°', 'π/3', '1/2', '√3/2'],
              ['90°', 'π/2', '0', '1'],
              ['180°', 'π', '−1', '0'],
              ['270°', '3π/2', '0', '−1'],
              ['360°', '2π', '1', '0'],
            ]}
          />
          <p>
            两列的长度平方都是 <M>{t`\cos^2\theta+\sin^2\theta=1`}</M>，两列点积为 0。因此旋转矩阵正交。用 Q3
            的结论，反方向转换直接转置。
          </p>
        </Extra>
        <Prompt
          en={
            <>
              A mobile robot rotates by an angle <M>{t`\theta`}</M> relative to the world frame. Let{' '}
              <M>(X_W,Y_W)</M> denote the world frame and <M>(X_R,Y_R)</M> the robot frame. Find the
              change-of-basis matrix <M>P</M> such that
            </>
          }
          zh="机器人相对世界坐标系旋转 θ。W 表示世界坐标系，R 表示机器人坐标系。求从 R 到 W 的换基矩阵 P，用 θ 写出每一项。"
        >
          <Eq>{t`[x]_W=P[x]_R,\quad x\in\mathbb R^2`}</Eq>
          <p lang="en">Write P explicitly in terms of θ.</p>
        </Prompt>
        <Prose>
          <p>
            <strong>1　从右往左读等式。</strong> 原题图 1 中，传感器在 R 中记录障碍物的位置，用户需要地图上的
            W 坐标。所以输入是 R，输出是
            W。这里按数学惯例取逆时针为正。课件的暖身例题问“把原来的点换到新坐标系怎么读”，正好与这道题相反。
          </p>
          <p>
            <strong>2　把两根轴当作两个移动按钮。</strong> 机器人沿自己的 X 走 1
            步，地图上水平和竖直各走多少？再对 Y 问一次。把这两份世界坐标按列并排，得到 P。
          </p>
          <Eq>{t`[e_{X_R}]_W=\begin{bmatrix}\cos\theta\\\sin\theta\end{bmatrix},\quad
 [e_{Y_R}]_W=\begin{bmatrix}-\sin\theta\\\cos\theta\end{bmatrix}`}</Eq>
          <p>
            <strong>3　为什么右边乘的是机器人坐标？</strong> P
            的每列已经写着一步对应的世界位移。机器人读数告诉你每个按钮按几次。以 90° 为例，按 X 三次等于向上
            3，按 Y 两次等于向左 2。
          </p>
          <Eq>{t`\underbrace{\begin{bmatrix}0&-1\\1&0\end{bmatrix}}_{P}
 \underbrace{\begin{bmatrix}3\\2\end{bmatrix}}_{[x]_R}
 =3\begin{bmatrix}0\\1\end{bmatrix}+2\begin{bmatrix}-1\\0\end{bmatrix}
 =\underbrace{\begin{bmatrix}-2\\3\end{bmatrix}}_{[x]_W}`}</Eq>
          <p>
            反过来，固定地图上的点，换成机器人读数就用 <M>P^T</M>
            。转动坐标轴和读出同一个点的新坐标，角度符号相反。
          </p>
        </Prose>
        <Exam>
          The columns of P are the robot unit axes expressed in the world frame. The second axis is rotated
          90° counterclockwise from the first. Hence
          <Eq>{t`[x]_W=P[x]_R,\quad P=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}.`}</Eq>
        </Exam>
      </Part>
      <Part id="Q4(2)" points={10} title="角度不准时，怎样让三组读数尽量吻合？" slide={['3.2', '31–38', 35]}>
        <PrereqBox title="Least squares · 最小二乘法">
          <p>
            用同一把尺子量三次，结果可能略有不同。预测减实测叫残差（residual）。直接相加时 +5 和 −5
            会抵消，分别平方相加就得到 50。最佳拟合（best fit）要让这个总和尽量小。
          </p>
          <p>
            课件用 A 表示输入表，x 表示未知参数，b 表示实测列。若所有方程能同时成立就叫
            consistent。若不能，最小二乘法会找一组使预测最接近实测的参数。帽子在这里表示估计值。
          </p>
          <Eq>{t`\min_x\|Ax-b\|^2\quad\Longrightarrow\quad A^TA\hat x=A^Tb`}</Eq>
          <p>
            这叫正规方程（normal equations）。和 Q2 的投影一样，最近的点就是垂足。所有可能的预测组成 A
            的列空间，最佳预测 <M>{t`A\hat x`}</M> 与 b 的差垂直于 A 的每一列。
          </p>
        </PrereqBox>
        <Extra title="为什么要左乘 Aᵀ？">
          <p>
            三条观测估计两个参数，方程多于未知数，叫作超定（overdetermined）。如果测量有误差，可能没有精确解。最优残差要和
            A 的每一列做点积都等于 0，把这几个点积写成矩阵乘法，就是用 A 的转置左乘它。
          </p>
          <Eq>{t`A^T(A\hat x-b)=0\ \Rightarrow\ A^TA\hat x=A^Tb`}</Eq>
          <p>
            当 A 的列线性无关时，还可以写成 <M>{t`\hat x=(A^TA)^{-1}A^Tb`}</M>。计算时用方程组就能求解。
          </p>
        </Extra>
        <Diagram name="residuals-l3" alt="课件三个实测点和两条直线的残差比较">
          Lecture 3 Part 2 第 37–38 页。黑点是实测，橙线是竖直残差。左图精确经过两点，右图的总平方误差却更小。
        </Diagram>
        <Extra title="跟算课件例题 · 从矩阵乘法到计算器的六格">
          <p>
            课件第 37 页要我们解最小二乘问题，并求 b 在 A 的列空间上的投影。数据点为
            (1,0)、(2,1)、(3,3)，用直线 <M>y=c_0+c_1x</M> 拟合。截距前的系数都是 1。
          </p>
          <Eq>{t`A=\begin{bmatrix}1&1\\1&2\\1&3\end{bmatrix},\quad b=\begin{bmatrix}0\\1\\3\end{bmatrix}`}</Eq>
          <Diagram name="dotcell" alt="左边第一行点乘右边第二列，得到右上角 6">
            中间维数相同才能乘，外面两数决定结果尺寸。这里 2×3 乘 3×2 得 2×2。
          </Diagram>
          <Eq>{t`A^TA=\begin{bmatrix}3&6\\6&14\end{bmatrix},\quad A^Tb=\begin{bmatrix}0+1+3\\0+2+9\end{bmatrix}=\begin{bmatrix}4\\11\end{bmatrix}`}</Eq>
          <p>
            二元一次方程组按行输入 3、6、4 和 6、14、11。读出 <M>{t`\hat c_0=-5/3,\ \hat c_1=3/2`}</M>
            。乘回原矩阵，得到三个预测值。
          </p>
          <Eq>{t`A\hat x=(-1/6,4/3,17/6)^T`}</Eq>
          <p>
            分别减去 0、1、3，残差为 −1/6、1/3、−1/6。平方和等于
            1/6。注意作业给的输入已经有两列，题目没有截距项，无需再加一列 1。
          </p>
        </Extra>
        <Prompt
          en={
            <>
              Suppose θ is imprecise; instead, estimate a best-fit linear map from data. Given three
              correspondences <M>{t`(X_W,Y_W)\mapsto(X_R,Y_R)`}</M>
            </>
          }
          zh="角度 θ 不精确。根据三组世界坐标到机器人坐标的对应数据，假设下面的二维线性模型，建立并求解最小二乘问题，找到让三组残差平方和最小的 P。"
        >
          <Table
            head={[<M>X_W</M>, <M>Y_W</M>, <M>X_R</M>, <M>Y_R</M>]}
            rows={[
              [2, 3, 2, 2],
              [4, 5, 3, 5],
              [3, 2, 3, 1],
            ]}
          />
          <p lang="en">Assume a 2D linear transformation</p>
          <Eq>{t`\begin{bmatrix}X_R\\Y_R\end{bmatrix}=\underbrace{\begin{bmatrix}a&b\\c&d\end{bmatrix}}_{P}\begin{bmatrix}X_W\\Y_W\end{bmatrix}.`}</Eq>
          <p lang="en">
            Formulate and solve the least-squares problem to obtain P that minimizes the sum of squared
            residuals over the three pairs.
          </p>
        </Prompt>
        <Prose>
          <p>
            <strong>1　重新读 P。</strong> 输入变成 W，输出变成
            R。题目允许一般线性变换，四个数需要从数据估计，不能直接把第（1）问的旋转矩阵转置。按行展开得到两组互不混用的参数。
          </p>
          <Eq>{t`X_R\approx aX_W+bY_W,\qquad Y_R\approx cX_W+dY_W`}</Eq>
          <p>
            第一条记录给出 <M>2a+3b\approx 2</M> 和 <M>2c+3d\approx 2</M>
            。三条记录都要用。每条记录占一行，前两列做 A，后两列分开叫 <M>b_x,b_y</M>。
          </p>
          <Eq>{t`A=\begin{bmatrix}2&3\\4&5\\3&2\end{bmatrix},\quad b_x=\begin{bmatrix}2\\3\\3\end{bmatrix},\quad b_y=\begin{bmatrix}2\\5\\1\end{bmatrix}`}</Eq>
          <p>
            <strong>2　Formulate 要写目标。</strong> 两个方向各有三项误差，六项都平方后相加。记{' '}
            <M>p=(a,b)^T</M>，<M>q=(c,d)^T</M>。
          </p>
          <Eq>{t`\min_{p,q}\Big(\|Ap-b_x\|^2+\|Aq-b_y\|^2\Big)`}</Eq>
          <p>
            <strong>3　Solve 要列正规方程。</strong>{' '}
            两次的左边共用同一个矩阵。先转置，左边的行和右边的列对应相乘再相加。
          </p>
          <Eq>{t`A^T=\begin{bmatrix}2&4&3\\3&5&2\end{bmatrix}`}</Eq>
          <Eq>{t`A^TA=\begin{bmatrix}4+16+9&6+20+6\\6+20+6&9+25+4\end{bmatrix}=\begin{bmatrix}29&32\\32&38\end{bmatrix}`}</Eq>
          <Eq>{t`\begin{aligned}A^Tb_x&=\begin{bmatrix}4+12+9\\6+15+6\end{bmatrix}=\begin{bmatrix}25\\27\end{bmatrix}\\[3pt]
 A^Tb_y&=\begin{bmatrix}4+20+3\\6+25+2\end{bmatrix}=\begin{bmatrix}27\\33\end{bmatrix}\end{aligned}`}</Eq>
        </Prose>
        <Diagram name="q4-review" alt="世界坐标输入、两组正规方程和 P 的两行">
          上面是题目数据，下面才是计算器的输入。蓝色两列保持不变，绿色求第一行，橙色求第二行。
        </Diagram>
        <SolveTwice
          place="行"
          runs={[
            {
              label: '求 a、b',
              rows: [
                [29, 32, 25],
                [32, 38, 27],
              ],
              result: '43/39，−17/78',
            },
            {
              label: '求 c、d',
              rows: [
                [29, 32, 27],
                [32, 38, 33],
              ],
              result: '−5/13，31/26',
            },
          ]}
        />
        <Extra title="手算或矩阵模式复核 · 什么时候要转置？">
          <p>
            行列式 <M>{t`29\times38-32^2=78`}</M> 非零，可以直接求逆。用两列输出拼成
            Y，同时求两组系数。计算结果的每一列对应一个输出，所以要转置回题目指定的行排列。
          </p>
          <Eq>{t`\begin{aligned}\hat P^T&=(A^TA)^{-1}A^TY\\&=\frac1{78}\begin{bmatrix}38&-32\\-32&29\end{bmatrix}\begin{bmatrix}25&27\\27&33\end{bmatrix}\\&=\frac1{78}\begin{bmatrix}86&-30\\-17&93\end{bmatrix}\end{aligned}`}</Eq>
          <p>
            在「矩阵」应用，把 A、Y 分别存成 3×2 的 MatA、MatB。在「矩阵 → 矩阵计算」选「转置矩阵
            (Trn)」，分别核对 <code>Trn(MatA)×MatA</code> 和 <code>Trn(MatA)×MatB</code>。后者右上角是
            27。若记不住菜单，直接用上方的两次方程组。
          </p>
        </Extra>
        <Exam>
          <p>
            Let <M>p=(a,b)^T</M>, <M>q=(c,d)^T</M>. Stack the world points as rows of A and denote the robot
            coordinate columns by <M>b_x,b_y</M>. Minimize <M>{t`\|Ap-b_x\|^2+\|Aq-b_y\|^2`}</M>. The normal
            equations give
          </p>
          <Eq>{t`\begin{bmatrix}29&32\\32&38\end{bmatrix}[p\ q]=\begin{bmatrix}25&27\\27&33\end{bmatrix}.`}</Eq>
          <Eq>{t`\hat P=[p\ q]^T=\begin{bmatrix}43/39&-17/78\\-5/13&31/26\end{bmatrix}.`}</Eq>
        </Exam>
      </Part>
      <Recap
        q={4}
        question="给三组实测数据，要求 best-fit linear map。第一次解出的 (a,b) 放在哪？"
        answers={[
          ['第一行', '对。a 和 b 合起来只预测机器人 X 坐标。', true],
          ['第一列', 'Q1 的一次求解描述一根基向量，按列放。这里一次解出一个输出的两个系数，按行放。', false],
        ]}
      >
        <p>
          给角度，看等式右边的坐标系。两轴共原点、R 相对 W 逆时针转 θ，R 到 W
          的负号在右上，反过来在左下。给噪声数据就重读模型，先写残差平方和，再解两次方程组。
        </p>
        <p>
          开卷定位　
          <Lecture slide={['3.2', '35', 39]} /> 查公式，
          <Lecture slide={['3.2', '37–38', 41]} /> 查算例。
        </p>
      </Recap>
    </>
  );
}
