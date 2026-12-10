import * as React from 'react';
import { cn } from '@/registry/qi/lib/cn';

/**
 * Calm architectural graphite wave canvas for backdrop stages. Uses ResizeObserver
 * and reacts live to prefers-reduced-motion changes.
 */
export function WaveBackdrop({
  className,
  wordmark = 'QìωíQ',
}: {
  className?: string;
  wordmark?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mql.matches;
    let frameId = 0;
    let t = 0;
    let cssWidth = Math.max(1, canvas.clientWidth);
    let cssHeight = Math.max(1, canvas.clientHeight);

    function draw(time: number) {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(cssWidth * dpr));
      const h = Math.max(1, Math.floor(cssHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#141416');
      grad.addColorStop(0.52, '#27272a');
      grad.addColorStop(1, '#111113');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const blobs = [
        {
          x: w * (0.24 + 0.08 * Math.sin(time * 0.4)),
          y: h * (0.3 + 0.09 * Math.cos(time * 0.35)),
          r: Math.max(w, h) * 0.56,
          color: 'rgba(214, 211, 209, 0.22)',
        },
        {
          x: w * (0.76 + 0.07 * Math.cos(time * 0.32)),
          y: h * (0.68 + 0.08 * Math.sin(time * 0.28)),
          r: Math.max(w, h) * 0.54,
          color: 'rgba(161, 161, 170, 0.20)',
        },
        {
          x: w * (0.58 + 0.06 * Math.sin(time * 0.25 + 1.4)),
          y: h * (0.22 + 0.06 * Math.cos(time * 0.3 + 0.8)),
          r: Math.max(w, h) * 0.44,
          color: 'rgba(24, 24, 27, 0.55)',
        },
      ];

      for (const blob of blobs) {
        const radial = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
        radial.addColorStop(0, blob.color);
        radial.addColorStop(1, 'rgba(12, 35, 77, 0)');
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.save();
      ctx.lineWidth = Math.max(1.5, dpr * 1.4);
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const baseY = h * (0.24 + i * 0.18);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.11 - i * 0.015})`;
        for (let x = 0; x <= w; x += Math.max(12, w / 48)) {
          const y =
            baseY +
            Math.sin(x * 0.0045 + time * 0.65 + i * 1.1) * (h * 0.07) +
            Math.cos(x * 0.0022 - time * 0.4 + i) * (h * 0.04);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    let last = performance.now();
    const tick = (now: number) => {
      t += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(t);
      frameId = requestAnimationFrame(tick);
    };

    const startOrStop = () => {
      cancelAnimationFrame(frameId);
      draw(t);
      if (!reduced) {
        last = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      cssWidth = Math.max(1, entry.contentRect.width);
      cssHeight = Math.max(1, entry.contentRect.height);
      if (reduced) draw(t);
    });
    observer.observe(canvas);

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      startOrStop();
    };
    mql.addEventListener('change', onMotionChange);
    startOrStop();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      mql.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-0 overflow-hidden', className)}
    >
      <div data-slot="wave" className="absolute inset-0 bg-[#18181b]">
        <canvas ref={canvasRef} className="block size-full" />
      </div>
      {wordmark && (
        <p className="absolute bottom-5 left-6 hidden font-display text-[56px] leading-none font-semibold tracking-[-0.03em] text-white/88 select-none sm:block">
          {wordmark}
        </p>
      )}
    </div>
  );
}
