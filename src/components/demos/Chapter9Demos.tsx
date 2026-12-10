import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

type TankScenarioId = 'identical-diff' | 'asym-diff' | 'casc-upper' | 'casc-lower';

interface TankScenario {
  id: TankScenarioId;
  shortLabel: string;
  title: string;
  topology: 'parallel' | 'cascaded';
  sensorDesc: string;
  A: [[number, number], [number, number]];
  C: [number, number];
  a1: number;
  a2: number;
  unobservableNote: string;
  detectableNote: string;
}

const TANK_SCENARIOS: Record<TankScenarioId, TankScenario> = {
  'identical-diff': {
    id: 'identical-diff',
    shortLabel: '对称双箱 · 测液位差 (L9反例)',
    title: '两只完全相同水箱，仅测液位差 y = x₂ − x₁',
    topology: 'parallel',
    sensorDesc: '差压传感器：y(t) = x₂(t) − x₁(t)，C = [−1, 1]',
    A: [
      [-0.5, 0],
      [0, -0.5],
    ],
    C: [-1, 1],
    a1: 0.5,
    a2: 0.5,
    unobservableNote:
      '任意同水位初态 x₀ = [c, c]ᵀ 都会让 y(t) ≡ 0！不管两箱装 1 cm 还是 10 m 水，差压表永远读 0，零空间 ker(O) = span{[1, 1]ᵀ}。',
    detectableNote:
      '虽不可观，但未观测模态的特征值 λ = −0.5 < 0（水会自然排空），因此系统仍是可检测（Detectable）的！',
  },
  'asym-diff': {
    id: 'asym-diff',
    shortLabel: '不等径双箱 · 测液位差 (可观)',
    title: '破除对称！右箱排水更快 (a₁=0.5, a₂=1.2)，仍测 y = x₂ − x₁',
    topology: 'parallel',
    sensorDesc: '差压传感器：y(t) = x₂(t) − x₁(t)，C = [−1, 1]',
    A: [
      [-0.5, 0],
      [0, -1.2],
    ],
    C: [-1, 1],
    a1: 0.5,
    a2: 1.2,
    unobservableNote:
      '即使初始水位相同 x₁(0)=x₂(0)=c，右箱排水更快导致 y(t) 立刻变为负值！液位差的变化斜率直接泄露了初始水量 c，系统完全可观！',
    detectableNote: '完全可观 ⟹ 必然可检测，且可任意配置观测器极点！',
  },
  'casc-upper': {
    id: 'casc-upper',
    shortLabel: '串联双箱 · 只测上箱 (不可观)',
    title: '上箱水流向下箱，传感器只装在上箱 y = x₁（L9 Slide 10 典范结构）',
    topology: 'cascaded',
    sensorDesc: '上箱液位计：y(t) = x₁(t)，C = [1, 0]',
    A: [
      [-0.8, 0],
      [0.8, -0.8],
    ],
    C: [1, 0],
    a1: 0.8,
    a2: 0.8,
    unobservableNote:
      '上箱水位只按自身排水规律变化（ẋ₁ = −0.8x₁），下箱水量 x₂ 对上箱毫无反作用，O 第二列全为 0，x₂(0) 完全成谜！',
    detectableNote:
      '不可观模态（下箱自然排水 λ = −0.8 < 0）渐近稳定 ⟹ 系统不可观，但可检测。',
  },
  'casc-lower': {
    id: 'casc-lower',
    shortLabel: '串联双箱 · 只测下箱 (可观)',
    title: '同一串联水箱，只把传感器移到下箱 y = x₂！',
    topology: 'cascaded',
    sensorDesc: '下箱液位计：y(t) = x₂(t)，C = [0, 1]',
    A: [
      [-0.8, 0],
      [0.8, -0.8],
    ],
    C: [0, 1],
    a1: 0.8,
    a2: 0.8,
    unobservableNote:
      '下箱水位变化率 ẋ₂ = 0.8x₁ − 0.8x₂ 直接包含来自上箱的流入量！盯紧下箱水位及其变化速度，就能反推出上箱有多少水！',
    detectableNote: '完全可观（rank O = 2），只需改换传感器位置即可彻底修复可观测性！',
  },
};

/**
 * Chapter 9 Interactive Playground:
 * Mode A: Luenberger Observer Pole-Placement & State Estimation Oscilloscope
 * Mode B: Two-Tank Observability Counterexample & Rank(O) Diagnostic
 */
export function LuenbergerObserverDemo() {
  const [mode, setMode] = React.useState<'observer' | 'tanks'>('observer');

  // Mode A state: 1-DOF elastic robotic joint A = [[0, 1], [-2, -1]], B = [0, 1]^T, C = [1, 0]
  // Observer: x_hat_dot = A x_hat + B u + L (y - C x_hat), error e_dot = (A - L C) e
  const [l1, setL1] = React.useState(8.0);
  const [l2, setL2] = React.useState(10.0);
  const [initVelGuess, setInitVelGuess] = React.useState(-2.0);

  // Mode B state: Two-Tank observability checker
  const [scenarioId, setScenarioId] = React.useState<TankScenarioId>('identical-diff');
  const [initLevelC, setInitLevelC] = React.useState(0.75);

  // Compute Observer eigenvalues of A - L C = [[-l1, 1], [-2 - l2, -1]]
  // Char poly: s^2 + (l1 + 1) s + (l1 + l2 + 2) = 0
  const bCoef = l1 + 1;
  const cCoef = l1 + l2 + 2;
  const disc = bCoef * bCoef - 4 * cCoef;
  const polesInfo = React.useMemo(() => {
    if (disc >= 0) {
      const sqrtD = Math.sqrt(disc);
      const r1 = (-bCoef + sqrtD) / 2;
      const r2 = (-bCoef - sqrtD) / 2;
      const maxReal = Math.max(r1, r2);
      return {
        isComplex: false,
        text: `λ₁ = ${r1.toFixed(2)}, λ₂ = ${r2.toFixed(2)}`,
        maxReal,
        stable: maxReal < -1e-4,
      };
    }
    const re = -bCoef / 2;
    const im = Math.sqrt(-disc) / 2;
    return {
      isComplex: true,
      text: `λ = ${re.toFixed(2)} ± ${im.toFixed(2)}j`,
      maxReal: re,
      stable: re < -1e-4,
    };
  }, [bCoef, disc]);

  // RK4 simulation over t in [0, 6]s with dt = 0.02 (300 steps)
  const sim = React.useMemo(() => {
    const dt = 0.02;
    const steps = 300;
    let x1 = 1.4;
    let x2 = 1.0;
    let xh1 = 0.0;
    let xh2 = initVelGuess;

    const uFn = (t: number) => 1.2 * Math.sin(1.4 * t);

    const deriv = (
      t: number,
      s1: number,
      s2: number,
      h1: number,
      h2: number,
    ): [number, number, number, number] => {
      const u = uFn(t);
      const y = s1;
      const dx1 = s2;
      const dx2 = -2 * s1 - s2 + u;
      const innov = y - h1;
      const dh1 = h2 + l1 * innov;
      const dh2 = -2 * h1 - h2 + u + l2 * innov;
      return [dx1, dx2, dh1, dh2];
    };

    const pts: { t: number; x1: number; x2: number; xh1: number; xh2: number; err: number }[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      const err = Math.hypot(x1 - xh1, x2 - xh2);
      pts.push({
        t,
        x1,
        x2,
        xh1: Math.max(-12, Math.min(12, xh1)),
        xh2: Math.max(-12, Math.min(12, xh2)),
        err: Math.min(14, err),
      });

      const k1 = deriv(t, x1, x2, xh1, xh2);
      const k2 = deriv(
        t + dt / 2,
        x1 + (dt / 2) * k1[0],
        x2 + (dt / 2) * k1[1],
        xh1 + (dt / 2) * k1[2],
        xh2 + (dt / 2) * k1[3],
      );
      const k3 = deriv(
        t + dt / 2,
        x1 + (dt / 2) * k2[0],
        x2 + (dt / 2) * k2[1],
        xh1 + (dt / 2) * k2[2],
        xh2 + (dt / 2) * k2[3],
      );
      const k4 = deriv(
        t + dt,
        x1 + dt * k3[0],
        x2 + dt * k3[1],
        xh1 + dt * k3[2],
        xh2 + dt * k3[3],
      );

      x1 += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      x2 += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      xh1 += (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
      xh2 += (dt / 6) * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]);

      // Guard numerical blow-up when student intentionally drags poles into RHP
      if (Math.abs(xh1) > 1e4 || Math.abs(xh2) > 1e4) {
        xh1 = Math.sign(xh1) * 1e4;
        xh2 = Math.sign(xh2) * 1e4;
      }
    }
    return pts;
  }, [l1, l2, initVelGuess]);

  // SVG plot helpers for Mode A
  const wSvg = 460;
  const padL = 36;
  const padR = 14;
  const tMax = 6;
  const mapX = (t: number) => padL + (t / tMax) * (wSvg - padL - padR);

  // Top chart (velocity x2 vs xh2 in [-3.5, 3.5])
  const topY0 = 16;
  const topH = 124;
  const mapVelY = (v: number) => {
    const clamped = Math.max(-3.6, Math.min(3.6, v));
    return topY0 + ((3.6 - clamped) / 7.2) * topH;
  };

  // Bottom chart (error norm ||e(t)|| in [0, 4.5])
  const botY0 = 176;
  const botH = 96;
  const mapErrY = (e: number) => {
    const clamped = Math.max(0, Math.min(4.8, e));
    return botY0 + ((4.8 - clamped) / 4.8) * botH;
  };

  const velTruePath = sim
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(p.t).toFixed(1)},${mapVelY(p.x2).toFixed(1)}`)
    .join(' ');
  const velEstPath = sim
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(p.t).toFixed(1)},${mapVelY(p.xh2).toFixed(1)}`)
    .join(' ');
  const errPath = sim
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(p.t).toFixed(1)},${mapErrY(p.err).toFixed(1)}`)
    .join(' ');

  // Settling time (first t after which ||e|| < 0.05)
  const settlePoint = sim.find((p) => p.t > 0.05 && p.err < 0.05);
  const finalErr = sim[sim.length - 1]?.err ?? 0;

  // Mode B calculations
  const sc = TANK_SCENARIOS[scenarioId];
  const ca0 = sc.C[0] * sc.A[0][0] + sc.C[1] * sc.A[1][0];
  const ca1 = sc.C[0] * sc.A[0][1] + sc.C[1] * sc.A[1][1];
  const detO = sc.C[0] * ca1 - sc.C[1] * ca0;
  const isObs = Math.abs(detO) > 1e-6;

  // Tank output curve y(t) for initial state x0 = [c, c]^T over t in [0, 5]s
  const tankCurve = React.useMemo(() => {
    const pts: { t: number; x1: number; x2: number; y: number }[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = (i / 100) * 5;
      let x1t: number;
      let x2t: number;
      if (sc.topology === 'parallel') {
        x1t = initLevelC * Math.exp(-sc.a1 * t);
        x2t = initLevelC * Math.exp(-sc.a2 * t);
      } else {
        // Cascaded: dx1 = -a x1, dx2 = a x1 - a x2 => x1 = c e^{-at}, x2 = c (1 + a t) e^{-at}
        const e = Math.exp(-sc.a1 * t);
        x1t = initLevelC * e;
        x2t = initLevelC * (1 + sc.a1 * t) * e;
      }
      const yt = sc.C[0] * x1t + sc.C[1] * x2t;
      pts.push({ t, x1: x1t, x2: x2t, y: yt });
    }
    return pts;
  }, [sc, initLevelC]);

  const tankYPath = tankCurve
    .map((p, i) => {
      const sx = 32 + (p.t / 5) * 380;
      const sy = 56 - Math.max(-1.0, Math.min(1.3, p.y)) * 34;
      return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(' ');

  return (
    <Breakout
      title="交互实验 · Luenberger 观测器极点收敛示波器 & 双水箱可观测性诊断仪"
      subtitle="模式 A 亲手调节增益 L 观察未测角速度 x̂₂ 如何追上真值 x₂；模式 B 切换双水箱结构瞬时诊断 rank(O)"
    >
      <div className="flex flex-col gap-4">
        <Tabs<'observer' | 'tanks'>
          aria-label="选择观测器演示模式"
          size="sm"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: 'observer', label: '模式 A：Luenberger 观测器极点配置示波器' },
            { value: 'tanks', label: '模式 B：双水箱反例与可观测性矩阵 O 诊断' },
          ]}
        />

        {mode === 'observer' ? (
          <div className="grid items-start gap-6 md:grid-cols-[310px_1fr]">
            <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  OBSERVER GAIN L = [l₁, l₂]ᵀ
                </span>
                <StatusBadge
                  variant={polesInfo.stable ? 'accent' : 'destructive'}
                  className="font-mono text-[11px]"
                >
                  {polesInfo.stable ? 'Hurwitz 收敛' : '不稳定/发散'}
                </StatusBadge>
              </div>

              <Slider
                label={`位置纠偏增益 l₁ = ${l1.toFixed(1)}`}
                min={-1.5}
                max={16}
                step={0.5}
                size="sm"
                showValue={false}
                value={l1}
                onChange={setL1}
              />
              <Slider
                label={`速度纠偏增益 l₂ = ${l2.toFixed(0)}`}
                min={-4}
                max={40}
                step={1}
                size="sm"
                showValue={false}
                value={l2}
                onChange={setL2}
              />
              <Slider
                label={`初始角速度瞎猜值 x̂₂(0) = ${initVelGuess.toFixed(1)}（真值 +1.0）`}
                min={-3}
                max={3}
                step={0.5}
                size="sm"
                showValue={false}
                value={initVelGuess}
                onChange={setInitVelGuess}
              />

              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  material="clear"
                  pull={false}
                  onClick={() => {
                    setL1(0);
                    setL2(0);
                  }}
                >
                  开环拷贝 L=[0,0]ᵀ
                </Button>
                <Button
                  size="sm"
                  material="tinted"
                  pull={false}
                  className="bg-(--qi-accent) text-(--qi-on-accent)"
                  onClick={() => {
                    setL1(8);
                    setL2(10);
                  }}
                >
                  极点 (−4,−5) 例题
                </Button>
                <Button
                  size="sm"
                  material="clear"
                  pull={false}
                  onClick={() => {
                    setL1(14);
                    setL2(38);
                  }}
                >
                  极速 (−7.5±1.9j)
                </Button>
                <Button
                  size="sm"
                  material="clear"
                  pull={false}
                  onClick={() => {
                    setL1(-1.5);
                    setL2(2);
                  }}
                >
                  错误右半平面极点
                </Button>
              </div>

              <div className="flex flex-col gap-1 rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
                <div className="text-muted-foreground">误差矩阵 A − LC 特征值（极点）：</div>
                <div className={polesInfo.stable ? 'font-semibold text-(--qi-k-chat)' : 'font-semibold text-(--qi-danger)'}>
                  {polesInfo.text}
                </div>
                <div className="mt-1 text-muted-foreground">
                  {polesInfo.stable
                    ? settlePoint
                      ? `误差 < 0.05 耗时：t ≈ ${settlePoint.t.toFixed(2)} s`
                      : `t = 6 s 时残余误差：‖e‖ = ${finalErr.toFixed(3)}`
                    : '存在 Re(λ) ≥ 0 的极点，估计误差指数发散！'}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl bg-(--qi-wash)/60 p-3 ring-1 ring-inset ring-border">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-muted-foreground">
                <span>对象：ẋ = [[0,1],[−2,−1]]x + [0,1]ᵀu，仅测角度 y = x₁</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <span className="inline-block h-0.5 w-3.5 bg-foreground" />
                    真实角速度 x₂(t)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-(--qi-k-chat)">
                    <span className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-(--qi-k-chat)" />
                    软测量估计 x̂₂(t)
                  </span>
                </div>
              </div>

              <svg viewBox="0 0 460 292" className="h-auto w-full" role="img" aria-label="Luenberger 观测器角速度追踪与误差收敛曲线">
                {/* Top panel: velocity x2 vs xh2 */}
                <rect
                  x={padL}
                  y={topY0}
                  width={wSvg - padL - padR}
                  height={topH}
                  rx="8"
                  fill="var(--card)"
                  stroke="var(--qi-line-strong)"
                />
                {/* Zero line */}
                <line
                  x1={padL}
                  y1={mapVelY(0)}
                  x2={wSvg - padR}
                  y2={mapVelY(0)}
                  stroke="var(--qi-line-strong)"
                  strokeDasharray="3 3"
                />
                <text x={padL - 5} y={topY0 + 10} textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                  +3.6
                </text>
                <text x={padL - 5} y={mapVelY(0) + 3} textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                  0
                </text>
                <text x={padL - 5} y={topY0 + topH - 2} textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                  -3.6
                </text>

                <path d={velTruePath} fill="none" stroke="var(--qi-ink)" strokeWidth="2.1" />
                <path
                  d={velEstPath}
                  fill="none"
                  stroke={polesInfo.stable ? 'var(--qi-k-chat)' : 'var(--qi-danger)'}
                  strokeWidth="2.3"
                  strokeDasharray="6 3"
                />
                <circle cx={mapX(0)} cy={mapVelY(1.0)} r="3.5" fill="var(--qi-ink)" />
                <circle
                  cx={mapX(0)}
                  cy={mapVelY(initVelGuess)}
                  r="4"
                  fill={polesInfo.stable ? 'var(--qi-k-chat)' : 'var(--qi-danger)'}
                />
                <text x={padL + 8} y={topY0 + 14} fontSize="10" fontWeight="600" fill="var(--qi-ink-2)">
                  未测速度状态追踪：x₂(t) vs x̂₂(t)
                </text>

                {/* Bottom panel: error norm ||e(t)|| */}
                <rect
                  x={padL}
                  y={botY0}
                  width={wSvg - padL - padR}
                  height={botH}
                  rx="8"
                  fill="var(--card)"
                  stroke="var(--qi-line-strong)"
                />
                <text x={padL - 5} y={botY0 + 10} textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                  4.8
                </text>
                <text x={padL - 5} y={botY0 + botH - 2} textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                  0
                </text>
                <path
                  d={errPath}
                  fill="none"
                  stroke={polesInfo.stable ? 'var(--qi-k-tools)' : 'var(--qi-danger)'}
                  strokeWidth="2.2"
                />
                <text x={padL + 8} y={botY0 + 14} fontSize="10" fontWeight="600" fill="var(--qi-k-tools)">
                  全状态估计误差范数 ‖e(t)‖₂ = ‖x(t) − x̂(t)‖₂
                </text>

                {/* Time axis labels */}
                {[0, 1, 2, 3, 4, 5, 6].map((t) => (
                  <text
                    key={t}
                    x={mapX(t)}
                    y={287}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-muted)"
                  >
                    {t}s
                  </text>
                ))}
              </svg>
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-6 md:grid-cols-[310px_1fr]">
            <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                  TWO-TANK CONFIGURATION
                </span>
                <StatusBadge
                  variant={isObs ? 'accent' : 'destructive'}
                  className="font-mono text-[11px]"
                >
                  {isObs ? 'rank(O) = 2 · 可观 ✓' : 'rank(O) = 1 · 不可观 ✗'}
                </StatusBadge>
              </div>

              <div className="flex flex-col gap-2">
                {(Object.values(TANK_SCENARIOS) as TankScenario[]).map((item) => (
                  <Button
                    key={item.id}
                    size="sm"
                    material={scenarioId === item.id ? 'tinted' : 'clear'}
                    pull={false}
                    className={
                      scenarioId === item.id
                        ? 'justify-start bg-(--qi-accent) text-(--qi-on-accent)'
                        : 'justify-start'
                    }
                    onClick={() => setScenarioId(item.id)}
                  >
                    {item.shortLabel}
                  </Button>
                ))}
              </div>

              <Slider
                label={`共同初始水位 c = ${initLevelC.toFixed(2)} m（x₀ = [c, c]ᵀ）`}
                min={0.2}
                max={1.0}
                step={0.05}
                size="sm"
                showValue={false}
                value={initLevelC}
                onChange={setInitLevelC}
              />

              <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
                <div className="text-muted-foreground">可观测性矩阵 O = [C ; CA]：</div>
                <div className="text-foreground">
                  Row 1 (C)&nbsp;&nbsp; = [{sc.C[0].toFixed(1)}, {sc.C[1].toFixed(1)}]
                </div>
                <div className="text-foreground">
                  Row 2 (CA) = [{ca0.toFixed(2)}, {ca1.toFixed(2)}]
                </div>
                <div
                  className={
                    isObs
                      ? 'mt-0.5 font-semibold text-(--qi-success)'
                      : 'mt-0.5 font-semibold text-(--qi-danger)'
                  }
                >
                  det(O) = {detO.toFixed(2)} {isObs ? '≠ 0（满秩）' : '= 0（秩亏！）'}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash)/60 p-4 ring-1 ring-inset ring-border">
              <div className="flex flex-col gap-0.5">
                <div className="text-sm font-semibold text-foreground">{sc.title}</div>
                <div className="font-mono text-[11px] text-muted-foreground">{sc.sensorDesc}</div>
              </div>

              {/* Visual Two-Tank SVG */}
              <svg viewBox="0 0 430 142" className="h-auto w-full rounded-xl bg-card p-1 shade-1" role="img" aria-label="双水箱结构与水位示意图">
                {sc.topology === 'parallel' ? (
                  <>
                    {/* Left Tank x1 */}
                    <rect
                      x="58"
                      y={28 + (1 - initLevelC) * 76}
                      width="92"
                      height={initLevelC * 76}
                      fill="var(--qi-k-chat)"
                      fillOpacity="0.22"
                    />
                    <polyline
                      points="56,22 56,104 152,104 152,22"
                      fill="none"
                      stroke="var(--qi-ink)"
                      strokeWidth="2.2"
                    />
                    <line x1="104" y1="104" x2="104" y2="120" stroke="var(--qi-ink)" strokeWidth="2.2" />
                    <text x="104" y="134" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-2)">
                      水箱 1 (a₁={sc.a1})
                    </text>

                    {/* Right Tank x2 */}
                    <rect
                      x="280"
                      y={28 + (1 - initLevelC) * 76}
                      width="92"
                      height={initLevelC * 76}
                      fill="var(--qi-k-chat)"
                      fillOpacity="0.22"
                    />
                    <polyline
                      points="278,22 278,104 374,104 374,22"
                      fill="none"
                      stroke="var(--qi-ink)"
                      strokeWidth="2.2"
                    />
                    <line
                      x1="326"
                      y1="104"
                      x2="326"
                      y2="120"
                      stroke="var(--qi-ink)"
                      strokeWidth={sc.a2 > sc.a1 ? '4.5' : '2.2'}
                    />
                    <text x="326" y="134" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-2)">
                      水箱 2 (a₂={sc.a2})
                    </text>

                    {/* Difference Sensor y = x2 - x1 */}
                    <line
                      x1="152"
                      y1={28 + (1 - initLevelC) * 76}
                      x2="278"
                      y2={28 + (1 - initLevelC) * 76}
                      stroke="var(--qi-k-tools)"
                      strokeWidth="1.8"
                      strokeDasharray="4 3"
                    />
                    <rect x="176" y="54" width="78" height="26" rx="13" fill="var(--qi-wash)" stroke="var(--qi-k-tools)" strokeWidth="1.5" />
                    <text x="215" y="71" textAnchor="middle" fontSize="10.5" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">
                      y = x₂ − x₁
                    </text>
                  </>
                ) : (
                  <>
                    {/* Upper Tank x1 (left-top) feeding Lower Tank x2 (right-bottom) */}
                    <rect
                      x="54"
                      y={16 + (1 - initLevelC) * 52}
                      width="96"
                      height={initLevelC * 52}
                      fill="var(--qi-k-chat)"
                      fillOpacity="0.22"
                    />
                    <polyline
                      points="52,12 52,68 152,68 152,12"
                      fill="none"
                      stroke="var(--qi-ink)"
                      strokeWidth="2.2"
                    />
                    <text x="102" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-2)">
                      上水箱 x₁
                    </text>

                    {/* Pipe from upper to lower */}
                    <path
                      d="M152,58 L215,58 L215,74 L264,74"
                      fill="none"
                      stroke="var(--qi-ink-3)"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <polygon points="268,74 260,70 260,78" fill="var(--qi-ink-3)" />

                    {/* Lower Tank x2 */}
                    <rect
                      x="272"
                      y={58 + (1 - initLevelC) * 56}
                      width="96"
                      height={initLevelC * 56}
                      fill="var(--qi-k-chat)"
                      fillOpacity="0.22"
                    />
                    <polyline
                      points="270,54 270,114 370,114 370,54"
                      fill="none"
                      stroke="var(--qi-ink)"
                      strokeWidth="2.2"
                    />
                    <line x1="320" y1="114" x2="320" y2="128" stroke="var(--qi-ink)" strokeWidth="2.2" />
                    <text x="320" y="138" textAnchor="middle" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-2)">
                      下水箱 x₂
                    </text>

                    {/* Active Sensor badge */}
                    {scenarioId === 'casc-upper' ? (
                      <g>
                        <rect x="64" y="96" width="76" height="24" rx="12" fill="var(--qi-wash)" stroke="var(--qi-danger)" strokeWidth="1.5" />
                        <text x="102" y="112" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-danger)">
                          传感器 y=x₁
                        </text>
                      </g>
                    ) : (
                      <g>
                        <rect x="282" y="18" width="76" height="24" rx="12" fill="var(--qi-wash)" stroke="var(--qi-success)" strokeWidth="1.5" />
                        <text x="320" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">
                          传感器 y=x₂
                        </text>
                      </g>
                    )}
                  </>
                )}
              </svg>

              {/* Output trace y(t) for x0 = [c, c]^T */}
              <div className="rounded-xl bg-card p-3 shade-1">
                <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span>初态 x₀ = [{initLevelC.toFixed(2)}, {initLevelC.toFixed(2)}]ᵀ 时的传感器读数 y(t)</span>
                  <span className={scenarioId === 'identical-diff' ? 'text-(--qi-danger)' : 'text-(--qi-k-chat)'}>
                    {scenarioId === 'identical-diff' ? 'y(t) ≡ 0（恒为零！）' : 'y(t) 随 c 动态变化'}
                  </span>
                </div>
                <svg viewBox="0 0 430 96" className="h-auto w-full">
                  <line x1="32" y1="56" x2="412" y2="56" stroke="var(--qi-line-strong)" strokeDasharray="3 3" />
                  <text x="26" y="59" textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                    0
                  </text>
                  <path
                    d={tankYPath}
                    fill="none"
                    stroke={isObs ? 'var(--qi-k-chat)' : 'var(--qi-danger)'}
                    strokeWidth="2.4"
                  />
                  <text x="32" y="90" fontSize="9" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                    t = 0s
                  </text>
                  <text x="412" y="90" textAnchor="end" fontSize="9" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                    t = 5s
                  </text>
                </svg>
              </div>

              <div className="flex flex-col gap-1 text-small leading-[1.65] text-(--qi-ink-2)">
                <p>
                  <strong className="text-foreground">物理诊断：</strong>
                  {sc.unobservableNote}
                </p>
                <p>
                  <strong className="text-foreground">可检测性补充：</strong>
                  {sc.detectableNote}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Breakout>
  );
}
