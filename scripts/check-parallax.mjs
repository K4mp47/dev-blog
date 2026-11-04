import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../components/ParallaxCards.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const load = (react, globals = {}) => {
  const module = { exports: {} };
  vm.runInNewContext(compiled, {
    exports: module.exports,
    require: name => name.endsWith('.css') ? {} : name === 'react' ? react : require(name),
    ...globals,
  });
  return module.exports;
};
const actual = load(React);
const items = [{ id: 'one', title: '<Quiet orbit>', image: '/orbit.svg', description: 'A card' }, { id: 'two', title: 'Terrain', image: '/terrain.svg' }];
const html = renderToStaticMarkup(React.createElement(actual.default, { items, radius: 12 }));
assert.equal((html.match(/<article/g) || []).length, 2);
assert.match(html, /border-radius:12px/);
assert.match(html, /aria-label="Open &lt;Quiet orbit&gt;"/);
assert.equal(renderToStaticMarkup(React.createElement(actual.default, { items: [] })).includes('<article'), false);

const sceneAnimations = [];
const cards = items.map((_, index) => ({ getBoundingClientRect: () => ({ left: index * 300, top: 100, width: 144, height: 234 }), animate(keyframes, options) { const entrance = { keyframes, options, cancelled: false, finished: false, cancel() { this.cancelled = true; }, finish() { this.finished = true; } }; sceneAnimations.push(entrance); return entrance; }, style: { values: new Map(), setProperty(key, value) { this.values.set(key, value); } } }));
const element = { offsetHeight: 600, getBoundingClientRect: () => ({ top: 100, left: 0, width: 600, height: 600 }), querySelectorAll: () => cards };
const refs = [];
let refIndex = 0;
let effect;
let cleanup;
let preferenceListener;
const preference = { matches: false, addEventListener(_, fn) { preferenceListener = fn; }, removeEventListener() { preferenceListener = undefined; } };
const harness = load({
  useRef(value) { const index = refIndex++; return refs[index] ??= { current: index === 0 ? element : value }; },
  useState: value => [value, () => {}],
  useEffect(fn) { effect = fn; },
}, {
  window: {
    innerHeight: 1000,
    matchMedia: () => preference,
  },
});
const render = tilt => {
  cleanup?.();
  refIndex = 0;
  const tree = harness.default({ items, tilt });
  cleanup = effect();
  return tree.props;
};
let props = render(8);
props.onPointerMove({ currentTarget: element, pointerType: 'mouse', clientX: 600, clientY: 700 });
assert.equal(cards[0].style.values.get('--pointer-x'), '17.6px');
assert.equal(cards[1].style.values.get('--pointer-x'), '16.72px');
props = render(0);
assert.equal(cards[0].style.values.get('--pointer-x'), '0px');
props = render(8);
assert.equal(cards[0].style.values.get('--pointer-x'), '17.6px');
props.onPointerLeave({ currentTarget: element });
assert.equal(cards[0].style.values.get('--pointer-x'), '0px');
props.onPointerMove({ currentTarget: element, pointerType: 'touch', clientX: 600, clientY: 700 });
assert.equal(cards[0].style.values.get('--pointer-x'), '0px');
props.onPointerMove({ currentTarget: element, pointerType: 'mouse', clientX: 600, clientY: 700 });
preference.matches = true;
preferenceListener();
assert.equal(cards[0].style.values.get('--pointer-x'), '0px');
props.onPointerMove({ currentTarget: element, pointerType: 'mouse', clientX: 600, clientY: 700 });
assert.equal(cards[0].style.values.get('--pointer-x'), '0px');
cleanup();
assert.equal(preferenceListener, undefined);
assert.doesNotMatch(source, /addEventListener\('scroll'|requestAnimationFrame|ResizeObserver/);
console.log('Parallax checks passed: bounds, rendering, cursor depth, live tilt, reset, touch, reduced motion, and cleanup.');

const playgroundSource = readFileSync(new URL('../components/ParallaxCardsPlayground.tsx', import.meta.url), 'utf8');
const playgroundCompiled = ts.transpileModule(playgroundSource, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
let stateIndex = 0;
const playgroundState = [];
const playgroundModule = { exports: {} };
let copiedUsage = '';
const Prism = require('prismjs');
vm.runInNewContext(playgroundCompiled, {
  exports: playgroundModule.exports,
  navigator: { clipboard: { writeText: async text => { copiedUsage = text; } } },
  require: name => {
    if (name === 'react') return {
      useState(value) {
        const index = stateIndex++;
        if (!(index in playgroundState)) playgroundState[index] = value;
        return [playgroundState[index], next => { playgroundState[index] = typeof next === 'function' ? next(playgroundState[index]) : next; }];
      },
      useMemo: fn => fn(),
    };
    if (name === 'prismjs') return { default: Prism };
    if (name === './ParallaxCards.tsx?raw') return { default: source };
    if (name.endsWith('.css') || name === './ParallaxCards') return {};
    return require(name);
  },
});
const renderPlayground = () => {
  stateIndex = 0;
  return playgroundModule.exports.default();
};
const nodes = tree => [tree, ...React.Children.toArray(tree?.props?.children).flatMap(child => typeof child === 'object' ? nodes(child) : [])];
let playgroundTree = renderPlayground();
assert.doesNotMatch(playgroundSource, /Lenis|Scroll depth|options\.strength|options\.gap/);
const sceneStyles = readFileSync(new URL('../components/ParallaxCards.css', import.meta.url), 'utf8');
assert.match(sceneStyles, /overflow: clip/);
assert.match(sceneStyles, /height: clamp\(440px, 58vw, 620px\)/);
assert.match(sceneStyles, /background: #0a0a0a/);

const find = predicate => nodes(playgroundTree).find(predicate);
const shownItems = () => find(node => Array.isArray(node.props?.items)).props.items;
assert.equal(shownItems().length, 12);
find(node => node.props?.id === 'parallax-title').props.onChange({ target: { value: 'My card' } });
find(node => node.props?.id === 'parallax-count').props.onChange({ target: { valueAsNumber: 12 } });
playgroundTree = renderPlayground();
assert.equal(shownItems().length, 12);
assert.equal(new Set(shownItems().map(item => item.id)).size, 12);
assert.equal(shownItems()[0].title, 'My card');
assert.match(find(node => node.type === 'code').props.dangerouslySetInnerHTML.__html, /Card 12/);
const fullMarkup = renderToStaticMarkup(React.createElement(actual.default, { items: shownItems() }));
const positions = [...fullMarkup.matchAll(/<article[^>]*style="([^"]*)"/g)].map(match => match[1]);
assert.equal(positions.length, 12);
assert.equal(new Set(positions).size, 12);
for (const style of positions) {
  assert.match(style, /width:max\(44px,/);
  assert.match(style, /height:max\(44px,/);
  const y = Number(style.match(/top:([\d.]+)%/)[1]);
  const height = Number(style.match(/height:max\(44px, ([\d.]+)%/)[1]);
  assert.ok(y >= 0 && y + height <= 100);
}
assert.equal((fullMarkup.match(/aria-haspopup="dialog"/g) || []).length, 12);

assert.match(fullMarkup, /border-radius:16px/);
find(node => node.props?.id === 'parallax-count').props.onChange({ target: { valueAsNumber: 1 } });
playgroundTree = renderPlayground();
assert.equal(shownItems().length, 1);
assert.equal(shownItems()[0].title, 'My card');
assert.doesNotMatch(find(node => node.type === 'code').props.dangerouslySetInnerHTML.__html, /Card 12/);
find(node => node.type === 'button' && node.props.children === 'Reset').props.onClick();
playgroundTree = renderPlayground();
assert.equal(shownItems().length, 12);
assert.equal(shownItems()[0].title, 'Card 1');
assert.equal(find(node => node.props?.id === 'parallax-radius').props.value, 16);
console.log('Card controls passed: count, stable IDs, distinct positions, title, usage, reset, and matching corners.');
const layoutFor = count => {
  const layoutItems = Array.from({ length: count }, (_, index) => ({ id: `layout-${index}`, title: `Card ${index}`, image: '/orbit.svg' }));
  const markup = renderToStaticMarkup(React.createElement(actual.default, { items: layoutItems }));
  assert.equal((markup.match(/aria-haspopup="dialog"/g) || []).length, count);
  return [...markup.matchAll(/<article[^>]*style="([^"]*)"/g)].map(([, style]) => ({
    x: Number(style.match(/left:min\(([\d.]+)%/)[1]),
    y: Number(style.match(/top:([\d.]+)%/)[1]),
    width: Number(style.match(/width:max\(44px, ([\d.]+)%/)[1]),
    height: Number(style.match(/height:max\(44px, ([\d.]+)%/)[1]),
  }));
};
for (let count = 1; count <= 12; count++) {
  const layout = layoutFor(count);
  assert.equal(new Set(layout.map(card => `${card.x},${card.y}`)).size, count);
  for (const card of layout) {
    assert.ok(card.x >= 0 && card.y >= 0 && card.x + card.width <= 100.000001 && card.y + card.height <= 100.000001);
  }
  const centerX = (Math.min(...layout.map(card => card.x)) + Math.max(...layout.map(card => card.x + card.width))) / 2;
  const centerY = (Math.min(...layout.map(card => card.y)) + Math.max(...layout.map(card => card.y + card.height))) / 2;
  assert.ok(Math.abs(centerX - 50) < .000001, `${count} cards stay horizontally centered`);
  assert.ok(Math.abs(centerY - 50) < .000001, `${count} cards stay vertically centered`);
}
const single = layoutFor(1)[0];
assert.equal(single.x + single.width / 2, 50);
assert.equal(single.y + single.height / 2, 50);
const pair = layoutFor(2);
assert.equal(pair[0].y + pair[0].height / 2, 50);
assert.equal(pair[1].y + pair[1].height / 2, 50);
assert.equal(pair[0].x + pair[0].width / 2, 100 - pair[1].x - pair[1].width / 2);
for (const count of [1, 12, 1]) {
  find(node => node.props?.id === 'parallax-count').props.onChange({ target: { valueAsNumber: count } });
  playgroundTree = renderPlayground();
  assert.equal(shownItems().length, count);
  const currentLayout = layoutFor(count);
  assert.equal(currentLayout.length, count);
}
find(node => node.props?.id === 'parallax-title').props.onChange({ target: { value: '<img src=x onerror=alert(1)>' } });
playgroundTree = renderPlayground();
const highlighted = find(node => node.type === 'code').props.dangerouslySetInnerHTML.__html;
assert.match(highlighted, /class="token/);
assert.match(highlighted, /&lt;img/);
assert.doesNotMatch(highlighted, /<img/);
assert.equal(find(node => node.type === 'code').props.className, 'language-tsx');
find(node => node.props?.id === 'parallax-tilt').props.onChange({ target: { valueAsNumber: 12 } });
playgroundTree = renderPlayground();
assert.notEqual(find(node => node.type === 'code').props.dangerouslySetInnerHTML.__html, highlighted);
await find(node => node.type === 'button' && node.props.children === 'Copy usage').props.onClick();
assert.match(copiedUsage, /tilt=\{12\}/);
assert.ok(copiedUsage.includes('\nimport'));
assert.doesNotMatch(copiedUsage, /class="token/);
await find(node => node.props?.['aria-label'] === 'Copy component source').props.onClick();
assert.equal(copiedUsage, source);
playgroundTree = renderPlayground();
assert.equal(find(node => node.props?.['aria-label'] === 'Copy component source').props.title, 'Copied');
console.log('Count layouts passed: centered bounds for every count, single card, balanced pair, live changes, TSX highlighting, escaped content, and raw copy.');



const modalEffects = [];
const modalRefs = [];
let modalRefIndex = 0;
let modalEffectIndex = 0;
let selected = null;
let focused = false;
let animationResolved;
const modalPreference = { matches: false, addEventListener() {}, removeEventListener() {} };
const pageStyle = { overflow: 'auto' };
const animations = [];
const modal = {
  open: false,
  style: {},
  showModal() { this.open = true; },
  close() { this.open = false; },
  getBoundingClientRect: () => ({ left: 200, top: 100, width: 600, height: 500 }),
  animate(keyframes, options) {
    const instance = {
      keyframes, options, reversed: false, cancelled: false,
      finished: new Promise(resolve => { animationResolved = resolve; }),
      reverse() { this.reversed = true; },
      cancel() { this.cancelled = true; },
      finish() { animationResolved(); },
    };
    animations.push(instance);
    return instance;
  },
};
const trigger = {
  isConnected: true,
  getBoundingClientRect: () => ({ left: 20, top: 40, width: 180, height: 220 }),
  focus() { focused = true; },
};
const modalScene = { ...element, querySelectorAll: () => cards.slice(0, modalItems.length) };
const modalHarness = load({
  useRef(value) {
    const index = modalRefIndex++;
    return modalRefs[index] ??= { current: index === 0 ? modalScene : index === 3 ? modal : value };
  },
  useState: () => [selected, next => { selected = next; }],
  useEffect(fn, dependencies) {
    const index = modalEffectIndex++;
    const previous = modalEffects[index];
    if (!previous || dependencies.some((value, i) => value !== previous.dependencies[i])) {
      modalEffects[index] = { dependencies, fn, cleanup: previous?.cleanup, pending: true };
    }
  },
}, {
  document: { documentElement: { style: pageStyle } },
  window: {
    innerHeight: 1000, innerWidth: 1200,
    matchMedia: () => modalPreference,
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {}, addEventListener() {}, removeEventListener() {},
  },
  ResizeObserver: class { observe() {} disconnect() {} },
});
let modalItems = items;
const renderModal = () => {
  modalRefIndex = 0;
  modalEffectIndex = 0;
  const tree = modalHarness.default({ items: modalItems });
  for (const entry of modalEffects) {
    if (entry.pending) { entry.cleanup?.(); entry.pending = false; entry.cleanup = entry.fn(); }
  }
  return tree;
};
let modalTree = renderModal();
assert.equal(sceneAnimations.length, 2);
assert.equal(sceneAnimations[0].keyframes[0].translate, '228px 183px');
assert.equal(sceneAnimations[0].keyframes[1].translate, '0px 0px');
modalTree = renderModal();
assert.equal(sceneAnimations.length, 2, 'existing cards do not repeat their entrance');
const modalNode = () => nodes(modalTree).find(node => node.type === 'dialog');
const openCard = () => {
  nodes(modalTree).find(node => node.props?.['aria-haspopup'] === 'dialog').props.onClick({ currentTarget: trigger });
  modalTree = renderModal();
};
openCard();
assert.equal(modal.open, true);
assert.equal(pageStyle.overflow, 'hidden');
assert.equal(modal.style.width, '264px');
assert.equal(modal.style.height, `${264 / (180 / 220)}px`);
assert.equal(modal.style.left, '168px');
assert.equal(modal.style.top, `${100 + (600 - 264 / (180 / 220)) / 2}px`);
assert.equal(nodes(modalTree).filter(node => node.props?.className === 'parallax-cards__surface')[0].props.style.visibility, 'hidden');
assert.equal(nodes(modalTree).some(node => node.props?.className === 'parallax-cards__detail-copy'), false);
assert.equal(modalNode().props['aria-label'], items[0].title);
assert.equal(modalNode().props['data-lenis-prevent'], '');
assert.equal(animations.length, 1);
assert.match(animations[0].keyframes[0].transform, /translate\(-390px, -200px\)/);
assert.equal(animations[0].keyframes[1].transform, 'translate(0, 0) scale(1, 1)');
let prevented = false;
modalNode().props.onCancel({ preventDefault() { prevented = true; } });
assert.equal(prevented, true);
assert.equal(animations[0].reversed, true);
assert.equal(modal.open, true, 'dialog stays modal until exit animation completes');
assert.equal(nodes(modalTree).filter(node => node.props?.className === 'parallax-cards__surface')[0].props.style.visibility, 'hidden');
animations[0].finish();
await new Promise(resolve => setImmediate(resolve));
modalTree = renderModal();
assert.equal(modal.open, false);
assert.equal(pageStyle.overflow, 'auto');
assert.equal(nodes(modalTree).filter(node => node.props?.className === 'parallax-cards__surface')[0].props.style.visibility, 'visible');
assert.equal(focused, true);
assert.equal(animations[0].cancelled, true);
modalPreference.matches = true;
openCard();
assert.equal(animations.length, 1, 'reduced motion skips entrance animation');
const panel = modalNode();
panel.props.onClick({ target: {}, currentTarget: modal });
assert.ok(selected, 'clicking dialog content does not dismiss');
panel.props.onClick({ target: modal, currentTarget: modal });
modalTree = renderModal();
assert.equal(modal.open, false);
openCard();
nodes(modalTree).find(node => node.props?.['aria-label'] === 'Close card').props.onClick();
modalTree = renderModal();
assert.equal(modal.open, false);
openCard();
modalItems = [];
modalTree = renderModal();
modalTree = renderModal();
assert.equal(modal.open, false, 'removing selected card dismisses its preview');
assert.ok(sceneAnimations.every(entrance => entrance.cancelled), 'removed card entrances are cancelled');
modalPreference.matches = true;
modalItems = items;
modalTree = renderModal();
assert.equal(sceneAnimations.length, 2, 'reduced motion does not animate newly added cards');
modalItems = [];
modalTree = renderModal();
modalPreference.matches = false;
modalItems = items;
modalTree = renderModal();
assert.equal(sceneAnimations.length, 4, 'newly re-added cards animate once');
modalTree = renderModal();
assert.equal(sceneAnimations.length, 4, 'existing cards keep their positions');
for (const entry of modalEffects) entry.cleanup?.();
assert.ok(sceneAnimations.every(entrance => entrance.cancelled));
assert.match(sceneStyles, /backdrop \{ background: transparent/);
console.log('Selection checks passed: entrance, animated exit, Escape, backdrop, close button, focus restoration, reduced motion, and removed items.');
