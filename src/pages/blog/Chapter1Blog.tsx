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
import { InductionTileDemo, LogicTruthTableDemo } from '@/src/components/demos/Chapter1Demos';

const TOC: TocHeading[] = [
  { id: 'ch1-why', num: '01', title: '为什么机器人需要这门数学课？' },
  { id: 'ch1-vocab', num: '02', title: '看懂符号与 8 大数学词汇层级' },
  { id: 'ch1-map', num: '03', title: '5 大证明法全景选型决策图' },
  { id: 'ch1-direct-cases', num: '04', title: '直接证明 & 穷举分类证明（含例题）' },
  { id: 'ch1-contra', num: '05', title: '逆否命题证明（真值表交互 + 例题）' },
  { id: 'ch1-induction', num: '06', title: '数学归纳法（L 形拼图交互 + 例题）' },
  { id: 'ch1-contradiction', num: '07', title: '反证法与 √2 无理数完整拆解' },
  { id: 'ch1-cheatsheet', num: '08', title: '开卷考场 · 5 类英文证明黄金模板' },
];

export function Chapter1Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 01 · LECTURE 1"
      metaLine="Lecture 1 Part 1 & 2 · 零基础入门 · 覆盖全部 5 道课件证明例题"
      title="数学语言与五大证明法：从零读懂机器人论文与证明题"
      subtitle="刚打开机器人研究生课的英文课件，看到 ∀、∃、⇒、Lemma、Contrapositive 一头雾水？这一章把数学符号当成“外语语法”，再把五大证明法拆成可直接套用的 5 套固定招式，零基础也能写出严谨的英文数学证明。"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 1 part 1', label: 'Lecture 1 Part 1' },
        { id: 'Lecture 1 part 2', label: 'Lecture 1 Part 2' },
      ]}
      nextChapter={{ route: 'blog-ch2', label: '第 2 章 · 向量空间与基变换' }}
    >
      {/* 01 */}
      <BlogSection id="ch1-why" num="01" title="为什么机器人需要这门数学课？">
        <Prose>
          <p>
            在 Lecture 1 Part 1 中，教授开宗明义地画出了机器人的三大支柱：
            <strong>感知（Sensing &amp; Perception）</strong>、
            <strong>规划与控制（Planning &amp; Control）</strong>、
            <strong>执行驱动（Actuation）</strong>。这三大模块背后的底层语言，恰好就是本课程的三大板块：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>矩阵与线性代数（Lecture 2–6）：</strong>
              激光雷达看到一个障碍物，怎么把“车体坐标系”换算成“地图世界坐标系”？机械臂转了 6 个关节，末端抓手在哪？全靠基变换、矩阵分解与雅可比矩阵。
            </li>
            <li>
              <strong>动力学、控制与优化（Lecture 7–9）：</strong>
              怎么给电机施加恰到好处的力矩，让四足机器人（如 MIT Cheetah）走得稳不摔倒？全靠拉格朗日方程、二阶微分方程、PID 与李雅普诺夫稳定性证明。
            </li>
            <li>
              <strong>概率与状态估计（Lecture 10）：</strong>
              传感器永远有噪声，怎么融合视觉、IMU 与轮速计估计真实位置？全靠贝叶斯推断、多元高斯分布与卡尔曼滤波。
            </li>
          </ul>
          <p>
            而 <strong>Lecture 1 Part 2</strong> 的任务非常务实：在进入线代之前，先把<strong>数学符号怎么读</strong>、<strong>英文论文里各种定义/定理的区别</strong>以及<strong>考试必考的 5 种证明套路</strong>打通。
          </p>
        </Prose>

        <InlineVideoStrip
          label="本章配套本地视频（点击直接在液态玻璃弹窗播放，总计约 48 分钟）"
          codes={['D1_01', 'D1_02', 'D1_03', 'D1_04', 'D1_05', 'L1']}
        />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch1-vocab" num="02" title="看懂符号与 8 大数学词汇层级">
        <Prose>
          <p>
            很多零基础同学读英文题卡壳，不是逻辑不懂，而是卡在「符号像天书」。先把 Lecture 1 Part 2（P5–P14）最高频的逻辑与集合符号记住（它们几乎会出现在后面每一份作业题干里）：
          </p>
        </Prose>

        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card shade-2">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">符号</th>
                <th className="px-4 py-2.5">英文读法</th>
                <th className="px-4 py-2.5">白话含义与考题常见用法</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-2.5 font-mono"><M>{String.raw`\forall`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs">for all</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">「对任意一个」— 看到它，证明开头就要写 <em>Let x be an arbitrary...</em></td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono"><M>{String.raw`\exists`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs">there exists</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">「至少存在一个」— 证明它只需亲手构造出一个满足条件的例子</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono"><M>{String.raw`p \implies q`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs">p implies q</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">「如果 p 成立，那么 q 必然成立」（单向推导）</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono"><M>{String.raw`p \iff q`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs">p if and only if q (iff)</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">「当且仅当」— 证明它必须双向都证：先证 <M>{String.raw`p\Rightarrow q`}</M>，再证 <M>{String.raw`q\Rightarrow p`}</M>！</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono"><M>{String.raw`\sim p`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs">not p</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">命题的否定（逆否证明与反证法的核心工具）</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono"><M>{String.raw`\|x\|, A^T, A^{-1}`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs">norm, transpose, inverse</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">向量长度（范数）、矩阵转置、矩阵求逆</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Prose>
          <p>
            接着看课件 P14–P22 的 <strong>8 个核心英文数学词汇</strong>。你可以把整座数学大厦想象成盖房子——从最底层的地基一路往上搭：
          </p>
        </Prose>

        {/* Unvalley-style monochrome architectural SVG diagram (centered 520px inside 672px) */}
        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[560px] rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 520 220" className="h-auto w-full" role="img" aria-label="数学8大术语逻辑大厦图谱">
              {/* Row 1: Foundation */}
              <rect x="20" y="155" width="210" height="46" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="125" y="175" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Axiom 公理</text>
              <text x="125" y="191" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">不证自明的底层约定 (如 a+b=b+a)</text>

              <rect x="290" y="155" width="210" height="46" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="395" y="175" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Definition 定义</text>
              <text x="395" y="191" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">给概念起精确名字 (如偶数=2k)</text>

              {/* Arrows up */}
              <line x1="125" y1="155" x2="210" y2="122" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <line x1="395" y1="155" x2="310" y2="122" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              {/* Row 2: Proof helpers */}
              <rect x="115" y="82" width="290" height="40" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="260" y="100" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Lemma 引理 / Proposition 命题</text>
              <text x="260" y="114" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">经过 Proof (证明) 的阶段性小结论，用来铺路</text>

              <line x1="260" y1="82" x2="260" y2="58" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              {/* Row 3: Focal Theorem + Corollary + Conjecture */}
              <rect x="155" y="14" width="145" height="44" rx="22" fill="var(--qi-solid)" />
              <text x="227" y="34" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-solid-ink)">Theorem 定理</text>
              <text x="227" y="48" textAnchor="middle" fontSize="9.5" fill="var(--qi-solid-ink)" fillOpacity="0.78">核心重磅真命题</text>

              <line x1="300" y1="36" x2="338" y2="36" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="338" y="15" width="162" height="42" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="419" y="33" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Corollary 推论</text>
              <text x="419" y="47" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">顺手一步推出来的副产品</text>

              {/* Dashed Conjecture */}
              <rect x="20" y="15" width="115" height="42" rx="10" fill="transparent" stroke="var(--qi-ink-4)" strokeDasharray="4 3" />
              <text x="77" y="33" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--qi-muted)">Conjecture 猜想</text>
              <text x="77" y="47" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">还没证出来(哥德巴赫)</text>
            </svg>
            <p className="mt-2 text-center font-mono text-[11px] text-muted-foreground">
              课件实例：Theorem「自然数 ℕ 无上界」→ 顺手一步得到 Corollary「整数 ℤ 也无上界」
            </p>
          </div>
        </div>
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch1-map" num="03" title="5 大证明法全景选型决策图">
        <Prose>
          <p>
            零基础做证明题最大的恐惧是：<strong>「我到底该用哪种方法？」</strong>
            其实 Lecture 1 Part 2 教的 5 种方法各有明确的“触发暗号”，考场上看一眼题干关键词，5 秒钟就能选定武器：
          </p>
        </Prose>

        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card shade-2">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">方法名称</th>
                <th className="px-4 py-2.5">逻辑结构</th>
                <th className="px-4 py-2.5">看到什么题干立刻选它？</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">1. Direct Proof 直接证明</td>
                <td className="px-4 py-2.5 font-mono text-xs">p ⇒ … ⇒ q</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">条件 <M>p</M> 可以直接套定义展开（如「奇数 = 2k+1」「正交 = 内积为 0」）。</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">2. Exhaustion 穷举/分类</td>
                <td className="px-4 py-2.5 font-mono text-xs">Case 1, 2, …, k</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">能把所有可能切成有限几种情况（如除以 3 的余数只有 0, 1, -1；正负号分类）。</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">3. Contrapositive 逆否</td>
                <td className="px-4 py-2.5 font-mono text-xs">∼q ⇒ ∼p</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">条件 <M>p</M> 很复杂（如 <M>n^2</M> 是偶数），而结论 <M>q</M> 很干净（如 <M>n</M> 是偶数），倒过来好算得多！</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">4. Induction 数学归纳法</td>
                <td className="px-4 py-2.5 font-mono text-xs">P(1) &amp; P(k)⇒P(k+1)</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">题干出现 <strong>「for all n ≥ 1」</strong>、求和号或跟正整数 <M>n</M> 有关的公式。</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">5. Contradiction 反证法</td>
                <td className="px-4 py-2.5 font-mono text-xs">假设 ∼p ⇒ 矛盾</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">要证明<strong>「不存在」「唯一」「无理数」「不是…」</strong>等否定性陈述。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch1-direct-cases" num="04" title="直接证明 & 穷举分类证明（含例题）">
        <Prose>
          <p>
            <strong>直接证明（Direct Proof）</strong>是最朴素的套路：把题干的中文/英文词翻译成代数表达式，做两行中学代数整理，结论就自己掉出来了。
          </p>
        </Prose>

        <ExerciseBox
          source="Lecture 1 Part 2 · P25 例题 1"
          title="Direct Proof：证明两个奇数之和必为偶数"
          prompt={
            <div>
              <strong>Example:</strong> Prove that the sum of two odd integers is even.
            </div>
          }
          thinking={
            <>
              <p>
                不要靠“举个例子 3+5=8”来证明（举 100 个例子也证明不了全部整数！）。
                直接查定义：什么是奇数？<strong>能写成 <M>2k + 1</M>（<M>{String.raw`k \in \mathbb{Z}`}</M>）的整数</strong>。
              </p>
              <p>
                <strong>零基础易错点：</strong>两个奇数不一定相等，所以一定要用<strong>两个不同的字母</strong> <M>k_1, k_2</M>，千万不能都写成 <M>2k+1</M>！
              </p>
            </>
          }
          solution={
            <>
              <p>
                设 <M>n_1</M> 和 <M>n_2</M> 为任意两个奇数。由奇数定义，存在整数 <M>{String.raw`k_1, k_2 \in \mathbb{Z}`}</M> 使得：
              </p>
              <MathBlock>{String.raw`n_1 = 2k_1 + 1, \qquad n_2 = 2k_2 + 1`}</MathBlock>
              <p>将两式相加并提取公因数 2：</p>
              <MathBlock>{String.raw`n_1 + n_2 = (2k_1 + 1) + (2k_2 + 1) = 2(k_1 + k_2 + 1)`}</MathBlock>
              <p>
                因为 <M>k_1, k_2</M> 是整数，所以 <M>{String.raw`m = k_1 + k_2 + 1 \in \mathbb{Z}`}</M> 也是整数，因此 <M>n_1 + n_2 = 2m</M> 必为偶数。证毕（<M>{String.raw`\square`}</M>）。
              </p>
            </>
          }
        />

        <Prose>
          <p>
            <strong>穷举法 / 分类讨论（Proof by Exhaustion / Cases）</strong>的核心在于<strong>不重不漏</strong>：你必须先保证分出来的几种情况加起来覆盖了 100% 的全体对象，再把每一类单独搞定。著名的「四色定理」就是计算机把地图归约成 1482 种构型逐一穷举验证的。
          </p>
        </Prose>

        <ExerciseBox
          source="Lecture 1 Part 2 · P27 例题 2"
          title="Proof by Exhaustion：完全立方数除以 9 的余数规律"
          prompt={
            <div>
              <strong>Example:</strong> Prove that if an integer is a perfect cube (<M>n^3</M>), then it must be either a multiple of 9, 1 more than a multiple of 9, or 1 less than a multiple of 9.
            </div>
          }
          thinking={
            <>
              <p>
                看到目标是「9 的倍数」且式子是 <strong>立方 <M>n^3</M></strong>，马上联想到 <M>{String.raw`3^3 = 27 = 9 \times 3`}</M>！
              </p>
              <p>
                任何整数 <M>n</M> 除以 3，余数只可能是 0、1、2（其中余 2 等价于 <M>3p - 1</M>，展开对称更省事！）。这 3 类合起来 100% 穷尽了所有整数，分别求立方再把 9 提出来即可。
              </p>
            </>
          }
          solution={
            <>
              <p>任意整数 <M>{String.raw`n \in \mathbb{Z}`}</M> 按模 3 必然落入以下 3 种互不相交的情况之一（<M>{String.raw`p \in \mathbb{Z}`}</M>）：</p>
              <MathBlock>{String.raw`\begin{aligned}
\text{Case 1: } n = 3p &\implies n^3 = 27p^3 = 9(3p^3) && \text{（9 的倍数）} \\
\text{Case 2: } n = 3p + 1 &\implies n^3 = 27p^3 + 27p^2 + 9p + 1 = 9(3p^3 + 3p^2 + p) + 1 && \text{（比 9 的倍数多 1）} \\
\text{Case 3: } n = 3p - 1 &\implies n^3 = 27p^3 - 27p^2 + 9p - 1 = 9(3p^3 - 3p^2 + p) - 1 && \text{（比 9 的倍数少 1）}
\end{aligned}`}</MathBlock>
              <p>三种情况覆盖所有整数且各自成立，原命题得证（<M>{String.raw`\square`}</M>）。</p>
            </>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection id="ch1-contra" num="05" title="逆否命题证明（真值表交互 + 例题）">
        <Prose>
          <p>
            为什么有时候直接证明会走入死胡同？试着想一下这道题：「若 <M>n^2</M> 是偶数，证明 <M>n</M> 是偶数。」
            如果你硬从 <M>n^2 = 2k</M> 出发，开根号会得到 <M>{String.raw`n = \sqrt{2k}`}</M>——完全看不出 <M>n</M> 是不是偶数！
          </p>
          <p>
            这时就需要<strong>逆否命题（Contrapositive）</strong>：不直接证 <M>{String.raw`p \Rightarrow q`}</M>，而是转头证<strong>「若 <M>q</M> 不成立，则 <M>p</M> 也不成立（<M>{String.raw`\sim q \Rightarrow \sim p`}</M>）」</strong>。先通过下面的交互真值表彻底搞懂为什么它 100% 合法，而逆命题 <M>{String.raw`q \Rightarrow p`}</M> 却是陷阱：
          </p>
        </Prose>

        <LogicTruthTableDemo />

        <ExerciseBox
          source="Lecture 1 Part 2 · P31 例题 3"
          title="Proof by Contrapositive：若 n² 为偶数，则 n 为偶数"
          prompt={
            <div>
              <strong>Example:</strong> Let <M>n</M> be an integer. Prove that if <M>n^2</M> is even, then <M>n</M> is even.
            </div>
          }
          thinking={
            <>
              <p>
                记 <M>p</M>：「<M>n^2</M> 是偶数」，<M>q</M>：「<M>n</M> 是偶数」。
                它的逆否命题 <M>{String.raw`\sim q \Rightarrow \sim p`}</M> 是：<strong>「如果 <M>n</M> 是奇数，那么 <M>n^2</M> 也是奇数」</strong>。
              </p>
              <p>现在条件变成干净的 <M>n = 2k+1</M>，平方展开一秒出答案！</p>
            </>
          }
          solution={
            <>
              <p>我们证明其等价的逆否命题：若 <M>n</M> 为奇数，则 <M>n^2</M> 为奇数。</p>
              <p>设 <M>n</M> 为奇数，则存在整数 <M>{String.raw`k \in \mathbb{Z}`}</M> 使得 <M>n = 2k + 1</M>。两边平方：</p>
              <MathBlock>{String.raw`n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1`}</MathBlock>
              <p>
                因为 <M>{String.raw`2k^2 + 2k \in \mathbb{Z}`}</M>，故 <M>n^2</M> 为奇数。
                逆否命题成立，从而原命题「若 <M>n^2</M> 为偶数，则 <M>n</M> 为偶数」必成立（<M>{String.raw`\square`}</M>）。
              </p>
            </>
          }
          checkAndTemplate={
            <p>
              <strong>重要伏笔：</strong>记住这个小结论！等下在第 7 节用反证法证明 <M>{String.raw`\sqrt{2}`}</M> 是无理数时，要连续调用这个结论<strong>两次</strong>！
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection id="ch1-induction" num="06" title="数学归纳法（L 形拼图交互 + 例题）">
        <Prose>
          <p>
            数学归纳法（Proof by Induction）就像推倒无穷多张<strong>多米诺骨牌</strong>。要让从第 1 张到第无穷张全部倒下，只需要做好两件事：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>Base Case（奠基步）：</strong>亲手推倒第 1 张骨牌——验证 <M>n = 1</M> 时等式 <M>P(1)</M> 成立。
            </li>
            <li>
              <strong>Inductive Step（归纳步）：</strong>证明「只要第 <M>k</M> 张倒了（这是你的<strong>归纳假设</strong>，可以直接拿来当已知条件用！），就一定会撞倒第 <M>k+1</M> 张」，即 <M>{String.raw`P(k) \implies P(k+1)`}</M>。
            </li>
          </ul>
          <p>
            先来玩一下 Lecture 1 P33 经典例题的几何直觉——拖动滑块亲眼看为什么前 <M>n</M> 个奇数相加永远恰好拼成一个正方形：
          </p>
        </Prose>

        <InductionTileDemo />

        <ExerciseBox
          source="Lecture 1 Part 2 · P33 例题 4"
          title="Proof by Induction：前 n 个正奇数之和等于 n²"
          prompt={
            <div>
              <strong>Example:</strong> Prove that for all integers <M>{String.raw`n \ge 1`}</M>,
              <MathBlock>{String.raw`1 + 3 + 5 + \cdots + (2n - 1) = n^2`}</MathBlock>
            </div>
          }
          thinking={
            <>
              <p>
                归纳法核心秘诀：<strong>在 <M>n = k+1</M> 的左边式子里，把前 <M>k</M> 项打包，强行替换成归纳假设的 <M>k^2</M>！</strong>
              </p>
              <p>
                注意第 <M>k+1</M> 项是把 <M>2n-1</M> 里的 <M>n</M> 换成 <M>(k+1)</M>，即 <M>2(k+1)-1 = 2k+1</M>。
              </p>
            </>
          }
          solution={
            <>
              <p>记命题 <M>P(n)</M> 为 <M>{String.raw`1 + 3 + \cdots + (2n-1) = n^2`}</M>。</p>
              <p>
                <strong>(a) Base case (<M>n = 1</M>)：</strong>左边 <M>= 1</M>，右边 <M>= 1^2 = 1</M>，左边 = 右边，故 <M>P(1)</M> 成立。
              </p>
              <p>
                <strong>(b) Inductive step：</strong>假设对某个整数 <M>{String.raw`k \ge 1`}</M>，<M>P(k)</M> 成立，即：
              </p>
              <MathBlock>{String.raw`1 + 3 + 5 + \cdots + (2k - 1) = k^2 \quad \text{(Inductive Hypothesis)}`}</MathBlock>
              <p>现在考察 <M>n = k + 1</M> 时的左式，并代入归纳假设：</p>
              <MathBlock>{String.raw`\begin{aligned}
\underbrace{1 + 3 + \cdots + (2k - 1)}_{=\, k^2 \text{（由归纳假设）}} + \bigl(2(k+1) - 1\bigr) &= k^2 + (2k + 1) \\
&= (k + 1)^2
\end{aligned}`}</MathBlock>
              <p>
                因此 <M>P(k+1)</M> 成立。由数学归纳法原理，对所有 <M>{String.raw`n \ge 1`}</M>，原等式恒成立（<M>{String.raw`\square`}</M>）。
              </p>
            </>
          }
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection id="ch1-contradiction" num="07" title="反证法与 √2 无理数完整拆解">
        <Prose>
          <p>
            <strong>反证法（Proof by Contradiction）</strong>的思路像侦探破案：你要证明「嫌疑人不是凶手」，直接找证据很难；那就先故意假设「他就是凶手」，顺着这条假路一步步推理，如果推出「他当时同时在北京和上海」这种<strong>荒谬矛盾（<M>R</M> 且 <M>{String.raw`\sim R`}</M>）</strong>，就说明最初的假设错了，原命题必然为真！
          </p>
        </Prose>

        <StepWalkthrough
          title="分步透视 · 为什么 √2 不可能是分数？(4 步逻辑链)"
          steps={[
            {
              label: '故意反设 + 约分到最简',
              content: (
                <>
                  <p>
                    假设 <M>{String.raw`\sqrt{2}`}</M> 是<strong>有理数</strong>。那它一定能写成最简分数 <M>{String.raw`\sqrt{2} = \frac{a}{b}`}</M>，其中 <M>{String.raw`a, b \in \mathbb{Z}`}</M>，<M>{String.raw`b \ne 0`}</M>，且<strong> <M>a, b</M> 互质（没有公因数，不能再同时除以 2）</strong>。
                  </p>
                  <p>记住「互质」这个伏笔——它就是我们等下要引爆的矛盾！</p>
                </>
              ),
            },
            {
              label: '两边平方，推出 a 是偶数',
              content: (
                <>
                  <p>把 <M>{String.raw`\sqrt{2} = \frac{a}{b}`}</M> 两边平方并去分母：</p>
                  <MathBlock>{String.raw`2 = \frac{a^2}{b^2} \implies a^2 = 2b^2`}</MathBlock>
                  <p>
                    这说明 <M>a^2</M> 是 2 的倍数（偶数）。调用前面第 5 节刚证好的逆否结论「若 <M>a^2</M> 为偶，则 <M>a</M> 为偶」，立刻得到：<strong><M>a</M> 必为偶数</strong>，可写成 <M>a = 2k</M>。
                  </p>
                </>
              ),
            },
            {
              label: '回代，推出 b 也是偶数',
              content: (
                <>
                  <p>把 <M>a = 2k</M> 代回 <M>a^2 = 2b^2</M>：</p>
                  <MathBlock>{String.raw`(2k)^2 = 2b^2 \implies 4k^2 = 2b^2 \implies b^2 = 2k^2`}</MathBlock>
                  <p>
                    同理，<M>b^2</M> 也是偶数，再次调用第 5 节结论，得到：<strong><M>b</M> 也必为偶数</strong>！
                  </p>
                </>
              ),
            },
            {
              label: '引爆矛盾，收网得证',
              content: (
                <>
                  <p>
                    既然 <M>a</M> 和 <M>b</M> <strong>都是偶数</strong>，它们就拥有公因数 2——这与第 1 步「<M>a/b</M> 已约分为最简分数（<M>a, b</M> 互质）」<strong>彻底矛盾！</strong>
                  </p>
                  <p>
                    因此最初的假设「<M>{String.raw`\sqrt{2}`}</M> 是有理数」必然错误，从而 <strong><M>{String.raw`\sqrt{2}`}</M> 必为无理数</strong>（<M>{String.raw`\square`}</M>）。
                  </p>
                </>
              ),
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 1 Part 2 · P34 例题 5"
          title="Proof by Contradiction：证明 √2 是无理数（英文规范答卷版）"
          prompt={
            <div>
              <strong>Example:</strong> Prove that <M>{String.raw`\sqrt{2}`}</M> is an irrational number.
            </div>
          }
          thinking={
            <p>
              千万不要漏写 <strong>「in lowest terms / coprime（互质）」</strong>！如果没写这一句，推出 <M>a, b</M> 都是偶数根本不算矛盾。
            </p>
          }
          solution={
            <div className="rounded-xl bg-(--qi-wash) p-4 font-mono text-[13px] leading-relaxed text-foreground">
              <p><strong>Proof.</strong> Suppose for the sake of contradiction that √2 is rational. Then there exist integers a, b (b ≠ 0) with gcd(a, b) = 1 (in lowest terms) such that √2 = a/b.</p>
              <p className="mt-2">Squaring both sides gives a² = 2b², so a² is even. By the contrapositive result proved earlier, a must be even; hence a = 2k for some integer k.</p>
              <p className="mt-2">Substituting a = 2k yields 4k² = 2b², so b² = 2k², which implies b² is even and therefore b is also even.</p>
              <p className="mt-2">Thus both a and b share a common factor of 2, contradicting gcd(a, b) = 1. Therefore, √2 is irrational. ∎</p>
            </div>
          }
        />
      </BlogSection>

      {/* 08 */}
      <BlogSection id="ch1-cheatsheet" num="08" title="开卷考场 · 5 类英文证明黄金模板">
        <BlogCallout kind="template" title="直接抄进你的开卷手册 P1（考场看到证明题照句式填空）">
          <ul className="qi-arrow-list">
            <li>
              <strong>Direct Proof：</strong>
              <code>Let x satisfy [assumption]. By definition of ..., there exists ... Therefore [conclusion]. ∎</code>
            </li>
            <li>
              <strong>Proof by Cases：</strong>
              <code>We consider all exhaustive cases: Case 1 (...); Case 2 (...). Since all cases yield [conclusion], the statement holds. ∎</code>
            </li>
            <li>
              <strong>Contrapositive：</strong>
              <code>We prove the equivalent contrapositive: if [∼q], then [∼p]. Assume [∼q] ... Hence [∼p]. Therefore p ⇒ q. ∎</code>
            </li>
            <li>
              <strong>Induction：</strong>
              <code>Base case (n=1): LHS = ..., RHS = ..., so P(1) holds. Inductive hypothesis: assume P(k) holds for some k ≥ 1. For n = k+1, [substitute P(k)] = ... Hence P(k+1) holds. By induction, P(n) holds for all n ≥ 1. ∎</code>
            </li>
            <li>
              <strong>Contradiction：</strong>
              <code>Suppose for the sake of contradiction that [∼p] holds. Then ... This contradicts [known fact/assumption]. Hence [p] must be true. ∎</code>
            </li>
          </ul>
        </BlogCallout>
      </BlogSection>
    </BlogArticleShell>
  );
}
