import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';
import { RotateCw } from '@/registry/qi/lib/icons';

type ComposeMode = 'fixed-dr' | 'moving-dr' | 'wrong-rd';

function fmt(n: number): string {
  const v = Math.abs(n) < 1e-4 ? 0 : n;
  return v.toFixed(2).padStart(6);
}

/**
 * Interactive 2D/3D Rotation & Homogeneous Transform Playground (Chapter 5 — Demo 1)
 * Compares Left-multiply (Fixed DR) vs Right-multiply (Moving DR) vs Reversed Order (RD)
 */
export function TransformComposeDemo() {
  const [mode, setMode] = React.useState<ComposeMode>('fixed-dr');
  const [thetaDeg, setThetaDeg] = React.useState(90);
  const [tx, setTx] = React.useState(3.0);
  const [ty, setTy] = React.useState(2.0);

  const th = (thetaDeg * Math.PI) / 180;
  const c = Math.cos(th);
  const s = Math.sin(th);

  // T_DR = Trans(tx, ty) * RotZ(th) => origin at (tx, ty), orientation R(th)
  // T_RD = RotZ(th) * Trans(tx, ty) => origin at R(th)*[tx, ty], orientation R(th)
  const ox = mode === 'wrong-rd' ? c * tx - s * ty : tx;
  const oy = mode === 'wrong-rd' ? s * tx + c * ty : ty;

  // Inverse of T = [[R, p], [0, 1]] is [[R^T, -R^T p], [0, 1]]
  const invPx = -(c * ox + s * oy);
  const invPy = -(-s * ox + c * oy);

  // Local test point in frame {1}: p1 = (1, 0)
  const p0x = ox + c * 1.0;
  const p0y = oy + s * 1.0;

  // Verify T * T^-1 = I (max entry error)
  const errI = Math.hypot(
    c * invPx - s * invPy + ox,
    s * invPx + c * invPy + oy,
  );

  // SVG coordinate helpers
  const cx = 205;
  const cy = 195;
  const sc = 36;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });

  const o0 = toSvg(0, 0);
  const o1 = toSvg(ox, oy);
  const x1Tip = toSvg(ox + 1.15 * c, oy + 1.15 * s);
  const y1Tip = toSvg(ox - 1.15 * s, oy + 1.15 * c);
  const p0Svg = toSvg(p0x, p0y);

  // Intermediate ghost frame {0'}
  const ghostO =
    mode === 'fixed-dr' ? toSvg(0, 0) : toSvg(tx, ty);
  const ghostX =
    mode === 'fixed-dr'
      ? toSvg(1.1 * c, 1.1 * s)
      : toSvg(tx + 1.1, ty);
  const ghostY =
    mode === 'fixed-dr'
      ? toSvg(-1.1 * s, 1.1 * c)
      : toSvg(tx, ty + 1.1);

  // Radius for wrong-rd swing arc from (tx, ty) to (ox, oy)
  const rDist = Math.hypot(tx, ty);

  const modeCaption: Record<ComposeMode, string> = {
    'fixed-dr':
      '固定系左乘 T = D·R：① 先绕固定原点 {0} 旋转 θ（虚线框）；② 再沿固定系 {0} 平移 (tₓ, tᵧ)。原点稳稳落在 (tₓ, tᵧ)！',
    'moving-dr':
      '动系右乘 T = ⁰D₀′ · ⁰′R₁：① 先沿 {0} 平移到 {0′}（虚线框）；② 再绕新原点 {0′} 自转 θ。矩阵恰好也是 D·R，与左乘殊途同归！',
    'wrong-rd':
      '反序陷阱 T = R·D：① 先平移到 (tₓ, tᵧ)（虚线框）；② 再绕固定原点 O₀ 旋转 θ——整个坐标系连同原点被甩飞到 R·t，与 D·R 截然不同！',
  };

  return (
    <Breakout
      title="交互实验 · 齐次变换矩阵的「左乘 vs 右乘」与矩阵乘法不交换性"
      subtitle="切换三种变换解读，拖动旋转角 θ 与平移 (tₓ, tᵧ)，亲眼对比 D·R 与 R·D 的天壤之别，并实时验证闭式逆矩阵 T⁻¹"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<ComposeMode>
            aria-label="选择齐次变换组合方式"
            size="sm"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: 'fixed-dr', label: '左乘固定系 D·R (先转后移)' },
              { value: 'moving-dr', label: '右乘动系 D·R (先移后自转)' },
              { value: 'wrong-rd', label: '反序对比 R·D (甩飞原点!)' },
            ]}
          />
          <div className="flex gap-1.5">
            <Button
              size="sm"
              material="tinted"
              pull={false}
              onClick={() => {
                setThetaDeg(90);
                setTx(3.0);
                setTy(2.0);
              }}
            >
              经典例题 (90°, 3, 2)
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              icon={<RotateCw className="size-3.5" aria-hidden="true" />}
              iconPosition="start"
              onClick={() => {
                setThetaDeg(0);
                setTx(0);
                setTy(0);
              }}
            >
              归零
            </Button>
          </div>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-[315px_1fr]">
          {/* Controls + Live 4x4 T & T^-1 */}
          <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                SE(3) TRANSFORM &amp; INVERSE
              </span>
              <StatusBadge
                variant={mode === 'wrong-rd' ? 'secondary' : 'accent'}
                className="font-mono text-[11px] tabular-nums"
              >
                {mode === 'wrong-rd' ? 'T = R · D' : 'T = D · R'}
              </StatusBadge>
            </div>

            <Slider
              label={`绕 z 轴旋转角 θ = ${thetaDeg}°`}
              showValue={false}
              min={-180}
              max={180}
              step={5}
              size="sm"
              value={thetaDeg}
              onChange={(v) => setThetaDeg(Math.round(v))}
            />
            <Slider
              label={`x 方向平移 tₓ = ${tx.toFixed(1)}`}
              showValue={false}
              min={-3.0}
              max={3.5}
              step={0.5}
              size="sm"
              value={tx}
              onChange={(v) => setTx(Math.round(v * 2) / 2)}
            />
            <Slider
              label={`y 方向平移 tᵧ = ${ty.toFixed(1)}`}
              showValue={false}
              min={-2.5}
              max={3.0}
              step={0.5}
              size="sm"
              value={ty}
              onChange={(v) => setTy(Math.round(v * 2) / 2)}
            />

            {/* Live 4x4 T */}
            <div className="rounded-xl bg-card p-3 font-mono text-[11px] leading-[1.6] shade-1 tabular-nums">
              <div className="mb-1 flex items-center justify-between text-muted-foreground">
                <span>齐次变换矩阵 ⁰T₁ (4×4)</span>
                <span className="text-(--qi-k-chat)">O₁=({ox.toFixed(1)}, {oy.toFixed(1)})</span>
              </div>
              <pre className="m-0 overflow-x-auto text-foreground">
{`[${fmt(c)} ${fmt(-s)}   0.00 ${fmt(ox)}]
[${fmt(s)} ${fmt(c)}   0.00 ${fmt(oy)}]
[  0.00   0.00   1.00   0.00]
[  0.00   0.00   0.00   1.00]`}
              </pre>
            </div>

            {/* Live Closed-Form Inverse T^-1 */}
            <div className="rounded-xl bg-card p-3 font-mono text-[11px] leading-[1.6] shade-1 tabular-nums">
              <div className="mb-1 flex items-center justify-between text-muted-foreground">
                <span>闭式求逆 ¹T₀ = [Rᵀ | −Rᵀp]</span>
                <span className="text-(--qi-success)">‖TT⁻¹−I‖={errI.toFixed(3)}</span>
              </div>
              <pre className="m-0 overflow-x-auto text-foreground">
{`[${fmt(c)} ${fmt(s)}   0.00 ${fmt(invPx)}]
[${fmt(-s)} ${fmt(c)}   0.00 ${fmt(invPy)}]
[  0.00   0.00   1.00   0.00]
[  0.00   0.00   0.00   1.00]`}
              </pre>
            </div>
          </div>

          {/* Right: SVG Viewport */}
          <div className="flex flex-col gap-2.5">
            <svg
              viewBox="0 0 430 350"
              className="h-auto w-full rounded-2xl bg-card ring-1 ring-inset ring-border"
              role="img"
              aria-label="齐次变换左乘与右乘可视化坐标系"
            >
              {/* Grid */}
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => (
                <g key={k}>
                  <line
                    x1={cx + k * sc}
                    y1={14}
                    x2={cx + k * sc}
                    y2={336}
                    stroke={k === 0 ? 'var(--qi-line-strong)' : 'var(--qi-wash)'}
                    strokeWidth={k === 0 ? 1.5 : 1}
                  />
                  <line
                    x1={14}
                    y1={cy - k * sc}
                    x2={416}
                    y2={cy - k * sc}
                    stroke={k === 0 ? 'var(--qi-line-strong)' : 'var(--qi-wash)'}
                    strokeWidth={k === 0 ? 1.5 : 1}
                  />
                </g>
              ))}

              {/* Swing orbit circle for wrong-rd */}
              {mode === 'wrong-rd' && rDist > 0.1 && (
                <circle
                  cx={o0.sx}
                  cy={o0.sy}
                  r={rDist * sc}
                  fill="none"
                  stroke="var(--qi-k-tools)"
                  strokeWidth="1.3"
                  strokeDasharray="5 4"
                  opacity="0.7"
                />
              )}

              {/* Base Frame {0} */}
              <line x1={o0.sx} y1={o0.sy} x2={o0.sx + 46} y2={o0.sy} stroke="var(--qi-ink)" strokeWidth="2.2" />
              <line x1={o0.sx} y1={o0.sy} x2={o0.sx} y2={o0.sy - 46} stroke="var(--qi-ink)" strokeWidth="2.2" />
              <circle cx={o0.sx} cy={o0.sy} r="3.8" fill="var(--qi-ink)" />
              <text x={o0.sx + 50} y={o0.sy + 4} fontSize="11" fontWeight="700" fill="var(--qi-ink)">x₀</text>
              <text x={o0.sx - 4} y={o0.sy - 52} fontSize="11" fontWeight="700" fill="var(--qi-ink)">y₀</text>
              <text x={o0.sx - 20} y={o0.sy + 16} fontSize="10.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">{`{0}`}</text>

              {/* Ghost intermediate frame {0'} */}
              <g opacity="0.55">
                <line
                  x1={ghostO.sx}
                  y1={ghostO.sy}
                  x2={ghostX.sx}
                  y2={ghostX.sy}
                  stroke="var(--qi-muted)"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <line
                  x1={ghostO.sx}
                  y1={ghostO.sy}
                  x2={ghostY.sx}
                  y2={ghostY.sy}
                  stroke="var(--qi-muted)"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <circle cx={ghostO.sx} cy={ghostO.sy} r="3" fill="var(--qi-muted)" />
                <text
                  x={ghostO.sx + 6}
                  y={ghostO.sy + 14}
                  fontSize="10"
                  fontFamily="var(--qi-font-mono)"
                  fill="var(--qi-muted)"
                >
                  中间态 {`{0'}`}
                </text>
              </g>

              {/* Translation vector arrow from O0 to O1 */}
              <line
                x1={o0.sx}
                y1={o0.sy}
                x2={o1.sx}
                y2={o1.sy}
                stroke="var(--qi-muted)"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />

              {/* Final Frame {1} */}
              <line
                x1={o1.sx}
                y1={o1.sy}
                x2={x1Tip.sx}
                y2={x1Tip.sy}
                stroke="var(--qi-k-chat)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1={o1.sx}
                y1={o1.sy}
                x2={y1Tip.sx}
                y2={y1Tip.sy}
                stroke="var(--qi-k-tools)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx={o1.sx} cy={o1.sy} r="4.5" fill="var(--qi-k-chat)" />
              <text
                x={x1Tip.sx + (c >= 0 ? 6 : -16)}
                y={x1Tip.sy + (s >= 0 ? -6 : 12)}
                fontSize="11.5"
                fontWeight="700"
                fill="var(--qi-k-chat)"
              >
                x₁
              </text>
              <text
                x={y1Tip.sx + (-s >= 0 ? 6 : -16)}
                y={y1Tip.sy + (c >= 0 ? -6 : 12)}
                fontSize="11.5"
                fontWeight="700"
                fill="var(--qi-k-tools)"
              >
                y₁
              </text>

              {/* Attached test point ¹p = (1, 0) */}
              <circle cx={p0Svg.sx} cy={p0Svg.sy} r="5.5" fill="var(--qi-success)" stroke="var(--qi-bg)" strokeWidth="1.5" />
              <text
                x={p0Svg.sx + 9}
                y={p0Svg.sy + 4}
                fontSize="11"
                fontFamily="var(--qi-font-mono)"
                fontWeight="600"
                fill="var(--qi-success)"
              >
                ⁰p=({p0x.toFixed(1)}, {p0y.toFixed(1)})
              </text>

              {/* Top-left legend */}
              <text x="16" y="24" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                测试点固定在 {`{1}`} 系 ¹p = (1, 0)ᵀ
              </text>
              <text x="414" y="24" textAnchor="end" fontSize="11" fontWeight="600" fill="var(--qi-ink)">
                ⁰p = ⁰T₁ · ¹p
              </text>
            </svg>

            <div className="rounded-xl bg-(--qi-wash) px-3.5 py-2.5 text-small leading-relaxed text-(--qi-ink-2) ring-1 ring-inset ring-border">
              <strong className="text-foreground">变换轨迹解析：</strong>
              {modeCaption[mode]}
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

type ArmMode = '2r' | '3r';

/**
 * Interactive Standard DH 2R / 3R Forward Kinematics Lab (Chapter 5 — Demo 2)
 */
export function StandardDhArmDemo() {
  const [armMode, setArmMode] = React.useState<ArmMode>('2r');
  const [t1Deg, setT1Deg] = React.useState(35);
  const [t2Deg, setT2Deg] = React.useState(45);
  const [t3Deg, setT3Deg] = React.useState(-30);
  const [a1, setA1] = React.useState(1.6);
  const [a2, setA2] = React.useState(1.2);
  const [a3, setA3] = React.useState(0.8);

  const t1 = (t1Deg * Math.PI) / 180;
  const t2 = (t2Deg * Math.PI) / 180;
  const t3 = (t3Deg * Math.PI) / 180;

  // Joint positions in {0}
  const j0 = { x: 0, y: 0 };
  const j1 = { x: a1 * Math.cos(t1), y: a1 * Math.sin(t1) };
  const phi2 = t1 + t2;
  const j2 = { x: j1.x + a2 * Math.cos(phi2), y: j1.y + a2 * Math.sin(phi2) };
  const phi3 = t1 + t2 + t3;
  const j3 = { x: j2.x + a3 * Math.cos(phi3), y: j2.y + a3 * Math.sin(phi3) };

  const ee = armMode === '2r' ? j2 : j3;
  const eePhiDeg = armMode === '2r' ? t1Deg + t2Deg : t1Deg + t2Deg + t3Deg;
  const eePhi = (eePhiDeg * Math.PI) / 180;

  const cPhi = Math.cos(eePhi);
  const sPhi = Math.sin(eePhi);
  const c1 = Math.cos(t1);
  const s1 = Math.sin(t1);
  const c2 = Math.cos(t2);
  const s2 = Math.sin(t2);

  const maxReach = armMode === '2r' ? a1 + a2 : a1 + a2 + a3;
  const isSingular2R = armMode === '2r' && (Math.abs(t2Deg) < 3 || Math.abs(Math.abs(t2Deg) - 180) < 3);

  // SVG coords
  const cx = 215;
  const cy = 225;
  const sc = 56;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });

  const p0 = toSvg(j0.x, j0.y);
  const p1 = toSvg(j1.x, j1.y);
  const p2 = toSvg(j2.x, j2.y);
  const p3 = toSvg(j3.x, j3.y);

  // Helper to draw a small local coordinate triad (x_i blue, y_i orange)
  const renderFrame = (
    origin: { x: number; y: number },
    angleRad: number,
    idxLabel: string,
    len = 0.55,
  ) => {
    const o = toSvg(origin.x, origin.y);
    const xTip = toSvg(origin.x + len * Math.cos(angleRad), origin.y + len * Math.sin(angleRad));
    const yTip = toSvg(origin.x - len * Math.sin(angleRad), origin.y + len * Math.cos(angleRad));
    return (
      <g key={idxLabel}>
        <line x1={o.sx} y1={o.sy} x2={xTip.sx} y2={xTip.sy} stroke="var(--qi-k-chat)" strokeWidth="2.2" strokeLinecap="round" />
        <line x1={o.sx} y1={o.sy} x2={yTip.sx} y2={yTip.sy} stroke="var(--qi-k-tools)" strokeWidth="2.2" strokeLinecap="round" />
        <text x={xTip.sx + 4} y={xTip.sy + 3} fontSize="10" fontWeight="700" fill="var(--qi-k-chat)">
          x{idxLabel}
        </text>
        <text x={yTip.sx + 4} y={yTip.sy - 2} fontSize="10" fontWeight="700" fill="var(--qi-k-tools)">
          y{idxLabel}
        </text>
      </g>
    );
  };

  const dhRows = [
    { link: 1, a: a1.toFixed(1), alpha: '0°', d: '0', theta: `θ₁* = ${t1Deg}°` },
    { link: 2, a: a2.toFixed(1), alpha: '0°', d: '0', theta: `θ₂* = ${t2Deg}°` },
    ...(armMode === '3r'
      ? [{ link: 3, a: a3.toFixed(1), alpha: '0°', d: '0', theta: `θ₃* = ${t3Deg}°` }]
      : []),
  ];

  return (
    <Breakout
      title="交互实验 · 标准 DH 正运动学实验室（2R / 3R 平面机械臂实时建系与矩阵连乘）"
      subtitle="拖动关节角 θᵢ 与连杆长 aᵢ，实时观察各连杆坐标系 {0}→{1}→{2}→{3}、DH 参数表与末端齐次变换矩阵 ⁰Tₙ"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<ArmMode>
            aria-label="选择机械臂构型"
            size="sm"
            value={armMode}
            onValueChange={setArmMode}
            options={[
              { value: '2r', label: '2R 平面肘关节臂 (L5P2 原题)' },
              { value: '3r', label: '3R 平面三连杆臂 (含姿态角 φ)' },
            ]}
          />
          <div className="flex flex-wrap gap-1.5">
            <Button
              size="sm"
              material="tinted"
              pull={false}
              onClick={() => {
                setT1Deg(35);
                setT2Deg(45);
                setT3Deg(-30);
                setA1(1.6);
                setA2(1.2);
                setA3(0.8);
              }}
            >
              标准位形
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setT1Deg(30);
                setT2Deg(0);
                setT3Deg(0);
              }}
            >
              完全伸直 (边界奇异)
            </Button>
            <Button
              size="sm"
              material="clear"
              pull={false}
              onClick={() => {
                setT1Deg(60);
                setT2Deg(-90);
                setT3Deg(30);
              }}
            >
              水平折叠
            </Button>
          </div>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-[315px_1fr]">
          {/* Controls + Live DH Table */}
          <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                JOINT &amp; LINK CONTROLS
              </span>
              <StatusBadge
                variant={isSingular2R ? 'secondary' : 'accent'}
                className="font-mono text-[11px] tabular-nums"
              >
                {isSingular2R ? '边界奇异!' : `φ = ${eePhiDeg}°`}
              </StatusBadge>
            </div>

            <Slider
              label={`关节角 θ₁ = ${t1Deg}°`}
              showValue={false}
              min={-150}
              max={150}
              step={5}
              size="sm"
              value={t1Deg}
              onChange={(v) => setT1Deg(Math.round(v))}
            />
            <Slider
              label={`关节角 θ₂ = ${t2Deg}°`}
              showValue={false}
              min={-150}
              max={150}
              step={5}
              size="sm"
              value={t2Deg}
              onChange={(v) => setT2Deg(Math.round(v))}
            />
            {armMode === '3r' && (
              <Slider
                label={`关节角 θ₃ = ${t3Deg}°`}
                showValue={false}
                min={-150}
                max={150}
                step={5}
                size="sm"
                value={t3Deg}
                onChange={(v) => setT3Deg(Math.round(v))}
              />
            )}

            <div className="grid grid-cols-2 gap-2.5 border-t border-border pt-2.5">
              <Slider
                label={`连杆 a₁ = ${a1.toFixed(1)}`}
                showValue={false}
                min={0.8}
                max={2.2}
                step={0.1}
                size="sm"
                value={a1}
                onChange={(v) => setA1(Math.round(v * 10) / 10)}
              />
              <Slider
                label={`连杆 a₂ = ${a2.toFixed(1)}`}
                showValue={false}
                min={0.6}
                max={1.8}
                step={0.1}
                size="sm"
                value={a2}
                onChange={(v) => setA2(Math.round(v * 10) / 10)}
              />
            </div>
            {armMode === '3r' && (
              <Slider
                label={`连杆 a₃ = ${a3.toFixed(1)}`}
                showValue={false}
                min={0.4}
                max={1.2}
                step={0.1}
                size="sm"
                value={a3}
                onChange={(v) => setA3(Math.round(v * 10) / 10)}
              />
            )}

            {/* Live Standard DH Parameter Table */}
            <div className="overflow-hidden rounded-xl bg-card shade-1 ring-1 ring-inset ring-border">
              <table className="w-full border-collapse text-left font-mono text-[11px] tabular-nums">
                <thead>
                  <tr className="border-b border-border bg-(--qi-wash) text-muted-foreground">
                    <th className="px-2.5 py-1.5">Link</th>
                    <th className="px-2 py-1.5">aᵢ</th>
                    <th className="px-2 py-1.5">αᵢ</th>
                    <th className="px-2 py-1.5">dᵢ</th>
                    <th className="px-2 py-1.5">θᵢ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-foreground">
                  {dhRows.map((row) => (
                    <tr key={row.link}>
                      <td className="px-2.5 py-1.5 font-semibold">{row.link}</td>
                      <td className="px-2 py-1.5 text-(--qi-k-chat)">{row.a}</td>
                      <td className="px-2 py-1.5">{row.alpha}</td>
                      <td className="px-2 py-1.5">{row.d}</td>
                      <td className="px-2 py-1.5 text-(--qi-k-tools)">{row.theta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: SVG Robot Arm + Live T Matrices */}
          <div className="flex flex-col gap-3">
            <svg
              viewBox="0 0 430 330"
              className="h-auto w-full rounded-2xl bg-card ring-1 ring-inset ring-border"
              role="img"
              aria-label="标准 DH 平面机械臂正运动学实时可视化"
            >
              {/* Workspace outer reach boundary */}
              <circle
                cx={p0.sx}
                cy={p0.sy}
                r={maxReach * sc}
                fill="var(--qi-k-chat)"
                fillOpacity="0.03"
                stroke="var(--qi-line-strong)"
                strokeWidth="1.1"
                strokeDasharray="5 4"
              />
              {armMode === '2r' && Math.abs(a1 - a2) > 0.05 && (
                <circle
                  cx={p0.sx}
                  cy={p0.sy}
                  r={Math.abs(a1 - a2) * sc}
                  fill="var(--qi-bg)"
                  fillOpacity="0.55"
                  stroke="var(--qi-line-strong)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              )}

              {/* Subtle world axes */}
              <line x1={20} y1={p0.sy} x2={410} y2={p0.sy} stroke="var(--qi-wash)" strokeWidth="1.2" />
              <line x1={p0.sx} y1={16} x2={p0.sx} y2={316} stroke="var(--qi-wash)" strokeWidth="1.2" />

              {/* Base pedestal */}
              <rect
                x={p0.sx - 18}
                y={p0.sy + 6}
                width={36}
                height={12}
                rx={4}
                fill="var(--qi-wash)"
                stroke="var(--qi-ink)"
                strokeWidth="1.4"
              />

              {/* Link 1 */}
              <line
                x1={p0.sx}
                y1={p0.sy}
                x2={p1.sx}
                y2={p1.sy}
                stroke="var(--qi-ink)"
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.22"
              />
              <line
                x1={p0.sx}
                y1={p0.sy}
                x2={p1.sx}
                y2={p1.sy}
                stroke="var(--qi-ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Link 2 */}
              <line
                x1={p1.sx}
                y1={p1.sy}
                x2={p2.sx}
                y2={p2.sy}
                stroke="var(--qi-ink)"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.22"
              />
              <line
                x1={p1.sx}
                y1={p1.sy}
                x2={p2.sx}
                y2={p2.sy}
                stroke="var(--qi-ink)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Link 3 if 3R */}
              {armMode === '3r' && (
                <>
                  <line
                    x1={p2.sx}
                    y1={p2.sy}
                    x2={p3.sx}
                    y2={p3.sy}
                    stroke="var(--qi-ink)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity="0.22"
                  />
                  <line
                    x1={p2.sx}
                    y1={p2.sy}
                    x2={p3.sx}
                    y2={p3.sy}
                    stroke="var(--qi-ink)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Coordinate frames attached at each DH origin */}
              {renderFrame(j0, 0, '₀', 0.65)}
              {renderFrame(j1, t1, '₁', 0.55)}
              {renderFrame(j2, phi2, '₂', 0.52)}
              {armMode === '3r' && renderFrame(j3, phi3, '₃', 0.48)}

              {/* Revolute joints */}
              <circle cx={p0.sx} cy={p0.sy} r="6.5" fill="var(--qi-bg)" stroke="var(--qi-ink)" strokeWidth="2.4" />
              <circle cx={p1.sx} cy={p1.sy} r="5.8" fill="var(--qi-bg)" stroke="var(--qi-ink)" strokeWidth="2.2" />
              {armMode === '3r' && (
                <circle cx={p2.sx} cy={p2.sy} r="5.2" fill="var(--qi-bg)" stroke="var(--qi-ink)" strokeWidth="2" />
              )}

              {/* End effector marker */}
              <circle
                cx={armMode === '2r' ? p2.sx : p3.sx}
                cy={armMode === '2r' ? p2.sy : p3.sy}
                r="6.2"
                fill="var(--qi-success)"
                stroke="var(--qi-bg)"
                strokeWidth="2"
              />

              {/* Live HUD overlay */}
              <text x="16" y="24" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                z₀, z₁, z₂ 均垂直屏幕向外 (αᵢ = 0°)
              </text>
              <text x="414" y="24" textAnchor="end" fontSize="11.5" fontFamily="var(--qi-font-mono)" fontWeight="700" fill="var(--qi-success)">
                EE = ({ee.x.toFixed(2)}, {ee.y.toFixed(2)}) · φ={eePhiDeg}°
              </text>
            </svg>

            {/* Live Matrix Readout: A1, A2, and Total T0n */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl bg-(--qi-wash) p-3 font-mono text-[10.5px] leading-[1.6] ring-1 ring-inset ring-border tabular-nums">
                <div className="mb-1 text-muted-foreground">
                  单步示例：⁰T₁ (A₁) &amp; ¹T₂ (A₂) 关键平移
                </div>
                <div className="text-foreground">
                  ⁰p₁ = ({(a1 * c1).toFixed(2)}, {(a1 * s1).toFixed(2)}, 0)ᵀ
                </div>
                <div className="text-foreground">
                  ¹p₂ = ({(a2 * c2).toFixed(2)}, {(a2 * s2).toFixed(2)}, 0)ᵀ
                </div>
                <div className="mt-1 text-(--qi-k-chat)">
                  {armMode === '2r'
                    ? 'x = a₁c₁ + a₂c₁₂,  y = a₁s₁ + a₂s₁₂'
                    : 'x = a₁c₁ + a₂c₁₂ + a₃c₁₂₃'}
                </div>
              </div>

              <div className="rounded-xl bg-card p-3 font-mono text-[10.5px] leading-[1.55] shade-1 ring-1 ring-inset ring-border tabular-nums">
                <div className="mb-1 text-muted-foreground">
                  总正运动学矩阵 ⁰T{armMode === '2r' ? '₂ = A₁A₂' : '₃ = A₁A₂A₃'}
                </div>
                <pre className="m-0 overflow-x-auto text-foreground">
{`[${fmt(cPhi)} ${fmt(-sPhi)}   0.00 ${fmt(ee.x)}]
[${fmt(sPhi)} ${fmt(cPhi)}   0.00 ${fmt(ee.y)}]
[  0.00   0.00   1.00   0.00]
[  0.00   0.00   0.00   1.00]`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
