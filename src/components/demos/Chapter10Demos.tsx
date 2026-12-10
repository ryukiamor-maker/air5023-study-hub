import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

function gaussPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (Math.sqrt(2 * Math.PI) * sigma);
}

/**
 * Interactive Playground 1 (Chapter 10):
 * 1D Gaussian Bayesian Fusion & Kalman Gain Laboratory
 */
export function GaussianBayesFusionDemo() {
  const [mu1, setMu1] = React.useState(-1.0);
  const [sig1, setSig1] = React.useState(1.6);
  const [mu2, setMu2] = React.useState(1.5);
  const [sig2, setSig2] = React.useState(0.8);

  const var1 = sig1 * sig1;
  const var2 = sig2 * sig2;
  const kalmanK = var1 / (var1 + var2);
  const muPost = mu1 + kalmanK * (mu2 - mu1);
  const varPost = (var1 * var2) / (var1 + var2);
  const sigPost = Math.sqrt(varPost);

  // SVG viewport for x in [-6, 6]
  const W = 470;
  const H = 264;
  const padL = 34;
  const padR = 16;
  const padT = 22;
  const baseY = 222;
  const xMin = -6;
  const xMax = 6;

  const peakPost = gaussPdf(muPost, muPost, sigPost);
  const peakMax = Math.max(0.55, peakPost * 1.12);

  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
  const mapY = (p: number) => baseY - (p / peakMax) * (baseY - padT);

  const { priorPath, measPath, postPath, postArea } = React.useMemo(() => {
    const N = 160;
    const p1: string[] = [];
    const p2: string[] = [];
    const p3: string[] = [];

    for (let i = 0; i <= N; i++) {
      const x = xMin + (i / N) * (xMax - xMin);
      const sx = mapX(x).toFixed(1);
      const cmd = i === 0 ? 'M' : 'L';
      p1.push(`${cmd}${sx},${mapY(gaussPdf(x, mu1, sig1)).toFixed(1)}`);
      p2.push(`${cmd}${sx},${mapY(gaussPdf(x, mu2, sig2)).toFixed(1)}`);
      p3.push(`${cmd}${sx},${mapY(gaussPdf(x, muPost, sigPost)).toFixed(1)}`);
    }

    const postStr = p3.join(' ');
    const areaStr = `${postStr} L${mapX(xMax).toFixed(1)},${baseY} L${mapX(xMin).toFixed(1)},${baseY} Z`;
    return {
      priorPath: p1.join(' '),
      measPath: p2.join(' '),
      postPath: postStr,
      postArea: areaStr,
    };
  }, [mu1, sig1, mu2, sig2, muPost, sigPost, peakMax]);

  const pctSensor = Math.round(kalmanK * 100);
  const pctPrior = 100 - pctSensor;

  return (
    <Breakout
      title="交互实验 1 · 一维高斯贝叶斯融合器 & 卡尔曼增益 K 实验室"
      subtitle="调节先验分布 N(μ₁, σ₁²) 与传感器观测 N(μ₂, σ₂²)，亲眼看后验曲线如何比两者都更尖锐！"
    >
      <div className="grid items-start gap-6 md:grid-cols-[310px_1fr]">
        {/* Controls */}
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              GAUSSIAN BAYES FUSION
            </span>
            <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
              K = {kalmanK.toFixed(3)}
            </StatusBadge>
          </div>

          <Slider
            label={`先验均值 μ₁ = ${mu1.toFixed(1)}`}
            min={-4}
            max={4}
            step={0.2}
            size="sm"
            showValue={false}
            value={mu1}
            onChange={setMu1}
          />
          <Slider
            label={`先验标准差 σ₁ = ${sig1.toFixed(1)}（方差 ${var1.toFixed(2)}）`}
            min={0.4}
            max={2.8}
            step={0.1}
            size="sm"
            showValue={false}
            value={sig1}
            onChange={setSig1}
          />
          <Slider
            label={`传感器测量 μ₂ = ${mu2.toFixed(1)}`}
            min={-4}
            max={4}
            step={0.2}
            size="sm"
            showValue={false}
            value={mu2}
            onChange={setMu2}
          />
          <Slider
            label={`传感器噪声 σ₂ = ${sig2.toFixed(1)}（方差 ${var2.toFixed(2)}）`}
            min={0.4}
            max={2.8}
            step={0.1}
            size="sm"
            showValue={false}
            value={sig2}
            onChange={setSig2}
          />

          <div className="grid grid-cols-2 gap-2">
            <Button
              size="sm"
              material="tinted"
              pull={false}
              className="bg-(--qi-accent) text-(--qi-on-accent)"
              onClick={() => {
                setMu1(-1.0);
                setSig1(2.0);
                setMu2(0.5);
                setSig2(1.0);
              }}
            >
              例题比例 (K=0.8)
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setMu1(-1.4);
                setSig1(0.6);
                setMu2(2.0);
                setSig2(2.2);
              }}
            >
              传感器噪大 (信先验)
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setMu1(-2.0);
                setSig1(1.2);
                setMu2(2.0);
                setSig2(1.2);
              }}
            >
              旗鼓相当 (K=0.5)
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setMu1(-2.2);
                setSig1(2.4);
                setMu2(1.6);
                setSig2(0.5);
              }}
            >
              GPS 极准 (信测量)
            </Button>
          </div>

          {/* Fusion Weight Bar */}
          <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 shade-1">
            <div className="flex justify-between font-mono text-[11px] tabular-nums">
              <span className="text-muted-foreground">先验权重 1−K = {pctPrior}%</span>
              <span className="font-semibold text-(--qi-k-tools)">测量权重 K = {pctSensor}%</span>
            </div>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-foreground/10">
              <div
                className="h-full bg-foreground/45 transition-[width] duration-150"
                style={{ width: `${pctPrior}%` }}
              />
              <div
                className="h-full bg-(--qi-k-tools) transition-[width] duration-150"
                style={{ width: `${pctSensor}%` }}
              />
            </div>
          </div>
        </div>

        {/* Plot + Metrics */}
        <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash)/60 p-4 ring-1 ring-inset ring-border">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-muted-foreground">三条归一化概率密度曲线 p(x)</span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-(--qi-ink-3)">
                <span className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-(--qi-ink-3)" />
                先验 Prior
              </span>
              <span className="inline-flex items-center gap-1.5 text-(--qi-k-tools)">
                <span className="inline-block h-0.5 w-3.5 bg-(--qi-k-tools)" />
                测量 Likelihood
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-(--qi-k-chat)">
                <span className="inline-block h-1 w-3.5 rounded-full bg-(--qi-k-chat)" />
                融合后验 Posterior
              </span>
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full rounded-xl bg-card shade-1" role="img" aria-label="一维高斯贝叶斯融合密度曲线图">
            {/* Baseline */}
            <line x1={padL} y1={baseY} x2={W - padR} y2={baseY} stroke="var(--qi-line-strong)" strokeWidth="1.2" />

            {/* Subtle x ticks */}
            {[-6, -4, -2, 0, 2, 4, 6].map((xv) => (
              <g key={xv}>
                <line
                  x1={mapX(xv)}
                  y1={padT}
                  x2={mapX(xv)}
                  y2={baseY}
                  stroke="var(--qi-line)"
                  strokeDasharray="2 3"
                />
                <text
                  x={mapX(xv)}
                  y={baseY + 15}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--qi-font-mono)"
                  fill="var(--qi-muted)"
                >
                  {xv}
                </text>
              </g>
            ))}

            {/* Posterior shaded area */}
            <path d={postArea} fill="var(--qi-k-chat)" fillOpacity="0.14" />

            {/* Prior curve */}
            <path
              d={priorPath}
              fill="none"
              stroke="var(--qi-ink-3)"
              strokeWidth="1.9"
              strokeDasharray="5 4"
            />

            {/* Measurement likelihood curve */}
            <path d={measPath} fill="none" stroke="var(--qi-k-tools)" strokeWidth="2.1" />

            {/* Posterior curve */}
            <path d={postPath} fill="none" stroke="var(--qi-k-chat)" strokeWidth="2.8" />

            {/* Mean vertical markers */}
            <line
              x1={mapX(mu1)}
              y1={mapY(gaussPdf(mu1, mu1, sig1))}
              x2={mapX(mu1)}
              y2={baseY}
              stroke="var(--qi-ink-4)"
              strokeDasharray="2 2"
            />
            <line
              x1={mapX(mu2)}
              y1={mapY(gaussPdf(mu2, mu2, sig2))}
              x2={mapX(mu2)}
              y2={baseY}
              stroke="var(--qi-k-tools)"
              strokeDasharray="2 2"
            />
            <line
              x1={mapX(muPost)}
              y1={mapY(peakPost)}
              x2={mapX(muPost)}
              y2={baseY}
              stroke="var(--qi-k-chat)"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />

            {/* ±1σ_post bracket */}
            <line
              x1={mapX(muPost - sigPost)}
              y1={baseY + 28}
              x2={mapX(muPost + sigPost)}
              y2={baseY + 28}
              stroke="var(--qi-k-chat)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx={mapX(muPost)} cy={baseY + 28} r="3.5" fill="var(--qi-k-chat)" />
            <text
              x={mapX(muPost)}
              y={Math.max(15, mapY(peakPost) - 6)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--qi-font-mono)"
              fill="var(--qi-k-chat)"
            >
              μ_post = {muPost.toFixed(2)}
            </text>
          </svg>

          {/* Exact numerical telemetry */}
          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl bg-card p-3 font-mono text-xs shade-1 tabular-nums">
              <div className="text-[11px] text-muted-foreground">融合后新均值 μ_post</div>
              <div className="mt-1 text-sm font-semibold text-(--qi-k-chat)">{muPost.toFixed(3)}</div>
              <div className="mt-0.5 text-[10.5px] text-muted-foreground">μ₁ + K(μ₂ − μ₁)</div>
            </div>
            <div className="rounded-xl bg-card p-3 font-mono text-xs shade-1 tabular-nums">
              <div className="text-[11px] text-muted-foreground">融合后标准差 σ_post</div>
              <div className="mt-1 text-sm font-semibold text-(--qi-success)">{sigPost.toFixed(3)}</div>
              <div className="mt-0.5 text-[10.5px] text-(--qi-success)">
                严格小于 min({sig1.toFixed(1)}, {sig2.toFixed(1)}) ✓
              </div>
            </div>
            <div className="rounded-xl bg-card p-3 font-mono text-xs shade-1 tabular-nums">
              <div className="text-[11px] text-muted-foreground">精度叠加 1/σ²_post</div>
              <div className="mt-1 text-sm font-semibold text-foreground">{(1 / varPost).toFixed(2)}</div>
              <div className="mt-0.5 text-[10.5px] text-muted-foreground">
                = {(1 / var1).toFixed(2)} + {(1 / var2).toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

/**
 * Interactive Playground 2 (Chapter 10):
 * 2D Multivariate Gaussian Covariance Ellipsoid Explorer (Spectral Decomposition Bridge)
 */
export function MultivariateEllipseDemo() {
  const [sx, setSx] = React.useState(2.0);
  const [sy, setSy] = React.useState(1.2);
  const [rho, setRho] = React.useState(0.64);

  // Covariance matrix Sigma = [[a, b], [b, d]]
  const a = sx * sx;
  const d = sy * sy;
  const b = rho * sx * sy;
  const detSig = a * d - b * b;

  // Closed-form 2x2 symmetric eigendecomposition
  const tr = a + d;
  const disc = Math.sqrt((a - d) * (a - d) + 4 * b * b);
  const lam1 = (tr + disc) / 2;
  const lam2 = Math.max(1e-6, (tr - disc) / 2);
  const r1 = Math.sqrt(lam1);
  const r2 = Math.sqrt(lam2);

  // Major eigenvector angle theta in math coords (+y UP)
  const theta = Math.abs(b) < 1e-8 && Math.abs(a - d) < 1e-8 ? 0 : 0.5 * Math.atan2(2 * b, a - d);
  const thetaDeg = (theta * 180) / Math.PI;
  const q1 = { x: Math.cos(theta), y: Math.sin(theta) };
  const q2 = { x: -Math.sin(theta), y: Math.cos(theta) };

  // SVG canvas setup
  const W = 380;
  const H = 300;
  const cx = W / 2;
  const cy = H / 2;
  const sc = 42; // pixels per unit (2-sigma max ~ 5 units * 42 = 210, fits comfortably)

  const pt = (x: number, y: number) => ({ x: cx + x * sc, y: cy - y * sc });
  const tip1 = pt(r1 * q1.x, r1 * q1.y);
  const tip2 = pt(r2 * q2.x, r2 * q2.y);

  return (
    <Breakout
      title="交互实验 2 · 二维多元高斯协方差椭球探索器（与第 4 章谱分解无缝闭环！）"
      subtitle="调节 σ_x、σ_y 与相关系数 ρ，观察协方差矩阵 Σ 的特征向量如何决定置信椭球的主轴旋转与拉伸"
    >
      <div className="grid items-start gap-6 md:grid-cols-[310px_1fr]">
        {/* Controls & Live Matrix */}
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              2D COVARIANCE PARAMETERS
            </span>
            <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
              θ = {thetaDeg.toFixed(1)}°
            </StatusBadge>
          </div>

          <Slider
            label={`x 轴边际标准差 σ_x = ${sx.toFixed(2)}`}
            min={0.5}
            max={2.4}
            step={0.05}
            size="sm"
            showValue={false}
            value={sx}
            onChange={setSx}
          />
          <Slider
            label={`y 轴边际标准差 σ_y = ${sy.toFixed(2)}`}
            min={0.5}
            max={2.4}
            step={0.05}
            size="sm"
            showValue={false}
            value={sy}
            onChange={setSy}
          />
          <Slider
            label={`相关系数 ρ = ${rho >= 0 ? '+' : ''}${rho.toFixed(2)}`}
            min={-0.92}
            max={0.92}
            step={0.04}
            size="sm"
            showValue={false}
            value={rho}
            onChange={setRho}
          />

          <div className="grid grid-cols-2 gap-2">
            <Button
              size="sm"
              material="tinted"
              pull={false}
              className="bg-(--qi-accent) text-(--qi-on-accent)"
              onClick={() => {
                setSx(Math.sqrt(5));
                setSy(Math.sqrt(2));
                setRho(2 / Math.sqrt(10));
              }}
            >
              例题 Σ=[[5,2],[2,2]]
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setSx(2.0);
                setSy(1.1);
                setRho(0);
              }}
            >
              独立不相关 ρ=0
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setSx(2.0);
                setSy(1.5);
                setRho(0.84);
              }}
            >
              强正相关 ρ=+0.84
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setSx(1.9);
                setSy(1.5);
                setRho(-0.84);
              }}
            >
              强负相关 ρ=−0.84
            </Button>
          </div>

          {/* Live 2x2 Covariance Matrix & Eigen readout */}
          <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
            <div className="text-muted-foreground">实时协方差矩阵 Σ（对称正定）：</div>
            <div className="text-foreground">
              [ {a.toFixed(2)} , {b >= 0 ? ' ' : ''}{b.toFixed(2)} ]
            </div>
            <div className="text-foreground">
              [ {b >= 0 ? ' ' : ''}{b.toFixed(2)} , {d.toFixed(2)} ]
            </div>
            <div className="mt-1 border-t border-border pt-1.5 text-(--qi-k-chat)">
              主轴 λ₁ = {lam1.toFixed(2)} → 半轴 √λ₁ = {r1.toFixed(2)}
            </div>
            <div className="text-(--qi-k-tools)">
              次轴 λ₂ = {lam2.toFixed(2)} → 半轴 √λ₂ = {r2.toFixed(2)}
            </div>
            <div className="text-muted-foreground">
              det(Σ) = λ₁λ₂ = {detSig.toFixed(2)} &gt; 0 ✓
            </div>
          </div>
        </div>

        {/* SVG Covariance Ellipses */}
        <div className="flex flex-col items-center gap-2 rounded-2xl bg-(--qi-wash)/60 p-4 ring-1 ring-inset ring-border">
          <div className="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
            <span>等概率密度椭球：(x−μ)ᵀΣ⁻¹(x−μ) = c²</span>
            <span>实线 1σ (c=1) · 虚线 2σ (c=2)</span>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[400px] rounded-xl bg-card shade-1" role="img" aria-label="二维多元高斯协方差椭球与主轴特征向量可视化">
            {/* Coordinate axes */}
            <line x1="20" y1={cy} x2={W - 20} y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <line x1={cx} y1="16" x2={cx} y2={H - 16} stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <text x={W - 24} y={cy - 6} textAnchor="end" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
              x₁
            </text>
            <text x={cx + 8} y="24" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
              x₂
            </text>

            {/* Marginal ±σ_x, ±σ_y tangent box */}
            <rect
              x={cx - sx * sc}
              y={cy - sy * sc}
              width={2 * sx * sc}
              height={2 * sy * sc}
              fill="none"
              stroke="var(--qi-ink-5)"
              strokeOpacity="0.45"
              strokeDasharray="3 3"
              strokeWidth="1"
            />

            {/* 2-sigma ellipse (rotated by -thetaDeg because SVG y points down) */}
            <ellipse
              cx={cx}
              cy={cy}
              rx={2 * r1 * sc}
              ry={2 * r2 * sc}
              transform={`rotate(${(-thetaDeg).toFixed(2)} ${cx} ${cy})`}
              fill="var(--qi-k-chat)"
              fillOpacity="0.06"
              stroke="var(--qi-k-chat)"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />

            {/* 1-sigma ellipse */}
            <ellipse
              cx={cx}
              cy={cy}
              rx={r1 * sc}
              ry={r2 * sc}
              transform={`rotate(${(-thetaDeg).toFixed(2)} ${cx} ${cy})`}
              fill="var(--qi-k-chat)"
              fillOpacity="0.16"
              stroke="var(--qi-k-chat)"
              strokeWidth="2.4"
            />

            {/* Principal eigenvector 1 (scaled by sqrt(lam1)) */}
            <line
              x1={cx}
              y1={cy}
              x2={tip1.x}
              y2={tip1.y}
              stroke="var(--qi-k-chat)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx={tip1.x} cy={tip1.y} r="4.2" fill="var(--qi-k-chat)" />

            {/* Principal eigenvector 2 (scaled by sqrt(lam2)) */}
            <line
              x1={cx}
              y1={cy}
              x2={tip2.x}
              y2={tip2.y}
              stroke="var(--qi-k-tools)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx={tip2.x} cy={tip2.y} r="4" fill="var(--qi-k-tools)" />

            {/* Center mean */}
            <circle cx={cx} cy={cy} r="3.2" fill="var(--qi-ink)" />

            {/* Vector Labels */}
            <text
              x={tip1.x + (q1.x >= 0 ? 7 : -36)}
              y={tip1.y + (q1.y >= 0 ? -6 : 14)}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--qi-font-mono)"
              fill="var(--qi-k-chat)"
            >
              √λ₁·q₁
            </text>
            <text
              x={tip2.x + (q2.x >= 0 ? 7 : -38)}
              y={tip2.y + (q2.y >= 0 ? -6 : 14)}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--qi-font-mono)"
              fill="var(--qi-k-tools)"
            >
              √λ₂·q₂
            </text>
          </svg>

          <p className="w-full text-small leading-[1.65] text-(--qi-ink-2)">
            <strong className="text-foreground">几何观察：</strong>当 <span className="font-mono">ρ = 0</span> 时椭球正立（特征向量就是坐标轴）；当 <span className="font-mono">ρ → ±1</span> 时次轴 <span className="font-mono">λ₂ → 0</span>，椭球被压扁成细针，且 <span className="font-mono">1σ</span> 椭球始终内切于边际标准差虚线框 <span className="font-mono">[±σ_x, ±σ_y]</span>！
          </p>
        </div>
      </div>
    </Breakout>
  );
}
