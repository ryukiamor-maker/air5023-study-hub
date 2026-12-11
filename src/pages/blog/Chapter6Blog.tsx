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
  StepWalkthrough,
  TheoremCard,
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  JacobianNumericalIkDemo,
  Planar2RIkDemo,
} from '@/src/components/demos/Chapter6Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch6-why-hard', num: '01', title: '工作空间与多解性', role: '理解 IK 难点' },
  { id: 'ch6-analytical', num: '02–04', title: '解析 IK 与 Pieper 解耦', role: '闭式精确求解' },
  { id: 'ch6-jacobian', num: '05', title: '雅可比矩阵与奇异点', role: '局部速度映射' },
  { id: 'ch6-numerical', num: '06–07', title: '伪逆 / DLS 数值 IK', role: '迭代通用求解' },
];

const TOC: TocHeading[] = [
  { id: 'ch6-why-hard', num: '01', title: '逆运动学为什么难？工作空间与多解性' },
  { id: 'ch6-analytical', num: '02', title: '解析逆运动学双路手算：代数法与几何法' },
  { id: 'ch6-half-angle', num: '03', title: '超越方程求解：万能半角代换 u = tan(θ/2)' },
  { id: 'ch6-pieper', num: '04', title: '6-DOF 空间解耦与 Pieper 准则（球形腕）' },
  { id: 'ch6-jacobian', num: '05', title: '雅可比矩阵（解析法与几何叉乘法）与奇异点' },
  { id: 'ch6-numerical', num: '06', title: '伪逆雅可比、SVD 与阻尼最小二乘数值 IK' },
  { id: 'ch6-numerical-ex', num: '07', title: '实战手算：2R 牛顿迭代与 3R 冗余右伪逆' },
];

export function Chapter6Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 06 · LECTURE 6"
      metaLine="Lecture 6 Part 1 & 2 · 解析逆运动学（代数法 / 几何法）+ Pieper 准则 + 雅可比奇异点 + 伪逆数值 IK"
      title="逆运动学（IK）、雅可比矩阵与伪逆数值求解"
      subtitle="零基础完全自洽版：从余弦定理、四象限 atan2、偏导数与全微分、以及一维牛顿切线法补起，打通平面 2R/3R 解析逆解、Pieper 空间解耦、雅可比矩阵奇异点分析，以及冗余机械臂的 Moore–Penrose 伪逆与阻尼最小二乘（DLS）数值求解。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 6 part 1-Inverse Kinematics', label: 'Lecture 6 Part 1 (Analytical IK)' },
        { id: 'Lecture 6 part 2-Numerical IK using Inverse Jacobian', label: 'Lecture 6 Part 2 (Jacobian & Numerical IK)' },
      ]}
      prevChapter={{ route: 'blog-ch5', label: '第 5 章 · 刚体位姿与标准 DH' }}
      nextChapter={{ route: 'blog-ch7', label: '第 7 章 · 刚体动力学建模' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch6-why-hard"
        num="01"
        title="逆运动学为什么难？工作空间与多解性"
        bridge="第 5 章的正运动学（FK）沿着 DH 矩阵连乘就能唯一算出末端位姿；但实际抓取任务中，我们已知的是目标坐标，需要反过来求解每个关节应该转多少度——这就是逆运动学（IK）。"
      >
        <ConceptCard
          term="正运动学与逆运动学"
          english="Forward Kinematics (FK) vs. Inverse Kinematics (IK) (L6P1 · P3–P15)"
        >
          <p>
            给定关节变量向量 <M>{String.raw`\mathbf{q} = [q_1, q_2, \dots, q_n]^T`}</M>（旋转关节 <M>{String.raw`q_i = \theta_i`}</M>，移动关节 <M>{String.raw`q_i = d_i`}</M>），末端点 <M>{String.raw`{}^6\mathbf{x}`}</M> 在基座系 <M>{String.raw`\{0\}`}</M> 中的位置由齐次矩阵连乘唯一确定；逆运动学则是已知期望末端位姿 <M>{String.raw`{}^0\mathbf{d}`}</M>，反解关节向量 <M>{String.raw`\mathbf{q}`}</M>：
          </p>
          <MathBlock label="FORWARD vs INVERSE KINEMATICS (L6P1 · P3–P5)">{String.raw`\text{FK（唯一解）:}\;\; {}^0\mathbf{x} = {}^0T_6(\mathbf{q})\,{}^6\mathbf{x} \qquad \Longleftrightarrow \qquad \text{IK（反求 } \mathbf{q}\text{）:}\;\; \text{已知 } {}^0\mathbf{d},\; \text{解 } {}^0T_6(\mathbf{q})\,{}^6\mathbf{x} = {}^0\mathbf{d}`}</MathBlock>
          <p>
            纯移动关节组成的笛卡尔机械臂（PPP 龙门架，L6P1 P6）逆解是线性的（<M>{String.raw`d_1 = x,\; d_2 = y,\; d_3 = z`}</M>）；而一旦包含旋转关节（如 6 轴 PUMA 560，L6P1 P8–P9），方程就变为含 <M>{String.raw`\cos(\theta_1+\theta_2+\dots)`}</M> 乘积嵌套的<strong>非线性超越方程组</strong>，带来三个核心问题（L6P1 P10–P15）：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>① 解的存在性——工作空间（Workspace）边界：</strong>
              机械臂杆长有限。<strong>可达工作空间（Reachable Workspace）</strong>指末端至少能以某一种姿态到达的区域；<strong>灵活工作空间（Dextrous Workspace）</strong>指末端能以任意空间姿态到达的区域（必为可达工作空间的子集）。目标超出可达工作空间时，IK 无实数解。
            </li>
            <li>
              <strong>② 解的非唯一性——多解性（Multiple Solutions）：</strong>
              三角函数具有周期性与多值性。同一个末端位姿，平面 2R/3R 机械臂通常对应 <strong>Elbow-Down（肘部向下）</strong> 与 <strong>Elbow-Up（肘部向上）</strong> 两组解；6-DOF 工业臂（如 PUMA 560，P13）最多可达 <strong>8 组</strong> 不同构型。
            </li>
            <li>
              <strong>③ 多解选取原则（L6P1 P15）：</strong>
              (a) 优先选取距离当前关节角<strong>最近</strong>的解（运动最平滑、能耗最低）；(b) 剔除超出<strong>关节物理限位</strong>的解；(c) 优先选取能够<strong>避开障碍物（Obstacle Avoidance）</strong>的构型。
            </li>
          </ul>
        </ConceptCard>

        <VisualFigure
          src="images/math/ch6_ik_multi.png"
          alt="2R 平面机械臂肘部向上与肘部向下双解示意图"
          title="图 6-1 · 2R 平面机械臂逆运动学的多解性：肘部向上（Elbow-Up）与肘部向下（Elbow-Down）"
          maxWidth={320}
          caption={
            <>
              同一底座位置与同一末端夹爪位姿，可以同时由黑色实线构型（肘部向下，Elbow-Down）与灰色构型（肘部向上，Elbow-Up）精确实现。两者关于底座到腕心的连线呈镜像对称，在解析公式中正好对应 <M>{String.raw`\theta_2`}</M> 的正负双支（<M>{String.raw`s_2 = \pm\sqrt{1-c_2^2}`}</M>）（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        {/* Monochrome editorial SVG comparing Reachable Workspace (L1 != L2 annulus vs L1 = L2 disk) */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[600px] rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="2R 机械臂可达工作空间圆环与圆盘对比图">
              {/* Left: L1 != L2 Annulus */}
              <g transform="translate(135, 92)">
                <circle cx="0" cy="0" r="68" fill="var(--qi-k-chat)" fillOpacity="0.10" stroke="var(--qi-k-chat)" strokeWidth="1.6" strokeDasharray="4 3" />
                <circle cx="0" cy="0" r="24" fill="var(--qi-card)" stroke="var(--qi-danger)" strokeWidth="1.4" strokeDasharray="3 3" />
                <line x1="-76" y1="0" x2="76" y2="0" stroke="var(--qi-line-strong)" />
                <line x1="0" y1="-76" x2="0" y2="76" stroke="var(--qi-line-strong)" />
                {/* Example arm */}
                <line x1="0" y1="0" x2="36" y2="-28" stroke="var(--qi-ink)" strokeWidth="3" strokeLinecap="round" />
                <line x1="36" y1="-28" x2="54" y2="-4" stroke="var(--qi-ink-3)" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="0" cy="0" r="3.5" fill="var(--qi-ink)" />
                <circle cx="36" cy="-28" r="3" fill="var(--qi-card)" stroke="var(--qi-ink)" strokeWidth="1.8" />
                <text x="0" y="84" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">L₁ ≠ L₂：空心圆环</text>
                <text x="0" y="97" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">|L₁−L₂| ≤ r ≤ L₁+L₂</text>
              </g>

              {/* Right: L1 = L2 Solid Disk */}
              <g transform="translate(415, 92)">
                <circle cx="0" cy="0" r="68" fill="var(--qi-success)" fillOpacity="0.10" stroke="var(--qi-success)" strokeWidth="1.6" />
                <line x1="-76" y1="0" x2="76" y2="0" stroke="var(--qi-line-strong)" />
                <line x1="0" y1="-76" x2="0" y2="76" stroke="var(--qi-line-strong)" />
                {/* Elbow-down + Elbow-up dual solution */}
                <line x1="0" y1="0" x2="34" y2="2" stroke="var(--qi-k-chat)" strokeWidth="3" strokeLinecap="round" />
                <line x1="34" y1="2" x2="46" y2="-34" stroke="var(--qi-k-chat)" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="0" y1="0" x2="12" y2="-36" stroke="var(--qi-k-tools)" strokeWidth="2.5" strokeDasharray="4 3" strokeLinecap="round" />
                <line x1="12" y1="-36" x2="46" y2="-34" stroke="var(--qi-k-tools)" strokeWidth="2.2" strokeDasharray="4 3" strokeLinecap="round" />
                <circle cx="0" cy="0" r="3.5" fill="var(--qi-ink)" />
                <circle cx="46" cy="-34" r="3.8" fill="var(--qi-ink)" />
                <text x="0" y="84" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">L₁ = L₂：实心圆盘 + 双解</text>
                <text x="0" y="97" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">0 ≤ r ≤ 2L（原点亦可折叠触及）</text>
              </g>
            </svg>
          </div>
        </div>
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch6-analytical"
        num="02"
        title="解析逆运动学双路手算：代数法与几何法"
        bridge="对于结构规整的机械臂，我们首先追求闭式解析解——一次性给出全部构型解且计算极快。开始推导平面 2R/3R 公式前，先把三个核心三角与反三角基础补齐。"
      >
        <PrereqBox title="前置补课：余弦定理、两角和差公式与四象限反切 atan2(y, x)">
          <p>
            <strong>1. 余弦定理（Law of Cosines）：</strong>在任意三角形中，若两边长为 <M>a, b</M>、夹角为 <M>C</M>，则对边 <M>c</M> 满足：
          </p>
          <MathBlock>{String.raw`c^2 = a^2 + b^2 - 2ab\cos C`}</MathBlock>
          <p>
            在 2R 机械臂三角形中，两杆长度为 <M>l_1, l_2</M>，对边长度为 <M>{String.raw`\sqrt{x^2+y^2}`}</M>；注意关节角 <M>{String.raw`\theta_2`}</M> 是第 2 杆相对第 1 杆延长线的<strong>外偏角</strong>，因此三角形内部夹角为 <M>{String.raw`C = \pi - \theta_2`}</M>。代入 <M>{String.raw`\cos(\pi - \theta_2) = -\cos\theta_2`}</M>，减号翻正，立得 <M>{String.raw`x^2+y^2 = l_1^2 + l_2^2 + 2l_1 l_2 \cos\theta_2`}</M>。
          </p>
          <p>
            <strong>2. 两角和差恒等式：</strong>解析展开 <M>{String.raw`c_{12} = \cos(\theta_1+\theta_2)`}</M> 与消元 <M>{String.raw`\theta_1`}</M> 反复用到以下三条公式：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
\cos(\theta_1+\theta_2) &= \cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2, \qquad
\sin(\theta_1+\theta_2) = \sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2 \\[4pt]
\cos(\alpha - \beta) &= \cos\alpha\cos\beta + \sin\alpha\sin\beta
\end{aligned}`}</MathBlock>
          <p>
            <strong>3. 反三角函数的值域差异——为何 <M>{String.raw`\arctan(y/x)`}</M> 会差整整 <M>{String.raw`180^\circ`}</M>：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              <M>{String.raw`\arccos(u) \in [0, \pi]`}</M>：只输出非负角，无法区分 <M>{String.raw`+\theta_2`}</M>（Elbow-Down）与 <M>{String.raw`-\theta_2`}</M>（Elbow-Up），必须手动补写 <M>{String.raw`\pm`}</M> 号。
            </li>
            <li>
              <M>{String.raw`\arctan(y/x) \in \bigl(-\frac{\pi}{2}, \frac{\pi}{2}\bigr)`}</M>：取具体点 <M>{String.raw`(x, y) = (-1, -1)`}</M>（位于第三象限，真实极角为 <M>{String.raw`-135^\circ`}</M> 即 <M>{String.raw`-\frac{3\pi}{4}`}</M>）。但商 <M>{String.raw`y/x = (-1)/(-1) = +1`}</M>，直接算 <M>{String.raw`\arctan(1) = +45^\circ`}</M>（第一象限）——<strong>与真实方向整整相差 <M>{String.raw`180^\circ`}</M></strong>！若 <M>x = 0</M>（例如点 <M>(0, 2)</M>），<M>y/x</M> 还会直接除零。
            </li>
            <li>
              <M>{String.raw`\operatorname{atan2}(y, x) \in (-\pi, \pi]`}</M>：同时接收带符号的 <M>y</M> 与 <M>x</M>，对 <M>(-1,-1)</M> 准确返回 <M>{String.raw`-135^\circ`}</M>，对 <M>(0, 2)</M> 准确返回 <M>{String.raw`+90^\circ`}</M>，完整覆盖四个象限且永不除零。
            </li>
          </ul>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch6_atan2.png"
          alt="四象限反正切函数 atan2 取值分布图"
          title="图 6-2 · 四象限反切函数 atan2 的取值分布（区分 x>0 与 x<0，完整覆盖 (−π, π]）"
          maxWidth={480}
          caption={
            <>
              横轴为比值 <M>y/x</M>，曲线依据 <M>x</M> 的正负分成三支：当 <M>{String.raw`x > 0`}</M>（第 I、IV 象限）时落于 <M>{String.raw`(-\frac{\pi}{2}, \frac{\pi}{2})`}</M>，与普通 <M>{String.raw`\arctan(y/x)`}</M> 一致；当 <M>{String.raw`x < 0`}</M>（第 II、III 象限）时按 <M>y</M> 的符号整体平移 <M>{String.raw`\pm\pi`}</M>，从而完整覆盖 <M>{String.raw`(-\pi, \pi]`}</M>。<strong>参数顺序提示：</strong>原德文数学图示将纵轴记为 <M>{String.raw`\arctan2(x, y)`}</M>（<M>x</M> 在前），而在<strong>所有编程语言（C / Python / MATLAB）及机器人学教材中，标准写法一律为 <code>atan2(y, x)</code>——先写纵坐标（或 <M>{String.raw`\sin\theta`}</M>），再写横坐标（或 <M>{String.raw`\cos\theta`}</M>）</strong>（图源：Wikimedia Commons, CC BY-SA 4.0）。
            </>
          }
        />

        <Prose>
          <p>
            Lecture 6 Part 1（P18–P27）以经典的<strong>平面 3R 机械臂</strong>为例，展示了两大解析求解方法。先执行一步前置解耦：若题目给定末端夹爪尖端坐标 <M>{String.raw`(x_e, y_e)`}</M> 与总朝向角 <M>{String.raw`\phi = \theta_1 + \theta_2 + \theta_3`}</M>（杆长 <M>{String.raw`l_1, l_2, l_3`}</M>），沿夹爪反方向退回 <M>{String.raw`l_3`}</M>，即可先锁定<strong>腕部关节（第 3 关节）原点 <M>{String.raw`(x, y)`}</M></strong>：
          </p>
          <MathBlock label="STEP 0 · 平面 3R 拆出腕心（退化为 2R 位置子问题）">{String.raw`x = x_e - l_3\cos\phi, \qquad y = y_e - l_3\sin\phi \qquad (\text{若题干已直接给出腕部帧 } {}^{\text{Base}}T_{\text{Wrist}}\text{，直接读取 } x, y, \phi)`}</MathBlock>
          <p>
            由此，腕心 <M>{String.raw`(x, y)`}</M> 仅由前两节连杆 <M>{String.raw`\theta_1, \theta_2`}</M> 决定，与平面 2R 机械臂完全等价：
          </p>
          <MathBlock label="PLANAR 3R WRIST EQUATIONS (L6P1 · P19–P20)">{String.raw`\begin{cases}
x = l_1 c_1 + l_2 c_{12} \\
y = l_1 s_1 + l_2 s_{12} \\
\phi = \theta_1 + \theta_2 + \theta_3
\end{cases}
\qquad \bigl(c_1 = \cos\theta_1,\; c_{12} = \cos(\theta_1+\theta_2),\;\text{余此类推}\bigr)`}</MathBlock>
        </Prose>

        <CompareDuo
          leftLabel="路数 A · 代数法（Algebraic，L6P1 P20–P24）"
          rightLabel="路数 B · 几何法（Geometric，L6P1 P25–P27）"
          left={
            <>
              <p>
                将前两式平方相加，利用 <M>{String.raw`c_1^2+s_1^2=1`}</M> 与差角公式 <M>{String.raw`c_1 c_{12} + s_1 s_{12} = \cos((\theta_1+\theta_2)-\theta_1) = c_2`}</M>，一次性消去 <M>{String.raw`\theta_1`}</M>：
              </p>
              <MathBlock>{String.raw`c_2 = \frac{x^2 + y^2 - l_1^2 - l_2^2}{2l_1 l_2}`}</MathBlock>
              <p>
                检验 <M>{String.raw`|c_2| \le 1`}</M>（否则无解），随后取正负双支 <M>{String.raw`s_2 = \pm\sqrt{1 - c_2^2}`}</M>、<M>{String.raw`\theta_2 = \operatorname{atan2}(s_2, c_2)`}</M>。
              </p>
              <p>
                再把 <M>{String.raw`c_{12}, s_{12}`}</M> 展开，令已知量 <M>{String.raw`k_1 = l_1 + l_2 c_2`}</M>、<M>{String.raw`k_2 = l_2 s_2`}</M>、<M>{String.raw`r = \sqrt{k_1^2+k_2^2}`}</M>、<M>{String.raw`\gamma = \operatorname{atan2}(k_2, k_1)`}</M>，由辅助角公式得 <M>{String.raw`x = r\cos(\gamma+\theta_1),\; y = r\sin(\gamma+\theta_1)`}</M>，从而：
              </p>
              <MathBlock>{String.raw`\theta_1 = \operatorname{atan2}(y, x) - \operatorname{atan2}(k_2, k_1)`}</MathBlock>
            </>
          }
          right={
            <>
              <p>
                将原点、肘关节、腕心连成三边长为 <M>{String.raw`l_1, l_2, \sqrt{x^2+y^2}`}</M> 的三角形。肘部内角为 <M>{String.raw`\pi - \theta_2`}</M>，直接套用余弦定理：
              </p>
              <MathBlock>{String.raw`x^2 + y^2 = l_1^2 + l_2^2 + 2l_1 l_2 \cos\theta_2`}</MathBlock>
              <p>
                设原点指向腕心的极角为 <M>{String.raw`\alpha = \operatorname{atan2}(y, x)`}</M>，第 1 杆与该连线的夹角为 <M>{String.raw`\beta = \operatorname{atan2}(l_2 s_2,\; l_1 + l_2 c_2)`}</M>，由三角形外角关系直接读出：
              </p>
              <MathBlock>{String.raw`\theta_1 = \alpha - \beta`}</MathBlock>
              <p>
                可见几何法的 <M>{String.raw`\beta`}</M> 与代数法的 <M>{String.raw`\gamma`}</M> <strong>完全等价</strong>；将 <M>{String.raw`\tan(\alpha - \beta)`}</M> 展开即得课件 P27 形式：<M>{String.raw`\tan\theta_1 = \frac{y(l_1 + l_2 c_2) - x l_2 s_2}{x(l_1 + l_2 c_2) + y l_2 s_2}`}</M>。
              </p>
            </>
          }
        />

        <TheoremCard
          title="平面 2R / 3R 解析逆运动学通用公式"
          formula={String.raw`c_2 = \frac{x^2+y^2-l_1^2-l_2^2}{2l_1 l_2},\quad \theta_2 = \operatorname{atan2}\!\left(\pm\sqrt{1-c_2^2},\; c_2\right),\quad \theta_1 = \operatorname{atan2}(y,x) - \operatorname{atan2}(l_2 s_2,\; l_1+l_2 c_2),\quad \theta_3 = \phi - \theta_1 - \theta_2`}
          parts={[
            { token: '|c₂| ≤ 1', meaning: '可达工作空间充要判据；若 |c₂| > 1，目标位于圆环之外，直接无解' },
            { token: '±√(1−c₂²)', meaning: '正号对应 Elbow-Down，负号对应 Elbow-Up，每支各自算出对应的 θ₁ 与 θ₃' },
            { token: 'θ₃ = φ − θ₁ − θ₂', meaning: '平面 3R 收尾步；纯 2R 问题不需此项' },
          ]}
        />

        <BlogCallout kind="pitfall" title="为什么机器人公式必须写 atan2(s, c)，而不要用 atan(s/c) 或 acos(c)？">
          <p>
            <strong>1. <code>atan(y/x)</code> 象限模糊且会除零：</strong>值域仅为 <M>{String.raw`(-\frac{\pi}{2}, \frac{\pi}{2})`}</M>，无法区分第一象限 <M>(1,1)</M> 与第三象限 <M>(-1,-1)</M>（比值均为 <M>+1</M>），且当 <M>x=0</M> 时产生除零异常。
          </p>
          <p>
            <strong>2. <code>acos(c)</code> 易丢解且边界数值敏感：</strong>仅返回 <M>{String.raw`[0, \pi]`}</M>，容易遗漏负角分支 <M>{String.raw`-\theta_2`}</M>（Elbow-Up）；且在 <M>{String.raw`c \to \pm 1`}</M> 处导数 <M>{String.raw`-1/\sqrt{1-c^2} \to \infty`}</M>，极小的浮点舍入误差就会导致数度的角度抖动。
          </p>
          <p>
            <strong>3. <code>atan2(y, x)</code> 全象限精确稳健：</strong>同时利用两个带符号分量，唯一确定 <M>{String.raw`(-\pi, \pi]`}</M> 内的真实角度；例如 <M>(0, 2)</M> 直接返回 <M>{String.raw`+90^\circ`}</M>，无除零风险。
          </p>
        </BlogCallout>

        {/* Interactive Demo 1 */}
        <Planar2RIkDemo />

        <ExerciseBox
          source="Lecture 6 Part 1 · P18–P27 平面 3R 完整双路精算"
          title="给定平面 3R 机械臂末端位姿 (x_e, y_e, φ)，求全部两组解析逆解"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                A planar 3R manipulator has link lengths <M>{String.raw`l_1 = 2,\; l_2 = 2,\; l_3 = 1`}</M>.
                The desired end-effector position and orientation are{' '}
                <M>{String.raw`x_e = \frac{1}{2},\; y_e = 2 + \frac{\sqrt{3}}{2},\; \phi = 60^\circ`}</M>.
                Find all analytical IK solutions <M>{String.raw`(\theta_1, \theta_2, \theta_3)`}</M> and verify via forward kinematics.
              </p>
            </div>
          }
          thinking={
            <p>
              按固定三步求解：第 1 步从 <M>{String.raw`(x_e, y_e, \phi)`}</M> 退回 <M>{String.raw`l_3`}</M> 得到腕心 <M>{String.raw`(x_w, y_w)`}</M>；第 2 步对腕心应用 2R 解析公式解出两组 <M>{String.raw`(\theta_1, \theta_2)`}</M>（本题特意构造 <M>{String.raw`x_w = 0`}</M>，以验证 <code>atan2(2, 0) = 90°</code> 能避免 <code>atan(y/0)</code> 除零）；第 3 步由 <M>{String.raw`\theta_3 = \phi - \theta_1 - \theta_2`}</M> 补齐腕角。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '反推腕心坐标 (x_w, y_w)',
                  body: (
                    <MathBlock>{String.raw`\begin{aligned}
x_w &= x_e - l_3\cos 60^\circ = \frac{1}{2} - 1\cdot\frac{1}{2} = 0 \\[4pt]
y_w &= y_e - l_3\sin 60^\circ = \left(2 + \frac{\sqrt{3}}{2}\right) - 1\cdot\frac{\sqrt{3}}{2} = 2
\end{aligned}`}</MathBlock>
                  ),
                },
                {
                  title: '计算 cos θ₂，检验工作空间并写出双支 θ₂',
                  body: (
                    <>
                      <MathBlock>{String.raw`c_2 = \frac{x_w^2 + y_w^2 - l_1^2 - l_2^2}{2l_1 l_2} = \frac{0^2 + 2^2 - 2^2 - 2^2}{2(2)(2)} = \frac{-4}{8} = -\frac{1}{2} \in [-1, 1] \quad (\text{可达})`}</MathBlock>
                      <MathBlock>{String.raw`s_2 = \pm\sqrt{1 - \left(-\frac{1}{2}\right)^2} = \pm\frac{\sqrt{3}}{2} \implies \theta_2 = \operatorname{atan2}(s_2, c_2) = +120^\circ \;\text{或}\; -120^\circ`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '分别代入两组 θ₂ 求解 θ₁ 与 θ₃',
                  body: (
                    <>
                      <p>
                        由于 <M>{String.raw`(x_w, y_w) = (0, 2)`}</M> 位于正 <M>y</M> 轴上，故 <M>{String.raw`\operatorname{atan2}(y_w, x_w) = \operatorname{atan2}(2, 0) = 90^\circ`}</M>。
                      </p>
                      <MathBlock>{String.raw`\begin{aligned}
\text{解 A (Elbow-Down, }\theta_2 = +120^\circ\text{):}\quad &k_1 = 2 + 2\!\left(-\tfrac{1}{2}\right) = 1,\quad k_2 = 2\!\left(\tfrac{\sqrt{3}}{2}\right) = \sqrt{3} \\
&\gamma = \operatorname{atan2}(\sqrt{3}, 1) = 60^\circ \implies \theta_1 = 90^\circ - 60^\circ = 30^\circ \\
&\theta_3 = 60^\circ - 30^\circ - 120^\circ = -90^\circ \\[8pt]
\text{解 B (Elbow-Up, }\theta_2 = -120^\circ\text{):}\quad &k_1 = 1,\quad k_2 = -\sqrt{3},\quad \gamma = \operatorname{atan2}(-\sqrt{3}, 1) = -60^\circ \\
&\theta_1 = 90^\circ - (-60^\circ) = 150^\circ \\
&\theta_3 = 60^\circ - 150^\circ - (-120^\circ) = +30^\circ
\end{aligned}`}</MathBlock>
                      <p>
                        综上，全部两组解析逆解为 <M>{String.raw`(30^\circ,\; 120^\circ,\; -90^\circ)`}</M> 与 <M>{String.raw`(150^\circ,\; -120^\circ,\; 30^\circ)`}</M>。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <>
              <p>
                <strong>正运动学回代验算：</strong>
              </p>
              <p>
                • 验算解 A：<M>{String.raw`\theta_1=30^\circ,\; \theta_{12}=150^\circ,\; \theta_{123}=60^\circ`}</M> →{' '}
                <M>{String.raw`x_e = 2\cos 30^\circ + 2\cos 150^\circ + \cos 60^\circ = \sqrt{3} - \sqrt{3} + \frac{1}{2} = \frac{1}{2}`}</M>，
                <M>{String.raw`y_e = 2(\frac{1}{2}) + 2(\frac{1}{2}) + \frac{\sqrt{3}}{2} = 2 + \frac{\sqrt{3}}{2}`}</M> ✓。
              </p>
              <p>
                • 验算解 B：<M>{String.raw`\theta_1=150^\circ,\; \theta_{12}=30^\circ,\; \theta_{123}=60^\circ`}</M> → 恰好交换前两项余弦与正弦，末端位姿完全一致 ✓。
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch6-half-angle"
        num="03"
        title="超越方程求解：万能半角代换 u = tan(θ/2)"
        bridge="在带有侧向偏置（如 PUMA 560 的 d₃ ≠ 0，见 L6P1 P9）的空间机械臂逆解中，常出现形如 a cos θ + b sin θ = c 的线性三角方程。万能半角代换能将其直接转化为一元二次方程。"
      >
        <TheoremCard
          title="万能正切半角代换（Tangent Half-Angle Substitution, L6P1 · P28）"
          formula={String.raw`a\cos\theta + b\sin\theta = c \quad\xrightarrow{\;u = \tan\frac{\theta}{2},\;\; \cos\theta = \frac{1-u^2}{1+u^2},\;\; \sin\theta = \frac{2u}{1+u^2}\;}\quad (a+c)u^2 - 2bu + (c-a) = 0`}
          parts={[
            {
              token: '求根公式',
              meaning: (
                <>
                  <M>{String.raw`u = \frac{b \pm \sqrt{a^2 + b^2 - c^2}}{a + c}`}</M>，反解 <M>{String.raw`\theta = 2\operatorname{atan}(u)`}</M>
                </>
              ),
            },
            {
              token: '实根充要条件',
              meaning: (
                <>
                  判别式非负：<M>{String.raw`a^2 + b^2 \ge c^2`}</M>
                </>
              ),
            },
            {
              token: '退化情形 a + c = 0',
              meaning: (
                <>
                  二次项消失，除保留的一次根外，还需补上 <M>{String.raw`u \to \infty`}</M> 对应的根 <M>{String.raw`\theta = \pi`}</M>
                </>
              ),
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 6 Part 1 · P28 万能半角代换实战"
          title="用半角代换 u = tan(θ/2) 求解超越方程 3 cos θ + 4 sin θ = 4"
          prompt={
            <div>
              Solve <M>{String.raw`3\cos\theta + 4\sin\theta = 4`}</M> for <M>{String.raw`\theta \in (-\pi, \pi]`}</M> using the tangent half-angle substitution <M>{String.raw`u = \tan(\theta/2)`}</M>.
            </div>
          }
          thinking={
            <p>
              先检验判别式 <M>{String.raw`a^2 + b^2 - c^2 = 3^2 + 4^2 - 4^2 = 9 \ge 0`}</M>，可知存在两个实根；再将 <M>{String.raw`\cos\theta, \sin\theta`}</M> 用 <M>u</M> 替换并两边同乘 <M>{String.raw`1+u^2`}</M> 化为二次多项式。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '代入半角公式化为二次方程',
                  body: (
                    <>
                      <p>令 <M>{String.raw`u = \tan(\theta/2)`}</M>，代入 <M>{String.raw`a=3,\; b=4,\; c=4`}</M>：</p>
                      <MathBlock>{String.raw`3(1 - u^2) + 4(2u) = 4(1 + u^2) \implies 7u^2 - 8u + 1 = 0 \implies (u - 1)(7u - 1) = 0`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '解出两根并反推 θ = 2 atan(u)',
                  body: (
                    <>
                      <p>解得 <M>{String.raw`u_1 = 1,\; u_2 = \frac{1}{7}`}</M>，故：</p>
                      <MathBlock>{String.raw`\theta^{(1)} = 2\operatorname{atan}(1) = 90^\circ \;\left(\frac{\pi}{2}\right), \qquad \theta^{(2)} = 2\operatorname{atan}\!\left(\frac{1}{7}\right) \approx 16.26^\circ \;(0.2838\text{ rad})`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>回代验算：</strong>
              代入 <M>{String.raw`\theta^{(1)} = 90^\circ`}</M> 得 <M>{String.raw`3(0)+4(1) = 4`}</M> ✓；
              代入 <M>{String.raw`u_2 = 1/7`}</M> 得 <M>{String.raw`\cos\theta = \frac{48}{50} = \frac{24}{25},\; \sin\theta = \frac{14}{50} = \frac{7}{25}`}</M>，故{' '}
              <M>{String.raw`3(\frac{24}{25}) + 4(\frac{7}{25}) = \frac{72+28}{25} = 4`}</M> ✓。
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch6-pieper"
        num="04"
        title="6-DOF 空间解耦与 Pieper 准则（球形腕）"
        bridge="对于任意一般构型的 6 自由度机械臂，6 个 DH 矩阵相乘会导出 16 次多项式方程，一般不存在闭式解析解。现实中绝大多数工业 6 轴机械臂之所以能毫秒级解析求解，依靠的是 Pieper 结构准则。"
      >
        <TheoremCard
          title="Pieper 准则（Pieper's Criterion，L6P1 · P29–P30）"
          formula={String.raw`\text{对 6-DOF 机械臂，若任意 3 个相邻关节轴交于空间同一点（球形腕 Spherical Wrist），则必存在闭式解析解。}`}
          note={
            <>
              <strong>几何解耦本质：</strong>将后三个旋转关节（关节 4、5、6）的转轴设计成全部交于同一点——<strong>腕心（Wrist Center, <M>{String.raw`P_{4\text{ORG}}`}</M>）</strong>。无论 <M>{String.raw`\theta_4, \theta_5, \theta_6`}</M> 如何转动，腕心在空间中的三维坐标保持不变，从而将 6 变量强耦合方程拆分为「前 3 轴定位 + 后 3 轴定姿」两个独立的 3 变量子问题。
            </>
          }
        />

        <StepWalkthrough
          title="分步透视 · Pieper 准则如何把 6-DOF 拆成「前 3 轴定位置 + 后 3 轴定姿态」"
          steps={[
            {
              label: '定位腕心坐标',
              content: (
                <>
                  <p>
                    设期望末端位姿为 <M>{String.raw`{}^0T_6 = \begin{bmatrix}{}^0R_6 & {}^0\mathbf{p}_e \\ \mathbf{0}^T & 1\end{bmatrix}`}</M>，法兰盘沿末端 <M>{String.raw`\hat{\mathbf{z}}_6`}</M> 方向偏置长度为 <M>{String.raw`d_6`}</M>。
                  </p>
                  <p>
                    沿末端 <M>{String.raw`\hat{\mathbf{z}}_6`}</M> 反推距离 <M>{String.raw`d_6`}</M>，即得<strong>腕心位置</strong>（与 <M>{String.raw`\theta_4, \theta_5, \theta_6`}</M> 无关）：
                  </p>
                  <MathBlock>{String.raw`{}^0\mathbf{p}_w = {}^0\mathbf{p}_e - d_6\,{}^0R_6 \begin{bmatrix}0\\0\\1\end{bmatrix} = {}^0\mathbf{p}_{4\text{ORG}}`}</MathBlock>
                </>
              ),
            },
            {
              label: '前 3 轴解位置',
              content: (
                <>
                  <p>
                    腕心在 <M>{String.raw`\{3\}`}</M> 系中为常量向量 <M>{String.raw`{}^3\mathbf{p}_{4\text{ORG}}`}</M>，因此仅由前三个关节角决定（L6P1 P30）：
                  </p>
                  <MathBlock>{String.raw`{}^0\mathbf{p}_{4\text{ORG}} = {}^0T_1(\theta_1)\,{}^1T_2(\theta_2)\,{}^2T_3(\theta_3)\,{}^3\mathbf{p}_{4\text{ORG}} = \begin{bmatrix}x_w & y_w & z_w & 1\end{bmatrix}^T`}</MathBlock>
                  <p>
                    求解这 3 条位置方程，可得全部 <M>{String.raw`(\theta_1, \theta_2, \theta_3)`}</M> 组合（典型工业臂为 4 组：左/右肩 × 上/下肘）。
                  </p>
                </>
              ),
            },
            {
              label: '后 3 轴解姿态',
              content: (
                <>
                  <p>
                    一旦 <M>{String.raw`(\theta_1, \theta_2, \theta_3)`}</M> 确定，前 3 轴的旋转矩阵 <M>{String.raw`{}^0R_3(\theta_1,\theta_2,\theta_3)`}</M> 即为<strong>已知常数正交矩阵</strong>。
                  </p>
                  <p>
                    将总旋转 <M>{String.raw`{}^0R_6 = {}^0R_3\,{}^3R_6`}</M> 两边左乘 <M>{String.raw`({}^0R_3)^T`}</M>，分离出球形腕旋转矩阵：
                  </p>
                  <MathBlock>{String.raw`{}^3R_6(\theta_4, \theta_5, \theta_6) = \bigl({}^0R_3(\theta_1,\theta_2,\theta_3)\bigr)^T \, {}^0R_6`}</MathBlock>
                  <p>
                    后 3 轴构成标准 ZYZ 欧拉角球形腕，套用第 5 章 ZYZ 欧拉角反解公式（每组腕姿有翻转/不翻转 2 解），即可求齐全部 <M>{String.raw`4 \times 2 = 8`}</M> 组解析解。
                  </p>
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="intuition" title="考场概念辨析：Pieper 准则是「充分条件」而非「必要条件」">
          <p>
            L6P1 P29 特别强调：Pieper 准则给出的是<strong>充分条件（Sufficient Condition）</strong>——满足「3 个相邻轴交于一点」就<strong>一定</strong>存在闭式解；但不满足球形腕的某些特殊结构（例如 3 个相邻关节轴互相平行，如 UR5/UR10 协作机械臂）同样可以推导出闭式解析解。
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch6-jacobian"
        num="05"
        title="雅可比矩阵（解析法与几何叉乘法）与奇异点"
        bridge="当机械臂存在冗余自由度（如 7-DOF 协作臂）或构型不满足解析解耦条件时，需要进入 Lecture 6 Part 2 的核心工具——雅可比矩阵。先补齐偏导数、多元链式法则与三维叉积行列式。"
      >
        <PrereqBox title="前置补课：偏导数、全微分链式法则与 3D 叉积行列式">
          <p>
            <strong>1. 什么是偏导数 <M>{String.raw`\frac{\partial f}{\partial q_i}`}</M>？</strong>
            对于依赖多个关节变量的函数 <M>{String.raw`x(\theta_1, \theta_2)`}</M>，对 <M>{String.raw`\theta_i`}</M> 求偏导的规则只有一句话：<strong>把其他所有关节角暂时当成锁死的常数，只微调第 <M>i</M> 个关节，看输出坐标变化多快</strong>。
            例如对 <M>{String.raw`x(\theta_1,\theta_2) = l_1\cos\theta_1 + l_2\cos(\theta_1+\theta_2)`}</M>：
          </p>
          <ul className="qi-arrow-list">
            <li>
              锁死 <M>{String.raw`\theta_1`}</M>、只动 <M>{String.raw`\theta_2`}</M>：<M>{String.raw`l_1\cos\theta_1`}</M> 是常数导数为 0，仅第二项求导得 <M>{String.raw`\frac{\partial x}{\partial \theta_2} = -l_2\sin(\theta_1+\theta_2)`}</M>。
            </li>
            <li>
              锁死 <M>{String.raw`\theta_2`}</M>、只动 <M>{String.raw`\theta_1`}</M>：两项都含 <M>{String.raw`\theta_1`}</M>（底座转动会带动整条臂一起转），故 <M>{String.raw`\frac{\partial x}{\partial \theta_1} = -l_1\sin\theta_1 - l_2\sin(\theta_1+\theta_2)`}</M>。
            </li>
          </ul>
          <p>
            <strong>2. 全微分与多元链式法则（为什么会自然拼出矩阵乘法）：</strong>
            当所有关节同时以速度 <M>{String.raw`\dot{q}_1, \dot{q}_2`}</M> 运动时，末端坐标的总变化率等于各关节单独贡献之和：
          </p>
          <MathBlock>{String.raw`\dot{x} = \frac{\partial x}{\partial q_1}\dot{q}_1 + \frac{\partial x}{\partial q_2}\dot{q}_2, \qquad \dot{y} = \frac{\partial y}{\partial q_1}\dot{q}_1 + \frac{\partial y}{\partial q_2}\dot{q}_2 \iff \begin{bmatrix}\dot{x}\\ \dot{y}\end{bmatrix} = \begin{bmatrix}\frac{\partial x}{\partial q_1} & \frac{\partial x}{\partial q_2}\\[4pt] \frac{\partial y}{\partial q_1} & \frac{\partial y}{\partial q_2}\end{bmatrix}\begin{bmatrix}\dot{q}_1\\ \dot{q}_2\end{bmatrix}`}</MathBlock>
          <p>
            中间这张由全部偏导数排成的矩阵，就是<strong>雅可比矩阵 <M>{String.raw`\mathbf{J}(\mathbf{q})`}</M></strong>。
          </p>
          <p>
            <strong>3. 三维叉积 <M>{String.raw`\mathbf{z} \times \mathbf{p}`}</M> 行列式公式：</strong>
            若物体绕单位轴 <M>{String.raw`\mathbf{z} = [z_x, z_y, z_z]^T`}</M> 以单位角速度旋转，距转轴力臂为 <M>{String.raw`\mathbf{p} = [p_x, p_y, p_z]^T`}</M> 的质点产生的切向线速度正是叉积 <M>{String.raw`\mathbf{z}\times\mathbf{p}`}</M>，其坐标按 <M>{String.raw`3\times 3`}</M> 行列式展开为：
          </p>
          <MathBlock>{String.raw`\mathbf{z} \times \mathbf{p} = \begin{vmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}}\\ z_x & z_y & z_z\\ p_x & p_y & p_z\end{vmatrix} = \begin{bmatrix} z_y p_z - z_z p_y \\ z_z p_x - z_x p_z \\ z_x p_y - z_y p_x \end{bmatrix}`}</MathBlock>
        </PrereqBox>

        <TheoremCard
          title="雅可比矩阵定义：瞬时速度与微位移线性映射（L6P2 · P10–P19）"
          formula={String.raw`\delta\mathbf{x} = \underbrace{\frac{\partial \mathbf{f}}{\partial \mathbf{q}}}_{\mathbf{J}(\mathbf{q}) \in \mathbb{R}^{m\times n}}\delta\mathbf{q} \qquad \xRightarrow{\text{两边除以 } dt} \qquad \mathbf{v} = \begin{bmatrix}\mathbf{v}_{\text{lin}}\\ \boldsymbol{\omega}\end{bmatrix} = \mathbf{J}(\mathbf{q})\,\dot{\mathbf{q}}`}
          parts={[
            { token: '行数 m', meaning: '任务空间维数（平面位置 m=2，3D 位置 m=3，3D 全位姿 m=6）' },
            { token: '列数 n', meaning: '机器人关节自由度个数' },
            { token: '构型依赖 J(q)', meaning: '随当前关节角 q 实时变化，仅在当前瞬时构型邻域内作为一阶线性近似成立' },
          ]}
        />

        <ConceptCard
          term="构建雅可比矩阵的两大方法"
          english="Analytical Partial Derivatives vs. Geometric Cross-Product Columns (L6P2 · P15–P26)"
        >
          <p>
            <strong>方法 1 · 解析偏导法（Analytical Jacobian，适合平面 2R / 3R，L6P2 P15–P18）：</strong>
            直接对正运动学表达式 <M>{String.raw`x(\mathbf{q}), y(\mathbf{q})`}</M> 逐个求偏导，可得平面 2R（<M>{String.raw`2\times 2`}</M>）与平面 3R（<M>{String.raw`2\times 3`}</M>）雅可比矩阵：
          </p>
          <MathBlock label="2R & 3R ANALYTICAL JACOBIANS (L6P2 · P15–P18)">{String.raw`J_{2R} = \begin{bmatrix} -l_1 s_1 - l_2 s_{12} & -l_2 s_{12} \\ l_1 c_1 + l_2 c_{12} & l_2 c_{12} \end{bmatrix}, \qquad
J_{3R} = \begin{bmatrix} -l_1 s_1 - l_2 s_{12} - l_3 s_{123} & -l_2 s_{12} - l_3 s_{123} & -l_3 s_{123} \\ l_1 c_1 + l_2 c_{12} + l_3 c_{123} & l_2 c_{12} + l_3 c_{123} & l_3 c_{123} \end{bmatrix}`}</MathBlock>
          <p>
            <strong>方法 2 · 几何列组装法（Geometric Jacobian，适合 6-DOF 空间机械臂，L6P2 P22–P26）：</strong>
            将 <M>{String.raw`J = \begin{bmatrix} J_1 & J_2 & \cdots & J_n \end{bmatrix}`}</M> 按列组装，第 <M>i</M> 列的物理含义是「锁死其余关节，仅令第 <M>i</M> 个关节以单位速度 <M>{String.raw`\dot{q}_i = 1`}</M> 运动时，末端产生的线速度与角速度」：
          </p>
          <MathBlock label="GEOMETRIC JACOBIAN COLUMN FORMULA (L6P2 · P22)">{String.raw`J_i = \begin{cases}
\begin{bmatrix} \boldsymbol{\omega}_i \times \mathbf{r}_i \\[4pt] \boldsymbol{\omega}_i \end{bmatrix} = \begin{bmatrix} \mathbf{z}_{i-1} \times (\mathbf{o}_n - \mathbf{o}_{i-1}) \\[4pt] \mathbf{z}_{i-1} \end{bmatrix}, & \text{旋转关节 (Revolute)} \\[14pt]
\begin{bmatrix} \mathbf{a}_i \\[4pt] \mathbf{0} \end{bmatrix} = \begin{bmatrix} \mathbf{z}_{i-1} \\[4pt] \mathbf{0} \end{bmatrix}, & \text{移动关节 (Prismatic)}
\end{cases}`}</MathBlock>
          <p>
            其中 <M>{String.raw`\boldsymbol{\omega}_i`}</M>（即标准 DH 中的 <M>{String.raw`\mathbf{z}_{i-1}`}</M>）是第 <M>i</M> 个关节轴在基座系下的单位方向向量，<M>{String.raw`\mathbf{r}_i = \mathbf{o}_n - \mathbf{o}_{i-1}`}</M> 是<strong>从第 <M>i</M> 个关节原点指向末端点</strong>的力臂向量。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 6 Part 2 · P26 课件原题精解"
          title="用几何叉乘法手算平面 2R 雅可比，并求奇异点 det(J) = 0"
          prompt={
            <div>
              For the planar 2R arm (<M>{String.raw`x = l_1 c_1 + l_2 c_{12},\; y = l_1 s_1 + l_2 s_{12}`}</M>) with both joint axes along <M>{String.raw`+\hat{\mathbf{z}} = [0, 0, 1]^T`}</M>:
              <p className="mt-1"><strong>(1)</strong> Compute <M>{String.raw`J = [J_1\;\; J_2]`}</M> using the cross-product formula <M>{String.raw`\boldsymbol{\omega}_i \times \mathbf{r}_i`}</M>.</p>
              <p><strong>(2)</strong> Compute <M>{String.raw`\det(J)`}</M> and find all singular configurations.</p>
            </div>
          }
          thinking={
            <p>
              明确每根力臂 <M>{String.raw`\mathbf{r}_i`}</M> 的起点与终点：<M>{String.raw`\mathbf{r}_1`}</M> 从底座 <M>(0,0,0)</M> 指向末端 <M>(x,y,0)</M>；<M>{String.raw`\mathbf{r}_2`}</M> 从肘关节 <M>{String.raw`(l_1 c_1, l_1 s_1, 0)`}</M> 指向末端 <M>(x,y,0)</M>，两者相减恰好是第二根连杆向量 <M>{String.raw`(l_2 c_{12}, l_2 s_{12}, 0)`}</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '按列执行 3D 叉积（提取前两行 x, y 平面线速度）',
                  body: (
                    <>
                      <MathBlock>{String.raw`J_1 = \boldsymbol{\omega}_1 \times \mathbf{r}_1 = \begin{vmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ 0 & 0 & 1 \\ x & y & 0\end{vmatrix} = \begin{bmatrix}-y\\ x\\ 0\end{bmatrix} \implies \begin{bmatrix}-l_1 s_1 - l_2 s_{12} \\ l_1 c_1 + l_2 c_{12}\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`J_2 = \boldsymbol{\omega}_2 \times \mathbf{r}_2 = \begin{vmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ 0 & 0 & 1 \\ l_2 c_{12} & l_2 s_{12} & 0\end{vmatrix} = \begin{bmatrix}-l_2 s_{12}\\ l_2 c_{12}\\ 0\end{bmatrix} \implies \begin{bmatrix}-l_2 s_{12} \\ l_2 c_{12}\end{bmatrix}`}</MathBlock>
                      <p>拼接两列所得结果与解析偏导法得到的 <M>{String.raw`J_{2R}`}</M> 完全一致。</p>
                    </>
                  ),
                },
                {
                  title: '计算行列式并找出奇异构型（Singularities）',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\det(J) &= (-l_1 s_1 - l_2 s_{12})(l_2 c_{12}) - (-l_2 s_{12})(l_1 c_1 + l_2 c_{12}) \\
&= -l_1 l_2 s_1 c_{12} - l_2^2 s_{12} c_{12} + l_1 l_2 c_1 s_{12} + l_2^2 s_{12} c_{12} \\
&= l_1 l_2 \bigl(s_{12} c_1 - c_{12} s_1\bigr) = l_1 l_2 \sin\bigl((\theta_1+\theta_2) - \theta_1\bigr) = \boxed{l_1 l_2 \sin\theta_2}
\end{aligned}`}</MathBlock>
                      <p>
                        令 <M>{String.raw`\det(J) = 0 \iff \sin\theta_2 = 0 \iff \theta_2 = 0 \;\text{或}\; \pi`}</M>（奇异仅取决于肘角 <M>{String.raw`\theta_2`}</M>，与底座旋转 <M>{String.raw`\theta_1`}</M> 无关）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>奇异点的物理直觉：</strong>当 <M>{String.raw`\theta_2 = 0`}</M>（手臂完全伸直，触及外边界）或 <M>{String.raw`\theta_2 = \pi`}</M>（手臂完全折回，触及内边界）时，两根杆共线，两个关节推动末端的速度列向量 <M>{String.raw`J_1, J_2`}</M> <strong>互相平行（线性相关，<M>{String.raw`\operatorname{rank}(J) = 1 < 2`}</M>）</strong>。此时末端丧失了沿杆件径向瞬时移动的能力；若控制器强行计算 <M>{String.raw`\dot{\mathbf{q}} = J^{-1}\mathbf{v}`}</M>，分母 <M>{String.raw`\det(J) \to 0`}</M> 会导致电机速度指令趋向无穷大。
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch6-numerical"
        num="06"
        title="伪逆雅可比、SVD 与阻尼最小二乘数值 IK"
        bridge="利用雅可比矩阵的局部线性化，我们可以把任意自由度机械臂的非线性逆运动学转化为迭代求根问题。其数学原型正是单变量微积分中的牛顿–拉夫逊（Newton–Raphson）切线法。"
      >
        <PrereqBox title="前置补课：从一维牛顿–拉夫逊切线法到高维雅可比迭代">
          <p>
            <strong>1. 一维求根（Newton–Raphson）：</strong>要求解非线性方程 <M>f(x) = 0</M>，从初始猜测 <M>x_k</M> 出发，在点 <M>(x_k, f(x_k))</M> 处画出曲线的<strong>切线</strong>（斜率为导数 <M>{String.raw`f'(x_k)`}</M>），以切线与横轴的交点作为下一个更接近真根的估计值 <M>{String.raw`x_{k+1}`}</M>：
          </p>
          <MathBlock>{String.raw`0 = f(x_k) + f'(x_k)(x_{k+1} - x_k) \implies x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}`}</MathBlock>
          <p>
            若目标不是等于 0，而是追踪目标值 <M>{String.raw`f(x) = x_d`}</M>（定义残差 <M>{String.raw`e_k = x_d - f(x_k)`}</M>），只需把上式改写为 <M>{String.raw`x_{k+1} = x_k + \frac{1}{f'(x_k)}\bigl(x_d - f(x_k)\bigr)`}</M>。
          </p>
          <p>
            <strong>2. 推广到多关节机器人数值 IK：</strong>将一维标量一一对应替换为高维向量与矩阵——标量 <M>x_k</M> → 关节向量 <M>{String.raw`\mathbf{q}_k`}</M>，标量函数 <M>f</M> → 正运动学 <M>{String.raw`\mathbf{f}(\mathbf{q}_k)`}</M>，标量导数倒数 <M>{String.raw`1/f'(x_k)`}</M> → <strong>雅可比伪逆 <M>{String.raw`\mathbf{J}^+(\mathbf{q}_k)`}</M></strong>：
          </p>
          <MathBlock>{String.raw`\mathbf{q}_{k+1} = \mathbf{q}_k + \mathbf{J}^+(\mathbf{q}_k)\bigl(\mathbf{x}_d - \mathbf{f}(\mathbf{q}_k)\bigr)`}</MathBlock>
          <p>
            一维切线法在极值点（<M>{String.raw`f'(x_k) \approx 0`}</M>，切线近乎水平）时交点会飞向无穷远；这与多维机器人在奇异点（<M>{String.raw`\det \mathbf{J} \approx 0`}</M>）时关节步长发散，在数学上是完全同源的现象。
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch6_newton.png"
          alt="一维牛顿-拉夫逊切线迭代法示意图"
          title="图 6-3 · 一维牛顿–拉夫逊（Newton–Raphson）切线迭代法示意：数值逆运动学的原型"
          maxWidth={400}
          caption={
            <>
              在当前估计点 <M>{String.raw`(x_n, f(x_n))`}</M> 用斜率为 <M>{String.raw`f'(x_n)`}</M> 的红色切线局部替代蓝色非线性曲线 <M>y = f(x)</M>，求切线与横轴交点 <M>{String.raw`(x_{n+1}, 0)`}</M> 完成一次更新。多自由度数值 IK 正是将「切线斜率 <M>{String.raw`f'(x_n)`}</M>」替换为「雅可比矩阵 <M>{String.raw`\mathbf{J}(\mathbf{q}_k)`}</M>」的高维版本（图源：Wikimedia Commons, CC BY-SA 3.0）。
            </>
          }
        />

        <Prose>
          <p>
            在工程实现中，通常还乘以一个步长因子 <M>{String.raw`\alpha \in (0, 1]`}</M> 防止单步跨过头（L6P2 P4–P5, P28）：
          </p>
          <MathBlock label="NUMERICAL IK ITERATION LOOP">{String.raw`\mathbf{e}_k = \mathbf{x}_d - \mathbf{f}(\mathbf{q}_k), \qquad \Delta\mathbf{q}_k = \mathbf{J}^+(\mathbf{q}_k)\,\mathbf{e}_k, \qquad \mathbf{q}_{k+1} = \mathbf{q}_k + \alpha\,\Delta\mathbf{q}_k \quad (\text{直到 } \|\mathbf{e}_k\| < \varepsilon)`}</MathBlock>
          <p>
            核心问题在于（L6P2 P28）：<strong><M>{String.raw`\mathbf{J} \in \mathbb{R}^{m\times n}`}</M> 往往不是可逆方阵</strong>——例如冗余机械臂（平面 3R 为 <M>{String.raw`2\times 3`}</M>、7-DOF 协作臂为 <M>{String.raw`6\times 7`}</M>）或处于奇异点秩亏情形。此时需要调用第 4 章的 <strong>Moore–Penrose 伪逆 <M>{String.raw`\mathbf{J}^+`}</M></strong> 与阻尼最小二乘（L6P2 P29–P32）：
          </p>
        </Prose>

        {/* Summary comparison table for J+ cases */}
        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">构型情况</th>
                <th className="px-4 py-2.5">满秩伪逆公式 <M>{String.raw`J^+`}</M></th>
                <th className="px-4 py-2.5">物理与优化含义</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  冗余机械臂<br />
                  <span className="font-mono text-xs text-muted-foreground">m &lt; n（行满秩）</span>
                </td>
                <td className="px-4 py-2.5">
                  <M>{String.raw`J^+ = J^T(JJ^T)^{-1}`}</M>（右伪逆）
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  在满足 <M>{String.raw`J\Delta\mathbf{q}=\Delta\mathbf{x}`}</M> 的无穷多解中，使<strong>关节总位移范数 <M>{String.raw`\|\Delta\mathbf{q}\|_2^2`}</M> 最小</strong>（最省力）。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  恰好驱动<br />
                  <span className="font-mono text-xs text-muted-foreground">m = n（非奇异方阵）</span>
                </td>
                <td className="px-4 py-2.5">
                  <M>{String.raw`J^+ = J^{-1}`}</M>
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  退化为标准方阵逆，唯一精确解，局部二阶（平方级）快速收敛。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  欠驱动系统<br />
                  <span className="font-mono text-xs text-muted-foreground">m &gt; n（列满秩）</span>
                </td>
                <td className="px-4 py-2.5">
                  <M>{String.raw`J^+ = (J^TJ)^{-1}J^T`}</M>（左伪逆）
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  无法精确追踪全部任务维度，给出<strong>最小二乘误差 <M>{String.raw`\|J\Delta\mathbf{q}-\Delta\mathbf{x}\|_2^2`}</M> 最小</strong>的解（与第 3 章正规方程同源）。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  任意秩（含奇异）<br />
                  <span className="font-mono text-xs text-muted-foreground">SVD 通用公式</span>
                </td>
                <td className="px-4 py-2.5">
                  <M>{String.raw`J^+ = V D^+ U^T = \sum_{i=1}^r \sigma_i^{-1}\mathbf{v}_i\mathbf{u}_i^T`}</M>
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  唯一满足 Moore–Penrose 4 条公理（<M>{String.raw`AGA=A,\; GAG=G,\; (AG)^T=AG,\; (GA)^T=GA`}</M>）；对零奇异值直接置零。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  奇异点稳健求解<br />
                  <span className="font-mono text-xs text-muted-foreground">阻尼最小二乘 (DLS)</span>
                </td>
                <td className="px-4 py-2.5">
                  <M>{String.raw`J_{\text{DLS}}^+ = J^T(JJ^T + \lambda^2 I)^{-1}`}</M>
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  最小化 <M>{String.raw`\|J\Delta\mathbf{q}-\Delta\mathbf{x}\|_2^2 + \lambda^2\|\Delta\mathbf{q}\|_2^2`}</M>；奇异值权重变为 <M>{String.raw`\frac{\sigma_i}{\sigma_i^2+\lambda^2}`}</M>，防止 <M>{String.raw`\sigma_{\min}\to 0`}</M> 时关节步长发散。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Prose>
          <p>
            可在下方交互实验中依次切换「<strong>课件标准例题 (λ=0)</strong>」（观察 2R 臂 3 步将误差压至 0.0000）、「<strong>3R 冗余右伪逆</strong>」以及「<strong>奇异起步 + DLS 救援</strong>」，直接对比 <M>{String.raw`\lambda = 0`}</M> 与 <M>{String.raw`\lambda = 0.15`}</M> 的迭代轨迹。
          </p>
        </Prose>

        {/* Interactive Demo 2 */}
        <JacobianNumericalIkDemo />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch6-numerical-ex"
        num="07"
        title="实战手算：2R 牛顿迭代与 3R 冗余右伪逆"
        bridge="最后通过两道完整手算例题固化数值 IK 的全部运算细节：先手算 2R 的两轮牛顿–拉夫逊迭代验证平方收敛，再用精确分数手算 3R 冗余机械臂的右伪逆单步更新。"
      >
        <ExerciseBox
          source="Lecture 6 Part 2 · 数值 IK 完整逐轮手算"
          title="用伪逆雅可比执行 2R 数值 IK 前两轮迭代 & 3R 冗余臂右伪逆单步更新"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-2">
              <p>
                <strong>(1) 2R 牛顿–拉夫逊数值 IK 迭代：</strong>
                设平面 2R 臂 <M>{String.raw`l_1 = l_2 = 1`}</M>，初始构型 <M>{String.raw`\mathbf{q}_0 = [0,\; \frac{\pi}{2}]^T`}</M>（即 <M>{String.raw`0^\circ, 90^\circ`}</M>），目标末端位置 <M>{String.raw`\mathbf{x}_d = [0.8,\; 1.2]^T`}</M>。写出前两轮完整迭代（<M>{String.raw`\alpha = 1`}</M>），观察误差 <M>{String.raw`\|\mathbf{e}_k\|`}</M> 收敛速度。
              </p>
              <p>
                <strong>(2) 3R 冗余机械臂右伪逆（L6P2 P18 & P31 联动）：</strong>
                设平面 3R 臂 <M>{String.raw`l_1 = l_2 = l_3 = 1`}</M>，当前构型 <M>{String.raw`\mathbf{q} = [0,\; \frac{\pi}{2},\; 0]^T`}</M>。写出 <M>{String.raw`2\times 3`}</M> 雅可比矩阵 <M>{String.raw`J`}</M>，计算右伪逆 <M>{String.raw`J^+ = J^T(JJ^T)^{-1}`}</M>，并求期望位移 <M>{String.raw`\Delta\mathbf{x} = [0.1,\; -0.1]^T`}</M> 对应的最小范数关节增量 <M>{String.raw`\Delta\mathbf{q}`}</M>。
              </p>
            </div>
          }
          thinking={
            <p>
              每轮迭代固定执行 4 步：① 正运动学算当前位置 <M>{String.raw`f(\mathbf{q}_k)`}</M> → ② 计算残差 <M>{String.raw`\mathbf{e}_k = \mathbf{x}_d - f(\mathbf{q}_k)`}</M> → ③ 代入当前角度算 <M>{String.raw`J(\mathbf{q}_k)`}</M> 及其（伪）逆 → ④ 更新 <M>{String.raw`\mathbf{q}_{k+1} = \mathbf{q}_k + J^+\mathbf{e}_k`}</M>。注意 <M>{String.raw`\Delta\mathbf{q}`}</M> 的单位恒为<strong>弧度（rad）</strong>，切勿直接与角度制混加。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '(1) 2R 数值 IK · 第 0 轮（从 q₀ = [0, 1.5708]ᵀ 出发）',
                  body: (
                    <>
                      <MathBlock>{String.raw`f(\mathbf{q}_0) = \begin{bmatrix}\cos 0 + \cos\frac{\pi}{2} \\ \sin 0 + \sin\frac{\pi}{2}\end{bmatrix} = \begin{bmatrix}1\\ 1\end{bmatrix}, \qquad \mathbf{e}_0 = \begin{bmatrix}0.8\\ 1.2\end{bmatrix} - \begin{bmatrix}1\\ 1\end{bmatrix} = \begin{bmatrix}-0.2\\ 0.2\end{bmatrix}\; (\|\mathbf{e}_0\| \approx 0.2828)`}</MathBlock>
                      <MathBlock>{String.raw`J(\mathbf{q}_0) = \begin{bmatrix}-1 & -1 \\ 1 & 0\end{bmatrix} \;\;(\det = 1) \implies J^{-1}(\mathbf{q}_0) = \begin{bmatrix}0 & 1 \\ -1 & -1\end{bmatrix}`}</MathBlock>
                      <MathBlock>{String.raw`\Delta\mathbf{q}_0 = \begin{bmatrix}0 & 1\\ -1 & -1\end{bmatrix}\begin{bmatrix}-0.2\\ 0.2\end{bmatrix} = \begin{bmatrix}0.2\\ 0\end{bmatrix}\text{ rad} \implies \mathbf{q}_1 = \begin{bmatrix}0.2000\\ 1.5708\end{bmatrix}\text{ rad}\;\; (11.46^\circ,\; 90.00^\circ)`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '(1) 2R 数值 IK · 第 1 轮（评估 q₁ 并验证平方收敛）',
                  body: (
                    <>
                      <MathBlock>{String.raw`f(\mathbf{q}_1) = \begin{bmatrix}\cos 0.2 + \cos 1.7708 \\ \sin 0.2 + \sin 1.7708\end{bmatrix} \approx \begin{bmatrix}0.7814\\ 1.1787\end{bmatrix}, \qquad \mathbf{e}_1 \approx \begin{bmatrix}0.0186\\ 0.0213\end{bmatrix}\; (\|\mathbf{e}_1\| \approx 0.0283)`}</MathBlock>
                      <p>仅 1 步误差即缩小 <strong>10 倍</strong>。继续算得 <M>{String.raw`J(\mathbf{q}_1) \approx \begin{bmatrix}-1.1787 & -0.9801 \\ 0.7814 & -0.1987\end{bmatrix}`}</M>（<M>{String.raw`\det \approx 1.0000`}</M>）：</p>
                      <MathBlock>{String.raw`\Delta\mathbf{q}_1 = J^{-1}(\mathbf{q}_1)\mathbf{e}_1 \approx \begin{bmatrix}0.0171\\ -0.0396\end{bmatrix}\text{ rad} \implies \mathbf{q}_2 \approx \begin{bmatrix}0.2171\\ 1.5312\end{bmatrix}\text{ rad}\;\; (12.44^\circ,\; 87.73^\circ)`}</MathBlock>
                      <p>
                        此时 <M>{String.raw`f(\mathbf{q}_2) \approx (0.7999,\; 1.1997)`}</M>，残差降至 <M>{String.raw`\|\mathbf{e}_2\| \approx 0.00029`}</M>（再缩小约 100 倍，呈典型牛顿法平方收敛；第 3 轮误差 <M>{String.raw`< 10^{-7}`}</M>）。
                      </p>
                    </>
                  ),
                },
                {
                  title: '(2) 3R 冗余机械臂右伪逆精确手算（q = [0, π/2, 0]ᵀ）',
                  body: (
                    <>
                      <p>代入 <M>{String.raw`s_1=0, c_1=1;\; s_{12}=s_{123}=1, c_{12}=c_{123}=0`}</M> 得 <M>{String.raw`2\times 3`}</M> 雅可比矩阵：</p>
                      <MathBlock>{String.raw`J = \begin{bmatrix}-0 - 1 - 1 & -1 - 1 & -1 \\ 1 + 0 + 0 & 0 + 0 & 0\end{bmatrix} = \begin{bmatrix}-2 & -2 & -1 \\ 1 & 0 & 0\end{bmatrix}`}</MathBlock>
                      <p>因 <M>{String.raw`m = 2 < n = 3`}</M> 且两行线性无关（行满秩），使用<strong>右伪逆</strong> <M>{String.raw`J^+ = J^T(JJ^T)^{-1}`}</M>：</p>
                      <MathBlock>{String.raw`JJ^T = \begin{bmatrix}-2 & -2 & -1\\ 1 & 0 & 0\end{bmatrix}\begin{bmatrix}-2 & 1\\ -2 & 0\\ -1 & 0\end{bmatrix} = \begin{bmatrix}9 & -2\\ -2 & 1\end{bmatrix} \quad (\det = 9 - 4 = 5)`}</MathBlock>
                      <MathBlock>{String.raw`J^+ = \begin{bmatrix}-2 & 1\\ -2 & 0\\ -1 & 0\end{bmatrix} \cdot \frac{1}{5}\begin{bmatrix}1 & 2\\ 2 & 9\end{bmatrix} = \frac{1}{5}\begin{bmatrix}0 & 5 \\ -2 & -4 \\ -1 & -2\end{bmatrix}`}</MathBlock>
                      <p>代入期望微位移 <M>{String.raw`\Delta\mathbf{x} = [0.1,\; -0.1]^T`}</M>：</p>
                      <MathBlock>{String.raw`\Delta\mathbf{q} = J^+\Delta\mathbf{x} = \frac{1}{5}\begin{bmatrix}0 & 5 \\ -2 & -4 \\ -1 & -2\end{bmatrix}\begin{bmatrix}0.1\\ -0.1\end{bmatrix} = \begin{bmatrix}-0.10\\ 0.04\\ 0.02\end{bmatrix}\text{ rad}`}</MathBlock>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <>
              <p>
                <strong>回代验算：</strong>直接乘回 <M>{String.raw`J\Delta\mathbf{q}`}</M>：
                第一行 <M>{String.raw`(-2)(-0.10) + (-2)(0.04) + (-1)(0.02) = 0.20 - 0.08 - 0.02 = +0.10`}</M>；
                第二行 <M>{String.raw`1(-0.10) + 0 + 0 = -0.10`}</M>，精确等于 <M>{String.raw`\Delta\mathbf{x} = [0.1, -0.1]^T`}</M> ✓。
              </p>
              <p>
                <strong>最小范数分配直觉：</strong>第 2、3 关节对 <M>x</M> 方向贡献权重之比为 <M>(-2):(-1) = 2:1</M>，右伪逆自动按 <M>2:1</M>（<M>0.04</M> 与 <M>0.02</M>）分配运动量，从而严格最小化 <M>{String.raw`\Delta q_1^2+\Delta q_2^2+\Delta q_3^2`}</M>。
              </p>
            </>
          }
        />

        <BlogCallout kind="template" title="第 6 章考场 A4 速查卡：4 行公式打通全部逆运动学">
          <p>
            <strong>① 平面 2R/3R 解析解：</strong>先退腕心 <M>{String.raw`(x_w, y_w) = (x_e-l_3c_\phi, y_e-l_3s_\phi)`}</M> →{' '}
            <M>{String.raw`c_2 = \frac{x_w^2+y_w^2-l_1^2-l_2^2}{2l_1l_2}`}</M>（查 <M>{String.raw`|c_2|\le 1`}</M>）→{' '}
            <M>{String.raw`\theta_2 = \operatorname{atan2}(\pm\sqrt{1-c_2^2}, c_2)`}</M> →{' '}
            <M>{String.raw`\theta_1 = \operatorname{atan2}(y_w,x_w) - \operatorname{atan2}(l_2 s_2, l_1+l_2 c_2)`}</M> → <M>{String.raw`\theta_3 = \phi - \theta_1 - \theta_2`}</M>。
          </p>
          <p>
            <strong>② 雅可比组装：</strong>旋转轴 <M>{String.raw`J_i = [\mathbf{z}_{i-1}\times(\mathbf{o}_n-\mathbf{o}_{i-1});\; \mathbf{z}_{i-1}]`}</M>，移动轴 <M>{String.raw`J_i = [\mathbf{z}_{i-1};\; \mathbf{0}]`}</M>；奇异判定 <M>{String.raw`\det(J)=0`}</M>（2R 为 <M>{String.raw`l_1l_2\sin\theta_2=0`}</M>）。
          </p>
          <p>
            <strong>③ 伪逆速记：</strong>冗余臂 <M>{String.raw`m<n`}</M> 右伪逆 <M>{String.raw`J^T(JJ^T)^{-1}`}</M>；欠驱动 <M>{String.raw`m>n`}</M> 左伪逆 <M>{String.raw`(J^TJ)^{-1}J^T`}</M>；通用 SVD <M>{String.raw`V D^+ U^T`}</M>；抗奇异 DLS <M>{String.raw`J^T(JJ^T+\lambda^2 I)^{-1}`}</M>。
          </p>
          <p>
            <strong>④ 下一章衔接：</strong>将本章的雅可比矩阵取<strong>转置 <M>{String.raw`J^T`}</M></strong>，即可直接得到第 7 章静力学核心公式 <M>{String.raw`\boldsymbol{\tau} = J^T\mathbf{F}`}</M>。
          </p>
        </BlogCallout>

        <ConceptCheck
          question={
            <>
              设平面 2R 机械臂（<M>{String.raw`l_1 = l_2 = 1`}</M>）当前处于完全伸直构型 <M>{String.raw`\theta_1 = 45^\circ,\; \theta_2 = 0^\circ`}</M>。关于此时雅可比矩阵 <M>{String.raw`\mathbf{J}`}</M> 与数值逆运动学求解的说法，哪一项是正确的？
            </>
          }
          options={[
            {
              id: 'non-singular',
              label: (
                <>
                  因为 <M>{String.raw`\theta_1 = 45^\circ \ne 0^\circ`}</M>，所以 <M>{String.raw`\det(\mathbf{J}) \ne 0`}</M>，直接计算 <M>{String.raw`\mathbf{J}^{-1}\mathbf{e}`}</M> 仍可稳定收敛
                </>
              ),
              feedback: (
                <>
                  不正确。平面 2R 的雅可比行列式 <M>{String.raw`\det(\mathbf{J}) = l_1 l_2 \sin\theta_2`}</M> 仅取决于肘角 <M>{String.raw`\theta_2`}</M>，与底座角 <M>{String.raw`\theta_1`}</M> 无关；当 <M>{String.raw`\theta_2 = 0^\circ`}</M> 时 <M>{String.raw`\det(\mathbf{J}) = 0`}</M>，矩阵不可逆。
                </>
              ),
            },
            {
              id: 'dls-correct',
              label: (
                <>
                  此时 <M>{String.raw`\det(\mathbf{J}) = l_1 l_2 \sin 0^\circ = 0`}</M> 处于奇异构型；需改用阻尼最小二乘 <M>{String.raw`\mathbf{J}^T(\mathbf{J}\mathbf{J}^T + \lambda^2 \mathbf{I})^{-1}`}</M> 抑制步长发散
                </>
              ),
              correct: true,
              feedback: (
                <>
                  正确。<M>{String.raw`\theta_2 = 0`}</M> 或 <M>{String.raw`\pi`}</M> 时两杆共线，雅可比两列线性相关而秩亏；加入阻尼项 <M>{String.raw`\lambda^2 \mathbf{I}`}</M> 后奇异值权重变为 <M>{String.raw`\frac{\sigma_i}{\sigma_i^2+\lambda^2}`}</M>，即使 <M>{String.raw`\sigma_{\min} = 0`}</M> 也能平滑有界地给出更新步长。
                </>
              ),
            },
            {
              id: 'right-pinv',
              label: (
                <>
                  无需加阻尼，直接改用右伪逆 <M>{String.raw`\mathbf{J}^T(\mathbf{J}\mathbf{J}^T)^{-1}`}</M> 即可消除奇异点除零问题
                </>
              ),
              feedback: (
                <>
                  不正确。当 <M>{String.raw`\mathbf{J}`}</M> 秩亏时，<M>{String.raw`\mathbf{J}\mathbf{J}^T`}</M> 同样奇异不可逆；只有引入阻尼 <M>{String.raw`\lambda^2 \mathbf{I}`}</M> 或采用 SVD 对零奇异值截断，才能安全跨过奇异点。
                </>
              ),
            },
          ]}
        />

        <ReferenceVideos codes={['D3_03', 'D3_04', 'D3_05', 'D3_06', 'D3_07', 'D3_08', 'D3_09', 'L6']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
