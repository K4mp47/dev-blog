import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/themes/prism-tomorrow.css';
import TileReveal, { TILE_REVEAL_DEFAULTS } from './TileReveal';
import type { TileRevealSettings } from './TileReveal';
import source from './TileReveal.tsx?raw';
import './TileRevealPlayground.css';

const images = Array.from({ length: 12 }, (_, index) => ['/parallax-orbit.svg', '/parallax-terrain.svg', '/parallax-plane.svg'][(index + Math.floor(index / 4)) % 3]);
const initialHeadline = 'Built for what\ncomes next';
const initialDescription = 'A grid that assembles on scroll, then steps aside to make room for your headline.';
const initialActionLabel = 'Start building';
const controls = [
  { key: 'columns', label: 'Columns', min: 1, max: 8, step: 1 },
  { key: 'gap', label: 'Gap', min: 0, max: 80, step: 1 },
  { key: 'gridWidth', label: 'Grid width', min: 320, max: 1200, step: 20 },
  { key: 'tileAspect', label: 'Tile aspect', min: .5, max: 2, step: .05 },
  { key: 'tileRadius', label: 'Tile radius', min: 0, max: 32, step: 1 },
  { key: 'stagger', label: 'Stagger', min: 0, max: .2, step: .01 },
  { key: 'overlap', label: 'Overlap', min: 0, max: 1, step: .05 },
  { key: 'zoom', label: 'Zoom', min: 1, max: 3, step: .05 },
  { key: 'spread', label: 'Spread', min: 0, max: 1, step: .05 },
  { key: 'scrollLength', label: 'Scroll length', min: 2, max: 6, step: .1 },
  { key: 'scrub', label: 'Scrub', min: 0, max: .5, step: .01 },
] satisfies { key: Exclude<keyof TileRevealSettings, 'direction' | 'grayscale'>; label: string; min: number; max: number; step: number }[];

export default function TileRevealPlayground() {
  const [scrollRoot, setScrollRoot] = useState<HTMLDivElement | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const [options, setOptions] = useState(TILE_REVEAL_DEFAULTS);
  const [headline, setHeadline] = useState(initialHeadline);
  const [description, setDescription] = useState(initialDescription);
  const [actionLabel, setActionLabel] = useState(initialActionLabel);
  const [sourceStatus, setSourceStatus] = useState('Copy component source');
  const [usageStatus, setUsageStatus] = useState('Copy usage');
  useEffect(() => {
    const scrollContent = content.current;
    if (!scrollRoot || !scrollContent) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      lenis.current?.destroy();
      lenis.current = preference.matches ? null : new Lenis({ wrapper: scrollRoot, content: scrollContent, autoRaf: true, lerp: .06, wheelMultiplier: .8, smoothWheel: true });
    };
    syncMotion();
    preference.addEventListener('change', syncMotion);
    return () => {
      preference.removeEventListener('change', syncMotion);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, [scrollRoot]);
  const replay = () => {
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true });
    else scrollRoot?.scrollTo({ top: 0 });
  };
  const usage = `import TileReveal from './TileReveal';\n\nconst images = ${JSON.stringify(images, null, 2)};\n\n<TileReveal\n  images={images}\n  headline={${JSON.stringify(headline)}}\n  description={${JSON.stringify(description)}}\n  action={<a href="#implementation">{${JSON.stringify(actionLabel)}}</a>}\n${controls.map(control => `  ${control.key}={${options[control.key]}}`).join('\n')}\n  direction=${JSON.stringify(options.direction)}\n  grayscale={${options.grayscale}}\n/>`;
  const highlighted = useMemo(() => Prism.highlight(usage, Prism.languages.tsx, 'tsx'), [usage]);
  const copy = async (text: string, setStatus: (status: string) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Copy unavailable. Select the code below.');
    }
  };
  return (
    <div className="tile-playground">
      <div className="tile-playground__bar"><span>TileReveal.tsx</span><button type="button" onClick={() => void copy(source, setSourceStatus)} aria-label={sourceStatus} title={sourceStatus}>
        {sourceStatus === 'Copied' ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4"/></svg>}
      </button></div>
      <div ref={setScrollRoot} className="tile-playground__viewport" role="region" aria-label="Scrollable tile reveal preview" tabIndex={0}>
        <div ref={content}><TileReveal images={images} headline={headline} description={description} action={<a href="#implementation">{actionLabel}</a>} {...options} scrollRoot={scrollRoot} /></div>
      </div>
      <p className="tile-playground__hint">Scroll inside the preview. Columns assemble, zoom outward, then reveal the action.</p>
      <div className="tile-playground__settings">
        <div className="tile-playground__heading"><h3>Settings</h3><div><button type="button" onClick={replay}>Replay</button><button type="button" onClick={() => { setOptions(TILE_REVEAL_DEFAULTS); setHeadline(initialHeadline); setDescription(initialDescription); setActionLabel(initialActionLabel); setUsageStatus('Copy usage'); replay(); }}>Reset</button></div></div>
        <div className="tile-playground__controls">
          {controls.map(control => <label key={control.key} htmlFor={`tile-${control.key}`}><span>{control.label}<output>{options[control.key]}</output></span><input id={`tile-${control.key}`} type="range" style={{ "--slider-fill": `${(options[control.key] - control.min) / (control.max - control.min) * 100}%` } as CSSProperties} min={control.min} max={control.max} step={control.step} value={options[control.key]} onChange={event => { setOptions(current => ({ ...current, [control.key]: event.target.valueAsNumber })); setUsageStatus('Copy usage'); }} /><span className="playground-slider__bounds" aria-hidden="true"><span>{control.min}</span><span>{control.max}</span></span></label>)}
          <label htmlFor="tile-direction"><span>Direction</span><select id="tile-direction" value={options.direction} onChange={event => { const direction = event.target.value; if (direction === 'alternate' || direction === 'up' || direction === 'down') setOptions(current => ({ ...current, direction })); setUsageStatus('Copy usage'); }}><option value="alternate">Alternate</option><option value="up">Up</option><option value="down">Down</option></select></label>
          <label className="tile-playground__toggle" htmlFor="tile-grayscale"><span>Grayscale</span><input id="tile-grayscale" type="checkbox" checked={options.grayscale} onChange={event => { const grayscale = event.target.checked; setOptions(current => ({ ...current, grayscale })); setUsageStatus('Copy usage'); }} /></label>
        </div>
        <p className="tile-playground__note">Overlap brings column timings closer together. Scrub controls how quickly the animation catches up with scrolling.</p>
        <label className="tile-playground__headline" htmlFor="tile-headline">Headline<textarea id="tile-headline" maxLength={120} rows={2} value={headline} onChange={event => { setHeadline(event.target.value); setUsageStatus('Copy usage'); }} /></label>
        <label className="tile-playground__headline" htmlFor="tile-description">Description<input id="tile-description" maxLength={180} value={description} onChange={event => { setDescription(event.target.value); setUsageStatus('Copy usage'); }} /></label>
        <label className="tile-playground__headline" htmlFor="tile-action-label">Button text<input id="tile-action-label" maxLength={60} value={actionLabel} onChange={event => { setActionLabel(event.target.value); setUsageStatus('Copy usage'); }} /></label>
      </div>
      <div className="tile-playground__usage"><div className="tile-playground__heading"><span>Usage</span><button type="button" onClick={() => void copy(usage, setUsageStatus)}>Copy usage</button></div><p role="status">{usageStatus === 'Copy usage' ? 'Copy the component and CSS below, then add this code.' : usageStatus}</p><pre className="language-tsx" tabIndex={0}><code className="language-tsx" dangerouslySetInnerHTML={{ __html: highlighted }} /></pre></div>
      <span className="tile-playground__status" role="status">{sourceStatus === 'Copy component source' ? '' : sourceStatus}</span>
    </div>
  );
}
