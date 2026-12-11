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
  StepWalkthrough,
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import { LyapunovBowlDemo, SecondOrderPidDemo } from '@/src/components/demos/Chapter8Demos';
import type { RouteId } from '@/src/context/StudyContext';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch8-intro', num: '01', title: '闭环反馈与视觉伺服', role: '误差驱动直觉' },
  { id: 'ch8-ode', num: '02–03', title: '二阶阻尼与 PID 调参', role: '极点与消静差' },
  { id: 'ch8-partition', num: '04–05', title: '控制律划分与计算力矩', role: '解耦线性化' },
  { id: 'ch8-lyapunov', num: '06–07', title: 'Lyapunov 稳定与模板', role: '能量碗证明' },
];

const TOC: TocHeading[] = [
  { id: 'ch8-intro', num: '01', title: '控制直觉、闭环反馈与视觉伺服（IBVS / PBVS）' },
  { id: 'ch8-ode', num: '02', title: '二阶系统三类阻尼 ODE 全手算（含 P22 勘误）' },
  { id: 'ch8-pid', num: '03', title: '闭环 PD 调参、稳态误差与 PID 消静差' },
  { id: 'ch8-partition', num: '04', title: '控制律划分（Control Law Partitioning）与轨迹跟踪' },
  { id: 'ch8-manipulator', num: '05', title: '机械臂计算力矩法（Computed Torque，含 P13 勘误）' },
  { id: 'ch8-lyapunov', num: '06', title: '李雅普诺夫直接法（Lyapunov）与能量碗稳定性证明' },
  { id: 'ch8-template', num: '07', title: '开卷考场万能英文模板与 30 秒防错检查单' },
];

export function Chapter8Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 08 · LECTURE 8"
      metaLine="Lecture 8 Part 1 & 2 · 视觉伺服、二阶阻尼 ODE、PID 消静差、计算力矩法与 Lyapunov 稳定性（含 2 处原课件勘误）"
      title="机器人控制、PID 调参、计算力矩法与李雅普诺夫稳定性"
      subtitle="零基础完全自洽版：先补齐常微分方程试探解、欧拉公式、闭环框图读法与多元链式求导，再配齐经典阻尼曲线、PID 框图与三维能量碗示意图，一步不跳地打通视觉伺服、二阶阻尼 ODE、PID 消静差、计算力矩法与 Lyapunov 稳定性证明（含原课件两处关键笔误勘误）。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 8 part 1-Robot Control', label: 'Lecture 8 Part 1 · Robot Control' },
        { id: 'Lecture 8 part 2-Control Case Study', label: 'Lecture 8 Part 2 · Control Case Study' },
      ]}
      prevChapter={{ route: 'blog-ch7' as RouteId, label: '第 7 章 · 刚体动力学建模' }}
      nextChapter={{ route: 'blog-ch9' as RouteId, label: '第 9 章 · 可观测性与状态观测器' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch8-intro"
        num="01"
        title="控制直觉、闭环反馈与视觉伺服（IBVS / PBVS）"
        bridge="第 7 章用动力学方程描述了机器人“如何运动”。本章转向控制：给定目标轨迹后，如何依据实时误差设计力矩或速度指令，让误差可靠收敛为零。"
      >
        <Prose>
          <p>
            先把机器人里最容易混淆的两个词分清楚（Lecture 8 Part 1 P3–P4）：
            <strong>规划（Planning）</strong>负责回答“应该去哪儿、怎么走”（输出期望位姿、速度、加速度轨迹{' '}
            <M>{String.raw`q_d(t),\, \dot{q}_d(t),\, \ddot{q}_d(t)`}</M>）；而<strong>控制（Control）</strong>负责回答“电机现在该施加多大的力或力矩，才能在风吹、摩擦、负载变化下真正按规划走完”。
          </p>
          <p>
            实现控制有两条截然不同的路线（P9）：<strong>开环控制（Open-Loop）</strong>像蒙着眼睛按固定时间踩油门——没有任何传感器反馈，一旦遇到斜坡或负载变重就会永久跑偏；<strong>闭环反馈控制（Closed-Loop Feedback）</strong>则像睁开眼睛开车——实时测量当前输出，算出与目标的<strong>误差</strong>{' '}
            <M>{String.raw`e(t) = x_d(t) - x(t)`}</M>，再由控制器根据误差不断修正发力，直到把误差压成 0！
          </p>
        </Prose>

        {/* Clean monochrome SVG: Open-Loop vs Closed-Loop block diagrams */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[600px] rounded-2xl bg-card p-5 shade-2">
            <svg
              viewBox="0 0 540 205"
              className="h-auto w-full"
              role="img"
              aria-label="开环控制与闭环反馈控制框图对比"
            >
              <defs>
                <marker
                  id="ch8-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--qi-ink-3)" />
                </marker>
                <marker
                  id="ch8-arrow-accent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--qi-k-chat)" />
                </marker>
              </defs>

              {/* Row 1: Open-loop */}
              <text x="12" y="18" fontSize="11.5" fontWeight="600" fill="var(--qi-ink-2)">
                开环控制 Open-Loop（无反馈 · 蒙眼执行）
              </text>
              <line x1="16" y1="45" x2="88" y2="45" stroke="var(--qi-ink-3)" strokeWidth="1.5" markerEnd="url(#ch8-arrow)" />
              <text x="50" y="37" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                目标 Input
              </text>
              <rect x="92" y="28" width="110" height="34" rx="8" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.4" />
              <text x="147" y="49" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">
                Controller
              </text>
              <line x1="202" y1="45" x2="296" y2="45" stroke="var(--qi-ink-3)" strokeWidth="1.5" markerEnd="url(#ch8-arrow)" />
              <text x="249" y="37" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                控制量 u
              </text>
              <rect x="300" y="28" width="120" height="34" rx="8" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.4" />
              <text x="360" y="49" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">
                Plant (机器人)
              </text>
              <line x1="420" y1="45" x2="514" y2="45" stroke="var(--qi-ink-3)" strokeWidth="1.5" markerEnd="url(#ch8-arrow)" />
              <text x="468" y="37" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                输出 Output
              </text>

              {/* Divider */}
              <line x1="12" y1="78" x2="528" y2="78" stroke="var(--qi-line)" strokeDasharray="3 3" />

              {/* Row 2: Closed-loop */}
              <text x="12" y="99" fontSize="11.5" fontWeight="600" fill="var(--qi-k-chat)">
                闭环控制 Closed-Loop（负反馈 · 实时纠偏）
              </text>
              <line x1="16" y1="128" x2="66" y2="128" stroke="var(--qi-ink-3)" strokeWidth="1.5" markerEnd="url(#ch8-arrow)" />
              <text x="40" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                xd
              </text>
              <circle cx="80" cy="128" r="12" fill="var(--qi-card)" stroke="var(--qi-k-chat)" strokeWidth="1.7" />
              <text x="80" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-chat)">
                Σ
              </text>
              <text x="64" y="142" fontSize="10" fontWeight="700" fill="var(--qi-ink-2)">+</text>
              <text x="87" y="150" fontSize="11" fontWeight="700" fill="var(--qi-k-tools)">−</text>

              <line x1="92" y1="128" x2="146" y2="128" stroke="var(--qi-k-chat)" strokeWidth="1.6" markerEnd="url(#ch8-arrow-accent)" />
              <text x="119" y="120" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                误差 e
              </text>

              <rect x="150" y="111" width="106" height="34" rx="8" fill="var(--qi-k-chat)" fillOpacity="0.1" stroke="var(--qi-k-chat)" strokeWidth="1.6" />
              <text x="203" y="132" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-k-chat)">
                Controller
              </text>

              <line x1="256" y1="128" x2="314" y2="128" stroke="var(--qi-ink-3)" strokeWidth="1.5" markerEnd="url(#ch8-arrow)" />
              <text x="285" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                力矩 τ
              </text>

              <rect x="318" y="111" width="112" height="34" rx="8" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.4" />
              <text x="374" y="132" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">
                Plant (机器人)
              </text>

              <line x1="430" y1="128" x2="516" y2="128" stroke="var(--qi-ink-3)" strokeWidth="1.5" markerEnd="url(#ch8-arrow)" />
              <text x="488" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                实测 x
              </text>

              {/* Feedback loop */}
              <circle cx="468" cy="128" r="3" fill="var(--qi-k-chat)" />
              <polyline
                points="468,128 468,180 330,180"
                fill="none"
                stroke="var(--qi-k-chat)"
                strokeWidth="1.5"
                markerEnd="url(#ch8-arrow-accent)"
              />
              <rect x="210" y="165" width="116" height="30" rx="8" fill="var(--qi-wash)" stroke="var(--qi-k-chat)" strokeWidth="1.3" />
              <text x="268" y="184" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--qi-ink)">
                Sensor Feedback
              </text>
              <polyline
                points="210,180 80,180 80,143"
                fill="none"
                stroke="var(--qi-k-chat)"
                strokeWidth="1.5"
                markerEnd="url(#ch8-arrow-accent)"
              />
            </svg>
          </div>
        </div>

        <Prose>
          <p>
            用数学语言概括，<strong>控制论的核心只有 4 步</strong>（Lecture 8 Part 1 P10）：① 用微分方程给系统动力学建模；② 设计控制律改写原微分方程的结构；③ 让闭环<strong>误差方程</strong>按照我们想要的规律迅速归零；④ 机器人自然呈现期望行为。
          </p>
          <p>
            <strong>第一个经典落地例子：视觉伺服（Visual Servo Control, L8P1 P12–P15）</strong>——把相机装在 6 自由度机械臂末端（Eye-in-Hand），用图像反馈直接驱动机械臂对准目标！机器人领域通常分两种范式：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>IBVS（Image-Based Visual Servoing，基于图像的视觉伺服）：</strong>直接在 2D 像素特征空间定义误差{' '}
              <M>{String.raw`\mathbf{e}(t) = \mathbf{s}(t) - \mathbf{s}^*`}</M>（比如目标四个角点在画面里的像素坐标差），无需精确重建 3D 模型，对相机标定误差鲁棒。
            </li>
            <li>
              <strong>PBVS（Position-Based Visual Servoing，基于位置的视觉伺服）：</strong>先从图像反算目标的 3D 位置与姿态（Pose），再在 3D 笛卡尔空间算误差，相机轨迹更笔直，但高度依赖相机内参和物体 3D 模型精度。
            </li>
          </ul>
          <p>
            不管是 IBVS 还是 PBVS，只要已知图像特征变化率 <M>{String.raw`\dot{\mathbf{s}}`}</M> 与相机空间速度（线速度 + 角速度 6 维旋量）<M>{String.raw`\mathbf{v}_c`}</M> 之间的<strong>特征雅可比矩阵（Interaction Matrix / Image Jacobian）<M>{String.raw`\mathbf{L}`}</M></strong>，就能 3 行导出经典的<strong>比例速度控制律</strong>（假设目标静止，<M>{String.raw`\dot{\mathbf{s}}^* = \mathbf{0}`}</M>）：
          </p>
          <MathBlock label="VISUAL SERVOING VELOCITY CONTROL LAW (L8P1 P13–P15)">{String.raw`\mathbf{e}(t) = \mathbf{s}(t) - \mathbf{s}^* \;\implies\; \dot{\mathbf{e}} = \dot{\mathbf{s}} = \mathbf{L}\mathbf{v}_c`}</MathBlock>
          <p>
            如果我们强制要求误差按<strong>解耦指数衰减</strong> <M>{String.raw`\dot{\mathbf{e}} = -\lambda \mathbf{e}`}</M>（<M>{String.raw`\lambda > 0`}</M>）收敛，只需两边联立反解相机速度指令：
          </p>
          <MathBlock label="PROPORTIONAL VISUAL SERVO LAW & PSEUDO-INVERSE">{String.raw`\mathbf{L}\mathbf{v}_c = -\lambda \mathbf{e} \;\implies\; \mathbf{v}_c = -\lambda \mathbf{L}^{-1}\mathbf{e} \quad\xrightarrow{\text{一般 } m \ne 6 \text{ 实用形式}}\quad \mathbf{v}_c = -\lambda \mathbf{L}^+ \mathbf{e}`}</MathBlock>
        </Prose>

        <CompareDuo
          leftLabel="IBVS · 基于图像的视觉伺服"
          rightLabel="PBVS · 基于位置的视觉伺服"
          left={
            <p>
              误差 <M>{String.raw`\mathbf{e}=\mathbf{s}-\mathbf{s}^*`}</M> 直接定义在 2D 像素特征空间，不依赖物体 3D 几何重建，对相机标定误差更鲁棒。
            </p>
          }
          right={
            <p>
              先从图像估计目标的 3D 位姿再在笛卡尔空间算误差，相机 3D 运动路径更笔直，但高度依赖相机内参与物体模型精度。
            </p>
          }
        />

        <ExerciseBox
          source="Lecture 8 Part 1 · P13–P15 Memos 精解"
          title="验证视觉伺服指数收敛 ODE & 用 Moore–Penrose 伪逆计算相机速度"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                <strong>(1) [P15 Memo 1]</strong> 验证一阶误差方程 <M>{String.raw`\dot{\mathbf{e}} = -\lambda \mathbf{e}`}</M>（<M>{String.raw`\lambda > 0`}</M>）的解析解，并说明 <M>{String.raw`\lambda`}</M> 的物理含义。
              </p>
              <p>
                <strong>(2) [P15 Memo 2]</strong> 为什么工程里几乎都用伪逆 <M>{String.raw`\mathbf{L}^+`}</M> 代替直接求逆 <M>{String.raw`\mathbf{L}^{-1}`}</M>？若某简化 2D 视觉任务的交互矩阵为{' '}
                <M>{String.raw`\mathbf{L} = \begin{bmatrix}1 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix}`}</M>，当前特征误差{' '}
                <M>{String.raw`\mathbf{e} = [3, 0, 3]^T`}</M>，增益 <M>{String.raw`\lambda = 2`}</M>，求最小二乘最优速度指令 <M>{String.raw`\mathbf{v}_c`}</M>。
              </p>
            </div>
          }
          thinking={
            <p>
              第 (1) 问把 <M>{String.raw`\mathbf{e}`}</M> 的每个分量分开看，就是最基础的一阶齐次微分方程 <M>{String.raw`\dot{e}_i + \lambda e_i = 0`}</M>！第 (2) 问直接联动第 3 章的最小二乘正规方程与第 4 章的 Moore–Penrose 伪逆：当特征维数 <M>{String.raw`m > 6`}</M>（超定，例如追踪 4 个点就有 <M>{String.raw`4\times 2 = 8`}</M> 维特征！）时，<M>{String.raw`\mathbf{L}`}</M> 是瘦高矩形阵根本没有普通逆，必须用左伪逆 <M>{String.raw`\mathbf{L}^+ = (\mathbf{L}^T\mathbf{L})^{-1}\mathbf{L}^T`}</M> 最小化误差速度残差 <M>{String.raw`\|\mathbf{L}\mathbf{v}_c + \lambda \mathbf{e}\|_2^2`}</M>！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 求解 <M>{String.raw`\dot{\mathbf{e}} = -\lambda \mathbf{e}`}</M>：</strong></p>
              <p>对第 <M>i</M> 个分量分离变量积分：</p>
              <MathBlock>{String.raw`\frac{de_i}{e_i} = -\lambda\,dt \implies \ln|e_i(t)| = -\lambda t + C_i \implies e_i(t) = e_i(0)\,e^{-\lambda t}`}</MathBlock>
              <p>
                合写成向量形式即 <M>{String.raw`\mathbf{e}(t) = \mathbf{e}(0)\,e^{-\lambda t}`}</M>。只要 <M>{String.raw`\lambda > 0`}</M>，误差的每一个分量都会彼此独立、无超调地指数衰减至 <M>{String.raw`\mathbf{0}`}</M>；<M>{String.raw`\lambda`}</M> 越大，衰减越快（时间常数 <M>{String.raw`\tau = 1/\lambda`}</M> 越小）。
              </p>

              <p className="mt-2"><strong>(2) 利用左伪逆 <M>{String.raw`\mathbf{L}^+ = (\mathbf{L}^T\mathbf{L})^{-1}\mathbf{L}^T`}</M> 求解：</strong></p>
              <p>
                因为 <M>{String.raw`\mathbf{L}`}</M> 是 <M>{String.raw`3\times 2`}</M> 列满秩矩阵：
              </p>
              <MathBlock>{String.raw`\mathbf{L}^T\mathbf{L} = \begin{bmatrix}1 & 0 & 1\\ 0 & 1 & 1\end{bmatrix}\begin{bmatrix}1 & 0\\ 0 & 1\\ 1 & 1\end{bmatrix} = \begin{bmatrix}2 & 1\\ 1 & 2\end{bmatrix}, \qquad (\mathbf{L}^T\mathbf{L})^{-1} = \frac{1}{3}\begin{bmatrix}2 & -1\\ -1 & 2\end{bmatrix}`}</MathBlock>
              <MathBlock>{String.raw`\mathbf{L}^+ = \frac{1}{3}\begin{bmatrix}2 & -1\\ -1 & 2\end{bmatrix}\begin{bmatrix}1 & 0 & 1\\ 0 & 1 & 1\end{bmatrix} = \frac{1}{3}\begin{bmatrix}2 & -1 & 1\\ -1 & 2 & 1\end{bmatrix}`}</MathBlock>
              <p>代入比例视觉伺服控制律 <M>{String.raw`\mathbf{v}_c = -\lambda \mathbf{L}^+ \mathbf{e}`}</M>：</p>
              <MathBlock>{String.raw`\mathbf{v}_c = -2 \cdot \frac{1}{3}\begin{bmatrix}2 & -1 & 1\\ -1 & 2 & 1\end{bmatrix}\begin{bmatrix}3\\ 0\\ 3\end{bmatrix} = -\frac{2}{3}\begin{bmatrix}9\\ 0\end{bmatrix} = \begin{bmatrix}-6\\ 0\end{bmatrix}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>快捷验算：</strong>算一下 <M>{String.raw`\mathbf{L}\mathbf{v}_c = [-6, 0, -6]^T = -2\cdot [3, 0, 3]^T = -\lambda\mathbf{e}`}</M> 恰好完全命中 ✓！另外对应 P15 Memo 3：工程中近似 <M>{String.raw`\mathbf{L}`}</M> 常用三种策略——用当前实时估计深度 <M>{String.raw`\widehat{\mathbf{L}}(t)`}</M>、用目标位姿常数矩阵 <M>{String.raw`\widehat{\mathbf{L}}^*`}</M>，或者取两者平均 <M>{String.raw`\frac{1}{2}(\widehat{\mathbf{L}} + \widehat{\mathbf{L}}^*)`}</M> 以获得更平滑的相机路径。
            </p>
          }
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch8-ode"
        num="02"
        title="二阶系统三类阻尼 ODE 全手算（含 P22 勘误）"
        bridge="视觉伺服只是一阶速度控制；而机械臂关节具有质量与惯性，受力后产生的是加速度 ẍ。因此必须先彻底掌握二阶线性常微分方程的求解与阻尼形态。"
      >
        <PrereqBox title="前置补课：什么是常微分方程（ODE）？为什么试探解 x(t) = eˢᵗ 与欧拉公式能解透一切二阶系统？">
          <p>
            <strong>常微分方程（ODE）</strong>不是求一个具体数字，而是求一条随时间变化的未知曲线 <M>x(t)</M>，方程给出了位置 <M>x</M>、速度 <M>{String.raw`\dot{x}=\frac{dx}{dt}`}</M> 与加速度 <M>{String.raw`\ddot{x}=\frac{d^2x}{dt^2}`}</M> 之间必须时刻遵守的约束关系（例如牛顿第二定律 <M>{String.raw`m\ddot{x} + b\dot{x} + kx = 0`}</M>）。
          </p>
          <p>
            <strong>为什么猜指数解 <M>{String.raw`x(t) = e^{st}`}</M>？</strong>指数函数有一个独一无二的求导性质——每求一次导，只是在前面乘一个常数 <M>s</M>：
          </p>
          <MathBlock>{String.raw`\frac{d}{dt}e^{st} = s\,e^{st}, \qquad \frac{d^2}{dt^2}e^{st} = s^2 e^{st}`}</MathBlock>
          <p>
            把它代进 <M>{String.raw`m\ddot{x} + b\dot{x} + kx = 0`}</M>，提公因式得 <M>{String.raw`(ms^2 + bs + k)e^{st} = 0`}</M>。因为指数项 <M>{String.raw`e^{st}`}</M> 永远不为 0，直接约去后，微分方程瞬间化为初中就会解的<strong>一元二次特征方程</strong> <M>{String.raw`ms^2 + bs + k = 0`}</M>！
          </p>
          <p>
            <strong>当根是复数 <M>{String.raw`s = \sigma + j\omega`}</M> 时，曲线长什么样？</strong>借助<strong>欧拉公式（Euler&apos;s Formula）</strong>展开：
          </p>
          <MathBlock>{String.raw`e^{st} = e^{(\sigma + j\omega)t} = e^{\sigma t}\cdot e^{j\omega t} = \underbrace{e^{\sigma t}}_{\text{包络振幅}}\bigl(\underbrace{\cos\omega t + j\sin\omega t}_{\text{等幅振荡}}\bigr)`}</MathBlock>
          <p>
            一目了然：<strong>实部 <M>{String.raw`\sigma = \operatorname{Re}(s)`}</M></strong> 决定包络线的生死——<M>{String.raw`\sigma < 0`}</M> 时指数衰减归零，<M>{String.raw`\sigma > 0`}</M> 时指数发散爆炸；而<strong>虚部 <M>{String.raw`\omega = \operatorname{Im}(s)`}</M></strong> 藏在正余弦里，只决定来回振荡的快慢，本身绝不会让振幅无限放大。
          </p>
        </PrereqBox>

        <Prose>
          <p>
            真实机械臂有惯性（加速度 <M>{String.raw`\ddot{x}`}</M>），因此几乎所有机器人关节的底层数学模型都是<strong>二阶线性常微分方程</strong>。Lecture 8 Part 1（P17–P21）用最经典的质量–弹簧–阻尼滑块（质量 <M>m</M>、黏滞摩擦系数 <M>b</M>、弹簧刚度 <M>k</M>）建立标准形式：
          </p>
          <MathBlock label="SECOND-ORDER LINEAR SYSTEM & STANDARD FORM">{String.raw`m\ddot{x} + b\dot{x} + kx = 0 \;\iff\; \ddot{x} + \underbrace{\frac{b}{m}}_{2\zeta\omega_n}\dot{x} + \underbrace{\frac{k}{m}}_{\omega_n^2}x = 0`}</MathBlock>
          <p>
            代入试探解 <M>{String.raw`x(t) = e^{st}`}</M> 得到<strong>特征方程（Characteristic Equation）</strong>，它的两个根 <M>{String.raw`s_1, s_2`}</M> 在控制论里称为<strong>极点（Poles）</strong>：
          </p>
          <MathBlock label="CHARACTERISTIC EQUATION, NATURAL FREQUENCY & DAMPING RATIO">{String.raw`ms^2 + bs + k = 0 \;\implies\; s_{1,2} = -\frac{b}{2m} \pm \frac{\sqrt{b^2 - 4mk}}{2m}, \qquad \omega_n = \sqrt{\frac{k}{m}}, \qquad \zeta = \frac{b}{2\sqrt{mk}}`}</MathBlock>
          <p>
            判别式 <M>{String.raw`\Delta = b^2 - 4mk`}</M>（等价于阻尼比 <M>{String.raw`\zeta`}</M> 与 1 的大小关系）直接决定系统收敛时的<strong>三种动态性格</strong>：
          </p>
        </Prose>

        <VisualFigure
          src="images/math/ch8_damping.png"
          alt="二阶系统在不同阻尼比下的阶跃响应曲线"
          title="二阶系统阶跃响应曲线：阻尼比 ζ 对超调量与收敛速度的决定作用"
          maxWidth={480}
          caption={
            <>
              对比不同阻尼比 <M>{String.raw`\zeta`}</M> 下的单位阶跃响应：<M>{String.raw`\zeta = 0`}</M> 时无阻尼等幅持续振荡；<M>{String.raw`0 < \zeta < 1`}</M> 为<strong>欠阻尼</strong>，响应快但会出现冲过目标值的超调（Overshoot）与衰减振荡；<M>{String.raw`\zeta = 1`}</M> 为<strong>临界阻尼</strong>，是在不产生任何超调前提下的最快收敛边界；<M>{String.raw`\zeta > 1`}</M> 为<strong>过阻尼</strong>，虽无超调但拖尾变慢。
            </>
          }
        />

        {/* Clean uniform-hairline comparison table */}
        <div className="qi-blog-prose">
          <div className="overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
            <table className="w-full border-collapse text-left text-body">
              <thead>
                <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                  <th className="px-4 py-3">阻尼类型</th>
                  <th className="px-4 py-3">判别条件</th>
                  <th className="px-4 py-3">极点位置 (s 平面)</th>
                  <th className="px-4 py-3">通解模板与运动手感</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[13.5px] text-(--qi-ink-2)">
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">过阻尼 Overdamped</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <M>{String.raw`b^2 > 4mk \;\;(\zeta > 1)`}</M>
                  </td>
                  <td className="px-4 py-3">两个不相等负实根 <M>{String.raw`s_1 \ne s_2`}</M></td>
                  <td className="px-4 py-3">
                    <M>{String.raw`c_1 e^{s_1 t} + c_2 e^{s_2 t}`}</M>；摩擦太重、绝不超调，但动作黏糊偏慢
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-(--qi-k-chat)">临界阻尼 Critically Damped</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <M>{String.raw`b^2 = 4mk \;\;(\zeta = 1)`}</M>
                  </td>
                  <td className="px-4 py-3">一对负实重根 <M>{String.raw`s_1 = s_2 = -\omega_n`}</M></td>
                  <td className="px-4 py-3">
                    <M>{String.raw`(c_1 + c_2 t)e^{st}`}</M>；摩擦与弹簧完美平衡，<strong>无超调里的最快收敛！</strong>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-(--qi-k-tools)">欠阻尼 Underdamped</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <M>{String.raw`b^2 < 4mk \;\;(0 < \zeta < 1)`}</M>
                  </td>
                  <td className="px-4 py-3">一对共轭复根 <M>{String.raw`-\sigma \pm j\omega_d`}</M></td>
                  <td className="px-4 py-3">
                    <M>{String.raw`e^{-\sigma t}(A\cos\omega_d t + B\sin\omega_d t)`}</M>；弹簧占优，来回振荡衰减
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <BlogCallout kind="intuition" title="稳定性铁律：为什么要把所有极点死死按在复平面左半边（LHP）？">
          <p>
            看看时间演化项 <M>{String.raw`e^{st} = e^{(\sigma + j\omega)t} = e^{\sigma t}(\cos\omega t + j\sin\omega t)`}</M>：
            虚部 <M>{String.raw`\omega`}</M> 只管震荡频率，真正决定生死的只有<strong>实部 <M>{String.raw`\sigma = \operatorname{Re}(s)`}</M></strong>！
          </p>
          <p>
            • <strong>全部极点 <M>{String.raw`\operatorname{Re}(s_i) < 0`}</M>（左半平面 LHP）</strong> <M>{String.raw`\implies e^{\sigma t} \to 0`}</M>，系统<strong>渐近稳定</strong>（实部越靠左，收敛越快）！
            <br />• <strong>只要有一个极点 <M>{String.raw`\operatorname{Re}(s_i) > 0`}</M>（右半平面 RHP）</strong> <M>{String.raw`\implies e^{\sigma t} \to \infty`}</M>，微小扰动也会指数爆炸<strong>失稳</strong>！
            <br />• <strong>极点刚好压在虚轴 <M>{String.raw`\operatorname{Re}(s_i) = 0`}</M></strong>（且无重根）<M>{String.raw`\implies`}</M> 等幅振荡不衰减（临界稳定）。
          </p>
        </BlogCallout>

        <ExerciseBox
          source="Lecture 8 Part 1 · P22 三大数值例题全手算"
          title="初值 x(0) = −1, ẋ(0) = 0 下的过阻尼 / 欠阻尼 / 临界阻尼解析解"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                The block (<M>{String.raw`m\ddot{x} + b\dot{x} + kx = 0`}</M>) is initially at rest (<M>{String.raw`\dot{x}(0) = 0`}</M>) and is released from <M>{String.raw`x(0) = -1`}</M>. Find the exact motion <M>{String.raw`x(t)`}</M> for <M>{String.raw`t \ge 0`}</M> in each case:
              </p>
              <p><strong>(1)</strong> <M>{String.raw`m = 1,\; b = 5,\; k = 6`}</M>（过阻尼）</p>
              <p><strong>(2)</strong> <M>{String.raw`m = 1,\; b = 1,\; k = 1`}</M>（欠阻尼 — 含相角合成！）</p>
              <p><strong>(3)</strong> <M>{String.raw`m = 1,\; b = 4,\; k = 4`}</M>（临界阻尼）</p>
            </div>
          }
          thinking={
            <p>
              三道题共用同一套 <strong>“三步流”</strong>：① 写特征方程求极点 <M>{String.raw`s_1, s_2`}</M>；② 按判别式选通解模板；③ 把 <M>{String.raw`x(0)=-1`}</M> 和 <M>{String.raw`\dot{x}(0)=0`}</M> 依次代入解两个待定常数！做完第 (2) 问的余弦合成时，<strong>务必把 <M>{String.raw`t=0`}</M> 代回验算一次</strong>，立刻就能抓出原课件的相角笔误！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 过阻尼（<M>{String.raw`m=1, b=5, k=6`}</M>）：</strong></p>
              <p>
                特征方程 <M>{String.raw`s^2 + 5s + 6 = (s+2)(s+3) = 0 \implies s_1 = -2,\; s_2 = -3`}</M>（<M>{String.raw`\zeta = \frac{5}{2\sqrt{6}} \approx 1.02 > 1`}</M>）。通解为 <M>{String.raw`x(t) = c_1 e^{-2t} + c_2 e^{-3t}`}</M>，求导得 <M>{String.raw`\dot{x}(t) = -2c_1 e^{-2t} - 3c_2 e^{-3t}`}</M>。代入初值：
              </p>
              <MathBlock>{String.raw`\begin{cases} x(0) = c_1 + c_2 = -1 \\ \dot{x}(0) = -2c_1 - 3c_2 = 0 \end{cases} \;\implies\; c_1 = -3,\; c_2 = 2 \;\implies\; x(t) = -3e^{-2t} + 2e^{-3t}`}</MathBlock>

              <p className="mt-2"><strong>(2) 欠阻尼（<M>{String.raw`m=1, b=1, k=1`}</M>）：</strong></p>
              <p>
                特征方程 <M>{String.raw`s^2 + s + 1 = 0 \implies s_{1,2} = -\frac{1}{2} \pm j\frac{\sqrt{3}}{2}`}</M>（<M>{String.raw`\sigma = \frac{1}{2},\; \omega_d = \frac{\sqrt{3}}{2},\; \zeta = 0.5 < 1`}</M>）。写三角通解：
              </p>
              <MathBlock>{String.raw`x(t) = e^{-\frac{t}{2}}\!\left(A\cos\frac{\sqrt{3}}{2}t + B\sin\frac{\sqrt{3}}{2}t\right)`}</MathBlock>
              <p>代入 <M>{String.raw`x(0) = -1`}</M> 立得 <M>{String.raw`A = -1`}</M>。对 <M>{String.raw`x(t)`}</M> 求导再代 <M>{String.raw`t=0`}</M>：</p>
              <MathBlock>{String.raw`\dot{x}(0) = -\frac{1}{2}A + \frac{\sqrt{3}}{2}B = 0 \implies -\frac{1}{2}(-1) + \frac{\sqrt{3}}{2}B = 0 \implies B = -\frac{1}{\sqrt{3}} = -\frac{\sqrt{3}}{3}`}</MathBlock>
              <p>现在用辅助角公式 <M>{String.raw`A\cos\omega_d t + B\sin\omega_d t = R\cos(\omega_d t + \phi)`}</M> 合并（其中 <M>{String.raw`R\cos\phi = A,\; -R\sin\phi = B`}</M>）：</p>
              <MathBlock>{String.raw`R = \sqrt{A^2 + B^2} = \sqrt{1 + \frac{1}{3}} = \frac{2\sqrt{3}}{3}, \qquad \cos\phi = \frac{A}{R} = -\frac{\sqrt{3}}{2}, \qquad \sin\phi = -\frac{B}{R} = +\frac{1}{2}`}</MathBlock>
              <p>因为 <M>{String.raw`\cos\phi < 0`}</M> 且 <M>{String.raw`\sin\phi > 0`}</M>，相角严格落在<strong>第二象限</strong>：<M>{String.raw`\phi = +150^\circ = \frac{5\pi}{6}`}</M>！故精确解为：</p>
              <MathBlock>{String.raw`x(t) = e^{-\frac{t}{2}}\!\left(-\cos\frac{\sqrt{3}}{2}t - \frac{\sqrt{3}}{3}\sin\frac{\sqrt{3}}{2}t\right) = \frac{2\sqrt{3}}{3}\,e^{-\frac{t}{2}}\cos\!\left(\frac{\sqrt{3}}{2}t + 150^\circ\right)`}</MathBlock>

              <p className="mt-2"><strong>(3) 临界阻尼（<M>{String.raw`m=1, b=4, k=4`}</M>）：</strong></p>
              <p>
                特征方程 <M>{String.raw`s^2 + 4s + 4 = (s+2)^2 = 0 \implies s_1 = s_2 = -2`}</M>（<M>{String.raw`\zeta = 1`}</M>）。重根通解为 <M>{String.raw`x(t) = (c_1 + c_2 t)e^{-2t}`}</M>，求导得 <M>{String.raw`\dot{x}(t) = (c_2 - 2c_1 - 2c_2 t)e^{-2t}`}</M>。代入初值：
              </p>
              <MathBlock>{String.raw`\begin{cases} x(0) = c_1 = -1 \\ \dot{x}(0) = c_2 - 2c_1 = 0 \end{cases} \;\implies\; c_1 = -1,\; c_2 = -2 \;\implies\; x(t) = (-1 - 2t)e^{-2t}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>三道题全部用 <M>{String.raw`t=0`}</M> 秒验：</strong>
              (1) <M>{String.raw`-3+2=-1,\; 6-6=0`}</M> ✓；
              (2) <M>{String.raw`\frac{2\sqrt{3}}{3}\cos 150^\circ = \frac{2\sqrt{3}}{3}(-\frac{\sqrt{3}}{2}) = -1`}</M>，且 <M>{String.raw`\dot{x}(0) = \frac{2\sqrt{3}}{3}\left(-\frac{1}{2}(-\frac{\sqrt{3}}{2}) - \frac{\sqrt{3}}{2}(\frac{1}{2})\right) = 0`}</M> ✓；
              (3) <M>{String.raw`-1 = -1,\; \dot{x}(t) = 4t e^{-2t} \implies \dot{x}(0) = 0`}</M> ✓！
            </p>
          }
        />

        <BlogCallout kind="pitfall" title="原课件勘误 #1 · Lecture 8 Part 1 Page 22 相角印刷错误（+120° 应为 +150°！）">
          <p>
            Lecture 8 Part 1 原稿 P22 第二条把欠阻尼解印成了{' '}
            <M>{String.raw`x(t) = \frac{2\sqrt{3}}{3}e^{-\frac{t}{2}}\cos\!\left(\frac{\sqrt{3}}{2}t + 120^\circ\right)`}</M>——这是一个非常隐蔽的<strong>相角笔误</strong>！
          </p>
          <p>
            把 <M>{String.raw`t = 0`}</M> 代进原课件公式，立刻原形毕露：
            <M>{String.raw`x_{\text{slide}}(0) = \frac{2\sqrt{3}}{3}\cos(120^\circ) = -\frac{\sqrt{3}}{3} \approx -0.577 \ne -1`}</M>，且{' '}
            <M>{String.raw`\dot{x}_{\text{slide}}(0) = -\frac{\sqrt{3}}{3} \approx -0.577 \ne 0`}</M>，连两个初值条件都没满足！
          </p>
          <p>
            <strong>正确相角必须是 <M>{String.raw`+150^\circ`}</M></strong>（即 <M>{String.raw`\frac{5\pi}{6}`}</M> 弧度；顺便一提，若改用正弦表示则等价于 <M>{String.raw`\frac{2\sqrt{3}}{3}e^{-t/2}\sin(\frac{\sqrt{3}}{2}t - 120^\circ)`}</M>，原课件大概率在 <M>{String.raw`\cos/\sin`}</M> 换算或 <M>{String.raw`180^\circ - 30^\circ`}</M> 与 <M>{String.raw`180^\circ - 60^\circ`}</M> 之间写串了）。考试时强烈建议先写出干净的 <M>{String.raw`e^{-\sigma t}(A\cos\omega_d t + B\sin\omega_d t)`}</M>，若题目要求合成单余弦，再务必代入 <M>{String.raw`t=0`}</M> 核对！
          </p>
        </BlogCallout>
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch8-pid"
        num="03"
        title="闭环 PD 调参、稳态误差与 PID 消静差"
        bridge="看懂二阶系统的固有弹簧与阻尼后，下一步是用电机实时计算反馈力，人为“改写”系统的等效刚度与阻尼，并引入积分项消除重力等恒定扰动。"
      >
        <PrereqBox title="前置补课：怎么读懂反馈控制框图？PID 三项的物理角色">
          <p>
            阅读任何控制框图只需抓紧三个部件：左侧的<strong>综合点（<M>{String.raw`\Sigma`}</M>）</strong>把期望参考值 <M>r(t)</M> 减去传感器反馈回来的实际输出 <M>y(t)</M>，实时算出<strong>跟踪误差 <M>{String.raw`e(t) = r(t) - y(t)`}</M></strong>；中间的<strong>控制器</strong>把误差 <M>e(t)</M> 加工成电机控制指令 <M>u(t)</M>；右侧的<strong>被控对象（Plant）</strong>在 <M>u(t)</M> 驱动下产生新的输出 <M>y(t)</M>，再通过下方反馈回路送回 <M>{String.raw`\Sigma`}</M>。
          </p>
          <p>
            经典 PID 控制律 <M>{String.raw`u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \dot{e}(t)`}</M> 的三项各有极其直观的物理化身：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>比例项 <M>{String.raw`K_p e`}</M>（虚拟弹簧）：</strong>偏离目标越远，拉回来的力越大；负责把系统拉向目标，但单独作用时容易来回过冲，且扛不住恒定外力下垂。
            </li>
            <li>
              <strong>微分项 <M>{String.raw`K_d \dot{e}`}</M>（虚拟阻尼器）：</strong>感受误差变化率，在冲向目标速度过快时提前施加反向制动力，专门压平超调与振荡。
            </li>
            <li>
              <strong>积分项 <M>{String.raw`K_i \int e\,dt`}</M>（误差累积记忆）：</strong>只要存在哪怕一点点长期残余静差（例如重力拉着机械臂下垂），积分值就会持续累加，把推力一点点顶上去，直到正好抵消恒定外扰、将静差彻底归零。
            </li>
          </ul>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch8_pid.png"
          alt="经典闭环 PID 反馈控制框图"
          title="经典闭环 PID 反馈控制框图：误差 e(t) 经比例、积分、微分三路合成控制量 u(t)"
          maxWidth={500}
          caption={
            <>
              参考目标 <M>r(t)</M> 与实测输出 <M>y(t)</M> 在左端相减得到误差 <M>{String.raw`e(t)=r(t)-y(t)`}</M>，随后兵分三路并行计算比例（P）、积分（I）与微分（D）项，叠加为执行器控制量 <M>u(t)</M> 驱动被控对象，形成连续闭环纠偏。
            </>
          }
        />

        <Prose>
          <p>
            如果滑块自身的弹簧 <M>k</M> 和摩擦 <M>b</M> 不合我们心意，可以通过传感器和执行器施加反馈力 <M>{String.raw`f = -k_p x - k_v \dot{x}`}</M>（课件中微分增益常写作 <M>{String.raw`k_v`}</M> 或 <M>{String.raw`k_d`}</M>，二者等价），闭环动力学立刻变为（L8P1 P24、L8P2 P6）：
          </p>
          <MathBlock label="CLOSED-LOOP PD DYNAMICS (VIRTUAL SPRING + VIRTUAL DAMPER)">{String.raw`m\ddot{x} + b\dot{x} + kx = -k_p x - k_v \dot{x} \;\iff\; m\ddot{x} + (b + k_v)\dot{x} + (k + k_p)x = 0`}</MathBlock>
          <p>
            调大 <M>{String.raw`k_p`}</M> 相当于增大等效刚度 <M>{String.raw`k+k_p`}</M>（加快响应、减小静差，但过大易振荡）；调大 <M>{String.raw`k_v`}</M> 相当于增大等效阻尼 <M>{String.raw`b+k_v`}</M>（抑制超调，但过大既拖慢速度又会放大传感器高频噪声）。
          </p>
          <p>
            <strong>为什么纯 PD 遇到恒定外扰 <M>{String.raw`f_{\text{dist}}`}</M>（比如机械臂提着重物）会有永久静差？</strong>（L8P1 P30）
            考察单位质量误差方程 <M>{String.raw`\ddot{e} + k_v\dot{e} + k_p e = f_{\text{dist}}`}</M>（注：若 <M>{String.raw`f_{\text{dist}}`}</M> 是未除以质量 <M>m</M> 的原始外力，则右边为 <M>{String.raw`f_{\text{dist}}/m`}</M>，结果多一个因子 <M>{String.raw`1/m`}</M>）。当系统最终停稳进入稳态（<M>{String.raw`\dot{e} = \ddot{e} = 0`}</M>）时，方程退化为：
          </p>
          <MathBlock label="PD STEADY-STATE ERROR UNDER CONSTANT DISTURBANCE">{String.raw`k_p e_{ss} = f_{\text{dist}} \;\implies\; e_{ss} = \frac{f_{\text{dist}}}{k_p} \ne 0`}</MathBlock>
          <p>
            物理原因很直接：纯 PD 就像一根弹簧吊着重物——弹簧必须被拉长一段永久下垂量 <M>{String.raw`e_{ss}`}</M>，才能产生刚好托住重力的拉力。除非把 <M>{String.raw`k_p`}</M> 拧到无穷大（物理上不可能），否则静差无法归零。
          </p>
          <p>
            <strong>解法：加入积分项组成完整 PID 控制器</strong> <M>{String.raw`u = k_p e + k_i \int e\,dt + k_d \dot{e}`}</M>（L8P1 P31–P32）。误差方程变为 <M>{String.raw`\ddot{e} + k_v\dot{e} + k_p e + k_i\int e\,dt = f_{\text{dist}}`}</M>。因为 <M>{String.raw`f_{\text{dist}}`}</M> 是常数，对等式两边<strong>同时求一次时间导数</strong>，常数扰动直接消去：
          </p>
          <MathBlock label="PID ERROR ODE & ROUTH–HURWITZ STABILITY CONDITION">{String.raw`\dddot{e} + k_v\ddot{e} + k_p\dot{e} + k_i e = \dot{f}_{\text{dist}} = 0 \;\xrightarrow{\text{稳态 } \dddot{e}=\ddot{e}=\dot{e}=0}\; k_i e_{ss} = 0 \implies e_{ss} = 0`}</MathBlock>
          <p>
            只要闭环三阶特征方程 <M>{String.raw`s^3 + k_v s^2 + k_p s + k_i = 0`}</M> 的 3 个极点全留在左半平面——由 <strong>Routh–Hurwitz 判据</strong>，这等价于 4 条简洁的不等式：
            <M>{String.raw`k_v > 0,\; k_p > 0,\; k_i > 0`}</M> <strong>且 <M>{String.raw`k_v k_p > k_i`}</M></strong>。一旦把积分增益 <M>{String.raw`k_i`}</M> 调过 <M>{String.raw`k_v k_p`}</M>，极点就会跨过虚轴进入右半平面导致系统发散。可在下方交互实验亲手验证：
          </p>
        </Prose>

        <SecondOrderPidDemo />

        <ExerciseBox
          source="Lecture 8 Part 1 & 2 · 高频考题精练"
          title="PD 极点配置（Pole Placement）与 PID 积分增益稳定上界"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                <strong>(1) [PD 极点配置]</strong> 已知滑块系统 <M>{String.raw`2\ddot{x} + \dot{x} + 3x = f`}</M>，采用 PD 反馈 <M>{String.raw`f = -k_p x - k_v \dot{x}`}</M>。试求增益 <M>{String.raw`k_p, k_v`}</M>，使闭环系统达到<strong>临界阻尼</strong>且自然频率 <M>{String.raw`\omega_n = 3\text{ rad/s}`}</M>。
              </p>
              <p>
                <strong>(2) [PID 消静差与稳定域]</strong> 对单位质量误差系统 <M>{String.raw`\ddot{e} + k_v\dot{e} + k_p e + k_i\int e\,dt = f_{\text{dist}}`}</M>，若已选定 <M>{String.raw`k_v = 2,\; k_p = 4`}</M>，求保证系统渐近稳定的 <M>{String.raw`k_i`}</M> 取值范围；若改选 <M>{String.raw`k_v = 6,\; k_p = 11,\; k_i = 6`}</M>，求闭环全部 3 个极点。
              </p>
            </div>
          }
          thinking={
            <p>
              极点配置永远只有一招：<strong>把“实际闭环特征多项式（首项化为 1）”与“期望多项式 <M>{String.raw`s^2 + 2\zeta\omega_n s + \omega_n^2`}</M>”逐项比对系数！</strong>第 (2) 问直接用三阶 Routh 判据 <M>{String.raw`0 < k_i < k_v k_p`}</M>，再试根 <M>{String.raw`s=-1`}</M> 轻松因式分解三次方程！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 首项化 1 并比对系数：</strong></p>
              <p>闭环方程为 <M>{String.raw`2\ddot{x} + (1 + k_v)\dot{x} + (3 + k_p)x = 0`}</M>，两边除以质量 <M>m=2</M> 得特征多项式：</p>
              <MathBlock>{String.raw`s^2 + \frac{1 + k_v}{2}s + \frac{3 + k_p}{2} = 0`}</MathBlock>
              <p>期望临界阻尼（<M>{String.raw`\zeta = 1`}</M>）且 <M>{String.raw`\omega_n = 3`}</M> 对应的期望特征多项式为 <M>{String.raw`(s + 3)^2 = s^2 + 6s + 9 = 0`}</M>。逐项对比：</p>
              <MathBlock>{String.raw`\frac{1 + k_v}{2} = 6 \implies k_v = 11, \qquad \frac{3 + k_p}{2} = 9 \implies k_p = 15`}</MathBlock>
              <p>此时闭环极点为二重实极点 <M>{String.raw`s_1 = s_2 = -3`}</M>。</p>

              <p className="mt-2"><strong>(2) 三阶 PID Routh 稳定上界与极点分解：</strong></p>
              <p>特征多项式 <M>{String.raw`s^3 + k_v s^2 + k_p s + k_i = 0`}</M> 全部极点在 LHP 的充要条件为 <M>{String.raw`k_v > 0,\; k_p > 0,\; k_i > 0`}</M> 且 <M>{String.raw`k_i < k_v k_p`}</M>。代入 <M>{String.raw`k_v = 2, k_p = 4`}</M> 得：</p>
              <MathBlock>{String.raw`0 < k_i < 2 \times 4 = 8`}</MathBlock>
              <p>（当 <M>{String.raw`k_i = 8`}</M> 时，方程化为 <M>{String.raw`(s+2)(s^2+4)=0`}</M>，出现虚轴极点 <M>{String.raw`\pm 2j`}</M> 临界振荡；超过 8 即发散！）</p>
              <p>当 <M>{String.raw`k_v = 6, k_p = 11, k_i = 6`}</M> 时，<M>{String.raw`k_v k_p = 66 > 6`}</M> 稳定，且易因式分解：</p>
              <MathBlock>{String.raw`s^3 + 6s^2 + 11s + 6 = (s + 1)(s + 2)(s + 3) = 0 \implies s_1 = -1,\; s_2 = -2,\; s_3 = -3`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>开卷秒记口诀：</strong>凡是遇到 <M>{String.raw`s^3 + a_2 s^2 + a_1 s + a_0 = 0`}</M>，<strong>三系数全正且“内积大于外积”（<M>{String.raw`a_2 a_1 > a_0`}</M>）</strong>就是渐近稳定的充要条件！
            </p>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch8-partition"
        num="04"
        title="控制律划分（Control Law Partitioning）与轨迹跟踪"
        bridge="直接调 PD 参数会与对象的 m, b, k 强耦合。通过把控制律拆成“模型抵消”与“伺服纠偏”两半，可以将任意对象化简为纯单位质量系统，轻松实现动态轨迹跟踪。"
      >
        <Prose>
          <p>
            回头看上一节的 PD 调参，你会发现一个麻烦事：控制器增益 <M>{String.raw`k_p, k_v`}</M> 必须死死耦合着滑块的质量 <M>m</M>、弹簧 <M>k</M> 和摩擦 <M>b</M>——只要机器人换个工具抓手导致质量变了，或者面对的是非线性耦合机械臂，直接调参立马崩溃！
          </p>
          <p>
            <strong>控制律划分（Control Law Partitioning, L8P1 P26–P29）</strong>提出了一个极具美感的工程架构——把总控制力拆成<strong>“先抵消对象物理特性，再做干净伺服纠偏”</strong>的两半：
          </p>
          <MathBlock label="CONTROL LAW PARTITIONING (MODEL-BASED + SERVO PORTION)">{String.raw`f = \alpha f' + \beta \quad\text{其中选}\quad \alpha = m,\;\; \beta = b\dot{x} + kx`}</MathBlock>
          <p>
            把 <M>{String.raw`f = m f' + b\dot{x} + kx`}</M> 代回原动力学方程 <M>{String.raw`m\ddot{x} + b\dot{x} + kx = f`}</M>，神奇的一幕发生了——弹簧项、摩擦项瞬间对消，再两边同除 <M>m</M>，无论原系统多复杂，在伺服控制器眼里它都蜕变成了一个<strong>纯单位质量双积分器（Unit-Mass System）</strong>：
          </p>
          <MathBlock label="EXACT LINEARIZATION TO UNIT MASS">{String.raw`m\ddot{x} + b\dot{x} + kx = m f' + b\dot{x} + kx \;\implies\; \ddot{x} = f'`}</MathBlock>
          <p>
            现在就算我们要追踪一条<strong>任意随时间变化的平滑轨迹 <M>{String.raw`x_d(t)`}</M></strong>（已知 <M>{String.raw`x_d, \dot{x}_d, \ddot{x}_d`}</M>），只需定义跟踪误差 <M>{String.raw`e = x_d - x`}</M>（从而 <M>{String.raw`\ddot{e} = \ddot{x}_d - \ddot{x}`}</M>），在左半边的伺服部分设计<strong>加速度前馈 + PD 反馈</strong>：
          </p>
          <MathBlock label="TRAJECTORY FOLLOWING SERVO LAW (L8P1 P28)">{String.raw`f' = \ddot{x}_d + k_v \dot{e} + k_p e \;\xRightarrow{\ddot{x} = f'}\; \ddot{x}_d - \ddot{x} + k_v \dot{e} + k_p e = 0 \;\iff\; \ddot{e} + k_v \dot{e} + k_p e = 0`}</MathBlock>
          <p>
            注意这个方程里<strong>彻底没有 <M>{String.raw`m, b, k`}</M> 了</strong>！只要把 <M>{String.raw`k_p = \omega_n^2,\; k_v = 2\omega_n`}</M>（例如 <M>{String.raw`k_p = 16, k_v = 8`}</M>），误差就会以完美的临界阻尼形态迅速归零并紧咬住动态轨迹 <M>{String.raw`x_d(t)`}</M>！
          </p>
        </Prose>

        {/* Clean monochrome SVG reproducing L8P1 P29 Partitioned Trajectory Following Diagram */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[600px] rounded-2xl bg-card p-5 shade-2">
            <svg
              viewBox="0 0 540 165"
              className="h-auto w-full"
              role="img"
              aria-label="控制律划分轨迹跟踪框图：左半伺服部分，右半模型抵消部分"
            >
              <defs>
                <marker
                  id="ch8-part-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--qi-ink-3)" />
                </marker>
                <marker
                  id="ch8-part-arrow-accent"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--qi-k-chat)" />
                </marker>
              </defs>
              {/* Left zone: Servo Portion */}
              <rect
                x="10"
                y="12"
                width="202"
                height="140"
                rx="14"
                fill="var(--qi-k-chat)"
                fillOpacity="0.06"
                stroke="var(--qi-k-chat)"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />
              <text x="22" y="30" fontSize="10.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                SERVO PORTION (伺服纠偏)
              </text>
              <rect x="24" y="48" width="174" height="44" rx="10" fill="var(--qi-card)" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
              <text x="111" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
                f′ = ẍd + kv·ė + kp·e
              </text>
              <text x="111" y="83" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">
                只依赖期望轨迹与误差
              </text>
              <text x="111" y="136" textAnchor="middle" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                闭环误差: ë + kv·ė + kp·e = 0
              </text>

              {/* Arrow f' */}
              <line x1="212" y1="70" x2="246" y2="70" stroke="var(--qi-k-chat)" strokeWidth="1.7" markerEnd="url(#ch8-part-arrow-accent)" />
              <text x="229" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                f′
              </text>

              {/* Middle zone: Model-based Portion */}
              <rect
                x="250"
                y="12"
                width="160"
                height="140"
                rx="14"
                fill="var(--qi-k-tools)"
                fillOpacity="0.06"
                stroke="var(--qi-k-tools)"
                strokeOpacity="0.38"
                strokeDasharray="4 4"
              />
              <text x="260" y="30" fontSize="10.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">
                MODEL-BASED (模型抵消)
              </text>
              <rect x="262" y="48" width="136" height="44" rx="10" fill="var(--qi-card)" stroke="var(--qi-k-tools)" strokeWidth="1.5" />
              <text x="330" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
                f = α·f′ + β
              </text>
              <text x="330" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                α = m,  β = bẋ + kx
              </text>
              <text x="330" y="136" textAnchor="middle" fontSize="10" fill="var(--qi-ink-2)">
                把物理对象洗成 单位质量 ẍ=f′
              </text>

              {/* Arrow f */}
              <line x1="410" y1="70" x2="438" y2="70" stroke="var(--qi-ink-3)" strokeWidth="1.6" markerEnd="url(#ch8-part-arrow)" />
              <text x="424" y="62" textAnchor="middle" fontSize="10.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-2)">
                f
              </text>

              {/* Right: Plant */}
              <rect x="442" y="44" width="86" height="52" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.5" />
              <text x="485" y="67" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">
                System
              </text>
              <text x="485" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                m, b, k
              </text>

              {/* Feedback return arrow */}
              <polyline
                points="485,96 485,114 111,114 111,95"
                fill="none"
                stroke="var(--qi-ink-4)"
                strokeWidth="1.3"
                markerEnd="url(#ch8-part-arrow)"
              />
              <text x="498" y="112" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                x, ẋ
              </text>
            </svg>
          </div>
        </div>
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch8-manipulator"
        num="05"
        title="机械臂计算力矩法（Computed Torque，含 P13 勘误）"
        bridge="将控制律划分推广到多关节非线性机械臂，用惯性矩阵 M(q) 的可逆性抵消所有非线性耦合项，这就是计算力矩法（逆动力学反馈线性化）。"
      >
        <Prose>
          <p>
            把上一节的“两半拆分魔法”直接升级到多关节非线性机器人，就是机器人控制皇冠上的明珠——<strong>计算力矩法（Computed Torque Control / 逆动力学反馈线性化）</strong>！Lecture 8 Part 2（P11–P17）用一台 2 自由度平面双连杆机械臂（末端集中质点 <M>{String.raw`m_1, m_2`}</M>，杆长 <M>{String.raw`l_1, l_2`}</M>，角度 <M>{String.raw`\mathbf{q} = [\theta_1, \theta_2]^T`}</M>）完整走通了全程。
          </p>
          <p>
            由第 7 章拉格朗日方程 <M>{String.raw`\tau_i = \frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{\theta}_i} - \frac{\partial \mathcal{L}}{\partial \theta_i}`}</M>，所有 <M>n</M> 自由度机械臂的动力学都能收束成一条优雅的矩阵方程（含可选关节摩擦 <M>{String.raw`\mathbf{F}(\mathbf{q},\dot{\mathbf{q}})`}</M>）：
          </p>
          <MathBlock label="MANIPULATOR DYNAMICS IN MATRIX FORM (L8P2 P13–P15)">{String.raw`\boldsymbol{\tau} = \mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} + \mathbf{V}(\mathbf{q}, \dot{\mathbf{q}}) + \mathbf{G}(\mathbf{q}) \quad\bigl[+ \mathbf{F}(\mathbf{q}, \dot{\mathbf{q}})\bigr]`}</MathBlock>
          <p>
            对于 2-Link 平面机械臂（简记 <M>{String.raw`c_1=\cos\theta_1,\; c_2=\cos\theta_2,\; s_2=\sin\theta_2,\; c_{12}=\cos(\theta_1+\theta_2)`}</M>，<M>{String.raw`\theta_1`}</M> 从水平面起算），原课件 P14 给出的精确展开细节为：
          </p>
          <MathBlock label="TWO-LINK MANIPULATOR MATRICES (L8P2 P14)">{String.raw`\mathbf{M}(\mathbf{q}) = \begin{bmatrix} l_2^2 m_2 + 2l_1 l_2 m_2 c_2 + l_1^2(m_1 + m_2) & l_2^2 m_2 + l_1 l_2 m_2 c_2 \\ l_2^2 m_2 + l_1 l_2 m_2 c_2 & l_2^2 m_2 \end{bmatrix} \in \mathbb{R}^{2\times 2}`}</MathBlock>
          <MathBlock>{String.raw`\mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) = \begin{bmatrix} -m_2 l_1 l_2 s_2 \dot{\theta}_2^2 - 2 m_2 l_1 l_2 s_2 \dot{\theta}_1 \dot{\theta}_2 \\ m_2 l_1 l_2 s_2 \dot{\theta}_1^2 \end{bmatrix} \in \mathbb{R}^{2\times 1}, \qquad \mathbf{G}(\mathbf{q}) = \begin{bmatrix} m_2 l_2 g c_{12} + (m_1 + m_2) l_1 g c_1 \\ m_2 l_2 g c_{12} \end{bmatrix} \in \mathbb{R}^{2\times 1}`}</MathBlock>
          <p>
            特别留意课件 P14 底部的一句金牌定理：<strong>任何机械臂的质量/惯性矩阵 <M>{String.raw`\mathbf{M}(\mathbf{q})`}</M> 永远是对称正定（Symmetric Positive Definite, SPD）的，因此处处可逆！</strong>（你可以亲手验证上面的 <M>{String.raw`2\times 2`}</M> 矩阵：<M>{String.raw`M_{12} = M_{21}`}</M> 严格对称，且行列式化简后为{' '}
            <M>{String.raw`\det\mathbf{M}(\mathbf{q}) = l_1^2 l_2^2 m_2\bigl(m_1 + m_2\sin^2\theta_2\bigr) > 0`}</M> 恒正！）
          </p>
        </Prose>

        <BlogCallout kind="pitfall" title="原课件勘误 #2 · Lecture 8 Part 2 Page 13 维度笔误（G(q) 不是 n×n！）& P17 下标笔误">
          <p>
            <strong>① P13 重力项维度写错：</strong>Lecture 8 Part 2 原稿 P13 列出各项维度时写成了：
            <code>G(q): an n × n vector of gravity terms</code>——这是明显的打字维度冲突！在{' '}
            <M>{String.raw`\boldsymbol{\tau} = \mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} + \mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) + \mathbf{G}(\mathbf{q})`}</M>{' '}
            中，力矩 <M>{String.raw`\boldsymbol{\tau}`}</M>、惯性项 <M>{String.raw`\mathbf{M}(\mathbf{q})\ddot{\mathbf{q}}`}</M>、离心/科氏项 <M>{String.raw`\mathbf{V}(\mathbf{q},\dot{\mathbf{q}})`}</M> 全都是 <M>{String.raw`n \times 1`}</M> 列向量，因此重力向量 <strong><M>{String.raw`\mathbf{G}(\mathbf{q})`}</M> 的精确维度必须是 <M>{String.raw`n \times 1`}</M></strong>（紧接着下一页 P14 写出的 <M>{String.raw`2\times 1`}</M> 列向量也印证了这一点！）。
          </p>
          <p>
            <strong>② P17 关节解耦方程下标小笔误：</strong>原稿 P17 把两个解耦关节的误差方程印成了{' '}
            <M>{String.raw`\ddot{e}_1 + k_{v1}\dot{e} + k_{k1}e = 0`}</M> 和 <M>{String.raw`\ddot{e}_2 + k_{v2}\dot{e} + k_{k2}e = 0`}</M>（漏写了 <M>{String.raw`\dot{e}_1, e_1`}</M> 的下标并把 <M>{String.raw`k_{p1}, k_{p2}`}</M> 误打成了 <M>{String.raw`k_{k1}, k_{k2}`}</M>），规范写法应为{' '}
            <M>{String.raw`\ddot{e}_i + k_{vi}\dot{e}_i + k_{pi}e_i = 0 \;(i = 1, 2)`}</M>。
          </p>
        </BlogCallout>

        <Prose>
          <p>
            现在施展<strong>计算力矩法（Computed Torque Control, L8P2 P15–P17）</strong>：取{' '}
            <M>{String.raw`\boldsymbol{\tau} = \boldsymbol{\alpha}\boldsymbol{\tau}' + \boldsymbol{\beta}`}</M>，令
          </p>
          <MathBlock label="COMPUTED TORQUE CONTROL LAW (FEEDBACK LINEARIZATION + DECOUPLING)">{String.raw`\begin{aligned}
\text{Model-Based Portion:} &\quad \boldsymbol{\alpha} = \mathbf{M}(\mathbf{q}), \qquad \boldsymbol{\beta} = \mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) + \mathbf{G}(\mathbf{q}) + \mathbf{F}(\mathbf{q},\dot{\mathbf{q}}) \\[4pt]
\text{Servo Portion:} &\quad \boldsymbol{\tau}' = \ddot{\mathbf{q}}_d + \mathbf{K}_v \dot{\mathbf{E}} + \mathbf{K}_p \mathbf{E}, \qquad \mathbf{E} = \mathbf{q}_d - \mathbf{q}
\end{aligned}`}</MathBlock>
          <p>
            把 <M>{String.raw`\boldsymbol{\tau} = \mathbf{M}(\mathbf{q})\boldsymbol{\tau}' + \mathbf{V} + \mathbf{G} + \mathbf{F}`}</M> 代入真实机械臂动力学：所有非线性离心力、科氏力、重力、摩擦力瞬间抵消，只剩{' '}
            <M>{String.raw`\mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} = \mathbf{M}(\mathbf{q})\boldsymbol{\tau}'`}</M>！因为 <M>{String.raw`\mathbf{M}(\mathbf{q})`}</M> 对称正定<strong>必定可逆</strong>，两边左乘 <M>{String.raw`\mathbf{M}(\mathbf{q})^{-1}`}</M> 得 <M>{String.raw`\ddot{\mathbf{q}} = \boldsymbol{\tau}'`}</M>，于是闭环误差方程化为：
          </p>
          <MathBlock label="DECOUPLED LINEAR ERROR DYNAMICS">{String.raw`\ddot{\mathbf{E}} + \mathbf{K}_v \dot{\mathbf{E}} + \mathbf{K}_p \mathbf{E} = \mathbf{0} \;\xRightarrow{\mathbf{K}_v, \mathbf{K}_p \text{ 取对角阵}}\; \begin{cases} \ddot{e}_1 + k_{v1}\dot{e}_1 + k_{p1}e_1 = 0 \\ \ddot{e}_2 + k_{v2}\dot{e}_2 + k_{p2}e_2 = 0 \end{cases}`}</MathBlock>
          <p>
            震撼之处在于：原本高度非线性、关节 1 动一下就会甩飞关节 2 的耦合系统，在计算力矩法下被彻底<strong>线性化并逐关节解耦</strong>成了 <M>n</M> 条互不干扰的标准二阶线性系统。
          </p>
        </Prose>

        <ExerciseBox
          source="Lecture 8 Part 2 · P14–P17 完整数值实战"
          title="2-Link 机械臂计算力矩法：增益设计与瞬时控制力矩手算"
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                对 L8P2 P14 的双连杆机械臂，设 <M>{String.raw`m_1 = m_2 = 1\text{ kg},\; l_1 = l_2 = 1\text{ m},\; g = 10\text{ m/s}^2`}</M>（忽略摩擦）。
              </p>
              <p>
                <strong>(1)</strong> 设计对角增益矩阵 <M>{String.raw`\mathbf{K}_p, \mathbf{K}_v`}</M>，使两个关节的跟踪误差均呈<strong>临界阻尼</strong>且自然频率 <M>{String.raw`\omega_n = 4\text{ rad/s}`}</M>。
              </p>
              <p>
                <strong>(2)</strong> 某瞬时测得 <M>{String.raw`\mathbf{q} = [0,\; \frac{\pi}{2}]^T,\; \dot{\mathbf{q}} = [1,\; 0]^T`}</M>，当前期望加速度 <M>{String.raw`\ddot{\mathbf{q}}_d = [0, 0]^T`}</M>，跟踪误差 <M>{String.raw`\mathbf{E} = [0.1,\; -0.2]^T,\; \dot{\mathbf{E}} = [0, 0]^T`}</M>。计算该瞬时电机应输出的计算力矩 <M>{String.raw`\boldsymbol{\tau}`}</M>，并反向验算机械臂真实加速度 <M>{String.raw`\ddot{\mathbf{q}}`}</M>。
              </p>
            </div>
          }
          thinking={
            <p>
              先算三角值：<M>{String.raw`\theta_1 = 0, \theta_2 = \frac{\pi}{2} \implies c_1 = 1,\; c_2 = 0,\; s_2 = 1,\; c_{12} = \cos\frac{\pi}{2} = 0`}</M>！代入 L8P2 P14 的 <M>{String.raw`\mathbf{M}, \mathbf{V}, \mathbf{G}`}</M> 全是超干净整数，再套 <M>{String.raw`\boldsymbol{\tau} = \mathbf{M}\boldsymbol{\tau}' + \mathbf{V} + \mathbf{G}`}</M> 一步出数！
            </p>
          }
          solution={
            <>
              <p><strong>(1) 设计解耦临界阻尼增益矩阵：</strong></p>
              <p>每个关节独立满足 <M>{String.raw`\ddot{e}_i + k_{vi}\dot{e}_i + k_{pi}e_i = 0`}</M>。要求 <M>{String.raw`\zeta = 1,\; \omega_n = 4`}</M>，故 <M>{String.raw`k_{pi} = \omega_n^2 = 16`}</M>，<M>{String.raw`k_{vi} = 2\zeta\omega_n = 8`}</M>：</p>
              <MathBlock>{String.raw`\mathbf{K}_p = \begin{bmatrix}16 & 0\\ 0 & 16\end{bmatrix}, \qquad \mathbf{K}_v = \begin{bmatrix}8 & 0\\ 0 & 8\end{bmatrix}`}</MathBlock>

              <p className="mt-2"><strong>(2) 代入瞬时状态求 <M>{String.raw`\mathbf{M}, \mathbf{V}, \mathbf{G}`}</M> 与力矩 <M>{String.raw`\boldsymbol{\tau}`}</M>：</strong></p>
              <p>因为 <M>{String.raw`c_1 = 1,\; c_2 = 0,\; s_2 = 1,\; c_{12} = 0`}</M> 且 <M>{String.raw`\dot{\theta}_1 = 1,\; \dot{\theta}_2 = 0`}</M>：</p>
              <MathBlock>{String.raw`\mathbf{M}(\mathbf{q}) = \begin{bmatrix} 1 + 0 + 2 & 1 + 0 \\ 1 + 0 & 1 \end{bmatrix} = \begin{bmatrix}3 & 1\\ 1 & 1\end{bmatrix}, \qquad \mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) = \begin{bmatrix}0\\ 1\end{bmatrix}, \qquad \mathbf{G}(\mathbf{q}) = \begin{bmatrix}20\\ 0\end{bmatrix}`}</MathBlock>
              <p>伺服虚拟加速度为：</p>
              <MathBlock>{String.raw`\boldsymbol{\tau}' = \ddot{\mathbf{q}}_d + \mathbf{K}_v\dot{\mathbf{E}} + \mathbf{K}_p\mathbf{E} = \begin{bmatrix}0\\ 0\end{bmatrix} + \begin{bmatrix}16 & 0\\ 0 & 16\end{bmatrix}\begin{bmatrix}0.1\\ -0.2\end{bmatrix} = \begin{bmatrix}1.6\\ -3.2\end{bmatrix}\text{ rad/s}^2`}</MathBlock>
              <p>因此电机总输出计算力矩为：</p>
              <MathBlock>{String.raw`\boldsymbol{\tau} = \mathbf{M}(\mathbf{q})\boldsymbol{\tau}' + \mathbf{V} + \mathbf{G} = \begin{bmatrix}3 & 1\\ 1 & 1\end{bmatrix}\begin{bmatrix}1.6\\ -3.2\end{bmatrix} + \begin{bmatrix}0\\ 1\end{bmatrix} + \begin{bmatrix}20\\ 0\end{bmatrix} = \begin{bmatrix}1.6\\ -1.6\end{bmatrix} + \begin{bmatrix}20\\ 1\end{bmatrix} = \begin{bmatrix}21.6\\ -0.6\end{bmatrix}\text{ N}\cdot\text{m}`}</MathBlock>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>前向动力学验算：</strong><M>{String.raw`\det(\mathbf{M}) = 3\cdot 1 - 1^2 = 2 > 0`}</M>，代回 <M>{String.raw`\ddot{\mathbf{q}} = \mathbf{M}^{-1}(\boldsymbol{\tau} - \mathbf{V} - \mathbf{G}) = \frac{1}{2}\begin{bmatrix}1 & -1\\ -1 & 3\end{bmatrix}\begin{bmatrix}1.6\\ -1.6\end{bmatrix} = \begin{bmatrix}1.6\\ -3.2\end{bmatrix} = \boldsymbol{\tau}'`}</M>！即使两个关节强烈耦合且顶着 <M>{String.raw`20\text{ N}\cdot\text{m}`}</M> 的重力，关节 1 和关节 2 依然精准执行了各自独立的加速度指令 ✓！
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch8-lyapunov"
        num="06"
        title="李雅普诺夫直接法（Lyapunov）与能量碗稳定性证明"
        bridge="遇到无法精确抵消的非线性系统时，我们无法解出解析轨迹，也算不出全局极点。李雅普诺夫直接法通过构造“广义能量碗”，彻底绕开解 ODE 的难题。"
      >
        <PrereqBox title="前置补课：多元链式求导与“不解微分方程也能证稳定”的能量逻辑">
          <p>
            设系统状态为向量 <M>{String.raw`\mathbf{x}(t) = [x_1(t), \dots, x_n(t)]^T`}</M>，我们构造一个只依赖状态的标量函数（广义能量）<M>{String.raw`V(\mathbf{x})`}</M>。当状态随时间运动时，如何求能量随时间的变化率 <M>{String.raw`\dot{V}(\mathbf{x}) = \frac{dV}{dt}`}</M>？使用微积分的<strong>多元函数链式法则（Multivariable Chain Rule）</strong>：
          </p>
          <MathBlock>{String.raw`\dot{V}(\mathbf{x}) = \frac{\partial V}{\partial x_1}\dot{x}_1 + \frac{\partial V}{\partial x_2}\dot{x}_2 + \cdots + \frac{\partial V}{\partial x_n}\dot{x}_n = \nabla V(\mathbf{x})^T \dot{\mathbf{x}}`}</MathBlock>
          <p>
            例如对二维状态 <M>{String.raw`(x, \dot{x})`}</M> 取总机械能 <M>{String.raw`V(x,\dot{x}) = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}kx^2`}</M>，按链式法则求导即得 <M>{String.raw`\dot{V} = m\dot{x}\ddot{x} + kx\dot{x}`}</M>——此时只需把原动力学方程里的 <M>{String.raw`m\ddot{x}`}</M> 直接代进去化简！
          </p>
          <p>
            <strong>为什么不需要解微分方程就能证稳定？</strong>绝大多数非线性 ODE 根本求不出解析解 <M>{String.raw`\mathbf{x}(t)`}</M>。但只要能证明：① <M>{String.raw`V(\mathbf{x}) > 0`}</M>（且仅在原点取 0）像一只开口向上的<strong>正定能量碗</strong>；② 把动力学 <M>{String.raw`\dot{\mathbf{x}} = \mathbf{f}(\mathbf{x})`}</M> 代入 <M>{String.raw`\nabla V(\mathbf{x})^T\dot{\mathbf{x}}`}</M> 后恒有 <M>{String.raw`\dot{V}(\mathbf{x}) \le 0`}</M>，那么轨迹就绝不可能越爬越高飞出碗外——<strong>仅凭代数符号判定就严格证明了稳定性</strong>。
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch8_lyapunov_bowl.png"
          alt="三维正定李雅普诺夫能量碗曲面示意图"
          title="李雅普诺夫正定能量碗 V(x) = x²/4 + y²/4：原点处唯一取零，其余各点严格为正"
          maxWidth={440}
          caption={
            <>
              正定函数 <M>{String.raw`V(\mathbf{x}) = \frac{1}{4}x^2 + \frac{1}{4}y^2`}</M> 在三维空间中呈现一只严格向上开口的光滑能量碗：碗底唯一位于平衡点 <M>(0,0)</M> 且高度为 0；任意非零状态对应的高度严格为正。若沿系统轨线恒有 <M>{String.raw`\dot{V}(\mathbf{x}) \le 0`}</M>，状态点只能沿着碗壁留在等高线内侧或不断向碗底滑落。
            </>
          }
        />

        <ConceptCard
          term="李雅普诺夫直接法与 LaSalle 不变集原理"
          english="Lyapunov Direct Method & LaSalle's Invariance Principle (L8P2 P19–P22)"
        >
          <ul className="qi-arrow-list">
            <li>
              <strong>条件 1 · 正定能量碗（Positive Definite）：</strong><M>{String.raw`V(\mathbf{0}) = 0`}</M>，且对一切 <M>{String.raw`\mathbf{x}\ne\mathbf{0}`}</M> 有 <M>{String.raw`V(\mathbf{x}) > 0`}</M>。若要证明<strong>全局</strong>稳定，还需碗壁无限高（径向无界 <M>{String.raw`\|\mathbf{x}\|\to\infty \implies V(\mathbf{x})\to\infty`}</M>）。
            </li>
            <li>
              <strong>条件 2a · 能量不增（<M>{String.raw`\dot{V}(\mathbf{x}) \le 0`}</M> 半负定）：</strong>状态不会飞出初始等高线 <M>{String.raw`\implies`}</M> <strong>李雅普诺夫意义下稳定（Lyapunov Stable）</strong>。
            </li>
            <li>
              <strong>条件 2b · 能量严格流失（<M>{String.raw`\dot{V}(\mathbf{x}) < 0,\;\forall\mathbf{x}\ne\mathbf{0}`}</M> 负定）：</strong>能量持续耗散，必然滑回碗底 <M>{String.raw`\implies`}</M> <strong>渐近稳定（Asymptotically Stable）</strong>。
            </li>
          </ul>
          <p>
            <strong>考场最关键补步 · LaSalle 不变集原理：</strong>有摩擦的物理系统通常只能算出半负定的 <M>{String.raw`\dot{V} = -b\dot{x}^2 \le 0`}</M>（速度瞬间为零但位移 <M>{String.raw`x \ne 0`}</M> 时 <M>{String.raw`\dot{V}=0`}</M>）。此时令 <M>{String.raw`\dot{V} \equiv 0`}</M> 得 <M>{String.raw`\dot{x} \equiv 0 \implies \ddot{x} \equiv 0`}</M>，代回原动力学 <M>{String.raw`m\ddot{x} + b\dot{x} + kx = 0`}</M> 立刻逼出 <M>{String.raw`kx = 0 \implies x = 0`}</M>——证明除原点外没有任何轨迹能永远停留在 <M>{String.raw`\dot{V}=0`}</M> 上，从而由 LaSalle 原理严格升级为<strong>全局渐近稳定</strong>。
          </p>
        </ConceptCard>

        <LyapunovBowlDemo />

        <ExerciseBox
          source="Lecture 8 Part 2 · P19–P22 原题 + 机械臂进阶必考证明"
          title="用 Lyapunov 直接法 + LaSalle 证明阻尼弹簧与机械臂 PD+重力补偿的全局渐近稳定"
          defaultOpenSolution
          prompt={
            <div className="flex flex-col gap-1.5">
              <p>
                <strong>(A) [L8P2 P19–P22 原课件例题]</strong> 已知阻尼弹簧系统 <M>{String.raw`m\ddot{x} + b\dot{x} + kx = 0`}</M>（<M>{String.raw`m, b, k > 0`}</M>），不求解微分方程，用李雅普诺夫直接法证明平衡点 <M>{String.raw`(x, \dot{x}) = (0, 0)`}</M> 全局渐近稳定。
              </p>
              <p>
                <strong>(B) [机械臂进阶经典证明]</strong> 对多关节非线性机械臂 <M>{String.raw`\mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} + \mathbf{C}(\mathbf{q},\dot{\mathbf{q}})\dot{\mathbf{q}} + \mathbf{G}(\mathbf{q}) = \boldsymbol{\tau}`}</M>（利用第 7 章动力学斜对称性质 <M>{String.raw`\dot{\mathbf{q}}^T\bigl(\dot{\mathbf{M}} - 2\mathbf{C}\bigr)\dot{\mathbf{q}} = 0`}</M>），设计<strong>定点 PD + 重力补偿控制律</strong>{' '}
                <M>{String.raw`\boldsymbol{\tau} = \mathbf{K}_p \mathbf{e} - \mathbf{K}_v \dot{\mathbf{q}} + \mathbf{G}(\mathbf{q})`}</M>（<M>{String.raw`\mathbf{e} = \mathbf{q}_d - \mathbf{q}`}</M>，<M>{String.raw`\mathbf{q}_d`}</M> 为常数目标，<M>{String.raw`\mathbf{K}_p, \mathbf{K}_v \succ 0`}</M> 对称正定）。证明系统全局渐近收敛至 <M>{String.raw`(\mathbf{e}, \dot{\mathbf{q}}) = (\mathbf{0}, \mathbf{0})`}</M>！
              </p>
            </div>
          }
          thinking={
            <p>
              两道题用<strong>完全同一套“总机械能”构造法</strong>：<M>{String.raw`V = \text{动能 } T + \text{虚拟弹性势能 } U`}</M>！求导时把动力学方程里的最高阶加速度项代换掉，你会惊奇地发现弹簧势能项与惯性导数项精准对消，最后只剩下纯耗散的负二次型 <M>{String.raw`-\dot{x}^2`}</M> 或 <M>{String.raw`-\dot{\mathbf{q}}^T\mathbf{K}_v\dot{\mathbf{q}} \le 0`}</M>，再用 LaSalle 收尾一击必杀！
            </p>
          }
          solution={
            <>
              <p><strong>(A) 阻尼弹簧滑块（L8P2 P19–P22）：</strong></p>
              <p><strong>第 1 步（构造正定能量碗）：</strong>选取系统总机械能作为 Lyapunov 候选函数：</p>
              <MathBlock>{String.raw`V(x, \dot{x}) = \frac{1}{2}m\dot{x}^2 + \frac{1}{2}kx^2`}</MathBlock>
              <p>
                因为 <M>{String.raw`m > 0,\; k > 0`}</M>，显然 <M>{String.raw`V(0,0) = 0`}</M>，且对一切 <M>{String.raw`(x,\dot{x}) \ne (0,0)`}</M> 有 <M>{String.raw`V(x,\dot{x}) > 0`}</M>（同时当 <M>{String.raw`\|(x,\dot{x})\|\to\infty`}</M> 时 <M>{String.raw`V\to\infty`}</M>，径向无界）。
              </p>
              <p><strong>第 2 步（沿轨迹求时间导数）：</strong>代入 <M>{String.raw`m\ddot{x} = -b\dot{x} - kx`}</M>：</p>
              <MathBlock>{String.raw`\dot{V} = m\dot{x}\ddot{x} + kx\dot{x} = \dot{x}(-b\dot{x} - kx) + kx\dot{x} = -b\dot{x}^2 \le 0`}</MathBlock>
              <p>（由于 <M>{String.raw`b > 0`}</M>，<M>{String.raw`\dot{V}`}</M> 半负定，已确保系统在李雅普诺夫意义下稳定！）</p>
              <p><strong>第 3 步（LaSalle 不变集收尾）：</strong>考察集合 <M>{String.raw`S = \{(x,\dot{x}) : \dot{V} = 0\} = \{(x,\dot{x}) : \dot{x} = 0\}`}</M>。若轨迹恒留在 <M>S</M> 内，则 <M>{String.raw`\dot{x}(t) \equiv 0 \implies \ddot{x}(t) \equiv 0`}</M>。代回原方程 <M>{String.raw`m\ddot{x} + b\dot{x} + kx = 0`}</M> 得 <M>{String.raw`kx = 0 \implies x = 0`}</M>。因此 <M>S</M> 中最大不变集仅含唯一原点 <M>{String.raw`(0,0)`}</M>，由 LaSalle 不变集原理得平衡点<strong>全局渐近稳定</strong>（<M>{String.raw`\square`}</M>）。</p>

              <p className="mt-3"><strong>(B) 机械臂 PD + 重力补偿（无需精确知道 <M>{String.raw`\mathbf{M}, \mathbf{C}`}</M> 也能稳！）：</strong></p>
              <p><strong>第 1 步（构造正定能量函数）：</strong>取真实动能 + 虚拟 PD 弹簧势能（注意 <M>{String.raw`\mathbf{q}_d`}</M> 为常数，故 <M>{String.raw`\dot{\mathbf{e}} = -\dot{\mathbf{q}}`}</M>）：</p>
              <MathBlock>{String.raw`V(\mathbf{e}, \dot{\mathbf{q}}) = \frac{1}{2}\dot{\mathbf{q}}^T \mathbf{M}(\mathbf{q})\dot{\mathbf{q}} + \frac{1}{2}\mathbf{e}^T \mathbf{K}_p \mathbf{e}`}</MathBlock>
              <p>由于 <M>{String.raw`\mathbf{M}(\mathbf{q}) \succ 0`}</M> 且 <M>{String.raw`\mathbf{K}_p \succ 0`}</M>，<M>V</M> 严格正定且径向无界。</p>
              <p><strong>第 2 步（求导并代入闭环动力学与斜对称性）：</strong>将 <M>{String.raw`\boldsymbol{\tau} = \mathbf{K}_p \mathbf{e} - \mathbf{K}_v \dot{\mathbf{q}} + \mathbf{G}(\mathbf{q})`}</M> 代入动力学得 <M>{String.raw`\mathbf{M}\ddot{\mathbf{q}} = \mathbf{K}_p \mathbf{e} - \mathbf{K}_v \dot{\mathbf{q}} - \mathbf{C}\dot{\mathbf{q}}`}</M>：</p>
              <MathBlock>{String.raw`\begin{aligned}
\dot{V} &= \dot{\mathbf{q}}^T \mathbf{M}\ddot{\mathbf{q}} + \frac{1}{2}\dot{\mathbf{q}}^T \dot{\mathbf{M}}\dot{\mathbf{q}} + \mathbf{e}^T \mathbf{K}_p \dot{\mathbf{e}} \\
&= \dot{\mathbf{q}}^T(\mathbf{K}_p \mathbf{e} - \mathbf{K}_v \dot{\mathbf{q}} - \mathbf{C}\dot{\mathbf{q}}) + \frac{1}{2}\dot{\mathbf{q}}^T \dot{\mathbf{M}}\dot{\mathbf{q}} - \mathbf{e}^T \mathbf{K}_p \dot{\mathbf{q}} \\
&= -\dot{\mathbf{q}}^T \mathbf{K}_v \dot{\mathbf{q}} + \underbrace{\frac{1}{2}\dot{\mathbf{q}}^T(\dot{\mathbf{M}} - 2\mathbf{C})\dot{\mathbf{q}}}_{= 0\text{（斜对称性！）}} = -\dot{\mathbf{q}}^T \mathbf{K}_v \dot{\mathbf{q}} \le 0
\end{aligned}`}</MathBlock>
              <p><strong>第 3 步（LaSalle 不变集收尾）：</strong>当 <M>{String.raw`\dot{V} \equiv 0`}</M> 时，由 <M>{String.raw`\mathbf{K}_v \succ 0`}</M> 得 <M>{String.raw`\dot{\mathbf{q}} \equiv \mathbf{0} \implies \ddot{\mathbf{q}} \equiv \mathbf{0}`}</M>。代回闭环动力学立得 <M>{String.raw`\mathbf{K}_p \mathbf{e} = \mathbf{0} \implies \mathbf{e} = \mathbf{0}`}</M>。故由 LaSalle 原理，机械臂<strong>全局渐近稳定</strong>至目标位姿 <M>{String.raw`\mathbf{q} = \mathbf{q}_d`}</M>（<M>{String.raw`\square`}</M>）！</p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>工程震撼洞察：</strong>对比第 5 节的计算力矩法与这里的 PD+重力补偿——做定点定位时，甚至不需要知道极其复杂的惯性矩阵 <M>{String.raw`\mathbf{M}(\mathbf{q})`}</M> 和科氏力 <M>{String.raw`\mathbf{C}(\mathbf{q},\dot{\mathbf{q}})`}</M>，只要抵消重力 <M>{String.raw`\mathbf{G}(\mathbf{q})`}</M> 再加任意正定 PD，Lyapunov 能量碗就从数学上绝对担保机械臂稳稳停在目标点！
            </p>
          }
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch8-template"
        num="07"
        title="开卷考场万能英文模板与 30 秒防错检查单"
        bridge="最后汇总考场决策树、Lyapunov 英文证明模板与高频易错点自检，确保每一类控制大题都有章可循。"
      >
        <StepWalkthrough
          title="开卷遇到控制大题的 4 步秒杀决策树"
          steps={[
            {
              label: '识别系统类型',
              content: (
                <>
                  <p>
                    <strong>先看阶数与线性度：</strong>
                    ① 视觉伺服一阶误差 <M>{String.raw`\dot{\mathbf{e}} = \mathbf{L}\mathbf{v}_c`}</M> <M>{String.raw`\to`}</M> 设 <M>{String.raw`\dot{\mathbf{e}} = -\lambda\mathbf{e}`}</M> 直接用伪逆 <M>{String.raw`\mathbf{v}_c = -\lambda\mathbf{L}^+\mathbf{e}`}</M>；
                    ② 线性二阶 ODE <M>{String.raw`m\ddot{x}+b\dot{x}+kx=0`}</M> <M>{String.raw`\to`}</M> 算 <M>{String.raw`b^2-4mk`}</M> 选三类阻尼模板；
                    ③ 机械臂动力学 <M>{String.raw`\boldsymbol{\tau} = \mathbf{M}\ddot{\mathbf{q}}+\mathbf{V}+\mathbf{G}`}</M> <M>{String.raw`\to`}</M> 计算力矩法或 Lyapunov 能量证明。
                  </p>
                </>
              ),
            },
            {
              label: '极点与稳态分析',
              content: (
                <>
                  <p>
                    <strong>遇到 PD / PID 调参题：</strong>
                    先把最高阶导数系数除成 1！二阶系统比对 <M>{String.raw`s^2 + 2\zeta\omega_n s + \omega_n^2 = 0`}</M>；三阶 PID 误差系统 <M>{String.raw`s^3 + k_v s^2 + k_p s + k_i = 0`}</M> 第一时间检查 Routh 稳定条件 <M>{String.raw`k_v, k_p, k_i > 0`}</M> 且 <M>{String.raw`k_v k_p > k_i`}</M>。有恒定扰动时，纯 PD 静差 <M>{String.raw`e_{ss}=f_{\text{dist}}/k_p`}</M>（按单位质量），加积分 I 后求导消常扰得 <M>{String.raw`e_{ss}=0`}</M>。
                  </p>
                </>
              ),
            },
            {
              label: '计算力矩法两半拆分',
              content: (
                <>
                  <p>
                    <strong>写机械臂控制器永远按两行工整拆开：</strong>
                    第一行模型部分 <M>{String.raw`\boldsymbol{\tau} = \mathbf{M}(\mathbf{q})\boldsymbol{\tau}' + \mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) + \mathbf{G}(\mathbf{q})`}</M>（补一句“since <M>{String.raw`\mathbf{M}(\mathbf{q})`}</M> is SPD, hence invertible”拿满理论分！）；第二行伺服部分 <M>{String.raw`\boldsymbol{\tau}' = \ddot{\mathbf{q}}_d + \mathbf{K}_v\dot{\mathbf{E}} + \mathbf{K}_p\mathbf{E}`}</M>，再写出解耦方程 <M>{String.raw`\ddot{\mathbf{E}} + \mathbf{K}_v\dot{\mathbf{E}} + \mathbf{K}_p\mathbf{E} = \mathbf{0}`}</M>。
                  </p>
                </>
              ),
            },
            {
              label: 'Lyapunov 证明四步收尾',
              content: (
                <>
                  <p>
                    <strong>不要漏写任何一步：</strong>
                    ① 定义候选函数 <M>{String.raw`V(\mathbf{x})`}</M> 并验证 <M>{String.raw`V(\mathbf{0})=0`}</M>、正定（及径向无界）；
                    ② 链式求导算 <M>{String.raw`\dot{V}`}</M> 并代入动力学方程化简；
                    ③ 若 <M>{String.raw`\dot{V} < 0`}</M> 直接结案渐近稳定；若仅 <M>{String.raw`\dot{V} \le 0`}</M>，<strong>必须补写 LaSalle 不变集步骤</strong>（令 <M>{String.raw`\dot{V}\equiv 0 \implies \dot{x}\equiv 0, \ddot{x}\equiv 0`}</M> 代回动力学逼出 <M>{String.raw`x=0`}</M>）！
                  </p>
                </>
              ),
            },
          ]}
        />

        <BlogCallout kind="template" title="开卷考场万能英文证明模板 · Lyapunov Direct Method + LaSalle">
          <div className="rounded-xl bg-card p-4 font-mono text-[12px] leading-relaxed text-foreground shade-1">
            <p>
              <strong>Step 1 (Candidate Lyapunov Function):</strong> Choose the total energy{' '}
              <M>{String.raw`V(\mathbf{x}) = \dots`}</M>. Since <M>{String.raw`m, k > 0`}</M> (or{' '}
              <M>{String.raw`\mathbf{M}(\mathbf{q}), \mathbf{K}_p \succ 0`}</M>), we have{' '}
              <M>{String.raw`V(\mathbf{0}) = 0`}</M>, <M>{String.raw`V(\mathbf{x}) > 0`}</M> for all{' '}
              <M>{String.raw`\mathbf{x} \ne \mathbf{0}`}</M>, and <M>{String.raw`V(\mathbf{x}) \to \infty`}</M> as{' '}
              <M>{String.raw`\|\mathbf{x}\| \to \infty`}</M> (positive definite and radially unbounded).
            </p>
            <p className="mt-2">
              <strong>Step 2 (Time Derivative Along Trajectories):</strong> Differentiating <M>V</M> with respect to{' '}
              <M>t</M> and substituting the closed-loop dynamics yields{' '}
              <M>{String.raw`\dot{V} = -b\dot{x}^2 \le 0`}</M> (or{' '}
              <M>{String.raw`-\dot{\mathbf{q}}^T\mathbf{K}_v\dot{\mathbf{q}} \le 0`}</M>), which is negative semi-definite. Hence the equilibrium is Lyapunov stable.
            </p>
            <p className="mt-2">
              <strong>Step 3 (Asymptotic Stability via LaSalle&apos;s Invariance Principle):</strong> Let{' '}
              <M>{String.raw`S = \{\mathbf{x} : \dot{V}(\mathbf{x}) = 0\}`}</M>. On any trajectory staying identically in{' '}
              <M>S</M>, we have <M>{String.raw`\dot{x}(t) \equiv 0 \implies \ddot{x}(t) \equiv 0`}</M>. Substituting back into the system dynamics gives <M>{String.raw`x(t) \equiv 0`}</M>. Thus the largest invariant set in <M>S</M> is the singleton <M>{String.raw`\{\mathbf{0}\}`}</M>, so the origin is <strong>globally asymptotically stable</strong>. <M>{String.raw`\square`}</M>
            </p>
          </div>
        </BlogCallout>

        <BlogCallout kind="calculator" title="考场 30 秒必做防错三连检（专治本课两大勘误型陷阱！）">
          <p>
            <strong>① 初值反代秒杀相角错：</strong>凡是解出二阶 ODE 解析解（尤其是欠阻尼合成 <M>{String.raw`R e^{-\sigma t}\cos(\omega_d t + \phi)`}</M>），立刻把 <M>{String.raw`t=0`}</M> 代回检查 <M>{String.raw`x(0)`}</M> 和 <M>{String.raw`\dot{x}(0)`}</M>——这一步 10 秒钟就能帮你避开 L8P1 P22 那种 <M>{String.raw`+120^\circ`}</M> vs <M>{String.raw`+150^\circ`}</M> 的致命扣分！
          </p>
          <p>
            <strong>② 矩阵维度对齐秒杀笔误：</strong>写出 <M>{String.raw`\boldsymbol{\tau} = \mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} + \mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) + \mathbf{G}(\mathbf{q})`}</M> 后，扫一眼维度：<M>{String.raw`\mathbf{M}`}</M> 是 <M>{String.raw`n\times n`}</M>，而 <M>{String.raw`\boldsymbol{\tau}, \ddot{\mathbf{q}}, \mathbf{V}, \mathbf{G}`}</M> <strong>全都是 <M>{String.raw`n\times 1`}</M> 列向量</strong>（切勿被 L8P2 P13 的 <code>n×n</code> 笔误带偏！）。
          </p>
          <p>
            <strong>③ 极点实部与 Routh 快检：</strong>最终设计的控制器参数，二阶看 <M>{String.raw`b+k_v > 0,\; k+k_p > 0`}</M>，三阶 PID 看 <M>{String.raw`k_v k_p > k_i > 0`}</M>，确保所有极点严格位于左半平面（LHP）！接下来进入第 9 章，我们看看当传感器测不到全部状态（比如测不到速度 <M>{String.raw`\dot{q}`}</M>）时，怎么用<strong>状态观测器</strong>把隐藏状态估计出来。
          </p>
        </BlogCallout>

        <ConceptCheck
          question={
            <>
              对单位质量 PID 闭环误差系统 <M>{String.raw`\dddot{e} + k_v\ddot{e} + k_p\dot{e} + k_i e = 0`}</M>（外部承受恒定非零重力扰动 <M>{String.raw`f_{\text{dist}}`}</M>），已知已选定 <M>{String.raw`k_v = 3,\; k_p = 4`}</M>。以下关于积分增益 <M>{String.raw`k_i`}</M> 与稳态误差的说法，哪一项是正确的？
            </>
          }
          options={[
            {
              id: 'a',
              label: (
                <>
                  只要 <M>{String.raw`k_i > 0`}</M>，闭环系统就一定渐近稳定，且稳态误差 <M>{String.raw`e_{ss} = 0`}</M>。
                </>
              ),
              feedback: (
                <>
                  忽略了三阶 Routh–Hurwitz 稳定上界！当 <M>{String.raw`k_i \ge k_v k_p = 12`}</M> 时，特征方程 <M>{String.raw`s^3 + 3s^2 + 4s + k_i = 0`}</M> 会出现位于虚轴或右半平面的极点，系统将等幅振荡甚至发散失稳。
                </>
              ),
            },
            {
              id: 'b',
              correct: true,
              label: (
                <>
                  必须满足 <M>{String.raw`0 < k_i < 12`}</M> 系统才渐近稳定；在此区间内恒定扰动下的稳态误差严格为 <M>{String.raw`e_{ss} = 0`}</M>。
                </>
              ),
              feedback: (
                <>
                  完全正确。由三阶 Routh–Hurwitz 判据，三系数全正且 <M>{String.raw`k_i < k_v k_p = 3\times 4 = 12`}</M> 是全部 3 个极点落在左半平面的充要条件；收敛至稳态后由 <M>{String.raw`k_i e_{ss} = 0`}</M> 立得 <M>{String.raw`e_{ss} = 0`}</M>。
                </>
              ),
            },
            {
              id: 'c',
              label: (
                <>
                  为了完全抵消恒定重力扰动，必须把积分增益调到足够大（<M>{String.raw`k_i > 12`}</M>）。
                </>
              ),
              feedback: (
                <>
                  刚好反了。只要系统稳定且 <M>{String.raw`k_i > 0`}</M>，任意正的积分增益都能消除恒定扰动静差；但超过 <M>{String.raw`k_v k_p = 12`}</M> 会让闭环极点冲进右半平面导致失稳。
                </>
              ),
            },
            {
              id: 'd',
              label: (
                <>
                  令 <M>{String.raw`k_i = 0`}</M>（纯 PD 控制）同样稳定，且恒定外扰下的稳态误差也是 <M>{String.raw`e_{ss} = 0`}</M>。
                </>
              ),
              feedback: (
                <>
                  纯 PD 控制虽然稳定（<M>{String.raw`k_v, k_p > 0`}</M>），但在恒定非零外扰下会留下永久静差 <M>{String.raw`e_{ss} = f_{\text{dist}}/k_p \neq 0`}</M>，这正是必须引入积分项 I 的根本原因。
                </>
              ),
            },
          ]}
        />

        <ReferenceVideos
          codes={['D4_07', 'D4_08', 'D4_09', 'D4_10', 'D4_11', 'D4_12', 'D4_13', 'D4_14', 'D4_15', 'D4_16', 'L8']}
        />
      </BlogSection>
    </BlogArticleShell>
  );
}
