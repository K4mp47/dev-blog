import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import './ParallaxCards.css';

export type ParallaxCardItem = {
  id: string;
  title: string;
  image: string;
  description?: string;
};

export type ParallaxCardsProps = {
  items: readonly ParallaxCardItem[];
  tilt?: number;
  radius?: number;
};

type CardPosition = { x: number; y: number; width: number; height: number; depth: number };

const positions: readonly CardPosition[] = [
  { x: 0, y: 0, width: 24, height: 39, depth: 1 },
  { x: 76, y: 0, width: 24, height: 32, depth: .95 },
  { x: 0, y: 64, width: 17, height: 36, depth: .9 },
  { x: 83, y: 70, width: 17, height: 30, depth: .85 },
  { x: 40, y: 0, width: 20, height: 24, depth: .8 },
  { x: 43, y: 77, width: 15, height: 20, depth: .75 },
  { x: 19, y: 26, width: 13, height: 17, depth: .4 },
  { x: 68, y: 25, width: 11, height: 15, depth: .45 },
  { x: 0, y: 39, width: 11, height: 25, depth: .65 },
  { x: 88, y: 41, width: 12, height: 22, depth: .6 },
  { x: 22, y: 62, width: 9, height: 12, depth: .3 },
  { x: 68, y: 63, width: 8, height: 11, depth: .25 },
];

function cardLayout(count: number): readonly CardPosition[] {
  if (count === 0) return [];
  if (count === 12) return positions;
  if (count === 1) return [{ x: 34, y: 28, width: 32, height: 44, depth: 1 }];
  if (count === 2) return [
    { x: 14, y: 31, width: 28, height: 38, depth: 1 },
    { x: 58, y: 31, width: 28, height: 38, depth: .95 },
  ];
  const radius = count <= 4 ? 24 : count <= 8 ? 31 : 35;
  const width = count <= 4 ? 28 : count <= 8 ? 22 : 18;
  const height = count <= 4 ? 38 : count <= 8 ? 30 : 24;
  const layout = Array.from({ length: count }, (_, index) => {
    const angle = index * Math.PI * 2 / count - Math.PI / 2;
    const depth = .95 - index % 3 * .15;
    const scale = .85 + depth * .15;
    return {
      x: 50 + Math.cos(angle) * radius - width * scale / 2,
      y: 50 + Math.sin(angle) * radius - height * scale / 2,
      width: width * scale,
      height: height * scale,
      depth,
    };
  });
  const centerX = (Math.min(...layout.map(card => card.x)) + Math.max(...layout.map(card => card.x + card.width))) / 2;
  const centerY = (Math.min(...layout.map(card => card.y)) + Math.max(...layout.map(card => card.y + card.height))) / 2;
  return layout.map(card => ({ ...card, x: card.x + 50 - centerX, y: card.y + 50 - centerY }));
}

function applyPointer(element: HTMLElement, layout: readonly CardPosition[], x: number, y: number, tilt: number) {
  element.querySelectorAll<HTMLElement>('.parallax-cards__card').forEach((card, index) => {
    const { depth } = layout[index];
    card.style.setProperty('--pointer-x', `${x * tilt * depth * 2.2}px`);
    card.style.setProperty('--pointer-y', `${y * tilt * depth * 2.2}px`);
    card.style.setProperty('--rotate-x', `${-y * tilt * depth * .16}deg`);
    card.style.setProperty('--rotate-y', `${x * tilt * depth * .16}deg`);
  });
}

export default function ParallaxCards({ items, tilt = 8, radius = 16 }: ParallaxCardsProps) {
  const layout = cardLayout(items.length);
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const closing = useRef(false);
  const revealed = useRef(new Set<string>());
  const entrances = useRef(new Map<string, Animation>());
  const [selection, setSelection] = useState<{
    item: ParallaxCardItem;
    trigger: HTMLButtonElement;
    origin: DOMRect;
  } | null>(null);

  useEffect(() => {
    const modal = dialog.current;
    if (!selection || !modal) return;
    closing.current = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previousOverflow = document.documentElement.style.overflow;
    const scene = root.current?.getBoundingClientRect();
    if (!scene) return;
    document.documentElement.style.overflow = 'hidden';
    const aspect = selection.origin.width / selection.origin.height;
    const width = Math.min(scene.width * (scene.width < 600 ? .78 : .44), 640, scene.height * .72 * aspect, window.innerWidth - 32, (window.innerHeight - 32) * aspect);
    const height = width / aspect;
    modal.style.width = `${width}px`;
    modal.style.height = `${height}px`;
    modal.style.left = `${Math.max(16, Math.min(window.innerWidth - width - 16, scene.left + (scene.width - width) / 2))}px`;
    modal.style.top = `${Math.max(16, Math.min(window.innerHeight - height - 16, scene.top + (scene.height - height) / 2))}px`;
    modal.showModal();
    const target = modal.getBoundingClientRect();
    const origin = selection.origin;
    if (!preference.matches) {
      animation.current = modal.animate([
        { transform: `translate(${origin.left + origin.width / 2 - target.left - target.width / 2}px, ${origin.top + origin.height / 2 - target.top - target.height / 2}px) scale(${origin.width / target.width}, ${origin.height / target.height})`, opacity: .5 },
        { transform: 'translate(0, 0) scale(1, 1)', opacity: 1 },
      ], { duration: 360, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
    }
    const syncMotion = () => {
      if (preference.matches) animation.current?.finish();
    };
    preference.addEventListener('change', syncMotion);
    const closeOnResize = () => setSelection(null);
    window.addEventListener('resize', closeOnResize);
    return () => {
      preference.removeEventListener('change', syncMotion);
      window.removeEventListener('resize', closeOnResize);
      animation.current?.cancel();
      animation.current = null;
      modal.close();
      document.documentElement.style.overflow = previousOverflow;
      if (selection.trigger.isConnected) selection.trigger.focus({ preventScroll: true });
    };
  }, [selection]);

  useEffect(() => {
    if (selection && !items.some(item => item.id === selection.item.id)) setSelection(null);
  }, [items, selection]);

  const dismiss = async () => {
    if (closing.current || !selection) return;
    closing.current = true;
    const activeAnimation = animation.current;
    if (activeAnimation && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      activeAnimation.reverse();
      try {
        await activeAnimation.finished;
      } catch {
        return;
      }
    }
    setSelection(null);
  };

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const ids = new Set(items.map(item => item.id));
    for (const id of revealed.current) {
      if (!ids.has(id)) {
        entrances.current.get(id)?.cancel();
        entrances.current.delete(id);
        revealed.current.delete(id);
      }
    }
    const scene = element.getBoundingClientRect();
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    element.querySelectorAll<HTMLElement>('.parallax-cards__card').forEach((card, index) => {
      const id = items[index].id;
      if (revealed.current.has(id)) return;
      revealed.current.add(id);
      if (preference.matches) return;
      const bounds = card.getBoundingClientRect();
      const entrance = card.animate([
        { translate: `${scene.left + scene.width / 2 - bounds.left - bounds.width / 2}px ${scene.top + scene.height / 2 - bounds.top - bounds.height / 2}px`, scale: .65, opacity: 0 },
        { translate: '0px 0px', scale: 1, opacity: 1 },
      ], { duration: 850, delay: index * 28, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' });
      entrances.current.set(id, entrance);
    });
  }, [items]);

  useEffect(() => () => {
    entrances.current.forEach(entrance => entrance.cancel());
    entrances.current.clear();
    revealed.current.clear();
  }, []);

  useEffect(() => {
    const element: HTMLDivElement | null = root.current;
    if (!element) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      reducedMotion.current = preference.matches;
      if (preference.matches) {
        pointer.current = { x: 0, y: 0 };
        entrances.current.forEach(entrance => entrance.finish());
      }
      applyPointer(element, layout, pointer.current.x, pointer.current.y, preference.matches ? 0 : tilt);
    };
    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, [items, tilt]);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (selection || reducedMotion.current || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    pointer.current = { x, y };
    applyPointer(event.currentTarget, layout, x, y, tilt);
  };
  const reset = (event: PointerEvent<HTMLDivElement>) => {
    pointer.current = { x: 0, y: 0 };
    applyPointer(event.currentTarget, layout, 0, 0, tilt);
  };

  return (
    <div ref={root} className="parallax-cards" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      {items.map((item, index) => {
        const position = layout[index];
        return <article key={item.id} className="parallax-cards__card" style={{
          left: `min(${position.x}%, calc(100% - max(44px, ${position.width}%)))`,
          zIndex: Math.round(position.depth * 10),
          top: `${position.y}%`, width: `max(44px, ${position.width}%)`, height: `max(44px, ${position.height}%)`,
        }}>
          <div className="parallax-cards__surface" style={{ borderRadius: radius, visibility: selection?.item.id === item.id ? 'hidden' : 'visible', filter: `blur(${(1 - position.depth) * .55}px)`, opacity: .8 + position.depth * .2 }}>
            <img className="parallax-cards__image" src={item.image} alt="" loading="lazy" />
            <button
              type="button"
              className="parallax-cards__select"
              aria-label={`Open ${item.title}`}
              aria-haspopup="dialog"
              onClick={event => setSelection({ item, trigger: event.currentTarget, origin: event.currentTarget.getBoundingClientRect() })}
            />
          </div>
        </article>;
      })}
      <dialog
        ref={dialog}
        data-lenis-prevent=""
        className="parallax-cards__dialog"
        style={{ borderRadius: radius }}
        aria-label={selection?.item.title || 'Card preview'}
        onCancel={event => { event.preventDefault(); void dismiss(); }}
        onClick={event => { if (event.target === event.currentTarget) void dismiss(); }}
        onClose={() => { if (!dialog.current?.open) setSelection(null); }}
        onWheel={event => event.stopPropagation()}
      >
        {selection && <div className="parallax-cards__detail">
          <img src={selection.item.image} alt={selection.item.title} />
          <button type="button" className="parallax-cards__close" onClick={() => void dismiss()} aria-label="Close card">×</button>
        </div>}
      </dialog>
    </div>
  );
}
