import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

/** Interactive L1 / L2 / L_inf Norm Explorer: Taxi vs Drone vs Dual-Motor Robot */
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
      role: '出租车 / 网格机器人',
      desc: '只能横着或竖着走街区，不能斜穿大楼！距离 = |x| + |y|，单位球是一颗菱形。',
    },
    l2: {
      badge: `‖x‖₂ = ${l2.toFixed(2)}`,
      role: '无人机直线飞行（本课主力）',
      desc: '两点之间拉一根绷直的绳子！距离 = √(x² + y²)，单位球是完美圆形，也是唯一由点积诱导的范数。',
    },
    linf: {
      badge: `‖x‖∞ = ${linf.toFixed(1)}`,
      role: '双轴独立电机 / 国际象棋王',
      desc: 'X、Y 两个电机同时满速走，谁耗时更长就听谁的！距离 = max(|x|, |y|)，单位球是正方形。',
    },
  }[normType];

  return (
    <Breakout title="互动尺子 · 同一个目标点 (x, y)，L₁、L₂、L∞ 量出三种完全不同的距离">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<'l1' | 'l2' | 'linf'>
            aria-label="选择范数尺子"
            size="sm"
            value={normType}
            onValueChange={setNormType}
            options={[
              { value: 'l1', label: 'L₁ 出租车' },
              { value: 'l2', label: 'L₂ 无人机 (主力)' },
              { value: 'linf', label: 'L∞ 双电机' },
            ]}
          />
          <StatusBadge variant="accent" className="font-mono text-xs tabular-nums">
            {meta.badge}
          </StatusBadge>
        </div>

        <div className="grid items-center gap-6 md:grid-cols-[295px_1fr]">
          <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <Slider
              label={`目标横向 x = ${tx}`}
              min={-5}
              max={5}
              step={1}
              size="sm"
              showValue={false}
              value={tx}
              onChange={(v) => setTx(Math.round(v))}
            />
            <Slider
              label={`目标纵向 y = ${ty}`}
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
                  normType === 'l1' ? 'bg-card font-semibold text-foreground ring-foreground/30' : 'bg-card/50 text-muted-foreground ring-border'
                }`}
              >
                <div>L₁</div>
                <div className="mt-0.5 text-xs">{l1.toFixed(1)}</div>
              </div>
              <div
                className={`rounded-xl px-2.5 py-2 text-center ring-1 ring-inset ${
                  normType === 'l2' ? 'bg-card font-semibold text-foreground ring-foreground/30' : 'bg-card/50 text-muted-foreground ring-border'
                }`}
              >
                <div>L₂</div>
                <div className="mt-0.5 text-xs">{l2.toFixed(2)}</div>
              </div>
              <div
                className={`rounded-xl px-2.5 py-2 text-center ring-1 ring-inset ${
                  normType === 'linf' ? 'bg-card font-semibold text-foreground ring-foreground/30' : 'bg-card/50 text-muted-foreground ring-border'
                }`}
              >
                <div>L∞</div>
                <div className="mt-0.5 text-xs">{linf.toFixed(1)}</div>
              </div>
            </div>

            <p className="text-small leading-[1.65] text-(--qi-ink-2)">
              <strong className="text-foreground">{meta.role}：</strong>
              {meta.desc}
            </p>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
            <svg viewBox="0 0 290 290" className="h-auto w-full max-w-[270px]" role="img" aria-label="三种范数路径与等距边界对比">
              {/* Grid */}
              {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((k) => (
                <React.Fragment key={k}>
                  <line x1={cx + k * sc} y1={20} x2={cx + k * sc} y2={270} stroke="var(--qi-line)" strokeWidth="0.9" />
                  <line x1={20} y1={cy - k * sc} x2={270} y2={cy - k * sc} stroke="var(--qi-line)" strokeWidth="0.9" />
                </React.Fragment>
              ))}
              <line x1={20} y1={cy} x2={270} y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1.4" />
              <line x1={cx} y1={20} x2={cx} y2={270} stroke="var(--qi-line-strong)" strokeWidth="1.4" />

              {/* Unit ball (radius = 2 units visually scaled for clarity, labeled R = current norm!) */}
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

              {/* Path */}
              {normType === 'l1' && (
                <polyline
                  points={`${cx},${cy} ${px},${cy} ${px},${py}`}
                  fill="none"
                  stroke="var(--qi-k-chat)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              )}
              {normType === 'l2' && (
                <line
                  x1={cx}
                  y1={cy}
                  x2={px}
                  y2={py}
                  stroke="var(--qi-k-chat)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
              {normType === 'linf' && (
                <>
                  <line x1={cx} y1={cy} x2={px} y2={cy} stroke={Math.abs(tx) >= Math.abs(ty) ? 'var(--qi-k-chat)' : 'var(--qi-ink-4)'} strokeWidth={Math.abs(tx) >= Math.abs(ty) ? 3.2 : 1.8} strokeDasharray={Math.abs(tx) >= Math.abs(ty) ? undefined : '3 3'} />
                  <line x1={cx} y1={cy} x2={cx} y2={py} stroke={Math.abs(ty) > Math.abs(tx) ? 'var(--qi-k-chat)' : 'var(--qi-ink-4)'} strokeWidth={Math.abs(ty) > Math.abs(tx) ? 3.2 : 1.8} strokeDasharray={Math.abs(ty) > Math.abs(tx) ? undefined : '3 3'} />
                </>
              )}

              <circle cx={cx} cy={cy} r={3.5} fill="var(--qi-ink)" />
              <circle cx={px} cy={py} r={5.5} fill="var(--qi-ink)" />
              <text x={px + 8} y={py - 6} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
                ({tx}, {ty})
              </text>
            </svg>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              虚线框 = 当前范数等距圈（菱形 / 圆形 / 正方形）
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

  // Base vector v = (2.4, 0.8)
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

  // Gram-Schmidt 2D example: v1 = (2, 0.5), v2 = (1.1, 2.0)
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
    <Breakout
      title="交互实验 · 正交投影的最短距离原理 & Gram–Schmidt 三步拉直斜坐标系"
      subtitle="切换标签体验「垂直投影误差最小」与「把斜基一步步掰成 90° 单位正交基」"
    >
      <div className="flex flex-col gap-4">
        <Tabs<'proj' | 'gs'>
          aria-label="选择演示模式"
          size="sm"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: 'proj', label: '模式 A：正交投影 proj_v(u)' },
            { value: 'gs', label: '模式 B：Gram–Schmidt 三步正交化' },
          ]}
        />

        {mode === 'proj' ? (
          <div className="grid items-center gap-6 md:grid-cols-[300px_1fr]">
            <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  PROJECTION LIVE METRICS
                </span>
                <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
                  ⟨e, v⟩ = {errDotV.toFixed(3)}
                </StatusBadge>
              </div>

              <Slider
                label="旋转向量 u 的角度 (°)"
                min={-40}
                max={190}
                step={2}
                size="sm"
                value={uDeg}
                onChange={(v) => setUDeg(Math.round(v))}
              />

              <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-xs shade-1 tabular-nums">
                <div>投影系数 a = ⟨u,v⟩/⟨v,v⟩ = {coeff.toFixed(2)}</div>
                <div className="text-(--qi-k-chat)">
                  proj_v(u) = ({px.toFixed(2)}, {py.toFixed(2)})
                </div>
                <div className="text-(--qi-k-tools)">
                  误差垂线 ‖e‖ = {errNorm.toFixed(2)}（全场最短!）
                </div>
              </div>

              <p className="text-small text-(--qi-ink-2)">
                无论把 <strong className="text-foreground">u</strong> 转到哪个角度，误差向量{' '}
                <span className="font-mono">e = u − proj_v(u)</span> 永远与直线{' '}
                <strong className="text-foreground">v</strong> 呈 90° 垂直——这就是最小二乘正规方程的几何灵魂！
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
              <svg viewBox="0 0 380 280" className="h-auto w-full max-w-[390px]">
                {/* Infinite line span{v} */}
                <line
                  x1={pt(-vx * 1.4, -vy * 1.4).sx}
                  y1={pt(-vx * 1.4, -vy * 1.4).sy}
                  x2={pt(vx * 1.5, vy * 1.5).sx}
                  y2={pt(vx * 1.5, vy * 1.5).sy}
                  stroke="var(--qi-line-strong)"
                  strokeDasharray="4 4"
                  strokeWidth="1.4"
                />
                {/* Vector v */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt(vx, vy).sx}
                  y2={pt(vx, vy).sy}
                  stroke="var(--qi-ink-4)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Projection proj_v(u) */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt(px, py).sx}
                  y2={pt(px, py).sy}
                  stroke="var(--qi-k-chat)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Error vector e = u - proj_v(u) */}
                <line
                  x1={pt(px, py).sx}
                  y1={pt(px, py).sy}
                  x2={pt(ux, uy).sx}
                  y2={pt(ux, uy).sy}
                  stroke="var(--qi-k-tools)"
                  strokeWidth="2.2"
                  strokeDasharray="5 3"
                />
                {/* Vector u */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt(ux, uy).sx}
                  y2={pt(ux, uy).sy}
                  stroke="var(--qi-ink)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx={pt(ux, uy).sx} cy={pt(ux, uy).sy} r={5} fill="var(--qi-ink)" />
                <circle cx={pt(px, py).sx} cy={pt(px, py).sy} r={4.5} fill="var(--qi-k-chat)" />

                <text x={pt(ux, uy).sx + 8} y={pt(ux, uy).sy - 5} fontSize="11.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
                  u
                </text>
                <text x={pt(vx, vy).sx + 6} y={pt(vx, vy).sy + 14} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
                  v
                </text>
                <text x={pt(px, py).sx + 6} y={pt(px, py).sy + 16} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                  proj_v(u)
                </text>
                <text
                  x={(pt(px, py).sx + pt(ux, uy).sx) / 2 + 8}
                  y={(pt(px, py).sy + pt(ux, uy).sy) / 2}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--qi-font-mono)"
                  fill="var(--qi-k-tools)"
                >
                  e (⊥ v)
                </text>
              </svg>
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-6 md:grid-cols-[300px_1fr]">
            <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                GRAM–SCHMIDT STEPS
              </span>
              <div className="flex flex-col gap-2">
                {(
                  [
                    [1, '步骤 1：保留第一根 w₁ = v₁'],
                    [2, '步骤 2：减去影子，得到垂直 w₂'],
                    [3, '步骤 3：各自除以长度，归一化 û₁, û₂'],
                  ] as const
                ).map(([s, lbl]) => (
                  <Button
                    key={s}
                    size="sm"
                    material={gsStep === s ? 'tinted' : 'clear'}
                    pull={false}
                    className={
                      gsStep === s
                        ? 'justify-start bg-(--qi-accent) text-(--qi-on-accent)'
                        : 'justify-start'
                    }
                    onClick={() => setGsStep(s)}
                  >
                    {lbl}
                  </Button>
                ))}
              </div>
              <p className="border-t border-border pt-3 text-small text-(--qi-ink-2)">
                {gsStep === 1 && '原始斜基 {v₁, v₂} 夹角不是 90°。第一步不动 v₁，直接定 w₁ = v₁ 作为基准方向。'}
                {gsStep === 2 && '把 v₂ 在 w₁ 方向上的「影子」proj(v₂) 减掉，剩下的 w₂ = v₂ − proj(v₂) 必然与 w₁ 严格垂直 90°！'}
                {gsStep === 3 && '分别除以自身模长 ‖w₁‖、‖w₂‖，得到长度均为 1 且互相垂直的单位正交基 {û₁, û₂}！'}
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
              <svg viewBox="0 0 380 280" className="h-auto w-full max-w-[390px]">
                {/* Unit circle when step 3 */}
                {gsStep === 3 && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={sc}
                    fill="none"
                    stroke="var(--qi-success)"
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Original v1, v2 ghost */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt(v1.x, v1.y).sx}
                  y2={pt(v1.x, v1.y).sy}
                  stroke="var(--qi-ink)"
                  strokeOpacity={gsStep === 3 ? 0.25 : 0.85}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <line
                  x1={cx}
                  y1={cy}
                  x2={pt(v2.x, v2.y).sx}
                  y2={pt(v2.x, v2.y).sy}
                  stroke="var(--qi-ink-3)"
                  strokeOpacity={gsStep >= 2 ? 0.3 : 0.85}
                  strokeWidth="2.2"
                  strokeDasharray={gsStep >= 2 ? '4 4' : undefined}
                  strokeLinecap="round"
                />

                {/* Step 2: shadow & orthogonal w2 */}
                {gsStep >= 2 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={pt(c21 * v1.x, c21 * v1.y).sx}
                      y2={pt(c21 * v1.x, c21 * v1.y).sy}
                      stroke="var(--qi-k-tools)"
                      strokeWidth="3"
                      strokeOpacity="0.55"
                    />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={pt(w2.x, w2.y).sx}
                      y2={pt(w2.x, w2.y).sy}
                      stroke="var(--qi-k-chat)"
                      strokeOpacity={gsStep === 3 ? 0.3 : 1}
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </>
                )}

                {/* Step 3: orthonormal u1, u2 */}
                {gsStep === 3 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={pt(u1.x, u1.y).sx}
                      y2={pt(u1.x, u1.y).sy}
                      stroke="var(--qi-success)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1={cx}
                      y1={cy}
                      x2={pt(u2.x, u2.y).sx}
                      y2={pt(u2.x, u2.y).sy}
                      stroke="var(--qi-success)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <text x={pt(u1.x, u1.y).sx + 6} y={pt(u1.x, u1.y).sy + 14} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">
                      û₁ (‖·‖=1)
                    </text>
                    <text x={pt(u2.x, u2.y).sx + 8} y={pt(u2.x, u2.y).sy} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">
                      û₂ (‖·‖=1)
                    </text>
                  </>
                )}

                <text x={pt(v1.x, v1.y).sx + 6} y={pt(v1.x, v1.y).sy} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
                  v₁ = w₁
                </text>
                <text x={pt(v2.x, v2.y).sx + 6} y={pt(v2.x, v2.y).sy} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
                  v₂
                </text>
                {gsStep >= 2 && (
                  <text x={pt(w2.x, w2.y).sx - 28} y={pt(w2.x, w2.y).sy - 6} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                    w₂ (⊥ w₁)
                  </text>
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
  const optA = 43 / 39; // 1.1026
  const optB = -17 / 78; // -0.2179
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
  const optSse = 7 / 39; // exact min SSE for X_R row: (43/39*2 - 17/78*3 - 2)^2 + ...
  const atr1 = rows.reduce((acc, r) => acc + r.xw * r.res, 0);
  const atr2 = rows.reduce((acc, r) => acc + r.yw * r.res, 0);
  const isOptimal = Math.abs(a - optA) < 0.015 && Math.abs(b - optB) < 0.015;

  return (
    <Breakout
      title="交互实验 · 亲手体验 Assignment 1 Q4(2) 最小二乘如何压榨残差平方和"
      subtitle="调节模型第一行参数 a, b（X_R ≈ a·X_W + b·Y_W），或一键吸附正规方程最优解"
    >
      <div className="grid items-start gap-6 md:grid-cols-[310px_1fr]">
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              ROW 1 PARAMETERS (a, b)
            </span>
            <StatusBadge variant={isOptimal ? 'default' : 'secondary'} className="font-mono text-[11px] tabular-nums">
              SSE = {sse.toFixed(4)}
            </StatusBadge>
          </div>

          <Slider
            label={`参数 a (X_W 权重) = ${a.toFixed(2)}`}
            min={0}
            max={2}
            step={0.02}
            size="sm"
            showValue={false}
            value={Number(a.toFixed(2))}
            onChange={setA}
          />
          <Slider
            label={`参数 b (Y_W 权重) = ${b.toFixed(2)}`}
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
            一键吸附正规方程最优解 (43/39, −17/78)
          </Button>

          <div className="rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
            <div className="text-muted-foreground">正交性检验 Aᵀr（最优解时必为 0）：</div>
            <div className={isOptimal ? 'font-semibold text-(--qi-success)' : 'text-foreground'}>
              Aᵀr = [{atr1.toFixed(3)}, {atr2.toFixed(3)}]ᵀ
            </div>
            <div className="mt-1 text-muted-foreground">
              理论全局最小 SSE ≈ {optSse.toFixed(4)} (7/39)
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="overflow-x-auto rounded-2xl bg-(--qi-wash) ring-1 ring-inset ring-border">
            <table className="w-full border-collapse text-left text-body tabular-nums">
              <thead>
                <tr className="border-b border-border text-small font-semibold text-muted-foreground">
                  <th className="px-3.5 py-2.5">采样点</th>
                  <th className="px-3.5 py-2.5">真实 X_R</th>
                  <th className="px-3.5 py-2.5">预测 âX_W + b̂Y_W</th>
                  <th className="px-3.5 py-2.5">残差 rᵢ</th>
                  <th className="px-3.5 py-2.5">误差平方 rᵢ²</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-xs">
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td className="px-3.5 py-2.5">
                      #{i + 1} ({r.xw}, {r.yw})
                    </td>
                    <td className="px-3.5 py-2.5">{r.xr.toFixed(2)}</td>
                    <td className="px-3.5 py-2.5">{r.pred.toFixed(3)}</td>
                    <td className="px-3.5 py-2.5">{r.res >= 0 ? `+${r.res.toFixed(3)}` : r.res.toFixed(3)}</td>
                    <td className="px-3.5 py-2.5 font-semibold text-(--qi-k-tools)">
                      {r.res2.toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Visual bar comparison of residual squares */}
          <div className="flex flex-col gap-2 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex justify-between font-mono text-xs tabular-nums">
              <span className="text-muted-foreground">总残差平方和 SSE = r₁² + r₂² + r₃²</span>
              <strong className={isOptimal ? 'text-(--qi-success)' : 'text-foreground'}>
                {sse.toFixed(4)} {isOptimal ? '（已达全局极小值！）' : ''}
              </strong>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-foreground/10">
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
