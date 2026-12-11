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
  VisualFigure,
  type RoadmapStep,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import { InductionTileDemo, LogicTruthTableDemo } from '@/src/components/demos/Chapter1Demos';

const ROADMAP: RoadmapStep[] = [
  { id: 'ch1-lang', num: '01', title: '集合、数集与符号', role: '零基础入门' },
  { id: 'ch1-logic', num: '02', title: '命题与逻辑等价', role: '推理依据' },
  { id: 'ch1-direct', num: '03–06', title: '五大证明方法', role: '逐一拆解' },
  { id: 'ch1-guide', num: '07', title: '选型与英文模板', role: '考场规范' },
];

const TOC: TocHeading[] = [
  { id: 'ch1-lang', num: '01', title: '数学语言：集合、数集与 8 大术语' },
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
      subtitle="零基础入门第一章：从最基本的「集合、整数与有理数、乘法展开」讲起，彻底读懂英文讲义里的数学符号与逻辑关系，并一步不跳地掌握五种核心证明方法及全部 5 道课件例题。"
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
        title="数学语言：集合、数集与 8 大术语"
        bridge="很多零基础同学看不懂证明题，往往不是逻辑太难，而是不认识集合符号、数集字母以及量词的含义。我们先把这些最基础的「识字」关一次打通。"
      >
        <PrereqBox title="什么是集合（Set）？∈ 和 ℕ、ℤ、ℚ、ℝ、ℂ 分别代表什么？">
          <p>
            <strong>1. 集合就是“装对象的篮子”：</strong>把满足同一条件的元素放进花括号里就构成集合，例如 <M>{String.raw`\{1, 2, 3\}`}</M>。符号 <M>{String.raw`\in`}</M> 读作「属于」，比如 <M>{String.raw`3 \in \{1, 2, 3\}`}</M> 表示 3 在这个篮子里；<M>{String.raw`\notin`}</M> 表示「不属于」。
          </p>
          <p>
            <strong>2. 五大常见数集（从小到大一层套一层）：</strong>
          </p>
          <ul className="qi-arrow-list">
            <li>
              <strong>自然数 <M>{String.raw`\mathbb{N}`}</M>：</strong>用来数数的非负整数 <M>{String.raw`0, 1, 2, 3, \dots`}</M>（部分教材从 1 开始）。
            </li>
            <li>
              <strong>整数 <M>{String.raw`\mathbb{Z}`}</M>：</strong>把负整数加进来，即 <M>{String.raw`\dots, -2, -1, 0, 1, 2, \dots`}</M>。
            </li>
            <li>
              <strong>有理数 <M>{String.raw`\mathbb{Q}`}</M>：</strong>所有能写成<strong>两个整数之比（分数 <M>a/b</M>，<M>{String.raw`b \ne 0`}</M>）</strong>的数，包括整数、有限小数和无限循环小数（如 <M>-7/11</M>、<M>{String.raw`1.333\dots = 4/3`}</M>）。
            </li>
            <li>
              <strong>实数 <M>{String.raw`\mathbb{R}`}</M>：</strong>把<strong>无理数</strong>（永远写不成整数之比的无限不循环小数，如 <M>{String.raw`\sqrt{2} \approx 1.4142\dots`}</M>、<M>{String.raw`\pi \approx 3.14159\dots`}</M>、<M>e</M>）补进来，铺满整条数轴。
            </li>
            <li>
              <strong>复数 <M>{String.raw`\mathbb{C}`}</M>：</strong>再引入虚数单位 <M>i</M>（工程课常写为 <M>j</M>，规定 <M>{String.raw`j^2 = -1`}</M>），形成形如 <M>a + bj</M> 的数（第 2 章求旋转矩阵特征值时会用到）。
            </li>
          </ul>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch1_number_sets.png"
          alt="自然数、整数、有理数、实数与复数的包含关系图"
          title="图 1-1 · 五大数集的层层包含关系（ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ）"
          maxWidth={380}
          caption={
            <>
              每个外圈都完整包含内圈：例如 1 既是自然数也是整数、有理数和实数；而 <M>{String.raw`\sqrt{2}`}</M> 落在 <M>{String.raw`\mathbb{Q}`}</M> 之外、<M>{String.raw`\mathbb{R}`}</M> 之内，这就是「无理数」所在的位置（图源：Wikimedia Commons, CC BY-SA 4.0）。
            </>
          }
        />

        <Prose>
          <p>
            认识了数集之后，再来看英文课件（Lecture 1 Part 2 P5–P14）中最常出现的逻辑符号与量词。记住每个符号对应的<strong>中文含义</strong>和<strong>证明时的起手写法</strong>：
          </p>
        </Prose>

        <div className="qi-blog-prose overflow-x-auto rounded-2xl bg-card shade-2">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-(--qi-wash) text-small font-semibold text-foreground">
                <th className="px-4 py-2.5">符号</th>
                <th className="px-4 py-2.5">英文读法</th>
                <th className="px-4 py-2.5">白话含义与证明时的对应动作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13.5px]">
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\forall`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">for all</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「对任意一个 / 所有的」。不能拿 1、2 个具体数字验证就说证完了，必须用字母代表任意对象：<em>Let x be an arbitrary ...</em>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\exists`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">there exists</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「至少存在一个」。只需亲手找出一个满足条件的具体例子即可完成证明。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`p \implies q`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">p implies q</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「如果 <M>p</M> 成立，那么 <M>q</M> 必然成立」。<M>p</M> 是可以当已知条件用的前提，<M>q</M> 是待证目标。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`p \iff q`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">if and only if (iff)</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  「当且仅当」（两边完全等价）。证明它必须<strong>分两步双向证明</strong>：先证 <M>{String.raw`p \Rightarrow q`}</M>，再证 <M>{String.raw`q \Rightarrow p`}</M>。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\sim p`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">not p</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  命题 <M>p</M> 的否定（把真变假、假变真）。例如「<M>n</M> 是偶数」的否定是「<M>n</M> 是奇数」。
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-foreground"><M>{String.raw`\|x\|, A^T, A^{-1}`}</M></td>
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">norm, transpose, inverse</td>
                <td className="px-4 py-2.5 text-(--qi-ink-2)">
                  向量的长度（范数）、矩阵的转置（行列互换）与矩阵的逆（第 2、3 章会从零细致讲解）。
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Prose>
          <p>
            接着认识课件（P14–P22）里反复出现的 <strong>8 个英文数学结构名词</strong>。可以把数学推理看成搭积木：最底层是不证自明的约定，中间是铺路的小结论，顶层是核心定理：
          </p>
        </Prose>

        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 560 232" className="h-auto w-full" role="img" aria-label="数学8大术语逻辑依赖关系图">
              <rect x="24" y="164" width="230" height="48" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="139" y="185" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">Axiom（公理）</text>
              <text x="139" y="201" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">无需证明的底层规则（如 a + b = b + a）</text>

              <rect x="306" y="164" width="230" height="48" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="421" y="185" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">Definition（定义）</text>
              <text x="421" y="201" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">给概念起精确名字（如偶数 = 2k, k ∈ ℤ）</text>

              <line x1="139" y1="164" x2="230" y2="128" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <line x1="421" y1="164" x2="330" y2="128" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="130" y="84" width="300" height="44" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="280" y="103" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-ink)">Lemma（引理） / Proposition（命题）</text>
              <text x="280" y="119" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">经 Proof（证明）确立的过渡性小结论，用来为主定理铺路</text>

              <line x1="280" y1="84" x2="280" y2="60" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="190" y="14" width="180" height="46" rx="23" fill="var(--qi-solid)" />
              <text x="280" y="34" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--qi-solid-ink)">Theorem（定理）</text>
              <text x="280" y="50" textAnchor="middle" fontSize="9.8" fill="var(--qi-solid-ink)" fillOpacity="0.78">经过严格证明的核心重要结论</text>

              <line x1="370" y1="37" x2="404" y2="37" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="404" y="15" width="136" height="44" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="472" y="34" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Corollary（推论）</text>
              <text x="472" y="49" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">由定理一步顺手推出的结论</text>

              <rect x="24" y="15" width="136" height="44" rx="10" fill="transparent" stroke="var(--qi-ink-4)" strokeDasharray="4 3" />
              <text x="92" y="34" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-muted)">Conjecture（猜想）</text>
              <text x="92" y="49" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">尚未被证明的推测陈述</text>
            </svg>
            <p className="mt-2.5 text-center text-small text-muted-foreground">
              课件实例：Theorem「自然数集 <M>{String.raw`\mathbb{N}`}</M> 无上界」→ 因为 <M>{String.raw`\mathbb{N} \subset \mathbb{Z}`}</M>，一步推出 Corollary「整数集 <M>{String.raw`\mathbb{Z}`}</M> 也无上界」。
            </p>
          </div>
        </div>
      </BlogSection>

      {/* 02 */}
      <BlogSection
        id="ch1-logic"
        num="02"
        title="条件命题与逻辑等价（真值表）"
        bridge="在正式学证明方法前，必须先弄明白一件事：数学里的「如果 p 那么 q（p ⇒ q）」到底什么时候算对、什么时候算错？为什么可以用逆否命题代替原命题？"
      >
        <PrereqBox title="怎么理解 p ⇒ q 的真假？用一句生活承诺就能彻底记住">
          <p>
            把 <M>{String.raw`p \implies q`}</M> 理解成一份<strong>契约承诺</strong>。比如我向你承诺：「<strong>如果今天下雨（<M>p</M>），我就给你带伞（<M>q</M>）</strong>」。我们检查全部 4 种可能情况，看我有没有食言：
          </p>
          <ul className="qi-arrow-list">
            <li><strong>下雨（T）且带伞（T）：</strong>履行了承诺 → 命题为<strong>真（T）</strong>。</li>
            <li><strong>下雨（T）但没带伞（F）：</strong>明显食言违约 → 命题为<strong>假（F）</strong>（这是唯一为假的情况！）。</li>
            <li><strong>没下雨（F）但带了伞（T）：</strong>我本来也没承诺“不下雨就不准带伞”，不算违约 → 命题为<strong>真（T）</strong>。</li>
            <li><strong>没下雨（F）且没带伞（F）：</strong>没触发条件，当然不算违约 → 命题为<strong>真（T）</strong>。</li>
          </ul>
          <p>
            这就是零基础最容易困惑的逻辑规则：<strong>只有「前提真、结论假」时 <M>{String.raw`p \implies q`}</M> 才为假；其余三种情况全为真。</strong>
          </p>
        </PrereqBox>

        <ConceptCard
          term="由 p ⇒ q 变出的三种常见命题"
          english="Contrapositive, Converse & Inverse"
          example={
            <>
              设原命题为「若整数 <M>n</M> 是 4 的倍数（<M>p</M>），则 <M>n</M> 是偶数（<M>q</M>）」（真）：
              <br />
              • <strong>逆否命题（<M>{String.raw`\sim q \Rightarrow \sim p`}</M>）：</strong>「若 <M>n</M> 不是偶数，则 <M>n</M> 不是 4 的倍数」→ <strong>真</strong>（与原命题完全等价）。
              <br />
              • <strong>逆命题（<M>{String.raw`q \Rightarrow p`}</M>）：</strong>「若 <M>n</M> 是偶数，则 <M>n</M> 是 4 的倍数」→ <strong>假</strong>（反例：6 是偶数但不是 4 的倍数）。
            </>
          }
        >
          <p>
            把 <M>{String.raw`p \implies q`}</M> 的前后两部分各自取反再调换顺序，得到的 <M>{String.raw`\sim q \implies \sim p`}</M> 叫做<strong>逆否命题（Contrapositive）</strong>。下面用机器人防撞传感器的真值表直观验证：它的 4 行真值与原命题 100% 重合，而逆命题会出错。
          </p>
        </ConceptCard>

        <LogicTruthTableDemo />
      </BlogSection>

      {/* 03 */}
      <BlogSection
        id="ch1-direct"
        num="03"
        title="直接证明与分类穷举证明"
        bridge="熟悉了数集与逻辑之后，开始逐一掌握 5 种核心证明方法。最先学的是两种最直白的正向证明：直接代入定义推算，以及按余数分情况逐类验证。"
      >
        <PrereqBox title="做前两道例题必备的中学代数工具（奇数表示、余数分类、立方展开）">
          <p>
            <strong>1. 偶数与奇数的严格代数写法：</strong>
            偶数就是能被 2 整除的整数（<M>{String.raw`\dots, -2, 0, 2, 4, \dots`}</M>），统一写作 <M>2k</M>（<M>{String.raw`k \in \mathbb{Z}`}</M>）；奇数比偶数多 1（<M>{String.raw`\dots, -1, 1, 3, 5, \dots`}</M>），统一写作 <M>2k + 1</M>。
          </p>
          <p>
            <strong>2. 为什么全体整数可以分成 <M>{String.raw`3p,\; 3p+1,\; 3p-1`}</M> 三类？</strong>
            把整数排成一排，按「除以 3 的余数」分组：
          </p>
          <ul className="qi-arrow-list">
            <li>能被 3 整除（余 0）：<M>{String.raw`\dots, -3, 0, 3, 6, \dots`}</M> → 写成 <M>3p</M></li>
            <li>除以 3 余 1：<M>{String.raw`\dots, -2, 1, 4, 7, \dots`}</M> → 写成 <M>3p + 1</M></li>
            <li>除以 3 余 2：<M>{String.raw`\dots, -1, 2, 5, 8, \dots`}</M> → 因为 <M>{String.raw`2 = 3 - 1,\; 5 = 6 - 1,\; 8 = 9 - 1`}</M>，正好等于某个 3 的倍数减 1，写成 <M>3p - 1</M>！</li>
          </ul>
          <p>
            <strong>3. 完全立方怎么一步步展开（不用死背公式）：</strong>
            想算 <M>(3p + 1)^3</M>，就是把 <M>(3p+1)</M> 连乘 3 次：先用熟悉的平方公式算前两个 <M>(3p+1)^2 = 9p^2 + 6p + 1</M>，再乘一次 <M>(3p+1)</M>：
          </p>
          <MathBlock>{String.raw`\begin{aligned}
(3p+1)^3 &= (9p^2 + 6p + 1)(3p + 1) \\
&= (9p^2\cdot 3p + 6p\cdot 3p + 1\cdot 3p) + (9p^2 + 6p + 1) \\
&= 27p^3 + (18p^2 + 9p^2) + (3p + 6p) + 1 = 27p^3 + 27p^2 + 9p + 1
\end{aligned}`}</MathBlock>
          <p>同理把里面的加号换成减号，便得 <M>(3p-1)^3 = 27p^3 - 27p^2 + 9p - 1</M>。</p>
        </PrereqBox>

        <ConceptCard term="方法一：直接证明" english="Direct Proof (p ⇒ q)">
          <p>
            从前提 <M>p</M> 出发，把文字条件翻译成代数定义（如奇数写成 <M>2k+1</M>），通过一步步化简整理，直接凑出结论 <M>q</M> 对应的代数形式。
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
            <p>
              <strong>新手最易犯的错误：</strong>如果把两个奇数都设成 <M>2k + 1</M>，就相当于悄悄假设了这两个奇数相等（例如只证了 <M>3+3=6</M>，漏掉了 <M>3+5=8</M>）。正确做法是引入<strong>两个独立的整数变量</strong> <M>k_1</M> 和 <M>k_2</M>。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '用定义设出两个任意奇数（不同字母 k₁, k₂）',
                  body: (
                    <>
                      <p>设 <M>n_1, n_2</M> 为任意两个奇数。由奇数定义，存在整数 <M>{String.raw`k_1, k_2 \in \mathbb{Z}`}</M> 使得：</p>
                      <MathBlock>{String.raw`n_1 = 2k_1 + 1, \qquad n_2 = 2k_2 + 1`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '相加并提取公因数 2，凑成偶数标准形式 2m',
                  body: (
                    <>
                      <MathBlock>{String.raw`n_1 + n_2 = (2k_1 + 1) + (2k_2 + 1) = 2k_1 + 2k_2 + 2 = 2(k_1 + k_2 + 1)`}</MathBlock>
                      <p>
                        因为 <M>k_1, k_2</M> 是整数，整数相加仍是整数，令 <M>{String.raw`m = k_1 + k_2 + 1 \in \mathbb{Z}`}</M>，则 <M>n_1 + n_2 = 2m</M>，符合偶数定义。证毕（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
        />

        <ConceptCard term="方法二：分类穷举证明" english="Proof by Exhaustion / Cases">
          <p>
            当研究对象很难用同一个式子一步搞定时，把它<strong>不重不漏</strong>地切分成有限种情况（如除以 3 的 3 种余数），再对每一种情况分别做直接证明。只要所有情况合起来覆盖 100% 对象且全部成立，原命题就得证。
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
            <p>
              结论问的是「与 9 的倍数的关系」，而 <M>{String.raw`3^3 = 27 = 9 \times 3`}</M>，所以把整数 <M>n</M> 按除以 3 的余数切成 <M>{String.raw`3p,\; 3p+1,\; 3p-1`}</M> 三类，分别套用刚才前置补课展开好的立方公式，再把公因数 9 提出来即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '将全体整数完备地划分为 3 类',
                  body: (
                    <p>
                      任意整数 <M>{String.raw`n \in \mathbb{Z}`}</M> 按模 3 余数必然属于以下三类之一（<M>{String.raw`p \in \mathbb{Z}`}</M>）：<M>n = 3p</M>、<M>n = 3p + 1</M> 或 <M>n = 3p - 1</M>。
                    </p>
                  ),
                },
                {
                  title: '分别求立方，并把能被 9 整除的项打包提出 9',
                  body: (
                    <>
                      <MathBlock>{String.raw`\begin{aligned}
\text{Case 1: } n = 3p &\implies n^3 = 27p^3 = 9(3p^3) && \text{（9 的倍数）} \\
\text{Case 2: } n = 3p + 1 &\implies n^3 = 27p^3 + 27p^2 + 9p + 1 = 9(3p^3 + 3p^2 + p) + 1 && \text{（比 9 的倍数多 1）} \\
\text{Case 3: } n = 3p - 1 &\implies n^3 = 27p^3 - 27p^2 + 9p - 1 = 9(3p^3 - 3p^2 + p) - 1 && \text{（比 9 的倍数少 1）}
\end{aligned}`}</MathBlock>
                      <p>
                        括号里的代数式都是整数的乘加结果，必然仍为整数。三类涵盖了全部整数且结论均成立，原命题得证（<M>{String.raw`\square`}</M>）。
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
        bridge="并非所有题目都适合顺着推。如果前提 p 含有平方或复杂式子、顺推会卡在开根号上，就调用第 02 节的等价定理，改从结论的反面 ∼q 出发。"
      >
        <ConceptCard term="方法三：逆否命题证明" english="Proof by Contrapositive (∼q ⇒ ∼p)">
          <p>
            <strong>为什么要转弯？</strong>看下面这道例题：「若 <M>n^2</M> 是偶数，证明 <M>n</M> 是偶数。」如果硬用直接证明，写出 <M>n^2 = 2k</M> 后，两边开根号得 <M>{String.raw`n = \sqrt{2k}`}</M>——带根号的式子根本看不出 <M>n</M> 是不是偶数！
          </p>
          <p>
            而利用第 02 节学过的等价关系 <M>{String.raw`(p \Rightarrow q) \iff (\sim q \Rightarrow \sim p)`}</M>，改为证明「若 <M>n</M> 是奇数，则 <M>n^2</M> 是奇数」：不需要开根号，直接平方展开一行就能算完。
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
              整数只有偶数和奇数两种可能，所以「不是偶数」就等价于「是奇数」。因此原命题的逆否命题就是：「若 <M>n</M> 为奇数，则 <M>n^2</M> 为奇数」。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '明确声明改证等价的逆否命题',
                  body: (
                    <p>
                      我们转而证明其等价的逆否命题：若整数 <M>n</M> 为奇数，则 <M>n^2</M> 为奇数。设 <M>n = 2k + 1</M>（<M>{String.raw`k \in \mathbb{Z}`}</M>）。
                    </p>
                  ),
                },
                {
                  title: '平方展开并提出公因数 2',
                  body: (
                    <>
                      <MathBlock>{String.raw`n^2 = (2k + 1)^2 = (2k)^2 + 2(2k)(1) + 1^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1`}</MathBlock>
                      <p>
                        因为 <M>{String.raw`m = 2k^2 + 2k \in \mathbb{Z}`}</M> 是整数，故 <M>n^2 = 2m + 1</M> 是奇数。逆否命题成立，因此原命题「若 <M>n^2</M> 为偶数，则 <M>n</M> 为偶数」必成立（<M>{String.raw`\square`}</M>）。
                      </p>
                    </>
                  ),
                },
              ]}
            />
          }
          checkAndTemplate={
            <p>
              <strong>记住这个小结论：</strong>等下第 06 节证明 <M>{String.raw`\sqrt{2}`}</M> 是无理数时，会连续用到它两次。
            </p>
          }
        />
      </BlogSection>

      {/* 05 */}
      <BlogSection
        id="ch1-induction"
        num="05"
        title="数学归纳法"
        bridge="如果题目要证明一个公式对所有正整数 n = 1, 2, 3, 4, …（无穷多个情况）都成立，分类穷举已经列不完了，此时就需要数学归纳法。"
      >
        <PrereqBox title="动手代入前 4 个数，看懂记号 P(n) 与 2(k+1) − 1">
          <p>
            以本节例题 <M>{String.raw`1 + 3 + 5 + \cdots + (2n - 1) = n^2`}</M> 为例，先把 <M>n = 1, 2, 3, 4</M> 逐个代入看看它到底在说什么：
          </p>
          <ul className="qi-arrow-list">
            <li><M>n = 1</M>（取前 1 个奇数）：<M>1 = 1^2</M> ✓</li>
            <li><M>n = 2</M>（取前 2 个奇数）：<M>1 + 3 = 4 = 2^2</M> ✓</li>
            <li><M>n = 3</M>（取前 3 个奇数）：<M>1 + 3 + 5 = 9 = 3^2</M> ✓</li>
            <li><M>n = 4</M>（取前 4 个奇数）：<M>1 + 3 + 5 + 7 = 16 = 4^2</M> ✓</li>
          </ul>
          <p>
            其中 <M>2n - 1</M> 只是「第 <M>n</M> 个奇数」的通用表达式（代入 4 得 <M>{String.raw`2\times 4 - 1 = 7`}</M>）。因此当我们从第 <M>k</M> 步走到第 <M>k+1</M> 步时，把 <M>n</M> 整体换成括号里的 <M>(k+1)</M>，新加的那一项就是 <M>2(k+1) - 1 = 2k + 2 - 1 = 2k + 1</M>。
          </p>
        </PrereqBox>

        <ConceptCard term="方法四：数学归纳法的两步机制" english="Proof by Mathematical Induction">
          <p>
            可以把正整数 <M>{String.raw`1, 2, 3, \dots`}</M> 想象成一排无限长的多米诺骨牌。想让所有骨牌全部倒下，不需要一块一块手推，只需保证两件事：
          </p>
          <ol className="flex flex-col gap-1.5 pl-5 list-decimal">
            <li>
              <strong>奠基步（Base Case）：</strong>亲手推倒第 1 块——验证 <M>n = 1</M> 时等式 <M>P(1)</M> 成立。
            </li>
            <li>
              <strong>归纳步（Inductive Step）：</strong>保证骨牌间距足够近——假设第 <M>k</M> 块已经倒下（<M>P(k)</M> 成立，这叫<strong>归纳假设</strong>，可以直接当已知条件代入！），证明它一定会撞倒第 <M>k+1</M> 块（推出 <M>P(k+1)</M> 成立）。
            </li>
          </ol>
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
              归纳步最核心的动作只有一步：写出 <M>n = k+1</M> 时的左式，把前面 <M>k</M> 项整体打包，直接用归纳假设替换为 <M>k^2</M>，然后和最后一项 <M>2k+1</M> 合并即可。
            </p>
          }
          solution={
            <StepList
              steps={[
                {
                  title: '奠基步（Base Case）：验证 n = 1',
                  body: (
                    <p>
                      当 <M>n = 1</M> 时，左式 <M>= 1</M>，右式 <M>= 1^2 = 1</M>，左右相等，故 <M>P(1)</M> 成立。
                    </p>
                  ),
                },
                {
                  title: '写出归纳假设（Inductive Hypothesis）',
                  body: (
                    <>
                      <p>假设对某个整数 <M>{String.raw`k \ge 1`}</M>，命题 <M>P(k)</M> 成立，即把下面这个等式当成已知条件：</p>
                      <MathBlock>{String.raw`1 + 3 + 5 + \cdots + (2k - 1) = k^2`}</MathBlock>
                    </>
                  ),
                },
                {
                  title: '归纳步（Inductive Step）：证明 n = k + 1 成立',
                  body: (
                    <>
                      <p>
                        写出 <M>n = k+1</M> 时的左式（共 <M>k+1</M> 项，最后一项为 <M>2(k+1)-1 = 2k+1</M>），并把前 <M>k</M> 项替换成归纳假设 <M>k^2</M>：
                      </p>
                      <MathBlock>{String.raw`\begin{aligned}
\underbrace{1 + 3 + \cdots + (2k - 1)}_{=\, k^2 \text{（代入归纳假设）}} + \bigl(2(k+1) - 1\bigr) &= k^2 + (2k + 1) \\
&= (k + 1)^2
\end{aligned}`}</MathBlock>
                      <p>
                        最后一步用到了完全平方公式 <M>(k+1)^2 = k^2 + 2k + 1</M>。这正是 <M>n = k+1</M> 时的右式，故 <M>P(k+1)</M> 成立。由数学归纳法原理，对所有 <M>{String.raw`n \ge 1`}</M> 原等式恒成立（<M>{String.raw`\square`}</M>）。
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
        bridge="最后一种方法专门对付「证明某件事不可能发生」（例如“√2 写不成任何分数”）——正面很难把无穷多个分数逐个排除，反过来先假设它能写成分数，再推出自相矛盾。"
      >
        <PrereqBox title="什么是「最简分数 / 互质 gcd(a, b) = 1」？">
          <p>
            任何一个分数，只要分子分母还有共同的因数，就能不断约分，比如 <M>{String.raw`\frac{12}{18} = \frac{6}{9} = \frac{2}{3}`}</M>。
            约到不能再约为止时，分子和分母的最大公因数（greatest common divisor）等于 1，记作 <strong><M>{String.raw`\gcd(a, b) = 1`}</M></strong>，称 <M>a, b</M> <strong>互质（coprime）</strong>。
          </p>
          <p>
            这意味着：<strong>最简分数的分子 <M>a</M> 和分母 <M>b</M> 绝对不可能同时是偶数</strong>——因为如果都是偶数，它们就还能同时除以 2，说明根本没约到最简！
          </p>
        </PrereqBox>

        <VisualFigure
          src="images/math/ch1_sqrt2.png"
          alt="边长为 1 的等腰直角三角形斜边长度为根号 2"
          title="图 1-2 · √2 的几何来源：单位正方形的对角线"
          maxWidth={240}
          caption={
            <>
              由勾股定理 <M>{String.raw`1^2 + 1^2 = (\sqrt{2})^2`}</M>，<M>{String.raw`\sqrt{2}`}</M> 是一条真实存在的线段长度。但下面我们将严格证明：它不可能等于任何两个整数之比 <M>a/b</M>（图源：Wikimedia Commons, Public Domain）。
            </>
          }
        />

        <ConceptCard term="方法五：反证法逻辑框架" english="Proof by Contradiction">
          <p>
            要证明命题 <M>p</M> 为真：先暂时假设它的反面 <M>{String.raw`\sim p`}</M> 成立 → 沿着这条假设严格推理 → 一旦推导出自相矛盾（某件事既成立又不成立），就说明当初的假设 <M>{String.raw`\sim p`}</M> 必错，因此原命题 <M>p</M> 必为真。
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
              整体路线非常清晰：反设 <M>{String.raw`\sqrt{2} = a/b`}</M> 且<strong>已约到最简 <M>{String.raw`\gcd(a,b)=1`}</M></strong> → 平方推出 <M>a</M> 是偶数 → 代回推出 <M>b</M> 也是偶数 → 分子分母同为偶数，与「最简分数」直接冲突，证毕。
            </p>
          }
          solution={
            <>
              <StepList
                steps={[
                  {
                    title: '反设 √2 是有理数，并写成最简分数',
                    body: (
                      <p>
                        假设 <M>{String.raw`\sqrt{2}`}</M> 是有理数，则可写成最简分数 <M>{String.raw`\sqrt{2} = \frac{a}{b}`}</M>，其中 <M>{String.raw`a, b \in \mathbb{Z}`}</M>、<M>{String.raw`b \ne 0`}</M> 且 <strong><M>{String.raw`\gcd(a, b) = 1`}</M></strong>（<M>a, b</M> 无大于 1 的公因数）。
                      </p>
                    ),
                  },
                  {
                    title: '两边平方并去分母，推出 a 为偶数',
                    body: (
                      <>
                        <MathBlock>{String.raw`\left(\sqrt{2}\right)^2 = \left(\frac{a}{b}\right)^2 \implies 2 = \frac{a^2}{b^2} \implies a^2 = 2b^2`}</MathBlock>
                        <p>
                          因为 <M>b^2</M> 是整数，所以 <M>a^2</M> 是 2 的倍数（偶数）。调用第 04 节证好的结论「若平方为偶，则原数为偶」，立刻得到 <M>a</M> 必为偶数，可写成 <M>a = 2k</M>（<M>{String.raw`k \in \mathbb{Z}`}</M>）。
                        </p>
                      </>
                    ),
                  },
                  {
                    title: '把 a = 2k 代回原式，推出 b 也是偶数',
                    body: (
                      <>
                        <MathBlock>{String.raw`(2k)^2 = 2b^2 \implies 4k^2 = 2b^2 \;\xrightarrow{\text{两边同除以 } 2}\; b^2 = 2k^2`}</MathBlock>
                        <p>
                          同样地，<M>b^2</M> 也是偶数，再次调用第 04 节结论，得 <M>b</M> 也必为偶数。
                        </p>
                      </>
                    ),
                  },
                  {
                    title: '指出矛盾，推翻反设',
                    body: (
                      <p>
                        既然 <M>a</M> 和 <M>b</M> 都是偶数，它们就同时含有公因数 2，与第 1 步「<M>{String.raw`\gcd(a, b) = 1`}</M>」直接矛盾。因此「<M>{String.raw`\sqrt{2}`}</M> 是有理数」的假设不成立，<M>{String.raw`\sqrt{2}`}</M> 必为无理数（<M>{String.raw`\square`}</M>）。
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
          question="在证明 √2 是无理数时，如果开头只写「设 √2 = a/b（a, b 为整数，b ≠ 0）」而漏写了「gcd(a, b) = 1（最简分数）」，推理会在哪一步失效？"
          options={[
            {
              id: 'a',
              label: '无法推出 a² = 2b²',
              feedback: '两边平方不依赖最简分数，a² = 2b² 依然成立；失效的是最后一步矛盾的建立。',
            },
            {
              id: 'b',
              label: '即使推出 a 与 b 都是偶数，也不构成矛盾',
              correct: true,
              feedback: '正确。普通分数（如 4/6）的分子分母本来就可以同为偶数；只有预先约到最简 gcd(a, b) = 1，推出公因数 2 才构成矛盾。',
            },
            {
              id: 'c',
              label: '无法调用「若 n² 为偶则 n 为偶」',
              feedback: '该结论对任意整数成立，与互质无关。',
            },
          ]}
        />
      </BlogSection>

      {/* 07 */}
      <BlogSection
        id="ch1-guide"
        num="07"
        title="证明方法选型对照与英文写作规范"
        bridge="将五种证明方法的推理路径并排对比，便于在作业与开卷考试中按题干特征快速选定思路并套用英文句式。"
      >
        <div className="qi-blog-prose">
          <div className="rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 560 218" className="h-auto w-full" role="img" aria-label="五大证明方法推理路径结构图">
              <text x="16" y="28" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">1. 直接证明</text>
              <rect x="128" y="12" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="163" y="28" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">前提 p</text>
              <line x1="198" y1="24" x2="294" y2="24" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <text x="246" y="19" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">套定义展开</text>
              <rect x="296" y="12" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="28" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">结论 q</text>
              <text x="382" y="28" fontSize="10.5" fill="var(--qi-muted)">条件定义明确可直接展开</text>

              <text x="16" y="70" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">2. 分类穷举</text>
              <rect x="128" y="54" width="136" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="196" y="70" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">Case 1 ∪ Case 2 ∪ …</text>
              <line x1="264" y1="66" x2="294" y2="66" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="296" y="54" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="70" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">逐类得 q</text>
              <text x="382" y="70" fontSize="10.5" fill="var(--qi-muted)">有限余数 / 正负情况划分</text>

              <text x="16" y="112" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">3. 逆否证明</text>
              <rect x="128" y="96" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="163" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">假设 ∼q</text>
              <line x1="198" y1="108" x2="294" y2="108" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <text x="246" y="103" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">反向更易算</text>
              <rect x="296" y="96" width="70" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="331" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">推出 ∼p</text>
              <text x="382" y="112" fontSize="10.5" fill="var(--qi-muted)">前提复杂而结论简洁</text>

              <text x="16" y="154" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">4. 数学归纳</text>
              <rect x="128" y="138" width="54" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="155" y="154" textAnchor="middle" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">P(1)</text>
              <line x1="182" y1="150" x2="210" y2="150" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="212" y="138" width="154" height="24" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="289" y="154" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">P(k) ⇒ P(k+1)</text>
              <text x="382" y="154" fontSize="10.5" fill="var(--qi-muted)">对一切整数 n ≥ 1 成立</text>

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
              本章完成了数集、逻辑与证明写作的准备。第 2 章正式进入本课程第一大模块——<strong>线性代数</strong>，并且会从零先补齐向量、矩阵乘法与行列式基础。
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
