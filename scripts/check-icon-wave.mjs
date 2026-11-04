import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../components/IconWave.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX,
} }).outputText;
function load(react, globals = {}) {
  const module = { exports: {} };
  vm.runInNewContext(compiled, { exports: module.exports, require: name => name.endsWith('.css') ? {} : name === 'react' ? react : require(name), ...globals });
  return module.exports.default;
}
const IconWave = load(React);
const render = props => renderToStaticMarkup(React.createElement(IconWave, props));
const html = render({});
assert.equal((html.match(/<svg/g) || []).length, 21);
assert.equal(render({}), html, 'Icon order stays deterministic');
assert.match(html, /--wave-duration:5.28s/);
assert.match(html, /--wave-amplitude:26px/);
assert.match(render({ amplitude: 999, duration: -1, paused: true }), /--wave-duration:0.5s;--wave-amplitude:40px/);
assert.match(render({ duration: NaN, amplitude: Infinity }), /--wave-duration:5.28s;--wave-amplitude:26px/);
assert.match(render({ paused: true }), /data-paused="true"/);

const values = new Map();
const classes = new Set();
let sectionTop = 100;
const section = { getBoundingClientRect: () => ({ top: sectionTop, height: 344 }), classList: {
  toggle(name, enabled) { enabled ? classes.add(name) : classes.delete(name); },
  remove(name) { classes.delete(name); },
} };
const track = { style: { setProperty: (name, value) => values.set(name, value) } };
const listeners = new Map();
const frames = new Map();
let nextFrame = 0;
let effect;
let observed;
let disconnected = false;
let preferenceListener;
const preference = { matches: false, addEventListener(_, fn) { preferenceListener = fn; }, removeEventListener() { preferenceListener = undefined; } };
const window = {
  innerHeight: 1000, innerWidth: 1200, matchMedia: () => preference,
  addEventListener: (name, fn) => listeners.set(name, fn),
  removeEventListener: name => listeners.delete(name),
  requestAnimationFrame(fn) { frames.set(++nextFrame, fn); return nextFrame; },
  cancelAnimationFrame(id) { frames.delete(id); },
};
let refs = 0;
const Mounted = load({
  useRef: () => ({ current: refs++ % 2 === 0 ? section : track }),
  useMemo: fn => fn(), useEffect: fn => { effect = fn; },
}, { window, IntersectionObserver: class {
  constructor(fn) { observed = fn; }
  observe(element) { assert.equal(element, section); }
  disconnect() { disconnected = true; }
} });
Mounted({});
let cleanup = effect();
observed([{ isIntersecting: true }]);
assert(classes.has('is-visible'));
assert.equal(frames.size, 1);
listeners.get('scroll')();
assert.equal(frames.size, 1, 'Scroll events share a frame');
let time = 0;
function tick(elapsed = 1000 / 60) {
  time += elapsed;
  for (const [id, fn] of [...frames]) { frames.delete(id); fn(time); }
}
tick();
const expected = Math.min(520, 1200 * .38) * (.5 - 900 / 1344);
assert.equal(values.get('--scroll-x'), `${expected}px`);
assert.equal(frames.size, 0, 'Stationary wave does not keep requesting frames');
sectionTop = -300;
listeners.get('scroll')();
tick();
const target = Math.min(520, 1200 * .38) * (.5 - 1300 / 1344);
let current = parseFloat(values.get('--scroll-x'));
assert(current < expected && current > target, 'Scroll approaches the target without jumping');
for (let index = 0; index < 100 && frames.size; index++) {
  const previous = current;
  tick();
  current = parseFloat(values.get('--scroll-x'));
  assert(current <= previous && current >= target, 'Easing never overshoots');
}
assert.equal(current, target, 'Wave settles at the correct scroll position');
assert.equal(frames.size, 0, 'Easing stops after settling');
sectionTop = 100;
listeners.get('scroll')();
tick();
assert(parseFloat(values.get('--scroll-x')) > target, 'Reverse scroll changes direction smoothly');
observed([{ isIntersecting: false }]);
assert.equal(frames.size, 0, 'Offscreen wave cancels easing');
observed([{ isIntersecting: true }]);
tick();
preference.matches = true;
preferenceListener();
assert.equal(values.get('--scroll-x'), '0px');
listeners.get('scroll')();
assert.equal(frames.size, 0);
preference.matches = false;
preferenceListener();
assert.equal(frames.size, 1);
cleanup();
assert.equal(frames.size, 0);
assert.equal(listeners.size, 0);
assert.equal(preferenceListener, undefined);
assert(disconnected);
assert(!classes.has('is-visible'));
Mounted({ paused: true });
cleanup = effect();
observed([{ isIntersecting: true }]);
listeners.get('scroll')();
assert.equal(frames.size, 0, 'Paused wave does not track scroll');
cleanup();
console.log('IconWave render, bounds, scroll, pause, reduced motion and cleanup passed.');

const playgroundSource = readFileSync(new URL('../components/IconWavePlayground.tsx', import.meta.url), 'utf8');
const playgroundCompiled = ts.transpileModule(playgroundSource, { compilerOptions: {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX,
} }).outputText;
const states = [];
let stateIndex = 0;
const playgroundModule = { exports: {} };
vm.runInNewContext(playgroundCompiled, {
  exports: playgroundModule.exports,
  require: name => name.endsWith('.css') ? {} : name === './IconWave' ? { default: IconWave } : name === 'react' ? {
    useState(initial) {
      const index = stateIndex++;
      if (!(index in states)) states[index] = initial;
      return [states[index], value => { states[index] = typeof value === 'function' ? value(states[index]) : value; }];
    },
  } : require(name),
});
const tree = () => { stateIndex = 0; return playgroundModule.exports.default(); };
function nodes(node) {
  if (!node || typeof node !== 'object') return [];
  const children = [node.props?.children].flat(Infinity);
  return [node, ...children.flatMap(nodes)];
}
const find = predicate => nodes(tree()).find(predicate);
assert.equal(nodes(tree()).filter(node => node.type === 'input').length, 3);
find(node => node.props?.id === 'icon-wave-amplitude').props.onChange({ target: { valueAsNumber: 40 } });
assert.equal(find(node => node.type === IconWave).props.amplitude, 40);
assert.match(find(node => node.type === 'code').props.children, /amplitude=\{40\}/);
find(node => node.props?.['aria-pressed'] === false).props.onClick();
assert.equal(find(node => node.type === IconWave).props.paused, true);
find(node => node.type === 'button' && node.props.children === 'Reset').props.onClick();
assert.equal(find(node => node.type === IconWave).props.amplitude, 26);
assert.equal(find(node => node.type === IconWave).props.paused, false);
console.log('IconWave playground controls, generated usage, pause and reset passed.');
