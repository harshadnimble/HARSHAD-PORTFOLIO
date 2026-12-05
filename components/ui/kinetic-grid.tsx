"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";

interface Ripple {
  x: number;
  y: number;
  born: number;
}

const CELL = 56;
const INFLUENCE = 250;

export default function KineticGrid({
  children,
  className = "",
  globalColor = "lime",
}: {
  children?: ReactNode;
  className?: string;
  globalColor?: "default" | "monochrome" | "lime";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });
  const targetRef = useRef({ x: -1000, y: -1000 });
  const ripplesRef = useRef<Ripple[]>([]);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });

  const draw = useCallback((time: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const { width, height, dpr } = sizeRef.current;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#050605";
    context.fillRect(0, 0, width, height);
    const ambientGlow = context.createRadialGradient(width * 0.2, height * 0.72, 0, width * 0.2, height * 0.72, Math.max(width, height) * 0.72);
    ambientGlow.addColorStop(0, "rgba(93, 126, 30, 0.25)");
    ambientGlow.addColorStop(0.58, "rgba(47, 63, 20, 0.12)");
    ambientGlow.addColorStop(1, "rgba(5, 6, 5, 0)");
    context.fillStyle = ambientGlow;
    context.fillRect(0, 0, width, height);

    const pointer = pointerRef.current;
    const target = targetRef.current;
    pointer.x += (target.x - pointer.x) * 0.13;
    pointer.y += (target.y - pointer.y) * 0.13;
    const points: { x: number; y: number; strength: number }[] = [];
    const columns = Math.ceil(width / CELL) + 1;
    const rows = Math.ceil(height / CELL) + 1;
    const nowActive = Math.hypot(target.x - pointer.x, target.y - pointer.y) > 0.7;

    for (let row = 0; row <= rows; row++) {
      for (let col = 0; col <= columns; col++) {
        const x = col * CELL;
        const y = row * CELL;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const strength = Math.max(0, 1 - distance / INFLUENCE);
        const pin = Math.min(col / 1.5, (columns - col) / 1.5, row / 1.5, (rows - row) / 1.5, 1);
        const warp = strength * strength * 21 * pin;
        let rippleX = 0;
        let rippleY = 0;
        for (const ripple of ripplesRef.current) {
          const rx = x - ripple.x;
          const ry = y - ripple.y;
          const radial = Math.hypot(rx, ry);
          const age = (time - ripple.born) / 1000;
          const ring = radial - age * 360;
          if (Math.abs(ring) < 46 && radial > 0) {
            const amount = (1 - Math.abs(ring) / 46) * Math.max(0, 1 - age / 1.4) * 13 * pin;
            rippleX += (rx / radial) * amount;
            rippleY += (ry / radial) * amount;
          }
        }
        points.push({ x: x - (distance ? dx / distance : 0) * warp + rippleX, y: y - (distance ? dy / distance : 0) * warp + rippleY, strength: strength * pin });
      }
    }

    const index = (row: number, col: number) => row * (columns + 1) + col;
    context.lineWidth = 0.75;
    for (let row = 0; row <= rows; row++) {
      for (let col = 0; col <= columns; col++) {
        const point = points[index(row, col)];
        if (!point) continue;
        for (const [nextRow, nextCol] of [[row, col + 1], [row + 1, col]] as const) {
          const next = points[index(nextRow, nextCol)];
          if (!next) continue;
          const active = (point.strength + next.strength) / 2;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(next.x, next.y);
          context.strokeStyle = active > 0.025
            ? `rgba(194,242,46,${0.2 + active * 0.68})`
            : "rgba(224, 231, 202, 0.16)";
          context.lineWidth = 0.65 + active * 0.9;
          context.stroke();
        }
        context.beginPath();
        context.arc(point.x, point.y, 1 + point.strength * 1.4, 0, Math.PI * 2);
        context.fillStyle = point.strength > 0.025
          ? `rgba(214,255,103,${0.35 + point.strength * 0.65})`
          : "rgba(226, 235, 207, 0.34)";
        context.fill();
      }
    }

    ripplesRef.current = ripplesRef.current.filter((ripple) => time - ripple.born < 1450);
    const keepAnimating = nowActive || ripplesRef.current.length > 0;
    if (keepAnimating) frameRef.current = requestAnimationFrame(draw);
    else frameRef.current = null;
  }, []);

  const scheduleDraw = useCallback(() => {
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(draw);
  }, [draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      sizeRef.current = { width, height, dpr };
      scheduleDraw();
    };
    const move = (event: MouseEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY };
      if (!reducedMotion) scheduleDraw();
    };
    const click = (event: MouseEvent) => {
      if (reducedMotion) return;
      ripplesRef.current.push({ x: event.clientX, y: event.clientY, born: performance.now() });
      scheduleDraw();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("click", click);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", click);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [scheduleDraw]);

  const background = globalColor === "default" ? "#161618" : "#050605";

  return (
    <div className={`relative isolate min-h-screen w-full ${className}`} style={{ backgroundColor: background }}>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
