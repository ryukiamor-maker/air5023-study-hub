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
  StandardDhArmDemo,
  TransformComposeDemo,
} from '@/src/components/demos/Chapter5Demos';
import type { RouteId } from '@/src/context/StudyContext';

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
      metaLine="Lecture 5 Part 1 & 2 · 刚体三维位姿、SO(3)/SE(3) 变换与标准 DH 参数正运动学全套例题"
      title="机器人刚体位姿、齐次变换与标准 DH 正运动学：从空间几何到 4×4 矩阵连乘"
      subtitle="前 4 章练就了全套线性代数内功，从第 5 章起正式进入硬核机器人学！如何用数字精确描述“机械手在空间哪儿、朝哪儿转”？怎么把 6 个关节角一键算出末端夹爪的 3D 位姿？吃透旋转矩阵、齐次变换与标准 DH 四步连乘，后续逆运动学与雅可比将一路顺风！"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 5 part 1-Robot Kinematics(1)', label: 'Lecture 5 Part 1' },
        { id: 'Lecture 5 part 2-More Forward Kinematics', label: 'Lecture 5 Part 2' },
      ]}
      prevChapter={{ route: 'blog-ch4' as RouteId, label: '第 4 章 · 矩阵分解与 SVD' }}
      nextChapter={{ route: 'blog-ch6' as RouteId, label: '第 6 章 · 逆运动学与雅可比' }}
    >
      {/* 01 */}
      <BlogSection id="ch5-intro" num="01" title="运动学全景：机械臂构型、自由度与刚体位姿">
        <Prose>
          <p>
            <strong>运动学（Kinematics）</strong>只关心“几何运动本身”（位置、姿态、速度、加速度），<strong>不管力和力矩</strong>（管力和质量的那部分叫动力学 Dynamics）。机器人运动学分一正一反两个核心问题（Lecture 5 Part 1 P3–P6）：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>正运动学（Forward Kinematics, FK — 本章主角）：</strong>已知每个电机的关节变量 <M>{String.raw`\mathbf{q} = [q_1, \dots, q_n]^T`}</M>，求末端执行器（夹爪）的 3D 位置与姿态。<strong>解一定唯一！</strong>
            </li>
            <li>
              <strong>逆运动学（Inverse Kinematics, IK — 第 6 章）：</strong>已知希望夹爪去的目标位姿，反推电机该转多少度。<strong>常常有多解（如手肘朝上/朝下）甚至无解！</strong>
            </li>
          </ul>
          <p>
            一根典型的<strong>串联机械臂（Serial Manipulator）</strong>由 <M>n</M> 个关节（Joints）和 <M>n+1</M> 根刚性连杆（Links）首尾相连构成：<strong>连杆 0（Link 0）</strong>是固定在地面上的基座，第 <M>i</M> 号关节（Joint <M>i</M>）连接连杆 <M>i-1</M> 与连杆 <M>i</M>。工业机器人 99% 只用两种 1-DOF 关节：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>旋转关节（Revolute, R）：</strong>绕轴转角度 <M>{String.raw`q_i = \theta_i`}</M>（像门合页/手肘）。
            </li>
            <li>
              <strong>移动关节（Prismatic, P）：</strong>沿轴伸缩距离 <M>{String.raw`q_i = d_i`}</M>（像抽屉滑轨/液压缸）。
            </li>
          </ul>
          <p>
            <strong>空间刚体位姿与自由度（DOF）：</strong>三维空间中一个自由刚体（如无人机或机械臂夹爪）需要且仅需要 <strong>6 个独立坐标</strong> 就能唯一锁死它的<strong>位姿（Pose = Position + Orientation）</strong>：3 个平移位置 <M>(x, y, z)</M> + 3 个旋转姿态角。对一般机构，可用 <strong>Grübler 自由度公式</strong> 速算自由度：
          </p>
          <MathBlock label="GRUBLER'S MOBILITY FORMULA">{String.raw`\text{DOF} = m(N - 1 - J) + \sum_{i=1}^{J} f_i`}</MathBlock>
          <p>
            其中空间机构取 <M>m=6</M>（平面机构取 <M>m=3</M>），<M>N</M> 为总连杆数（含固定基座），<M>J</M> 为关节数，<M>{String.raw`f_i`}</M> 为第 <M>i</M> 个关节的自由度。对于开链串联臂（<M>{String.raw`N = J + 1`}</M> 且全为 1-DOF 关节），第一项 <M>{String.raw`N - 1 - J = 0`}</M>，直接简化为 <strong><M>{String.raw`\text{DOF} = n`}</M>（有几个单自由度关节就有几个自由度）</strong>！
          </p>
        </Prose>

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
                <td className="px-3.5 py-2.5">三轴互相垂直平移（如 3D 打印机/龙门机床），工作空间为长方体</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">关节型臂 (Articulated / Elbow)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">RRR</td>
                <td className="px-3.5 py-2.5">腰部 <M>z_0</M> 竖直、肩部 <M>{String.raw`z_1\perp z_0`}</M>、肘部 <M>{String.raw`z_2\parallel z_1`}</M>（最像人类手臂，如 PUMA/UR）</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">球形臂 (Spherical / Stanford)</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">RRP</td>
                <td className="px-3.5 py-2.5">两正交旋转关节瞄准方位 + 一根伸缩长臂（球坐标系）</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">SCARA 水平关节臂</td>
                <td className="px-3.5 py-2.5 font-mono text-xs">RRP (竖直平行)</td>
                <td className="px-3.5 py-2.5"><M>{String.raw`z_0 \parallel z_1 \parallel z_2`}</M> 全部竖直！水平高速定位 + 竖直垂直插装芯片</td>
              </tr>
            </tbody>
          </table>
        </div>

        <InlineVideoStrip
          label="本章前半配套视频（林沛群旋转矩阵 01/02 + 欧拉角 + 坐标映射 Mapping + 齐次变换矩阵）"
          codes={['D2_10', 'D2_11', 'D2_12', 'D2_13', 'D2_14', 'L5']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch5-rot" num="02" title="旋转矩阵 SO(3)：三轴模板与「左乘固定、右乘动系」铁律">
        <Prose>
          <p>
            怎么用数学精确描述一个物体的朝向？在物体上牢牢钉死一个右手坐标系 <M>{String.raw`\{1\}`}</M>（三个互相垂直的单位轴 <M>{String.raw`\hat{\mathbf{x}}_1, \hat{\mathbf{y}}_1, \hat{\mathbf{z}}_1`}</M>），然后把这三根新坐标轴<strong>在旧坐标系 <M>{String.raw`\{0\}`}</M> 下的坐标按列排在一起</strong>，就得到了大名鼎鼎的 <strong>3×3 旋转矩阵（Rotation Matrix）<M>{String.raw`{}^0 R_1`}</M></strong>：
          </p>
          <MathBlock label="GEOMETRIC MEANING OF ROTATION MATRIX (L5P1 P25)">{String.raw`{}^0 R_1 = \begin{bmatrix} {}^0\hat{\mathbf{x}}_1 & {}^0\hat{\mathbf{y}}_1 & {}^0\hat{\mathbf{z}}_1 \end{bmatrix} = \begin{bmatrix} \hat{\mathbf{x}}_1\cdot\hat{\mathbf{x}}_0 & \hat{\mathbf{y}}_1\cdot\hat{\mathbf{x}}_0 & \hat{\mathbf{z}}_1\cdot\hat{\mathbf{x}}_0 \\ \hat{\mathbf{x}}_1\cdot\hat{\mathbf{y}}_0 & \hat{\mathbf{y}}_1\cdot\hat{\mathbf{y}}_0 & \hat{\mathbf{z}}_1\cdot\hat{\mathbf{y}}_0 \\ \hat{\mathbf{x}}_1\cdot\hat{\mathbf{z}}_0 & \hat{\mathbf{y}}_1\cdot\hat{\mathbf{z}}_0 & \hat{\mathbf{z}}_1\cdot\hat{\mathbf{z}}_0 \end{bmatrix} \in SO(3)`}</MathBlock>
          <p>
            记住这句<strong>救命口诀</strong>：<strong>“<M>{String.raw`{}^0 R_1`}</M> 的第 1、2、3 列，分别是新系 <M>{String.raw`\{1\}`}</M> 的 <M>x, y, z</M> 轴在旧系 <M>{String.raw`\{0\}`}</M> 里的方向向量！”</strong>（而它的 3 行，则是旧系三轴在新系里的方向——所以反向旋转 <M>{String.raw`{}^1 R_0`}</M> 恰好就是转置 <M>{String.raw`{}^0 R_1^T`}</M>！）。
          </p>
          <p>
            所有合法的 3D 旋转矩阵组成<strong>特殊正交群 <M>{String.raw`SO(3)`}</M></strong>，满足两大充要条件：① 正交性 <M>{String.raw`R^T R = I_3`}</M>（即 <M>{String.raw`R^{-1} = R^T`}</M>，保持向量长度与夹角不变）；② 右手系保向性 <M>{String.raw`\det(R) = +1`}</M>（若 <M>{String.raw`\det(R)=-1`}</M> 则是照镜子反射，刚体无法物理实现！）。
          </p>
          <p>
            <strong>三个基本旋转矩阵（Elementary Rotations，考场滚瓜烂熟）：</strong>
          </p>
          <MathBlock label="ELEMENTARY ROTATION MATRICES (L5P1 P24)">{String.raw`R_x(\theta) = \begin{bmatrix} 1 & 0 & 0 \\ 0 & c_\theta & -s_\theta \\ 0 & s_\theta & c_\theta \end{bmatrix}, \quad R_y(\theta) = \begin{bmatrix} c_\theta & 0 & \mathbf{s_\theta} \\ 0 & 1 & 0 \\ \mathbf{-s_\theta} & 0 & c_\theta \end{bmatrix}, \quad R_z(\theta) = \begin{bmatrix} c_\theta & -s_\theta & 0 \\ s_\theta & c_\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
        </Prose>

        <BlogCallout kind="pitfall" title="90% 新手会写反的两大坑：R_y 的正负号 & 左乘 vs 右乘！">
          <p>
            <strong>坑 1 · <M>{String.raw`R_y(\theta)`}</M> 的 <M>{String.raw`\sin\theta`}</M> 符号与 <M>R_x, R_z</M> 相反！</strong>为什么？按右手循环 <M>{String.raw`x \to y \to z \to x`}</M>：绕 <M>y</M> 转时是 <M>z</M> 转向 <M>x</M>，所以 <M>z</M> 轴的 <M>x</M> 分量是 <M>{String.raw`+\sin\theta`}</M>（第 1 行第 3 列），而 <M>x</M> 轴的 <M>z</M> 分量是 <M>{String.raw`-\sin\theta`}</M>（第 3 行第 1 列）！考试默写完立刻核对这一格！
          </p>
          <p>
            <strong>坑 2 · 连续两次旋转，到底乘在左边还是右边？</strong>背死全课程最值钱的 8 字口诀：
          </p>
          <MathBlock label="PREMULTIPLY (FIXED) VS POSTMULTIPLY (CURRENT)">{String.raw`\text{绕}\mathbf{固定参考系\;\{0\}}\text{旋转} \implies \mathbf{左乘}\; (R_{\text{new}} R_{\text{old}}), \qquad \text{绕}\mathbf{当前动系\;\{1\}}\text{旋转} \implies \mathbf{右乘}\; (R_{\text{old}} R_{\text{new}})`}</MathBlock>
          <p>
            一秒推导不死背：右乘其实就是坐标系链式消元 <M>{String.raw`{}^0 R_2 = {}^0 R_1 \, {}^1 R_2`}</M>（上下标 “1” 贴在一起消掉！因为第二次旋转 <M>{String.raw`{}^1 R_2`}</M> 是相对当前动系 <M>{String.raw`\{1\}`}</M> 定义的！）。
          </p>
        </BlogCallout>

        <Prose>
          <p>
            最后，Lecture 5 Part 1 P25–27 特别强调同一个矩阵 <M>{String.raw`{}^0 R_1`}</M> 的<strong>三种等价身份</strong>（考试概念题常考）：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>① 姿态描述（Description）：</strong>描述坐标系 <M>{String.raw`\{1\}`}</M> 相对于 <M>{String.raw`\{0\}`}</M> 的朝向。
            </li>
            <li>
              <strong>② 坐标映射（Coordinate Mapping）：</strong>空间中同一个静止点，把它在 <M>{String.raw`\{1\}`}</M> 里的坐标翻译成 <M>{String.raw`\{0\}`}</M> 里的坐标：<M>{String.raw`{}^0 \mathbf{p} = {}^0 R_1 \, {}^1 \mathbf{p}`}</M>。
            </li>
            <li>
              <strong>③ 主动旋转算子（Active Operator）：</strong>在同一个坐标系 <M>{String.raw`\{0\}`}</M> 里，把一个向量 <M>{String.raw`{}^0 \mathbf{p}`}</M> 物理旋转成新向量 <M>{String.raw`{}^0 \mathbf{q} = R \, {}^0 \mathbf{p}`}</M>。
            </li>
          </ul>
        </Prose>
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch5-orient" num="03" title="Z-Y-X 欧拉角、万向锁、等效轴角与四元数">
        <Prose>
          <p>
            旋转矩阵有 9 个数字，却要受 6 条正交约束（实际只有 3 个自由度），存起来略显冗余。Lecture 5 Part 1 P22 列出了机器人学全部 <strong>5 种姿态表示法</strong>，其中本课重点推导了 <strong>Z-Y-X 欧拉角（Yaw–Pitch–Roll）</strong>：
          </p>
          <p>
            <strong>1. Z-Y-X 欧拉角 <M>{String.raw`(\alpha, \beta, \gamma)`}</M>（L5P1 P30–31）：</strong>每次绕<strong>当前动系</strong>依次转三次——先绕 <M>z</M> 偏航（Yaw）<M>{String.raw`\alpha`}</M>，再绕新的 <M>y'</M> 俯仰（Pitch）<M>{String.raw`\beta`}</M>，最后绕最新的 <M>x''</M> 横滚（Roll）<M>{String.raw`\gamma`}</M>。按“动系右乘”铁律连乘展开：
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
            <strong>神奇等价定理（固定角 vs 欧拉角）：</strong>按相反顺序绕<strong>固定系</strong>先 <M>{String.raw`X(\gamma)`}</M>、再 <M>{String.raw`Y(\beta)`}</M>、再 <M>{String.raw`Z(\alpha)`}</M> 旋转（左乘 <M>{String.raw`R_z(\alpha) R_y(\beta) R_x(\gamma)`}</M>），得到的矩阵和动系 Z-Y-X 欧拉角<strong>一模一样</strong>！
          </p>
          <p>
            <strong>2. 欧拉角的致命死穴——万向锁（Gimbal Lock）：</strong>把俯仰角 <M>{String.raw`\beta = 90^\circ`}</M>（即 <M>{String.raw`c_\beta = 0, s_\beta = 1`}</M>）代入上面矩阵，利用和差化积公式立刻惊现：
          </p>
          <MathBlock label="GIMBAL LOCK AT PITCH = +90 DEG">{String.raw`R_{ZYX}(\alpha, 90^\circ, \gamma) = \begin{bmatrix} 0 & -\sin(\alpha - \gamma) & \cos(\alpha - \gamma) \\ 0 & \cos(\alpha - \gamma) & \sin(\alpha - \gamma) \\ -1 & 0 & 0 \end{bmatrix}`}</MathBlock>
          <p>
            矩阵里只剩下组合 <M>{String.raw`\alpha - \gamma`}</M>！此时原始 <M>z</M> 轴与两次旋转后的 <M>x''</M> 轴重合，<strong>姿态凭空丢了 1 个自由度</strong>，反求 <M>{String.raw`\alpha, \gamma`}</M> 会出现无穷多解且角速度飙升（阿波罗登月飞船曾差点栽在它手里）。
          </p>
          <p>
            <strong>3. 等效轴角（Axis–Angle）与 Rodrigues 公式：</strong>欧拉定理证明，三维空间任意复杂旋转都等价于“绕某根单位轴 <M>{String.raw`\hat{\mathbf{k}} = [k_x, k_y, k_z]^T`}</M> 一次性转过角度 <M>{String.raw`\theta`}</M>”。写成反对称叉乘矩阵 <M>{String.raw`[\hat{\mathbf{k}}]_\times`}</M> 后，Rodrigues 旋转公式直接给出旋转矩阵：
          </p>
          <MathBlock label="RODRIGUES ROTATION FORMULA">{String.raw`R(\hat{\mathbf{k}}, \theta) = I_3 + \sin\theta\,[\hat{\mathbf{k}}]_\times + (1 - \cos\theta)\,[\hat{\mathbf{k}}]_\times^2, \qquad [\hat{\mathbf{k}}]_\times = \begin{bmatrix} 0 & -k_z & k_y \\ k_z & 0 & -k_x \\ -k_y & k_x & 0 \end{bmatrix}`}</MathBlock>
          <p>
            <strong>4. 单位四元数（Unit Quaternions）：</strong>用 4 个数 <M>{String.raw`\mathbf{q} = (\cos\frac{\theta}{2},\; \hat{\mathbf{k}}\sin\frac{\theta}{2})`}</M> 编码轴角（满足 <M>{String.raw`\|\mathbf{q}\|=1`}</M>）。它只有 4 个参数、<strong>彻底无万向锁</strong>、球面插值（SLERP）极丝滑，是 ROS、无人机飞控与游戏引擎内部存储姿态的绝对工业标准！
          </p>
        </Prose>

        {/* 5 Orientation representations comparison table */}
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
                <td className="px-3.5 py-2.5"><strong>有万向锁!</strong></td>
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
      <BlogSection id="ch5-se3" num="04" title="齐次变换 SE(3)：把旋转与平移打包成 4×4 矩阵">
        <Prose>
          <p>
            真实机械臂的每一根连杆既会<strong>旋转</strong>又会<strong>平移</strong>。如果每次都写 <M>{String.raw`{}^0\mathbf{p} = {}^0 R_1 \, {}^1\mathbf{p} + {}^0\mathbf{d}_1`}</M>，连乘 6 个关节就会嵌套出密密麻麻的括号地狱。
          </p>
          <p>
            于是我们用了一个天才的升维戏法：给每个 3D 点尾巴补一个 “1” 变成 4 维齐次坐标 <M>{String.raw`\tilde{\mathbf{p}} = [\mathbf{p}^T, 1]^T`}</M>，把旋转 <M>{String.raw`{}^0 R_1`}</M> 和原点平移 <M>{String.raw`{}^0\mathbf{p}_1`}</M> 打包进一个 <strong>4×4 齐次变换矩阵（Homogeneous Transformation Matrix, <M>{String.raw`SE(3)`}</M>）</strong>：
          </p>
          <MathBlock label="HOMOGENEOUS TRANSFORMATION & CLOSED-FORM INVERSE (L5P2 P8-9)">{String.raw`{}^0 T_1 = \begin{bmatrix} {}^0 R_1 & {}^0\mathbf{p}_1 \\ \mathbf{0}^T & 1 \end{bmatrix}, \qquad {}^1 T_0 = ({}^0 T_1)^{-1} = \begin{bmatrix} {}^0 R_1^T & -{}^0 R_1^T \, {}^0\mathbf{p}_1 \\ \mathbf{0}^T & 1 \end{bmatrix}`}</MathBlock>
          <p>
            <strong>千万别用高斯消元去求 4×4 矩阵的逆！</strong>上面的<strong>闭式求逆公式</strong>（L5P2 P8–9）直接用分块矩阵一口气写出：左上角直接转置 <M>{String.raw`R^T`}</M>，右上角是 <strong><M>{String.raw`-R^T \mathbf{p}`}</M></strong>（注意<strong>绝不是</strong>简单加负号 <M>{String.raw`-\mathbf{p}`}</M>，因为原点位移向量也要投影到新坐标系里！）。
          </p>
          <p>
            打包成 4×4 后，整条 6 自由度机械臂的坐标传递就变成极其优雅的<strong>链式连乘</strong>（贴在一起的上下标依次约掉）：
          </p>
          <MathBlock label="FORWARD KINEMATICS CHAIN">{String.raw`{}^0 T_6 = {}^0 T_1 \, {}^1 T_2 \, {}^2 T_3 \, {}^3 T_4 \, {}^4 T_5 \, {}^5 T_6`}</MathBlock>
          <p>
            先动手操作下面的交互沙盒，亲眼验证 Lecture 5 Part 2 P11–13 的经典核心定理：<strong>为什么 <M>{String.raw`D\cdot R`}</M> 既是“固定系先转后移”又是“动系先移后自转”，而反过来乘 <M>{String.raw`R\cdot D`}</M> 会把整个坐标系甩飞！</strong>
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
              第 (1) 问先写出 <M>{String.raw`\cos 90^\circ = 0, \sin 90^\circ = 1`}</M> 的 <M>R</M> 和 <M>D</M>，亲自乘两遍 <M>DR</M> 和 <M>RD</M> 感受矩阵乘法顺序的威力！第 (2) 问直接右乘 <M>{String.raw`{}^0 T_2 = {}^0 T_1 {}^1 T_2`}</M>（因为第 2 步相对当前动系 <M>{String.raw`\{1\}`}</M> 给出）。
            </p>
          }
          solution={
            <>
              <p><strong>(1) 计算 <M>{String.raw`{}^0 T_1 = D R`}</M>、反序 <M>{String.raw`R D`}</M> 与闭式逆 <M>{String.raw`{}^1 T_0`}</M>：</strong></p>
              <MathBlock>{String.raw`D R = \begin{bmatrix}1&0&0&3\\0&1&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix} \begin{bmatrix}0&-1&0&0\\1&0&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix} = \begin{bmatrix}0&-1&0&3\\1&0&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`R D = \begin{bmatrix}0&-1&0&0\\1&0&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix} \begin{bmatrix}1&0&0&3\\0&1&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix} = \begin{bmatrix}0&-1&0&-2\\1&0&0&3\\0&0&1&0\\0&0&0&1\end{bmatrix} \neq D R`}</MathBlock>
              <p>
                作用于 <M>{String.raw`{}^1\tilde{\mathbf{p}} = [1, 0, 0, 1]^T`}</M>：<M>{String.raw`(DR){}^1\tilde{\mathbf{p}} = [3, 3, 0, 1]^T`}</M>，而 <M>{String.raw`(RD){}^1\tilde{\mathbf{p}} = [-2, 4, 0, 1]^T`}</M>（原点 <M>(3,2)</M> 被旋转到了 <M>(-2,3)</M>！）。
              </p>
              <p>闭式求逆（<M>{String.raw`-R^T\mathbf{p} = -\begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix}\begin{bmatrix}3\\2\\0\end{bmatrix} = \begin{bmatrix}-2\\3\\0\end{bmatrix}`}</M>）：</p>
              <MathBlock>{String.raw`{}^1 T_0 = ({}^0 T_1)^{-1} = \begin{bmatrix} 0 & 1 & 0 & -2 \\ -1 & 0 & 0 & 3 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>

              <p><strong>(2) 链式连乘求 <M>{String.raw`{}^0 T_2`}</M> 与 <M>{String.raw`{}^0 \mathbf{p}`}</M>：</strong></p>
              <MathBlock>{String.raw`{}^1 T_2 = \begin{bmatrix}1&0&0&0\\0&0&1&0\\0&-1&0&4\\0&0&0&1\end{bmatrix} \implies {}^0 T_2 = {}^0 T_1 \, {}^1 T_2 = \begin{bmatrix}0&-1&0&3\\1&0&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix} \begin{bmatrix}1&0&0&0\\0&0&1&0\\0&-1&0&4\\0&0&0&1\end{bmatrix} = \begin{bmatrix}0&0&-1&3\\1&0&0&2\\0&-1&0&4\\0&0&0&1\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`{}^0 \tilde{\mathbf{p}} = {}^0 T_2 \, {}^2 \tilde{\mathbf{p}} = \begin{bmatrix}0&0&-1&3\\1&0&0&2\\0&-1&0&4\\0&0&0&1\end{bmatrix} \begin{bmatrix}1\\2\\0\\1\end{bmatrix} = \begin{bmatrix}3\\3\\2\\1\end{bmatrix} \implies {}^0\mathbf{p} = \begin{bmatrix}3\\3\\2\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>检查技巧：</strong>看 <M>{String.raw`{}^0 T_2`}</M> 的左上角 <M>{String.raw`3\times 3`}</M> 块——每一列都是单位轴且两两正交，而且 <M>{String.raw`\det = +1`}</M>（验证：<M>{String.raw`\hat{\mathbf{x}}_2 \times \hat{\mathbf{y}}_2 = [0,1,0]^T \times [0,0,-1]^T = [-1,0,0]^T = \hat{\mathbf{z}}_2`}</M> ✓）！每乘完一次齐次矩阵都花 5 秒查一下右手系，就能秒抓正负号笔误！
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch5-dh" num="05" title="标准 DH 参数法（SDH）：建系公理、4 个参数与开卷必抄矩阵">
        <Prose>
          <p>
            理论上，描述两根相邻连杆之间的刚体变换需要 6 个参数（3 个平移 + 3 个旋转）。但 1955 年 Denavit 与 Hartenberg 发现：只要在建坐标系时聪明地加 <strong>2 条几何约束公理（DH1 &amp; DH2）</strong>，每个连杆的参数瞬间从 6 个压缩到 <strong>仅剩 4 个参数 <M>{String.raw`(a_i, \alpha_i, d_i, \theta_i)`}</M></strong>！
          </p>
          <p>
            <strong>两条神圣建系公理（Lecture 5 Part 2 P22–23）：</strong><br />
            • <strong>(DH1)</strong> <M>{String.raw`\hat{\mathbf{x}}_i`}</M> 必须垂直于 <M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M>（<M>{String.raw`\hat{\mathbf{x}}_i \perp \hat{\mathbf{z}}_{i-1}`}</M>）；<br />
            • <strong>(DH2)</strong> <M>{String.raw`\hat{\mathbf{x}}_i`}</M> 必须与 <M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M> 相交！
          </p>
          <p>
            满足这两条公理后，从坐标系 <M>{String.raw`\{i-1\}`}</M> 走到 <M>{String.raw`\{i\}`}</M> 只需要按固定顺序执行 <strong>4 个“单轴动系动作”（先沿/绕旧 <M>{String.raw`z_{i-1}`}</M> 做完，再沿/绕新 <M>{String.raw`x_i`}</M> 做完）</strong>：
          </p>
          <MathBlock label="STANDARD DH 4-STEP PRODUCT (OPEN-BOOK MUST-COPY!)">{String.raw`\begin{aligned}
{}^{i-1}T_i &= \operatorname{Rot}(z, \theta_i)\,\operatorname{Trans}(z, d_i)\,\operatorname{Trans}(x, a_i)\,\operatorname{Rot}(x, \alpha_i) \\
&= \begin{bmatrix}
c_{\theta_i} & -s_{\theta_i} c_{\alpha_i} & s_{\theta_i} s_{\alpha_i} & a_i c_{\theta_i} \\
s_{\theta_i} & c_{\theta_i} c_{\alpha_i} & -c_{\theta_i} s_{\alpha_i} & a_i s_{\theta_i} \\
0 & s_{\alpha_i} & c_{\alpha_i} & d_i \\
0 & 0 & 0 & 1
\end{bmatrix}
\end{aligned}`}</MathBlock>
        </Prose>

        {/* 4 DH parameters cheat-sheet table */}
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
                <td className="px-3.5 py-2.5 font-mono font-bold text-(--qi-k-tools)">θᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">关节角 (Joint Angle)</td>
                <td className="px-3.5 py-2.5"><strong>绕 <M>{String.raw`z_{i-1}`}</M></strong>，从 <M>{String.raw`x_{i-1}`}</M> 转到 <M>x_i</M>（右手定则）</td>
                <td className="px-3.5 py-2.5">旋转关节 (R) 为变量 <M>{String.raw`\theta_i^*`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-bold text-(--qi-k-tools)">dᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">连杆偏距 (Link Offset)</td>
                <td className="px-3.5 py-2.5"><strong>沿 <M>{String.raw`z_{i-1}`}</M></strong>，从原点 <M>{String.raw`O_{i-1}`}</M> 到 <M>x_i</M> 交点的有向距离</td>
                <td className="px-3.5 py-2.5">移动关节 (P) 为变量 <M>{String.raw`d_i^*`}</M></td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-bold text-(--qi-k-chat)">aᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">连杆长度 (Link Length)</td>
                <td className="px-3.5 py-2.5"><strong>沿 <M>x_i</M></strong>，从 <M>{String.raw`z_{i-1}`}</M> 到 <M>z_i</M> 的公垂线距离</td>
                <td className="px-3.5 py-2.5">固定结构常数</td>
              </tr>
              <tr>
                <td className="px-3.5 py-2.5 font-mono font-bold text-(--qi-k-chat)">αᵢ</td>
                <td className="px-3.5 py-2.5 font-semibold text-foreground">连杆扭角 (Link Twist)</td>
                <td className="px-3.5 py-2.5"><strong>绕 <M>x_i</M></strong>，从 <M>{String.raw`z_{i-1}`}</M> 转到 <M>z_i</M>（右手定则）</td>
                <td className="px-3.5 py-2.5">固定结构常数</td>
              </tr>
            </tbody>
          </table>
        </div>

        <StepWalkthrough
          title="标准 DH 建系 6 步 SOP（Lecture 5 Part 2 P29–38 完全版）"
          steps={[
            {
              label: '① 标出所有 z 轴',
              content: (
                <p>
                  <strong>先定所有 <M>z</M> 轴（最容易错下标！）：</strong>标准 DH 规定 <strong><M>{String.raw`\hat{\mathbf{z}}_{i-1}`}</M> 沿第 <M>i</M> 号关节的运动轴线</strong>（即 <M>{String.raw`z_0`}</M> 沿关节 1，<M>{String.raw`z_1`}</M> 沿关节 2，…，<M>{String.raw`z_{n-1}`}</M> 沿关节 <M>n</M>）。正方向可任选，通常选能让最多参数为 0 的方向。
                </p>
              ),
            },
            {
              label: '② 建立基座系 {0}',
              content: (
                <p>
                  把基座原点 <M>{String.raw`O_0`}</M> 放在 <M>z_0</M> 轴上任意方便处（常放在桌面或关节 1 中心）；任选垂直于 <M>z_0</M> 的 <M>x_0</M> 轴，再由右手定则确定 <M>{String.raw`y_0 = z_0 \times x_0`}</M>。
                </p>
              ),
            },
            {
              label: '③ 逐个建立 {1}…{n−1}',
              content: (
                <div className="flex flex-col gap-1.5">
                  <p>按相邻两轴 <M>{String.raw`z_{i-1}`}</M> 与 <M>z_i</M> 的 3 种空间位置关系，唯一确定 <M>O_i</M> 与 <M>x_i</M>：</p>
                  <p>• <strong>情形 1 · 异面（不共面）：</strong>取 <M>x_i</M> 沿公垂线（从 <M>{String.raw`z_{i-1}`}</M> 指向 <M>z_i</M>），<M>O_i</M> 放在公垂线与 <M>z_i</M> 的交点。</p>
                  <p>• <strong>情形 2 · 平行（<M>{String.raw`\alpha_i = 0`}</M>）：</strong>公垂线有无数条！挑穿过 <M>{String.raw`O_{i-1}`}</M> 的那一条，立刻免费白嫖 <strong><M>{String.raw`d_i = 0`}</M></strong>！</p>
                  <p>• <strong>情形 3 · 相交（<M>{String.raw`a_i = 0`}</M>）：</strong>直接把 <M>O_i</M> 放在交点上，取 <M>x_i</M> 垂直于 <M>{String.raw`z_{i-1}, z_i`}</M> 所在平面（<M>{String.raw`\pm z_{i-1}\times z_i`}</M>）。</p>
                </div>
              ),
            },
            {
              label: '④ 放置末端系 {n}',
              content: (
                <p>
                  将 <M>O_n</M> 放在夹爪中心（Tool Center Point）。通常让 <M>z_n</M> 沿夹爪接近方向（或直接与 <M>{String.raw`z_{n-1}`}</M> 同向以减少非零扭角），并保证 <M>{String.raw`x_n \perp z_{n-1}`}</M> 且与之相交。
                </p>
              ),
            },
            {
              label: '⑤ 抄写 DH 参数表',
              content: (
                <p>
                  按行 <M>{String.raw`i = 1, 2, \dots, n`}</M> 读出每根连杆的 <M>{String.raw`(a_i, \alpha_i, d_i, \theta_i)`}</M> 填入表格，并在运动变量右上角打星号 <M>*</M>（旋转关节标 <M>{String.raw`\theta_i^*`}</M>，移动关节标 <M>{String.raw`d_i^*`}</M>）。
                </p>
              ),
            },
            {
              label: '⑥ 套公式连乘 ⁰Tₙ',
              content: (
                <p>
                  把表格每一行直接代入上面的标准 DH 4×4 模板写出 <M>{String.raw`{}^0 T_1, {}^1 T_2, \dots, {}^{n-1}T_n`}</M>，最后依次右乘 <M>{String.raw`{}^0 T_n = {}^0 T_1 \cdots {}^{n-1}T_n`}</M>，并用特殊角度（如所有关节取 0）做物理直觉验算！
                </p>
              ),
            },
          ]}
        />

        <BlogCallout kind="pitfall" title="原课件两处小笔误勘误 + 标准 DH vs 改进 DH（防混用！）">
          <p>
            <strong>① 课件勘误（L5P2 P33–34）：</strong>读原 PDF 时别被两个小印刷笔误带偏——P33 把 <M>{String.raw`z_{i-1}`}</M> 到 <M>z_i</M> 的夹角误印成了 <M>a_i</M>（正确符号是扭角 <strong><M>{String.raw`\alpha_i`}</M></strong>）；P34 在平行情形括号里误印成 <M>{String.raw`(a_i = 0)`}</M>（两轴平行时是<strong>扭角 <M>{String.raw`\alpha_i = 0`}</M></strong>，而公垂距仍为 <M>a_i</M>，可选 <M>d_i = 0</M>）。
          </p>
          <p>
            <strong>② 记住本课用的是 Standard DH (SDH, Spong 体系)：</strong>顺序是 <strong>先 <M>z</M>（<M>{String.raw`\theta_i, d_i`}</M>）后 <M>x</M>（<M>{String.raw`a_i, \alpha_i`}</M>）</strong>，且 <M>{String.raw`z_{i-1}`}</M> 对应关节 <M>i</M>。千万不要在网上随便搜出 Craig 的 Modified DH（先 <M>x</M> 后 <M>z</M>）直接抄到考卷上——两种模板矩阵长得非常像但第三行/第四列位置完全不同！
          </p>
        </BlogCallout>

        <InlineVideoStrip
          label="标准 DH 建系与四参数精讲视频（强烈建议配合下面 3 道例题一起刷！）"
          codes={['D3_01', 'D3_02']}
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection id="ch5-examples" num="06" title="课件经典机械臂完整手算精解（2R / RPP 圆柱 / SCARA）">
        <Prose>
          <p>
            光背公式不够，DH 参数法全靠“亲手建过 3 台不同类型的机器”才能彻底通透！先在下面的交互实验室里拖动 2R/3R 平面机械臂观察各连杆坐标系和矩阵变化，再逐行攻克 Lecture 5 Part 2 的两道原题与一道高频工业 SCARA 实战题。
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
              这是最温柔的“情形 2（全部 <M>z</M> 轴平行）”！因为 <M>{String.raw`z_0 \parallel z_1 \parallel z_2`}</M>，所以两行扭角全为 <M>{String.raw`\alpha_i = 0`}</M>；所有原点共面，所以偏距全为 <M>{String.raw`d_i = 0`}</M>；只需把 <M>x_1</M> 沿连杆 1、<M>x_2</M> 沿连杆 2 即可！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：标准 DH 参数表：</strong></p>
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

              <p><strong>第 2 步：逐行代入标准 DH 模板矩阵：</strong></p>
              <MathBlock>{String.raw`{}^0 T_1 = \begin{bmatrix} c_1 & -s_1 & 0 & a_1 c_1 \\ s_1 & c_1 & 0 & a_1 s_1 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad {}^1 T_2 = \begin{bmatrix} c_2 & -s_2 & 0 & a_2 c_2 \\ s_2 & c_2 & 0 & a_2 s_2 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>

              <p><strong>第 3 步：相乘并用三角和角公式化简（<M>{String.raw`c_{12}=\cos(\theta_1+\theta_2),\; s_{12}=\sin(\theta_1+\theta_2)`}</M>）：</strong></p>
              <MathBlock>{String.raw`{}^0 T_2 = {}^0 T_1 \, {}^1 T_2 = \begin{bmatrix} c_{12} & -s_{12} & 0 & a_1 c_1 + a_2 c_{12} \\ s_{12} & c_{12} & 0 & a_1 s_1 + a_2 s_{12} \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>物理直觉秒验：</strong>取 <M>{String.raw`\theta_1 = 0^\circ, \theta_2 = 90^\circ`}</M>，机械臂先水平向右伸出 <M>a_1</M>、再竖直向上折出 <M>a_2</M>，末端应在 <M>{String.raw`(a_1, a_2, 0)`}</M>；代入公式得 <M>{String.raw`x = a_1(1)+a_2(0)=a_1,\; y=a_1(0)+a_2(1)=a_2`}</M> ✓！如果是 3R 平面臂，只需再右乘 <M>{String.raw`{}^2 T_3`}</M>，立刻得到 <M>{String.raw`x = a_1 c_1 + a_2 c_{12} + a_3 c_{123}`}</M>、<M>{String.raw`y = a_1 s_1 + a_2 s_{12} + a_3 s_{123}`}</M>！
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
              这道题是 Lecture 5 Part 2 整整花了 16 页精讲的<strong>压轴示范题</strong>！同时考察了“共线平行（<M>z_0</M> 与 <M>z_1</M>）”与“垂直相交（<M>z_1</M> 与 <M>z_2</M>）”两种情形，以及旋转关节与移动关节混搭！关键看清一点：<strong>在 <M>O_1</M> 与 <M>O_2</M> 之间，为什么 <M>{String.raw`\alpha_2 = -90^\circ`}</M>？</strong>伸出你的右手，大拇指指向 <M>x_2</M>（向右/朝外），四指从竖直向上的 <M>z_1</M> 旋向水平前伸的 <M>z_2</M>——顺时针转了 <M>{String.raw`90^\circ`}</M>，所以是 <strong><M>{String.raw`-90^\circ`}</M></strong>！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：建系要点（对应 L5P2 P29–38）：</strong></p>
              <p>
                • <M>z_0</M> 沿关节 1 竖直向上，<M>z_1</M> 与 <M>z_0</M> 同轴竖直向上，<M>z_2</M> 沿水平伸缩关节 3 指向外侧（与 <M>z_1</M> 正交相交），<M>z_3</M> 与 <M>z_2</M> 同向。<br />
                • <M>O_0</M> 放在底座底部；<M>O_1</M> 沿 <M>z_0</M> 上移固定高度 <M>d_1</M>（<M>{String.raw`x_1`}</M> 在 <M>{String.raw`\theta_1=0`}</M> 时与 <M>x_0</M> 同向）；<M>O_2</M> 放在 <M>z_1</M> 与 <M>z_2</M> 的交点处（沿 <M>z_1</M> 升高变量 <M>{String.raw`d_2^*`}</M>），取 <M>{String.raw`x_2`}</M> 垂直于 <M>(z_1, z_2)</M> 平面且与 <M>x_1</M> 同向（使 <M>{String.raw`\theta_2 = 0`}</M>），于是绕 <M>x_2</M> 从 <M>z_1</M> 转到 <M>z_2</M> 得 <strong><M>{String.raw`\alpha_2 = -90^\circ`}</M></strong>；<M>O_3</M> 沿 <M>z_2</M> 伸出变量 <M>{String.raw`d_3^*`}</M>，<M>{String.raw`x_3 \parallel x_2`}</M>。
              </p>

              <p><strong>第 2 步：标准 DH 参数表（L5P2 P39）：</strong></p>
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

              <p><strong>第 3 步：写出 3 个单步齐次矩阵（L5P2 P40–42）：</strong></p>
              <MathBlock>{String.raw`{}^0 T_1 = \begin{bmatrix} c_1 & -s_1 & 0 & 0 \\ s_1 & c_1 & 0 & 0 \\ 0 & 0 & 1 & d_1 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^1 T_2 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & -1 & 0 & d_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^2 T_3 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & d_3 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
              <p><em>（注意 <M>{String.raw`{}^1 T_2`}</M> 中 <M>{String.raw`\theta_2=0, \alpha_2=-90^\circ \implies c_{\alpha_2}=0,\; s_{\alpha_2}=-1`}</M>，代入模板得第 2 列 <M>[0, 0, -1]^T</M>、第 3 列 <M>[0, 1, 0]^T</M>！）</em></p>

              <p><strong>第 4 步：从右到左（或从左到右）连乘求总矩阵 <M>{String.raw`{}^0 T_3`}</M>（L5P2 P43）：</strong></p>
              <MathBlock>{String.raw`{}^1 T_3 = {}^1 T_2 \, {}^2 T_3 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & d_3 \\ 0 & -1 & 0 & d_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`{}^0 T_3 = {}^0 T_1 \, {}^1 T_3 = \begin{bmatrix} c_1 & 0 & -s_1 & -s_1 d_3 \\ s_1 & 0 & c_1 & c_1 d_3 \\ 0 & -1 & 0 & d_1 + d_2 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>零位极速物理验算（考试救命招！）：</strong>令 <M>{String.raw`\theta_1 = 0^\circ`}</M>，此时臂架朝 <M>{String.raw`+y_0`}</M> 方向水平伸出 <M>d_3</M>、竖直升高 <M>{String.raw`d_1+d_2`}</M>。代入 <M>{String.raw`{}^0 T_3`}</M>：<br />
              • 末端位置 <M>{String.raw`[0, d_3, d_1+d_2]^T`}</M> ✓！<br />
              • 末端三轴 <M>{String.raw`\hat{\mathbf{x}}_3 = [1,0,0]^T = \hat{\mathbf{x}}_0`}</M>、<M>{String.raw`\hat{\mathbf{y}}_3 = [0,0,-1]^T = -\hat{\mathbf{z}}_0`}</M>、<M>{String.raw`\hat{\mathbf{z}}_3 = [0,1,0]^T = \hat{\mathbf{y}}_0`}</M> ✓！完全吻合空间几何！
            </p>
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
              跟 2R 几乎一样，只多了一个小巧思：前两根关节轴 <M>z_0, z_1</M> 竖直<strong>向上</strong>，而第 3 关节（插装头）沿 <M>z_2</M> 竖直<strong>向下</strong>！从向上翻到向下，绕 <M>x_2</M> 恰好转了 <strong><M>{String.raw`\alpha_2 = 180^\circ`}</M></strong>（于是 <M>{String.raw`\cos 180^\circ = -1, \sin 180^\circ = 0`}</M>）！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：标准 DH 参数表：</strong></p>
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

              <p><strong>第 2 步：逐行代入模板并连乘：</strong></p>
              <MathBlock>{String.raw`{}^0 T_1 = \begin{bmatrix} c_1 & -s_1 & 0 & a_1 c_1 \\ s_1 & c_1 & 0 & a_1 s_1 \\ 0 & 0 & 1 & d_1 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^1 T_2 = \begin{bmatrix} c_2 & s_2 & 0 & a_2 c_2 \\ s_2 & -c_2 & 0 & a_2 s_2 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad {}^2 T_3 = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & d_3 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`{}^0 T_3 = {}^0 T_1 \, {}^1 T_2 \, {}^2 T_3 = \begin{bmatrix} c_{12} & s_{12} & 0 & a_1 c_1 + a_2 c_{12} \\ s_{12} & -c_{12} & 0 & a_1 s_1 + a_2 s_{12} \\ 0 & 0 & -1 & d_1 - d_3 \\ 0 & 0 & 0 & 1 \end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>超直观验证：</strong>水平面坐标 <M>{String.raw`(a_1 c_1 + a_2 c_{12},\; a_1 s_1 + a_2 s_{12})`}</M> 与 2R 臂完全一致；而竖直高度是 <M>{String.raw`z = d_1 - d_3`}</M>——移动轴往下伸 <M>d_3</M> 越多，夹爪离桌面越近，且 <M>{String.raw`z_3 = [0,0,-1]^T`}</M> 垂直向下 ✓！
            </p>
          }
        />

        <BlogCallout kind="template" title="考场 DH 正运动学 30 秒防错清单（交卷前必核 4 条）">
          <p>
            ① <strong>查下标：</strong>第 <M>i</M> 行参数对应的是从 <M>{String.raw`\{i-1\}`}</M> 到 <M>{String.raw`\{i\}`}</M> 的变换，<M>{String.raw`\theta_i, d_i`}</M> 绕/沿 <strong><M>{String.raw`z_{i-1}`}</M></strong>，而 <M>{String.raw`a_i, \alpha_i`}</M> 沿/绕 <strong><M>x_i</M></strong>。<br />
            ② <strong>查右手系：</strong>算完每张单步矩阵 <M>{String.raw`{}^{i-1}T_i`}</M> 和总矩阵 <M>{String.raw`{}^0 T_n`}</M>，检查左上 <M>{String.raw`3\times 3`}</M> 块每一列长度平方和等于 1、任意两列点积等于 0。<br />
            ③ <strong>查零位几何：</strong>把所有变量代入 <M>{String.raw`\theta_i = 0`}</M>（或 <M>{String.raw`90^\circ`}</M>），直接肉眼对照机械臂草图核对末端坐标 <M>(p_x, p_y, p_z)</M> 与三根末端轴指向——99% 的符号错都在这一步瞬间现形！<br />
            ④ <strong>预告第 6 章：</strong>有了 <M>{String.raw`{}^0 T_n(\mathbf{q})`}</M>，下章我们将反向拆解它（逆运动学 IK），并对它求偏导数得到速度雅可比矩阵 <M>{String.raw`J(\mathbf{q})`}</M>！
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
