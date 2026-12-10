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
  JacobianNumericalIkDemo,
  Planar2RIkDemo,
} from '@/src/components/demos/Chapter6Demos';

const TOC: TocHeading[] = [
  { id: 'ch6-why-hard', num: '01', title: '逆运动学为什么难？工作空间与多解性' },
  { id: 'ch6-analytical', num: '02', title: '解析逆运动学双路手算：代数法 vs 几何法' },
  { id: 'ch6-half-angle', num: '03', title: '超越方程救星：万能半角代换 u = tan(θ/2)' },
  { id: 'ch6-pieper', num: '04', title: '6-DOF 空间解耦与 Pieper 准则（球形腕）' },
  { id: 'ch6-jacobian', num: '05', title: '雅可比矩阵（解析法 & 几何叉乘法）与奇异点' },
  { id: 'ch6-numerical', num: '06', title: '伪逆雅可比、SVD 与阻尼最小二乘数值 IK' },
  { id: 'ch6-numerical-ex', num: '07', title: '实战手算：2R 牛顿迭代 & 3R 冗余右伪逆' },
];

export function Chapter6Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 06 · LECTURE 6"
      metaLine="Lecture 6 Part 1 & 2 · 解析逆运动学（代数法 / 几何法）+ Pieper 准则 + 雅可比奇异点 + 伪逆数值 IK"
      title="逆运动学（IK）、雅可比矩阵与伪逆数值求解：从“想去哪”反推“电机转几度”"
      subtitle="第 5 章的正运动学像算账——给关节角就能顺着 DH 矩阵一路乘出末端位姿，永远只有唯一答案；而第 6 章的逆运动学才是机器人干活时真正的刚需——已知抓取目标在哪里，反解每个关节该转多少度！这一章带你彻底打通解析解双路手算、Pieper 空间解耦，以及遇到复杂/冗余机械臂时的雅可比伪逆迭代大法。"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 6 part 1-Inverse Kinematics', label: 'Lecture 6 Part 1 (Analytical IK)' },
        { id: 'Lecture 6 part 2-Numerical IK using Inverse Jacobian', label: 'Lecture 6 Part 2 (Jacobian & Numerical IK)' },
      ]}
      prevChapter={{ route: 'blog-ch5', label: '第 5 章 · 刚体位姿与标准 DH' }}
      nextChapter={{ route: 'blog-ch7', label: '第 7 章 · 刚体动力学建模' }}
    >
      {/* 01 */}
      <BlogSection id="ch6-why-hard" num="01" title="逆运动学为什么难？工作空间与多解性">
        <Prose>
          <p>
            回顾第 5 章的<strong>正运动学（Forward Kinematics, FK）</strong>：只要给定关节变量{' '}
            <M>{String.raw`\mathbf{q} = [q_1, q_2, \dots, q_n]^T`}</M>（旋转关节 <M>{String.raw`q_i = \theta_i`}</M>，移动关节{' '}
            <M>{String.raw`q_i = d_i`}</M>），末端点 <M>{String.raw`{}^6\mathbf{x}`}</M> 在基座系 <M>{String.raw`\{0\}`}</M> 中的位置就由齐次矩阵连乘唯一确定：
          </p>
          <MathBlock label="FORWARD vs INVERSE KINEMATICS (L6P1 · P3–P5)">{String.raw`\text{FK (唯一解):}\;\; {}^0\mathbf{x} = {}^0T_6(\mathbf{q})\,{}^6\mathbf{x} \qquad \Longleftrightarrow \qquad \text{IK (反求 } \mathbf{q}\text{):}\;\; \text{已知 } {}^0\mathbf{d},\; \text{解 } {}^0T_6(\mathbf{q})\,{}^6\mathbf{x} = {}^0\mathbf{d}`}</MathBlock>
          <p>
            为什么移动关节组成的笛卡尔机械臂（PPP 龙门架，L6P1 P6）逆运动学轻而易举（<M>{String.raw`d_1 = x,\; d_2 = y,\; d_3 = z`}</M>），而一旦换成旋转关节（比如经典的 6 轴 PUMA 560，L6P1 P8–P9），方程就瞬间变成 12 条挤满{' '}
            <M>{String.raw`\cos(\theta_1+\theta_2+\dots)`}</M> 与乘积嵌套的<strong>非线性超越方程组</strong>？归根结底有三大拦路虎（L6P1 P10–P15）：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>① 解是否存在？——工作空间（Workspace）边界：</strong>
              机器人的手臂长度有限！课件区分了两种工作空间（P11）：
              <strong>可达工作空间（Reachable Workspace）</strong>是末端“至少能以某一种姿态摸到”的全部空间；
              <strong>灵活工作空间（Dextrous Workspace）</strong>是末端“能以任意 360°/全空间姿态摸到”的区域（必为可达工作空间的子集）。目标落在可达工作空间之外，IK 直接无解！
            </li>
            <li>
              <strong>② 解是否唯一？——多解性（Multiple Solutions）：</strong>
              三角函数 <M>{String.raw`\sin, \cos`}</M> 是周期且多值的！同一个末端位姿，平面 2R/3R 机械臂常有 <strong>Elbow-Down（肘部朝下）</strong> 与{' '}
              <strong>Elbow-Up（肘部朝上）</strong> 2 组解；6-DOF 工业臂（如 PUMA 560，P13）甚至有 <strong>多达 8 组</strong> 不同构型都能把夹爪送到完全相同的位姿！
            </li>
            <li>
              <strong>③ 多解里怎么选？——工程 3 原则（P15）：</strong>
              (a) 选距离当前关节角<strong>最近</strong>的解（电机转动能耗最小、动作最平滑）；
              (b) 剔除违反<strong>关节物理限位</strong>的解；
              (c) 优先选能<strong>避开障碍物（Obstacle Avoidance）</strong>的构型。
            </li>
          </ul>
        </Prose>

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

        <InlineVideoStrip
          label="本章配套本地视频（林沛群逆运动学/多重解/Pieper 准则 + 雅可比/伪逆数值 IK + 原课导学）"
          codes={['D3_03', 'D3_04', 'D3_05', 'D3_06', 'D3_07', 'D3_08', 'D3_09', 'L6']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch6-analytical" num="02" title="解析逆运动学双路手算：代数法 vs 几何法">
        <Prose>
          <p>
            对于结构规整的机械臂，我们首先追求<strong>解析解（Analytical / Closed-Form Solution）</strong>——一次性推出公式，直接给出<strong>全部多解</strong>且毫秒级算出结果。Lecture 6 Part 1（P18–P27）以最经典的<strong>平面 3R 机械臂</strong>为例，展示了两大必考手算路数。
          </p>
          <p>
            先看一个超级省力的前置拆解：若题目给出末端夹爪尖端坐标 <M>{String.raw`(x_e, y_e)`}</M> 和总朝向角{' '}
            <M>{String.raw`\phi = \theta_1 + \theta_2 + \theta_3`}</M>（杆长 <M>{String.raw`l_1, l_2, l_3`}</M>），我们只需沿着夹爪反方向退回{' '}
            <M>{String.raw`l_3`}</M>，就能瞬间锁定<strong>腕部关节（第 3 关节）原点 <M>{String.raw`(x, y)`}</M></strong>：
          </p>
          <MathBlock label="STEP 0 · 平面 3R 拆出腕心（退化成 2R 位置子问题）">{String.raw`x = x_e - l_3\cos\phi, \qquad y = y_e - l_3\sin\phi \qquad (\text{若题干已直接给腕部帧 } {}^{\text{Base}}T_{\text{Wrist}}\text{，直接读取 } x, y, \phi)`}</MathBlock>
          <p>
            接下来腕心 <M>{String.raw`(x, y)`}</M> 只由前两节连杆 <M>{String.raw`\theta_1, \theta_2`}</M> 决定（完全等价于平面 2R 机械臂！）：
          </p>
          <MathBlock label="PLANAR 3R WRIST EQUATIONS (L6P1 · P19–P20)">{String.raw`\begin{cases}
x = l_1 c_1 + l_2 c_{12} \\
y = l_1 s_1 + l_2 s_{12} \\
\phi = \theta_1 + \theta_2 + \theta_3
\end{cases}
\qquad \bigl(c_1 = \cos\theta_1,\; c_{12} = \cos(\theta_1+\theta_2),\;\text{余此类推}\bigr)`}</MathBlock>
        </Prose>

        <Prose>
          <p>
            <strong>路数 A：代数法（Algebraic Solution，L6P1 P20–P24 · 推荐作为通用万能模板）</strong>
          </p>
          <p>
            把前两式平方再相加，利用 <M>{String.raw`c_1^2+s_1^2=1`}</M> 和差角公式 <M>{String.raw`c_1 c_{12} + s_1 s_{12} = \cos((\theta_1+\theta_2)-\theta_1) = c_2`}</M>，<strong><M>{String.raw`\theta_1`}</M> 奇迹般地全部消掉</strong>：
          </p>
          <MathBlock label="ALGEBRAIC IK · STEP 1 & 2（先解 θ₂，检查工作空间）">{String.raw`x^2 + y^2 = l_1^2 + l_2^2 + 2l_1 l_2 c_2 \implies c_2 = \frac{x^2 + y^2 - l_1^2 - l_2^2}{2l_1 l_2}`}</MathBlock>
          <p>
            立刻检查 <M>{String.raw`|c_2| \le 1`}</M>！如果超出 <M>{String.raw`[-1, 1]`}</M>，直接宣告无解。若合法，则令正负双支：
          </p>
          <MathBlock>{String.raw`s_2 = \pm\sqrt{1 - c_2^2}, \qquad \theta_2 = \operatorname{atan2}(s_2,\; c_2)`}</MathBlock>
          <p>
            算出 <M>{String.raw`\theta_2`}</M> 后，把 <M>{String.raw`c_{12} = c_1 c_2 - s_1 s_2`}</M> 与 <M>{String.raw`s_{12} = s_1 c_2 + c_1 s_2`}</M> 展开，提取出已知系数{' '}
            <M>{String.raw`k_1 = l_1 + l_2 c_2`}</M> 和 <M>{String.raw`k_2 = l_2 s_2`}</M>（令 <M>{String.raw`r = \sqrt{k_1^2+k_2^2},\; \gamma = \operatorname{atan2}(k_2, k_1)`}</M>）：
          </p>
          <MathBlock label="ALGEBRAIC IK · STEP 3 & 4（辅助角公式秒出 θ₁ 与 θ₃）">{String.raw`\begin{aligned}
x &= k_1 c_1 - k_2 s_1 = r\cos(\gamma + \theta_1), \qquad y = k_1 s_1 + k_2 c_1 = r\sin(\gamma + \theta_1) \\[4pt]
&\implies \gamma + \theta_1 = \operatorname{atan2}(y, x) \implies \boxed{\theta_1 = \operatorname{atan2}(y, x) - \operatorname{atan2}(k_2, k_1)} \\[4pt]
&\implies \boxed{\theta_3 = \phi - \theta_1 - \theta_2}
\end{aligned}`}</MathBlock>

          <p className="mt-2">
            <strong>路数 B：几何法（Geometric Solution，L6P1 P25–P27 · 画三角形一目了然）</strong>
          </p>
          <p>
            直接把原点、肘关节、腕心连成一个三角形（三条边长分别为 <M>{String.raw`l_1, l_2, \sqrt{x^2+y^2}`}</M>）。注意肘部内角是 <M>{String.raw`\pi - \theta_2`}</M>（因为 <M>{String.raw`\theta_2`}</M> 是第 2 杆相对第 1 杆延长线的<strong>外偏角</strong>！），所以余弦定理里 <M>{String.raw`-\cos(\pi - \theta_2) = +\cos\theta_2`}</M>：
          </p>
          <MathBlock label="GEOMETRIC IK（余弦定理 + 夹角差 α − β）">{String.raw`x^2 + y^2 = l_1^2 + l_2^2 + 2l_1 l_2 \cos\theta_2, \qquad \alpha = \operatorname{atan2}(y, x), \qquad \beta = \operatorname{atan2}(l_2\sin\theta_2,\; l_1 + l_2\cos\theta_2), \qquad \theta_1 = \alpha - \beta`}</MathBlock>
          <p>
            你会发现几何法的 <M>{String.raw`\beta`}</M> 和代数法的 <M>{String.raw`\gamma = \operatorname{atan2}(k_2, k_1)`}</M> <strong>完全是同一个角</strong>！而且如果用 <M>{String.raw`\tan(\alpha - \beta)`}</M> 展开，就得到课件 P27 的公式：
            <M>{String.raw`\tan\theta_1 = \frac{y(l_1 + l_2 c_2) - x l_2 s_2}{x(l_1 + l_2 c_2) + y l_2 s_2}`}</M>。
          </p>
        </Prose>

        <BlogCallout kind="pitfall" title="为什么机器人公式必须写 atan2(s, c)，千万别用 atan(s/c) 或 acos(c)？">
          <p>
            这是机器人学与考试中最经典的扣分雷区，记住 3 条铁律：
          </p>
          <p>
            <strong>1. <code>atan(y/x)</code> 盲区太大且会除零：</strong>它的值域只有 <M>{String.raw`(-\frac{\pi}{2}, \frac{\pi}{2})`}</M>，分不清第一象限 <M>{String.raw`(1,1)`}</M> 和第三象限 <M>{String.raw`(-1,-1)`}</M>（商都是 <M>{String.raw`+1`}</M>！），遇到 <M>{String.raw`x=0`}</M> 还会直接除零报错！
          </p>
          <p>
            <strong>2. <code>acos(c)</code> 会丢解且边界误差炸裂：</strong>它只吐出 <M>{String.raw`[0, \pi]`}</M> 的非负角，容易忘掉负角 <M>{String.raw`-\theta_2`}</M>（Elbow-Up）；且在 <M>{String.raw`c \to \pm 1`}</M> 时导数 <M>{String.raw`-1/\sqrt{1-c^2} \to \infty`}</M>，极小舍入误差就会带来几度的角度抖动。
          </p>
          <p>
            <strong>3. <code>atan2(y, x)</code> 一步封神：</strong>同时吃进两个带符号的分量，精准覆盖全部四个象限 <M>{String.raw`(-\pi, \pi]`}</M>；例如点 <M>{String.raw`(0, 2)`}</M> 直接返回 <M>{String.raw`+90^\circ`}</M>，永不除零！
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
              <strong>三步走绝不乱：</strong>第 1 步先用 <M>{String.raw`(x_e, y_e, \phi)`}</M> 倒退 <M>{String.raw`l_3`}</M> 拿到腕心 <M>{String.raw`(x_w, y_w)`}</M>；第 2 步对腕心套 2R 解析解算出两套 <M>{String.raw`(\theta_1, \theta_2)`}</M>（注意这道题故意让 <M>{String.raw`x_w = 0`}</M>，刚好考验你用 <code>atan2(y_w, x_w) = 90°</code> 而不被 <code>atan(y/0)</code> 卡死！）；第 3 步用 <M>{String.raw`\theta_3 = \phi - \theta_1 - \theta_2`}</M> 收尾！
            </p>
          }
          solution={
            <>
              <p><strong>第 1 步：反推腕心坐标 <M>{String.raw`(x_w, y_w)`}</M>：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
x_w &= x_e - l_3\cos 60^\circ = \frac{1}{2} - 1\cdot\frac{1}{2} = 0 \\[4pt]
y_w &= y_e - l_3\sin 60^\circ = \left(2 + \frac{\sqrt{3}}{2}\right) - 1\cdot\frac{\sqrt{3}}{2} = 2
\end{aligned}`}</MathBlock>

              <p><strong>第 2 步：求 <M>{String.raw`\cos\theta_2`}</M> 并检查可达工作空间：</strong></p>
              <MathBlock>{String.raw`c_2 = \frac{x_w^2 + y_w^2 - l_1^2 - l_2^2}{2l_1 l_2} = \frac{0^2 + 2^2 - 2^2 - 2^2}{2(2)(2)} = \frac{-4}{8} = -\frac{1}{2} \in [-1, 1] \quad (\text{可达!})`}</MathBlock>
              <MathBlock>{String.raw`s_2 = \pm\sqrt{1 - \left(-\frac{1}{2}\right)^2} = \pm\frac{\sqrt{3}}{2} \implies \theta_2 = \operatorname{atan2}(s_2, c_2) = +120^\circ \;\text{或}\; -120^\circ`}</MathBlock>

              <p><strong>第 3 步：分别代入两组 <M>{String.raw`\theta_2`}</M> 求 <M>{String.raw`\theta_1`}</M> 与 <M>{String.raw`\theta_3`}</M>：</strong></p>
              <p>因为 <M>{String.raw`(x_w, y_w) = (0, 2)`}</M> 在正 <M>{String.raw`y`}</M> 轴上，故 <M>{String.raw`\operatorname{atan2}(y_w, x_w) = \operatorname{atan2}(2, 0) = 90^\circ`}</M>。</p>
              <MathBlock>{String.raw`\begin{aligned}
\text{解 A (Elbow-Down, }\theta_2 = +120^\circ\text{):}\quad &k_1 = 2 + 2\!\left(-\tfrac{1}{2}\right) = 1,\quad k_2 = 2\!\left(\tfrac{\sqrt{3}}{2}\right) = \sqrt{3} \\
&\gamma = \operatorname{atan2}(\sqrt{3}, 1) = 60^\circ \implies \theta_1 = 90^\circ - 60^\circ = 30^\circ \\
&\theta_3 = 60^\circ - 30^\circ - 120^\circ = -90^\circ \\[8pt]
\text{解 B (Elbow-Up, }\theta_2 = -120^\circ\text{):}\quad &k_1 = 1,\quad k_2 = -\sqrt{3},\quad \gamma = \operatorname{atan2}(-\sqrt{3}, 1) = -60^\circ \\
&\theta_1 = 90^\circ - (-60^\circ) = 150^\circ \\
&\theta_3 = 60^\circ - 150^\circ - (-120^\circ) = +30^\circ
\end{aligned}`}</MathBlock>
              <p>
                综上，全部两组解析逆解为：<M>{String.raw`(30^\circ,\; 120^\circ,\; -90^\circ)`}</M> 与 <M>{String.raw`(150^\circ,\; -120^\circ,\; 30^\circ)`}</M>。
              </p>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>正运动学回代验算（10 秒必做！）：</strong>
              </p>
              <p>
                • 验算解 A：<M>{String.raw`\theta_1=30^\circ,\; \theta_{12}=150^\circ,\; \theta_{123}=60^\circ`}</M> →{' '}
                <M>{String.raw`x_e = 2\cos 30^\circ + 2\cos 150^\circ + \cos 60^\circ = \sqrt{3} - \sqrt{3} + \frac{1}{2} = \frac{1}{2}`}</M>，
                <M>{String.raw`y_e = 2(\frac{1}{2}) + 2(\frac{1}{2}) + \frac{\sqrt{3}}{2} = 2 + \frac{\sqrt{3}}{2}`}</M> ✓！
              </p>
              <p>
                • 验算解 B：<M>{String.raw`\theta_1=150^\circ,\; \theta_{12}=30^\circ,\; \theta_{123}=60^\circ`}</M> → 恰好与解 A 交换了前两段角度，结果完全相同 ✓！
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch6-half-angle" num="03" title="超越方程救星：万能半角代换 u = tan(θ/2)">
        <Prose>
          <p>
            在求解更复杂的空间机械臂（例如带有偏置 <M>{String.raw`d_3 \ne 0`}</M> 的 PUMA 560，见 L6P1 P9 的{' '}
            <M>{String.raw`p_x, p_y`}</M> 方程）时，经常会撞见下面这种经典的线性三角超越方程（L6P1 P28）：
          </p>
          <MathBlock label="TANGENT HALF-ANGLE SUBSTITUTION (L6P1 · P28)">{String.raw`a\cos\theta + b\sin\theta = c \quad\xrightarrow{\;u = \tan\frac{\theta}{2},\;\; \cos\theta = \frac{1-u^2}{1+u^2},\;\; \sin\theta = \frac{2u}{1+u^2}\;}\quad (a+c)u^2 - 2bu + (c-a) = 0`}</MathBlock>
          <p>
            瞬间就把头疼的三角超越方程变成初中生都会解的一元二次多项式方程！直接套求根公式得：
          </p>
          <MathBlock>{String.raw`u = \tan\frac{\theta}{2} = \frac{b \pm \sqrt{a^2 + b^2 - c^2}}{a + c} \implies \theta = 2\operatorname{atan}(u) \qquad (\text{有实解充要条件：} a^2 + b^2 \ge c^2)`}</MathBlock>
        </Prose>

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
              先检查判别式 <M>{String.raw`a^2 + b^2 - c^2 = 3^2 + 4^2 - 4^2 = 9 \ge 0`}</M>（而且正好能开出整数 3！），说明有两个实根。注意若出现 <M>{String.raw`a + c = 0`}</M> 的特殊退化情况，则二次项消失，除了剩下的一个一次根外，别忘了补上 <M>{String.raw`u \to \infty`}</M> 对应的 <M>{String.raw`\theta = \pi`}</M>！
            </p>
          }
          solution={
            <>
              <p>令 <M>{String.raw`u = \tan(\theta/2)`}</M>，代入 <M>{String.raw`a=3,\; b=4,\; c=4`}</M>：</p>
              <MathBlock>{String.raw`3(1 - u^2) + 4(2u) = 4(1 + u^2) \implies 7u^2 - 8u + 1 = 0 \implies (u - 1)(7u - 1) = 0`}</MathBlock>
              <p>解得两根 <M>{String.raw`u_1 = 1,\; u_2 = \frac{1}{7}`}</M>，反求 <M>{String.raw`\theta = 2\operatorname{atan}(u)`}</M>：</p>
              <MathBlock>{String.raw`\theta^{(1)} = 2\operatorname{atan}(1) = 90^\circ \;\left(\frac{\pi}{2}\right), \qquad \theta^{(2)} = 2\operatorname{atan}\!\left(\frac{1}{7}\right) \approx 16.26^\circ \;(0.2838\text{ rad})`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>精准验算：</strong>
              代入 <M>{String.raw`\theta^{(1)} = 90^\circ`}</M> 得 <M>{String.raw`3(0)+4(1) = 4`}</M> ✓；
              代入 <M>{String.raw`u_2 = 1/7`}</M> 得 <M>{String.raw`\cos\theta = \frac{48}{50} = \frac{24}{25},\; \sin\theta = \frac{14}{50} = \frac{7}{25}`}</M>，故{' '}
              <M>{String.raw`3(\frac{24}{25}) + 4(\frac{7}{25}) = \frac{72+28}{25} = 4`}</M> ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch6-pieper" num="04" title="6-DOF 空间解耦与 Pieper 准则（球形腕）">
        <Prose>
          <p>
            对于通用的任意 6 自由度机械臂，把 6 个 DH 矩阵乘起来后会得到一个 16 次多项式方程，根本写不出解析闭式解！但为什么现实中 95% 的工业机械臂（PUMA 560、ABB IRB、KUKA、Fanuc）都能毫秒级算出解析逆解？答案全靠机器人学最著名的结构设计黄金法则——<strong>Pieper 准则（Pieper&apos;s Criterion，L6P1 P29–P30）</strong>：
          </p>
          <MathBlock label="PIEPER'S CRITERION (SUFFICIENT CONDITION FOR 6-DOF ANALYTICAL IK)">{String.raw`\text{对 6-DOF 机械臂，若任意 3 个相邻关节轴交于空间同一点（球形腕 Spherical Wrist），则必存在解析闭式解！}`}</MathBlock>
          <p>
            <strong>一句白话秒懂为什么能解耦：</strong>把最后 3 个旋转关节（关节 4、5、6）的转轴设计成全部穿过同一个点——<strong>腕心（Wrist Center, <M>{String.raw`P_{4\text{ORG}}`}</M>）</strong>，就像人类的手腕一样，无论你怎么翻腕、拧螺丝、摆手（任意转动 <M>{String.raw`\theta_4, \theta_5, \theta_6`}</M>），<strong>你的手腕中心点在空间里的坐标纹丝不动</strong>！于是令人绝望的 6 变量耦合大题，瞬间一刀切开成两道独立的 3 变量小题！
          </p>
        </Prose>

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
                    沿末端 <M>{String.raw`\hat{\mathbf{z}}_6`}</M> 反推距离 <M>{String.raw`d_6`}</M>，即得<strong>腕心位置</strong>（它与 <M>{String.raw`\theta_4, \theta_5, \theta_6`}</M> 彻底无关！）：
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
                    腕心在 <M>{String.raw`\{3\}`}</M> 系中是常量向量 <M>{String.raw`{}^3\mathbf{p}_{4\text{ORG}}`}</M>，因此它只由前三个关节角决定（L6P1 P30）：
                  </p>
                  <MathBlock>{String.raw`{}^0\mathbf{p}_{4\text{ORG}} = {}^0T_1(\theta_1)\,{}^1T_2(\theta_2)\,{}^2T_3(\theta_3)\,{}^3\mathbf{p}_{4\text{ORG}} = \begin{bmatrix}x_w & y_w & z_w & 1\end{bmatrix}^T`}</MathBlock>
                  <p>
                    只需像刚才做平面 2R/3R 那样解这 3 条几何方程，就能直接求出全部 <M>{String.raw`(\theta_1, \theta_2, \theta_3)`}</M> 组合（通常是 4 组：左/右肩 × 上/下肘）！
                  </p>
                </>
              ),
            },
            {
              label: '后 3 轴解姿态',
              content: (
                <>
                  <p>
                    一旦 <M>{String.raw`(\theta_1, \theta_2, \theta_3)`}</M> 已知，前 3 轴的旋转矩阵 <M>{String.raw`{}^0R_3(\theta_1,\theta_2,\theta_3)`}</M> 立刻变成<strong>已知常数矩阵</strong>！
                  </p>
                  <p>
                    把总旋转 <M>{String.raw`{}^0R_6 = {}^0R_3\,{}^3R_6`}</M> 两边左乘正交逆 <M>{String.raw`({}^0R_3)^T`}</M>，分离出球形腕旋转矩阵：
                  </p>
                  <MathBlock>{String.raw`{}^3R_6(\theta_4, \theta_5, \theta_6) = \bigl({}^0R_3(\theta_1,\theta_2,\theta_3)\bigr)^T \, {}^0R_6`}</MathBlock>
                  <p>
                    因为后 3 轴构成标准 ZYZ 欧拉角球形腕，直接套第 5 章的 ZYZ 欧拉角反解公式（每组腕姿有翻转/不翻转 2 解），就拿齐了全部 <M>{String.raw`4 \times 2 = 8`}</M> 组解析解！
                  </p>
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="intuition" title="考场概念辨析：Pieper 准则是「充分条件」而非「必要条件」">
          <p>
            L6P1 P29 特意加粗提醒：Pieper 准则给出的是<strong>充分条件（Sufficient Condition）</strong>——满足“3 个相邻轴交于一点”就<strong>一定</strong>有闭式解；但不满足球形腕的某些特殊结构（例如 3 个相邻轴互相平行，像 UR5/UR10 协作机械臂）也同样能推导出闭式解！
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch6-jacobian" num="05" title="雅可比矩阵（解析法 & 几何叉乘法）与奇异点">
        <Prose>
          <p>
            如果机械臂有 7 个以上冗余关节（如 Franka Emika、人形机器人手臂），或者结构不满足 Pieper 准则怎么办？那就进入 Lecture 6 Part 2 的核心武器：<strong>雅可比矩阵（Jacobian Matrix）</strong>！
          </p>
          <p>
            别被名字吓到：雅可比矩阵就是高维版的<strong>一阶导数（瞬时线性近似）</strong>！给定正运动学 <M>{String.raw`\mathbf{x} = f(\mathbf{q})`}</M>，用多元链式法则取微分（L6P2 P10–P14）：
          </p>
          <MathBlock label="JACOBIAN: VELOCITY & INFINITESIMAL DISPLACEMENT MAP">{String.raw`\delta\mathbf{x} = \underbrace{\frac{\partial f}{\partial \mathbf{q}}}_{J(\mathbf{q}) \in \mathbb{R}^{m\times n}}\delta\mathbf{q} \qquad \xRightarrow{\text{两边除以 } dt} \qquad \mathbf{v} = \begin{bmatrix}\mathbf{v}_{\text{lin}}\\ \boldsymbol{\omega}\end{bmatrix} = J(\mathbf{q})\,\dot{\mathbf{q}}`}</MathBlock>
          <p>
            牢记维度口诀（L6P2 P18–P19）：<strong>行数 <M>{String.raw`m`}</M> = 任务空间坐标维数</strong>（平面位置为 2，3D 位置为 3，3D 全位姿为 6），<strong>列数 <M>{String.raw`n`}</M> = 机器人关节个数</strong>！而且 <M>{String.raw`J(\mathbf{q})`}</M> 是<strong>随构型 <M>{String.raw`\mathbf{q}`}</M> 实时变化的线性映射</strong>，只在当前瞬间成立。
          </p>
        </Prose>

        <Prose>
          <p>
            <strong>求雅可比矩阵的两大绝活（考场按需切换）：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>绝活 1 · 解析偏导法（Analytical Jacobian，适合 2R / 3R 平面臂，L6P2 P15–P18）：</strong>
              直接把正运动学 <M>{String.raw`x(\mathbf{q}), y(\mathbf{q})`}</M> 对每个 <M>{String.raw`\theta_j`}</M> 求偏导！
              以平面 2R（<M>{String.raw`2\times 2`}</M>）与平面 3R（<M>{String.raw`2\times 3`}</M>）为例：
            </li>
          </ul>
          <MathBlock label="2R & 3R ANALYTICAL JACOBIANS (L6P2 · P15–P18)">{String.raw`J_{2R} = \begin{bmatrix} -l_1 s_1 - l_2 s_{12} & -l_2 s_{12} \\ l_1 c_1 + l_2 c_{12} & l_2 c_{12} \end{bmatrix}, \qquad
J_{3R} = \begin{bmatrix} -l_1 s_1 - l_2 s_{12} - l_3 s_{123} & -l_2 s_{12} - l_3 s_{123} & -l_3 s_{123} \\ l_1 c_1 + l_2 c_{12} + l_3 c_{123} & l_2 c_{12} + l_3 c_{123} & l_3 c_{123} \end{bmatrix}`}</MathBlock>
          <ul className="qi-arrow-list">
            <li>
              <strong>绝活 2 · 几何列组装法（Geometric Jacobian，适合 6-DOF 空间臂，L6P2 P22–P26）：</strong>
              把 <M>{String.raw`J = \begin{bmatrix} J_1 & J_2 & \cdots & J_n \end{bmatrix}`}</M> 拆成 <M>{String.raw`n`}</M> 列，第 <M>{String.raw`i`}</M> 列物理意义就是“<strong>锁死其他关节，只让第 <M>{String.raw`i`}</M> 个关节以单位速度 <M>{String.raw`\dot{q}_i = 1`}</M> 运动时，末端产生的线速度与角速度</strong>”！
            </li>
          </ul>
          <MathBlock label="GEOMETRIC JACOBIAN COLUMN FORMULA (L6P2 · P22)">{String.raw`J_i = \begin{cases}
\begin{bmatrix} \boldsymbol{\omega}_i \times \mathbf{r}_i \\[4pt] \boldsymbol{\omega}_i \end{bmatrix} = \begin{bmatrix} \mathbf{z}_{i-1} \times (\mathbf{o}_n - \mathbf{o}_{i-1}) \\[4pt] \mathbf{z}_{i-1} \end{bmatrix}, & \text{旋转关节 (Revolute)} \\[14pt]
\begin{bmatrix} \mathbf{a}_i \\[4pt] \mathbf{0} \end{bmatrix} = \begin{bmatrix} \mathbf{z}_{i-1} \\[4pt] \mathbf{0} \end{bmatrix}, & \text{移动关节 (Prismatic)}
\end{cases}`}</MathBlock>
          <p>
            其中 <M>{String.raw`\boldsymbol{\omega}_i`}</M>（即标准 DH 的 <M>{String.raw`\mathbf{z}_{i-1}`}</M>）是第 <M>{String.raw`i`}</M> 个关节轴在基座系下的单位方向向量，<M>{String.raw`\mathbf{r}_i = \mathbf{o}_n - \mathbf{o}_{i-1}`}</M> 是<strong>从第 <M>{String.raw`i`}</M> 个关节指向末端点</strong>的力臂向量！
          </p>
        </Prose>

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
              <strong>核心盯紧 <M>{String.raw`\mathbf{r}_i`}</M> 的起点和终点！</strong> <M>{String.raw`\mathbf{r}_1`}</M> 是从底座 <M>{String.raw`(0,0,0)`}</M> 指向末端 <M>{String.raw`(x,y,0)`}</M>；<M>{String.raw`\mathbf{r}_2`}</M> 是从肘关节 <M>{String.raw`(l_1 c_1, l_1 s_1, 0)`}</M> 指向末端 <M>{String.raw`(x,y,0)`}</M>，两者相减正好就是第二根杆 <M>{String.raw`(l_2 c_{12}, l_2 s_{12}, 0)`}</M>！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 按列做 3D 叉积（提取前两行 <M>{String.raw`x, y`}</M> 平面线速度）：</strong></p>
              <MathBlock>{String.raw`J_1 = \boldsymbol{\omega}_1 \times \mathbf{r}_1 = \begin{vmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ 0 & 0 & 1 \\ x & y & 0\end{vmatrix} = \begin{bmatrix}-y\\ x\\ 0\end{bmatrix} \implies \begin{bmatrix}-l_1 s_1 - l_2 s_{12} \\ l_1 c_1 + l_2 c_{12}\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`J_2 = \boldsymbol{\omega}_2 \times \mathbf{r}_2 = \begin{vmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ 0 & 0 & 1 \\ l_2 c_{12} & l_2 s_{12} & 0\end{vmatrix} = \begin{bmatrix}-l_2 s_{12}\\ l_2 c_{12}\\ 0\end{bmatrix} \implies \begin{bmatrix}-l_2 s_{12} \\ l_2 c_{12}\end{bmatrix}`}</MathBlock>
              <p>拼起来与偏导法算出的 <M>{String.raw`J_{2R}`}</M> <strong>一字不差</strong>！</p>

              <p className="mt-2"><strong>(2) 计算行列式并找出奇异点（Singularities）：</strong></p>
              <MathBlock>{String.raw`\begin{aligned}
\det(J) &= (-l_1 s_1 - l_2 s_{12})(l_2 c_{12}) - (-l_2 s_{12})(l_1 c_1 + l_2 c_{12}) \\
&= -l_1 l_2 s_1 c_{12} - l_2^2 s_{12} c_{12} + l_1 l_2 c_1 s_{12} + l_2^2 s_{12} c_{12} \\
&= l_1 l_2 \bigl(s_{12} c_1 - c_{12} s_1\bigr) = l_1 l_2 \sin\bigl((\theta_1+\theta_2) - \theta_1\bigr) = \boxed{l_1 l_2 \sin\theta_2}
\end{aligned}`}</MathBlock>
              <p>
                令 <M>{String.raw`\det(J) = 0 \iff \sin\theta_2 = 0 \iff \theta_2 = 0 \;\text{或}\; \pi`}</M>（注意奇异只取决于肘角 <M>{String.raw`\theta_2`}</M>，与底座旋转 <M>{String.raw`\theta_1`}</M> 无关！）。
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>物理直觉秒记奇异点：</strong>当 <M>{String.raw`\theta_2 = 0`}</M>（手臂完全拉直，摸到外边界）或 <M>{String.raw`\theta_2 = \pi`}</M>（手臂完全折回，摸到内边界）时，两根杆共线，两个关节推动末端的速度向量 <M>{String.raw`J_1, J_2`}</M> <strong>互相平行（线性相关，<M>{String.raw`\operatorname{rank}(J) = 1 < 2`}</M>）</strong>！此时末端彻底丧失了沿杆件径向移动的能力，如果控制器硬算 <M>{String.raw`\dot{\mathbf{q}} = J^{-1}\mathbf{v}`}</M>，分母 <M>{String.raw`\det(J) \to 0`}</M> 会瞬间把电机速度指令炸向无穷大！
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection id="ch6-numerical" num="06" title="伪逆雅可比、SVD 与阻尼最小二乘数值 IK">
        <Prose>
          <p>
            有了雅可比 <M>{String.raw`\Delta\mathbf{x} \approx J(\mathbf{q})\,\Delta\mathbf{q}`}</M>，数值逆运动学的核心思想就无比朴素（L6P2 P4–P5, P28）——<strong>像牛顿–拉夫逊（Newton–Raphson）找根一样，从任意初始猜想 <M>{String.raw`\mathbf{q}_0`}</M> 出发，每一步把当前末端误差 <M>{String.raw`\Delta\mathbf{x}_k = \mathbf{x}_d - f(\mathbf{q}_k)`}</M> 线性反解成关节修正步长 <M>{String.raw`\Delta\mathbf{q}_k`}</M>，迭代直到误差小于阈值</strong>：
          </p>
          <MathBlock label="NUMERICAL IK ITERATION LOOP">{String.raw`\mathbf{e}_k = \mathbf{x}_d - f(\mathbf{q}_k), \qquad \Delta\mathbf{q}_k = J^+(\mathbf{q}_k)\,\mathbf{e}_k, \qquad \mathbf{q}_{k+1} = \mathbf{q}_k + \alpha\,\Delta\mathbf{q}_k \quad (\text{直到 } \|\mathbf{e}_k\| < \varepsilon)`}</MathBlock>
          <p>
            关键问题来了（L6P2 P28）：<strong>“However, is <M>{String.raw`J`}</M> invertible?”</strong> 现实中 <M>{String.raw`J \in \mathbb{R}^{m\times n}`}</M> 经常<strong>不是方阵</strong>（比如 3R 平面冗余臂 <M>{String.raw`2\times 3`}</M>、7-DOF 机械臂 <M>{String.raw`6\times 7`}</M>），或者正好撞上<strong>奇异点秩亏</strong>！这时就需要第 4 章的老朋友升级版——<strong>Moore–Penrose 伪逆 <M>{String.raw`J^+`}</M></strong>（L6P2 P29–P32）：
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
                  满足 <M>{String.raw`J\Delta\mathbf{q}=\Delta\mathbf{x}`}</M> 的无穷多解中，使<strong>关节总运动量 <M>{String.raw`\|\Delta\mathbf{q}\|_2^2`}</M> 最小</strong>（最省力）！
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
                  无法精确追踪全部任务维度，给出<strong>最小二乘误差 <M>{String.raw`\|J\Delta\mathbf{q}-\Delta\mathbf{x}\|_2^2`}</M> 最小</strong>的解（与第 3 章正规方程同源！）。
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
                  唯一满足 Moore–Penrose 4 条公理（<M>{String.raw`AGA=A,\; GAG=G,\; (AG)^T=AG,\; (GA)^T=GA`}</M>）；对零奇异值直接取 0。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-foreground">
                  防奇异爆炸绝招<br />
                  <span className="font-mono text-xs text-muted-foreground">阻尼最小二乘 (DLS)</span>
                </td>
                <td className="px-4 py-2.5">
                  <M>{String.raw`J_{\text{DLS}}^+ = J^T(JJ^T + \lambda^2 I)^{-1}`}</M>
                </td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  最小化 <M>{String.raw`\|J\Delta\mathbf{q}-\Delta\mathbf{x}\|_2^2 + \lambda^2\|\Delta\mathbf{q}\|_2^2`}</M>；奇异值权重变为 <M>{String.raw`\frac{\sigma_i}{\sigma_i^2+\lambda^2}`}</M>，彻底杜绝 <M>{String.raw`\sigma_{\min}\to 0`}</M> 时关节飞车！
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Prose>
          <p>
            亲手在下面的实验室里试一试吧！你可以先点「<strong>课件标准例题 (λ=0)</strong>」一步步看 2R 机械臂如何 3 步就把误差压到 0.0000；再切换成「<strong>3R 冗余右伪逆</strong>」，或者点击「<strong>奇异起步 + DLS 救援</strong>」，亲眼对比 <M>{String.raw`\lambda = 0`}</M> 与 <M>{String.raw`\lambda = 0.15`}</M> 的天壤之别！
          </p>
        </Prose>

        {/* Interactive Demo 2 */}
        <JacobianNumericalIkDemo />
      </BlogSection>

      {/* 07 */}
      <BlogSection id="ch6-numerical-ex" num="07" title="实战手算：2R 牛顿迭代 & 3R 冗余右伪逆">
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
              <strong>手算节奏感：</strong>每一轮就做 4 个固定动作：① 正运动学算当前位置 <M>{String.raw`f(\mathbf{q}_k)`}</M> → ② 算残差 <M>{String.raw`\mathbf{e}_k = \mathbf{x}_d - f(\mathbf{q}_k)`}</M> → ③ 代入当前角度算 <M>{String.raw`J(\mathbf{q}_k)`}</M> 及其（伪）逆 → ④ 更新 <M>{String.raw`\mathbf{q}_{k+1} = \mathbf{q}_k + J^+\mathbf{e}_k`}</M>！切记 <M>{String.raw`\Delta\mathbf{q}`}</M> 的单位永远是<strong>弧度（rad）</strong>，千万不要把弧度直接当角度加！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 2R 机械臂数值 IK 逐轮计算：</strong></p>
              <p><strong>• 第 0 轮（从 <M>{String.raw`\mathbf{q}_0 = [0,\; 1.5708]^T`}</M> 出发）：</strong></p>
              <MathBlock>{String.raw`f(\mathbf{q}_0) = \begin{bmatrix}\cos 0 + \cos\frac{\pi}{2} \\ \sin 0 + \sin\frac{\pi}{2}\end{bmatrix} = \begin{bmatrix}1\\ 1\end{bmatrix}, \qquad \mathbf{e}_0 = \begin{bmatrix}0.8\\ 1.2\end{bmatrix} - \begin{bmatrix}1\\ 1\end{bmatrix} = \begin{bmatrix}-0.2\\ 0.2\end{bmatrix}\; (\|\mathbf{e}_0\| \approx 0.2828)`}</MathBlock>
              <MathBlock>{String.raw`J(\mathbf{q}_0) = \begin{bmatrix}-1 & -1 \\ 1 & 0\end{bmatrix} \;\;(\det = 1) \implies J^{-1}(\mathbf{q}_0) = \begin{bmatrix}0 & 1 \\ -1 & -1\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\Delta\mathbf{q}_0 = \begin{bmatrix}0 & 1\\ -1 & -1\end{bmatrix}\begin{bmatrix}-0.2\\ 0.2\end{bmatrix} = \begin{bmatrix}0.2\\ 0\end{bmatrix}\text{ rad} \implies \mathbf{q}_1 = \begin{bmatrix}0.2000\\ 1.5708\end{bmatrix}\text{ rad}\;\; (11.46^\circ,\; 90.00^\circ)`}</MathBlock>

              <p className="mt-2"><strong>• 第 1 轮（评估 <M>{String.raw`\mathbf{q}_1`}</M>）：</strong></p>
              <MathBlock>{String.raw`f(\mathbf{q}_1) = \begin{bmatrix}\cos 0.2 + \cos 1.7708 \\ \sin 0.2 + \sin 1.7708\end{bmatrix} \approx \begin{bmatrix}0.7814\\ 1.1787\end{bmatrix}, \qquad \mathbf{e}_1 \approx \begin{bmatrix}0.0186\\ 0.0213\end{bmatrix}\; (\|\mathbf{e}_1\| \approx 0.0283)`}</MathBlock>
              <p>仅 1 步误差就暴降了 <strong>10 倍</strong>！继续算出 <M>{String.raw`J(\mathbf{q}_1) \approx \begin{bmatrix}-1.1787 & -0.9801 \\ 0.7814 & -0.1987\end{bmatrix}`}</M>（<M>{String.raw`\det \approx 1.0000`}</M>）：</p>
              <MathBlock>{String.raw`\Delta\mathbf{q}_1 = J^{-1}(\mathbf{q}_1)\mathbf{e}_1 \approx \begin{bmatrix}0.0171\\ -0.0396\end{bmatrix}\text{ rad} \implies \mathbf{q}_2 \approx \begin{bmatrix}0.2171\\ 1.5312\end{bmatrix}\text{ rad}\;\; (12.44^\circ,\; 87.73^\circ)`}</MathBlock>
              <p>
                此时 <M>{String.raw`f(\mathbf{q}_2) \approx (0.7999,\; 1.1997)`}</M>，残差瞬间跌到 <M>{String.raw`\|\mathbf{e}_2\| \approx 0.00029`}</M>（再暴降 100 倍——标准的牛顿法平方收敛！第 3 轮误差 <M>{String.raw`< 10^{-7}`}</M>）。
              </p>

              <p className="mt-3"><strong>(2) 3R 冗余机械臂右伪逆精确手算（<M>{String.raw`\mathbf{q} = [0, \frac{\pi}{2}, 0]^T`}</M>）：</strong></p>
              <p>代入 <M>{String.raw`s_1=0, c_1=1;\; s_{12}=s_{123}=1, c_{12}=c_{123}=0`}</M> 得 <M>{String.raw`2\times 3`}</M> 雅可比：</p>
              <MathBlock>{String.raw`J = \begin{bmatrix}-0 - 1 - 1 & -1 - 1 & -1 \\ 1 + 0 + 0 & 0 + 0 & 0\end{bmatrix} = \begin{bmatrix}-2 & -2 & -1 \\ 1 & 0 & 0\end{bmatrix}`}</MathBlock>
              <p>因为 <M>{String.raw`m = 2 < n = 3`}</M> 且两行线性无关（行满秩），套用<strong>右伪逆</strong>公式 <M>{String.raw`J^+ = J^T(JJ^T)^{-1}`}</M>：</p>
              <MathBlock>{String.raw`JJ^T = \begin{bmatrix}-2 & -2 & -1\\ 1 & 0 & 0\end{bmatrix}\begin{bmatrix}-2 & 1\\ -2 & 0\\ -1 & 0\end{bmatrix} = \begin{bmatrix}9 & -2\\ -2 & 1\end{bmatrix} \quad (\det = 9 - 4 = 5)`}</MathBlock>
              <MathBlock>{String.raw`J^+ = \begin{bmatrix}-2 & 1\\ -2 & 0\\ -1 & 0\end{bmatrix} \cdot \frac{1}{5}\begin{bmatrix}1 & 2\\ 2 & 9\end{bmatrix} = \frac{1}{5}\begin{bmatrix}0 & 5 \\ -2 & -4 \\ -1 & -2\end{bmatrix}`}</MathBlock>
              <p>代入期望微位移 <M>{String.raw`\Delta\mathbf{x} = [0.1,\; -0.1]^T`}</M>：</p>
              <MathBlock>{String.raw`\Delta\mathbf{q} = J^+\Delta\mathbf{x} = \frac{1}{5}\begin{bmatrix}0 & 5 \\ -2 & -4 \\ -1 & -2\end{bmatrix}\begin{bmatrix}0.1\\ -0.1\end{bmatrix} = \begin{bmatrix}-0.10\\ 0.04\\ 0.02\end{bmatrix}\text{ rad}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <>
              <p>
                <strong>零秒回代验算：</strong>直接乘回 <M>{String.raw`J\Delta\mathbf{q}`}</M>：
                第一行 <M>{String.raw`(-2)(-0.10) + (-2)(0.04) + (-1)(0.02) = 0.20 - 0.08 - 0.02 = +0.10`}</M>；
                第二行 <M>{String.raw`1(-0.10) + 0 + 0 = -0.10`}</M> → 精确等于 <M>{String.raw`\Delta\mathbf{x} = [0.1, -0.1]^T`}</M> ✓！
              </p>
              <p>
                <strong>物理美感：</strong>注意第 2 关节和第 3 关节对 <M>{String.raw`x`}</M> 方向贡献权重分别是 <M>{String.raw`-2`}</M> 和 <M>{String.raw`-1`}</M>，右伪逆自动按 <M>{String.raw`2:1`}</M> 比例（<M>{String.raw`0.04`}</M> vs <M>{String.raw`0.02`}</M>）分配运动量，严格最小化总能量 <M>{String.raw`\Delta q_1^2+\Delta q_2^2+\Delta q_3^2`}</M>！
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
            <strong>④ 下一章预告：</strong>把本章的雅可比矩阵轻轻做一个<strong>转置 <M>{String.raw`J^T`}</M></strong>，就瞬间打开第 7 章静力学与动力学的大门——<M>{String.raw`\boldsymbol{\tau} = J^T\mathbf{F}`}</M>！
          </p>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
