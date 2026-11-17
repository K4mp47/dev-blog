"use client";

import { useEffect, useRef, useState } from "react";
import { createMovementSchedules, glyphForCoverage, HEIGHT, noise, particlePosition, WIDTH, type Glyph } from "./ascii";
import styles from "./AsciiHero.module.css";

export type AsciiHeroProps = {
  /** Text is rasterized locally; case and supported Unicode glyphs are preserved. */
  text: string;
  subtitle: string;
};

const COLORS = ["#00dce7", "#ff269b", "#ffe500", "#f6edff"];

function createGlyphs(text: string): Glyph[] {
  if (!text.trim()) return [];
  const mask = document.createElement("canvas");
  mask.width = WIDTH;
  mask.height = HEIGHT;
  const context = mask.getContext("2d", { willReadFrequently: true });
  if (!context) return [];

  const label = text.replace(/\s+/gu, " ").trim();
  context.font = '900 210px Arial, Helvetica, sans-serif';
  const measured = context.measureText(label).width;
  const size = Math.min(210, 560 / Math.max(1, measured) * 210);
  context.font = `900 ${size}px Arial, Helvetica, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.fillStyle = "white";
  const metrics = context.measureText(label);
  const baseline = 163 + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
  context.fillText(label, WIDTH / 2, baseline);
  const { data } = context.getImageData(0, 0, WIDTH, HEIGHT);
  const glyphs: Glyph[] = [];

  for (let y = 30; y < 258; y += 18) {
    for (let x = 90; x < WIDTH - 90; x += 9) {
      let alpha = 0;
      for (let dy = 0; dy < 18; dy++) {
        for (let dx = 0; dx < 9; dx++) alpha += data[((y + dy) * WIDTH + x + dx) * 4 + 3];
      }
      const seed = x * 13 + y * 37;
      const character = glyphForCoverage(alpha / (9 * 18 * 255), seed);
      if (character) glyphs.push({ x, y, character, seed: noise(seed) });
    }
  }
  return glyphs;
}

/** Jules-inspired ASCII lettering with sparse grid-moving fragments and a seamless loop. */
export function AsciiHero({ text, subtitle }: AsciiHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const glyphs = createGlyphs(text);
    const movingGlyphs = [...glyphs].sort((a, b) => b.seed - a.seed).slice(0, 3);
    const ambientGlyphs: Glyph[] = glyphs.length ? Array.from({ length: 8 }, (_, i) => {
      const seed = noise(i + 81);
      return {
        x: 90 + Math.floor(noise(i + 34) * 70) * 9,
        y: i < 4 ? 102 : 246,
        character: "MNXWc.:@"[i],
        seed: i < 4 ? seed * 0.5 : 0.5 + seed * 0.5,
      };
    }) : [];
    const particles = [...movingGlyphs, ...ambientGlyphs];
    const schedules = createMovementSchedules(particles.map((glyph) => glyph.seed));
    const movement = new Map(particles.map((glyph, i) => [glyph, schedules[i]]));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let time = 0;
    let previous: number | undefined;

    function draw() {
      if (!context || !canvas) return;
      context.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.font = 'bold 16px "Courier New", monospace';
      context.textBaseline = "top";

      for (const glyph of glyphs) {
        const moves = movement.get(glyph);
        const moving = moves !== undefined && !reducedMotion.matches;
        const position = moving ? particlePosition(glyph, time, moves!) : glyph;
        const shimmer = (1 + Math.sin(time * Math.PI / 8 + glyph.seed * 30)) / 2;
        context.fillStyle = moving ? COLORS[Math.floor(glyph.seed * 1000) % COLORS.length] : "#8151cf";
        context.globalAlpha = moving ? 1 : 0.74 + shimmer * 0.26;
        context.fillText(glyph.character, position.x, position.y);
      }

      // Eight surrounding characters share the wordmark's 9 × 18 pixel grid.
      for (const [i, glyph] of ambientGlyphs.entries()) {
        const position = particlePosition(glyph, reducedMotion.matches ? 0 : time, movement.get(glyph)!);
        context.globalAlpha = i % 4 === 0 ? 0.4 : 1;
        context.fillStyle = i % 4 === 0 ? "#8151cf" : COLORS[i % 3];
        context.fillText(glyph.character, position.x, position.y);
      }
      context.globalAlpha = 1;
    }

    function tick(now: number) {
      if (previous !== undefined) time += Math.min((now - previous) / 1000, 0.1);
      previous = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function syncAnimation() {
      cancelAnimationFrame(frame);
      previous = undefined;
      draw();
      if (!reducedMotion.matches && !document.hidden && visible) frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientWidth * HEIGHT / WIDTH * dpr));
      draw();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    });
    intersectionObserver.observe(canvas);
    reducedMotion.addEventListener("change", syncAnimation);
    document.addEventListener("visibilitychange", syncAnimation);
    window.addEventListener("resize", resize);
    resize();
    syncAnimation();
    setReady(true);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", syncAnimation);
      document.removeEventListener("visibilitychange", syncAnimation);
      window.removeEventListener("resize", resize);
    };
  }, [text]);

  return (
    <figure className={styles.hero}>
      <h1 className={ready ? styles.srOnly : undefined}>{text}</h1>
      <canvas ref={canvasRef} className={styles.canvas} width={WIDTH} height={HEIGHT} aria-hidden="true" />
      <figcaption className={styles.subtitle}>{subtitle}</figcaption>
    </figure>
  );
}
