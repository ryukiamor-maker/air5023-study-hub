import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

interface ComplexPole {
  re: number;
  im: number;
}

/**
 * Exact closed-form root finder for s^2 + kd*s + kp = 0 (ki = 0)
 * or s^3 + kd*s^2 + kp*s + ki = 0 (ki > 0) via Cardano / trigonometric depressed cubic.
 */
function computeClosedLoopPoles(kd: number, kp: number, ki: number): ComplexPole[] {
  if (ki <= 1e-9) {
    const disc = kd * kd - 4 * kp;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      return [
        { re: (-kd + sq) / 2, im: 0 },
        { re: (-kd - sq) / 2, im: 0 },
      ];
    }
    const sq = Math.sqrt(-disc);
    return [
      { re: -kd / 2, im: sq / 2 },
      { re: -kd / 2, im: -sq / 2 },
    ];
  }

  const a = kd;
  const b = kp;
  const c = ki;
  const p = b - (a * a) / 3;
  const q = (2 * a * a * a) / 27 - (a * b) / 3 + c;
  const disc = (q / 2) * (q / 2) + (p / 3) * (p / 3) * (p / 3);
  const shift = -a / 3;

  if (disc > 1e-12) {
    const sq = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + sq);
    const v = Math.cbrt(-q / 2 - sq);
    const reComplex = -(u + v) / 2 + shift;
    const imComplex = ((u - v) * Math.sqrt(3)) / 2;
    return [
      { re: u + v + shift, im: 0 },
      { re: reComplex, im: imComplex },
      { re: reComplex, im: -imComplex },
    ];
  }

  if (disc < -1e-12) {
    const r = Math.sqrt(Math.max(0, -((p / 3) * (p / 3) * (p / 3))));
    const cosPhi = Math.max(-1, Math.min(1, -q / 2 / r));
    const phi = Math.acos(cosPhi);
    const mag = 2 * Math.sqrt(Math.max(0, -p / 3));
    return [
      { re: mag * Math.cos(phi / 3) + shift, im: 0 },
      { re: mag * Math.cos((phi + 2 * Math.PI) / 3) + shift, im: 0 },
      { re: mag * Math.cos((phi + 4 * Math.PI) / 3) + shift, im: 0 },
    ];
  }

  const u = Math.cbrt(-q / 2);
  return [
    { re: 2 * u + shift, im: 0 },
    { re: -u + shift, im: 0 },
    { re: -u + shift, im: 0 },
  ];
}

interface PidSample {
  t: number;
  x: number;
  v: number;
}

/**
 * RK4 simulation of unit-mass closed-loop step response (target xd = 1):
 *   x'' = kp*(1 - x) - kd*x' + ki*z - d,   z' = 1 - x
 * Equivalent error ODE: e'' + kd*e' + kp*e + ki*∫e dt = d
 */
function simulatePidStep(
  kp: number,
  kd: number,
  ki: number,
  dist: number,
  tMax = 10,
  dt = 0.02,
): PidSample[] {
  const steps = Math.round(tMax / dt);
  const out: PidSample[] = [];
  let x = 0;
  let v = 0;
  let z = 0;

  const deriv = (sx: number, sv: number, sz: number): [number, number, number] => {
    const err = 1 - sx;
    const acc = kp * err - kd * sv + ki * sz - dist;
    return [sv, acc, err];
  };

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    out.push({ t, x, v });
    if (i === steps) break;

    const [k1x, k1v, k1z] = deriv(x, v, z);
    const [k2x, k2v, k2z] = deriv(
      x + 0.5 * dt * k1x,
      v + 0.5 * dt * k1v,
      z + 0.5 * dt * k1z,
    );
    const [k3x, k3v, k3z] = deriv(
      x + 0.5 * dt * k2x,
      v + 0.5 * dt * k2v,
      z + 0.5 * dt * k2z,
    );
    const [k4x, k4v, k4z] = deriv(x + dt * k3x, v + dt * k3v, z + dt * k3z);

    x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    z += (dt / 6) * (k1z + 2 * k2z + 2 * k3z + k4z);

    // Clamp extreme divergence so SVG coordinates remain clean
    if (!Number.isFinite(x) || Math.abs(x) > 50) {
      x = Math.sign(x || 1) * 50;
      v = 0;
    }
  }
  return out;
}

const PID_PRESETS = [
  { id: 'over', label: '过阻尼 (ζ>1)', kp: 4.0, kd: 5.0, ki: 0.0, dist: 0.0 },
  { id: 'crit', label: '临界阻尼 (ζ=1)', kp: 4.0, kd: 4.0, ki: 0.0, dist: 0.0 },
  { id: 'under', label: '欠阻尼 (ζ<1)', kp: 4.0, kd: 1.0, ki: 0.0, dist: 0.0 },
  { id: 'pd-dist', label: '重力扰动：纯 PD', kp: 4.0, kd: 4.0, ki: 0.0, dist: 1.2 },
  { id: 'pid-dist', label: '重力扰动：PID', kp: 4.0, kd: 4.0, ki: 2.5, dist: 1.2 },
  { id: 'rhp', label: '积分失稳 (RHP)', kp: 4.0, kd: 1.5, ki: 8.0, dist: 0.4 },
] as const;

/**
 * Interactive Demo 1 (Chapter 8):
 * Second-Order Damping + PID Disturbance Rejection Live Oscilloscope & s-Plane Pole Map
 */
export function SecondOrderPidDemo() {
  const [kp, setKp] = React.useState(4.0);
  const [kd, setKd] = React.useState(1.0);
  const [ki, setKi] = React.useState(0.0);
  const [dist, setDist] = React.useState(0.0);

  const poles = React.useMemo(() => computeClosedLoopPoles(kd, kp, ki), [kd, kp, ki]);
  const samples = React.useMemo(() => simulatePidStep(kp, kd, ki, dist, 10, 0.02), [kp, kd, ki, dist]);

  const wn = Math.sqrt(kp);
  const zeta = kd / (2 * wn);
  const maxRe = Math.max(...poles.map((p) => p.re));
  const isUnstable = maxRe > 1e-3;
  const isMarginal = !isUnstable && maxRe >= -1e-3;
  const isStable = !isUnstable && !isMarginal;

  // Steady-state error & overshoot metrics
  const theoreticalEss = !isStable ? Number.NaN : ki > 1e-9 ? 0 : dist / kp;
  const finalSample = samples[samples.length - 1];
  const simEss = 1 - finalSample.x;

  let peakX = 0;
  let peakT = 0;
  for (const s of samples) {
    if (s.x > peakX) {
      peakX = s.x;
      peakT = s.t;
    }
  }
  const targetSs = ki > 1e-9 ? 1 : 1 - dist / kp;
  const overshootPct =
    isStable && targetSs > 0.05 && peakX > targetSs
      ? ((peakX - targetSs) / targetSs) * 100
      : 0;

  // Regime description
  let regimeLabel = '欠阻尼振荡';
  if (isUnstable) {
    regimeLabel = '右半平面失稳';
  } else if (isMarginal) {
    regimeLabel = '无阻尼等幅振荡';
  } else if (ki > 1e-9) {
    regimeLabel = '三阶 PID 渐近稳定';
  } else if (Math.abs(zeta - 1) <= 0.02) {
    regimeLabel = '临界阻尼 (最快无超调)';
  } else if (zeta > 1.02) {
    regimeLabel = '过阻尼 (无超调偏慢)';
  }

  // Time-domain SVG mapping (viewBox 0 0 460 198)
  const tPadL = 42;
  const tPadR = 16;
  const tPadT = 20;
  const tPadB = 28;
  const tW = 460 - tPadL - tPadR;
  const tH = 198 - tPadT - tPadB;
  const yMin = -0.35;
  const yMax = 1.9;
  const toTx = (t: number) => tPadL + (t / 10) * tW;
  const toTy = (val: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    return tPadT + ((yMax - clamped) / (yMax - yMin)) * tH;
  };

  const responsePath = React.useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      const sx = toTx(s.t).toFixed(1);
      const sy = toTy(s.x).toFixed(1);
      pts.push(`${i === 0 ? 'M' : 'L'}${sx},${sy}`);
    }
    return pts.join(' ');
  }, [samples]);

  // s-plane SVG mapping (viewBox 0 0 460 156)
  // Re in [-7.5, 2.5], Im in [-4.5, 4.5]
  const pPadL = 36;
  const pPadR = 18;
  const pPadT = 18;
  const pPadB = 26;
  const pW = 460 - pPadL - pPadR;
  const pH = 156 - pPadT - pPadB;
  const reMin = -7.5;
  const reMax = 2.5;
  const imMax = 4.5;
  const toPx = (re: number) => {
    const clamped = Math.max(reMin, Math.min(reMax, re));
    return pPadL + ((clamped - reMin) / (reMax - reMin)) * pW;
  };
  const toPy = (im: number) => {
    const clamped = Math.max(-imMax, Math.min(imMax, im));
    return pPadT + ((imMax - clamped) / (2 * imMax)) * pH;
  };
  const imagAxisX = toPx(0);
  const realAxisY = toPy(0);

  const activePresetId = PID_PRESETS.find(
    (p) =>
      Math.abs(p.kp - kp) < 1e-6 &&
      Math.abs(p.kd - kd) < 1e-6 &&
      Math.abs(p.ki - ki) < 1e-6 &&
      Math.abs(p.dist - dist) < 1e-6,
  )?.id;

  return (
    <Breakout
      title="交互实验 · 二阶系统阻尼形态 & PID 扰动响应实时示波器"
      subtitle="拖动 Kp、Kd、Ki 与恒定外扰 d，同步观测 RK4 阶跃响应 x(t) 与复平面极点分布"
    >
      <div className="grid items-start gap-6 md:grid-cols-[315px_1fr]">
        {/* Left Controls Rail */}
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              PID CONTROLLER GAINS
            </span>
            <StatusBadge
              variant={isUnstable ? 'destructive' : isMarginal ? 'secondary' : 'accent'}
              className="font-mono text-[11px]"
            >
              {isUnstable ? '失稳 · RHP' : isMarginal ? '临界振荡' : '稳定 · LHP'}
            </StatusBadge>
          </div>

          {/* Presets */}
          <div className="grid grid-cols-2 gap-2">
            {PID_PRESETS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <Button
                  key={preset.id}
                  size="sm"
                  material={active ? 'tinted' : 'clear'}
                  pull={false}
                  className={
                    active
                      ? 'h-8 justify-center bg-(--qi-accent) px-2 text-[11.5px] text-(--qi-on-accent)'
                      : 'h-8 justify-center px-2 text-[11.5px]'
                  }
                  onClick={() => {
                    setKp(preset.kp);
                    setKd(preset.kd);
                    setKi(preset.ki);
                    setDist(preset.dist);
                  }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-3">
            <Slider
              label={`比例增益 Kp（弹簧刚度）= ${kp.toFixed(1)}`}
              min={0.5}
              max={12.0}
              step={0.5}
              size="sm"
              showValue={false}
              value={kp}
              onChange={(v) => setKp(Number(v.toFixed(1)))}
            />
            <Slider
              label={`微分增益 Kd（阻尼刹车）= ${kd.toFixed(1)}`}
              min={0.0}
              max={10.0}
              step={0.1}
              size="sm"
              showValue={false}
              value={kd}
              onChange={(v) => setKd(Number(v.toFixed(1)))}
            />
            <Slider
              label={`积分增益 Ki（消除静差）= ${ki.toFixed(1)}`}
              min={0.0}
              max={12.0}
              step={0.5}
              size="sm"
              showValue={false}
              value={ki}
              onChange={(v) => setKi(Number(v.toFixed(1)))}
            />
            <Slider
              label={`恒定外扰 d（重力负载）= ${dist.toFixed(1)}`}
              min={0.0}
              max={2.4}
              step={0.2}
              size="sm"
              showValue={false}
              value={dist}
              onChange={(v) => setDist(Number(v.toFixed(1)))}
            />
          </div>

          {/* Live Telemetry Card */}
          <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">当前形态：</span>
              <strong
                className={
                  isUnstable
                    ? 'text-(--qi-danger)'
                    : isMarginal
                      ? 'text-(--qi-warning)'
                      : 'text-(--qi-k-chat)'
                }
              >
                {regimeLabel}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">自然频率 ωₙ / 阻尼比 ζ：</span>
              <span>
                {wn.toFixed(2)} / {zeta.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">超调量 Mₚ：</span>
              <span>{isStable ? `${overshootPct.toFixed(1)}%` : '发散 ∞'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">理论稳态误差 e_ss：</span>
              <strong
                className={
                  !isStable
                    ? 'text-(--qi-danger)'
                    : Math.abs(theoreticalEss) < 1e-4
                      ? 'text-(--qi-success)'
                      : 'text-(--qi-k-tools)'
                }
              >
                {!isStable
                  ? '发散'
                  : ki > 1e-9
                    ? `0.000（实测 ${simEss.toFixed(3)}）`
                    : `${theoreticalEss.toFixed(3)} (= d/Kp)`}
              </strong>
            </div>
            {ki > 1e-9 && (
              <div className="mt-1 border-t border-border pt-1.5 text-[11px]">
                <span className="text-muted-foreground">Routh 判据 Kd·Kp &gt; Ki：</span>
                <span
                  className={
                    kd * kp > ki
                      ? 'font-semibold text-(--qi-success)'
                      : 'font-semibold text-(--qi-danger)'
                  }
                >
                  {(kd * kp).toFixed(1)} {kd * kp > ki ? '>' : '≤'} {ki.toFixed(1)}{' '}
                  {kd * kp > ki ? '✓' : '✗ 极点越界!'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Dual SVG Oscilloscope + s-Plane */}
        <div className="flex flex-col gap-3">
          {/* Plot 1: Time-domain Step Response */}
          <div className="rounded-2xl bg-(--qi-wash)/60 p-3 ring-1 ring-inset ring-border">
            <div className="mb-1 flex items-center justify-between px-1 font-mono text-[11px] text-muted-foreground">
              <span>时域阶跃响应 x(t)（目标 xd = 1.0，单位质量 RK4 积分）</span>
              <span className="tabular-nums">t ∈ [0, 10] s</span>
            </div>
            <svg
              viewBox="0 0 460 198"
              className="h-auto w-full"
              role="img"
              aria-label="二阶系统与PID阶跃响应曲线"
            >
              {/* Horizontal grid lines */}
              {[0, 0.5, 1.0, 1.5].map((yVal) => (
                <g key={yVal}>
                  <line
                    x1={tPadL}
                    y1={toTy(yVal)}
                    x2={460 - tPadR}
                    y2={toTy(yVal)}
                    stroke={yVal === 1.0 ? 'var(--qi-ink-4)' : 'var(--qi-line)'}
                    strokeDasharray={yVal === 1.0 ? '5 4' : undefined}
                    strokeWidth={yVal === 1.0 ? '1.3' : '1'}
                  />
                  <text
                    x={tPadL - 6}
                    y={toTy(yVal) + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-muted)"
                  >
                    {yVal.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* Vertical grid ticks */}
              {[0, 2, 4, 6, 8, 10].map((tVal) => (
                <g key={tVal}>
                  <line
                    x1={toTx(tVal)}
                    y1={tPadT}
                    x2={toTx(tVal)}
                    y2={198 - tPadB}
                    stroke="var(--qi-line)"
                    strokeWidth="1"
                  />
                  <text
                    x={toTx(tVal)}
                    y={198 - tPadB + 14}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-muted)"
                  >
                    {tVal}s
                  </text>
                </g>
              ))}

              {/* Target xd = 1 label */}
              <text
                x={460 - tPadR - 4}
                y={toTy(1.0) - 5}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-ink-3)"
              >
                目标 xd = 1.0
              </text>

              {/* Shaded Steady-State Error band for PD with constant disturbance */}
              {isStable && ki <= 1e-9 && dist > 1e-4 && (
                <g>
                  <rect
                    x={tPadL}
                    y={Math.min(toTy(1), toTy(1 - dist / kp))}
                    width={tW}
                    height={Math.abs(toTy(1 - dist / kp) - toTy(1))}
                    fill="var(--qi-k-tools)"
                    fillOpacity="0.14"
                  />
                  <line
                    x1={tPadL}
                    y1={toTy(1 - dist / kp)}
                    x2={460 - tPadR}
                    y2={toTy(1 - dist / kp)}
                    stroke="var(--qi-k-tools)"
                    strokeDasharray="3 3"
                    strokeWidth="1.2"
                  />
                  <text
                    x={460 - tPadR - 6}
                    y={toTy(1 - dist / kp) + 12}
                    textAnchor="end"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-k-tools)"
                  >
                    纯 PD 永久静差 e_ss = {(dist / kp).toFixed(2)}
                  </text>
                </g>
              )}

              {/* Response trajectory curve */}
              <path
                d={responsePath}
                fill="none"
                stroke={isUnstable ? 'var(--qi-danger)' : 'var(--qi-k-chat)'}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Peak overshoot dot */}
              {isStable && overshootPct > 1.5 && peakX <= yMax && (
                <g>
                  <circle cx={toTx(peakT)} cy={toTy(peakX)} r="4" fill="var(--qi-k-tools)" />
                  <text
                    x={Math.min(400, toTx(peakT) + 7)}
                    y={Math.max(tPadT + 11, toTy(peakX) - 5)}
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-k-tools)"
                  >
                    峰值 {peakX.toFixed(2)}
                  </text>
                </g>
              )}

              {/* Axes border */}
              <line
                x1={tPadL}
                y1={tPadT}
                x2={tPadL}
                y2={198 - tPadB}
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
              <line
                x1={tPadL}
                y1={198 - tPadB}
                x2={460 - tPadR}
                y2={198 - tPadB}
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Plot 2: Complex s-Plane Poles */}
          <div className="rounded-2xl bg-(--qi-wash)/60 p-3 ring-1 ring-inset ring-border">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-muted-foreground">
              <span>复平面极点分布（s-Plane Poles）</span>
              <span className="tabular-nums">
                {poles
                  .map((p, idx) => {
                    const imStr =
                      Math.abs(p.im) < 1e-2
                        ? ''
                        : p.im > 0
                          ? `+${p.im.toFixed(2)}j`
                          : `${p.im.toFixed(2)}j`;
                    return `s${idx + 1}=${p.re.toFixed(2)}${imStr}`;
                  })
                  .join('  ')}
              </span>
            </div>
            <svg
              viewBox="0 0 460 156"
              className="h-auto w-full"
              role="img"
              aria-label="复平面极点左半平面与右半平面分布图"
            >
              {/* LHP stable tint */}
              <rect
                x={pPadL}
                y={pPadT}
                width={imagAxisX - pPadL}
                height={pH}
                fill="var(--qi-success)"
                fillOpacity="0.06"
              />
              {/* RHP unstable tint */}
              <rect
                x={imagAxisX}
                y={pPadT}
                width={460 - pPadR - imagAxisX}
                height={pH}
                fill="var(--qi-danger)"
                fillOpacity="0.09"
              />

              {/* Real and Imaginary axes */}
              <line
                x1={pPadL}
                y1={realAxisY}
                x2={460 - pPadR}
                y2={realAxisY}
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
              <line
                x1={imagAxisX}
                y1={pPadT}
                x2={imagAxisX}
                y2={156 - pPadB}
                stroke="var(--qi-ink-3)"
                strokeWidth="1.5"
              />

              {/* Tick marks on Re axis */}
              {[-6, -4, -2, 0, 2].map((reTick) => (
                <g key={reTick}>
                  <line
                    x1={toPx(reTick)}
                    y1={realAxisY - 3}
                    x2={toPx(reTick)}
                    y2={realAxisY + 3}
                    stroke="var(--qi-line-strong)"
                  />
                  <text
                    x={toPx(reTick)}
                    y={156 - pPadB + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-muted)"
                  >
                    {reTick}
                  </text>
                </g>
              ))}

              {/* Region annotations */}
              <text
                x={pPadL + 8}
                y={pPadT + 14}
                fontSize="10.5"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-success)"
              >
                LHP 稳定区 (Re &lt; 0)
              </text>
              <text
                x={460 - pPadR - 6}
                y={pPadT + 14}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-danger)"
              >
                RHP 失稳
              </text>
              <text
                x={imagAxisX + 5}
                y={pPadT + 24}
                fontSize="10"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-ink-3)"
              >
                jω
              </text>

              {/* Plot X markers for each pole */}
              {poles.map((p, i) => {
                const px = toPx(p.re);
                const py = toPy(p.im);
                const bad = p.re > 1e-3;
                const col = bad ? 'var(--qi-danger)' : 'var(--qi-k-chat)';
                const r = 5;
                return (
                  <g key={i}>
                    <line
                      x1={px - r}
                      y1={py - r}
                      x2={px + r}
                      y2={py + r}
                      stroke={col}
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                    <line
                      x1={px - r}
                      y1={py + r}
                      x2={px + r}
                      y2={py - r}
                      stroke={col}
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

interface LyapSample {
  t: number;
  e: number;
  ed: number;
  v: number;
  vdot: number;
}

/**
 * RK4 simulation of decoupled error dynamics:
 *   e'' + kv*e' + kp*e = 0
 * Lyapunov energy:
 *   V(e, e') = 0.5*kp*e^2 + 0.5*(e')^2,   V'(e, e') = -kv*(e')^2 <= 0
 */
function simulateLyapunov(
  kp: number,
  kv: number,
  e0: number,
  ed0: number,
  tMax = 8,
  dt = 0.02,
): LyapSample[] {
  const steps = Math.round(tMax / dt);
  const out: LyapSample[] = [];
  let e = e0;
  let ed = ed0;

  const f = (se: number, sed: number): [number, number] => [sed, -kv * sed - kp * se];

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const v = 0.5 * kp * e * e + 0.5 * ed * ed;
    const vdot = -kv * ed * ed;
    out.push({ t, e, ed, v, vdot });
    if (i === steps) break;

    const [k1e, k1d] = f(e, ed);
    const [k2e, k2d] = f(e + 0.5 * dt * k1e, ed + 0.5 * dt * k1d);
    const [k3e, k3d] = f(e + 0.5 * dt * k2e, ed + 0.5 * dt * k2d);
    const [k4e, k4d] = f(e + dt * k3e, ed + dt * k3d);
    e += (dt / 6) * (k1e + 2 * k2e + 2 * k3e + k4e);
    ed += (dt / 6) * (k1d + 2 * k2d + 2 * k3d + k4d);
  }
  return out;
}

const LYAP_PRESETS = [
  { id: 'spiral', label: '欠阻尼螺旋 (LaSalle 阶梯)', kp: 3.0, kv: 0.7, e0: 1.6, ed0: 0.4 },
  { id: 'crit', label: '临界阻尼直奔碗底', kp: 4.0, kv: 4.0, e0: 1.6, ed0: 0.0 },
  { id: 'orbit', label: '零阻尼永动轨道 (V̇≡0)', kp: 3.0, kv: 0.0, e0: 1.5, ed0: 0.0 },
] as const;

/**
 * Interactive Demo 2 (Chapter 8):
 * Lyapunov Energy Bowl V(e, edot) Phase Portrait & Energy Decay Lab
 */
export function LyapunovBowlDemo() {
  const [kp, setKp] = React.useState(3.0);
  const [kv, setKv] = React.useState(0.7);
  const [e0, setE0] = React.useState(1.6);
  const [ed0, setEd0] = React.useState(0.4);
  const [probeT, setProbeT] = React.useState(2.4);

  const samples = React.useMemo(
    () => simulateLyapunov(kp, kv, e0, ed0, 8, 0.02),
    [kp, kv, e0, ed0],
  );

  const probeIdx = Math.min(samples.length - 1, Math.max(0, Math.round(probeT / 0.02)));
  const cur = samples[probeIdx];
  const v0 = Math.max(0.05, samples[0].v);
  const maxAbsVdot = Math.max(0.25, ...samples.map((s) => Math.abs(s.vdot)));

  const hasDamping = kv > 1e-4;

  // Phase portrait SVG mapping (viewBox 0 0 460 226)
  // Center at (230, 113)
  const cx = 230;
  const cy = 113;
  // Auto-fit scale so initial energy ellipse stays comfortably inside
  const maxEAxis = Math.max(2.2, Math.sqrt((2 * v0) / kp) * 1.15);
  const maxEdAxis = Math.max(2.6, Math.sqrt(2 * v0) * 1.15);
  const scaleE = 185 / maxEAxis;
  const scaleEd = 88 / maxEdAxis;

  const toPhase = (eVal: number, edVal: number) => ({
    x: cx + eVal * scaleE,
    y: cy - edVal * scaleEd,
  });

  const fullTrailPath = React.useMemo(() => {
    return samples
      .map((s, idx) => {
        const pt = toPhase(s.e, s.ed);
        return `${idx === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');
  }, [samples, scaleE, scaleEd]);

  const activeTrailPath = React.useMemo(() => {
    return samples
      .slice(0, probeIdx + 1)
      .map((s, idx) => {
        const pt = toPhase(s.e, s.ed);
        return `${idx === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');
  }, [samples, probeIdx, scaleE, scaleEd]);

  const startPt = toPhase(samples[0].e, samples[0].ed);
  const curPt = toPhase(cur.e, cur.ed);

  // Energy time plot SVG (viewBox 0 0 460 144)
  // Top half: V(t) >= 0; Bottom half: Vdot(t) <= 0
  const ePadL = 44;
  const ePadR = 16;
  const eW = 460 - ePadL - ePadR;
  const zeroY = 84; // divider line: above is V(t) in [0, v0], below is Vdot(t) in [-maxAbsVdot, 0]
  const topH = 64;
  const botH = 40;
  const toEx = (t: number) => ePadL + (t / 8) * eW;
  const toVy = (v: number) => zeroY - (Math.min(v0, Math.max(0, v)) / v0) * topH;
  const toVdotY = (vd: number) => zeroY + (Math.min(maxAbsVdot, Math.abs(vd)) / maxAbsVdot) * botH;

  const vCurvePath = React.useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      pts.push(`${i === 0 ? 'M' : 'L'}${toEx(s.t).toFixed(1)},${toVy(s.v).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [samples, v0]);

  const vdotAreaPath = React.useMemo(() => {
    const pts: string[] = [`M${toEx(0).toFixed(1)},${zeroY}`];
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      pts.push(`L${toEx(s.t).toFixed(1)},${toVdotY(s.vdot).toFixed(1)}`);
    }
    pts.push(`L${toEx(8).toFixed(1)},${zeroY} Z`);
    return pts.join(' ');
  }, [samples, maxAbsVdot]);

  const vdotCurvePath = React.useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i];
      pts.push(`${i === 0 ? 'M' : 'L'}${toEx(s.t).toFixed(1)},${toVdotY(s.vdot).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [samples, maxAbsVdot]);

  const activePresetId = LYAP_PRESETS.find(
    (p) =>
      Math.abs(p.kp - kp) < 1e-6 &&
      Math.abs(p.kv - kv) < 1e-6 &&
      Math.abs(p.e0 - e0) < 1e-6 &&
      Math.abs(p.ed0 - ed0) < 1e-6,
  )?.id;

  return (
    <Breakout
      title="交互实验 · 李雅普诺夫能量碗 V(x) 与相平面螺旋收敛实验室"
      subtitle="拖动刚度 Kp、阻尼 Kv 与观察时刻 t，亲眼看见能量 V(e,ė) 穿过等高椭圆滑向碗底，以及 ė=0 处的 LaSalle 平坦台阶"
    >
      <div className="grid items-start gap-6 md:grid-cols-[315px_1fr]">
        {/* Left Controls */}
        <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              LYAPUNOV ENERGY LAB
            </span>
            <StatusBadge
              variant={hasDamping ? 'accent' : 'secondary'}
              className="font-mono text-[11px]"
            >
              {hasDamping ? '渐近稳定 · LaSalle' : '临界稳定 · V̇ ≡ 0'}
            </StatusBadge>
          </div>

          <div className="flex flex-col gap-2">
            {LYAP_PRESETS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <Button
                  key={preset.id}
                  size="sm"
                  material={active ? 'tinted' : 'clear'}
                  pull={false}
                  className={
                    active
                      ? 'h-8 justify-start bg-(--qi-accent) px-3 text-xs text-(--qi-on-accent)'
                      : 'h-8 justify-start px-3 text-xs'
                  }
                  onClick={() => {
                    setKp(preset.kp);
                    setKv(preset.kv);
                    setE0(preset.e0);
                    setEd0(preset.ed0);
                    setProbeT(2.4);
                  }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 border-t border-border pt-3">
            <Slider
              label={`弹簧刚度 Kp = ${kp.toFixed(1)}`}
              min={0.5}
              max={6.0}
              step={0.5}
              size="sm"
              showValue={false}
              value={kp}
              onChange={(v) => setKp(Number(v.toFixed(1)))}
            />
            <Slider
              label={`阻尼系数 Kv = ${kv.toFixed(1)}`}
              min={0.0}
              max={5.0}
              step={0.1}
              size="sm"
              showValue={false}
              value={kv}
              onChange={(v) => setKv(Number(v.toFixed(1)))}
            />
            <Slider
              label={`初始误差 e(0) = ${e0.toFixed(1)}`}
              min={-2.0}
              max={2.0}
              step={0.2}
              size="sm"
              showValue={false}
              value={e0}
              onChange={(v) => setE0(Number(v.toFixed(1)))}
            />
            <Slider
              label={`初始速度 ė(0) = ${ed0.toFixed(1)}`}
              min={-2.0}
              max={2.0}
              step={0.2}
              size="sm"
              showValue={false}
              value={ed0}
              onChange={(v) => setEd0(Number(v.toFixed(1)))}
            />
            <Slider
              label={`时间探针 t = ${probeT.toFixed(2)} s`}
              min={0.0}
              max={8.0}
              step={0.05}
              size="sm"
              showValue={false}
              value={probeT}
              onChange={(v) => setProbeT(Number(v.toFixed(2)))}
            />
          </div>

          {/* Live Readout Card */}
          <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
            <div className="flex justify-between">
              <span className="text-muted-foreground">状态 (e, ė)：</span>
              <span>
                ({cur.e.toFixed(2)}, {cur.ed.toFixed(2)})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">能量 V = ½Kp·e² + ½ė²：</span>
              <strong className="text-(--qi-k-chat)">{cur.v.toFixed(3)} ≥ 0</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">耗散 V̇ = −Kv·ė²：</span>
              <strong className={cur.vdot < -1e-4 ? 'text-(--qi-success)' : 'text-(--qi-k-tools)'}>
                {cur.vdot.toFixed(3)} ≤ 0
              </strong>
            </div>
            <p className="mt-1 border-t border-border pt-1.5 font-sans text-[11.5px] leading-relaxed text-(--qi-ink-2)">
              {hasDamping
                ? '每次轨线穿过横轴 (ė = 0) 时 V̇ 瞬间等于 0，但此时 e ≠ 0 会产生加速度 ë = −Kp·e 把弹珠拉回原点，这就是 LaSalle 不变集原理！'
                : 'Kv = 0 时 V̇ ≡ 0，能量守恒，弹珠永远沿着同一条等高椭圆循环（仅李雅普诺夫稳定，非渐近稳定）。'}
            </p>
          </div>
        </div>

        {/* Right Dual Visualization: Phase Portrait + Energy/Derivative Curves */}
        <div className="flex flex-col gap-3">
          {/* Plot 1: Phase Portrait with Concentric Energy Ellipses */}
          <div className="rounded-2xl bg-(--qi-wash)/60 p-3 ring-1 ring-inset ring-border">
            <div className="mb-1 flex items-center justify-between px-1 font-mono text-[11px] text-muted-foreground">
              <span>相平面 (e, ė) 与等能量椭圆 V(e, ė) = c</span>
              <span>虚线椭圆 = 能量碗等高线</span>
            </div>
            <svg
              viewBox="0 0 460 226"
              className="h-auto w-full"
              role="img"
              aria-label="李雅普诺夫相平面等能量椭圆与轨线螺旋收敛图"
            >
              {/* Axes */}
              <line
                x1={24}
                y1={cy}
                x2={436}
                y2={cy}
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />
              <line
                x1={cx}
                y1={14}
                x2={cx}
                y2={212}
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />

              {/* Concentric Constant-Energy Ellipses */}
              {[1.0, 0.55, 0.22, 0.06].map((frac, idx) => {
                const level = v0 * frac;
                const rx = Math.sqrt((2 * level) / kp) * scaleE;
                const ry = Math.sqrt(2 * level) * scaleEd;
                return (
                  <ellipse
                    key={idx}
                    cx={cx}
                    cy={cy}
                    rx={rx}
                    ry={ry}
                    fill={idx === 0 ? 'var(--qi-k-chat)' : 'none'}
                    fillOpacity={idx === 0 ? 0.04 : 0}
                    stroke="var(--qi-ink-4)"
                    strokeOpacity={0.55 - idx * 0.08}
                    strokeDasharray="4 4"
                    strokeWidth="1.1"
                  />
                );
              })}

              {/* Highlighted current V(t) ellipse */}
              {cur.v > 0.005 && (
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx={Math.sqrt((2 * cur.v) / kp) * scaleE}
                  ry={Math.sqrt(2 * cur.v) * scaleEd}
                  fill="none"
                  stroke="var(--qi-success)"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              )}

              {/* Full trajectory ghost */}
              <path
                d={fullTrailPath}
                fill="none"
                stroke="var(--qi-k-chat)"
                strokeOpacity="0.28"
                strokeWidth="1.8"
              />

              {/* Active trajectory up to probeT */}
              <path
                d={activeTrailPath}
                fill="none"
                stroke="var(--qi-k-chat)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Origin bowl bottom */}
              <circle cx={cx} cy={cy} r="4.5" fill="var(--qi-success)" />
              <text
                x={cx + 8}
                y={cy + 14}
                fontSize="10.5"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-success)"
              >
                碗底 (0, 0)
              </text>

              {/* Start marker */}
              <circle
                cx={startPt.x}
                cy={startPt.y}
                r="4"
                fill="var(--qi-card)"
                stroke="var(--qi-ink)"
                strokeWidth="1.8"
              />
              <text
                x={startPt.x + 7}
                y={startPt.y - 5}
                fontSize="10"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-ink-2)"
              >
                t=0
              </text>

              {/* Current marble marker */}
              <circle cx={curPt.x} cy={curPt.y} r="5.5" fill="var(--qi-k-tools)" />

              {/* Axis labels */}
              <text
                x={434}
                y={cy - 6}
                textAnchor="end"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-ink-2)"
              >
                位置误差 e
              </text>
              <text
                x={cx + 8}
                y={22}
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-ink-2)"
              >
                速度误差 ė
              </text>
            </svg>
          </div>

          {/* Plot 2: Synchronized V(t) >= 0 and Vdot(t) <= 0 */}
          <div className="rounded-2xl bg-(--qi-wash)/60 p-3 ring-1 ring-inset ring-border">
            <div className="mb-1 flex items-center justify-between px-1 font-mono text-[11px] text-muted-foreground">
              <span>能量衰减 V(t) ≥ 0（上）与耗散率 V̇(t) = −Kv·ė² ≤ 0（下）</span>
              <span className="tabular-nums">t ∈ [0, 8] s</span>
            </div>
            <svg
              viewBox="0 0 460 144"
              className="h-auto w-full"
              role="img"
              aria-label="李雅普诺夫能量V(t)单调递减曲线与能量导数Vdot(t)非正曲线"
            >
              {/* Zero line dividing V(t) >= 0 and Vdot(t) <= 0 */}
              <line
                x1={ePadL}
                y1={zeroY}
                x2={460 - ePadR}
                y2={zeroY}
                stroke="var(--qi-ink-3)"
                strokeWidth="1.2"
              />
              <line
                x1={ePadL}
                y1={16}
                x2={ePadL}
                y2={128}
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
              />

              {/* Vdot(t) <= 0 shaded area below zero line */}
              <path d={vdotAreaPath} fill="var(--qi-success)" fillOpacity="0.16" />
              <path
                d={vdotCurvePath}
                fill="none"
                stroke="var(--qi-success)"
                strokeWidth="2"
              />

              {/* V(t) >= 0 curve above zero line */}
              <path
                d={vCurvePath}
                fill="none"
                stroke="var(--qi-k-chat)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Vertical time probe line */}
              <line
                x1={toEx(probeT)}
                y1={16}
                x2={toEx(probeT)}
                y2={128}
                stroke="var(--qi-k-tools)"
                strokeDasharray="3 3"
                strokeWidth="1.4"
              />
              <circle cx={toEx(probeT)} cy={toVy(cur.v)} r="4" fill="var(--qi-k-tools)" />
              <circle cx={toEx(probeT)} cy={toVdotY(cur.vdot)} r="3.5" fill="var(--qi-success)" />

              {/* Left labels */}
              <text
                x={ePadL - 6}
                y={24}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-k-chat)"
              >
                V(t)
              </text>
              <text
                x={ePadL - 6}
                y={zeroY + 3.5}
                textAnchor="end"
                fontSize="10"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-muted)"
              >
                0
              </text>
              <text
                x={ePadL - 6}
                y={122}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fontFamily="var(--qi-font-mono)"
                fill="var(--qi-success)"
              >
                V̇(t)
              </text>

              {/* Time ticks */}
              {[0, 2, 4, 6, 8].map((tTick) => (
                <text
                  key={tTick}
                  x={toEx(tTick)}
                  y={140}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="var(--qi-font-mono)"
                  fill="var(--qi-muted)"
                >
                  {tTick}s
                </text>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
