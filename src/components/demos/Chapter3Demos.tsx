import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

/** Interactive L1 / L2 / L_inf Norm Explorer */
export function NormShapeExplorer() {
  const [normType, setNormType] = React.useState<'l1' | 'l2' | 'linf'>('l2');
  const [tx, setTx] = React.useState(3);
  const [ty, setTy] = React.useState(4);

  const l1 = Math.abs(tx) + Math.abs(ty);
  const l2 = Math.hypot(tx, ty);
  const linf = Math.max(Math.abs(tx), Math.abs(ty));

  const cx = 145;
  const cy = 145;
  const sc = 18;
  const px = cx + tx * sc;
  const py = cy - ty * sc;

  const meta = {
    l1: {
      badge: `‖x‖₁ = ${l1.toFixed(1)}`,
      role: 'L₁ 范数（曼哈顿距离）',
      desc: '各分量绝对值之和 |x₁| + |x₂|。常用于网格路径规划（只能沿坐标轴移动）与稀疏优化；等距边界为菱形。',
    },
    l2: {
      badge: `‖x‖₂ = ${l2.toFixed(2)}`,
      role: 'L₂ 范数（欧氏距离，本课主力）',
      desc: '直线距离 √(x₁² + x₂²)。由标准点积诱导，对应物理空间中的真实长度；等距边界为圆形。',
    },
    linf: {
      badge: `‖x‖∞ = ${linf.toFixed(1)}`,
      role: 'L∞ 范数（切比雪夫 / 最大分量范数）',
      desc: '取最大分量绝对值 max(|x₁|, |x₂|)。适用于多轴独立电机同步运动的时间瓶颈评估；等距边界为正方形。',
    },
  }[normType];

  return (
    <Breakout title="交互对比：同一点 (x, y) 在 L₁、L₂、L∞ 三种范数下的距离与等距边界">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<'l1' | 'l2' | 'linf'>
            aria-label="选择范数类型"
            size="sm"
            value={normType}
            onValueChange={setNormType}
            options={[
              { value: 'l1', label: 'L₁ 范数' },
              { value: 'l2', label: 'L₂ 欧氏范数' },
              { value: 'linf', label: 'L∞ 范数' },
            ]}
          />
          <StatusBadge variant="outline" className="font-mono text-xs tabular-nums">
            {meta.badge}
          </StatusBadge>
        </div>

        <div className="grid items-center gap-6 md:grid-cols-[295px_1fr]">
          <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <Slider
              label={`横坐标 x = ${tx}`}
              min={-5}
              max={5}
              step={1}
              size="sm"
              showValue={false}
              value={tx}
              onChange={(v) => setTx(Math.round(v))}
            />
            <Slider
              label={`纵坐标 y = ${ty}`}
              min={-5}
              max={5}
              step={1}
              size="sm"
              showValue={false}
              value={ty}
              onChange={(v) => setTy(Math.round(v))}
            />

            <div className="grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
              <div
                className={`rounded-xl px-2.5 py-2 text-center ring-1 ring-inset ${
                  normType === 'l1'
                    ? 'bg-card font-semibold text-foreground ring-foreground/30'
                    : 'bg-card text-muted-foreground ring-border'
                }`}
              >
                <div>L₁</div>
                <div className="mt-0.5 text-xs">{l1.toFixed(1)}</div>
              </div>
              <div
                className={`rounded-xl px-2.5 py-2 text-center ring-1 ring-inset ${
                  normType === 'l2'
                    ? 'bg-card font-semibold text-foreground ring-foreground/30'
                    : 'bg-card text-muted-foreground ring-border'
                }`}
              >
                <div>L₂</div>
                <div className="mt-0.5 text-xs">{l2.toFixed(2)}</div>
              </div>
              <div
                className={`rounded-xl px-2.5 py-2 text-center ring-1 ring-inset ${
                  normType === 'linf'
                    ? 'bg-card font-semibold text-foreground ring-foreground/30'
                    : 'bg-card text-muted-foreground ring-border'
                }`}
              >
                <div>L∞</div>
                <div className="mt-0.5 text-xs">{linf.toFixed(1)}</div>
              </div>
            </div>

            <p className="text-small leading-[1.68] text-(--qi-ink-2)">
              <strong className="text-foreground">{meta.role}：</strong>
              {meta.desc}
            </p>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash) p-3 ring-1 ring-inset ring-border">
            <svg viewBox="0 0 290 290" className="h-auto w-full max-w-[265px]" role="img" aria-label="三种范数路径与等距边界对比">
              {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((k) => (
                <React.Fragment key={k}>
                  <line x1={cx + k * sc} y1={20} x2={cx + k * sc} y2={270} stroke="var(--qi-line)" strokeWidth="0.9" />
                  <line x1={20} y1={cy - k * sc} x2={270} y2={cy - k * sc} stroke="var(--qi-line)" strokeWidth="0.9" />
                </React.Fragment>
              ))}
              <line x1={20} y1={cy} x2={270} y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1.4" />
              <line x1={cx} y1={20} x2={cx} y2={270} stroke="var(--qi-line-strong)" strokeWidth="1.4" />

              {normType === 'l1' && l1 > 0 && (
                <polygon
                  points={`${cx},${cy - l1 * sc} ${cx + l1 * sc},${cy} ${cx},${cy + l1 * sc} ${cx - l1 * sc},${cy}`}
                  fill="var(--qi-k-chat)"
                  fillOpacity="0.08"
                  stroke="var(--qi-k-chat)"
                  strokeOpacity="0.45"
                  strokeDasharray="4 3"
                />
              )}
              {normType === 'l2' && l2 > 0 && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={l2 * sc}
                  fill="var(--qi-k-chat)"
                  fillOpacity="0.08"
                  stroke="var(--qi-k-chat)"
                  strokeOpacity="0.45"
                  strokeDasharray="4 3"
                />
              )}
              {normType === 'linf' && linf > 0 && (
                <rect
                  x={cx - linf * sc}
                  y={cy - linf * sc}
                  width={linf * 2 * sc}
                  height={linf * 2 * sc}
                  fill="var(--qi-k-chat)"
                  fillOpacity="0.08"
                  stroke="var(--qi-k-chat)"
                  strokeOpacity="0.45"
                  strokeDasharray="4 3"
                />
              )}

              {normType === 'l1' && (
                <polyline points={`${cx},${cy} ${px},${cy} ${px},${py}`} fill="none" stroke="var(--qi-k-chat)" strokeWidth="2.8" strokeLinejoin="round" />
              )}
              {normType === 'l2' && (
                <line x1={cx} y1={cy} x2={px} y2={py} stroke="var(--qi-k-chat)" strokeWidth="2.8" strokeLinecap="round" />
              )}
              {normType === 'linf' && (
                <>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={px}
                    y2={cy}
                    stroke={Math.abs(tx) >= Math.abs(ty) ? 'var(--qi-k-chat)' : 'var(--qi-ink-4)'}
                    strokeWidth={Math.abs(tx) >= Math.abs(ty) ? 3 : 1.6}
                    strokeDasharray={Math.abs(tx) >= Math.abs(ty) ? undefined : '3 3'}
                  />
                  <line
                    x1={cx}
                    y1={cy}
                    x2={cx}
                    y2={py}
                    stroke={Math.abs(ty) > Math.abs(tx) ? 'var(--qi-k-chat)' : 'var(--qi-ink-4)'}
                    strokeWidth={Math.abs(ty) > Math.abs(tx) ? 3 : 1.6}
                    strokeDasharray={Math.abs(ty) > Math.abs(tx) ? undefined : '3 3'}
                  />
                </>
              )}

              <circle cx={cx} cy={cy} r={3.5} fill="var(--qi-ink)" />
              <circle cx={px} cy={py} r={5} fill="var(--qi-ink)" />
              <text x={px + 8} y={py - 6} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
                ({tx}, {ty})
              </text>
            </svg>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              虚线为当前范数对应的等距边界（菱形 / 圆形 / 正方形）
            </p>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

/**
 * Interactive Orthogonal Projection & Gram-Schmidt Visualizer (Chapter 3)
 */
export function ProjectionGramSchmidtDemo() {
  const [mode, setMode] = React.useState<'proj' | 'gs'>('proj');
  const [uDeg, setUDeg] = React.useState(62);
  const [gsStep, setGsStep] = React.useState<1 | 2 | 3>(1);

  const vx = 2.4;
  const vy = 0.8;
  const vNorm2 = vx * vx + vy * vy;

  const rad = (uDeg * Math.PI) / 180;
  const ux = 2.3 * Math.cos(rad);
  const uy = 2.3 * Math.sin(rad);

  const coeff = (ux * vx + uy * vy) / vNorm2;
  const px = coeff * vx;
  const py = coeff * vy;
  const ex = ux - px;
  const ey = uy - py;
  const errDotV = ex * vx + ey * vy;
  const errNorm = Math.hypot(ex, ey);

  const v1 = { x: 2.0, y: 0.5 };
  const v2 = { x: 1.1, y: 2.0 };
  const c21 = (v2.x * v1.x + v2.y * v1.y) / (v1.x * v1.x + v1.y * v1.y);
  const w2 = { x: v2.x - c21 * v1.x, y: v2.y - c21 * v1.y };
  const n1 = Math.hypot(v1.x, v1.y);
  const n2 = Math.hypot(w2.x, w2.y);
  const u1 = { x: v1.x / n1, y: v1.y / n1 };
  const u2 = { x: w2.x / n2, y: w2.y / n2 };

  const cx = 170;
  const cy = 205;
  const sc = 56;
  const pt = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });

  return (
    <Breakout title="交互图示：正交投影的最短误差性质与 Gram–Schmidt 正交化步骤">
      <div className="flex flex-col gap-4">
        <Tabs<'proj' | 'gs'>
          aria-label="选择演示模式"
          size="sm"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: 'proj', label: '正交投影 proj_v(u)' },
            { value: 'gs', label: 'Gram–Schmidt 正交化过程' },
          ]}
        />

        {mode === 'proj' ? (
          <div className="grid items-center gap-6 md:grid-cols-[300px_1fr]">
            <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  正交性检验
                </span>
                <StatusBadge variant="outline" className="font-mono text-[11px] tabular-nums">
                  ⟨e, v⟩ = {errDotV.toFixed(3)}
                </StatusBadge>
              </div>

              <Slider
                label="向量 u 的角度 (°)"
                min={-40}
                max={190}
                step={2}
                size="sm"
                value={uDeg}
                onChange={(v) => setUDeg(Math.round(v))}
              />

              <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-xs ring-1 ring-inset ring-border tabular-nums">
                <div>系数 a = ⟨u, v⟩ / ⟨v, v⟩ = {coeff.toFixed(2)}</div>
                <div className="text-(--qi-k-chat)">
                  proj_v(u) = ({px.toFixed(2)}, {py.toFixed(2)})
                </div>
                <div className="text-(--qi-k-tools)">
                  误差垂线 ‖e‖ = {errNorm.toFixed(2)}
                </div>
              </div>

              <p className="text-small leading-[1.68] text-(--qi-ink-2)">
                无论 <strong className="text-foreground">u</strong> 指向何处，残差向量{' '}
                <span className="font-mono">e = u − proj_v(u)</span> 始终与{' '}
                <strong className="text-foreground">v</strong> 保持正交（内积恒为 0），这保证了投影点到 u 的欧氏距离最小。
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash) p-3 ring-1 ring-inset ring-border">
              <svg viewBox="0 0 380 280" className="h-auto w-full max-w-[390px]">
                <line
                  x1={pt(-vx * 1.4, -vy * 1.4).sx}
                  y1={pt(-vx * 1.4, -vy * 1.4).sy}
                  x2={pt(vx * 1.5, vy * 1.5).sx}
                  y2={pt(vx * 1.5, vy * 1.5).sy}
                  stroke="var(--qi-line-strong)"
                  strokeDasharray="4 4"
                  strokeWidth="1.4"
                />
                <line x1={cx} y1={cy} x2={pt(vx, vy).sx} y2={pt(vx, vy).sy} stroke="var(--qi-ink-4)" strokeWidth="2.4" strokeLinecap="round" />
                <line x1={cx} y1={cy} x2={pt(px, py).sx} y2={pt(px, py).sy} stroke="var(--qi-k-chat)" strokeWidth="3.8" strokeLinecap="round" />
                <line x1={pt(px, py).sx} y1={pt(px, py).sy} x2={pt(ux, uy).sx} y2={pt(ux, uy).sy} stroke="var(--qi-k-tools)" strokeWidth="2.2" strokeDasharray="5 3" />
                <line x1={cx} y1={cy} x2={pt(ux, uy).sx} y2={pt(ux, uy).sy} stroke="var(--qi-ink)" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx={pt(ux, uy).sx} cy={pt(ux, uy).sy} r={4.8} fill="var(--qi-ink)" />
                <circle cx={pt(px, py).sx} cy={pt(px, py).sy} r={4.5} fill="var(--qi-k-chat)" />

                <text x={pt(ux, uy).sx + 8} y={pt(ux, uy).sy - 5} fontSize="11.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">u</text>
                <text x={pt(vx, vy).sx + 6} y={pt(vx, vy).sy + 14} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">v</text>
                <text x={pt(px, py).sx + 6} y={pt(px, py).sy + 16} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">proj_v(u)</text>
                <text x={(pt(px, py).sx + pt(ux, uy).sx) / 2 + 8} y={(pt(px, py).sy + pt(ux, uy).sy) / 2} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">e (⊥ v)</text>
              </svg>
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-6 md:grid-cols-[300px_1fr]">
            <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                分步观察
              </span>
              <div className="flex flex-col gap-2">
                {(
                  [
                    [1, '1. 保留基准方向 w₁ = v₁'],
                    [2, '2. 减去投影分量，得 w₂ ⊥ w₁'],
                    [3, '3. 单位化得到标准正交基 û₁, û₂'],
                  ] as const
                ).map(([s, lbl]) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setGsStep(s)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-left text-xs font-medium ring-1 ring-inset transition-colors ${
                      gsStep === s
                        ? 'bg-(--qi-accent) text-(--qi-on-accent) ring-(--qi-accent)'
                        : 'bg-card text-foreground ring-border hover:bg-(--qi-wash)'
                    }`}
                  >
                    <span>{lbl}</span>
                  </button>
                ))}
              </div>
              <p className="border-t border-border pt-3 text-small leading-[1.68] text-(--qi-ink-2)">
                {gsStep === 1 && '原始基 {v₁, v₂} 夹角非直角。先固定第一根向量，令 w₁ = v₁。'}
                {gsStep === 2 && '计算 v₂ 在 w₁ 上的投影并减去，剩余分量 w₂ = v₂ − proj_{w₁}(v₂) 严格垂直于 w₁。'}
                {gsStep === 3 && '分别除以各自欧氏长度 ‖w₁‖、‖w₂‖，得到长度均为 1 且两两正交的单位正交基 {û₁, û₂}。'}
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash) p-3 ring-1 ring-inset ring-border">
              <svg viewBox="0 0 380 280" className="h-auto w-full max-w-[390px]">
                {gsStep === 3 && (
                  <circle cx={cx} cy={cy} r={sc} fill="none" stroke="var(--qi-success)" strokeOpacity="0.45" strokeDasharray="3 3" />
                )}

                <line x1={cx} y1={cy} x2={pt(v1.x, v1.y).sx} y2={pt(v1.x, v1.y).sy} stroke="var(--qi-ink)" strokeOpacity={gsStep === 3 ? 0.25 : 0.85} strokeWidth="2.4" strokeLinecap="round" />
                <line x1={cx} y1={cy} x2={pt(v2.x, v2.y).sx} y2={pt(v2.x, v2.y).sy} stroke="var(--qi-ink-3)" strokeOpacity={gsStep >= 2 ? 0.3 : 0.85} strokeWidth="2.2" strokeDasharray={gsStep >= 2 ? '4 4' : undefined} strokeLinecap="round" />

                {gsStep >= 2 && (
                  <>
                    <line x1={cx} y1={cy} x2={pt(c21 * v1.x, c21 * v1.y).sx} y2={pt(c21 * v1.x, c21 * v1.y).sy} stroke="var(--qi-k-tools)" strokeWidth="3" strokeOpacity="0.6" />
                    <line x1={cx} y1={cy} x2={pt(w2.x, w2.y).sx} y2={pt(w2.x, w2.y).sy} stroke="var(--qi-k-chat)" strokeOpacity={gsStep === 3 ? 0.3 : 1} strokeWidth="2.8" strokeLinecap="round" />
                  </>
                )}

                {gsStep === 3 && (
                  <>
                    <line x1={cx} y1={cy} x2={pt(u1.x, u1.y).sx} y2={pt(u1.x, u1.y).sy} stroke="var(--qi-success)" strokeWidth="3.4" strokeLinecap="round" />
                    <line x1={cx} y1={cy} x2={pt(u2.x, u2.y).sx} y2={pt(u2.x, u2.y).sy} stroke="var(--qi-success)" strokeWidth="3.4" strokeLinecap="round" />
                    <text x={pt(u1.x, u1.y).sx + 6} y={pt(u1.x, u1.y).sy + 14} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">û₁</text>
                    <text x={pt(u2.x, u2.y).sx + 8} y={pt(u2.x, u2.y).sy} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">û₂</text>
                  </>
                )}

                <text x={pt(v1.x, v1.y).sx + 6} y={pt(v1.x, v1.y).sy} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">v₁ = w₁</text>
                <text x={pt(v2.x, v2.y).sx + 6} y={pt(v2.x, v2.y).sy} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">v₂</text>
                {gsStep >= 2 && (
                  <text x={pt(w2.x, w2.y).sx - 28} y={pt(w2.x, w2.y).sy - 6} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">w₂ (⊥ w₁)</text>
                )}
              </svg>
            </div>
          </div>
        )}
      </div>
    </Breakout>
  );
}

/** Interactive Least Squares Residual Minimizer for Assignment 1 Q4(2) */
export function LeastSquaresA1Q4Demo() {
  const optA = 43 / 39;
  const optB = -17 / 78;
  const [a, setA] = React.useState(0.8);
  const [b, setB] = React.useState(0.2);

  const pts = [
    { xw: 2, yw: 3, xr: 2 },
    { xw: 4, yw: 5, xr: 3 },
    { xw: 3, yw: 2, xr: 3 },
  ];

  const rows = pts.map((p) => {
    const pred = a * p.xw + b * p.yw;
    const res = p.xr - pred;
    return { ...p, pred, res, res2: res * res };
  });

  const sse = rows.reduce((acc, r) => acc + r.res2, 0);
  const optSse = 7 / 39;
  const atr1 = rows.reduce((acc, r) => acc + r.xw * r.res, 0);
  const atr2 = rows.reduce((acc, r) => acc + r.yw * r.res, 0);
  const isOptimal = Math.abs(a - optA) < 0.015 && Math.abs(b - optB) < 0.015;

  return (
    <Breakout title="交互验证：Assignment 1 Q4(2) 第一行参数 (a, b) 对残差平方和的影响">
      <div className="grid items-start gap-6 md:grid-cols-[310px_1fr]">
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              模型 X_R ≈ a·X_W + b·Y_W
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ring-1 ring-inset tabular-nums ${
                isOptimal
                  ? 'bg-(--qi-wash) text-(--qi-success) ring-border'
                  : 'bg-card text-foreground ring-border'
              }`}
            >
              SSE = {sse.toFixed(4)}
            </span>
          </div>

          <Slider
            label={`参数 a = ${a.toFixed(2)}`}
            min={0}
            max={2}
            step={0.02}
            size="sm"
            showValue={false}
            value={Number(a.toFixed(2))}
            onChange={setA}
          />
          <Slider
            label={`参数 b = ${b.toFixed(2)}`}
            min={-1}
            max={1}
            step={0.02}
            size="sm"
            showValue={false}
            value={Number(b.toFixed(2))}
            onChange={setB}
          />

          <Button
            size="sm"
            material="tinted"
            pull={false}
            className="w-full bg-(--qi-accent) text-(--qi-on-accent)"
            onClick={() => {
              setA(optA);
              setB(optB);
            }}
          >
            设为正规方程最优解 (43/39, −17/78)
          </Button>

          <div className="rounded-xl bg-card p-3 font-mono text-[11.5px] ring-1 ring-inset ring-border tabular-nums">
            <div className="text-muted-foreground">正交性检验 Aᵀr（最优解时应为 0）：</div>
            <div className={isOptimal ? 'font-semibold text-(--qi-success)' : 'text-foreground'}>
              Aᵀr = [{atr1.toFixed(3)}, {atr2.toFixed(3)}]ᵀ
            </div>
            <div className="mt-1 text-muted-foreground">
              理论最小 SSE = 7/39 ≈ {optSse.toFixed(4)}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
            <table className="w-full border-collapse text-left text-body tabular-nums">
              <thead>
                <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                  <th className="px-3.5 py-2.5">观测点 (X_W, Y_W)</th>
                  <th className="px-3.5 py-2.5">实测 X_R</th>
                  <th className="px-3.5 py-2.5">预测值</th>
                  <th className="px-3.5 py-2.5">残差 rᵢ</th>
                  <th className="px-3.5 py-2.5">残差平方 rᵢ²</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-xs">
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td className="px-3.5 py-2.5">#{i + 1} ({r.xw}, {r.yw})</td>
                    <td className="px-3.5 py-2.5">{r.xr.toFixed(2)}</td>
                    <td className="px-3.5 py-2.5">{r.pred.toFixed(3)}</td>
                    <td className="px-3.5 py-2.5">{r.res >= 0 ? `+${r.res.toFixed(3)}` : r.res.toFixed(3)}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-(--qi-k-tools)">{r.res2.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-2 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex justify-between font-mono text-xs tabular-nums">
              <span className="text-muted-foreground">第一行残差平方和 SSE = r₁² + r₂² + r₃²</span>
              <strong className={isOptimal ? 'text-(--qi-success)' : 'text-foreground'}>
                {sse.toFixed(4)} {isOptimal ? '（全局极小值）' : ''}
              </strong>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-foreground/10">
              <div
                className="h-full rounded-full transition-[width] duration-150"
                style={{
                  width: `${Math.min(100, (sse / 6) * 100)}%`,
                  backgroundColor: isOptimal ? 'var(--qi-success)' : 'var(--qi-k-tools)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
