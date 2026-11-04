import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import './TileReveal.css';

export type TileRevealSettings = {
  columns: number;
  gap: number;
  gridWidth: number;
  tileAspect: number;
  tileRadius: number;
  direction: 'alternate' | 'up' | 'down';
  stagger: number;
  overlap: number;
  zoom: number;
  spread: number;
  scrollLength: number;
  scrub: number;
  grayscale: boolean;
};

export const TILE_REVEAL_DEFAULTS: TileRevealSettings = {
  columns: 4, gap: 28, gridWidth: 720, tileAspect: 1, tileRadius: 0,
  direction: 'alternate', stagger: .06, overlap: .6, zoom: 2.05,
  spread: .4, scrollLength: 5, scrub: .20, grayscale: false,
};

export type TileRevealProps = Partial<TileRevealSettings> & {
  images: readonly string[];
  headline?: string;
  description?: string;
  action?: ReactNode;
  scrollRoot?: HTMLElement | null;
};

export function tileRevealProgress(top: number, sectionHeight: number, viewportHeight: number) {
  return Math.max(0, Math.min(1, -top / Math.max(1, sectionHeight - viewportHeight)));
}

function phase(progress: number, start: number, end: number) {
  const value = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return value * value * (3 - 2 * value);
}

export default function TileReveal({ images, headline = 'Built for what\ncomes next', description = '', action, scrollRoot = null, ...settings }: TileRevealProps) {
  const {
    columns = TILE_REVEAL_DEFAULTS.columns, gap = TILE_REVEAL_DEFAULTS.gap,
    gridWidth = TILE_REVEAL_DEFAULTS.gridWidth, tileAspect = TILE_REVEAL_DEFAULTS.tileAspect,
    tileRadius = TILE_REVEAL_DEFAULTS.tileRadius, direction = TILE_REVEAL_DEFAULTS.direction,
    stagger = TILE_REVEAL_DEFAULTS.stagger, overlap = TILE_REVEAL_DEFAULTS.overlap,
    zoom = TILE_REVEAL_DEFAULTS.zoom, spread = TILE_REVEAL_DEFAULTS.spread,
    scrollLength = TILE_REVEAL_DEFAULTS.scrollLength, scrub = TILE_REVEAL_DEFAULTS.scrub,
    grayscale = TILE_REVEAL_DEFAULTS.grayscale,
  } = settings;
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const footer = useRef<HTMLDivElement>(null);
  const columnCount = Math.max(1, Math.min(8, Math.round(columns) || 4));
  const imageColumns = Array.from({ length: Math.min(columnCount, images.length) }, (_, column) => images.filter((_, index) => index % columnCount === column));

  useEffect(() => {
    const element: HTMLElement | null = section.current;
    const stage: HTMLDivElement | null = scene.current;
    const tiles: HTMLDivElement | null = grid.current;
    const heading: HTMLDivElement | null = copy.current;
    const details: HTMLDivElement | null = footer.current;
    if (!element || !stage || !tiles || !heading || !details) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const target = scrollRoot || window;
    const columnElements = Array.from(tiles.querySelectorAll<HTMLElement>('.tile-reveal__column'));
    let frame = 0;
    let previousTime = 0;
    let current = 0;
    let destination = 0;
    let viewport = 0;
    const read = () => {
      viewport = scrollRoot ? scrollRoot.clientHeight : window.innerHeight;
      const sectionHeight = `${viewport * Math.max(1.5, scrollLength)}px`;
      const stageHeight = `${viewport}px`;
      if (element.style.height !== sectionHeight) element.style.height = sectionHeight;
      if (stage.style.height !== stageHeight) stage.style.height = stageHeight;
      const top = scrollRoot ? scrollRoot.getBoundingClientRect().top + scrollRoot.clientTop : 0;
      return preference.matches ? 1 : tileRevealProgress(element.getBoundingClientRect().top - top, element.offsetHeight, viewport);
    };
    const paint = (progress: number) => {
      const departure = phase(progress, .38, .78);
      const scale = .78 + (Math.max(1, zoom) - .78) * departure;
      tiles.style.transform = preference.matches ? 'none' : `scale(${scale})`;
      columnElements.forEach((column, index) => {
        const delay = Math.min(.18, index / Math.max(1, columnElements.length - 1) * Math.max(0, stagger) * (1 - Math.max(0, Math.min(1, overlap))) * 3);
        const enter = phase(progress, delay, .27 + delay);
        const exit = phase(progress, .38 + delay * .4, .78 + delay * .4);
        const sign = direction === 'up' ? 1 : direction === 'down' ? -1 : index % 2 === 0 ? 1 : -1;
        const side = Math.sign(index - (columnElements.length - 1) / 2);
        const distance = (viewport + column.offsetHeight * scale) / 2 + 32;
        const baseline = sign * (column.offsetWidth / Math.max(.1, tileAspect) + gap) * .35 * enter * (1 - exit);
        const x = side * stage.clientWidth * Math.max(0, spread) * exit / scale;
        const y = sign * distance * (1 - enter - exit) / scale + baseline;
        column.style.transform = preference.matches ? 'none' : `translate(${x}px, ${y}px)`;
        column.style.opacity = String(preference.matches || enter === 0 || exit === 1 ? 0 : 1);
      });
      const lift = preference.matches ? 1 : phase(progress, .76, .94);
      const reveal = preference.matches ? 1 : phase(progress, .80, .94);
      heading.style.transform = preference.matches ? 'none' : `translateY(${-Math.min(88, viewport * .16) * lift}px)`;
      heading.style.top = preference.matches ? `${-Math.min(88, viewport * .16)}px` : '';
      details.style.opacity = String(reveal);
      details.style.transform = preference.matches ? 'none' : `translateY(${(1 - reveal) * 24}px)`;
      details.style.visibility = reveal > 0 ? 'visible' : 'hidden';
      details.inert = reveal < 1;
      details.setAttribute('aria-hidden', String(reveal < 1));
    };
    const tick = (time: number) => {
      frame = 0;
      const seconds = previousTime ? Math.max(0, Math.min(.1, (time - previousTime) / 1000)) : 1 / 60;
      previousTime = time;
      const amount = preference.matches || scrub <= 0 ? 1 : 1 - Math.exp(-seconds / scrub);
      current += (destination - current) * amount;
      if (Math.abs(destination - current) < .0001) current = destination;
      paint(current);
      if (current !== destination) frame = window.requestAnimationFrame(tick);
      else previousTime = 0;
    };
    const schedule = () => {
      destination = read();
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    current = destination = read();
    paint(current);
    target.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(scrollRoot || stage);
    return () => {
      window.cancelAnimationFrame(frame);
      target.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
      observer.disconnect();
    };
  }, [images, columnCount, gap, gridWidth, tileAspect, direction, stagger, overlap, zoom, spread, scrollLength, scrub, scrollRoot]);

  return (
    <section ref={section} className="tile-reveal" aria-label="Tile reveal">
      <div ref={scene} className="tile-reveal__scene">
        <div ref={copy} className="tile-reveal__copy">
          <h2>{headline}</h2>
          <div ref={footer} className="tile-reveal__footer" inert aria-hidden="true" style={{ visibility: 'hidden', opacity: 0 }}>
            {description && <p>{description}</p>}
            {action}
          </div>
        </div>
        <div ref={grid} className="tile-reveal__grid" aria-hidden="true" style={{ width: Math.max(120, gridWidth, imageColumns.length * 24 + Math.max(0, imageColumns.length - 1) * Math.max(0, gap)), gridTemplateColumns: `repeat(${Math.max(1, imageColumns.length)}, minmax(0, 1fr))`, gap, filter: grayscale ? 'grayscale(1)' : 'none' }}>
          {imageColumns.map((column, index) => <div key={index} className="tile-reveal__column" style={{ gap }}>
            {column.map((image, row) => <img key={`${image}-${row}`} className="tile-reveal__tile" style={{ aspectRatio: Math.max(.1, tileAspect), borderRadius: Math.max(0, tileRadius) }} src={image} alt="" />)}
          </div>)}
        </div>
      </div>
    </section>
  );
}
