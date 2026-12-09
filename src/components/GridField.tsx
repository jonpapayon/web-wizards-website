"use client";
import { useEffect, useRef } from "react";
import { W_GRID } from "./ui/LogoMark";

/**
 * Campo generativo de módulos: la misma celda cuadrada de la W de la marca.
 * Pulsos recorren las filas (mensajes que avanzan por el proceso), el cursor enciende
 * las celdas cercanas y cada tanto la W se "imprime" en amarillo. Decorativo.
 * Con movimiento reducido dibuja un solo cuadro fijo. Se pausa fuera de pantalla.
 */
export function GridField({ className = "", cell = 26, gap = 4 }: { className?: string; cell?: number; gap?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue("--field-ink").trim() || "#191919";
    const mark = css.getPropertyValue("--field-mark").trim() || "#f5e900";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = cell + gap;

    let cols = 0, rows = 0, w = 0, h = 0;
    let v = new Float32Array(0); // intensidad de tinta 0..1
    let m = new Float32Array(0); // intensidad amarilla 0..1
    let pulses: { r: number; c: number; speed: number; len: number }[] = [];
    const pointer = { x: -1e4, y: -1e4 };
    let raf = 0, visible = true, last = 0, nextStamp = 0;

    // Semilla determinista para que el cuadro fijo sea siempre igual
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas!.width = Math.round(w * dpr); canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / step) + 1; rows = Math.ceil(h / step) + 1;
      v = new Float32Array(cols * rows); m = new Float32Array(cols * rows);
      for (let i = 0; i < v.length; i++) v[i] = rnd() < 0.13 ? 0.18 + rnd() * 0.4 : 0;
      pulses = [];
      stamp();
      if (reduce) draw();
    }

    function stamp() {
      const r0 = Math.floor(rnd() * Math.max(1, rows * 0.6 - 4));
      const c0 = Math.floor(cols * 0.55 + rnd() * Math.max(1, cols * 0.45 - 6));
      W_GRID.forEach((row, r) => row.forEach((on, c) => {
        const i = (r0 + r) * cols + c0 + c;
        if (on && i < m.length) m[i] = 1;
      }));
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * step, y = r * step;
          if (m[i] > 0.02) {
            ctx!.globalAlpha = Math.min(1, m[i]);
            ctx!.fillStyle = mark;
            ctx!.fillRect(x, y, cell, cell);
          } else if (v[i] > 0.02) {
            ctx!.globalAlpha = Math.min(0.92, v[i]);
            ctx!.fillStyle = ink;
            ctx!.fillRect(x, y, cell, cell);
          }
        }
      }
      ctx!.globalAlpha = 1;
    }

    function tick(t: number) {
      raf = requestAnimationFrame(tick);
      if (!visible || t - last < 33) return; // ~30 fps basta
      const dt = Math.min(0.1, (t - last) / 1000 || 0.033);
      last = t;

      for (let i = 0; i < v.length; i++) {
        v[i] *= 1 - 1.6 * dt;
        m[i] *= 1 - 0.35 * dt;
      }
      // Pulsos: nacen a la izquierda y avanzan por su fila
      if (rnd() < 0.09 && pulses.length < 14) {
        pulses.push({ r: Math.floor(rnd() * rows), c: -1, speed: 9 + rnd() * 14, len: 2 + Math.floor(rnd() * 4) });
      }
      pulses = pulses.filter((p) => {
        p.c += p.speed * dt;
        const head = Math.floor(p.c);
        for (let k = 0; k < p.len; k++) {
          const c = head - k;
          if (c >= 0 && c < cols) {
            const i = p.r * cols + c;
            v[i] = Math.max(v[i], 0.85 - k * 0.18);
          }
        }
        return head - p.len < cols;
      });
      // Cursor: enciende un radio de celdas
      const pc = pointer.x / step, pr = pointer.y / step;
      if (pc > -5 && pr > -5) {
        const R = 3.2;
        for (let r = Math.max(0, Math.floor(pr - R)); r <= Math.min(rows - 1, Math.ceil(pr + R)); r++) {
          for (let c = Math.max(0, Math.floor(pc - R)); c <= Math.min(cols - 1, Math.ceil(pc + R)); c++) {
            const d = Math.hypot(c + 0.5 - pc, r + 0.5 - pr);
            if (d < R) {
              const i = r * cols + c;
              v[i] = Math.max(v[i], 0.7 * (1 - d / R));
            }
          }
        }
      }
      if (t > nextStamp) { stamp(); nextStamp = t + 5200; }
      draw();
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left; pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => { pointer.x = pointer.y = -1e4; };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(canvas);
      const host = canvas.parentElement ?? canvas;
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
      nextStamp = performance.now() + 5200;
      raf = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(raf); ro.disconnect(); io?.disconnect();
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerleave", onLeave);
      };
    }
    return () => ro.disconnect();
  }, [cell, gap]);

  return <canvas ref={ref} className={`field ${className}`.trim()} aria-hidden="true" />;
}
