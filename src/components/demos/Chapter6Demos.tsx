import * as React from 'react';
import { Play, RotateCw, SkipForward } from '@/registry/qi/lib/icons';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';

const RAD2DEG = 180 / Math.PI;
const DEG2RAD = Math.PI / 180;

function formatDeg(rad: number): string {
  const deg = rad * RAD2DEG;
  return `${deg >= 0 ? '+' : ''}${deg.toFixed(1)}°`;
}

/**
 * Interactive Demo 1 (Chapter 6):
 * Planar 2R Analytical Inverse Kinematics, Workspace Annulus & Singularity Alarm
 */
export function Planar2RIkDemo() {
  const L1 = 1.4;
  const L2 = 0.9;
  const rMin = Math.abs(L1 - L2); // 0.5
  const rMax = L1 + L2; // 2.3

  const [xd, setXd] = React.useState(1.25);
  const [yd, setYd] = React.useState(1.1);
  const [branch, setBranch] = React.useState<'down' | 'up' | 'both'>('both');

  const r = Math.hypot(xd, yd);
  const rawC2 = (xd * xd + yd * yd - L1 * L1 - L2 * L2) / (2 * L1 * L2);
  const reachable = Math.abs(rawC2) <= 1.0001;
  const clampedC2 = Math.max(-1, Math.min(1, rawC2));
  const absS2 = Math.sqrt(Math.max(0, 1 - clampedC2 * clampedC2));

  const solveBranch = (sign: 1 | -1) => {
    const s2 = sign * absS2;
    const t2 = Math.atan2(s2, clampedC2);
    const k1 = L1 + L2 * clampedC2;
    const k2 = L2 * s2;
    const t1 = Math.atan2(yd, xd) - Math.atan2(k2, k1);
    const elbowX = L1 * Math.cos(t1);
    const elbowY = L1 * Math.sin(t1);
    const tipX = elbowX + L2 * Math.cos(t1 + t2);
    const tipY = elbowY + L2 * Math.sin(t1 + t2);
    const detJ = L1 * L2 * Math.sin(t2);
    return { t1, t2, elbowX, elbowY, tipX, tipY, detJ };
  };

  const downSol = solveBranch(1);
  const upSol = solveBranch(-1);
  const primary = branch === 'up' ? upSol : downSol;
  const nearSingular = reachable && Math.abs(primary.detJ) < 0.22;

  // SVG coordinate transform (center at (200, 170), scale = 58 px/unit)
  const cx = 200;
  const cy = 165;
  const sc = 56;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });

  const targetSvg = toSvg(xd, yd);
  const primaryElbowSvg = toSvg(primary.elbowX, primary.elbowY);
  const primaryTipSvg = toSvg(primary.tipX, primary.tipY);
  const ghostSol = branch === 'up' ? downSol : upSol;
  const ghostElbowSvg = toSvg(ghostSol.elbowX, ghostSol.elbowY);
  const ghostTipSvg = toSvg(ghostSol.tipX, ghostSol.tipY);

  const presets: { label: string; x: number; y: number }[] = [
    { label: '标准双解', x: 1.25, y: 1.1 },
    { label: '第二象限 (检验 atan2)', x: -1.1, y: 1.3 },
    { label: '外边界奇异 (θ₂≈0°)', x: 2.28, y: 0.2 },
    { label: '内边界奇异 (θ₂≈180°)', x: 0.45, y: 0.25 },
    { label: '超出工作空间 (无解)', x: 2.1, y: 1.5 },
  ];

  return (
    <Breakout
      title="交互实验 1 · 2R 解析逆运动学、可达圆环与奇异边界实验室"
      subtitle="拖动目标点 (x_d, y_d) 实时观察 Elbow-Down / Elbow-Up 双解、cos θ₂ 越界判定与 det(J) 奇异警报"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<'down' | 'up' | 'both'>
            aria-label="选择构型显示"
            size="sm"
            value={branch}
            onValueChange={setBranch}
            options={[
              { value: 'both', label: '双解同框叠影' },
              { value: 'down', label: 'Elbow-Down (θ₂ > 0)' },
              { value: 'up', label: 'Elbow-Up (θ₂ < 0)' },
            ]}
          />
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <Button
                key={p.label}
                size="sm"
                material="clear"
                pull={false}
                className="h-7 px-2.5 text-xs"
                onClick={() => {
                  setXd(p.x);
                  setYd(p.y);
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-6 md:grid-cols-[310px_1fr]">
          {/* Controls & Live Readout */}
          <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                L₁ = {L1.toFixed(1)}, L₂ = {L2.toFixed(1)}
              </span>
              {!reachable ? (
                <StatusBadge variant="destructive" className="font-mono text-[11px]">
                  无解 · |cos θ₂| &gt; 1
                </StatusBadge>
              ) : nearSingular ? (
                <StatusBadge variant="destructive" className="font-mono text-[11px]">
                  奇异警报 · det(J) ≈ 0
                </StatusBadge>
              ) : (
                <StatusBadge variant="accent" className="font-mono text-[11px]">
                  可达 · 存在两组解析解
                </StatusBadge>
              )}
            </div>

            <Slider
              label={`目标横坐标 x_d = ${xd.toFixed(2)}`}
              min={-2.5}
              max={2.5}
              step={0.05}
              size="sm"
              showValue={false}
              value={Number(xd.toFixed(2))}
              onChange={(v) => setXd(Number(v.toFixed(2)))}
            />
            <Slider
              label={`目标纵坐标 y_d = ${yd.toFixed(2)}`}
              min={-2.5}
              max={2.5}
              step={0.05}
              size="sm"
              showValue={false}
              value={Number(yd.toFixed(2))}
              onChange={(v) => setYd(Number(v.toFixed(2)))}
            />

            <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11.5px] shade-1 tabular-nums">
              <div className="flex justify-between">
                <span className="text-muted-foreground">目标半径 r = √(x²+y²)</span>
                <span className={!reachable ? 'font-semibold text-(--qi-danger)' : 'text-foreground'}>
                  {r.toFixed(2)} ∈ [{rMin.toFixed(1)}, {rMax.toFixed(1)}]
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">cos θ₂ = (r²−L₁²−L₂²)/(2L₁L₂)</span>
                <span className={!reachable ? 'font-semibold text-(--qi-danger)' : 'text-foreground'}>
                  {rawC2.toFixed(3)}
                </span>
              </div>
              <div className="my-1 border-t border-border" />
              {reachable ? (
                <>
                  <div className="flex justify-between text-(--qi-k-chat)">
                    <span>Elbow-Down (s₂ ≥ 0)</span>
                    <span>
                      ({formatDeg(downSol.t1)}, {formatDeg(downSol.t2)})
                    </span>
                  </div>
                  <div className="flex justify-between text-(--qi-k-tools)">
                    <span>Elbow-Up (s₂ ≤ 0)</span>
                    <span>
                      ({formatDeg(upSol.t1)}, {formatDeg(upSol.t2)})
                    </span>
                  </div>
                  <div className="my-1 border-t border-border" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">det(J) = L₁L₂ sin θ₂</span>
                    <span
                      className={
                        nearSingular
                          ? 'font-semibold text-(--qi-danger)'
                          : 'font-semibold text-(--qi-success)'
                      }
                    >
                      {primary.detJ.toFixed(3)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-(--qi-danger)">
                  {r > rMax
                    ? `目标太远（r > L₁+L₂=${rMax.toFixed(1)}），机械臂拉直也够不到！`
                    : `目标落入内死区（r < |L₁−L₂|=${rMin.toFixed(1)}），机械臂折叠后也回缩不到！`}
                </div>
              )}
            </div>
          </div>

          {/* SVG Visualizer */}
          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
            <svg viewBox="0 0 400 330" className="h-auto w-full max-w-[420px]" role="img" aria-label="2R 机械臂解析逆运动学与可达工作空间图">
              {/* Outer reachable circle */}
              <circle
                cx={cx}
                cy={cy}
                r={rMax * sc}
                fill="var(--qi-k-chat)"
                fillOpacity="0.06"
                stroke="var(--qi-line-strong)"
                strokeWidth="1.4"
                strokeDasharray="5 4"
              />
              {/* Inner unreachable dead-zone circle */}
              <circle
                cx={cx}
                cy={cy}
                r={rMin * sc}
                fill="var(--qi-wash)"
                stroke="var(--qi-line-strong)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {/* Axes */}
              <line x1="26" y1={cy} x2="374" y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1" />
              <line x1={cx} y1="18" x2={cx} y2="312" stroke="var(--qi-line-strong)" strokeWidth="1" />
              <text x="364" y={cy - 6} fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                X
              </text>
              <text x={cx + 7} y="28" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                Y
              </text>

              {/* Radial line from origin to target */}
              <line
                x1={cx}
                y1={cy}
                x2={targetSvg.sx}
                y2={targetSvg.sy}
                stroke={reachable ? 'var(--qi-ink-4)' : 'var(--qi-danger)'}
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {/* Ghost branch when showing both */}
              {reachable && branch === 'both' && (
                <g opacity="0.55">
                  <line
                    x1={cx}
                    y1={cy}
                    x2={ghostElbowSvg.sx}
                    y2={ghostElbowSvg.sy}
                    stroke="var(--qi-k-tools)"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />
                  <line
                    x1={ghostElbowSvg.sx}
                    y1={ghostElbowSvg.sy}
                    x2={ghostTipSvg.sx}
                    y2={ghostTipSvg.sy}
                    stroke="var(--qi-k-tools)"
                    strokeWidth="3.5"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />
                  <circle cx={ghostElbowSvg.sx} cy={ghostElbowSvg.sy} r="4.5" fill="var(--qi-card)" stroke="var(--qi-k-tools)" strokeWidth="2" />
                </g>
              )}

              {/* Primary branch (when unreachable, show clamped fully-stretched/folded best effort ghost) */}
              <g opacity={reachable ? 1 : 0.35}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={primaryElbowSvg.sx}
                  y2={primaryElbowSvg.sy}
                  stroke={nearSingular ? 'var(--qi-danger)' : branch === 'up' ? 'var(--qi-k-tools)' : 'var(--qi-k-chat)'}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1={primaryElbowSvg.sx}
                  y1={primaryElbowSvg.sy}
                  x2={primaryTipSvg.sx}
                  y2={primaryTipSvg.sy}
                  stroke={nearSingular ? 'var(--qi-danger)' : 'var(--qi-ink)'}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Base joint */}
                <circle cx={cx} cy={cy} r="6.5" fill="var(--qi-card)" stroke="var(--qi-ink)" strokeWidth="2.4" />
                {/* Elbow joint */}
                <circle
                  cx={primaryElbowSvg.sx}
                  cy={primaryElbowSvg.sy}
                  r="5.5"
                  fill="var(--qi-card)"
                  stroke={nearSingular ? 'var(--qi-danger)' : 'var(--qi-ink)'}
                  strokeWidth="2.2"
                />
                {/* End-effector */}
                <circle cx={primaryTipSvg.sx} cy={primaryTipSvg.sy} r="4.5" fill="var(--qi-ink)" />
              </g>

              {/* Target crosshair */}
              <g transform={`translate(${targetSvg.sx}, ${targetSvg.sy})`}>
                <circle
                  r="8"
                  fill="none"
                  stroke={reachable ? 'var(--qi-success)' : 'var(--qi-danger)'}
                  strokeWidth="1.8"
                />
                <line x1="-11" y1="0" x2="11" y2="0" stroke={reachable ? 'var(--qi-success)' : 'var(--qi-danger)'} strokeWidth="1.4" />
                <line x1="0" y1="-11" x2="0" y2="11" stroke={reachable ? 'var(--qi-success)' : 'var(--qi-danger)'} strokeWidth="1.4" />
              </g>

              {/* Legend text */}
              <text x="16" y="24" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                外边界 R_max = {rMax.toFixed(1)} · 内死区 R_min = {rMin.toFixed(1)}
              </text>
              <text x="16" y="318" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
                {nearSingular
                  ? '⚠ 两杆近乎共线：径向瞬时速度能力坍缩 (det J → 0)'
                  : reachable
                    ? '蓝线 = Elbow-Down · 橙虚线 = Elbow-Up（共达同一末端）'
                    : '✕ 目标落出可达圆环，数学上 |cos θ₂| > 1 无实数解'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

/**
 * Compute forward kinematics, Jacobian, singular values, and one DLS pseudoinverse step
 * for either 2R (L=[1, 1]) or 3R (L=[1, 0.85, 0.65]) planar robot.
 */
function evalArmKinematics(links: number[], q: number[]) {
  const joints: { x: number; y: number }[] = [{ x: 0, y: 0 }];
  let angle = 0;
  let x = 0;
  let y = 0;
  for (let i = 0; i < links.length; i++) {
    angle += q[i];
    x += links[i] * Math.cos(angle);
    y += links[i] * Math.sin(angle);
    joints.push({ x, y });
  }

  // Analytical/Geometric 2 x n Jacobian: J_col_i = [ -(y_tip - y_i), (x_tip - x_i) ]^T
  const n = links.length;
  const J0: number[] = [];
  const J1: number[] = [];
  for (let i = 0; i < n; i++) {
    J0.push(-(y - joints[i].y));
    J1.push(x - joints[i].x);
  }

  // JJ^T is 2x2 symmetric: [[a, b], [b, d]]
  let a = 0;
  let b = 0;
  let d = 0;
  for (let i = 0; i < n; i++) {
    a += J0[i] * J0[i];
    b += J0[i] * J1[i];
    d += J1[i] * J1[i];
  }
  const trace = a + d;
  const disc = Math.sqrt(Math.max(0, (a - d) * (a - d) + 4 * b * b));
  const eig1 = Math.max(0, (trace + disc) / 2);
  const eig2 = Math.max(0, (trace - disc) / 2);
  const sigma1 = Math.sqrt(eig1);
  const sigma2 = Math.sqrt(eig2);

  return { joints, tip: { x, y }, J: [J0, J1] as [number[], number[]], JJT: { a, b, d }, sigma1, sigma2 };
}

function stepDlsIk(links: number[], q: number[], xd: number, yd: number, lambda: number) {
  const { tip, J, JJT } = evalArmKinematics(links, q);
  const ex = xd - tip.x;
  const ey = yd - tip.y;

  // Solve (JJ^T + lambda^2 I) w = e
  const lam2 = lambda * lambda;
  const a = JJT.a + lam2;
  const b = JJT.b;
  const d = JJT.d + lam2;
  const det = a * d - b * b;

  // Guard extreme zero division when lambda = 0 and exact singularity
  const safeDet = Math.abs(det) < 1e-8 ? (det >= 0 ? 1e-8 : -1e-8) : det;
  const wx = (d * ex - b * ey) / safeDet;
  const wy = (-b * ex + a * ey) / safeDet;

  // dq = J^T w
  const rawDq = q.map((_, i) => J[0][i] * wx + J[1][i] * wy);
  // Clamp huge single-step angular jump so canvas stays readable while still reporting raw norm
  const rawNorm = Math.hypot(...rawDq);
  const maxStep = 0.65; // ~37 deg per step cap for clean visualization
  const scale = rawNorm > maxStep ? maxStep / rawNorm : 1;
  const nextQ = q.map((qi, i) => qi + rawDq[i] * scale);

  return { nextQ, dq: rawDq, rawNorm, errNorm: Math.hypot(ex, ey) };
}

/**
 * Interactive Demo 2 (Chapter 6):
 * Pseudoinverse / Damped Least-Squares (DLS) Numerical IK Lab (2R & 3R Redundant Arm)
 */
export function JacobianNumericalIkDemo() {
  const [armMode, setArmMode] = React.useState<'2r' | '3r'>('2r');
  const links = React.useMemo(() => (armMode === '2r' ? [1.0, 1.0] : [1.0, 0.85, 0.65]), [armMode]);

  const [xd, setXd] = React.useState(0.8);
  const [yd, setYd] = React.useState(1.2);
  const [lambda, setLambda] = React.useState(0.04);
  const [q, setQ] = React.useState<number[]>(() => [0, Math.PI / 2]);
  const [iter, setIter] = React.useState(0);
  const [lastDqNorm, setLastDqNorm] = React.useState(0);
  const [trail, setTrail] = React.useState<{ x: number; y: number }[]>(() => {
    const k = evalArmKinematics([1.0, 1.0], [0, Math.PI / 2]);
    return [k.tip];
  });

  const resetArm = React.useCallback(
    (nextMode: '2r' | '3r' = armMode, nextTarget?: { x: number; y: number }, customSeed?: number[]) => {
      const nextLinks = nextMode === '2r' ? [1.0, 1.0] : [1.0, 0.85, 0.65];
      const nextSeed = customSeed ?? (nextMode === '2r' ? [0, Math.PI / 2] : [0, Math.PI / 2, 0]);
      setQ(nextSeed);
      setIter(0);
      setLastDqNorm(0);
      setTrail([evalArmKinematics(nextLinks, nextSeed).tip]);
      if (nextTarget) {
        setXd(nextTarget.x);
        setYd(nextTarget.y);
      }
    },
    [armMode],
  );

  const handleModeChange = (next: '2r' | '3r') => {
    setArmMode(next);
    const defaultTarget = next === '2r' ? { x: 0.8, y: 1.2 } : { x: 0.35, y: 1.65 };
    resetArm(next, defaultTarget);
  };

  const handleStep = () => {
    const res = stepDlsIk(links, q, xd, yd, lambda);
    const nextEval = evalArmKinematics(links, res.nextQ);
    setQ(res.nextQ);
    setIter((k) => k + 1);
    setLastDqNorm(res.rawNorm);
    setTrail((prev) => [...prev.slice(-30), nextEval.tip]);
  };

  const handleConverge = () => {
    let currQ = [...q];
    let currIter = iter;
    let lastNorm = lastDqNorm;
    const newPts: { x: number; y: number }[] = [];
    for (let s = 0; s < 25; s++) {
      const k = evalArmKinematics(links, currQ);
      if (Math.hypot(xd - k.tip.x, yd - k.tip.y) < 1e-3) break;
      const res = stepDlsIk(links, currQ, xd, yd, lambda);
      currQ = res.nextQ;
      currIter += 1;
      lastNorm = res.rawNorm;
      newPts.push(evalArmKinematics(links, currQ).tip);
    }
    setQ(currQ);
    setIter(currIter);
    setLastDqNorm(lastNorm);
    if (newPts.length > 0) {
      setTrail((prev) => [...prev, ...newPts].slice(-35));
    }
  };

  const kin = evalArmKinematics(links, q);
  const ex = xd - kin.tip.x;
  const ey = yd - kin.tip.y;
  const errNorm = Math.hypot(ex, ey);
  const condNum = kin.sigma2 > 1e-5 ? kin.sigma1 / kin.sigma2 : Infinity;
  const maxReach = links.reduce((a, b) => a + b, 0);

  // SVG viewport
  const cx = 195;
  const cy = 175;
  const sc = armMode === '2r' ? 68 : 54;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });
  const targetSvg = toSvg(xd, yd);
  const tipSvg = toSvg(kin.tip.x, kin.tip.y);

  return (
    <Breakout
      title="交互实验 2 · 伪逆雅可比 & 阻尼最小二乘（DLS）数值 IK 迭代实验室"
      subtitle="按单步观察 Δq = Jᵀ(JJᵀ + λ²I)⁻¹ Δx 如何把机械臂一步步拉向目标，对比 2R 方阵与 3R 冗余右伪逆"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<'2r' | '3r'>
            aria-label="切换机械臂构型"
            size="sm"
            value={armMode}
            onValueChange={handleModeChange}
            options={[
              { value: '2r', label: '2R 方阵雅可比 (2×2)' },
              { value: '3r', label: '3R 冗余右伪逆 (2×3)' },
            ]}
          />
          <div className="flex flex-wrap gap-1.5">
            <Button
              size="sm"
              material="clear"
              pull={false}
              className="h-7 px-2.5 text-xs"
              onClick={() => {
                setLambda(0);
                resetArm(armMode, armMode === '2r' ? { x: 0.8, y: 1.2 } : { x: 0.35, y: 1.65 });
              }}
            >
              课件标准例题 (λ=0)
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              className="h-7 px-2.5 text-xs"
              onClick={() => {
                const singularSeed = armMode === '2r' ? [15 * DEG2RAD, 3 * DEG2RAD] : [10 * DEG2RAD, 3 * DEG2RAD, 2 * DEG2RAD];
                setLambda(0.15);
                resetArm(armMode, { x: -0.9, y: 1.2 }, singularSeed);
              }}
            >
              奇异起步 + DLS 救援
            </Button>
          </div>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-[320px_1fr]">
          {/* Controls + Jacobian Matrix Telemetry */}
          <div className="flex flex-col gap-3.5 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
                ITER #{iter}
              </span>
              <StatusBadge
                variant={errNorm < 0.01 ? 'accent' : kin.sigma2 < 0.12 ? 'destructive' : 'secondary'}
                className="font-mono text-[11px] tabular-nums"
              >
                {errNorm < 0.01 ? '已收敛 ✓' : `‖e‖ = ${errNorm.toFixed(4)}`}
              </StatusBadge>
            </div>

            <Slider
              label={`目标 x_d = ${xd.toFixed(2)}`}
              min={-2.2}
              max={2.2}
              step={0.05}
              size="sm"
              showValue={false}
              value={Number(xd.toFixed(2))}
              onChange={(v) => setXd(Number(v.toFixed(2)))}
            />
            <Slider
              label={`目标 y_d = ${yd.toFixed(2)}`}
              min={-2.0}
              max={2.2}
              step={0.05}
              size="sm"
              showValue={false}
              value={Number(yd.toFixed(2))}
              onChange={(v) => setYd(Number(v.toFixed(2)))}
            />
            <Slider
              label={`DLS 阻尼因子 λ = ${lambda.toFixed(2)}${lambda === 0 ? ' (纯伪逆)' : ''}`}
              min={0}
              max={0.5}
              step={0.02}
              size="sm"
              showValue={false}
              value={Number(lambda.toFixed(2))}
              onChange={(v) => setLambda(Number(v.toFixed(2)))}
            />

            {/* Transport Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                material="tinted"
                pull={false}
                icon={<SkipForward className="size-3.5" aria-hidden="true" />}
                iconPosition="start"
                className="flex-1 bg-(--qi-accent) text-(--qi-on-accent)"
                onClick={handleStep}
              >
                单步迭代
              </Button>
              <Button
                size="sm"
                material="clear"
                pull={false}
                icon={<Play className="size-3.5" aria-hidden="true" />}
                iconPosition="start"
                onClick={handleConverge}
              >
                收敛到底
              </Button>
              <Button
                size="sm"
                material="clear"
                pull={false}
                icon={<RotateCw className="size-3.5" aria-hidden="true" />}
                iconPosition="start"
                onClick={() => resetArm(armMode)}
              >
                重置
              </Button>
            </div>

            {/* Live Jacobian & Singular Values */}
            <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 font-mono text-[11px] shade-1 tabular-nums">
              <div className="text-muted-foreground">当前雅可比矩阵 J(q) ({armMode === '2r' ? '2×2' : '2×3'}):</div>
              <div className="flex flex-col gap-0.5 text-foreground">
                <div>[{kin.J[0].map((v) => (v >= 0 ? ` ${v.toFixed(2)}` : v.toFixed(2))).join(',  ')}]</div>
                <div>[{kin.J[1].map((v) => (v >= 0 ? ` ${v.toFixed(2)}` : v.toFixed(2))).join(',  ')}]</div>
              </div>
              <div className="my-1 border-t border-border" />
              <div className="flex justify-between">
                <span className="text-muted-foreground">奇异值 σ₁, σ₂</span>
                <span>
                  {kin.sigma1.toFixed(3)},{' '}
                  <strong className={kin.sigma2 < 0.12 ? 'text-(--qi-danger)' : 'text-(--qi-success)'}>
                    {kin.sigma2.toFixed(3)}
                  </strong>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">条件数 κ = σ₁/σ₂</span>
                <span className={condNum > 12 ? 'font-semibold text-(--qi-danger)' : 'text-foreground'}>
                  {Number.isFinite(condNum) ? condNum.toFixed(2) : '∞'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">关节角 q (deg)</span>
                <span>({q.map((a) => `${(a * RAD2DEG).toFixed(1)}°`).join(', ')})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">上次步长 ‖Δq‖</span>
                <span>{lastDqNorm.toFixed(3)} rad</span>
              </div>
            </div>
          </div>

          {/* SVG Arm + Convergence Trail */}
          <div className="flex flex-col items-center rounded-2xl bg-(--qi-wash)/60 p-3">
            <svg viewBox="0 0 400 330" className="h-auto w-full max-w-[420px]" role="img" aria-label="数值逆运动学迭代收敛轨迹图">
              {/* Outer reach circle */}
              <circle
                cx={cx}
                cy={cy}
                r={maxReach * sc}
                fill="var(--qi-k-chat)"
                fillOpacity="0.05"
                stroke="var(--qi-line-strong)"
                strokeDasharray="5 4"
                strokeWidth="1.2"
              />
              {/* Axes */}
              <line x1="20" y1={cy} x2="380" y2={cy} stroke="var(--qi-line-strong)" strokeWidth="1" />
              <line x1={cx} y1="16" x2={cx} y2="314" stroke="var(--qi-line-strong)" strokeWidth="1" />

              {/* Tip convergence trail */}
              {trail.length > 1 && (
                <polyline
                  fill="none"
                  stroke="var(--qi-k-tools)"
                  strokeWidth="2"
                  strokeOpacity="0.8"
                  points={trail
                    .map((p) => {
                      const s = toSvg(p.x, p.y);
                      return `${s.sx.toFixed(1)},${s.sy.toFixed(1)}`;
                    })
                    .join(' ')}
                />
              )}
              {trail.map((p, idx) => {
                const s = toSvg(p.x, p.y);
                return (
                  <circle
                    key={idx}
                    cx={s.sx}
                    cy={s.sy}
                    r={idx === 0 ? 3.5 : 2.3}
                    fill={idx === 0 ? 'var(--qi-muted)' : 'var(--qi-k-tools)'}
                    fillOpacity={0.75}
                  />
                );
              })}

              {/* Error vector e = x_d - f(q) */}
              {errNorm > 0.015 && (
                <line
                  x1={tipSvg.sx}
                  y1={tipSvg.sy}
                  x2={targetSvg.sx}
                  y2={targetSvg.sy}
                  stroke="var(--qi-danger)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              )}

              {/* Robot Links */}
              {kin.joints.slice(0, -1).map((pt, i) => {
                const a = toSvg(pt.x, pt.y);
                const b = toSvg(kin.joints[i + 1].x, kin.joints[i + 1].y);
                const colors = ['var(--qi-k-chat)', 'var(--qi-ink)', 'var(--qi-k-tools)'];
                return (
                  <line
                    key={i}
                    x1={a.sx}
                    y1={a.sy}
                    x2={b.sx}
                    y2={b.sy}
                    stroke={colors[i % colors.length]}
                    strokeWidth={6 - i * 0.8}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Robot Joints */}
              {kin.joints.map((pt, i) => {
                const s = toSvg(pt.x, pt.y);
                const isTip = i === kin.joints.length - 1;
                return (
                  <circle
                    key={i}
                    cx={s.sx}
                    cy={s.sy}
                    r={isTip ? 4.5 : 5.5}
                    fill={isTip ? 'var(--qi-k-tools)' : 'var(--qi-card)'}
                    stroke="var(--qi-ink)"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Target crosshair */}
              <g transform={`translate(${targetSvg.sx}, ${targetSvg.sy})`}>
                <circle r="8" fill="none" stroke="var(--qi-success)" strokeWidth="2" />
                <line x1="-11" y1="0" x2="11" y2="0" stroke="var(--qi-success)" strokeWidth="1.4" />
                <line x1="0" y1="-11" x2="0" y2="11" stroke="var(--qi-success)" strokeWidth="1.4" />
              </g>

              <text x="16" y="24" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                末端当前 f(q) = ({kin.tip.x.toFixed(2)}, {kin.tip.y.toFixed(2)}) · 目标 ({xd.toFixed(2)}, {yd.toFixed(2)})
              </text>
              <text x="16" y="318" fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-ink-3)">
                橙线 = 末端迭代轨迹 · 红虚线 = 残差向量 Δx · 初始构型 q₀ 灰点
              </text>
            </svg>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
