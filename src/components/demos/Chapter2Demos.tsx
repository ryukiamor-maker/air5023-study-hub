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
    <Breakout title="交互图示：旋转坐标系与基变换矩阵 [x]_W = P [x]_R">
      <div className="grid items-center gap-6 md:grid-cols-[310px_1fr]">
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              位姿与局部坐标参数
            </span>
            <StatusBadge variant="outline" className="font-mono text-[11px] tabular-nums">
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
            label={`局部前向坐标 x_R = ${xr.toFixed(1)}`}
            min={-2.5}
            max={2.5}
            step={0.5}
            size="sm"
            showValue={false}
            value={xr}
            onChange={(v) => setXr(Number(v.toFixed(1)))}
          />

          <Slider
            label={`局部左向坐标 y_R = ${yr.toFixed(1)}`}
            min={-2.5}
            max={2.5}
            step={0.5}
            size="sm"
            showValue={false}
            value={yr}
            onChange={(v) => setYr(Number(v.toFixed(1)))}
          />

          <div className="flex flex-col gap-1.5 border-t border-border pt-3 font-mono text-[11.5px] tabular-nums">
            <div className="text-muted-foreground">基变换矩阵 P = [ [x̂_R]_W  [ŷ_R]_W ]：</div>
            <div className="rounded-xl bg-card px-3 py-2 text-foreground ring-1 ring-inset ring-border">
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

        <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash) p-3 ring-1 ring-inset ring-border">
          <svg
            viewBox="0 0 380 350"
            className="h-auto w-full max-w-[390px]"
            role="img"
            aria-label="世界坐标系与旋转机器人坐标系示意图"
          >
            {[-3, -2, -1, 1, 2, 3].map((k) => (
              <React.Fragment key={k}>
                <line x1={cx + k * sc} y1={20} x2={cx + k * sc} y2={330} stroke="var(--qi-line)" strokeWidth="1" />
                <line x1={25} y1={cy - k * sc} x2={355} y2={cy - k * sc} stroke="var(--qi-line)" strokeWidth="1" />
              </React.Fragment>
            ))}

            <line x1={30} y1={cy} x2={350} y2={cy} stroke="var(--qi-ink-4)" strokeWidth="1.5" />
            <line x1={cx} y1={325} x2={cx} y2={25} stroke="var(--qi-ink-4)" strokeWidth="1.5" />
            <text x={342} y={cy + 16} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">X_W</text>
            <text x={cx + 8} y={32} fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">Y_W</text>

            <g transform={`translate(${cx}, ${cy}) rotate(${-deg})`}>
              <rect x={-20} y={-13} width={40} height={26} rx={6} fill="var(--qi-card)" stroke="var(--qi-ink)" strokeWidth="1.5" />
              <circle cx={12} cy={0} r={3} fill="var(--qi-k-chat)" />
            </g>

            <line x1={cx} y1={cy} x2={xrAxis.sx} y2={xrAxis.sy} stroke="var(--qi-k-chat)" strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1={cx} y1={cy} x2={yrAxis.sx} y2={yrAxis.sy} stroke="var(--qi-k-mem)" strokeWidth="1.3" strokeDasharray="4 4" />

            <line x1={cx} y1={cy} x2={xrUnit.sx} y2={xrUnit.sy} stroke="var(--qi-k-chat)" strokeWidth="2.8" strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={yrUnit.sx} y2={yrUnit.sy} stroke="var(--qi-k-mem)" strokeWidth="2.8" strokeLinecap="round" />

            <text x={xrAxis.sx + 4} y={xrAxis.sy + 4} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">X_R</text>
            <text x={yrAxis.sx + 4} y={yrAxis.sy + 4} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-mem)">Y_R</text>

            <line x1={cx} y1={cy} x2={xrProj.sx} y2={xrProj.sy} stroke="var(--qi-k-chat)" strokeOpacity="0.4" strokeWidth="2" />
            <line x1={xrProj.sx} y1={xrProj.sy} x2={pt.sx} y2={pt.sy} stroke="var(--qi-k-mem)" strokeOpacity="0.45" strokeWidth="2" />

            <line x1={cx} y1={cy} x2={pt.sx} y2={pt.sy} stroke="var(--qi-ink)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx={pt.sx} cy={pt.sy} r={5.5} fill="var(--qi-ink)" />
            <text x={pt.sx + 9} y={pt.sy - 6} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">
              P({xw.toFixed(1)}, {yw.toFixed(1)})
            </text>
          </svg>
          <p className="mt-1 text-center text-small text-muted-foreground">
            蓝色单位向量为 P 的第 1 列 <M>{String.raw`[\cos\theta, \sin\theta]^T`}</M>，绿色单位向量为第 2 列{' '}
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
    summary: '存在两个互相垂直的实特征方向；当输入角度转到这两个方向时，Av 与 v 共线。',
    eigenInfo: 'λ₁ ≈ 2.24, λ₂ ≈ 0.96（两个互异实特征值）',
  },
  shear: {
    name: '水平剪切',
    matrix: [
      [1.0, 1.0],
      [0.0, 1.0],
    ],
    summary: '仅有水平方向 φ = 0° / 180° 保持方向不变：代数重数为 2，几何重数仅为 1，因此不可对角化。',
    eigenInfo: 'λ₁ = λ₂ = 1，几何重数 η = 1 < 代数重数 m = 2',
  },
  rotation: {
    name: 'L2 旋转矩阵',
    matrix: [
      [0, 1],
      [-1, 0],
    ],
    summary: '对应 Lecture 2 P23 例题：每个实向量都被顺时针旋转 90°，实平面上无不变方向，故特征值为复共轭对 ±j。',
    eigenInfo: 'λ = ±j，v = [1, ±j]ᵀ（复特征值）',
  },
  lec2: {
    name: 'L2 例题缩放版',
    matrix: [
      [1.5, -0.5],
      [2.0, 3.0],
    ],
    summary: '将 Lecture 2 P15 例题矩阵 A = [3, −1; 4, 6] 整体缩放 0.5 倍，便于观察其对单位圆的拉伸与旋转效果。',
    eigenInfo: '0.5A 的几何作用示意',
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
    <Breakout title="交互图示：观察线性变换 Av 与特征方向（Av = λv）">
      <div className="flex flex-col gap-4">
        <Tabs<EigenPreset>
          aria-label="选择线性变换矩阵"
          size="sm"
          value={preset}
          onValueChange={setPreset}
          options={[
            { value: 'stretch', label: '实特征值拉伸' },
            { value: 'shear', label: '水平剪切（不可对角化）' },
            { value: 'rotation', label: 'L2 例题 [0,1;-1,0]' },
            { value: 'lec2', label: 'L2 算子缩放版' },
          ]}
        />

        <div className="grid items-center gap-6 md:grid-cols-[300px_1fr]">
          <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                输入方向判定
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ring-1 ring-inset tabular-nums ${
                  isEigen
                    ? 'bg-(--qi-wash) text-(--qi-success) ring-border'
                    : 'bg-card text-muted-foreground ring-border'
                }`}
              >
                {isEigen ? `共线 · λ ≈ ${dot.toFixed(2)}` : '非特征方向'}
              </span>
            </div>

            <Slider
              label="输入单位向量角度 φ (°)"
              min={0}
              max={360}
              step={1}
              size="sm"
              value={angleDeg}
              onChange={(v) => setAngleDeg(Math.round(v))}
            />

            <div className="rounded-xl bg-card p-3 font-mono text-xs ring-1 ring-inset ring-border tabular-nums">
              <div className="text-muted-foreground">矩阵 A：</div>
              <div>[ {a.toFixed(1).padStart(4)}, {b.toFixed(1).padStart(4)} ]</div>
              <div>[ {c.toFixed(1).padStart(4)}, {d.toFixed(1).padStart(4)} ]</div>
              <div className="mt-2 border-t border-border pt-2 text-[11px] text-muted-foreground">
                {info.eigenInfo}
              </div>
            </div>

            <p className="text-small leading-[1.68] text-(--qi-ink-2)">{info.summary}</p>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash) p-3 ring-1 ring-inset ring-border">
            <svg viewBox="0 0 360 310" className="h-auto w-full max-w-[360px]">
              <circle cx={cx} cy={cy} r={sc} fill="none" stroke="var(--qi-line-strong)" strokeDasharray="3 3" />
              <line x1={24} y1={cy} x2={336} y2={cy} stroke="var(--qi-line)" />
              <line x1={cx} y1={20} x2={cx} y2={290} stroke="var(--qi-line)" />

              <polygon
                fill="var(--qi-k-chat)"
                fillOpacity="0.07"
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

              <line
                x1={cx}
                y1={cy}
                x2={cx + avx * sc}
                y2={cy - avy * sc}
                stroke={isEigen ? 'var(--qi-success)' : 'var(--qi-k-chat)'}
                strokeWidth={isEigen ? '3.8' : '2.8'}
                strokeLinecap="round"
              />
              <circle
                cx={cx + avx * sc}
                cy={cy - avy * sc}
                r={5}
                fill={isEigen ? 'var(--qi-success)' : 'var(--qi-k-chat)'}
              />

              <line x1={cx} y1={cy} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--qi-ink)" strokeWidth="2.3" strokeLinecap="round" />
              <circle cx={cx + vx * sc} cy={cy - vy * sc} r={4.5} fill="var(--qi-ink)" />

              <text x={cx + vx * sc + 8} y={cy - vy * sc - 4} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink)">v</text>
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
              黑色向量为输入单位向量 v，蓝色为变换结果 Av（当 Av 与 v 共线时转为松绿色）
            </p>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
