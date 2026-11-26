import { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/themes/prism-tomorrow.css';
import type { CSSProperties } from 'react';
import { Loader } from './Loader';
import './ParallaxCardsPlayground.css';

const defaults = { size: 72, color: '#3ecf8e', endColor: '#60a5fa', gradient: true };

export default function LoaderPlayground() {
  const [options, setOptions] = useState(defaults);
  const [copyStatus, setCopyStatus] = useState('');
  const usage = `import { Loader } from './Loader';\n\n<Loader size={${options.size}} ${options.gradient ? `gradient={['${options.color}', '${options.endColor}']}` : `color="${options.color}"`} />`;
  const highlightedUsage = useMemo(() => Prism.highlight(usage, Prism.languages.tsx, 'tsx'), [usage]);
  async function copyUsage() {
    try { await navigator.clipboard.writeText(usage); setCopyStatus('Copied'); }
    catch { setCopyStatus('Copy unavailable. Select the code below.'); }
  }
  return <div className="parallax-playground">
    <div className="parallax-playground__bar"><span>Loader.tsx</span></div>
    <div className="parallax-playground__stage" role="region" aria-label="Loader preview" style={{ display: 'grid', placeItems: 'center', minHeight: 240 }}><Loader size={options.size} color={options.color} gradient={options.gradient ? [options.color, options.endColor] : undefined} /></div>
    <p className="parallax-playground__hint">The animation respects reduced-motion preferences. Pass SVG shapes as children to trace your own icon.</p>
    <div className="parallax-playground__settings">
      <div className="parallax-playground__settings-heading"><h3>Settings</h3><button type="button" onClick={() => { setOptions(defaults); setCopyStatus(''); }}>Reset</button></div>
      <div className="parallax-playground__controls">
        <label htmlFor="loader-size"><span>Size <output>{options.size}px</output></span><input id="loader-size" type="range" min="24" max="160" value={options.size} style={{ '--slider-fill': `${(options.size - 24) / 136 * 100}%` } as CSSProperties} onChange={event => { setOptions(current => ({ ...current, size: event.target.valueAsNumber })); setCopyStatus(''); }} /><span className="playground-slider__bounds" aria-hidden="true"><span>24px</span><span>160px</span></span></label>
        <label htmlFor="loader-color"><span>Color</span><input id="loader-color" type="color" value={options.color} onChange={event => { setOptions(current => ({ ...current, color: event.target.value })); setCopyStatus(''); }} /></label>
        <label htmlFor="loader-gradient"><span>Gradient</span><input id="loader-gradient" type="checkbox" checked={options.gradient} onChange={event => { setOptions(current => ({ ...current, gradient: event.target.checked })); setCopyStatus(''); }} /></label>
        {options.gradient && <label htmlFor="loader-end-color"><span>Gradient end</span><input id="loader-end-color" type="color" value={options.endColor} onChange={event => { setOptions(current => ({ ...current, endColor: event.target.value })); setCopyStatus(''); }} /></label>}
      </div>
    </div>
    <div className="parallax-playground__usage"><div><span>Usage</span><button type="button" onClick={copyUsage}>Copy usage</button></div><p role="status">{copyStatus || 'Copy Loader.tsx and loader.css from the source below.'}</p><pre tabIndex={0} className="language-tsx"><code className="language-tsx" dangerouslySetInnerHTML={{ __html: highlightedUsage }} /></pre></div>
  </div>;
}
