import type { CSSProperties } from "react";
import { useState } from 'react';
import IconWave from './IconWave';
import './ParallaxCardsPlayground.css';

const defaults = { duration: 5.28, amplitude: 26, scrollTravel: 520 };
const controls = [
  { key: 'duration', label: 'Wave duration', min: 1, max: 12, step: .01, unit: 's' },
  { key: 'amplitude', label: 'Wave height', min: 0, max: 40, step: 1, unit: 'px' },
  { key: 'scrollTravel', label: 'Scroll travel', min: 0, max: 1000, step: 10, unit: 'px' },
] satisfies { key: keyof typeof defaults; label: string; min: number; max: number; step: number; unit: string }[];

export default function IconWavePlayground() {
  const [options, setOptions] = useState(defaults);
  const [paused, setPaused] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const usage = `import IconWave from './IconWave';\n\n<IconWave duration={${options.duration}} amplitude={${options.amplitude}} scrollTravel={${options.scrollTravel}} paused={${paused}} />`;

  async function copyUsage() {
    try {
      await navigator.clipboard.writeText(usage);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable. Select the code below.');
    }
  }

  return <div className="parallax-playground">
    <div className="parallax-playground__bar"><span>IconWave.tsx</span><button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Play wave' : 'Pause wave'}</button></div>
    <div className="parallax-playground__stage" role="region" aria-label="Icon wave preview"><IconWave {...options} paused={paused} /></div>
    <p className="parallax-playground__hint">Scroll the page to shift the icons horizontally. Reduced-motion preferences disable movement.</p>
    <div className="parallax-playground__settings">
      <div className="parallax-playground__settings-heading"><h3>Settings</h3><button type="button" onClick={() => { setOptions(defaults); setPaused(false); setCopyStatus(''); }}>Reset</button></div>
      <div className="parallax-playground__controls">{controls.map(control => <label key={control.key} htmlFor={`icon-wave-${control.key}`}><span>{control.label}<output>{options[control.key]}{control.unit}</output></span><input id={`icon-wave-${control.key}`} type="range" style={{ "--slider-fill": `${(options[control.key] - control.min) / (control.max - control.min) * 100}%` } as CSSProperties} min={control.min} max={control.max} step={control.step} value={options[control.key]} onChange={event => { setOptions(current => ({ ...current, [control.key]: event.target.valueAsNumber })); setCopyStatus(''); }} /><span className="playground-slider__bounds" aria-hidden="true"><span>{control.min}{control.unit}</span><span>{control.max}{control.unit}</span></span></label>)}</div>
    </div>
    <div className="parallax-playground__usage"><div><span>Usage</span><button type="button" onClick={copyUsage}>Copy usage</button></div><p role="status">{copyStatus || 'Copy IconWave.tsx and IconWave.css from the source below. Install lucide-react for the icons.'}</p><pre tabIndex={0}><code>{usage}</code></pre></div>
  </div>;
}
