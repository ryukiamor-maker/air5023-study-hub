import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  CompareDuo,
  ConceptCard,
  ConceptCheck,
  ExerciseBox,
  Prose,
  ReferenceVideos,
  StepList,
  TheoremCard,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import { InductionTileDemo, LogicTruthTableDemo } from '@/src/components/demos/Chapter1Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch1-lang', num: '01', title: '符号与术语体系', role: '读懂题意' },
  { id: 'ch1-logic', num: '02', title: '命题与逻辑等价', role: '推理依据' },
  { id: 'ch1-direct', num: '03–06', title: '五大证明方法', role: '逐一精讲' },
  { id: 'ch1-guide', num: '07', title: '选型与英文模板', role: '考场规范' },
];

const TOC: TocHeading[] = [
  { id: 'ch1-lang', num: '01', title: '数学语言：常用符号与 8 大术语层级' },
  { id: 'ch1-logic', num: '02', title: '条件命题与逻辑等价（真值表）' },
  { id: 'ch1-direct', num: '03', title: '直接证明与分类穷举证明' },
  { id: 'ch1-contra', num: '04', title: '逆否命题证明' },
  { id: 'ch1-induction', num: '05', title: '数学归纳法' },
  { id: 'ch1-contradiction', num: '06', title: '反证法与 √2 无理数证明' },
  { id: 'ch1-guide', num: '07', title: '证明方法选型对照与英文写作规范' },
];

export function Chapter1Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 01 · LECTURE 1"
      title="数学语言与五大证明方法"
      subtitle="本课程涵盖线性代数（L2–6）、动力学与控制（L7–9）及概率估计（L10）。本章从零梳理英文课件中的数学符号、命题逻辑与五种基本证明结构，使你无需额外基础即可读懂题干并写出规范的英文证明。"
      roadmap={ROADMAP}
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 1 part 1', label: 'Lecture 1 Part 1' },
        { id: 'Lecture 1 part 2', label: 'Lecture 1 Part 2' },
      ]}
      nextChapter={{ route: 'blog-ch2', label: '第 2 章 · 向量空间与基变换' }}
    >
      {/* 01 */}
      <BlogSection
        id="ch1-lang"
        num="01"
        title="数学语言：常用符号与 8 大术语层级"
        bridge="做证明题的第一步是准确翻译英文题干中的量词、逻辑符号与数集记号。"
      >
        <Prose>
          <p>
            机器人与数学课程的英文讲义使用高度精炼的符号系统。下面列出 Lecture 1 Part 2（P5–P14）及后续作业中最高频的记号，重点关注<strong>每种符号在证明中对应的书写动作</strong>：
          </p>
        </Prose>

        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card ring-1 ring-inset ring-border shade-1">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-foreground">
                <th className="px-4 py-2.5">符号</th>
                <th className="px-4 py-2.5">英文读法</th>
                <th className="px-4 py-2.5">含义与证明时的对应写法</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\forall`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">for all</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「对任意一个」。不能用具体数字举例代替证明，开头必须引入任意元素：<em>Let x be an arbitrary ...</em>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\exists`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">there exists</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「至少存在一个」。只需构造出一个满足条件的具体对象即可完成证明。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`p \implies q`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">p implies q</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「如果 <M>p</M> 成立，则 <M>q</M> 成立」（单向推出）。<M>p</M> 为已知前提，<M>q</M> 为待证结论。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`p \iff q`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">if and only if (iff)</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「当且仅当」（充要条件）。必须<strong>双向分别证明</strong>：先证 <M>{String.raw`p \Rightarrow q`}</M>，再证 <M>{String.raw`q \Rightarrow p`}</M>。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\sim p`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">not p</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  命题 <M>p</M> 的否定（有时也记为 <M>{String.raw`\neg p`}</M>）。注意量词的否定互换：<M>{String.raw`\sim(\forall x, P(x)) \iff \exists x, \sim P(x)`}</M>。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\mathbb{N},\mathbb{Z},\mathbb{Q},\mathbb{R},\mathbb{C}`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">number sets</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  依次表示自然数集、整数集、有理数集（可写成整数比 <M>a/b</M>）、实数集与复数集。<M>{String.raw`x \in \mathbb{Z}`}</M> 表示「<M>x</M> 是整数」。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\|x\|, A^T, A^{-1}`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">norm, transpose, inverse</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  分别表示向量的长度（范数）、矩阵的转置（行列互换）与矩阵的逆（第 2–3 章核心记号）。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Prose>
          <p>
            除了符号之外，英文讲义还会用 8 个固定术语标明每条数学陈述在推理链中的地位（P14–P22）。它们自底向上构成一座严格的逻辑大厦：
          </p>
        </Prose>

        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full rounded-2xl bg-card p-5 ring-1 ring-inset ring-border shade-1">
            <svg viewBox="0 0 560 232" className="h-auto w-full" role="img" aria-label="数学8大术语逻辑依赖关系图">
              {/* Tier 1: Foundations */}
              <rect x="24" y="164" width="230" height="48" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="139" y="185" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">Axiom（公理）</text>
              <text x="139" y="201" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">无需证明的底层基本规则（如加法交换律）</text>

              <rect x="306" y="164" width="230" height="48" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="421" y="185" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">Definition（定义）</text>
              <text x="421" y="201" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">精确界定概念含义（如偶数 = 2k, k ∈ ℤ）</text>

              {/* Connectors Tier 1 -> 2 */}
              <line x1="139" y1="164" x2="230" y2="128" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <line x1="421" y1="164" x2="330" y2="128" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              {/* Tier 2: Lemma / Proposition */}
              <rect x="130" y="84" width="300" height="44" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="280" y="103" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">Lemma（引理） / Proposition（命题）</text>
              <text x="280" y="119" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">经 Proof（证明）确立的过渡性结论，用于支撑主定理</text>

              {/* Connector Tier 2 -> 3 */}
              <line x1="280" y1="84" x2="280" y2="60" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              {/* Tier 3: Theorem + Corollary + Conjecture */}
              <rect x="190" y="14" width="180" height="46" rx="23" fill="var(--qi-solid)" />
              <text x="280" y="34" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--qi-solid-ink)">Theorem（定理）</text>
              <text x="280" y="50" textAnchor="middle" fontSize="9.8" fill="var(--qi-solid-ink)" fillOpacity="0.78">经过严格证明的核心重要结论</text>

              <line x1="370" y1="37" x2="404" y2="37" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="404" y="15" width="136" height="44" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="472" y="34" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Corollary（推论）</text>
              <text x="472" y="49" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">由定理直接推出的副结论</text>

              <rect x="24" y="15" width="136" height="44" rx="10" fill="transparent" stroke="var(--qi-ink-4)" strokeDasharray="4 3" />
              <text x="92" y="34" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-muted)">Conjecture（猜想）</text>
              <text x="92" y="49" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">尚未被证明的推测陈述</text>
            </svg>
            <p className="mt-2.5 text-center text-small text-muted-foreground">
              课件示例：由 Theorem「自然数集 <M>{String.raw`\mathbb{N}`}</M> 无上界」，一步即可推出 Corollary「整数集 <M>{String.raw`\mathbb{Z}`}</M> 也无上界」。
            </p>
          </div>
        </div>
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch1-logic"
        num="02"
        title="条件命题与逻辑等价（真值表）"
        bridge="在学习具体证明方法之前，必须先厘清条件命题 p ⇒ q 的真假判定，以及为什么某些命题变形可以合法替代原命题。"
      >
        <ConceptCard
          term="条件命题的四种形式"
          english="Conditional Statements"
          example={
            <>
              以「若一个整数能被 4 整除（<M>p</M>），则它是偶数（<M>q</M>）」为例：
              <br />
              • <strong>逆否命题</strong>「若不是偶数，则不能被 4 整除」为<strong>真</strong>（与原命题等价）；
              <br />
              • <strong>逆命题</strong>「若是偶数，则能被 4 整除」为<strong>假</strong>（反例：6 是偶数但不能被 4 整除）。
            </>
          }
        >
          <p>
            对于给定的原命题 <M>{String.raw`p \implies q`}</M>（读作“若 <M>p</M> 则 <M>q</M>”），共有三种常见变形：
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>逆否命题（Contrapositive）：</strong><M>{String.raw`\sim q \implies \sim p`}</M>（先各自取反，再交换方向）——<strong>与原命题完全逻辑等价</strong>。
            </li>
            <li>
              <strong>逆命题（Converse）：</strong><M>{String.raw`q \implies p`}</M>（只交换方向，不取反）——<strong>与原命题不等价</strong>。
            </li>
            <li>
              <strong>否命题（Inverse）：</strong><M>{String.raw`\sim p \implies \sim q`}</M>（只取反，不交换方向）——<strong>与原命题不等价</strong>（它等价于逆命题）。
            </li>
          </ul>
          <p>
            特别注意真值规则：条件命题 <M>{String.raw`p \implies q`}</M> <strong>仅在「前提 <M>p</M> 为真且结论 <M>q</M> 为假」时为假</strong>；只要前提 <M>p</M> 为假，无论 <M>q</M> 真假，该蕴含承诺都没有被违背，因此整体记为真。
          </p>
        </ConceptCard>

        <LogicTruthTableDemo />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch1-direct"
        num="03"
        title="直接证明与分类穷举证明"
        bridge="掌握基本定义与逻辑规则后，我们先学习最直观的两种正向证明方法：直接沿定义推导，以及在情况有限时分情况逐一验证。"
      >
        <ConceptCard
          term="方法一：直接证明"
          english="Direct Proof (p ⇒ q)"
        >
          <p>
            <strong>适用场景：</strong>前提 <M>p</M> 可以直接翻译成明确的代数表达式（如奇数、偶数、整除性、正交等定义）。
          </p>
          <p>
            <strong>操作路径：</strong>假设前提 <M>p</M> 成立 → 套用相关数学定义展开成代数式 → 通过恒等变形推导至满足结论 <M>q</M> 的定义形式。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 1 Part 2 · P25 例题 1"
          title="直接证明：两个奇数之和必为偶数"
          prompt={
            <div>
              <strong>Example:</strong> Prove that the sum of two odd integers is even.
            </div>
          }
          thinking={
            <>
              <p>
                先明确定义：整数 <M>n</M> 为奇数当且仅当存在整数 <M>k</M> 使得 <M>n = 2k + 1</M>；整数 <M>m</M> 为偶数当且仅当存在整数 <M>r</M> 使得 <M>m = 2r</M>。
              </p>
              <p>
                <strong>关键细节：</strong>题目涉及两个<strong>任意</strong>奇数，它们不一定相等，因此必须使用两个独立的整数参数 <M>k_1, k_2</M>，绝不能都写成同一个 <M>2k + 1</M>。
              </p>
            </>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '按奇数定义设出两个一般奇数',
                  body: (
                    <>
                      <p>设 <M>n_1, n_2</M> 为任意两个奇数。由奇数定义，存在整数 <M>{String.raw`k_1, k_2 \in \mathbb{Z}`}</M> 使得：</p>
                      <MathBlock>{String.raw`n_1 = 2k_1 + 1, \qquad n_2 = 2k_2 + 1`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '相加并整理为偶数的标准形式 2m',
                  body: (
                    <>
                      <MathBlock>{String.raw`n_1 + n_2 = (2k_1 + 1) + (2k_2 + 1) = 2k_1 + 2k_2 + 2 = 2(k_1 + k_2 + 1)`}</MathBlock>
                      <p>
                        由于整数对加法封闭，<M>{String.raw`m = k_1 + k_2 + 1`}</M> 仍为整数，故 <M>n_1 + n_2 = 2m</M> 满足偶数定义。证毕（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
        />

        <ConceptCard
          term="方法二：分类穷举证明"
          english="Proof by Exhaustion / Cases"
        >
          <p>
            <strong>适用场景：</strong>无法用一条统一式子一步证明，但所有研究对象可以被拆分成<strong>有限种情况</strong>（例如按奇偶性分为 2 类，或按除以 3 的余数分为 3 类）。
          </p>
          <p>
            <strong>核心要求：</strong>分类必须做到<strong>完备（覆盖 100% 对象，不漏掉任何可能）</strong>，随后对每一类分别使用直接证明。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 1 Part 2 · P27 例题 2"
          title="分类证明：完全立方数除以 9 的余数规律"
          prompt={
            <div>
              <strong>Example:</strong> Prove that if an integer is a perfect cube (<M>n^3</M>), then it must be either a multiple of 9, 1 more than a multiple of 9, or 1 less than a multiple of 9.
            </div>
          }
          thinking={
            <>
              <p>
                目标与「9 的倍数」有关，而 <M>{String.raw`3^3 = 27 = 9 \times 3`}</M> 天然包含因数 9。因此将任意整数 <M>n</M> 按<strong>除以 3 的余数</strong>分类是最自然的选择。
              </p>
              <p>
                任何整数除以 3 的余数只能是 0、1 或 2。其中「余 2」即 <M>3q + 2 = 3(q+1) - 1</M>，改写为 <M>3p - 1</M> 可以让展开式与 <M>3p + 1</M> 对称，计算更简洁。展开时用到完全立方公式 <M>{String.raw`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3`}</M>。
              </p>
            </>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '将全体整数完备地划分为 3 类',
                  body: (
                    <p>
                      任意整数 <M>{String.raw`n \in \mathbb{Z}`}</M> 必然可以写成以下三种形式之一（其中 <M>{String.raw`p \in \mathbb{Z}`}</M>）：<M>n = 3p</M>、<M>n = 3p + 1</M> 或 <M>n = 3p - 1</M>。
                    </p>
                  ),
                },
                {
                  title: '逐类展开立方并提取公因数 9',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\text{Case 1: } n = 3p &\implies n^3 = (3p)^3 = 27p^3 = 9(3p^3) \\
\text{Case 2: } n = 3p + 1 &\implies n^3 = 27p^3 + 27p^2 + 9p + 1 = 9(3p^3 + 3p^2 + p) + 1 \\
\text{Case 3: } n = 3p - 1 &\implies n^3 = 27p^3 - 27p^2 + 9p - 1 = 9(3p^3 - 3p^2 + p) - 1
\end{aligned}`}</MathBlock>
                      <p>
                        括号内的 <M>3p^3</M>、<M>3p^3+3p^2+p</M> 与 <M>3p^3-3p^2+p</M> 均为整数，因此三种情况依次对应「9 的倍数」「比 9 的倍数多 1」「比 9 的倍数少 1」。所有可能均已穷尽，命题得证（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection
        id="ch1-contra"
        num="04"
        title="逆否命题证明"
        bridge="当直接从前提 p 出发会遇到开方、除法等难以展开的阻碍时，可以调用第 02 节建立的逻辑等价性，转而证明逆否命题。"
      >
        <ConceptCard
          term="方法三：逆否命题证明"
          english="Proof by Contrapositive (∼q ⇒ ∼p)"
        >
          <p>
            <strong>理论依据：</strong>由第 02 节真值表可知，<M>{String.raw`(p \implies q) \iff (\sim q \implies \sim p)`}</M>。证明后者就等价于证明了原命题。
          </p>
          <p>
            <strong>典型信号：</strong>前提 <M>p</M> 是高次式或复杂组合（如 <M>n^2</M> 是偶数），而结论 <M>q</M> 结构非常简单（如 <M>n</M> 是偶数）。若正面从 <M>n^2 = 2k</M> 开根号会得到 <M>{String.raw`n = \sqrt{2k}`}</M>，无法判断奇偶性；改从 <M>{String.raw`\sim q`}</M>（<M>n</M> 为奇数）出发则可直接平方展开。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 1 Part 2 · P31 例题 3"
          title="逆否证明：若整数 n² 为偶数，则 n 为偶数"
          prompt={
            <div>
              <strong>Example:</strong> Let <M>n</M> be an integer. Prove that if <M>n^2</M> is even, then <M>n</M> is even.
            </div>
          }
          thinking={
            <p>
              记 <M>p</M> 为「<M>n^2</M> 是偶数」，<M>q</M> 为「<M>n</M> 是偶数」。整数非偶即奇，因此逆否命题 <M>{String.raw`\sim q \implies \sim p`}</M> 为：「若 <M>n</M> 是奇数，则 <M>n^2</M> 是奇数」。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '写出等价的逆否命题并设出前提',
                  body: (
                    <p>
                      转证其等价逆否命题：若 <M>n</M> 为奇数，则 <M>n^2</M> 为奇数。设 <M>n</M> 为奇数，则存在整数 <M>{String.raw`k \in \mathbb{Z}`}</M> 使得 <M>n = 2k + 1</M>。
                    </p>
                  ),
                },
                {
                  title: '两边平方并化为奇数标准形式 2m + 1',
                  body: (
                    <>
                      <MathBlock>{String.raw`n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1`}</MathBlock>
                      <p>
                        因为 <M>{String.raw`2k^2 + 2k \in \mathbb{Z}`}</M>，所以 <M>n^2</M> 为奇数。逆否命题成立，故原命题成立（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>与后续章节的联系：</strong>本例题结论将在第 06 节「证明 <M>{String.raw`\sqrt{2}`}</M> 是无理数」中作为已知引理被连续调用两次。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch1-induction"
        num="05"
        title="数学归纳法"
        bridge="前三种方法处理固定个数的对象；当需要一次性证明对所有正整数 n ≥ 1（无穷多种情形）都成立的等式或不等式时，就需要引入数学归纳法。"
      >
        <ConceptCard
          term="方法四：数学归纳法"
          english="Proof by Mathematical Induction"
        >
          <p>
            要证明与正整数 <M>n</M> 有关的命题 <M>P(n)</M> 对一切 <M>{String.raw`n \ge 1`}</M> 成立，只需完成两个步骤：
          </p>
          <ol className="flex flex-col gap-1.5 pl-5 list-decimal">
            <li>
              <strong>奠基步（Base Case）：</strong>直接验证起始值 <M>n = 1</M> 时 <M>P(1)</M> 成立。
            </li>
            <li>
              <strong>归纳步（Inductive Step）：</strong>假设对某个正整数 <M>k \ge 1</M>，<M>P(k)</M> 成立（称为<strong>归纳假设 Inductive Hypothesis</strong>），在此假设下严格推出 <M>P(k+1)</M> 也成立。
            </li>
          </ol>
          <p>
            <strong>为什么这不是循环论证？</strong>归纳步并没有声称「结论对所有 <M>n</M> 成立」，它证明的是一个条件蕴含关系 <M>{String.raw`P(k) \implies P(k+1)`}</M>。配合起点 <M>P(1)</M>，便自动串联起 <M>{String.raw`P(1) \Rightarrow P(2) \Rightarrow P(3) \Rightarrow \cdots`}</M> 直至无穷。
          </p>
        </ConceptCard>

        <InductionTileDemo />

        <ExerciseBox
          source="Lecture 1 Part 2 · P33 例题 4"
          title="数学归纳法：前 n 个正奇数之和等于 n²"
          prompt={
            <div>
              <strong>Example:</strong> Prove that for all integers <M>{String.raw`n \ge 1`}</M>,
              <MathBlock>{String.raw`1 + 3 + 5 + \cdots + (2n - 1) = n^2`}</MathBlock>
            </div>
          }
          thinking={
            <p>
              归纳法计算的核心技巧是：写出 <M>n = k + 1</M> 的左式后，将前 <M>k</M> 项打包整体替换为归纳假设 <M>k^2</M>，再将第 <M>k+1</M> 项 <M>2(k+1)-1 = 2k+1</M> 并入，因式分解即可得到目标右式 <M>(k+1)^2</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '奠基步（Base Case）：验证 n = 1',
                  body: (
                    <p>
                      当 <M>n = 1</M> 时，左式 <M>= 2(1) - 1 = 1</M>，右式 <M>= 1^2 = 1</M>，左右相等，故 <M>P(1)</M> 成立。
                    </p>
                  ),
                },
                {
                  title: '写出归纳假设（Inductive Hypothesis）',
                  body: (
                    <>
                      <p>假设对某个正整数 <M>{String.raw`k \ge 1`}</M>，命题 <M>P(k)</M> 成立，即：</p>
                      <MathBlock>{String.raw`1 + 3 + 5 + \cdots + (2k - 1) = k^2`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '归纳步（Inductive Step）：推导 n = k + 1',
                  body: (
                    <>
                      <p>
                        当 <M>n = k + 1</M> 时，左式最后一项为 <M>2(k+1) - 1 = 2k + 1</M>。将前 <M>k</M> 项替换为归纳假设 <M>k^2</M>：
                      </p>
                      <MathBlock>{String.raw`\begin{aligned}
\underbrace{1 + 3 + \cdots + (2k - 1)}_{=\, k^2 \text{（代入归纳假设）}} + \bigl(2(k+1) - 1\bigr) &= k^2 + (2k + 1) \\
&= (k + 1)^2
\end{aligned}`}</MathBlock>
                      <p>
                        这恰好等于 <M>n = k + 1</M> 时的右式，故 <M>P(k+1)</M> 成立。由数学归纳法原理，原等式对所有 <M>{String.raw`n \ge 1`}</M> 恒成立（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection
        id="ch1-contradiction"
        num="06"
        title="反证法与 √2 无理数证明"
        bridge="最后一种方法是反证法，专用于证明「不存在」「无理数」「唯一性」等难以正面构造的否定性结论。"
      >
        <ConceptCard
          term="方法五：反证法"
          english="Proof by Contradiction"
        >
          <p>
            <strong>逻辑结构：</strong>要证明命题 <M>p</M> 为真，先暂时假设其否定 <M>{String.raw`\sim p`}</M> 成立，并结合已知定义与定理进行严格推导。如果推出一个逻辑矛盾（同时出现某个陈述 <M>R</M> 及其否定 <M>{String.raw`\sim R`}</M>），说明假设 <M>{String.raw`\sim p`}</M> 不可能成立，从而原命题 <M>p</M> 必为真。
          </p>
          <p>
            <strong>本题前置定义（有理数与互质）：</strong>一个实数称为有理数，当且仅当它能写成两个整数之比 <M>a/b</M>（<M>b \ne 0</M>）。通过把分子分母同时除以最大公因数，<strong>任何有理数都可以写成最简分数形式</strong>，即满足 <M>{String.raw`\gcd(a, b) = 1`}</M>（<M>a, b</M> 互质，不再含有大于 1 的公因数）。
          </p>
        </ConceptCard>

        <ExerciseBox
          source="Lecture 1 Part 2 · P34 例题 5"
          title="反证法：证明 √2 是无理数（含英文标准答卷）"
          prompt={
            <div>
              <strong>Example:</strong> Prove that <M>{String.raw`\sqrt{2}`}</M> is an irrational number.
            </div>
          }
          thinking={
            <p>
              直接证明一个数「不能写成任何分数」无从下手，因此改用反证法：假设 <M>{String.raw`\sqrt{2} = a/b`}</M> 且已约分为最简分数（<M>{String.raw`\gcd(a,b)=1`}</M>），随后连续两次利用第 04 节的结论「若平方为偶，则原数为偶」，推出 <M>a, b</M> 均为偶数，与互质前提直接矛盾。
            </p>
          }
          solution={
            <>
              <StepList
                steps={[
                  {
                    title: '反设 √2 为有理数，并写成最简分数',
                    body: (
                      <p>
                        假设 <M>{String.raw`\sqrt{2}`}</M> 是有理数，则存在整数 <M>{String.raw`a, b \in \mathbb{Z}`}</M>（<M>b \ne 0</M>），满足 <M>{String.raw`\gcd(a, b) = 1`}</M>（最简分数），使得 <M>{String.raw`\sqrt{2} = \frac{a}{b}`}</M>。
                      </p>
                    ),
                  },
                  {
                    title: '两边平方，推出分子 a 为偶数',
                    body: (
                      <>
                        <MathBlock>{String.raw`2 = \frac{a^2}{b^2} \implies a^2 = 2b^2`}</MathBlock>
                        <p>
                          因为 <M>b^2</M> 是整数，故 <M>a^2</M> 是偶数。调用第 04 节已证结论，得 <M>a</M> 必为偶数，于是可设 <M>a = 2k</M>（<M>{String.raw`k \in \mathbb{Z}`}</M>）。
                        </p>
                      </>
                    ),
                  },
                  {
                    title: '回代消元，推出分母 b 也是偶数',
                    body: (
                      <>
                        <MathBlock>{String.raw`(2k)^2 = 2b^2 \implies 4k^2 = 2b^2 \implies b^2 = 2k^2`}</MathBlock>
                        <p>
                          同理，<M>b^2</M> 为偶数，再次调用第 04 节结论，得 <M>b</M> 也为偶数。
                        </p>
                      </>
                    ),
                  },
                  {
                    title: '指出矛盾并得出结论',
                    body: (
                      <p>
                        <M>a</M> 与 <M>b</M> 同为偶数意味着它们共有公因数 2，与第 1 步「<M>{String.raw`\gcd(a, b) = 1`}</M>」矛盾。因此反设不成立，<M>{String.raw`\sqrt{2}`}</M> 必为无理数（<M>{String.raw`\square`}</M>）。
                      </p>
                    ),
                  },
                ]}
              />

              <div className="mt-2 rounded-xl bg-(--qi-wash) p-4 font-mono text-[12.5px] leading-relaxed text-foreground ring-1 ring-inset ring-border">
                <div className="mb-1.5 font-sans text-xs font-semibold text-foreground">
                  英文规范答卷参考
                </div>
                <p><strong>Proof.</strong> Suppose for the sake of contradiction that √2 is rational. Then there exist integers a, b (b ≠ 0) with gcd(a, b) = 1 (in lowest terms) such that √2 = a/b.</p>
                <p className="mt-2">Squaring both sides yields a² = 2b², so a² is even. By the contrapositive lemma proved earlier, a must be even; hence a = 2k for some integer k.</p>
                <p className="mt-2">Substituting a = 2k gives 4k² = 2b², so b² = 2k². Thus b² is even, which again implies that b is even.</p>
                <p className="mt-2">Therefore, both a and b share a common factor of 2, contradicting gcd(a, b) = 1. Hence √2 is irrational. ∎</p>
              </div>
            </>
          }
        />

        <ConceptCheck
          question="在证明 √2 是无理数的过程中，如果开头只写「设 √2 = a/b（a, b 为整数，b ≠ 0）」而漏写了「gcd(a, b) = 1（最简分数）」，推理会在哪一步失效？"
          options={[
            {
              id: 'a',
              label: '无法推出 a² = 2b²',
              feedback: '两边平方与是否最简分数无关，a² = 2b² 依然成立；失效的是最后一步矛盾的建立。',
            },
            {
              id: 'b',
              label: '即使推出 a 与 b 都是偶数，也不构成任何矛盾',
              correct: true,
              feedback: '正确。普通分数（如 4/6）的分子分母本来就可以同为偶数；只有预先约成最简分数 gcd(a, b) = 1，推出公因数 2 才构成严格矛盾。',
            },
            {
              id: 'c',
              label: '无法使用「若 n² 为偶则 n 为偶」这一引理',
              feedback: '该引理对任意整数都成立，不依赖互质条件；真正依赖互质条件的是最后一步矛盾判定。',
            },
          ]}
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch1-guide"
        num="07"
        title="证明方法选型对照与英文写作规范"
        bridge="将本章五种证明方法的推理路径并排对比，便于在作业与开卷考试中快速选定思路并套用标准英文结构。"
      >
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 560 218" className="h-auto w-full" role="img" aria-label="五大证明方法推理路径结构图">
              {/* Row 1: Direct */}
              <text x="16" y="28" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">1. 直接证明</text>
              <rect x="128" y="12" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="163" y="28" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">前提 p</text>
              <line x1="198" y1="24" x2="294" y2="24" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <text x="246" y="19" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">套定义展开</text>
              <rect x="296" y="12" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="28" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">结论 q</text>
              <text x="382" y="28" fontSize="10.5" fill="var(--qi-muted)">条件定义明确可直接展开</text>

              {/* Row 2: Cases */}
              <text x="16" y="70" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">2. 分类穷举</text>
              <rect x="128" y="54" width="136" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="196" y="70" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">Case 1 ∪ Case 2 ∪ …</text>
              <line x1="264" y1="66" x2="294" y2="66" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="296" y="54" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="70" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">逐类得 q</text>
              <text x="382" y="70" fontSize="10.5" fill="var(--qi-muted)">有限余数 / 正负情况划分</text>

              {/* Row 3: Contrapositive */}
              <text x="16" y="112" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">3. 逆否证明</text>
              <rect x="128" y="96" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="163" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">假设 ∼q</text>
              <line x1="198" y1="108" x2="294" y2="108" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <text x="246" y="103" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">反向更易算</text>
              <rect x="296" y="96" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">推出 ∼p</text>
              <text x="382" y="112" fontSize="10.5" fill="var(--qi-muted)">前提复杂而结论简洁</text>

              {/* Row 4: Induction */}
              <text x="16" y="154" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">4. 数学归纳</text>
              <rect x="128" y="138" width="54" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="155" y="154" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">P(1)</text>
              <line x1="182" y1="150" x2="210" y2="150" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="212" y="138" width="154" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="289" y="154" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">P(k) ⇒ P(k+1)</text>
              <text x="382" y="154" fontSize="10.5" fill="var(--qi-muted)">对一切整数 n ≥ 1 成立</text>

              {/* Row 5: Contradiction */}
              <text x="16" y="196" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">5. 反证法</text>
              <rect x="128" y="180" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="163" y="196" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">反设 ∼p</text>
              <line x1="198" y1="192" x2="294" y2="192" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <text x="246" y="187" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">导出冲突</text>
              <rect x="296" y="180" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="196" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">R ∧ ∼R</text>
              <text x="382" y="196" fontSize="10.5" fill="var(--qi-muted)">不存在 / 唯一性 / 无理数</text>
            </svg>
          </div>
        </div>

        <BlogCallout kind="template" title="英文证明标准句式（开卷参考）">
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

        <CompareDuo
          leftLabel="下一章衔接"
          rightLabel="第 2 章核心目标"
          left={
            <p>
              本章完成了数学语言与证明逻辑准备。从第 2 章开始，我们将正式进入本课程第一大模块——<strong>线性代数</strong>。
            </p>
          }
          right={
            <p>
              建立域、向量空间、基变换、线性算子与特征值的完整框架，并完成 <strong>Assignment 1 的 Q1 与 Q4(1)</strong>（共 20 分）。
            </p>
          }
        />

        <ReferenceVideos codes={['D1_01', 'D1_02', 'D1_03', 'D1_04', 'D1_05', 'L1']} />
      </BlogSection>
    </BlogArticleShell>
  );
}
