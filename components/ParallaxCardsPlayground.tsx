import type { CSSProperties } from "react";
import { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/themes/prism-tomorrow.css';
import ParallaxCards from './ParallaxCards';
import componentSource from './ParallaxCards.tsx?raw';
import type { ParallaxCardItem } from './ParallaxCards';
import './ParallaxCardsPlayground.css';

const sampleItems: ParallaxCardItem[] = Array.from({ length: 12 }, (_, index) => ({
  id: `card-${index + 1}`,
  title: `Card ${index + 1}`,
  image: ['/parallax-orbit.svg', '/parallax-terrain.svg', '/parallax-plane.svg'][index % 3],
}));
const defaults = { tilt: 8, radius: 16 };
const defaultCount = 12;
const controls = [
  { key: 'tilt', label: 'Pointer tilt', min: 0, max: 18, unit: '°' },
  { key: 'radius', label: 'Corner radius', min: 0, max: 48, unit: 'px' },
] satisfies { key: keyof typeof defaults; label: string; min: number; max: number; unit: string }[];

export default function ParallaxCardsPlayground() {
  const [options, setOptions] = useState(defaults);
  const [cardCount, setCardCount] = useState(defaultCount);
  const [firstTitle, setFirstTitle] = useState(sampleItems[0].title);
  const items = useMemo(() => sampleItems.slice(0, cardCount).map((item, index) => index === 0 ? { ...item, title: firstTitle } : item), [cardCount, firstTitle]);
  const [copyStatus, setCopyStatus] = useState('Copy usage');
  const [sourceStatus, setSourceStatus] = useState('');
  const usage = `import ParallaxCards from './ParallaxCards';\nimport './ParallaxCards.css';\n\nconst items = ${JSON.stringify(items, null, 2)};\n\n<ParallaxCards\n  items={items}\n  tilt={${options.tilt}}\n  radius={${options.radius}}\n/>`;
  const highlightedUsage = useMemo(() => Prism.highlight(usage, Prism.languages.tsx, 'tsx'), [usage]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(usage);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable. Select the code below.');
    }
  };
  const copySource = async () => {
    try {
      await navigator.clipboard.writeText(componentSource);
      setSourceStatus('Copied');
    } catch {
      setSourceStatus('Copy unavailable. Use the source code section below.');
    }
  };
  return (
    <div className="parallax-playground">
      <div className="parallax-playground__bar">
        <span>ParallaxCards.tsx</span>
        <button type="button" onClick={copySource} aria-label="Copy component source" title={sourceStatus || 'Copy component source'}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {sourceStatus === 'Copied'
              ? <path className="text-green-500" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />}
          </svg>
        </button>
        <span className="sr-only" role="status">{sourceStatus}</span>
      </div>
      <div className="parallax-playground__stage" role="region" aria-label="Parallax cards preview">
        <ParallaxCards items={items} {...options} />
      </div>
      <p className="parallax-playground__hint">Move your pointer. Click a card to open it.</p>
      <div className="parallax-playground__settings">
        <div className="parallax-playground__settings-heading"><h3>Settings</h3><button type="button" onClick={() => { setOptions(defaults); setCardCount(defaultCount); setFirstTitle(sampleItems[0].title); setCopyStatus('Copy usage'); }}>Reset</button></div>
        <div className="parallax-playground__controls">
          <label htmlFor="parallax-count"><span>Card count<output>{cardCount}</output></span><input id="parallax-count" type="range" style={{ "--slider-fill": `${(cardCount - 1) / (sampleItems.length - 1) * 100}%` } as CSSProperties} min={1} max={sampleItems.length} step={1} value={cardCount} onChange={event => { setCardCount(event.target.valueAsNumber); setCopyStatus('Copy usage'); }} /><span className="playground-slider__bounds" aria-hidden="true"><span>1</span><span>{sampleItems.length}</span></span></label>
          {controls.map(control => <label key={control.key} htmlFor={`parallax-${control.key}`}><span>{control.label}<output>{options[control.key]}{control.unit}</output></span><input id={`parallax-${control.key}`} type="range" style={{ "--slider-fill": `${(options[control.key] - control.min) / (control.max - control.min) * 100}%` } as CSSProperties} min={control.min} max={control.max} value={options[control.key]} onChange={event => { setOptions(current => ({ ...current, [control.key]: event.target.valueAsNumber })); setCopyStatus('Copy usage'); }} /><span className="playground-slider__bounds" aria-hidden="true"><span>{control.min}{control.unit}</span><span>{control.max}{control.unit}</span></span></label>)}
        </div>
        <label className="parallax-playground__title" htmlFor="parallax-title">First card title<input id="parallax-title" maxLength={60} value={firstTitle} onChange={event => { setFirstTitle(event.target.value); setCopyStatus('Copy usage'); }} /></label>
      </div>
      <div className="parallax-playground__usage"><div><span>Usage</span><button type="button" onClick={copy}>Copy usage</button></div><p role="status">{copyStatus === 'Copy usage' ? 'Copy the component and CSS below, then add this code.' : copyStatus}</p><pre tabIndex={0} className="language-tsx"><code className="language-tsx" dangerouslySetInnerHTML={{ __html: highlightedUsage }} /></pre></div>
    </div>
  );
}
