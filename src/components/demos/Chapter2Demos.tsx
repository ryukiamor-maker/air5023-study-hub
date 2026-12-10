import * as React from 'react';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { M } from '@/src/components/Math';
import { Breakout } from '@/src/components/BlogPrimitives';

/**
 * Interactive 2D Mobile Robot Change-of-Basis Playground
 * Directly visualizes Lecture 2 Warm-up AND Assignment 1 Q4(1): [x]_W = P [x]_R
 */
export function RobotBasisDemo() {
  const [deg, setDeg] = React.useState(35);
  const [xr, setXr] = React.useState(2.0);
  const [yr, setYr] = React.useState(1.0);

  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);

  const xw = c * xr - s * yr;
  const yw = s * xr + c * yr;

  // SVG mapping: center (190, 175), scale = 42 px per unit
  const cx = 190;
  const cy = 175;
  const sc = 42;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });

  const pt = toSvg(xw, yw);
  const xrAxis = toSvg(c * 2.4, s * 2.4);
  const yrAxis = toSvg(-s * 2.4, c * 2.4);
  const xrUnit = toSvg(c, s);
  const yrUnit = toSvg(-s, c);
  const xrProj = toSvg(c * xr, s * xr);

  return (
    <Breakout
      title="交互实验 · 移动机器人坐标系旋转与基变换矩阵 P（直通 A1 Q4(1)）"
      subtitle="拖动机器人朝向角 θ 与雷达测得的局部坐标 [x]_R，实时观察世界坐标 [x]_W = P[x]_R"
    >
      <div className="grid items-center gap-6 md:grid-cols-[310px_1fr]">
        {/* Left Uniforms Rail */}
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              ROBOT POSE UNIFORMS
            </span>
            <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
              θ = {deg}°
            </StatusBadge>
          </div>

          <Slider
            label="机器人逆时针转角 θ (°)"
            min={0}
            max={360}
            step={5}
            size="sm"
            value={deg}
            onChange={(v) => setDeg(Math.round(v))}
          />

          <Slider
            label={`障碍物前向 x_R = ${xr.toFixed(1)}`}
            min={-2.5}
            max={2.5}
            step={0.5}
            size="sm"
            showValue={false}
            value={xr}
            onChange={(v) => setXr(Number(v.toFixed(1)))}
          />

          <Slider
            label={`障碍物左向 y_R = ${yr.toFixed(1)}`}
            min={-2.5}
            max={2.5}
            step={0.5}
            size="sm"
            showValue={false}
            value={yr}
            onChange={(v) => setYr(Number(v.toFixed(1)))}
          />

          <div className="flex flex-col gap-1.5 border-t border-border pt-3 font-mono text-[11.5px] tabular-nums">
            <div className="text-muted-foreground">换基矩阵 P = [ [x̂_R]_W  [ŷ_R]_W ]：</div>
            <div className="rounded-xl bg-card px-3 py-2 text-foreground shade-1">
              <div>
                [ {c.toFixed(2).padStart(5)}, {(-s).toFixed(2).padStart(6)} ]
              </div>
              <div>
                [ {s.toFixed(2).padStart(5)}, {c.toFixed(2).padStart(6)} ]
              </div>
            </div>
            <div className="mt-1 flex items-center justify-between text-foreground">
              <span>世界坐标 [x]_W：</span>
              <strong className="text-(--qi-k-chat)">
                ({xw.toFixed(2)}, {yw.toFixed(2)})
              </strong>
            </div>
          </div>
        </div>

        {/* Right Coordinate Frame SVG */}
        <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
          <svg
            viewBox="0 0 380 350"
            className="h-auto w-full max-w-[390px]"
            role="img"
            aria-label="世界坐标系与旋转机器人坐标系示意图"
          >
            {/* Subtle world grid */}
            {[-3, -2, -1, 1, 2, 3].map((k) => (
              <React.Fragment key={k}>
                <line
                  x1={cx + k * sc}
                  y1={20}
                  x2={cx + k * sc}
                  y2={330}
                  stroke="var(--qi-line)"
                  strokeWidth="1"
                />
                <line
                  x1={25}
                  y1={cy - k * sc}
                  x2={355}
                  y2={cy - k * sc}
                  stroke="var(--qi-line)"
                  strokeWidth="1"
                />
              </React.Fragment>
            ))}

            {/* World Axes X_W, Y_W */}
            <line x1={30} y1={cy} x2={350} y2={cy} stroke="var(--qi-ink-4)" strokeWidth="1.5" />
            <line x1={cx} y1={325} x2={cx} y2={25} stroke="var(--qi-ink-4)" strokeWidth="1.5" />
            <text x={342} y={cy + 16} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
              X_W
            </text>
            <text x={cx + 8} y={32} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
              Y_W
            </text>

            {/* Robot body rectangle rotated by -deg in SVG */}
            <g transform={`translate(${cx}, ${cy}) rotate(${-deg})`}>
              <rect
                x={-20}
                y={-13}
                width={40}
                height={26}
                rx={6}
                fill="var(--qi-card)"
                stroke="var(--qi-ink)"
                strokeWidth="1.6"
              />
              <circle cx={12} cy={0} r={3} fill="var(--qi-k-chat)" />
            </g>

            {/* Robot Frame dashed rays */}
            <line
              x1={cx}
              y1={cy}
              x2={xrAxis.sx}
              y2={xrAxis.sy}
              stroke="var(--qi-k-chat)"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <line
              x1={cx}
              y1={cy}
              x2={yrAxis.sx}
              y2={yrAxis.sy}
              stroke="var(--qi-k-mem)"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />

            {/* Unit basis vectors (columns of P!) */}
            <line
              x1={cx}
              y1={cy}
              x2={xrUnit.sx}
              y2={xrUnit.sy}
              stroke="var(--qi-k-chat)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1={cx}
              y1={cy}
              x2={yrUnit.sx}
              y2={yrUnit.sy}
              stroke="var(--qi-k-mem)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            <text
              x={xrAxis.sx + 4}
              y={xrAxis.sy + 4}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--qi-font-mono)"
              fill="var(--qi-k-chat)"
            >
              X_R
            </text>
            <text
              x={yrAxis.sx + 4}
              y={yrAxis.sy + 4}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--qi-font-mono)"
              fill="var(--qi-k-mem)"
            >
              Y_R
            </text>

            {/* Linear combination path: x_R * x̂_R + y_R * ŷ_R */}
            <line
              x1={cx}
              y1={cy}
              x2={xrProj.sx}
              y2={xrProj.sy}
              stroke="var(--qi-k-chat)"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
            <line
              x1={xrProj.sx}
              y1={xrProj.sy}
              x2={pt.sx}
              y2={pt.sy}
              stroke="var(--qi-k-mem)"
              strokeOpacity="0.55"
              strokeWidth="2"
            />

            {/* Vector to obstacle P */}
            <line
              x1={cx}
              y1={cy}
              x2={pt.sx}
              y2={pt.sy}
              stroke="var(--qi-ink)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx={pt.sx} cy={pt.sy} r={6} fill="var(--qi-ink)" />
            <text
              x={pt.sx + 9}
              y={pt.sy - 6}
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--qi-font-mono)"
              fill="var(--qi-ink)"
            >
              P({xw.toFixed(1)}, {yw.toFixed(1)})
            </text>
          </svg>
          <p className="mt-1 text-center text-small text-muted-foreground">
            蓝粗箭 = 矩阵 P 的第 1 列 <M>{String.raw`[\cos\theta, \sin\theta]^T`}</M> · 绿粗箭 = 第 2 列{' '}
            <M>{String.raw`[-\sin\theta, \cos\theta]^T`}</M>
          </p>
        </div>
      </div>
    </Breakout>
  );
}

type EigenPreset = 'stretch' | 'shear' | 'rotation' | 'lec2';

const EIGEN_PRESETS: Record<
  EigenPreset,
  {
    name: string;
    matrix: [[number, number], [number, number]];
    summary: string;
    eigenInfo: string;
  }
> = {
  stretch: {
    name: '对称拉伸',
    matrix: [
      [2.0, 0.5],
      [0.5, 1.2],
    ],
    summary: '存在两个互相垂直的实特征方向：转到对应角度时，Av 与 v 完美共线！',
    eigenInfo: 'λ₁ ≈ 2.24, λ₂ ≈ 0.96（实特征值）',
  },
  shear: {
    name: '水平剪切',
    matrix: [
      [1.0, 1.0],
      [0.0, 1.0],
    ],
    summary: '只有水平方向 φ=0°/180° 保持不动：代数重数 2，但几何重数仅 1（不可对角化）。',
    eigenInfo: 'λ₁ = λ₂ = 1, η = 1 < m = 2',
  },
  rotation: {
    name: 'L2 90°旋转',
    matrix: [
      [0, 1],
      [-1, 0],
    ],
    summary: 'Lecture 2 P23 原题！无论怎么旋转 φ，Av 永远垂直于 v，实平面上找不到任何不变方向 → 复特征值 ±j！',
    eigenInfo: 'λ = ±j, v = [1, ±j]ᵀ（复共轭对）',
  },
  lec2: {
    name: 'L2 例题矩阵',
    matrix: [
      [1.5, -0.5],
      [2.0, 3.0],
    ],
    summary: '把 Lecture 2 P15 例题矩阵 A=[3,-1;4,6] 缩小一半便于画图：观察它怎样同时拉伸并旋转空间。',
    eigenInfo: '缩放版 0.5A：复/实结构直观观察',
  },
};

/** Interactive Eigenvalue & Eigenvector Direction Finder */
export function EigenExplorerDemo() {
  const [preset, setPreset] = React.useState<EigenPreset>('stretch');
  const [angleDeg, setAngleDeg] = React.useState(25);

  const info = EIGEN_PRESETS[preset];
  const [[a, b], [c, d]] = info.matrix;
  const rad = (angleDeg * Math.PI) / 180;
  const vx = Math.cos(rad);
  const vy = Math.sin(rad);
  const avx = a * vx + b * vy;
  const avy = c * vx + d * vy;

  const avNorm = Math.hypot(avx, avy);
  const cross = Math.abs(vx * avy - vy * avx);
  const dot = vx * avx + vy * avy;
  const isEigen = avNorm > 1e-4 && cross / avNorm < 0.055;

  const cx = 180;
  const cy = 155;
  const sc = 56;

  return (
    <Breakout
      title="交互实验 · 寻找「方向不变」的特征向量 (Av = λv)"
      subtitle="切换矩阵预设并旋转输入单位向量 v，看何时输出箭头 Av 与 v 完美重合"
    >
      <div className="flex flex-col gap-4">
        <Tabs<EigenPreset>
          aria-label="选择线性变换矩阵"
          size="sm"
          value={preset}
          onValueChange={setPreset}
          options={[
            { value: 'stretch', label: '实特征值拉伸' },
            { value: 'shear', label: '剪切 (重根)' },
            { value: 'rotation', label: 'L2 例题 [0,1;-1,0]' },
            { value: 'lec2', label: 'L2 算子缩放版' },
          ]}
        />

        <div className="grid items-center gap-6 md:grid-cols-[300px_1fr]">
          <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                INPUT DIRECTION
              </span>
              <StatusBadge variant={isEigen ? 'default' : 'secondary'}>
                {isEigen ? `命中特征方向 λ ≈ ${dot.toFixed(2)}` : '非特征方向'}
              </StatusBadge>
            </div>

            <Slider
              label="输入向量角度 φ (°)"
              min={0}
              max={360}
              step={1}
              size="sm"
              value={angleDeg}
              onChange={(v) => setAngleDeg(Math.round(v))}
            />

            <div className="rounded-xl bg-card p-3 font-mono text-xs shade-1 tabular-nums">
              <div className="text-muted-foreground">矩阵 A：</div>
              <div>
                [ {a.toFixed(1).padStart(4)}, {b.toFixed(1).padStart(4)} ]
              </div>
              <div>
                [ {c.toFixed(1).padStart(4)}, {d.toFixed(1).padStart(4)} ]
              </div>
              <div className="mt-2 border-t border-border pt-2 text-[11px] text-muted-foreground">
                {info.eigenInfo}
              </div>
            </div>

            <p className="text-small text-(--qi-ink-2)">{info.summary}</p>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
            <svg viewBox="0 0 360 310" className="h-auto w-full max-w-[360px]">
              {/* Reference unit circle */}
              <circle
                cx={cx}
                cy={cy}
                r={sc}
                fill="none"
                stroke="var(--qi-line-strong)"
                strokeDasharray="3 3"
              />
              <line x1={24} y1={cy} x2={336} y2={cy} stroke="var(--qi-line)" />
              <line x1={cx} y1={20} x2={cx} y2={290} stroke="var(--qi-line)" />

              {/* Transformed ellipse (image of unit circle under A) */}
              <polygon
                fill="var(--qi-k-chat)"
                fillOpacity="0.06"
                stroke="var(--qi-k-chat)"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                points={Array.from({ length: 64 }, (_, i) => {
                  const t = (i / 64) * Math.PI * 2;
                  const ex = a * Math.cos(t) + b * Math.sin(t);
                  const ey = c * Math.cos(t) + d * Math.sin(t);
                  return `${(cx + ex * sc).toFixed(1)},${(cy - ey * sc).toFixed(1)}`;
                }).join(' ')}
              />

              {/* Output Av */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + avx * sc}
                y2={cy - avy * sc}
                stroke={isEigen ? 'var(--qi-success)' : 'var(--qi-k-chat)'}
                strokeWidth={isEigen ? '4' : '3'}
                strokeLinecap="round"
              />
              <circle
                cx={cx + avx * sc}
                cy={cy - avy * sc}
                r={5}
                fill={isEigen ? 'var(--qi-success)' : 'var(--qi-k-chat)'}
              />

              {/* Input v */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + vx * sc}
                y2={cy - vy * sc}
                stroke="var(--qi-ink)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx={cx + vx * sc} cy={cy - vy * sc} r={4.5} fill="var(--qi-ink)" />

              <text
                x={cx + vx * sc + 8}
                y={cy - vy * sc - 4}
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-ink)"
              >
                v
              </text>
              <text
                x={cx + avx * sc + 8}
                y={cy - avy * sc + 12}
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill={isEigen ? 'var(--qi-success)' : 'var(--qi-k-chat)'}
              >
                Av
              </text>
            </svg>
            <p className="mt-1 text-small text-muted-foreground">
              黑箭 = 单位输入 v · 蓝箭 = 变换输出 Av（与 v 共线时变绿！）
            </p>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
