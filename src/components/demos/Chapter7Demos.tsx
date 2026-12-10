import * as React from 'react';
import { RotateCw } from '@/registry/qi/lib/icons';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

const DEG2RAD = Math.PI / 180;

function formatSigned(v: number, digits = 2): string {
  const s = Math.abs(v) < 1e-4 ? '0.' + '0'.repeat(digits) : v.toFixed(digits);
  if (Math.abs(v) < 1e-4) return s;
  return v > 0 ? `+${s}` : s;
}

/**
 * Helper to draw a curved torque arc around a joint center in SVG coordinates
 * (note SVG Y points down, while math CCW positive torque rotates counter-clockwise on screen).
 */
function buildTorqueArcPath(cx: number, cy: number, radius: number, torque: number) {
  const mag = Math.min(1, Math.abs(torque) / 70);
  const sweepDeg = 35 + mag * 150;
  const startDeg = -35;
  const endDeg = torque >= 0 ? startDeg + sweepDeg : startDeg - sweepDeg;

  const toPt = (deg: number) => {
    const r = deg * DEG2RAD;
    return { x: cx + radius * Math.cos(r), y: cy - radius * Math.sin(r) };
  };

  const p0 = toPt(startDeg);
  const p1 = toPt(endDeg);
  const largeArc = sweepDeg > 180 ? 1 : 0;
  // In SVG screen coords (Y down), CCW math rotation corresponds to sweep-flag = 0
  const sweepFlag = torque >= 0 ? 0 : 1;

  // Arrowhead tangent at endDeg
  const tangentAngle = (endDeg + (torque >= 0 ? 90 : -90)) * DEG2RAD;
  const headLen = 6.5;
  const a1 = {
    x: p1.x - headLen * Math.cos(tangentAngle - 0.55),
    y: p1.y + headLen * Math.sin(tangentAngle - 0.55),
  };
  const a2 = {
    x: p1.x - headLen * Math.cos(tangentAngle + 0.55),
    y: p1.y + headLen * Math.sin(tangentAngle + 0.55),
  };

  const arcD = `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A ${radius} ${radius} 0 ${largeArc} ${sweepFlag} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  const headD = `M ${a1.x.toFixed(1)} ${a1.y.toFixed(1)} L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L ${a2.x.toFixed(1)} ${a2.y.toFixed(1)}`;
  return { arcD, headD };
}

/**
 * Interactive Demo 1 (Chapter 7):
 * Virtual Work Statics Explorer: tau = J^T F for a Planar 2R Arm
 */
export function VirtualWorkStaticsDemo() {
  const l1 = 1.0;
  const l2 = 1.0;

  const [t1Deg, setT1Deg] = React.useState(30);
  const [t2Deg, setT2Deg] = React.useState(30);
  const [fx, setFx] = React.useState(0);
  const [fy, setFy] = React.useState(50);

  const t1 = t1Deg * DEG2RAD;
  const t2 = t2Deg * DEG2RAD;
  const t12 = t1 + t2;

  const elbowX = l1 * Math.cos(t1);
  const elbowY = l1 * Math.sin(t1);
  const tipX = elbowX + l2 * Math.cos(t12);
  const tipY = elbowY + l2 * Math.sin(t12);

  // J = [[-l1 s1 - l2 s12, -l2 s12], [l1 c1 + l2 c12, l2 c12]]
  const j11 = -l1 * Math.sin(t1) - l2 * Math.sin(t12);
  const j12 = -l2 * Math.sin(t12);
  const j21 = l1 * Math.cos(t1) + l2 * Math.cos(t12);
  const j22 = l2 * Math.cos(t12);

  // tau = J^T F
  const tau1 = j11 * fx + j21 * fy;
  const tau2 = j12 * fx + j22 * fy;
  const detJ = l1 * l2 * Math.sin(t2);
  const forceMag = Math.hypot(fx, fy);

  // SVG coords
  const cx = 185;
  const cy = 205;
  const sc = 76;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });
  const elbowSvg = toSvg(elbowX, elbowY);
  const tipSvg = toSvg(tipX, tipY);

  // Force arrow scaled neatly (60 N -> 66 px)
  const fScale = 1.1;
  const fEnd = { sx: tipSvg.sx + fx * fScale, sy: tipSvg.sy - fy * fScale };
  const fAngle = Math.atan2(-(fEnd.sy - tipSvg.sy), fEnd.sx - tipSvg.sx);
  const fh = 8;
  const fHead1 = {
    x: fEnd.sx - fh * Math.cos(fAngle - 0.45),
    y: fEnd.sy + fh * Math.sin(fAngle - 0.45),
  };
  const fHead2 = {
    x: fEnd.sx - fh * Math.cos(fAngle + 0.45),
    y: fEnd.sy + fh * Math.sin(fAngle + 0.45),
  };

  const arc1 = Math.abs(tau1) > 0.3 ? buildTorqueArcPath(cx, cy, 24, tau1) : null;
  const arc2 = Math.abs(tau2) > 0.3 ? buildTorqueArcPath(elbowSvg.sx, elbowSvg.sy, 20, tau2) : null;

  const presets = [
    { label: '例题：托举 50N (30°,30°)', t1: 30, t2: 30, fx: 0, fy: 50 },
    { label: '斜向推力 (−20, 50)N', t1: 30, t2: 30, fx: -20, fy: 50 },
    { label: '奇异拉直承轴力 (τ=0!)', t1: 0, t2: 0, fx: 50, fy: 0 },
    { label: '高举悬停 (90°, 0°)', t1: 90, t2: 0, fx: 0, fy: 50 },
  ];

  return (
    <Breakout
      title="交互实验 1 · 虚功原理与静力学 τ = JᵀF 扭矩实时实验室"
      subtitle="拖动关节角 θ₁, θ₂ 与末端对外施力 F = (Fₓ, Fᵧ)，直观看到力臂如何通过雅可比转置映射到关节力矩"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <Button
              key={p.label}
              size="sm"
              material="clear"
              pull={false}
              className="h-7 px-2.5 text-xs"
              onClick={() => {
                setT1Deg(p.t1);
                setT2Deg(p.t2);
                setFx(p.fx);
                setFy(p.fy);
              }}
            >
              {p.label}
            </Button>
          ))}
        </div>

        <div className="grid items-center gap-6 md:grid-cols-[315px_1fr]">
          {/* Controls + Matrix Readout */}
          <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                L₁ = L₂ = 1.0 m · STATICS
              </span>
              <StatusBadge variant={Math.abs(detJ) < 0.05 ? 'secondary' : 'accent'} className="font-mono text-[11px]">
                {Math.abs(detJ) < 0.05 ? '奇异位姿 · Jᵀ 仍有限!' : '非奇异位姿'}
              </StatusBadge>
            </div>

            <Slider
              label={`关节角 θ₁ = ${t1Deg}°`}
              min={-60}
              max={150}
              step={5}
              size="sm"
              showValue={false}
              value={t1Deg}
              onChange={(v) => setT1Deg(Math.round(v))}
            />
            <Slider
              label={`关节角 θ₂ = ${t2Deg}°`}
              min={-150}
              max={150}
              step={5}
              size="sm"
              showValue={false}
              value={t2Deg}
              onChange={(v) => setT2Deg(Math.round(v))}
            />
            <Slider
              label={`末端施力 Fₓ = ${fx} N`}
              min={-60}
              max={60}
              step={5}
              size="sm"
              showValue={false}
              value={fx}
              onChange={(v) => setFx(Math.round(v))}
            />
            <Slider
              label={`末端施力 Fᵧ = ${fy} N`}
              min={-60}
              max={60}
              step={5}
              size="sm"
              showValue={false}
              value={fy}
              onChange={(v) => setFy(Math.round(v))}
            />

            {/* Live J^T F matrix multiplication */}
            <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11px] shade-1 tabular-nums">
              <div className="text-muted-foreground">实时矩阵乘法 τ = Jᵀ(q) · F：</div>
              <div className="flex items-center justify-between gap-2 text-foreground">
                <div className="flex flex-col">
                  <span>[{formatSigned(j11, 2)}, {formatSigned(j21, 2)}]</span>
                  <span>[{formatSigned(j12, 2)}, {formatSigned(j22, 2)}]</span>
                </div>
                <span className="text-muted-foreground">×</span>
                <div className="flex flex-col">
                  <span>[{fx}]</span>
                  <span>[{fy}]</span>
                </div>
                <span className="text-muted-foreground">=</span>
                <div className="flex flex-col font-semibold">
                  <span className="text-(--qi-k-chat)">{formatSigned(tau1, 2)} N·m</span>
                  <span className="text-(--qi-k-tools)">{formatSigned(tau2, 2)} N·m</span>
                </div>
              </div>
              <div className="mt-1 border-t border-border pt-1.5 text-[10.5px] text-muted-foreground">
                正号 (+) = 逆时针力矩 · 负号 (−) = 顺时针力矩
              </div>
            </div>
          </div>

          {/* SVG Visualization */}
          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
            <svg viewBox="0 0 400 320" className="h-auto w-full max-w-[420px]" role="img" aria-label="2R 机械臂虚功静力学力与关节力矩示意图">
              {/* Ground & axes */}
              <line x1="24" y1={cy} x2="376" y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1" />
              <line x1={cx} y1="18" x2={cx} y2="296" stroke="var(--qi-line-strong)" strokeWidth="1" />
              <text x="366" y={cy - 6} fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                X
              </text>
              <text x={cx + 6} y="28" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                Y
              </text>

              {/* Lever arm dashed vertical projections when Fy != 0 */}
              {Math.abs(fy) > 0 && (
                <line
                  x1={tipSvg.sx}
                  y1={cy}
                  x2={tipSvg.sx}
                  y2={tipSvg.sy}
                  stroke="var(--qi-ink-4)"
                  strokeOpacity="0.4"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
              )}

              {/* Robot Links */}
              <line
                x1={cx}
                y1={cy}
                x2={elbowSvg.sx}
                y2={elbowSvg.sy}
                stroke="var(--qi-ink)"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <line
                x1={elbowSvg.sx}
                y1={elbowSvg.sy}
                x2={tipSvg.sx}
                y2={tipSvg.sy}
                stroke="var(--qi-ink-3)"
                strokeWidth="5.5"
                strokeLinecap="round"
              />

              {/* Torque Arc at Joint 1 */}
              {arc1 && (
                <g>
                  <path d={arc1.arcD} fill="none" stroke="var(--qi-k-chat)" strokeWidth="2.6" strokeLinecap="round" />
                  <path d={arc1.headD} fill="none" stroke="var(--qi-k-chat)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}

              {/* Torque Arc at Joint 2 */}
              {arc2 && (
                <g>
                  <path d={arc2.arcD} fill="none" stroke="var(--qi-k-tools)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d={arc2.headD} fill="none" stroke="var(--qi-k-tools)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}

              {/* Force Vector F at Tip */}
              {forceMag > 0 && (
                <g>
                  <line
                    x1={tipSvg.sx}
                    y1={tipSvg.sy}
                    x2={fEnd.sx}
                    y2={fEnd.sy}
                    stroke="var(--qi-success)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${fHead1.x.toFixed(1)} ${fHead1.y.toFixed(1)} L ${fEnd.sx.toFixed(1)} ${fEnd.sy.toFixed(1)} L ${fHead2.x.toFixed(1)} ${fHead2.y.toFixed(1)}`}
                    fill="none"
                    stroke="var(--qi-success)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text
                    x={fEnd.sx + 7}
                    y={fEnd.sy - 4}
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="var(--qi-font-mono)"
                    fill="var(--qi-success)"
                  >
                    F ({fx}, {fy})N
                  </text>
                </g>
              )}

              {/* Joint Pins */}
              <circle cx={cx} cy={cy} r="6.5" fill="var(--qi-card)" stroke="var(--qi-k-chat)" strokeWidth="2.5" />
              <circle cx={elbowSvg.sx} cy={elbowSvg.sy} r="5.5" fill="var(--qi-card)" stroke="var(--qi-k-tools)" strokeWidth="2.5" />
              <circle cx={tipSvg.sx} cy={tipSvg.sy} r="4.5" fill="var(--qi-success)" />

              {/* Joint Torque Labels */}
              <text x={cx - 42} y={cy + 38} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-chat)">
                τ₁ = {formatSigned(tau1, 1)} N·m
              </text>
              <text x={elbowSvg.sx + 12} y={elbowSvg.sy + 26} fontSize="11" fontWeight="600" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">
                τ₂ = {formatSigned(tau2, 1)} N·m
              </text>
              <text x="16" y="308" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
                绿箭 = 末端施力 F · 蓝弧 = 底座所需力矩 τ₁ · 橙弧 = 肘关节所需力矩 τ₂
              </text>
            </svg>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

/**
 * Interactive Demo 2 (Chapter 7):
 * Real-Time 2R Manipulator Dynamics Breakdown: M(q)ddq + C(q,dq)dq + G(q) = tau
 */
export function TwoLinkDynamicsDemo() {
  // Match clean textbook parameters: m1=2 kg, m2=1 kg, l1=1 m, l2=1 m, g=10 m/s^2
  const m1 = 2.0;
  const m2 = 1.0;
  const l1 = 1.0;
  const l2 = 1.0;
  const g = 10.0;

  const [q1Deg, setQ1Deg] = React.useState(0);
  const [q2Deg, setQ2Deg] = React.useState(90);
  const [dq1, setDq1] = React.useState(1.0);
  const [dq2, setDq2] = React.useState(1.0);
  const [ddq1, setDdq1] = React.useState(2.0);
  const [ddq2, setDdq2] = React.useState(0.0);

  const q1 = q1Deg * DEG2RAD;
  const q2 = q2Deg * DEG2RAD;
  const c1 = Math.cos(q1);
  const c2 = Math.cos(q2);
  const s2 = Math.sin(q2);
  const c12 = Math.cos(q1 + q2);

  // Inertia Matrix M(q)
  const M11 = (m1 + m2) * l1 * l1 + m2 * l2 * l2 + 2 * m2 * l1 * l2 * c2;
  const M12 = m2 * l2 * l2 + m2 * l1 * l2 * c2;
  const M22 = m2 * l2 * l2;
  const detM = M11 * M22 - M12 * M12;

  // Inertia Torques M(q)*ddq
  const tauIn1 = M11 * ddq1 + M12 * ddq2;
  const tauIn2 = M12 * ddq1 + M22 * ddq2;

  // Coriolis & Centrifugal Matrix C(q, dq) (Christoffel construction -> Mdot - 2C skew-symmetric)
  const h = -m2 * l1 * l2 * s2;
  const C11 = h * dq2;
  const C12 = h * (dq1 + dq2);
  const C21 = -h * dq1;
  const C22 = 0;

  const tauCor1 = C11 * dq1 + C12 * dq2;
  const tauCor2 = C21 * dq1 + C22 * dq2;

  // Gravity Vector G(q)
  const tauG1 = (m1 + m2) * g * l1 * c1 + m2 * g * l2 * c12;
  const tauG2 = m2 * g * l2 * c12;

  // Total required motor torques
  const tau1 = tauIn1 + tauCor1 + tauG1;
  const tau2 = tauIn2 + tauCor2 + tauG2;

  // Skew-symmetry live verification: N = Mdot - 2C
  const Mdot11 = -2 * m2 * l1 * l2 * s2 * dq2;
  const Mdot12 = -m2 * l1 * l2 * s2 * dq2;
  const N11 = Mdot11 - 2 * C11;
  const N12 = Mdot12 - 2 * C12;
  const N21 = Mdot12 - 2 * C21;
  const N22 = 0 - 2 * C22;
  const skewResid = Math.abs(N11) + Math.abs(N22) + Math.abs(N12 + N21);

  // Small posture preview SVG
  const cx = 110;
  const cy = 92;
  const sc = 36;
  const j1x = cx + l1 * Math.cos(q1) * sc;
  const j1y = cy - l1 * Math.sin(q1) * sc;
  const j2x = j1x + l2 * Math.cos(q1 + q2) * sc;
  const j2y = j1y - l2 * Math.sin(q1 + q2) * sc;

  const presets = [
    { label: '整数验算态', q1: 0, q2: 90, dq1: 1, dq2: 1, ddq1: 2, ddq2: 0 },
    { label: '静态平举（纯重力最大）', q1: 0, q2: 0, dq1: 0, dq2: 0, ddq1: 0, ddq2: 0 },
    { label: '高速甩臂（看离心力）', q1: 90, q2: 90, dq1: 3, dq2: 0, ddq1: 0, ddq2: 0 },
    { label: '伸直加速（高惯量 M₁₁=6）', q1: 90, q2: 0, dq1: 0, dq2: 0, ddq1: 3, ddq2: 0 },
    { label: '折叠加速（低惯量 M₁₁=2）', q1: 90, q2: 180, dq1: 0, dq2: 0, ddq1: 3, ddq2: 0 },
  ];

  const renderBarRow = (label: string, val: number, maxVal: number, colorVar: string) => {
    const pct = Math.min(100, (Math.abs(val) / maxVal) * 100);
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
          <span className="text-muted-foreground">{label}</span>
          <span className="font-semibold text-foreground">{formatSigned(val, 2)} N·m</span>
        </div>
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-foreground/10">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{ width: `${pct}%`, backgroundColor: colorVar }}
          />
        </div>
      </div>
    );
  };

  return (
    <Breakout
      title="交互实验 2 · 2R 机械臂动力学 M(q)q̈ + C(q,q̇)q̇ + G(q) = τ 实时拆解器"
      subtitle="固定 m₁=2kg, m₂=1kg, l₁=l₂=1m, g=10m/s² · 自由切换姿态、速度与加速度，透视三大物理力矩来源"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <Button
                key={p.label}
                size="sm"
                material="clear"
                pull={false}
                className="h-7 px-2.5 text-xs"
                onClick={() => {
                  setQ1Deg(p.q1);
                  setQ2Deg(p.q2);
                  setDq1(p.dq1);
                  setDq2(p.dq2);
                  setDdq1(p.ddq1);
                  setDdq2(p.ddq2);
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>
          <Button
            size="sm"
            material="clear"
            pull={false}
            icon={<RotateCw className="size-3.5" aria-hidden="true" />}
            iconPosition="start"
            onClick={() => {
              setQ1Deg(0);
              setQ2Deg(90);
              setDq1(1);
              setDq2(1);
              setDdq1(2);
              setDdq2(0);
            }}
          >
            重置默认
          </Button>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-[315px_1fr]">
          {/* Sliders Column */}
          <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              JOINT STATE (q, q̇, q̈)
            </span>

            <Slider
              label={`姿态 θ₁ = ${q1Deg}°`}
              min={-90}
              max={180}
              step={5}
              size="sm"
              showValue={false}
              value={q1Deg}
              onChange={(v) => setQ1Deg(Math.round(v))}
            />
            <Slider
              label={`姿态 θ₂ = ${q2Deg}°`}
              min={-150}
              max={180}
              step={5}
              size="sm"
              showValue={false}
              value={q2Deg}
              onChange={(v) => setQ2Deg(Math.round(v))}
            />

            <div className="border-t border-border pt-2" />
            <Slider
              label={`角速度 θ̇₁ = ${dq1.toFixed(1)} rad/s`}
              min={-4}
              max={4}
              step={0.2}
              size="sm"
              showValue={false}
              value={Number(dq1.toFixed(1))}
              onChange={(v) => setDq1(Number(v.toFixed(1)))}
            />
            <Slider
              label={`角速度 θ̇₂ = ${dq2.toFixed(1)} rad/s`}
              min={-4}
              max={4}
              step={0.2}
              size="sm"
              showValue={false}
              value={Number(dq2.toFixed(1))}
              onChange={(v) => setDq2(Number(v.toFixed(1)))}
            />

            <div className="border-t border-border pt-2" />
            <Slider
              label={`角加速度 θ̈₁ = ${ddq1.toFixed(1)} rad/s²`}
              min={-5}
              max={5}
              step={0.5}
              size="sm"
              showValue={false}
              value={Number(ddq1.toFixed(1))}
              onChange={(v) => setDdq1(Number(v.toFixed(1)))}
            />
            <Slider
              label={`角加速度 θ̈₂ = ${ddq2.toFixed(1)} rad/s²`}
              min={-5}
              max={5}
              step={0.5}
              size="sm"
              showValue={false}
              value={Number(ddq2.toFixed(1))}
              onChange={(v) => setDdq2(Number(v.toFixed(1)))}
            />
          </div>

          {/* Right: Breakdown Charts + Matrix Card + Posture Mini-SVG */}
          <div className="flex flex-col gap-3.5">
            {/* Top Row: Mini Posture SVG + Inertia Matrix Property Card */}
            <div className="grid gap-3 sm:grid-cols-[220px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-2xl bg-(--qi-wash)/60 p-2.5 ring-1 ring-inset ring-border">
                <svg viewBox="0 0 220 175" className="h-auto w-full max-w-[210px]" role="img" aria-label="2R 机械臂实时位姿预览">
                  <line x1="16" y1={cy} x2="204" y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1" />
                  <line x1={cx} y1="14" x2={cx} y2="162" stroke="var(--qi-line-strong)" strokeWidth="1" />
                  {/* Gravity arrow */}
                  <line x1="194" y1="22" x2="194" y2="48" stroke="var(--qi-success)" strokeWidth="1.8" />
                  <path d="M 190 42 L 194 49 L 198 42" fill="none" stroke="var(--qi-success)" strokeWidth="1.6" />
                  <text x="182" y="37" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">
                    g
                  </text>
                  {/* Arm */}
                  <line x1={cx} y1={cy} x2={j1x} y2={j1y} stroke="var(--qi-k-chat)" strokeWidth="5" strokeLinecap="round" />
                  <line x1={j1x} y1={j1y} x2={j2x} y2={j2y} stroke="var(--qi-ink)" strokeWidth="4" strokeLinecap="round" />
                  <circle cx={cx} cy={cy} r="4.5" fill="var(--qi-card)" stroke="var(--qi-ink)" strokeWidth="2" />
                  <circle cx={j1x} cy={j1y} r="6.5" fill="var(--qi-k-chat)" />
                  <circle cx={j2x} cy={j2y} r="5.5" fill="var(--qi-k-tools)" />
                  <text x="12" y="166" fontSize="10" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                    m₁=2kg (蓝) · m₂=1kg (橙)
                  </text>
                </svg>
              </div>

              <div className="flex flex-col justify-between gap-2 rounded-2xl bg-(--qi-wash) p-3.5 font-mono text-[11px] ring-1 ring-inset ring-border tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">惯性矩阵 M(q)（对称正定）</span>
                  <StatusBadge variant="accent" className="font-mono text-[10px]">
                    det(M) = {detM.toFixed(2)} &gt; 0
                  </StatusBadge>
                </div>
                <div className="rounded-xl bg-card px-3 py-2 text-foreground shade-1">
                  <div>[{M11.toFixed(2)},  {M12.toFixed(2)}]</div>
                  <div>[{M12.toFixed(2)},  {M22.toFixed(2)}]</div>
                </div>
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="text-muted-foreground">反对称检验 ‖(Ṁ−2C)+(Ṁ−2C)ᵀ‖</span>
                  <span className="font-semibold text-(--qi-success)">{skewResid.toFixed(4)} ✓</span>
                </div>
              </div>
            </div>

            {/* Joint 1 Breakdown */}
            <div className="flex flex-col gap-2.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <div className="flex items-center justify-between">
                <span className="text-small font-semibold text-foreground">
                  关节 1（肩部底座）所需总力矩 τ₁
                </span>
                <StatusBadge variant="default" className="font-mono text-xs font-semibold tabular-nums">
                  τ₁ = {formatSigned(tau1, 2)} N·m
                </StatusBadge>
              </div>
              {renderBarRow('① 惯性力矩 (M·q̈)₁', tauIn1, 45, 'var(--qi-k-chat)')}
              {renderBarRow('② 科氏 & 离心力矩 (C·q̇)₁', tauCor1, 45, 'var(--qi-k-tools)')}
              {renderBarRow('③ 重力补偿力矩 G₁', tauG1, 45, 'var(--qi-success)')}
            </div>

            {/* Joint 2 Breakdown */}
            <div className="flex flex-col gap-2.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
              <div className="flex items-center justify-between">
                <span className="text-small font-semibold text-foreground">
                  关节 2（肘部电机）所需总力矩 τ₂
                </span>
                <StatusBadge variant="default" className="font-mono text-xs font-semibold tabular-nums">
                  τ₂ = {formatSigned(tau2, 2)} N·m
                </StatusBadge>
              </div>
              {renderBarRow('① 惯性力矩 (M·q̈)₂', tauIn2, 25, 'var(--qi-k-chat)')}
              {renderBarRow('② 离心力矩 m₂l₁l₂s₂θ̇₁²', tauCor2, 25, 'var(--qi-k-tools)')}
              {renderBarRow('③ 重力补偿力矩 G₂', tauG2, 25, 'var(--qi-success)')}
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
