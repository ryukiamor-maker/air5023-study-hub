import * as React from 'react';
import {
  BlogArticleShell,
  BlogCallout,
  BlogSection,
  CompareDuo,
  ExerciseBox,
  FlipCardDeck,
  InlineVideoStrip,
  MicroQuiz,
  Prose,
  StepWalkthrough,
  StoryHook,
  type TocHeading,
} from '@/src/components/BlogPrimitives';
import { M, MathBlock } from '@/src/components/Math';
import {
  InductionTileDemo,
  LogicTruthTableDemo,
  ProofSelectorDemo,
} from '@/src/components/demos/Chapter1Demos';

const TOC: TocHeading[] = [
  { id: 'ch1-why', num: '01', title: '机器人的三块数学积木' },
  { id: 'ch1-vocab', num: '02', title: '翻牌秒记：高频符号与 8 大术语' },
  { id: 'ch1-map', num: '03', title: '5 大证明法 · 3 秒选招训练' },
  { id: 'ch1-direct-cases', num: '04', title: '直接证明 & 穷举分类（含抓错小测）' },
  { id: 'ch1-contra', num: '05', title: '逆否命题：换个方向一秒破局' },
  { id: 'ch1-induction', num: '06', title: '数学归纳法：推倒无穷多米诺' },
  { id: 'ch1-contradiction', num: '07', title: '反证法：侦探式拆解 √2 无理数' },
  { id: 'ch1-cheatsheet', num: '08', title: '开卷考场 · 英文证明填空模板' },
];

export function Chapter1Blog() {
  return (
    <BlogArticleShell
      chapterBadge="CHAPTER 01 · LECTURE 1"
      title="数学语言与五大证明法：像读代码一样写证明"
      subtitle="把 ∀、∃、⇒ 当成短代码缩写，把证明题拆成 5 套固定招式。先玩、先选招、再写严谨英文推导，零基础也能一次看透。"
      toc={TOC}
      sourcePdfs={[
        { id: 'Lecture 1 part 1', label: 'Lecture 1 Part 1' },
        { id: 'Lecture 1 part 2', label: 'Lecture 1 Part 2' },
      ]}
      nextChapter={{ route: 'blog-ch2', label: '第 2 章 · 向量空间与基变换' }}
    >
      {/* 01 */}
      <BlogSection id="ch1-why" num="01" title="机器人的三块数学积木">
        <StoryHook
          label="全局视角"
          title="一台四足机器人往前迈出一步，背后发生了什么？"
          scene={
            <>
              激光雷达先扫描地形（<strong>感知</strong>），大脑算出下一秒落脚点（<strong>规划与控制</strong>），电机再按精准力矩发力（<strong>执行</strong>）。整门 AIR5023，就是拆解这三件事背后的数学引擎。
            </>
          }
          takeaway={
            <>
              <strong>本课三段地图：</strong>L2–6 用<strong>矩阵线代</strong>管坐标与变形；L7–9 用<strong>动力学与控制</strong>防摔倒；L10 用<strong>概率滤波</strong>抗噪声。第 1 章先把通用的“数学外语”和“5 套证明招式”装进工具箱。
            </>
          }
        />

        <InlineVideoStrip codes={['D1_01', 'D1_02', 'D1_03', 'D1_04', 'D1_05', 'L1']} />
      </BlogSection>

      {/* 02 */}
      <BlogSection id="ch1-vocab" num="02" title="翻牌秒记：高频符号与 8 大术语">
        <Prose>
          <p>
            别硬背整页符号表！点开下面 6 张翻牌（Lecture 1 Part 2 P5–P14），每张只记<strong>考场看到它要做什么动作</strong>：
          </p>
        </Prose>

        <FlipCardDeck
          title="高频数学符号翻牌卡（点击每张牌看考场动作）"
          columns={3}
          wide
          cards={[
            {
              id: 'sym-forall',
              badge: 'for all',
              front: <M>{String.raw`\forall`}</M>,
              prompt: '倒过来的 A。看到它，英文证明第一句写啥？',
              backTitle: '「对任意一个」',
              back: (
                <>
                  不能举特例蒙混过关！开头必须写 <code>Let x be an arbitrary...</code>，对所有对象一次性证完。
                </>
              ),
            },
            {
              id: 'sym-exists',
              badge: 'there exists',
              front: <M>{String.raw`\exists`}</M>,
              prompt: '反写的 E。证明它最偷懒的方法是什么？',
              backTitle: '「至少存在一个」',
              back: (
                <>
                  <strong>亲手捏出一个具体例子</strong>就行！哪怕找到 1 个满足条件的对象，证明立刻结束。
                </>
              ),
            },
            {
              id: 'sym-implies',
              badge: 'implies',
              front: <M>{String.raw`p \implies q`}</M>,
              prompt: '单向箭头。谁是已知条件，谁是目标结论？',
              backTitle: '「若 p 成立，则 q 必成立」',
              back: (
                <>
                  <strong>只管单向！</strong>p 真 q 假才算违约；p 为假时命题自动算真（比如没撞墙时报警不算违约）。
                </>
              ),
            },
            {
              id: 'sym-iff',
              badge: 'iff',
              front: <M>{String.raw`p \iff q`}</M>,
              prompt: '双向箭头。考试最容易漏掉哪一半？',
              backTitle: '「当且仅当」',
              back: (
                <>
                  <strong>必须证两趟！</strong>先证 <M>{String.raw`p \Rightarrow q`}</M>（充分），再证 <M>{String.raw`q \Rightarrow p`}</M>（必要），少一半扣一半！
                </>
              ),
            },
            {
              id: 'sym-not',
              badge: 'not p',
              front: <M>{String.raw`\sim p`}</M>,
              prompt: '小波浪号。哪两种证明法天天靠它开头？',
              backTitle: '「命题 p 的否定」',
              back: (
                <>
                  <strong>逆否命题</strong>（<M>{String.raw`\sim q \Rightarrow \sim p`}</M>）和<strong>反证法</strong>（故意假设 <M>{String.raw`\sim p`}</M>）的起点。
                </>
              ),
            },
            {
              id: 'sym-linalg',
              badge: '线代三件套',
              front: <M>{String.raw`\|x\|,\; A^T,\; A^{-1}`}</M>,
              prompt: '后面每一章都会见到的三个高频符号。',
              backTitle: '范数 · 转置 · 逆矩阵',
              back: (
                <>
                  <M>{String.raw`\|x\|`}</M> 量向量长度，<M>{String.raw`A^T`}</M> 行列互换，<M>{String.raw`A^{-1}`}</M> 撤销矩阵变换。
                </>
              ),
            },
          ]}
        />

        <Prose>
          <p>
            论文和课件里的 <strong>8 个英文术语</strong>（P14–P22）其实就像盖楼：从免证地基一路往上搭到重磅定理：
          </p>
        </Prose>

        <div className="qi-blog-prose flex flex-col items-center">
          <div className="w-full max-w-[560px] rounded-2xl bg-card p-5 shade-2">
            <svg viewBox="0 0 520 220" className="h-auto w-full" role="img" aria-label="数学8大术语逻辑大厦图谱">
              <rect x="20" y="155" width="210" height="46" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="125" y="175" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Axiom 公理</text>
              <text x="125" y="191" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">不证自明的底层约定 (如 a+b=b+a)</text>

              <rect x="290" y="155" width="210" height="46" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="395" y="175" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Definition 定义</text>
              <text x="395" y="191" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">给概念起精确名字 (如偶数=2k)</text>

              <line x1="125" y1="155" x2="210" y2="122" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <line x1="395" y1="155" x2="310" y2="122" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="115" y="82" width="290" height="40" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="260" y="100" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Lemma 引理 / Proposition 命题</text>
              <text x="260" y="114" textAnchor="middle" fontSize="10" fill="var(--qi-muted)">经过 Proof (证明) 的阶段性小结论，用来铺路</text>

              <line x1="260" y1="82" x2="260" y2="58" stroke="var(--qi-ink-4)" strokeWidth="1.2" />

              <rect x="155" y="14" width="145" height="44" rx="22" fill="var(--qi-solid)" />
              <text x="227" y="34" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--qi-solid-ink)">Theorem 定理</text>
              <text x="227" y="48" textAnchor="middle" fontSize="9.5" fill="var(--qi-solid-ink)" fillOpacity="0.78">核心重磅真命题</text>

              <line x1="300" y1="36" x2="338" y2="36" stroke="var(--qi-ink-4)" strokeWidth="1.2" />
              <rect x="338" y="15" width="162" height="42" rx="10" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" />
              <text x="419" y="33" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--qi-ink)">Corollary 推论</text>
              <text x="419" y="47" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">顺手一步推出来的副产品</text>

              <rect x="20" y="15" width="115" height="42" rx="10" fill="transparent" stroke="var(--qi-ink-4)" strokeDasharray="4 3" />
              <text x="77" y="33" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--qi-muted)">Conjecture 猜想</text>
              <text x="77" y="47" textAnchor="middle" fontSize="9.5" fill="var(--qi-muted)">还没证出来(哥德巴赫)</text>
            </svg>
            <p className="mt-2 text-center font-mono text-[11px] text-muted-foreground">
              课件实例：Theorem「自然数 ℕ 无上界」→ 顺手一步得到 Corollary「整数 ℤ 也无上界」
            </p>
          </div>
        </div>

        <MicroQuiz
          id="ch1-q-vocab"
          tag="10 秒小测"
          question="在论文里，教授先证明了一个专门用来帮后面主定理（Theorem）铺路的小结论，它通常被标成什么？"
          options={[
            {
              id: 'lemma',
              label: 'Lemma（引理）',
              correct: true,
              feedback: '答对了！Lemma 就是垫脚石——先用它打好前哨，再一举拿下核心 Theorem。',
            },
            {
              id: 'corollary',
              label: 'Corollary（推论）',
              feedback: '反啦！Corollary 是大定理证完之后「顺手白捡」的副产品，不是提前铺路的垫脚石。',
            },
            {
              id: 'conjecture',
              label: 'Conjecture（猜想）',
              feedback: 'Conjecture 是还没人证出来的猜测（比如哥德巴赫猜想），不能直接拿来当已知垫脚石用！',
            },
          ]}
        />
      </BlogSection>

      {/* 03 */}
      <BlogSection id="ch1-map" num="03" title="5 大证明法 · 3 秒选招训练">
        <Prose>
          <p>
            证明题卡壳，90% 不是不会算，而是<strong>起手选错了武器</strong>。先别背定义，直接上手玩 3 道选招实战，让肌肉记住每种题干的“触发暗号”：
          </p>
        </Prose>

        <ProofSelectorDemo />

        <CompareDuo
          leftLabel="看到这些暗号"
          rightLabel="立刻掏出对应武器"
          left={
            <>
              <p><strong>定义很直白</strong>（奇数 = 2k+1、正交 = 点积 0）</p>
              <p><strong>余数 / 符号只有有限几种</strong>（模 2、模 3）</p>
              <p><strong>前面复杂、后面干净</strong>（如 <M>n^2</M> 偶 ⇒ <M>n</M> 偶）</p>
              <p><strong>出现「for all n ≥ 1」</strong>或求和公式</p>
              <p><strong>否定 / 唯一 / 无理数</strong>（不存在、不是…）</p>
            </>
          }
          right={
            <>
              <p><strong>1. Direct Proof 直接证明</strong>（<M>{String.raw`p \Rightarrow q`}</M>）</p>
              <p><strong>2. Exhaustion 穷举分类</strong>（Case 1, 2, …, k）</p>
              <p><strong>3. Contrapositive 逆否命题</strong>（<M>{String.raw`\sim q \Rightarrow \sim p`}</M>）</p>
              <p><strong>4. Induction 数学归纳法</strong>（<M>{String.raw`P(1) \land P(k)\Rightarrow P(k+1)`}</M>）</p>
              <p><strong>5. Contradiction 反证法</strong>（假设 <M>{String.raw`\sim p`}</M> 引爆矛盾）</p>
            </>
          }
        />
      </BlogSection>

      {/* 04 */}
      <BlogSection id="ch1-direct-cases" num="04" title="直接证明 & 穷举分类（含抓错小测）">
        <CompareDuo
          leftLabel="直接证明 · 一句话心法"
          rightLabel="穷举分类 · 一句话心法"
          left={
            <p>
              把英文词翻译成代数式（奇数 → <M>2k+1</M>），做两行中学展开，结论自己掉出来。
            </p>
          }
          right={
            <p>
              把全体对象切成<strong>有限几块、不重不漏</strong>（例如除以 3 余 0 / +1 / −1），一块块逐个击破。
            </p>
          }
        />

        <ExerciseBox
          source="Lecture 1 Part 2 · P25 例题 1"
          title="Direct Proof：证明两个奇数之和必为偶数"
          prompt={
            <div>
              <strong>Example:</strong> Prove that the sum of two odd integers is even.
            </div>
          }
          thinking={
            <p>
              别举例子（3+5=8 证不了无穷多整数）。直接查奇数定义 <M>2k+1</M>，并且给两个奇数用<strong>不同字母</strong> <M>k_1, k_2</M>，相加提公因数 2 即完事。
            </p>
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

        <MicroQuiz
          id="ch1-q-two-odds"
          tag="3 秒抓错"
          question="同学小明做上面这道题时，开头写：「设两个奇数为 n₁ = 2k + 1 和 n₂ = 2k + 1，所以 n₁ + n₂ = 4k + 2 = 2(2k+1)。」为什么会被扣分？"
          options={[
            {
              id: 'same-k',
              label: '用了同一个字母 k，相当于偷偷限定了两个奇数必须相等',
              correct: true,
              feedback: '火眼金睛！用同一个 k 只证明了「一个奇数加它自己」，漏掉了 3+7 这种不等的情况；必须拆成 k₁ 和 k₂。',
            },
            {
              id: 'wrong-odd',
              label: '奇数应该写成 2k − 1，不能写成 2k + 1',
              feedback: '2k+1 和 2k−1 都是合法奇数定义，真正的漏洞出在两个奇数共用了同一个 k。',
            },
            {
              id: 'not-even',
              label: '4k + 2 不一定是偶数',
              feedback: '4k+2 = 2(2k+1) 确实是偶数，问题在于它只覆盖了 n₁ = n₂ 这一种特例！',
            },
          ]}
        />

        <ExerciseBox
          source="Lecture 1 Part 2 · P27 例题 2"
          title="Proof by Exhaustion：完全立方数除以 9 的余数规律"
          prompt={
            <div>
              <strong>Example:</strong> Prove that if an integer is a perfect cube (<M>n^3</M>), then it must be either a multiple of 9, 1 more than a multiple of 9, or 1 less than a multiple of 9.
            </div>
          }
          thinking={
            <p>
              目标出现「9 的倍数」+「立方 <M>n^3</M>」，立刻想到 <M>{String.raw`3^3 = 27`}</M> 是 9 的倍数！按除以 3 的余数把全部整数切成 <M>3p,\; 3p+1,\; 3p-1</M> 三类，分别立方提 9 即可。
            </p>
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
      <BlogSection id="ch1-contra" num="05" title="逆否命题：换个方向一秒破局">
        <CompareDuo
          leftLabel="正面硬刚（死胡同）"
          rightLabel="调头证逆否（1 秒破局）"
          left={
            <p>
              已知 <M>n^2 = 2k</M> → 开根号得到 <M>{String.raw`n = \sqrt{2k}`}</M>……根本看不出 <M>n</M> 是奇是偶，卡死！
            </p>
          }
          right={
            <p>
              改证<strong>「若 <M>n</M> 是奇数，则 <M>n^2</M> 是奇数」</strong>：令 <M>n = 2k+1</M>，平方展开立刻出结果！
            </p>
          }
        />

        <Prose>
          <p>
            为什么可以光明正大地把 <M>{String.raw`p \Rightarrow q`}</M> 换成 <M>{String.raw`\sim q \Rightarrow \sim p`}</M>，却绝不能换成逆命题 <M>{String.raw`q \Rightarrow p`}</M>？切换下面标签，看 4 行真值表一目了然：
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
            <p>
              记住口诀：<strong>“原命题难算，就双双取反再掉头”</strong>。把「<M>n^2</M> 偶 ⇒ <M>n</M> 偶」翻成「<M>n</M> 奇 ⇒ <M>n^2</M> 奇」，代数展开只有 1 行。
            </p>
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
              <strong>重要伏笔：</strong>等下第 7 节证明 <M>{String.raw`\sqrt{2}`}</M> 是无理数时，会连续调用这个结论<strong>两次</strong>！
            </p>
          }
        />
      </BlogSection>

      {/* 06 */}
      <BlogSection id="ch1-induction" num="06" title="数学归纳法：推倒无穷多米诺">
        <StoryHook
          label="多米诺直觉"
          title="怎么只做两件事，就保证一亿张骨牌全部倒下？"
          scene={
            <>
              <strong>① 奠基步（Base Case）：</strong>亲手推倒第 1 张（验 <M>n=1</M>）。
              <br />
              <strong>② 归纳步（Inductive Step）：</strong>保证“只要第 <M>k</M> 张倒了，它就必然撞倒第 <M>k+1</M> 张”（把 <M>P(k)</M> 当已知，推出 <M>P(k+1)</M>）。
            </>
          }
          takeaway={
            <>
              拖动下面滑块看几何真相：每加下一个奇数 <M>2n-1</M>，恰好是在正方形外面贴了一圈严丝合缝的 <strong>L 形砖块</strong>！
            </>
          }
        />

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
            <p>
              套路固定死：写到 <M>n = k+1</M> 的左式时，<strong>把前 <M>k</M> 项整体打包，直接替换成归纳假设 <M>k^2</M></strong>，再加上最后一项 <M>2(k+1)-1 = 2k+1</M>，自动凑成 <M>(k+1)^2</M>！
            </p>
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
      <BlogSection id="ch1-contradiction" num="07" title="反证法：侦探式拆解 √2 无理数">
        <StoryHook
          label="侦探破案法"
          title="正面证「他不是凶手」很难？那就先假装「他就是凶手」！"
          scene={
            <>
              沿着“他就是凶手”往下推，一旦推出“案发时他同时出现在北京和上海”这种<strong>自相矛盾</strong>，就反过来证明假设必错——这就是反证法（Proof by Contradiction）。
            </>
          }
          takeaway={
            <>
              点击下面 4 步，看我们如何设下「最简分数」的伏笔，再亲手把 <M>{String.raw`\sqrt{2}`}</M> 是有理数的假设引爆！
            </>
          }
        />

        <StepWalkthrough
          title="分步透视 · 为什么 √2 不可能是分数？(4 步逻辑链)"
          steps={[
            {
              label: '埋伏笔：反设 + 约成最简',
              content: (
                <>
                  <p>
                    故意假设 <M>{String.raw`\sqrt{2}`}</M> 是<strong>有理数</strong>，写成最简分数 <M>{String.raw`\sqrt{2} = \frac{a}{b}`}</M>（<M>{String.raw`a, b \in \mathbb{Z},\; b \ne 0`}</M>），且 <strong><M>a, b</M> 互质（<M>{String.raw`\gcd(a,b)=1`}</M>，不能再约分）</strong>。
                  </p>
                  <p>记住「互质」这个地雷——第 4 步就要引爆它！</p>
                </>
              ),
            },
            {
              label: '两边平方，揪出 a 是偶数',
              content: (
                <>
                  <p>把 <M>{String.raw`\sqrt{2} = \frac{a}{b}`}</M> 两边平方并去分母：</p>
                  <MathBlock>{String.raw`2 = \frac{a^2}{b^2} \implies a^2 = 2b^2`}</MathBlock>
                  <p>
                    <M>a^2</M> 是偶数 → 调用第 5 节逆否结论，立刻得 <strong><M>a</M> 必为偶数</strong>，记为 <M>a = 2k</M>。
                  </p>
                </>
              ),
            },
            {
              label: '代回去，揪出 b 也是偶数',
              content: (
                <>
                  <p>把 <M>a = 2k</M> 代回 <M>a^2 = 2b^2</M>：</p>
                  <MathBlock>{String.raw`(2k)^2 = 2b^2 \implies 4k^2 = 2b^2 \implies b^2 = 2k^2`}</MathBlock>
                  <p>
                    <M>b^2</M> 也是偶数 → 再调用一次第 5 节结论，得 <strong><M>b</M> 也必为偶数</strong>！
                  </p>
                </>
              ),
            },
            {
              label: '引爆矛盾，收网得证',
              content: (
                <>
                  <p>
                    <M>a</M> 和 <M>b</M> 都是偶数 ⇒ 它们至少有公因数 2，与第 1 步「<M>{String.raw`\gcd(a,b)=1`}</M>（已约到最简）」<strong>彻底矛盾！</strong>
                  </p>
                  <p>
                    因此假设崩塌，<strong><M>{String.raw`\sqrt{2}`}</M> 必为无理数</strong>（<M>{String.raw`\square`}</M>）。
                  </p>
                </>
              ),
            },
          ]}
        />

        <MicroQuiz
          id="ch1-q-coprime"
          tag="找漏洞挑战"
          question="写 √2 无理数的英文证明时，如果漏掉了哪一句话，就算算出「a 和 b 都是偶数」也根本推不出矛盾？"
          options={[
            {
              id: 'missing-gcd',
              label: '漏写了「a/b 是最简分数 / gcd(a, b) = 1（in lowest terms）」',
              correct: true,
              feedback: '一针见血！普通分数（比如 4/6）的分子分母本来就可以都是偶数，只有提前约到最简 gcd(a,b)=1，两个偶数才构成致命矛盾！',
            },
            {
              id: 'missing-pos',
              label: '漏写了「a 和 b 都是正数」',
              feedback: '正负号不影响奇偶性矛盾，真正用来引爆矛盾的是「互质 / in lowest terms」。',
            },
            {
              id: 'missing-square',
              label: '漏写了「√2 大于 1」',
              feedback: '大小范围在这步证明里根本没用到，核心伏笔是「最简分数 gcd(a, b) = 1」。',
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
              下面这段英文直接照抄逻辑骨架：<strong>反设 + <code>gcd(a, b) = 1</code> → 证 <code>a</code> 偶 → 代回证 <code>b</code> 偶 → 引爆矛盾</strong>。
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
      <BlogSection id="ch1-cheatsheet" num="08" title="开卷考场 · 英文证明填空模板">
        <BlogCallout kind="template" title="抄进开卷手册 P1：看到题型直接照句式填空">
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
