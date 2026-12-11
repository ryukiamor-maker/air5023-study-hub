import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { CircleAlert, CircleCheck } from '@/registry/qi/lib/icons';
import { M } from '@/src/components/Math';
import { Breakout, useChapterQuest } from '@/src/components/BlogPrimitives';

/**
 * Interactive L-Shaped Odd Number Tiling for Lecture 1 Induction Example:
 * 1 + 3 + 5 + ... + (2n - 1) = n^2
 */
export function InductionTileDemo() {
  const [n, setN] = React.useState(4);

  const cell = 34;
  const maxN = 7;
  const pad = 18;
  const boardSize = maxN * cell;
  const svgSize = boardSize + pad * 2;

  const oddTerms = Array.from({ length: n }, (_, i) => 2 * i + 1);
  const prevSquare = (n - 1) * (n - 1);
  const newLayerCount = 2 * n - 1;

  return (
    <Breakout
      title="交互图示 · 为什么 1 + 3 + 5 + … + (2n − 1) 必然等于 n²？"
      subtitle="拖动 QìωíQ 液态玻璃滑块，亲眼看「归纳步」如何把 k×k 正方形包成 (k+1)×(k+1)"
    >
      <div className="grid items-center gap-6 md:grid-cols-[290px_1fr]">
        {/* Left Control Rail (Maxime Heckel Uniforms style) */}
        <div className="flex flex-col gap-4 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              INDUCTION STEP CONTROL
            </span>
            <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
              n = {n}
            </StatusBadge>
          </div>

          <Slider
            label="项数 n（边长）"
            min={1}
            max={maxN}
            step={1}
            size="sm"
            value={n}
            onChange={(val) => setN(Math.round(val))}
          />

          <div className="flex flex-col gap-2 border-t border-border pt-3 text-small text-(--qi-ink-2)">
            <div>
              <strong className="text-foreground">当前算式：</strong>
              <div className="mt-1 font-mono text-xs text-foreground tabular-nums">
                {oddTerms.join(' + ')} = {n * n} = {n}²
              </div>
            </div>
            {n === 1 ? (
              <p>
                <strong className="text-foreground">奠基步 (Base Case)：</strong>
                只有 1 块核心砖块，<M>1 = 1^2</M>，第一张多米诺骨牌稳稳倒下！
              </p>
            ) : (
              <p>
                <strong className="text-foreground">归纳步 (k={n - 1} → {n})：</strong>
                已有 <span className="font-mono">{n - 1}×{n - 1} = {prevSquare}</span> 块深灰底盘；在右侧与下侧贴上一层{' '}
                <span className="font-mono font-semibold text-(--qi-k-chat)">
                  L 形蓝边（共 2×{n}−1 = {newLayerCount} 块）
                </span>
                ，刚好拼成严丝合缝的 <span className="font-mono">{n}×{n} = {n * n}</span> 大正方形！
              </p>
            )}
          </div>
        </div>

        {/* Right Monochrome + Single Focal Accent SVG Stage */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-(--qi-wash)/60 p-4">
          <svg
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            className="h-auto w-full max-w-[300px]"
            role="img"
            aria-label={`${n} 乘 ${n} 奇数拼图可视化`}
          >
            {/* Background subtle 7x7 reference grid */}
            {Array.from({ length: maxN * maxN }, (_, idx) => {
              const r = Math.floor(idx / maxN);
              const c = idx % maxN;
              const layer = Math.max(r, c) + 1;
              const visible = layer <= n;
              const isLatest = layer === n;
              const x = pad + c * cell;
              const y = pad + r * cell;

              return (
                <g key={idx}>
                  <rect
                    x={x + 2}
                    y={y + 2}
                    width={cell - 4}
                    height={cell - 4}
                    rx={6}
                    fill={
                      !visible
                        ? 'transparent'
                        : isLatest
                          ? 'var(--qi-k-chat)'
                          : 'var(--qi-ink)'
                    }
                    fillOpacity={!visible ? 0 : isLatest ? 0.88 : 0.14 + layer * 0.09}
                    stroke={!visible ? 'var(--qi-line-strong)' : 'transparent'}
                    strokeDasharray={!visible ? '2 3' : undefined}
                    strokeWidth={1}
                  />
                  {visible && (
                    <text
                      x={x + cell / 2}
                      y={y + cell / 2 + 4}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="var(--qi-font-mono)"
                      fill={isLatest ? '#FFFFFF' : 'var(--qi-ink)'}
                      fillOpacity={isLatest ? 0.96 : 0.72}
                    >
                      {2 * layer - 1}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            每格数字代表该 L 形层新增的奇数 (2k − 1) · 蓝色层 = 最新一层
          </p>
        </div>
      </div>
    </Breakout>
  );
}

type LogicMode = 'original' | 'contrapositive' | 'converse';

/** Interactive Logic Truth-Table Explorer: why Contrapositive is equivalent to p=>q while Converse is NOT */
export function LogicTruthTableDemo() {
  const [mode, setMode] = React.useState<LogicMode>('contrapositive');

  const rows = [
    { p: true, q: true, scene: '撞墙且传感器响（正常触发）' },
    { p: true, q: false, scene: '撞墙了但传感器没响（系统违背承诺！）' },
    { p: false, q: true, scene: '没撞墙但传感器误报（不违背“撞墙必响”）' },
    { p: false, q: false, scene: '没撞墙且没响（风平浪静）' },
  ];

  const evalExpr = (m: LogicMode, p: boolean, q: boolean) => {
    if (m === 'original') return !p || q; // p => q
    if (m === 'contrapositive') return q || !p; // ~q => ~p
    return !q || p; // q => p
  };

  const titles: Record<LogicMode, { formula: string; verdict: string; ok: boolean }> = {
    original: {
      formula: 'p ⇒ q（原命题：若撞墙，则传感器必触发）',
      verdict: '基准真值表：仅在「p真、q假」时为假',
      ok: true,
    },
    contrapositive: {
      formula: '∼q ⇒ ∼p（逆否命题：若传感器没触发，则必未撞墙）',
      verdict: '4 行真值与原命题 100% 完全相同 → 可以直接拿来替代证明！',
      ok: true,
    },
    converse: {
      formula: 'q ⇒ p（逆命题：若传感器触发，则一定撞墙了）',
      verdict: '第 2、3 行与原命题不同（可能是误报）→ 绝不能用来替代证明！',
      ok: false,
    },
  };

  const info = titles[mode];

  return (
    <Breakout
      title="交互对比 · 为什么「逆否命题」等价于原命题，而「逆命题」不行？"
      subtitle="用机器人防撞传感器场景，对比四种逻辑组合的真值表"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs<LogicMode>
            aria-label="选择命题形式"
            size="sm"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: 'original', label: '原命题 p ⇒ q' },
              { value: 'contrapositive', label: '逆否命题 ∼q ⇒ ∼p' },
              { value: 'converse', label: '逆命题 q ⇒ p (误区)' },
            ]}
          />
          <StatusBadge variant={info.ok ? 'accent' : 'destructive'}>
            {info.ok ? '与原命题逻辑等价 ✓' : '不等价 ✗'}
          </StatusBadge>
        </div>

        <p className="text-small text-muted-foreground">
          <strong className="text-foreground">{info.formula}</strong> — {info.verdict}
        </p>

        <div className="overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">p (撞墙)</th>
                <th className="px-4 py-2.5">q (传感器响)</th>
                <th className="px-4 py-2.5">原命题 p ⇒ q</th>
                <th className="px-4 py-2.5">当前选中命题</th>
                <th className="px-4 py-2.5">机器人直觉解读</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r, i) => {
                const orig = evalExpr('original', r.p, r.q);
                const cur = evalExpr(mode, r.p, r.q);
                const mismatch = orig !== cur;
                return (
                  <tr
                    key={i}
                    className={mismatch ? 'bg-(--qi-danger-bg)' : undefined}
                  >
                    <td className="px-4 py-2.5 font-mono text-xs">{r.p ? 'T (真)' : 'F (假)'}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{r.q ? 'T (真)' : 'F (假)'}</td>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold">
                      {orig ? 'T' : 'F'}
                    </td>
                    <td
                      className={`px-4 py-2.5 font-mono text-xs font-semibold ${
                        mismatch ? 'text-(--qi-danger)' : 'text-(--qi-success)'
                      }`}
                    >
                      {cur ? 'T' : 'F'} {mismatch ? '（冲突!）' : '（一致）'}
                    </td>
                    <td className="px-4 py-2.5 text-small text-(--qi-ink-2)">{r.scene}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Breakout>
  );
}

type ProofMethodId = 'direct' | 'cases' | 'contrapositive' | 'induction' | 'contradiction';

const PROOF_WEAPONS: { id: ProofMethodId; label: string; tag: string }[] = [
  { id: 'direct', label: '直接证明', tag: 'p ⇒ q' },
  { id: 'cases', label: '穷举分类', tag: 'Case 1..k' },
  { id: 'contrapositive', label: '逆否命题', tag: '∼q ⇒ ∼p' },
  { id: 'induction', label: '数学归纳法', tag: 'n → n+1' },
  { id: 'contradiction', label: '反证法', tag: '假设 ∼p' },
];

const PROOF_DRILLS: {
  id: string;
  prompt: string;
  clue: string;
  answer: ProofMethodId;
  why: string;
}[] = [
  {
    id: 'd1',
    prompt: '证明：对所有正整数 n ≥ 1，都有 1 + 2 + … + n = n(n+1)/2。',
    clue: '暗号：「for all n ≥ 1」+ 求和公式',
    answer: 'induction',
    why: '看到「对所有正整数 n ≥ 1」的等式，第一时间掏出数学归纳法：推倒 n=1，再用 P(k) 推 P(k+1)。',
  },
  {
    id: 'd2',
    prompt: '证明：不存在最大的素数（质数有无穷多个）。',
    clue: '暗号：「不存在 / 无穷多 / 无理数」',
    answer: 'contradiction',
    why: '否定性结论（不存在、唯一、无理数）正面很难下手，直接反证法：先假设素数只有有限个，构造它们的乘积加 1 引爆矛盾！',
  },
  {
    id: 'd3',
    prompt: '证明：若整数 3n + 2 是奇数，则 n 是奇数。',
    clue: '暗号：前面复杂（3n+2），后面干净（n）',
    answer: 'contrapositive',
    why: '顺着解 3n+2 = 2k+1 会出现分数；改证逆否命题「若 n 为偶（n=2k），则 3n+2 = 6k+2 为偶」，两秒秒杀！',
  },
  {
    id: 'd4',
    prompt: '证明：任意整数 n 的平方 n² 除以 4，余数只能是 0 或 1。',
    clue: '暗号：除以 2 或 3 的余数只有有限几种',
    answer: 'cases',
    why: '整数非偶即奇（n=2k 或 2k+1），正好切成 2 种互不漏掉的情况，分别平方就能穷举通关。',
  },
  {
    id: 'd5',
    prompt: '证明：两个偶数的乘积一定是 4 的倍数。',
    clue: '暗号：定义干净，直接代入就能展开',
    answer: 'direct',
    why: '直接把两个偶数写成 2a 和 2b，一乘得到 4ab，连弯都不用拐，直接证明最快！',
  },
];

/** 3-second Proof Method Weapon Selector Trainer for Chapter 1 */
export function ProofSelectorDemo() {
  const { markDone, isDone } = useChapterQuest('ch1-quest-proof-selector');
  const [idx, setIdx] = React.useState(0);
  const [picked, setPicked] = React.useState<ProofMethodId | null>(null);
  const [solvedIds, setSolvedIds] = React.useState<Set<string>>(() => new Set());

  const drill = PROOF_DRILLS[idx];
  const isCorrect = picked === drill.answer;

  const choose = (method: ProofMethodId) => {
    setPicked(method);
    if (method === drill.answer) {
      setSolvedIds((prev) => {
        const next = new Set(prev);
        next.add(drill.id);
        if (next.size >= 3) markDone();
        return next;
      });
    }
  };

  const go = (nextIdx: number) => {
    setIdx(nextIdx);
    setPicked(null);
  };

  return (
    <Breakout title="3 秒选招训练器 · 看到题干立刻掏出正确证明武器（答对 3 题即通关）">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {PROOF_DRILLS.map((item, i) => {
              const cleared = solvedIds.has(item.id);
              const active = i === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(i)}
                  className={`inline-flex h-7 items-center gap-1 rounded-full px-3 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-foreground text-background font-semibold'
                      : cleared
                        ? 'bg-[color-mix(in_srgb,var(--qi-success)_12%,transparent)] text-foreground ring-1 ring-inset ring-[color-mix(in_srgb,var(--qi-success)_35%,transparent)]'
                        : 'bg-(--qi-wash) text-muted-foreground ring-1 ring-inset ring-border hover:text-foreground'
                  }`}
                >
                  <span>第 {i + 1} 题</span>
                  {cleared && <CircleCheck className="size-3 text-(--qi-success)" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <StatusBadge variant={isDone ? 'accent' : 'outline'} className="font-mono text-[11px] tabular-nums">
            {isDone ? `已通关 (${solvedIds.size}/5)` : `进度 ${solvedIds.size} / 3`}
          </StatusBadge>
        </div>

        <div className="rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="font-mono text-[11px] text-muted-foreground">考场模拟题干 #{idx + 1}</div>
          <p className="mt-1.5 text-[15px] font-semibold text-foreground">{drill.prompt}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROOF_WEAPONS.map((w) => {
            const selected = picked === w.id;
            const right = selected && w.id === drill.answer;
            const wrong = selected && w.id !== drill.answer;
            return (
              <Button
                key={w.id}
                size="sm"
                material={selected ? 'tinted' : 'clear'}
                pull={false}
                onClick={() => choose(w.id)}
                className={
                  right
                    ? 'bg-(--qi-success) text-white'
                    : wrong
                      ? 'bg-(--qi-danger-bg) text-(--qi-danger)'
                      : undefined
                }
              >
                <span>{w.label}</span>
                <span className="font-mono text-[10.5px] opacity-70">{w.tag}</span>
              </Button>
            );
          })}
        </div>

        {picked && (
          <div
            className={`flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-small leading-[1.68] ring-1 ring-inset ${
              isCorrect
                ? 'bg-[color-mix(in_srgb,var(--qi-success)_10%,transparent)] text-foreground ring-[color-mix(in_srgb,var(--qi-success)_35%,transparent)]'
                : 'bg-(--qi-danger-bg) text-foreground ring-(--qi-danger-border)'
            }`}
          >
            <div className="flex items-start gap-2">
              {isCorrect ? (
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-(--qi-success)" aria-hidden="true" />
              ) : (
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-(--qi-danger)" aria-hidden="true" />
              )}
              <div>
                <strong>{isCorrect ? '选招精准！' : '这把武器有点费劲 — '}</strong>
                {isCorrect ? drill.why : `再看一眼${drill.clue}，换一把更顺手的武器试试！`}
              </div>
            </div>

            {isCorrect && idx < PROOF_DRILLS.length - 1 && (
              <Button size="sm" material="clear" pull={false} onClick={() => go(idx + 1)}>
                下一题 →
              </Button>
            )}
          </div>
        )}
      </div>
    </Breakout>
  );
}
