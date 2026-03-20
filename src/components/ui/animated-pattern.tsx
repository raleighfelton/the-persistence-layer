"use client";

import { useEffect, useRef } from "react";

interface AnimatedPatternProps {
  index: number;
  className?: string;
}

export function AnimatedPattern({ index, className = "" }: AnimatedPatternProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();

    const start = performance.now();
    const color = "rgba(58, 61, 82,";

    const animations: Record<number, (t: number, w: number, h: number) => void> = {
      // 0: Concentric rings that ripple outward — breathing, expanding memory decay
      0: (t, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        const maxR = Math.max(w, h) * 0.48;
        for (let i = 0; i < 25; i++) {
          const baseR = (i / 25) * maxR;
          const ripple = Math.sin(t * 0.5 - i * 0.25) * 6;
          const r = baseR + ripple;
          const wobble = Math.sin(t * 0.3 + i * 0.5) * 2;
          const alpha = 0.06 + Math.sin(t * 0.4 + i * 0.3) * 0.03;
          ctx.beginPath();
          ctx.strokeStyle = `${color} ${Math.max(0.02, alpha)})`;
          ctx.lineWidth = 0.8;
          // Slight elliptical wobble
          ctx.ellipse(cx, cy, Math.max(1, r + wobble), Math.max(1, r - wobble), t * 0.02, 0, Math.PI * 2);
          ctx.stroke();
        }
      },

      // 1: Grid cells that light up in waves — a living tapestry
      1: (t, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 14;
        const rows = 10;
        const cellW = w / cols;
        const cellH = h / rows;
        const pad = 3;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const wave1 = Math.sin(t * 0.6 + c * 0.4 + r * 0.3);
            const wave2 = Math.cos(t * 0.4 - c * 0.2 + r * 0.5);
            const alpha = 0.03 + (wave1 * 0.5 + 0.5) * 0.12 + (wave2 * 0.5 + 0.5) * 0.05;
            const scale = 0.7 + (wave1 * 0.5 + 0.5) * 0.3;
            const sw = (cellW - pad * 2) * scale;
            const sh = (cellH - pad * 2) * scale;
            const x = c * cellW + (cellW - sw) / 2;
            const y = r * cellH + (cellH - sh) / 2;
            ctx.strokeStyle = `${color} ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.strokeRect(x, y, sw, sh);
          }
        }
      },

      // 2: Single continuous spiral that draws itself — hyperfocus in motion
      2: (t, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        const maxPoints = 600;
        const drawProgress = ((t * 0.15) % 1); // loops
        const visiblePoints = Math.floor(maxPoints * 0.7 + maxPoints * 0.3 * (Math.sin(t * 0.3) * 0.5 + 0.5));
        ctx.beginPath();
        ctx.strokeStyle = `${color} 0.1)`;
        ctx.lineWidth = 0.7;
        for (let i = 0; i < visiblePoints; i++) {
          const angle = i * 0.05 + t * 0.2;
          const r = i * 0.22;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Glowing head of the spiral
        const headAngle = visiblePoints * 0.05 + t * 0.2;
        const headR = visiblePoints * 0.22;
        const hx = cx + Math.cos(headAngle) * headR;
        const hy = cy + Math.sin(headAngle) * headR;
        ctx.beginPath();
        ctx.arc(hx, hy, 2, 0, Math.PI * 2);
        ctx.fillStyle = `${color} 0.15)`;
        ctx.fill();
      },

      // 3: Vertical lines that bend like curtains in wind — translation errors
      3: (t, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const lines = 35;
        const gap = w / lines;
        for (let i = 0; i < lines; i++) {
          const x = i * gap + gap / 2;
          ctx.beginPath();
          ctx.strokeStyle = `${color} ${i % 4 === 0 ? 0.03 : 0.08})`;
          ctx.lineWidth = 0.7;
          const points = 40;
          for (let j = 0; j <= points; j++) {
            const y = (j / points) * h;
            const bend = Math.sin(t * 0.5 + i * 0.3 + j * 0.08) * 8
              + Math.sin(t * 0.3 - i * 0.15 + j * 0.12) * 5;
            // Some lines break/gap — translation errors
            const gap = Math.sin(t * 0.2 + i * 1.7) > 0.7 && j > points * 0.3 && j < points * 0.5;
            if (gap) {
              ctx.stroke();
              ctx.beginPath();
              continue;
            }
            if (j === 0) ctx.moveTo(x + bend, y);
            else ctx.lineTo(x + bend, y);
          }
          ctx.stroke();
        }
      },

      // 4: Tessellating triangles that shift and rotate — stimming patterns
      4: (t, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 14;
        const rows = 10;
        const cellW = w / cols;
        const cellH = h / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cx = c * cellW + cellW / 2;
            const cy = r * cellH + cellH / 2;
            const phase = c * 0.4 + r * 0.3;
            const rotation = Math.sin(t * 0.3 + phase) * 0.3;
            const scale = 0.5 + Math.sin(t * 0.4 + phase * 1.3) * 0.15;
            const size = Math.min(cellW, cellH) * scale * 0.45;
            const alpha = 0.04 + Math.sin(t * 0.5 + phase) * 0.04;

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rotation);
            ctx.beginPath();
            for (let v = 0; v < 3; v++) {
              const a = (v / 3) * Math.PI * 2 - Math.PI / 2;
              const px = Math.cos(a) * size;
              const py = Math.sin(a) * size;
              if (v === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = `${color} ${Math.max(0.02, alpha)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
            ctx.restore();
          }
        }
      },

      // 5: Text-like lines that type/erase — witness statement being written
      5: (t, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const lines = 22;
        const lineH = h / (lines + 2);
        const marginL = w * 0.08;
        const maxW = w * 0.84;
        for (let i = 0; i < lines; i++) {
          const y = lineH * (i + 1.5);
          // Each line has its own "typed" width that oscillates
          const baseLen = 0.4 + ((i * 137 + 50) % 100) / 100 * 0.55;
          const typePhase = t * 0.4 - i * 0.15;
          const typed = Math.max(0.1, baseLen + Math.sin(typePhase) * 0.15);
          const lineW = maxW * typed;

          // Cursor blink at the end of the active line
          const activeLineIdx = Math.floor((t * 0.8) % lines);
          const isActive = i === activeLineIdx;

          ctx.beginPath();
          ctx.strokeStyle = `${color} ${0.06 + Math.sin(t * 0.3 + i * 0.4) * 0.03})`;
          ctx.lineWidth = isActive ? 1.2 : 0.7;
          ctx.moveTo(marginL, y);
          ctx.lineTo(marginL + lineW, y);
          ctx.stroke();

          // Blinking cursor on active line
          if (isActive && Math.sin(t * 4) > 0) {
            ctx.beginPath();
            ctx.moveTo(marginL + lineW + 3, y - lineH * 0.3);
            ctx.lineTo(marginL + lineW + 3, y + lineH * 0.3);
            ctx.strokeStyle = `${color} 0.15)`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      },
    };

    const render = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      animations[index]?.(t, w, h);
      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [index]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
