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
  StandardDhArmDemo,
  TransformComposeDemo,
} from '@/src/components/demos/Chapter5Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch5-intro', num: '01–02', title: '构型自由度与旋转矩阵', role: 'SO(3) 姿态基础' },
  { id: 'ch5-orient', num: '03–04', title: '欧拉角、四元数与 SE(3)', role: '姿态与齐次变换' },
  { id: 'ch5-dh', num: '05', title: '标准 DH（SDH）建系法', role: '6 步连杆参数化' },
  { id: 'ch5-examples', num: '06', title: '经典机械臂正运动学', role: '2R / RPP / SCARA' },
];

const TOC: TocHeading[] = [
  { id: 'ch5-intro', num: '01', title: '运动学全景：机械臂构型、自由度与位姿' },
  { id: 'ch5-rot', num: '02', title: '旋转矩阵 SO(3)：三轴模板与左乘/右乘铁律' },
  { id: 'ch5-orient', num: '03', title: 'Z-Y-X 欧拉角、万向锁、轴角 Rodrigues 与四元数' },
  { id: 'ch5-se3', num: '04', title: '齐次变换 SE(3)：闭式求逆与链式连乘' },
  { id: 'ch5-dh', num: '05', title: '标准 DH 参数法（SDH）建系铁律与必抄模板' },
  { id: 'ch5-examples', num: '06', title: '课件经典机械臂正运动学逐行精解（2R / RPP / SCARA）' },
];

export function Chapter5Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 05 · LECTURE 5"
      title="机器人刚体位姿、齐次变换与标准 DH 正运动学"
      subtitle="零基础完全自洽版：在讲 SO(3)、四元数和标准 DH 之前，先用右手定则、90° 具体数字例子、三角恒等式与复数旋转桥接以及三维异面直线公垂线把几何直觉彻底补齐；随后打通旋转矩阵、齐次变换与标准 DH 建系，逐行精解 2R、圆柱 RPP 与 SCARA 三台经典机械臂。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 5 part 1-Robot Kinematics(1)', label: 'Lecture 5 Part 1' },
        { id: 'Lecture 5 part 2-More Forward Kinematics', label: 'Lecture 5 Part 2' },
      ]}
      prevChapter={{ route: 'blog-ch4', label: '第 4 章 · 矩阵分解与 SVD' }}
      nextChapter={{ route: 'blog-ch6', label: '第 6 章 · 逆运动学与雅可比' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch5-intro"
        num="01"
        title="运动学全景：机械臂构型、自由度与刚体位姿"
        bridge="前 4 章已备齐向量空间、正交投影与矩阵分解工具。本章正式进入三维机器人学，第一步是建立描述机械臂结构与自由度的统一语言。"
      >
        <CompareDuo
          leftLabel="正运动学（Forward Kinematics, FK · 本章主角）"
          rightLabel="逆运动学（Inverse Kinematics, IK · 第 6 章）"
          left={
            <p>
              已知每个关节电机的变量 <M>{String.raw`\mathbf{q} = [q_1, \dots, q_n]^T`}</M>，计算末端执行器（夹爪）的 3D 位置与姿态。<strong>解一定唯一</strong>，本质是一连串矩阵乘法。
            </p>
          }
          right={
            <p>
              已知目标夹爪位姿，反推各关节应转动的角度或伸缩位移。由于机械臂几何非线性，<strong>常存在多解（如肘部朝上/朝下）甚至无解</strong>。
            </p>
          }
        />

        <ConceptCard
          term="串联机械臂、两类 1-DOF 关节与空间自由度"
          english="Serial Manipulator, R/P Joints & Grübler's Formula (L5P1 P3–P11)"
        >
          <p>
            <strong>运动学（Kinematics）</strong>只研究几何运动本身（位置、姿态、速度、加速度），<strong>不考虑力与质量</strong>（含力与惯量的部分称为动力学 Dynamics）。一台典型<strong>串联机械臂</strong>由 <M>n</M> 个关节（Joints）和 <M>n+1</M> 根刚性连杆（Links）首尾相连构成：<strong>连杆 0（Link 0）</strong>为固定基座，第 <M>i</M> 号关节连接连杆 <M>i-1</M> 与连杆 <M>i</M>。工业机器人绝大多数采用两类 1-DOF 关节：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>旋转关节（Revolute, R）：</strong>绕轴转动角度 <M>{String.raw`q_i = \theta_i`}</M>（如门合页或肘关节）。
            </li>
            <li>
              <strong>移动关节（Prismatic, P）：</strong>沿轴直线伸缩距离 <M>{String.raw`q_i = d_i`}</M>（如直线导轨或液压缸）。
            </li>
          </ul>
          <p>
            三维空间中一个自由刚体需要且仅需要 <strong>6 个独立参数</strong> 才能唯一确定其<strong>位姿（Pose = Position + Orientation）</strong>：3 个平移坐标 <M>(x, y, z)</M> 加 3 个旋转姿态参数。一般机构的自由度由 <strong>Grübler 自由度公式</strong> 给出：
          </p>
          <MathBlock label="GRUBLER'S MOBILITY FORMULA">{String.raw`\text{DOF} = m(N - 1 - J) + \sum_{i=1}^{J} f_i`}</MathBlock>
          <p>
            其中空间机构取 <M>m=6</M>（平面机构取 <M>m=3</M>），<M>N</M> 为总连杆数（含固定基座），<M>J</M> 为关节数，<M>{String.raw`f_i`}</M> 为第 <M>i</M> 个关节的自由度。对开链串联机械臂（<M>{String.raw`N = J + 1`}</M> 且全为 1-DOF 关节），第一项 <M>{String.raw`N - 1 - J = 0`}</M>，直接简化为 <strong><M>{String.raw`\text{DOF} = n`}</M>（有几个单自由度关节就有几个自由度）</strong>。
          </p>
        </ConceptCard>

        {/* 4 classic industrial manipulator configurations table from L5P1 P12-15 */}
        <div className="qi-blog-prose my-1 overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-2xl bg-card text-left text-small shade-1 ring-1 ring-inset ring-border">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-3.5 py-2.5">经典构型 (L5P1 P12–15)</th>
                <th className="px-3.5 py-2.5">关节序列</th>
                <th className="px-3.5 py-2.5">几何特征与工作空间</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-(--qi-ink-2)">
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">直角坐标臂 (Cartesian)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">PPP</td>
                <td className="px-3.5 py-2.5">三轴互相垂直平移（如 3D 打印机 / 龙门机床），工作空间为长方体</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">关节型臂 (Articulated / Elbow)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">RRR</td>
                <td className="px-3.5 py-2.5">腰部 <M>z_0</M> 竖直、肩部 <M>{String.raw`z_1\perp z_0`}</M>、肘部 <M>{String.raw`z_2\parallel z_1`}</M>（类似人类手臂，如 PUMA / UR）</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">球形臂 (Spherical / Stanford)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">RRP</td>
                <td className="px-3.5 py-2.5">两正交旋转关节定向 + 一根径向伸缩长臂（球坐标系）</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">SCARA 水平关节臂</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">RRP (竖直平行)</td>
                <td className="px-3.5 py-2.5"><M>{String.raw`z_0 \parallel z_1 \parallel z_2`}</M> 全部竖直，水平高速定位 + 竖直垂直插装芯片</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch5-rot"
        num="02"
        title="旋转矩阵 SO(3)：三轴模板与「左乘固定、右乘动系」铁律"
        bridge="在写机械臂连杆方程之前，必须先解决「如何用矩阵精确表示三维刚体的朝向」。我们先用右手坐标系和一个 90° 具体数字例子，揭开旋转矩阵最直观的列几何秘密。"
      >
        <PrereqBox title="前置补课：三维右手笛卡尔坐标系，以及旋转矩阵的「列几何秘密」（90° 实例）">
          <p>
            <strong>1. 三维右手笛卡尔坐标系（Right-Handed Frame）：</strong>
            三根两两垂直的单位坐标轴 <M>{String.raw`\hat{\mathbf{x}}, \hat{\mathbf{y}}, \hat{\mathbf{z}}`}</M> 必须遵守<strong>右手定则</strong>：伸出右手，四指从 <M>+x</M> 弯向 <M>+y</M>，大拇指指向的方向就是 <M>+z</M>，代数上写作叉积关系 <M>{String.raw`\hat{\mathbf{x}} \times \hat{\mathbf{y}} = \hat{\mathbf{z}}`}</M>（同理循环满足 <M>{String.raw`\hat{\mathbf{y}} \times \hat{\mathbf{z}} = \hat{\mathbf{x}}`}</M>、<M>{String.raw`\hat{\mathbf{z}} \times \hat{\mathbf{x}} = \hat{\mathbf{y}}`}</M>）。绕某轴旋转的<strong>正方向</strong>也用右手定则判定：右手大拇指顺着该轴正方向，其余四指弯曲的方向即正转角。
          </p>
          <p>
            <strong>2. 旋转矩阵 <M>{String.raw`{}^A\mathbf{R}_B`}</M> 的黄金几何秘密：</strong>
            不要死背矩阵元素！<M>{String.raw`{}^A\mathbf{R}_B`}</M> 的第 1、2、3 列，就是<strong>把坐标系 <M>{String.raw`\{B\}`}</M> 的三根单位轴 <M>{String.raw`\hat{\mathbf{x}}_B, \hat{\mathbf{y}}_B, \hat{\mathbf{z}}_B`}</M> 直接用坐标系 <M>{String.raw`\{A\}`}</M> 的坐标写出来，竖着并排拼在一起！</strong>
          </p>
          <p>
            <strong>3. 具体 90° 数字例子验证：</strong>
            假设坐标系 <M>{String.raw`\{B\}`}</M> 是由 <M>{String.raw`\{A\}`}</M> 绕 <M>{String.raw`\hat{\mathbf{z}}_A`}</M> 逆时针旋转 <M>{String.raw`+90^\circ`}</M> 得到的。直接肉眼读出 <M>{String.raw`\{B\}`}</M> 的三根轴现在指向 <M>{String.raw`\{A\}`}</M> 的哪儿：
          </p>
          <ul className="qi-arrow-list">
            <li><M>{String.raw`\hat{\mathbf{x}}_B`}</M> 指向原来的 <M>{String.raw`+\hat{\mathbf{y}}_A`}</M> → 坐标 <M>{String.raw`[0, 1, 0]^T`}</M>（第 1 列）；</li>
            <li><M>{String.raw`\hat{\mathbf{y}}_B`}</M> 指向原来的 <M>{String.raw`-\hat{\mathbf{x}}_A`}</M> → 坐标 <M>{String.raw`[-1, 0, 0]^T`}</M>（第 2 列）；</li>
            <li><M>{String.raw`\hat{\mathbf{z}}_B`}</M> 保持指向 <M>{String.raw`+\hat{\mathbf{z}}_A`}</M> → 坐标 <M>{String.raw`[0, 0, 1]^T`}</M>（第 3 列）。</li>
          </ul>
          <MathBlock>{String.raw`{}^A\mathbf{R}_B = \begin{bmatrix} {}^A\hat{\mathbf{x}}_B & {}^A\hat{\mathbf{y}}_B & {}^A\hat{\mathbf{z}}_B \end{bmatrix} = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \mathbf{R}_z(90^\circ)`}</MathBlock>
          <p>
            立即检验：<M>{String.raw`\{B\}`}</M> 系正前方 1 米处的点 <M>{String.raw`{}^B\mathbf{p} = [1, 0, 0]^T`}</M>，换算到 <M>{String.raw`\{A\}`}</M> 系得 <M>{String.raw`{}^A\mathbf{p} = {}^A\mathbf{R}_B\,{}^B\mathbf{p} = [0, 1, 0]^T`}</M>，正好落在 <M>{String.raw`+\hat{\mathbf{y}}_A`}</M> 轴上！
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch5_right_hand.png"
          alt="左手坐标系与右手笛卡尔坐标系的对比示意图"
          title="左手系 vs 右手笛卡尔坐标系（机器人学统一采用右侧右手系）"
          maxWidth={420}
          caption={
            <>
              <strong>左侧（左手系）：</strong><M>x</M> 转到 <M>y</M> 按右手定则大拇指朝下，与 <M>+z</M> 相反，行列式 <M>{String.raw`\det = -1`}</M>（镜像反射，刚体无法物理实现）；<strong>右侧（右手系）：</strong>右手四指从 <M>+x</M> 弯向 <M>+y</M> 时大拇指恰好指向 <M>+z</M>（<M>{String.raw`\hat{\mathbf{x}}\times\hat{\mathbf{y}}=\hat{\mathbf{z}}`}</M>），绕 <M>+z</M> 的正旋转方向如红色弧形箭头所示（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <TheoremCard
          title="特殊正交群 SO(3) 与三轴基本旋转矩阵（L5P1 P24–P25）"
          formula={String.raw`R_x(\theta) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & c_\theta & -s_\theta \\ 0 & s_\theta & c_\theta \end{bmatrix}, \quad R_y(\theta) = \begin{bmatrix} c_\theta & 0 & \mathbf{s_\theta} \\ 0 & 1 & 0 \\ \mathbf{-s_\theta} & 0 & c_\theta \end{bmatrix}, \quad R_z(\theta) = \begin{bmatrix} c_\theta & -s_\theta & 0 \\ s_\theta & c_\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}`}
          parts={[
            {
              token: <M>{String.raw`{}^0 R_1`}</M>,
              meaning: <>通式为 <M>{String.raw`[{}^0\hat{\mathbf{x}}_1 \;\; {}^0\hat{\mathbf{y}}_1 \;\; {}^0\hat{\mathbf{z}}_1]`}</M>，第 <M>(i, j)</M> 格即两轴点积 <M>{String.raw`\hat{\mathbf{e}}_{1,j}\cdot\hat{\mathbf{e}}_{0,i}`}</M>；反向旋转即转置 <M>{String.raw`{}^1 R_0 = {}^0 R_1^T`}</M>。</>,
            },
            {
              token: <M>{String.raw`R^T R = I_3`}</M>,
              meaning: <><strong>正交性条件：</strong>列向量两两垂直且长度为 1，因此 <M>{String.raw`R^{-1} = R^T`}</M>，变换严格保长度、保夹角。</>,
            },
            {
              token: <M>{String.raw`\det(R) = +1`}</M>,
              meaning: <><strong>保右手性条件：</strong>排除 <M>{String.raw`\det = -1`}</M> 的镜面反射，确保描述真实的物理刚体旋转。</>,
            },
          ]}
        />

        <BlogCallout kind="pitfall" title="常见易错点：Ry 的正负号与「左乘 / 右乘」顺序">
          <p>
            <strong>坑 1 · <M>{String.raw`R_y(\theta)`}</M> 的 <M>{String.raw`\sin\theta`}</M> 符号与 <M>R_x, R_z</M> 相反：</strong>按右手循环 <M>{String.raw`x \to y \to z \to x`}</M>，绕 <M>y</M> 正向旋转时是 <M>z</M> 转向 <M>x</M>，因此新 <M>z</M> 轴的 <M>x</M> 分量是 <M>{String.raw`+\sin\theta`}</M>（第 1 行第 3 列），而新 <M>x</M> 轴的 <M>z</M> 分量是 <M>{String.raw`-\sin\theta`}</M>（第 3 行第 1 列）。默写完务必核对这一对符号。
          </p>
          <p>
            <strong>坑 2 · 连续两次旋转，乘在左边还是右边？</strong>牢记 8 字法则：
          </p>
          <MathBlock label="PREMULTIPLY (FIXED) VS POSTMULTIPLY (CURRENT)">{String.raw`\text{绕}\mathbf{固定参考系\;\{0\}}\text{旋转} \implies \mathbf{左乘}\; (R_{\text{new}} R_{\text{old}}), \qquad \text{绕}\mathbf{当前动系\;\{1\}}\text{旋转} \implies \mathbf{右乘}\; (R_{\text{old}} R_{\text{new}})`}</MathBlock>
          <p>
            无需死记：右乘其实就是坐标系链式消去 <M>{String.raw`{}^0 R_2 = {}^0 R_1 \, {}^1 R_2`}</M>（相邻上下标 1 紧贴约掉，因为第二次旋转 <M>{String.raw`{}^1 R_2`}</M> 正是相对当前动系 <M>{String.raw`\{1\}`}</M> 给出的）。
          </p>
        </BlogCallout>

        <ConceptCard
          term="同一个旋转矩阵 ⁰R₁ 的三种等价身份"
          english="Three Interpretations of a Rotation Matrix (L5P1 P25–P27)"
        >
          <ul className="qi-arrow-list">
            <li>
              <strong>① 姿态描述（Description）：</strong>描述坐标系 <M>{String.raw`\{1\}`}</M> 相对于参考系 <M>{String.raw`\{0\}`}</M> 的朝向。
            </li>
            <li>
              <strong>② 坐标映射（Coordinate Mapping）：</strong>空间中同一个静止点，将其在 <M>{String.raw`\{1\}`}</M> 下的坐标换算到 <M>{String.raw`\{0\}`}</M> 下：<M>{String.raw`{}^0 \mathbf{p} = {}^0 R_1 \, {}^1 \mathbf{p}`}</M>。
            </li>
            <li>
              <strong>③ 主动旋转算子（Active Operator）：</strong>在同一坐标系 <M>{String.raw`\{0\}`}</M> 内，把向量 <M>{String.raw`{}^0 \mathbf{p}`}</M> 物理旋转为新向量 <M>{String.raw`{}^0 \mathbf{q} = R \, {}^0 \mathbf{p}`}</M>。
            </li>
          </ul>
        </ConceptCard>
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch5-orient"
        num="03"
        title="Z-Y-X 欧拉角、万向锁、等效轴角与四元数"
        bridge="旋转矩阵需要 9 个数并受 6 条约束（实际仅 3 个自由度）。在人机交互、飞控与 ROS 中，工程上还会用欧拉角、等效轴角和四元数来更紧凑地表示姿态。"
      >
        <PrereqBox title="前置补课：核心三角恒等式，以及从 2D 单位复数旋转到 3D 单位四元数">
          <p>
            <strong>1. 本章与下章反复用到的 3 组基础三角恒等式：</strong>
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\text{奇偶性：}&\quad \cos(-\theta) = \cos\theta, \qquad \sin(-\theta) = -\sin\theta \quad\text{（解释为何 } R(-\theta) = R(\theta)^T\text{）} \\
\text{勾股恒等式：}&\quad \cos^2\theta + \sin^2\theta = 1 \quad\text{（保证基本旋转矩阵每列长度恒为 1）} \\
\text{和差角公式：}&\quad \cos(\alpha\pm\beta) = c_\alpha c_\beta \mp s_\alpha s_\beta, \qquad \sin(\alpha\pm\beta) = s_\alpha c_\beta \pm c_\alpha s_\beta
\end{aligned}`}</MathBlock>
          <p>
            <strong>2. 零基础理解四元数：从 2D 复数旋转自然升维到 3D！</strong>
            在二维平面上，任意单位复数 <M>{String.raw`e^{j\theta} = \cos\theta + j\sin\theta`}</M>（其中 <M>{String.raw`j^2 = -1`}</M>，模长平方 <M>{String.raw`\cos^2\theta + \sin^2\theta = 1`}</M>）乘以一个平面点 <M>x + jy</M>，效果就是<strong>把该点逆时针旋转 <M>{String.raw`\theta`}</M></strong>。
          </p>
          <p>
            三维空间里不能只绕一根轴转，而是可以绕<strong>任意单位轴 <M>{String.raw`\hat{\mathbf{k}} = [k_x, k_y, k_z]^T`}</M></strong> 旋转。于是数学家把单个虚数单位 <M>j</M> 扩充为三根互相垂直的虚轴 <M>{String.raw`\mathbf{i}, \mathbf{j}, \mathbf{k}`}</M>（满足 <M>{String.raw`\mathbf{i}^2=\mathbf{j}^2=\mathbf{k}^2=\mathbf{i}\mathbf{j}\mathbf{k}=-1`}</M>），构成了<strong>单位四元数</strong>：
          </p>
          <MathBlock>{String.raw`\mathbf{q} = \cos\frac{\theta}{2} + \sin\frac{\theta}{2}\,(k_x\mathbf{i} + k_y\mathbf{j} + k_z\mathbf{k}) = \left(\cos\frac{\theta}{2},\; \hat{\mathbf{k}}\sin\frac{\theta}{2}\right), \qquad \|\mathbf{q}\|^2 = \cos^2\frac{\theta}{2} + \|\hat{\mathbf{k}}\|^2\sin^2\frac{\theta}{2} = 1`}</MathBlock>
          <p>
            <strong>为什么里面写的是半角 <M>{String.raw`\theta/2`}</M> 而不是 <M>{String.raw`\theta`}</M>？</strong>因为用四元数旋转三维向量 <M>{String.raw`\mathbf{p}`}</M> 时要采用双边「三明治乘法」<M>{String.raw`\mathbf{q}\mathbf{p}\mathbf{q}^{-1}`}</M>——左乘 <M>{String.raw`\mathbf{q}`}</M> 与右乘 <M>{String.raw`\mathbf{q}^{-1}`}</M> 各贡献 <M>{String.raw`\theta/2`}</M> 的旋转（同时把多余的四维分量相互抵消），合起来恰好让向量精确转过 <M>{String.raw`\theta`}</M>！
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch5_euler_rpy.png"
          alt="飞机三轴姿态角示意图：横滚 Roll、俯仰 Pitch 与偏航 Yaw"
          title="刚体三轴姿态角直观示意：Roll（横滚）、Pitch（俯仰）与 Yaw（偏航）"
          maxWidth={420}
          caption={
            <>
              以飞行器为例直观理解 Z-Y-X 欧拉角的三个旋转自由度：绕机体纵轴（<M>x</M>）为<strong>横滚 Roll</strong>，绕机翼轴（<M>y</M>）为<strong>俯仰 Pitch</strong>，绕竖直轴（<M>z</M>）为<strong>偏航 Yaw</strong>（航空坐标系中 <M>z</M> 轴常指向下方，机器人学中多指向上方，但绕各轴正方向均统一服从右手定则；图源：Wikimedia Commons, Public Domain）。
            </>
          }
        />

        <ConceptCard
          term="1. Z-Y-X 欧拉角与万向锁（Gimbal Lock）"
          english="Z-Y-X Euler Angles & Singularity (L5P1 P30–P31)"
        >
          <p>
            <strong>Z-Y-X 欧拉角 <M>{String.raw`(\alpha, \beta, \gamma)`}</M>：</strong>每次绕<strong>当前动系</strong>依次旋转三次——先绕 <M>z</M> 偏航（Yaw）<M>{String.raw`\alpha`}</M>，再绕新 <M>y'</M> 俯仰（Pitch）<M>{String.raw`\beta`}</M>，最后绕最新 <M>x''</M> 横滚（Roll）<M>{String.raw`\gamma`}</M>。按「动系右乘」法则连乘展开：
          </p>
          <MathBlock label="Z-Y-X EULER ANGLES MATRIX (L5P1 P31)">{String.raw`\begin{aligned}
R_{ZYX}(\alpha,\beta,\gamma) &= R_z(\alpha)\, R_y(\beta)\, R_x(\gamma) \\
&= \begin{bmatrix}
c_\alpha c_\beta & c_\alpha s_\beta s_\gamma - s_\alpha c_\gamma & c_\alpha s_\beta c_\gamma + s_\alpha s_\gamma \\
s_\alpha c_\beta & s_\alpha s_\beta s_\gamma + c_\alpha c_\gamma & s_\alpha s_\beta c_\gamma - c_\alpha s_\gamma \\
-s_\beta & c_\beta s_\gamma & c_\beta c_\gamma
\end{bmatrix}
\end{aligned}`}</MathBlock>
          <p>
            <strong>固定角等价定理：</strong>按相反顺序绕<strong>固定参考系</strong>依次做 <M>{String.raw`X(\gamma)`}</M> → <M>{String.raw`Y(\beta)`}</M> → <M>{String.raw`Z(\alpha)`}</M> 旋转（左乘同样得 <M>{String.raw`R_z(\alpha) R_y(\beta) R_x(\gamma)`}</M>），结果与动系 Z-Y-X 欧拉角完全相同。
          </p>
          <p>
            <strong>万向锁（Gimbal Lock）：</strong>将俯仰角 <M>{String.raw`\beta = 90^\circ`}</M>（即 <M>{String.raw`c_\beta = 0, s_\beta = 1`}</M>）代入上式，利用和差角公式化简得：
          </p>
          <MathBlock label="GIMBAL LOCK AT PITCH = +90 DEG">{String.raw`R_{ZYX}(\alpha, 90^\circ, \gamma) = \begin{bmatrix} 0 & -\sin(\alpha - \gamma) & \cos(\alpha - \gamma) \\ 0 & \cos(\alpha - \gamma) & \sin(\alpha - \gamma) \\ -1 & 0 & 0 \end{bmatrix}`}</MathBlock>
          <p>
            矩阵中仅剩角度差 <M>{String.raw`\alpha - \gamma`}</M>！此时原始 <M>z</M> 轴与两次旋转后的 <M>x''</M> 轴共线重合，<strong>姿态丢失 1 个自由度</strong>，反求 <M>{String.raw`\alpha, \gamma`}</M> 出现无穷多解，控制回路易发生角速度突变。
          </p>
        </ConceptCard>

        <TheoremCard
          title="2. 等效轴角 Rodrigues 公式与 3. 单位四元数"
          formula={String.raw`R(\hat{\mathbf{k}}, \theta) = I_3 + \sin\theta\,[\hat{\mathbf{k}}]_\times + (1 - \cos\theta)\,[\hat{\mathbf{k}}]_\times^2, \qquad [\hat{\mathbf{k}}]_\times = \begin{bmatrix} 0 & -k_z & k_y \\ k_z & 0 & -k_x \\ -k_y & k_x & 0 \end{bmatrix}`}
          parts={[
            {
              token: <>等效轴角 (Axis–Angle)</>,
              meaning: <>欧拉定理保证：任意 3D 旋转均等价于绕某根单位轴 <M>{String.raw`\hat{\mathbf{k}}=[k_x,k_y,k_z]^T`}</M> 一次性转过角度 <M>{String.raw`\theta`}</M>，矩阵 <M>{String.raw`[\hat{\mathbf{k}}]_\times`}</M> 实现叉乘 <M>{String.raw`\hat{\mathbf{k}}\times\mathbf{v}`}</M>。</>,
            },
            {
              token: <>单位四元数</>,
              meaning: <><M>{String.raw`\mathbf{q} = (\cos\frac{\theta}{2},\; \hat{\mathbf{k}}\sin\frac{\theta}{2})`}</M>（4 参数、1 单位约束）。<strong>彻底无万向锁</strong>，球面线性插值（SLERP）平滑高效，是 ROS、飞控与 SLAM 的工业标准。</>,
            },
          ]}
        />

        {/* Orientation representations comparison table */}
        <div className="qi-blog-prose my-1 overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-2xl bg-card text-left text-small shade-1 ring-1 ring-inset ring-border">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-3.5 py-2.5">姿态表示法</th>
                <th className="px-3.5 py-2.5">参数个数</th>
                <th className="px-3.5 py-2.5">有无奇异/万向锁</th>
                <th className="px-3.5 py-2.5">主要特点与场景</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-(--qi-ink-2)">
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">旋转矩阵 <M>SO(3)</M></td>
                <td className="px-3.5 py-2.5 font-mono text-xs">9 (6 约束)</td>
                <td className="px-3.5 py-2.5">无</td>
                <td className="px-3.5 py-2.5">直接做矩阵乘法坐标变换、嵌入齐次变换 <M>SE(3)</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">欧拉角 / 固定角</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">3 (最紧凑)</td>
                <td className="px-3.5 py-2.5"><strong>有万向锁</strong></td>
                <td className="px-3.5 py-2.5">最符合人类直觉（偏航/俯仰/横滚），适合人机界面输入</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">等效轴角 (Rodrigues)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">4 (1 约束)</td>
                <td className="px-3.5 py-2.5"><M>{String.raw`\theta=0`}</M> 轴不定</td>
                <td className="px-3.5 py-2.5">连接李代数 <M>{String.raw`\mathfrak{so}(3)`}</M> 与角速度的桥梁</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">单位四元数</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">4 (1 约束)</td>
                <td className="px-3.5 py-2.5">无 (双倍覆盖 <M>{String.raw`\pm\mathbf{q}`}</M>)</td>
                <td className="px-3.5 py-2.5">ROS / SLAM / 飞控底层计算与平滑插值首选</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch5-se3"
        num="04"
        title="齐次变换 SE(3)：把旋转与平移打包成 4×4 矩阵"
        bridge="机械臂连杆不仅旋转，还沿连杆长度产生平移。把三维坐标末尾补 1 升维为四维齐次坐标，就能把旋转和平移统一封装进一张 4×4 矩阵，连乘到底。"
      >
        <TheoremCard
          title="齐次变换矩阵 SE(3)、闭式求逆与链式连乘（L5P2 P8–P9）"
          formula={String.raw`{}^0 T_1 = \begin{bmatrix} {}^0 R_1 & {}^0\mathbf{p}_1 \\ \mathbf{0}^T & 1 \end{bmatrix}, \qquad {}^1 T_0 = ({}^0 T_1)^{-1} = \begin{bmatrix} {}^0 R_1^T & -{}^0 R_1^T \, {}^0\mathbf{p}_1 \\ \mathbf{0}^T & 1 \end{bmatrix}`}
          parts={[
            {
              token: <>为何补 1 升维？</>,
              meaning: <>将点写为 <M>{String.raw`\tilde{\mathbf{p}}=[\mathbf{p}^T, 1]^T`}</M>，原本嵌套括号的 <M>{String.raw`{}^0\mathbf{p} = {}^0 R_1\,{}^1\mathbf{p} + {}^0\mathbf{p}_1`}</M> 直接化作单次矩阵乘法 <M>{String.raw`{}^0\tilde{\mathbf{p}} = {}^0 T_1\,{}^1\tilde{\mathbf{p}}`}</M>。</>,
            },
            {
              token: <>闭式求逆切忌写错</>,
              meaning: <>无需对 4×4 矩阵做高斯消元！左上角取 <M>{String.raw`R^T`}</M>，右上角是 <strong><M>{String.raw`-R^T\mathbf{p}`}</M></strong>（绝非 <M>{String.raw`-\mathbf{p}`}</M>，位移向量须先旋转投影至新坐标系）。</>,
            },
            {
              token: <>多连杆链式连乘</>,
              meaning: <>6 自由度机械臂总变换直接写为相邻下标消去：<M>{String.raw`{}^0 T_6 = {}^0 T_1\,{}^1 T_2\,{}^2 T_3\,{}^3 T_4\,{}^4 T_5\,{}^5 T_6`}</M>。</>,
            },
          ]}
        />

        <Prose>
          <p>
            动手操作下面的交互沙盒，直观验证 Lecture 5 Part 2 P11–P13 的关键结论：为何 <M>{String.raw`D\cdot R`}</M> 既是「固定系先转后移」又是「动系先移后自转」，而交换顺序写成 <M>{String.raw`R\cdot D`}</M> 会使平移向量也被一并旋转。
          </p>
        </Prose>

        <TransformComposeDemo />

        <ExerciseBox
          source="Lecture 5 Part 2 · P8–P13 综合数值例题"
          title="D·R vs R·D 不交换性、闭式求逆与两级链式变换 ⁰T₂"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                <strong>(1)</strong> 设平移 <M>{String.raw`D = \operatorname{Trans}(3, 2, 0)`}</M>，绕 <M>z</M> 旋转 <M>{String.raw`R = \operatorname{Rot}(z, 90^\circ)`}</M>。求 <M>{String.raw`{}^0 T_1 = D R`}</M>、其闭式逆矩阵 <M>{String.raw`{}^1 T_0`}</M>，并比较 <M>{String.raw`D R`}</M> 与 <M>{String.raw`R D`}</M> 作用在局部点 <M>{String.raw`{}^1\mathbf{p} = [1, 0, 0]^T`}</M> 上的结果。
              </p>
              <p>
                <strong>(2)</strong> 接上题，再在 <M>{String.raw`\{1\}`}</M> 系下沿 <M>z_1</M> 平移 4、绕 <M>x_1</M> 转 <M>{String.raw`-90^\circ`}</M> 得到 <M>{String.raw`{}^1 T_2 = \operatorname{Trans}(0,0,4)\operatorname{Rot}(x, -90^\circ)`}</M>。求总变换 <M>{String.raw`{}^0 T_2`}</M> 及 <M>{String.raw`\{2\}`}</M> 系中点 <M>{String.raw`{}^2\mathbf{p} = [1, 2, 0]^T`}</M> 在基座系 <M>{String.raw`\{0\}`}</M> 的坐标。
              </p>
            </div>
          }
          thinking={
            <p>
              第 (1) 问先代入 <M>{String.raw`\cos 90^\circ = 0, \sin 90^\circ = 1`}</M> 写出 <M>R</M> 和 <M>D</M>，分别计算 <M>DR</M> 与 <M>RD</M> 体会矩阵乘法顺序的影响；第 (2) 问因为第二步变换相对当前动系 <M>{String.raw`\{1\}`}</M> 给出，直接右乘 <M>{String.raw`{}^0 T_2 = {}^0 T_1\,{}^1 T_2`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 计算 ⁰T₁ = DR、反序 RD 并比较对同一点的作用',
                  body: (
                    <>
                      <MathBlock>{String.raw`D R = \begin{bmatrix}1&0&0&3\\0&1&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix} \begin{bmatrix}0&-1&0&0\\1&0&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix} = \begin{bmatrix}0&-1&0&3\\1&0&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`R D = \begin{bmatrix}0&-1&0&0\\1&0&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix} \begin{bmatrix}1&0&0&3\\0&1&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix} = \begin{bmatrix}0&-1&0&-2\\1&0&0&3\\0&0&1&0\\0&0&0&1\end{bmatrix} \neq D R`}</MathBlock>
                      <p>
                        作用于 <M>{String.raw`{}^1\tilde{\mathbf{p}} = [1, 0, 0, 1]^T`}</M>：<M>{String.raw`(DR){}^1\tilde{\mathbf{p}} = [3, 3, 0, 1]^T`}</M>，而 <M>{String.raw`(RD){}^1\tilde{\mathbf{p}} = [-2, 4, 0, 1]^T`}</M>（平移向量 <M>(3,2)</M> 被旋转到了 <M>(-2,3)</M>）。
                      </p>
                    </>
                  ),
                },
                {
                  title: '(1) 续：套用闭式公式求逆 ¹T₀ = (⁰T₁)⁻¹',
                  body: (
                    <>
                      <p>先算右上角 <M>{String.raw`-R^T\mathbf{p} = -\begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix}\begin{bmatrix}3\\2\\0\end{bmatrix} = \begin{bmatrix}-2\\3\\0\end{bmatrix}`}</M>：</p>
                      <MathBlock>{String.raw`{}^1 T_0 = ({}^0 T_1)^{-1} = \begin{bmatrix} 0 & 1 & 0 & -2 \\ -1 & 0 & 0 & 3 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(2) 链式右乘求 ⁰T₂ 并映射局部点 ²p 到基座系',
                  body: (
                    <>
                      <MathBlock>{String.raw`{}^1 T_2 = \begin{bmatrix}1&0&0&0\\0&0&1&0\\0&-1&0&4\\0&0&0&1\end{bmatrix} \implies {}^0 T_2 = {}^0 T_1 \, {}^1 T_2 = \begin{bmatrix}0&-1&0&3\\1&0&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix} \begin{bmatrix}1&0&0&0\\0&0&1&0\\0&-1&0&4\\0&0&0&1\end{bmatrix} = \begin{bmatrix}0&0&-1&3\\1&0&0&2\\0&-1&0&4\\0&0&0&1\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`{}^0 \tilde{\mathbf{p}} = {}^0 T_2 \, {}^2 \tilde{\mathbf{p}} = \begin{bmatrix}0&0&-1&3\\1&0&0&2\\0&-1&0&4\\0&0&0&1\end{bmatrix} \begin{bmatrix}1\\2\\0\\1\end{bmatrix} = \begin{bmatrix}3\\3\\2\\1\end{bmatrix} \implies {}^0\mathbf{p} = \begin{bmatrix}3\\3\\2\end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>右手系快速核验：</strong>查看 <M>{String.raw`{}^0 T_2`}</M> 左上角 <M>{String.raw`3\times 3`}</M> 块——各列为单位正交向量，且 <M>{String.raw`\hat{\mathbf{x}}_2 \times \hat{\mathbf{y}}_2 = [0,1,0]^T \times [0,0,-1]^T = [-1,0,0]^T = \hat{\mathbf{z}}_2`}</M>（<M>{String.raw`\det = +1`}</M>）。每乘完一次齐次矩阵都花 5 秒核对右手系，即可迅速排查正负号笔误。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch5-dh"
        num="05"
        title="标准 DH 参数法（SDH）：建系公理、4 个参数与开卷必抄矩阵"
        bridge="任意两个空间坐标系之间原本有 6 个自由度，为什么机械臂连杆只需要 4 个 DH 参数就能完整描述？先补齐「三维异面直线与公垂线」的几何概念，答案立刻水落石出。"
      >
        <PrereqBox title="前置补课：三维空间中的「异面直线与公垂线」，以及为何 DH 只需 4 个参数而非 6 个？">
          <p>
            <strong>1. 什么是异面直线（Skew Lines）与公垂线（Common Normal）？</strong>
            在二维平面上，两条直线要么相交，要么平行；但在三维空间里，两条不平行的关节轴线（<M>{String.raw`z_{i-1}`}</M> 与 <M>z_i</M>）大多数时候既不平行也不相交——就像高架桥面与桥下垂直穿过的地面道路一样错开，这叫做<strong>异面直线</strong>。三维几何保证：任意两条异面直线之间，存在<strong>唯一一条同时垂直于两者的最短连线段</strong>（就像连接高架桥与地面道路的那根竖直桥墩），称为它们的<strong>公垂线（Common Normal）</strong>。
          </p>
          <p>
            <strong>2. 为什么标准 DH 只需要 4 个参数，而不是一般刚体变换的 6 个？</strong>
            一般情况下，从坐标系 <M>{String.raw`\{i-1\}`}</M> 跳到 <M>{String.raw`\{i\}`}</M> 需要 3 个平移 <M>(t_x, t_y, t_z)</M> 与 3 个旋转 <M>{String.raw`(\phi_x, \phi_y, \phi_z)`}</M> 共 6 个参数。Denavit 与 Hartenberg 强制要求新坐标系的 <strong><M>{String.raw`\hat{\mathbf{x}}_i`}</M> 轴必须架在公垂线上</strong>（即同时满足 <M>{String.raw`\hat{\mathbf{x}}_i \perp \hat{\mathbf{z}}_{i-1}`}</M> 且与 <M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M> 相交）。这两条几何约定人为把 <strong>2 个自由度直接锁死为 0</strong>——<strong>沿 <M>y</M> 轴零平移（<M>t_y = 0</M>）、绕 <M>y</M> 轴零旋转（<M>{String.raw`\phi_y = 0`}</M>）</strong>！于是只剩下旧 <M>{String.raw`z_{i-1}`}</M> 轴上的 2 个动作（<M>{String.raw`\theta_i, d_i`}</M>）和新 <M>x_i</M> 轴上的 2 个动作（<M>{String.raw`a_i, \alpha_i`}</M>），合计仅 4 个参数！
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch5_dh_params.png"
          alt="标准 DH 四参数几何定义示意图：连杆偏距 d_i、关节角 θ_i、连杆长度 a_i 与扭角 α_i"
          title="标准 DH（SDH）四参数几何定义：连杆偏距 dᵢ、关节角 θᵢ、连杆长度 aᵢ 与扭角 αᵢ"
          maxWidth={480}
          caption={
            <>
              绿色连杆 <M>{String.raw`\text{Link}_{i-1}`}</M> 与蓝色连杆 <M>{String.raw`\text{Link}_i`}</M> 在关节 <M>{String.raw`\text{Joint}_i`}</M>（轴线 <M>{String.raw`Z_{i-1}`}</M>）处相连。从原点 <M>{String.raw`O_{i-1}`}</M> 出发，按顺序执行：① 绕 <M>{String.raw`Z_{i-1}`}</M> 转 <M>{String.raw`\theta_i`}</M> 使 <M>{String.raw`X_{i-1}`}</M> 对齐公垂线 <M>X_i</M>；② 沿 <M>{String.raw`Z_{i-1}`}</M> 平移 <M>d_i</M> 到达公垂线交点；③ 沿公垂线 <M>X_i</M> 平移 <M>a_i</M> 到达 <M>O_i</M>；④ 绕 <M>X_i</M> 转扭角 <M>{String.raw`\alpha_i`}</M> 使 <M>{String.raw`Z_{i-1}`}</M> 对齐下一关节轴 <M>Z_i</M>（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <TheoremCard
          title="标准 DH（SDH）两条建系公理与单步 4×4 必抄模板（L5P2 P22–P24）"
          formula={String.raw`\begin{aligned}
{}^{i-1}T_i &= \operatorname{Rot}(z, \theta_i)\,\operatorname{Trans}(z, d_i)\,\operatorname{Trans}(x, a_i)\,\operatorname{Rot}(x, \alpha_i) \\
&= \begin{bmatrix}
c_{\theta_i} & -s_{\theta_i} c_{\alpha_i} & s_{\theta_i} s_{\alpha_i} & a_i c_{\theta_i} \\
s_{\theta_i} & c_{\theta_i} c_{\alpha_i} & -c_{\theta_i} s_{\alpha_i} & a_i s_{\theta_i} \\
0 & s_{\alpha_i} & c_{\alpha_i} & d_i \\
0 & 0 & 0 & 1
\end{bmatrix}
\end{aligned}`}
          parts={[
            {
              token: <>公理 DH1</>,
              meaning: <><M>{String.raw`\hat{\mathbf{x}}_i`}</M> 必须垂直于 <M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M>（<M>{String.raw`\hat{\mathbf{x}}_i \perp \hat{\mathbf{z}}_{i-1}`}</M>）。</>,
            },
            {
              token: <>公理 DH2</>,
              meaning: <><M>{String.raw`\hat{\mathbf{x}}_i`}</M> 必须与 <M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M> 相交（保证 <M>X_i</M> 落在两 <M>z</M> 轴的公垂线上）。</>,
            },
            {
              token: <>执行顺序口诀</>,
              meaning: <><strong>先 <M>z</M> 后 <M>x</M>（右乘动系）：</strong>先绕/沿旧轴 <M>{String.raw`z_{i-1}`}</M> 做完 <M>{String.raw`(\theta_i, d_i)`}</M>，再沿/绕新轴 <M>x_i</M> 做完 <M>{String.raw`(a_i, \alpha_i)`}</M>。</>,
            },
          ]}
        />

        {/* 4 DH parameters cheat-sheet table (strict monochrome QìωíQ styling) */}
        <div className="qi-blog-prose my-1 overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-2xl bg-card text-left text-small shade-1 ring-1 ring-inset ring-border">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-3.5 py-2.5">参数</th>
                <th className="px-3.5 py-2.5">中英文名称</th>
                <th className="px-3.5 py-2.5">绕/沿哪根轴？从谁到谁？</th>
                <th className="px-3.5 py-2.5">是否变量？</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-(--qi-ink-2)">
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-semibold text-foreground">θᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">关节角 (Joint Angle)</td>
                <td className="px-3.5 py-2.5"><strong>绕 <M>{String.raw`z_{i-1}`}</M></strong>，从 <M>{String.raw`x_{i-1}`}</M> 转到 <M>x_i</M>（右手定则）</td>
                <td className="px-3.5 py-2.5">旋转关节 (R) 为变量 <M>{String.raw`\theta_i^*`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-semibold text-foreground">dᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">连杆偏距 (Link Offset)</td>
                <td className="px-3.5 py-2.5"><strong>沿 <M>{String.raw`z_{i-1}`}</M></strong>，从原点 <M>{String.raw`O_{i-1}`}</M> 到 <M>x_i</M> 交点的有向距离</td>
                <td className="px-3.5 py-2.5">移动关节 (P) 为变量 <M>{String.raw`d_i^*`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-semibold text-foreground">aᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">连杆长度 (Link Length)</td>
                <td className="px-3.5 py-2.5"><strong>沿 <M>x_i</M></strong>，从 <M>{String.raw`z_{i-1}`}</M> 到 <M>z_i</M> 的公垂线距离</td>
                <td className="px-3.5 py-2.5">固定结构常数</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-semibold text-foreground">αᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">连杆扭角 (Link Twist)</td>
                <td className="px-3.5 py-2.5"><strong>绕 <M>x_i</M></strong>，从 <M>{String.raw`z_{i-1}`}</M> 转到 <M>z_i</M>（右手定则）</td>
                <td className="px-3.5 py-2.5">固定结构常数</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ConceptCard
          term="标准 DH 建系 6 步标准流程（Lecture 5 Part 2 · P29–P38）"
          english="6-Step Standard DH Frame Assignment SOP"
        >
          <StepList
            steps={[
              {
                title: '标出所有关节轴线 z₀, z₁, …, zₙ₋₁',
                body: (
                  <p>
                    <strong>最易错下标：</strong>标准 DH 规定 <strong><M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M> 沿第 <M>i</M> 号关节的运动轴线</strong>（<M>z_0</M> 沿关节 1，<M>z_1</M> 沿关节 2，…，<M>{String.raw`z_{n-1}`}</M> 沿关节 <M>n</M>）。正方向可自由选择，优先选能使最多参数为 0 的朝向。
                  </p>
                ),
              },
              {
                title: '建立基座坐标系 {0}',
                body: (
                  <p>
                    把基座原点 <M>O_0</M> 置于 <M>z_0</M> 轴上任意方便处（常放在底座平面或关节 1 中心）；任选垂直于 <M>z_0</M> 的 <M>x_0</M> 轴，再由右手定则定出 <M>{String.raw`y_0 = z_0 \times x_0`}</M>。
                  </p>
                ),
              },
              {
                title: '按相邻两 z 轴的位置关系，逐个建立中间系 {1}…{n−1}',
                body: (
                  <ul className="qi-arrow-list">
                    <li><strong>情形 1 · 异面（不共面）：</strong>取 <M>x_i</M> 沿唯一公垂线（从 <M>{String.raw`z_{i-1}`}</M> 指向 <M>z_i</M>），<M>O_i</M> 置于公垂线与 <M>z_i</M> 的交点。</li>
                    <li><strong>情形 2 · 平行（<M>{String.raw`\alpha_i = 0`}</M>）：</strong>公垂线有无数条，优先选穿过 <M>{String.raw`O_{i-1}`}</M> 的那一条，可直接令 <strong><M>{String.raw`d_i = 0`}</M></strong>。</li>
                    <li><strong>情形 3 · 相交（<M>{String.raw`a_i = 0`}</M>）：</strong>直接把 <M>O_i</M> 放在两轴交点，取 <M>x_i</M> 垂直于 <M>{String.raw`(z_{i-1}, z_i)`}</M> 所在平面（<M>{String.raw`\pm z_{i-1}\times z_i`}</M>）。</li>
                  </ul>
                ),
              },
              {
                title: '放置末端工具坐标系 {n}',
                body: (
                  <p>
                    将 <M>O_n</M> 放在夹爪中心（TCP）。通常让 <M>z_n</M> 沿夹爪接近方向（或与 <M>{String.raw`z_{n-1}`}</M> 同向以减少非零扭角），同时保证 <M>{String.raw`x_n \perp z_{n-1}`}</M> 且与之相交。
                  </p>
                ),
              },
              {
                title: '逐行填写标准 DH 参数表',
                body: (
                  <p>
                    按 <M>{String.raw`i = 1, 2, \dots, n`}</M> 读出每根连杆的 <M>{String.raw`(a_i, \alpha_i, d_i, \theta_i)`}</M>，并在关节变量右上角标星号 <M>*</M>（旋转关节标 <M>{String.raw`\theta_i^*`}</M>，移动关节标 <M>{String.raw`d_i^*`}</M>）。
                  </p>
                ),
              },
              {
                title: '套用模板写出单步矩阵并连乘求 ⁰Tₙ',
                body: (
                  <p>
                    把表格每行代入标准 DH 4×4 模板写出 <M>{String.raw`{}^0 T_1, {}^1 T_2, \dots, {}^{n-1}T_n`}</M>，依次右乘得 <M>{String.raw`{}^0 T_n = {}^0 T_1 \cdots {}^{n-1}T_n`}</M>，并用特殊零位（如 <M>{String.raw`\theta_i = 0`}</M>）做几何直觉验算。
                  </p>
                ),
              },
            ]}
          />
        </ConceptCard>

        <BlogCallout kind="pitfall" title="原课件两处小笔误勘误 + 标准 DH vs 改进 DH（防混用！）">
          <p>
            <strong>① 课件勘误（L5P2 P33–P34）：</strong>阅读原 PDF 时留意两处印刷笔误——P33 把 <M>{String.raw`z_{i-1}`}</M> 到 <M>z_i</M> 的夹角误印成了 <M>a_i</M>（正确符号应为扭角 <strong><M>{String.raw`\alpha_i`}</M></strong>）；P34 在平行情形括号中误印为 <M>{String.raw`(a_i = 0)`}</M>（两轴平行时是<strong>扭角 <M>{String.raw`\alpha_i = 0`}</M></strong>，而公垂距仍为 <M>a_i</M>，可选 <M>d_i = 0</M>）。
          </p>
          <p>
            <strong>② 本课统一采用 Standard DH (SDH, Spong 体系)：</strong>顺序为 <strong>先 <M>z</M>（<M>{String.raw`\theta_i, d_i`}</M>）后 <M>x</M>（<M>{String.raw`a_i, \alpha_i`}</M>）</strong>，且 <M>{String.raw`z_{i-1}`}</M> 对应关节 <M>i</M>。切勿与 Craig 教材的 Modified DH（先 <M>x</M> 后 <M>z</M>）混用——两者模板矩阵第三行与第四列元素位置完全不同。
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch5-examples"
        num="06"
        title="课件经典机械臂完整手算精解（2R / RPP 圆柱 / SCARA）"
        bridge="掌握标准 DH 必须亲手走通三类典型构型：全平行（2R）、共线 + 正交相交混合（圆柱 RPP），以及含 180° 翻转的工业水平关节臂（SCARA）。"
      >
        <Prose>
          <p>
            先在下方交互实验室拖动平面 2R/3R 机械臂观察各连杆坐标系与变换矩阵的实时变化，随后逐行攻克三道完整手算例题。
          </p>
        </Prose>

        <StandardDhArmDemo />

        {/* Worked Example 1: Planar 2R (L5P2 P26-27) */}
        <ExerciseBox
          source="Lecture 5 Part 2 · P26–P27 原题 (Warm-Up)"
          title="例题 1 · 平面 2R 肘关节机械臂（Planar Two-Link Elbow）正运动学"
          prompt={
            <p>
              一平面两连杆旋转机械臂，连杆长分别为 <M>a_1, a_2</M>，两关节旋转轴 <M>z_0, z_1</M> 均垂直于纸面向外，关节角为 <M>{String.raw`\theta_1^*, \theta_2^*`}</M>。建立标准 DH 坐标系、列出 DH 参数表，并推导总正运动学矩阵 <M>{String.raw`{}^0 T_2`}</M>。
            </p>
          }
          thinking={
            <p>
              属于最简洁的「情形 2（全部 <M>z</M> 轴平行）」：因 <M>{String.raw`z_0 \parallel z_1 \parallel z_2`}</M>，两行扭角全为 <M>{String.raw`\alpha_i = 0`}</M>；所有原点共面，故偏距全为 <M>{String.raw`d_i = 0`}</M>；只需令 <M>x_1</M> 沿连杆 1、<M>x_2</M> 沿连杆 2 即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '列出标准 DH 参数表',
                  body: (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse rounded-xl bg-(--qi-wash) text-left font-mono text-xs ring-1 ring-inset ring-border">
                        <thead>
                          <tr className="border-b border-border text-muted-foreground">
                            <th className="px-3 py-1.5">Link i</th>
                            <th className="px-3 py-1.5">aᵢ</th>
                            <th className="px-3 py-1.5">αᵢ</th>
                            <th className="px-3 py-1.5">dᵢ</th>
                            <th className="px-3 py-1.5">θᵢ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-foreground">
                          <tr><td className="px-3 py-1.5">1</td><td className="px-3 py-1.5">a₁</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">θ₁*</td></tr>
                          <tr><td className="px-3 py-1.5">2</td><td className="px-3 py-1.5">a₂</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">θ₂*</td></tr>
                        </tbody>
                      </table>
                    </div>
                  ),
                },
                {
                  title: '逐行代入标准 DH 模板矩阵',
                  body: (
                    <MathBlock>{String.raw`{}^0 T_1 = \begin{bmatrix} c_1 & -s_1 & 0 & a_1 c_1 \\ s_1 & c_1 & 0 & a_1 s_1 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad {}^1 T_2 = \begin{bmatrix} c_2 & -s_2 & 0 & a_2 c_2 \\ s_2 & c_2 & 0 & a_2 s_2 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '连乘并用和角公式化简（c₁₂ = cos(θ₁+θ₂), s₁₂ = sin(θ₁+θ₂)）',
                  body: (
                    <MathBlock>{String.raw`{}^0 T_2 = {}^0 T_1 \, {}^1 T_2 = \begin{bmatrix} c_{12} & -s_{12} & 0 & a_1 c_1 + a_2 c_{12} \\ s_{12} & c_{12} & 0 & a_1 s_1 + a_2 s_{12} \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>特值物理验算：</strong>取 <M>{String.raw`\theta_1 = 0^\circ, \theta_2 = 90^\circ`}</M>，机械臂先水平向右伸出 <M>a_1</M>、再竖直向上折出 <M>a_2</M>，末端应在 <M>{String.raw`(a_1, a_2, 0)`}</M>；代入得 <M>{String.raw`x = a_1(1)+a_2(0)=a_1,\; y=a_1(0)+a_2(1)=a_2`}</M> ✓。若是 3R 平面臂，再右乘 <M>{String.raw`{}^2 T_3`}</M> 即得 <M>{String.raw`x = a_1 c_1 + a_2 c_{12} + a_3 c_{123}`}</M>、<M>{String.raw`y = a_1 s_1 + a_2 s_{12} + a_3 s_{123}`}</M>。
            </p>
          }
        />

        {/* Worked Example 2: Cylindrical RPP (L5P2 P28-43) — Core Lecture Example! */}
        <ExerciseBox
          source="Lecture 5 Part 2 · P28–P43 核心大题"
          title="例题 2 · 三连杆圆柱坐标机械臂（Cylindrical RPP）全流程建系与正运动学"
          defaultOpenSolution
          prompt={
            <p>
              考虑一台三自由度 <strong>RPP 圆柱坐标机械臂</strong>：关节 1 为竖直旋转底座（绕 <M>z_0</M> 转 <M>{String.raw`\theta_1^*`}</M>，底座高度常数 <M>d_1</M>），关节 2 为沿竖直轴 <M>z_1</M> 上下伸缩的移动关节（变量 <M>{String.raw`d_2^*`}</M>），关节 3 为沿水平径向轴 <M>z_2</M> 伸缩的移动关节（变量 <M>{String.raw`d_3^*`}</M>，与 <M>z_1</M> 垂直相交）。建立标准 DH 坐标系、列出参数表，并求 <M>{String.raw`{}^0 T_3`}</M>。
            </p>
          }
          thinking={
            <p>
              这是 Lecture 5 Part 2 花 16 页精讲的核心示范题，同时包含「共线平行（<M>z_0</M> 与 <M>z_1</M>）」、「垂直相交（<M>z_1</M> 与 <M>z_2</M>）」以及旋转/移动关节混搭。重点核对 <strong><M>{String.raw`\alpha_2 = -90^\circ`}</M> 的正负号</strong>：伸出右手，大拇指指向 <M>x_2</M>（朝外），四指从竖直向上的 <M>z_1</M> 旋向水平前伸的 <M>z_2</M> 呈顺时针方向，故扭角为 <strong><M>{String.raw`-90^\circ`}</M></strong>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '按 6 步流程建立坐标系（对应 L5P2 P29–P38）',
                  body: (
                    <ul className="qi-arrow-list">
                      <li><M>z_0</M> 沿关节 1 竖直向上，<M>z_1</M> 与 <M>z_0</M> 同轴竖直向上，<M>z_2</M> 沿水平伸缩关节 3 指向外侧（与 <M>z_1</M> 正交相交），<M>z_3</M> 与 <M>z_2</M> 同向。</li>
                      <li><M>O_0</M> 置于底座底部；<M>O_1</M> 沿 <M>z_0</M> 上移常数高度 <M>d_1</M>（<M>x_1</M> 在 <M>{String.raw`\theta_1=0`}</M> 时与 <M>x_0</M> 同向）；<M>O_2</M> 置于 <M>z_1</M> 与 <M>z_2</M> 交点（沿 <M>z_1</M> 升高变量 <M>{String.raw`d_2^*`}</M>），取 <M>x_2</M> 垂直于 <M>(z_1, z_2)</M> 平面且与 <M>x_1</M> 同向（使 <M>{String.raw`\theta_2 = 0`}</M>），于是绕 <M>x_2</M> 从 <M>z_1</M> 转到 <M>z_2</M> 得 <strong><M>{String.raw`\alpha_2 = -90^\circ`}</M></strong>；<M>O_3</M> 沿 <M>z_2</M> 伸出变量 <M>{String.raw`d_3^*`}</M>，<M>{String.raw`x_3 \parallel x_2`}</M>。</li>
                    </ul>
                  ),
                },
                {
                  title: '填写标准 DH 参数表（L5P2 P39）',
                  body: (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse rounded-xl bg-(--qi-wash) text-left font-mono text-xs ring-1 ring-inset ring-border">
                        <thead>
                          <tr className="border-b border-border text-muted-foreground">
                            <th className="px-3 py-1.5">Link i</th>
                            <th className="px-3 py-1.5">aᵢ</th>
                            <th className="px-3 py-1.5">αᵢ</th>
                            <th className="px-3 py-1.5">dᵢ</th>
                            <th className="px-3 py-1.5">θᵢ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-foreground">
                          <tr><td className="px-3 py-1.5">1 (R)</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">0°</td><td className="px-3 py-1.5">d₁ (常数)</td><td className="px-3 py-1.5">θ₁*</td></tr>
                          <tr><td className="px-3 py-1.5">2 (P)</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">−90°</td><td className="px-3 py-1.5">d₂*</td><td className="px-3 py-1.5">0°</td></tr>
                          <tr><td className="px-3 py-1.5">3 (P)</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">0°</td><td className="px-3 py-1.5">d₃*</td><td className="px-3 py-1.5">0°</td></tr>
                        </tbody>
                      </table>
                    </div>
                  ),
                },
                {
                  title: '写出 3 个单步齐次矩阵（L5P2 P40–P42）',
                  body: (
                    <>
                      <MathBlock>{String.raw`{}^0 T_1 = \begin{bmatrix} c_1 & -s_1 & 0 & 0 \\ s_1 & c_1 & 0 & 0 \\ 0 & 0 & 1 & d_1 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^1 T_2 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & -1 & 0 & d_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^2 T_3 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & d_3 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                      <p><em>（注意 <M>{String.raw`{}^1 T_2`}</M> 中 <M>{String.raw`\theta_2=0, \alpha_2=-90^\circ \implies c_{\alpha_2}=0,\; s_{\alpha_2}=-1`}</M>，代入模板得第 2 列 <M>[0, 0, -1]^T</M>、第 3 列 <M>[0, 1, 0]^T</M>。）</em></p>
                    </>
                  ),
                },
                {
                  title: '链式连乘求总矩阵 ⁰T₃（L5P2 P43）',
                  body: (
                    <>
                      <MathBlock>{String.raw`{}^1 T_3 = {}^1 T_2 \, {}^2 T_3 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & d_3 \\ 0 & -1 & 0 & d_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`{}^0 T_3 = {}^0 T_1 \, {}^1 T_3 = \begin{bmatrix} c_1 & 0 & -s_1 & -s_1 d_3 \\ s_1 & 0 & c_1 & c_1 d_3 \\ 0 & -1 & 0 & d_1 + d_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>零位物理验算：</strong>令 <M>{String.raw`\theta_1 = 0^\circ`}</M>，臂架朝 <M>{String.raw`+y_0`}</M> 方向水平伸出 <M>d_3</M>、竖直升高 <M>{String.raw`d_1+d_2`}</M>。代入 <M>{String.raw`{}^0 T_3`}</M> 得末端位置 <M>{String.raw`[0, d_3, d_1+d_2]^T`}</M>，且末端三轴 <M>{String.raw`\hat{\mathbf{x}}_3 = \hat{\mathbf{x}}_0`}</M>、<M>{String.raw`\hat{\mathbf{y}}_3 = -\hat{\mathbf{z}}_0`}</M>、<M>{String.raw`\hat{\mathbf{z}}_3 = \hat{\mathbf{y}}_0`}</M>，与空间几何完全吻合。
            </p>
          }
        />

        <VisualFigure
          src="images/math/ch5_scara.png"
          alt="SCARA 机械臂 RRP 构型三维几何与基座坐标系示意图"
          title="SCARA 机械臂（RRP 构型）三维几何与坐标系示意"
          maxWidth={460}
          caption={
            <>
              SCARA 水平关节机械臂由两个竖直平行的旋转关节（基座高度 <M>d_1</M>、首关节角 <M>{String.raw`\theta_1`}</M> 及第二旋转轴）实现水平面 <M>(x_c, y_c)</M> 高速定位，末端再通过一个竖直向下伸缩的移动关节控制高度 <M>z_c</M>（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        {/* Worked Example 3: SCARA RRP (L5P1 P15) */}
        <ExerciseBox
          source="Lecture 5 Part 1 P15 构型进阶实战"
          title="例题 3 · SCARA 机械臂（RRP 竖直平行三轴）标准 DH 正运动学"
          prompt={
            <p>
              SCARA 机器人由两个水平旋转连杆（长 <M>a_1, a_2</M>，角 <M>{String.raw`\theta_1^*, \theta_2^*`}</M>，底座高 <M>d_1</M>）加上末端一根<strong>竖直向下</strong>伸缩的移动轴（伸出量 <M>{String.raw`d_3^*`}</M>）构成。列出它的标准 DH 表并求 <M>{String.raw`{}^0 T_3`}</M>。
            </p>
          }
          thinking={
            <p>
              结合上方 SCARA 三维示意图，前两根关节轴 <M>z_0, z_1</M> 竖直<strong>向上</strong>，而第 3 关节（插装轴）沿 <M>z_2</M> 竖直<strong>向下</strong>。从向上翻转到向下，绕 <M>x_2</M> 恰好转了 <strong><M>{String.raw`\alpha_2 = 180^\circ`}</M></strong>（即 <M>{String.raw`\cos 180^\circ = -1,\; \sin 180^\circ = 0`}</M>）。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '写出标准 DH 参数表',
                  body: (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse rounded-xl bg-(--qi-wash) text-left font-mono text-xs ring-1 ring-inset ring-border">
                        <thead>
                          <tr className="border-b border-border text-muted-foreground">
                            <th className="px-3 py-1.5">Link i</th>
                            <th className="px-3 py-1.5">aᵢ</th>
                            <th className="px-3 py-1.5">αᵢ</th>
                            <th className="px-3 py-1.5">dᵢ</th>
                            <th className="px-3 py-1.5">θᵢ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border text-foreground">
                          <tr><td className="px-3 py-1.5">1 (R)</td><td className="px-3 py-1.5">a₁</td><td className="px-3 py-1.5">0°</td><td className="px-3 py-1.5">d₁</td><td className="px-3 py-1.5">θ₁*</td></tr>
                          <tr><td className="px-3 py-1.5">2 (R)</td><td className="px-3 py-1.5">a₂</td><td className="px-3 py-1.5">180°</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">θ₂*</td></tr>
                          <tr><td className="px-3 py-1.5">3 (P)</td><td className="px-3 py-1.5">0</td><td className="px-3 py-1.5">0°</td><td className="px-3 py-1.5">d₃*</td><td className="px-3 py-1.5">0°</td></tr>
                        </tbody>
                      </table>
                    </div>
                  ),
                },
                {
                  title: '逐行代入模板写出单步变换矩阵',
                  body: (
                    <MathBlock>{String.raw`{}^0 T_1 = \begin{bmatrix} c_1 & -s_1 & 0 & a_1 c_1 \\ s_1 & c_1 & 0 & a_1 s_1 \\ 0 & 0 & 1 & d_1 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^1 T_2 = \begin{bmatrix} c_2 & s_2 & 0 & a_2 c_2 \\ s_2 & -c_2 & 0 & a_2 s_2 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^2 T_3 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & d_3 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                  ),
                },
                {
                  title: '链式连乘化简总矩阵 ⁰T₃',
                  body: (
                    <MathBlock>{String.raw`{}^0 T_3 = {}^0 T_1 \, {}^1 T_2 \, {}^2 T_3 = \begin{bmatrix} c_{12} & s_{12} & 0 & a_1 c_1 + a_2 c_{12} \\ s_{12} & -c_{12} & 0 & a_1 s_1 + a_2 s_{12} \\ 0 & 0 & -1 & d_1 - d_3 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>物理几何验证：</strong>水平面坐标 <M>{String.raw`(a_1 c_1 + a_2 c_{12},\; a_1 s_1 + a_2 s_{12})`}</M> 与 2R 平面臂完全一致；竖直高度为 <M>{String.raw`z = d_1 - d_3`}</M>——移动轴向下伸出 <M>d_3</M> 越多，夹爪离桌面越近，且 <M>{String.raw`\hat{\mathbf{z}}_3 = [0,0,-1]^T`}</M> 垂直向下。
            </p>
          }
        />

        <BlogCallout kind="template" title="考场 DH 正运动学 30 秒防错清单（交卷前必核 4 条）">
          <p>
            ① <strong>查下标：</strong>第 <M>i</M> 行参数对应从 <M>{String.raw`\{i-1\}`}</M> 到 <M>{String.raw`\{i\}`}</M> 的变换，<M>{String.raw`\theta_i, d_i`}</M> 绕/沿 <strong><M>{String.raw`z_{i-1}`}</M></strong>，而 <M>{String.raw`a_i, \alpha_i`}</M> 沿/绕 <strong><M>x_i</M></strong>。<br />
            ② <strong>查右手系：</strong>算完每张单步矩阵 <M>{String.raw`{}^{i-1}T_i`}</M> 与总矩阵 <M>{String.raw`{}^0 T_n`}</M>，检查左上 <M>{String.raw`3\times 3`}</M> 块每列单位长、列间点积为 0 且 <M>{String.raw`\hat{\mathbf{x}}\times\hat{\mathbf{y}}=\hat{\mathbf{z}}`}</M>。<br />
            ③ <strong>查零位几何：</strong>代入 <M>{String.raw`\theta_i = 0`}</M>（或 <M>{String.raw`90^\circ`}</M>），直接对照机械臂简图核验末端位置 <M>(p_x, p_y, p_z)</M> 与三根末端轴方向，绝大多数正负号笔误都会在此立刻暴露。<br />
            ④ <strong>预告第 6 章：</strong>拿到 <M>{String.raw`{}^0 T_n(\mathbf{q})`}</M> 后，下一章将反解关节角（逆运动学 IK），并对其求导构造速度雅可比矩阵 <M>{String.raw`J(\mathbf{q})`}</M>。
          </p>
        </BlogCallout>

        <ConceptCheck
          question={
            <>
              关于齐次变换矩阵 <M>{String.raw`{}^0\mathbf{T}_1 = \begin{bmatrix} {}^0\mathbf{R}_1 & {}^0\mathbf{p}_1 \\ \mathbf{0}^T & 1 \end{bmatrix}`}</M> 求逆、连续旋转顺序以及标准 DH（SDH）建系规则，以下哪一项完全正确？
            </>
          }
          options={[
            {
              id: 'wrong-inv-dh',
              label: (
                <>
                  逆矩阵右上角平移向量等于 <M>{String.raw`-{}^0\mathbf{p}_1`}</M>；在标准 DH 中，当两相邻关节轴 <M>{String.raw`z_{i-1} \parallel z_i`}</M> 时必有连杆长度 <M>{String.raw`a_i = 0`}</M>
                </>
              ),
              feedback:
                '两处高频易错点均被踩中：① 齐次矩阵逆的右上角必须是 −Rᵀp（需将位移投影到新坐标系 {1}）；② 两 z 轴平行时是连杆扭角 αᵢ = 0，而两平行轴之间的垂距 aᵢ 一般不为 0（这也是原课件 P34 的一处印刷笔误）。',
            },
            {
              id: 'correct-se3-sdh',
              label: (
                <>
                  闭式逆为 <M>{String.raw`{}^1\mathbf{T}_0 = \begin{bmatrix} {}^0\mathbf{R}_1^T & -{}^0\mathbf{R}_1^T\,{}^0\mathbf{p}_1 \\ \mathbf{0}^T & 1 \end{bmatrix}`}</M>；标准 DH 按「先绕/沿 <M>{String.raw`z_{i-1}`}</M>、再沿/绕 <M>x_i</M>」连乘，且 <M>{String.raw`z_{i-1}\parallel z_i`}</M> 时扭角 <M>{String.raw`\alpha_i = 0`}</M>
                </>
              ),
              correct: true,
              feedback: (
                <>
                  正确。闭式逆满足 <M>{String.raw`({}^0\mathbf{T}_1)({}^1\mathbf{T}_0)=\mathbf{I}_4`}</M>；标准 DH（Spong 体系）遵循 <M>{String.raw`\operatorname{Rot}_z(\theta_i)\operatorname{Trans}_z(d_i)\operatorname{Trans}_x(a_i)\operatorname{Rot}_x(\alpha_i)`}</M>，两 <M>z</M> 轴平行时扭角 <M>{String.raw`\alpha_i = 0`}</M>，且常选公垂线穿过 <M>{String.raw`O_{i-1}`}</M> 使 <M>d_i = 0</M>。
                </>
              ),
            },
            {
              id: 'wrong-prepost',
              label: (
                <>
                  连续刚体旋转时，绕当前动系（Current Frame）继续旋转应<strong>左乘</strong>新旋转矩阵，绕固定参考系旋转应<strong>右乘</strong>
                </>
              ),
              feedback: (
                <>
                  左右乘方向写反了：绕固定参考系旋转用<strong>左乘</strong>（<M>{String.raw`R_{\text{new}} R_{\text{old}}`}</M>），绕当前动系旋转用<strong>右乘</strong>（<M>{String.raw`R_{\text{old}} R_{\text{new}}`}</M>，对应下标链式消去 <M>{String.raw`{}^0 R_2 = {}^0 R_1\,{}^1 R_2`}</M>）。
                </>
              ),
            },
          ]}
        />

        <CompareDuo
          leftLabel="第 5 章核心成果"
          rightLabel="下一章衔接"
          left={
            <p>
              已建立从关节空间 <M>{String.raw`\mathbf{q}`}</M> 到三维末端位姿 <M>{String.raw`{}^0 T_n(\mathbf{q}) \in SE(3)`}</M> 的完整标准 DH 正运动学流水线。
            </p>
          }
          right={
            <p>
              进入<strong>第 6 章 · 逆运动学与速度雅可比</strong>，学习如何从目标位姿反求关节角，并结合第 4 章的 SVD 伪逆处理机械臂奇异位形。
            </p>
          }
        />

        <ReferenceVideos codes={['D2_10', 'D2_11', 'D2_12', 'D2_13', 'D2_14', 'D3_01', 'D3_02', 'L5']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
