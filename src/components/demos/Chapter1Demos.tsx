import * as React from 'react';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { M } from '@/src/components/Math';
import { Breakout } from '@/src/components/BlogPrimitives';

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
    <Breakout title="几何直观：为什么前 n 个正奇数之和恒等于 n²">
      <div className="grid items-center gap-6 md:grid-cols-[295px_1fr]">
        <div className="flex flex-col gap-4 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              项数控制
            </span>
            <StatusBadge variant="outline" className="font-mono text-[11px] tabular-nums">
              n = {n}
            </StatusBadge>
          </div>

          <Slider
            label="项数 n（正方形边长）"
            min={1}
            max={maxN}
            step={1}
            size="sm"
            value={n}
            onChange={(val) => setN(Math.round(val))}
          />

          <div className="flex flex-col gap-2 border-t border-border pt-3 text-small leading-[1.7] text-(--qi-ink-2)">
            <div>
              <strong className="text-foreground">当前等式：</strong>
              <div className="mt-1 font-mono text-xs text-foreground tabular-nums">
                {oddTerms.join(' + ')} = {n * n} = {n}²
              </div>
            </div>
            {n === 1 ? (
              <p>
                <strong className="text-foreground">奠基步（n = 1）：</strong>
                仅有 1 个单位方格，满足 <M>1 = 1^2</M>，起始条件成立。
              </p>
            ) : (
              <p>
                <strong className="text-foreground">归纳步（k = {n - 1} → {n}）：</strong>
                在已有的 <span className="font-mono">{n - 1}×{n - 1} = {prevSquare}</span> 方阵右侧与下侧补上一层{' '}
                <span className="font-mono font-semibold text-(--qi-k-chat)">
                  L 形边框（共 2×{n}−1 = {newLayerCount} 格）
                </span>
                ，恰好构成 <span className="font-mono">{n}×{n} = {n * n}</span> 的完整正方形。
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <svg
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            className="h-auto w-full max-w-[290px]"
            role="img"
            aria-label={`${n} 乘 ${n} 奇数拼图可视化`}
          >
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
                    fillOpacity={!visible ? 0 : isLatest ? 0.9 : 0.1 + layer * 0.08}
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
                      fillOpacity={isLatest ? 0.96 : 0.74}
                    >
                      {2 * layer - 1}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            方格内数字为该层新增的奇数 (2k − 1)，蓝色为第 n 层
          </p>
        </div>
      </div>
    </Breakout>
  );
}

type LogicMode = 'original' | 'contrapositive' | 'converse';

/** Interactive Logic Truth-Table Explorer: Contrapositive vs Converse equivalence */
export function LogicTruthTableDemo() {
  const [mode, setMode] = React.useState<LogicMode>('contrapositive');

  const rows = [
    { p: true, q: true, scene: '发生碰撞且传感器报警（符合规则）' },
    { p: true, q: false, scene: '发生碰撞但未报警（违背“碰撞必报警”）' },
    { p: false, q: true, scene: '未碰撞但传感器误报（未违背“碰撞必报警”）' },
    { p: false, q: false, scene: '未碰撞且未报警（符合规则）' },
  ];

  const evalExpr = (m: LogicMode, p: boolean, q: boolean) => {
    if (m === 'original') return !p || q;
    if (m === 'contrapositive') return q || !p;
    return !q || p;
  };

  const titles: Record<LogicMode, { formula: string; verdict: string; ok: boolean }> = {
    original: {
      formula: '原命题 p ⇒ q（若发生碰撞，则传感器报警）',
      verdict: '仅在“前提 p 为真、结论 q 为假”时整体为假。',
      ok: true,
    },
    contrapositive: {
      formula: '逆否命题 ∼q ⇒ ∼p（若传感器未报警，则未发生碰撞）',
      verdict: '4 种组合的真值与原命题完全一致，因此二者逻辑等价，可直接互相替代证明。',
      ok: true,
    },
    converse: {
      formula: '逆命题 q ⇒ p（若传感器报警，则一定发生了碰撞）',
      verdict: '第 2、3 行真值与原命题相反（忽略了传感器误报的可能），不能替代原命题。',
      ok: false,
    },
  };

  const info = titles[mode];

  return (
    <Breakout title="真值表对比：逆否命题与原命题等价，逆命题不等价">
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
              { value: 'converse', label: '逆命题 q ⇒ p' },
            ]}
          />
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
              info.ok
                ? 'bg-(--qi-wash) text-(--qi-success) ring-border'
                : 'bg-(--qi-danger-bg) text-(--qi-danger) ring-(--qi-danger-border)'
            }`}
          >
            {info.ok ? '与原命题逻辑等价' : '与原命题不等价'}
          </span>
        </div>

        <p className="text-small leading-[1.7] text-(--qi-ink-2)">
          <strong className="text-foreground">{info.formula}</strong>：{info.verdict}
        </p>

        <div className="overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
          <table className="w-full border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                <th className="px-4 py-2.5">p（碰撞）</th>
                <th className="px-4 py-2.5">q（报警）</th>
                <th className="px-4 py-2.5">原命题 p ⇒ q</th>
                <th className="px-4 py-2.5">所选命题</th>
                <th className="px-4 py-2.5">对应情形</th>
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
                    <td className="px-4 py-2.5 font-mono text-xs">{r.p ? 'T' : 'F'}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{r.q ? 'T' : 'F'}</td>
                    <td className="px-4 py-2.5 font-mono text-xs font-semibold">
                      {orig ? 'T' : 'F'}
                    </td>
                    <td
                      className={`px-4 py-2.5 font-mono text-xs font-semibold ${
                        mismatch ? 'text-(--qi-k-tools)' : 'text-(--qi-success)'
                      }`}
                    >
                      {cur ? 'T' : 'F'}（{mismatch ? '不一致' : '一致'}）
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
