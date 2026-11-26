
import { Tutorial, SidebarItem } from './types';
import loaderSource from './components/Loader.tsx?raw';
import loaderStyles from './components/loader.css?raw';
import iconWaveSource from './components/IconWave.tsx?raw';
import iconWaveStyles from './components/IconWave.css?raw';
import parallaxSource from './components/ParallaxCards.tsx?raw';
import parallaxStyles from './components/ParallaxCards.css?raw';
import tileRevealSource from './components/TileReveal.tsx?raw';
import tileRevealStyles from './components/TileReveal.css?raw';
import asciiHeroSource from './components/AsciiHero.tsx?raw';
import asciiHeroStyles from './components/AsciiHero.module.css?raw';
import asciiUtilities from './components/ascii.ts?raw';

export const SIDEBAR_STRUCTURE: SidebarItem[] = [
  {
    title: 'Getting Started',
    items: [
      { name: 'Introduction', id: 'intro' },
      { name: 'Gallery', id: 'gallery' },
    ]
  },
  { title: 'Loaders', items: [{ name: 'Loader', id: 'loader' }] },
  {
    title: 'Parallax',
    items: [
      { name: 'Parallax Cards', id: 'parallax-cards' },
    ]
  },
  {
    title: 'Scroll',
    items: [
      { name: 'Tile Reveal', id: 'tile-reveal' },
      { name: 'Icon Wave', id: 'icon-wave' },
      { name: 'Stack Card Scrolling Animation', id: 'stack-card-scroll' },
      { name: 'iPhone Animation with Spline', id: 'iphone-spline-animation' },
    ]
  },
  {
    title: 'Typography',
    items: [
      { name: 'ASCII Hero Animation', id: 'ascii-hero-animation' },
      { name: 'Muse Spark Number Animation', id: 'muse-spark-number-animation' },
    ]
  },
  {
    title: '3D',
    items: [
      { name: '3D Cube Ascii Animation', id: '3d-cube-ascii' },
    ]
  },
  {
    title: 'Backgrounds',
    items: [
      { name: 'Liquid Background Animation', id: 'liquid-background-animation' },
      { name: 'Liquid Steel Background Animation', id: 'liquid-steel-background-animation' },
      { name: 'Pixelated Clouds Dither Background', id: 'pixelated-clouds-dither-background' },
    ]
  },
];

export const MOCK_TUTORIALS: Tutorial[] = [
  {
    id: 'loader', title: 'Animated Loader',
    description: 'A tracing SVG loader with custom colors and shapes. Adjust it in the playground.',
    link: '#implementation', date: 'November 26, 2026', category: 'Loaders', image: '/loader.svg', video: '/loader.mp4', difficulty: 'Beginner', duration: '5 min',
    intro: { title: 'How it works', content: 'A moving dashed stroke traces an SVG shape. Use the default lightning bolt or provide your own SVG shapes, size, color, gradient, viewBox, and accessible label.' },
    setup: { title: 'Use it in your project', items: [{ type: 'text', content: 'Copy Loader.tsx and loader.css into the same folder in your React and TypeScript project. Import the named Loader export and render <Loader />.' }] },
    implementation: { title: 'Component code', description: 'The loader uses CSS animation and supports reduced-motion preferences without additional dependencies.', principles: ['Provide a status label for assistive technology.', 'Use unique gradient IDs for multiple loaders.', 'Respect reduced-motion preferences.'], files: [{ name: 'Loader.tsx', language: 'tsx', code: loaderSource }, { name: 'loader.css', language: 'css', code: loaderStyles }] },
    conclusion: { title: 'Make it your own', content: 'Change the settings in the playground or pass SVG shapes as children to trace a different icon.', author: 'Alberto' }
  },
  {
    id: 'icon-wave',
    title: 'Icon Wave',
    description: 'A continuous wave of tool icons with scroll-driven horizontal parallax. Tune the motion in the playground.',
    link: '#implementation',
    date: 'November 4, 2026',
    category: 'Scroll',
    image: '/icon-wave.svg',
    video: '/icon-wave.mp4',
    difficulty: 'Beginner',
    duration: '10 min',
    intro: {
      title: 'How it works',
      content: 'Tool icons move through a staggered wave while page scrolling shifts the whole row horizontally. The animation pauses outside the viewport. Change the wave duration, height, and scroll travel in the playground.'
    },
    setup: {
      title: 'Use it in your project',
      items: [
        { type: 'command', content: 'npm install lucide-react' },
        { type: 'text', content: 'Copy IconWave.tsx and IconWave.css into the same folder in your React and TypeScript project. Import IconWave and render <IconWave />. Its defaults match the original path-animation demo. The component imports its own CSS.' }
      ]
    },
    implementation: {
      title: 'Component code',
      description: 'Only the IconWave animation is extracted from path-animation. Its CSS is scoped to the component and supports light and dark themes.',
      principles: ['Keep the icon order stable.', 'Batch scroll updates with requestAnimationFrame.', 'Pause offscreen animation and respect reduced motion.', 'Remove observers, listeners, and pending frames on unmount.'],
      files: [
        { name: 'IconWave.tsx', language: 'tsx', code: iconWaveSource },
        { name: 'IconWave.css', language: 'css', code: iconWaveStyles }
      ]
    },
    conclusion: {
      title: 'Adjust the motion',
      content: 'Use the playground controls and copy the usage snippet with your chosen settings.',
      author: 'Alberto'
    },
    relatedTutorialIds: ['parallax-cards', 'tile-reveal']
  },
  {
    id: 'tile-reveal',
    title: 'Tile Reveal',
    description: 'Scroll through image tiles to reveal a headline. Change the grid and text in the live preview.',
    link: '#implementation',
    date: 'November 4, 2026',
    category: 'Scroll',
    image: '/tile-reveal.svg',
    video: '/tile-reveal.mp4',
    difficulty: 'Intermediate',
    duration: '15 min',
    intro: {
      title: 'How it works',
      content: 'Image columns enter from alternating sides, assemble around the headline, then enlarge and spread toward the edges. The heading moves up to reveal a description and action button. Scroll back to reverse the sequence. The preview uses Lenis for smooth scrolling.'
    },
    setup: {
      title: 'Use it in your project',
      items: [
        { type: 'text', content: 'Copy TileReveal.tsx and TileReveal.css into the same folder in a React and TypeScript project. Pass your image URLs and headline. The component follows page scrolling by default.' },
        { type: 'text', content: 'For a nested scrolling area, pass its element through scrollRoot. The playground uses the installed Lenis package on that container. Lenis is optional when reusing the component with native page scrolling.' }
      ]
    },
    implementation: {
      title: 'Component code',
      description: 'A sticky scene follows scroll progress through column entry, grid zoom and spread, then the final action. Each column moves as one group. The description and action stay hidden and unfocusable until the final section. Reduced-motion settings show the text and action immediately.',
      principles: [
        'Read progress from the chosen scroll container.',
        'Batch scroll updates with requestAnimationFrame.',
        'Keep the headline as normal readable text.',
        'Remove listeners, observers, and scheduled frames on unmount.'
      ],
      files: [
        { name: 'TileReveal.tsx', language: 'tsx', code: tileRevealSource },
        { name: 'TileReveal.css', language: 'css', code: tileRevealStyles }
      ]
    },
    conclusion: {
      title: 'Add your own images',
      content: 'Replace the demo images and text, then adjust the grid, tile shape, zoom, spread, and scroll timing. The usage code updates with your settings.',
      author: 'Alberto'
    }
  },
  {
    id: 'parallax-cards',
    title: 'Parallax Cards',
    description: 'A fixed scene of cards that move with your pointer. Click a card to open it, or change the settings below.',
    link: '#implementation',
    date: 'November 4, 2026',
    category: 'Parallax',
    image: '/parallax-cards.svg',
    difficulty: 'Intermediate',
    duration: '15 min',
    intro: {
      title: 'How it works',
      content: 'Cards sit at different positions and sizes in one fixed scene. Move your pointer to shift the layers. Cards spread out from the center when they appear. Click a card to enlarge it over the scene. Press Escape or click Close to return. Use the controls to add cards or change the motion. The code below is the same code used in the preview.'
    },
    setup: {
      title: 'Use it in your project',
      items: [
        { type: 'text', content: 'Copy ParallaxCards.tsx and ParallaxCards.css into the same folder in any React and TypeScript project. No animation package or Tailwind setup is needed.' },
        { type: 'text', content: 'Pass an items array with unique id, title, and image fields. Description is optional. Replace the demo image paths with your own images, or copy the local SVG artwork from this project. The live usage snippet above includes your current settings.' }
      ]
    },
    implementation: {
      title: 'Component code',
      description: 'The component positions each card inside a fixed scene. Pointer movement shifts cards according to their depth. New cards spread out from the center. Clicking enlarges a card over the scene and closing returns it to its position. Reduced-motion settings disable the movement.',
      principles: [
        'Stable item IDs preserve card identity when content changes.',
        'Pointer tilt and corner radius are ordinary component props.',
        'Pointer leave resets the cards. Preference listeners and dialog animations are cleaned up on unmount.',
        'The source blocks below always match the running component.'
      ],
      files: [
        { name: 'ParallaxCards.tsx', language: 'tsx', code: parallaxSource },
        { name: 'ParallaxCards.css', language: 'css', code: parallaxStyles }
      ]
    },
    conclusion: {
      title: 'Add your own cards',
      content: 'Add entries to the items array to show more cards. Replace the titles and image paths with your own. Keep the component and CSS together. The scene fits small screens without internal scrolling and respects reduced-motion settings.',
      author: 'Alberto'
    }
  },
  {
    id: 'ascii-hero-animation',
    title: 'ASCII Hero Animation',
    description: 'Turn text into animated ASCII lettering with colorful grid-moving fragments using React and Canvas.',
    link: '/ascii-hero-source.zip',
    date: 'November 17, 2026',
    category: 'Typography',
    image: '/ascii-hero-preview.png',
    difficulty: 'Intermediate',
    duration: 'Medium',
    intro: {
      title: 'Text built from characters',
      content: 'Rasterize a wordmark into a grid of ASCII characters, then animate a few bright fragments around the purple lettering. Text and subtitle are component props, so the same animation can introduce any project.'
    },
    setup: {
      items: [
        { type: 'text', content: 'Use an existing React and TypeScript project with CSS Modules support, such as Vite or Next.js. No animation dependencies are required.' },
        { type: 'text', content: 'Copy the three component files below into your components directory.' }
      ]
    },
    implementation: {
      title: 'Building the ASCII hero',
      description: 'Canvas measures and rasterizes the supplied text. Cell coverage selects each ASCII glyph, while deterministic movement schedules send a few characters around the same grid on a seamless 96-second loop.',
      principles: [
        'Sample text coverage on a 9 × 18 pixel grid.',
        'Use deterministic schedules to keep at most three characters moving at once.',
        'Scale the canvas for its container and device pixel ratio.',
        'Respect reduced motion and pause animation when hidden or offscreen.',
        'Keep an accessible text heading alongside the decorative canvas.'
      ],
      files: [
        { name: 'components/AsciiHero.tsx', language: 'tsx', code: asciiHeroSource },
        { name: 'components/AsciiHero.module.css', language: 'css', code: asciiHeroStyles },
        { name: 'components/ascii.ts', language: 'typescript', code: asciiUtilities },
        {
          name: 'App.tsx',
          language: 'tsx',
          code: `import { AsciiHero } from './components/AsciiHero';

export default function App() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#19043b' }}>
      <AsciiHero text="K4mp47" subtitle="A New Animated Component" />
    </main>
  );
}`
        }
      ]
    },
    conclusion: {
      title: 'A reusable animated wordmark',
      content: 'Change the text and subtitle to reuse the hero. The component handles resizing, motion preferences, visibility, and observer cleanup without an animation library.',
      author: 'Alberto'
    },
    relatedTutorialIds: ['muse-spark-number-animation', '3d-cube-ascii']
  },
  {
    id: 'muse-spark-number-animation',
    title: 'Muse Spark Number Animation',
    description: 'Build a reusable wireframe number animation with React, SVG geometry, and the Web Animations API.',
    link: 'https://github.com/K4mp47/text-animation',
    date: 'August 7, 2026',
    category: 'Typography',
    image: '/image.png',
    video: '/text-animation.mp4',
    difficulty: 'Advanced',
    duration: 'Medium',
    intro: {
      title: 'Drawing type in three dimensions',
      content: 'This component turns any sequence of digits and dots into a timed SVG construction. Each glyph is projected into an axonometric view, its face is drawn with a stroke reveal, and anchor nodes pull forward to create the final wireframe depth.'
    },
    setup: {
      title: 'Creating the project',
      items: [
        { type: 'text', content: 'Start with a React and TypeScript project. The animation uses browser-native SVG and Web Animations APIs, so it needs no animation dependency.' },
        { type: 'command', content: 'npm create vite@latest text-animation -- --template react-ts' },
        { type: 'command', content: 'cd text-animation && npm install' },
        { type: 'text', content: 'Add the component and glyph definitions under src/components, then import the accompanying CSS.' }
      ]
    },
    implementation: {
      title: 'Building the animation',
      description: 'The component separates font outlines from motion. Glyph definitions provide an SVG path, advance width, and a few structural anchors. The renderer projects those points, reveals each face with stroke-dashoffset, then synchronizes SVG depth lines and pulsing square nodes against the same duration.',
      principles: [
        'Project flat glyph geometry through a fixed axonometric matrix.',
        'Measure every face path at runtime so the stroke reveal fits any digit.',
        'Drive faces, depth lines, and nodes from one normalized timeline.',
        'Expose value, color, duration, and loop as reusable component props.'
      ],
      files: [
        {
          name: 'components/MuseSparkNumber.tsx',
          language: 'tsx',
          code: `import { useLayoutEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { MUSE_SPARK_GLYPHS } from './MuseSparkGlyphs'

const TOTAL_FRAMES = 237
const FACE_DRAW_START = 88.16 / TOTAL_FRAMES
const FACE_DRAW_END = 118.11 / TOTAL_FRAMES
const DEPTH_DRAW_START = 117.79 / TOTAL_FRAMES
const DEPTH_DRAW_END = 162.01 / TOTAL_FRAMES
const DEPTH_X = 12
const DEPTH_Y = 43

const PROJECTION = { a: 1, b: 0.25, c: -0.7, d: 1 }
const project = ({ x, y }: { x: number; y: number }) => ({
  x: PROJECTION.a * x + PROJECTION.c * y,
  y: PROJECTION.b * x + PROJECTION.d * y,
})

export type MuseSparkNumberProps = {
  value?: string | number
  color?: string
  duration?: number
  loop?: boolean
  className?: string
}

export function MuseSparkNumber({
  value = '1.2',
  color = '#8773ff',
  duration = 3.95,
  loop = false,
  className = '',
}: MuseSparkNumberProps) {
  const facePathRefs = useRef<Record<string, SVGPathElement | null>>({})
  const displayValue = String(value)
  const glyphs = Array.from(displayValue, (character, index) => {
    const definition = MUSE_SPARK_GLYPHS[character] ?? MUSE_SPARK_GLYPHS['0']
    const x = Array.from(displayValue.slice(0, index)).reduce(
      (cursor, previous) => cursor + MUSE_SPARK_GLYPHS[previous].advance,
      0,
    )
    return {
      paths: definition.path.match(/M\\s.*?(?=\\sM\\s|$)/g) ?? [definition.path],
      x,
      anchors: definition.anchors.map(([anchorX, anchorY]) =>
        project({ x: x + anchorX, y: anchorY }),
      ),
    }
  })
  const safeDuration = Math.max(0.1, duration)

  useLayoutEffect(() => {
    const animations = Object.values(facePathRefs.current).flatMap((path) => {
      if (!path) return []
      const length = path.getTotalLength()
      return [path.animate([
        { strokeDasharray: '2000 2000', strokeDashoffset: '2000', offset: 0 },
        { strokeDasharray: \`\${length} \${length}\`, strokeDashoffset: \`\${length}\`, offset: FACE_DRAW_START },
        { strokeDasharray: \`\${length} \${length}\`, strokeDashoffset: '0', offset: FACE_DRAW_END },
        { strokeDasharray: 'none', strokeDashoffset: '0', offset: 1 },
      ], {
        duration: safeDuration * 1000,
        iterations: loop ? Infinity : 1,
        easing: 'linear',
        fill: 'forwards',
      })]
    })
    return () => animations.forEach((animation) => animation.cancel())
  }, [displayValue, loop, safeDuration])

  const style = { color } as CSSProperties
  const repeatCount = loop ? 'indefinite' : '1'

  return (
    <div className={\`muse-spark-number \${className}\`} style={style}>
      <svg viewBox="-120 -230 900 340" aria-label={displayValue}>
        <g transform="matrix(1 .25 -.7 1 0 0)">
          {glyphs.flatMap((glyph, glyphIndex) => glyph.paths.map((path, pathIndex) => (
            <path
              className="muse-spark-number__digit-face"
              d={path}
              transform={\`translate(\${glyph.x} 0)\`}
              key={\`face-\${glyphIndex}-\${pathIndex}\`}
              ref={(element) => { facePathRefs.current[\`\${glyphIndex}-\${pathIndex}\`] = element }}
            />
          )))}
        </g>
        {glyphs.flatMap((glyph, glyphIndex) => glyph.anchors.map((anchor, anchorIndex) => (
          <line
            className="muse-spark-number__depth-line"
            x1={anchor.x + DEPTH_X}
            y1={anchor.y + DEPTH_Y}
            x2={anchor.x + DEPTH_X}
            y2={anchor.y + DEPTH_Y}
            key={\`depth-\${glyphIndex}-\${anchorIndex}\`}
          >
            <animate attributeName="x2" values={\`\${anchor.x + DEPTH_X};\${anchor.x + DEPTH_X};\${anchor.x};\${anchor.x}\`} keyTimes={\`0;\${DEPTH_DRAW_START};\${DEPTH_DRAW_END};1\`} dur={\`\${safeDuration}s\`} repeatCount={repeatCount} fill="freeze" />
            <animate attributeName="y2" values={\`\${anchor.y + DEPTH_Y};\${anchor.y + DEPTH_Y};\${anchor.y};\${anchor.y}\`} keyTimes={\`0;\${DEPTH_DRAW_START};\${DEPTH_DRAW_END};1\`} dur={\`\${safeDuration}s\`} repeatCount={repeatCount} fill="freeze" />
          </line>
        )))}
      </svg>
    </div>
  )
}`
        },
        {
          name: 'components/muse-spark-number.css',
          language: 'css',
          code: `.muse-spark-number {
  width: min(88vw, 1200px);
  color: #8773ff;
}

.muse-spark-number svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.muse-spark-number__digit-face,
.muse-spark-number__depth-line {
  fill: none;
  stroke: currentColor;
  stroke-width: 1;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.muse-spark-number__digit-face {
  stroke-dasharray: 2000 2000;
  stroke-dashoffset: 2000;
}`
        },
        {
          name: 'App.tsx',
          language: 'tsx',
          code: `import { MuseSparkNumber } from './components/MuseSparkNumber'
import './components/muse-spark-number.css'

export default function App() {
  return (
    <main className="stage">
      <MuseSparkNumber value="1.0.43" duration={3.95} loop />
    </main>
  )
}`
        }
      ]
    },
    conclusion: {
      title: 'A reusable SVG timeline',
      content: 'The finished component keeps the reference composition intact while allowing the number, color, speed, and repeat behavior to change. Because the geometry stays in SVG and the face reveal uses the Web Animations API, it remains sharp at every size without adding an animation library.',
      author: 'Alberto'
    },
    relatedTutorialIds: ['3d-cube-ascii', 'iphone-spline-animation']
  },
  {
    id: 'liquid-background-animation',
    title: 'Liquid Background Animation',
    description: 'How to make a Liquid Background Animation using tailwindcss and React.',
    link: 'https://github.com/K4mp47/liquid-flow',
    date: 'January 12, 2026',
    category: '3D',
    image: '/flow.png',
    video: '/liquid-background.mp4',
    difficulty: 'Advanced',
    duration: 'Long',
    intro: {
      content: "This project demonstrates a liquid background effect that evaporates on scroll. The effect is built with Next.js, TypeScript, and WebGL for rendering the fluid dynamics."
    },
    setup: {
      items: [
        { type: 'text', content: "To set up a new Next.js project, you can use the following command:." },
        { type: 'command', content: "npx create-next-app@latest" },
        { type: 'text', content: "After that, install the required dependencies:" },
        { type: 'command', content: "npm install framer-motion" },
        { type: 'text', content: "Now you are ready to start" }
      ]
    },
    implementation: {
      description: "Start creating a new component called `LiquidBackground.tsx` inside the `components` folder. The code below shows the basic structure of the component.",
      principles: ["WebGL", "Shaders", "React Hooks"],
      files: [
        {
          name: "components/LiquidBackground.tsx",
          language: "tsx",
          code: `"use client";
import React, { useEffect, useRef } from 'react';

interface LiquidBackgroundProps {
  evaporation?: number; // 0 to 1
  scrollOffset?: number; // Current scroll position for parallax
}

const LiquidBackground: React.FC<LiquidBackgroundProps> = ({ evaporation = 0, scrollOffset = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ evaporation, scrollOffset });

  useEffect(() => {
    stateRef.current = { evaporation, scrollOffset };
  }, [evaporation, scrollOffset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const vertexShaderSource = \`
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    \`;

    const fragmentShaderSource = \`
      precision highp float;
      uniform float u_time;
      uniform float u_evaporation;
      uniform float u_scroll;
      uniform vec2 u_resolution;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        i = mod289(i);
        vec4 p = permute(permute(permute(
                  i.z + vec4(0.0, i1.z, i2.z, 1.0))
                + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                + i.x + vec4(0.0, i1.x, i2.x, 1.0));
        float n_ = 0.142857142857;
        vec3 ns = n_ * D.wyz - D.xzx;
        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float ratio = u_resolution.x / u_resolution.y;
        vec2 p = (uv - 0.5) * 1.6;
        p.x *= ratio;

        p.y += u_scroll * 0.4;

        float t = u_time * 0.12;
        
        // Fluid structure
        float n1 = snoise(vec3(p * 0.4, t));
        float n2 = snoise(vec3(p * 0.9 + n1 * 1.2, t * 0.7));
        float f = n2 * 0.5 + 0.5;

        // Smooth out for evaporation
        float smoothEvap = smoothstep(0.0, 1.0, u_evaporation);
        float visibleF = mix(f, 0.0, smoothEvap * 1.4);

        // Gradient Colors inspired by the photo:
        // Vibrant Magenta/Pink
        vec3 col1 = vec3(1.0, 0.05, 0.55); 
        // Bright Blue
        vec3 col2 = vec3(0.1, 0.4, 1.0);
        // Soft Purple/White Highlight
        vec3 col3 = vec3(0.9, 0.7, 1.0);
        // Deep Background Blue/Black
        vec3 col4 = vec3(0.02, 0.02, 0.1);

        // Map colors based on noise and screen position to create that split-gradient look
        float colorMix = snoise(vec3(p * 0.2, t * 0.1)) * 0.5 + 0.5;
        vec3 fluidBase = mix(col1, col2, colorMix + uv.y * 0.3);
        
        // Final color composition
        vec3 color = mix(col4, fluidBase, visibleF);
        
        // Specular and light peaks
        float spec = pow(visibleF, 8.0);
        color = mix(color, col3, spec * 0.6);
        
        // Final glowing highlights
        color += pow(visibleF, 14.0) * 0.4;

        // Desaturate slightly as it evaporates for a "dying ember" feel
        color = mix(color, vec3(length(color) * 0.2), smoothEvap * 0.8);

        // Global mask
        color *= (1.0 - smoothstep(0.98, 1.0, u_evaporation));

        gl_FragColor = vec4(color, 1.0);
      }
    \`;

    const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, createShader(gl, gl.VERTEX_SHADER, vertexShaderSource));
    gl.attachShader(program, createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource));
    gl.linkProgram(program);
    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const evapLoc = gl.getUniformLocation(program, 'u_evaporation');
    const scrollLoc = gl.getUniformLocation(program, 'u_scroll');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    const resize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        gl.viewport(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };
    window.addEventListener('resize', resize);
    resize();

    let frame: number;
    const render = (time: number) => {
      gl.uniform1f(timeLoc, time * 0.001);
      gl.uniform1f(evapLoc, stateRef.current.evaporation);
      gl.uniform1f(scrollLoc, stateRef.current.scrollOffset);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full block bg-black" />;
};

export default LiquidBackground;`
        },
        {
          name: "app/page.tsx",
          language: "tsx",
          code: `"use client";
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import LiquidBackground from '../components/LiquidBackground';

const HomePage: React.FC = () => {
  const [displayEvap, setDisplayEvap] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const targetEvap = useRef(0);
  const currentEvap = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      targetEvap.current = Math.min(scrollY / (vh * 1.5), 1);
      setScrollOffset(scrollY / vh);
    };

    let rafId: number;
    const update = () => {
      const lerpFactor = 0.06;
      currentEvap.current += (targetEvap.current - currentEvap.current) * lerpFactor;

      if (Math.abs(currentEvap.current - displayEvap) > 0.0001) {
        setDisplayEvap(currentEvap.current);
      }

      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [displayEvap]);

  return (
    <>
      <motion.div
        className="relative bg-black text-white font-sans selection:bg-pink-500/30 selection:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <LiquidBackground evaporation={displayEvap} scrollOffset={scrollOffset} />

        {/* Hero Section */}
        <motion.section
          className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="relative z-10"
            style={{ transform: \`translateY(\${displayEvap * -150}px)\` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1
              className="text-7xl md:text-[14rem] font-black tracking-tighter leading-none text-center mix-blend-overlay"
              style={{ opacity: 1 - displayEvap * 2 }}
            >
              LIQUID
            </h1>
            <h1
              className="text-7xl md:text-[14rem] font-thin tracking-tighter leading-none text-center mt-[-1rem] md:mt-[-3rem] italic opacity-80"
              style={{ opacity: 1 - displayEvap * 2 }}
            >
              BACKGROUND
            </h1>
          </motion.div>
        </motion.section>

        {/* Content Section */}
        <section
          className="relative h-screen flex flex-col items-center justify-center px-6"
        >
          <h1 className="text-7xl md:text-[14rem] font-thin text-white leading-none text-center">
            BOTTOM CONTENT
          </h1>
        </section>
      </motion.div >
    </>
  );
};

export default HomePage;`
        }
      ]
    },
    conclusion: {
      content: "This tutorial showed how to create a stunning liquid background animation using WebGL and React. Feel free to experiment with the shader code to create your own unique effects.",
      author: "Alberto"
    },
    relatedTutorialIds: [
      'liquid-steel-background-animation'
    ]
  },
  {
    id: 'stack-card-scroll',
    title: 'Stack Card Scrolling Animation',
    description: 'How to make a Stack Card Scrolling Animation using Tailwind CSS, Framer Motion.',
    link: 'https://github.com/K4mp47/stack-card',
    date: 'January 9, 2026',
    category: 'Scroll',
    image: '/image.png',
    difficulty: 'Beginner',
    duration: 'Short',
    intro: {
      content: "In this tutorial, we'll learn how to create an engaging stacking card scroll animation using React, Tailwind CSS, and Framer Motion."
    },
    setup: {
      items: [
        { type: 'text', content: "To set up a new Next.js project, you can use the following command:" },
        { type: 'command', content: "npx create-next-app@latest" },
        { type: 'text', content: "After that, install the required dependencies:" },
        { type: 'command', content: "npm install framer-motion" },
        { type: 'text', content: "Now you are ready to start" }
      ]
    },
    implementation: {
      description: "Start creating a new component called `Card.tsx` inside the `components` folder. The logic is built on these key principles:",
      principles: ["Sticky positioning for stacking effect", "Scroll progress mapping to scale", "Dynamic z-index handling"],
      files: [
        {
          name: "components/Card.tsx",
          language: "tsx",
          code: `"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Card({
  src,
  bg,
  i = 0,
}: {
  src: string;
  bg: string;
  i?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "center"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.85, 1]
  );

  const y = useTransform(scrollYProgress, [0, 1], [0, i * 60]);

  // const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        // opacity,
        y,
        zIndex: 10 + i,
        position: "sticky",
        top: 0,
      }}
      className={\`w-full min-h-screen flex items-center justify-center \${bg}\`}
    >
      <h1 className="text-white font-bold text-[12rem]">{src}</h1>
    </motion.div>
  );
}`
        },
        {
          name: "app/page.tsx",
          language: "tsx",
          code: `"use client";

import Card from "@/components/Card";

export default function Home() {
  return (
    <main className="w-full bg-white dark:bg-black">
      <section className="h-screen" />

      {/* STACK SECTION */}
      <section className="relative h-[300vh] w-full flex flex-col items-center">
        {[0,1,2].map((i) => (
          <Card
            key={i}
            src={i.toString()}
            i={i}
            bg={i % 2 === 0 ? "bg-purple-600" : "bg-pink-600"}
          />
        ))}
      </section>
      <section className="relative z-20 h-screen bg-transparent" />
    </main>
  );
}`
        }
      ]
    },
    conclusion: {
      content: "That's it for this animation! A super clean animation that adds a nice dimensionality to your UI. But be careful, it's not optimized for mobile yet!",
      author: "Alberto"
    },
    relatedTutorialIds: []
  },
  {
    id: '3d-cube-ascii',
    title: '3D ASCII Cube Animation',
    description: 'How to make a 3D ASCII Cube Animation using Tailwind CSS and React.',
    link: 'https://github.com/K4mp47/cube-app',
    date: 'January 11, 2026',
    category: '3D',
    image: '/cube.png',
    video: '/cube-centered.mp4',
    difficulty: 'Advanced',
    duration: 'Long',
    intro: {
      content: "This project demonstrates how to render a 3D rotating cube using ASCII characters in a React component. It uses 3D rotation matrices and a Z-buffer algorithm to project 3D coordinates onto a 2D screen, all rendered within a preformatted text block."
    },
    setup: {
      items: [
        { type: 'text', content: "To set up a new Next.js project, you can use the following command:" },
        { type: 'command', content: "npx create-next-app@latest" },
        { type: 'text', content: "This project uses Tailwind CSS for styling, which is included by default with the latest `create-next-app`." },
        { type: 'text', content: "Now you are ready to start." }
      ]
    },
    implementation: {
      description: "Start creating a new component called `AsciiCube.tsx` inside the `components` folder. The code below shows the implementation of the cube generation logic, including the calculation of rotation matrices and surface rendering.",
      principles: ["3D Rotation Matrices", "Z-Buffer Algorithm", "ASCII Rendering"],
      files: [
        {
          name: "components/AsciiCube.tsx",
          language: "tsx",
          code: `"use client";
import React, { useEffect, useRef, useState } from "react";

/**
 * A true 3D ASCII cube generator.
 * Renders into a 2D string buffer using rotation matrices.
 */
const AsciiCube: React.FC = () => {
  const [frame, setFrame] = useState("");
  const A = useRef(0); // Rotation X
  const B = useRef(0); // Rotation Y
  const C = useRef(0); // Rotation Z

  const width = 60;
  const height = 60;
  const cubeSize = 20;
  const backgroundASCIICode = " ";

  const zBuffer = useRef<number[]>(new Array(width * height).fill(0));
  const buffer = useRef<string[]>(
    new Array(width * height).fill(backgroundASCIICode),
  );

  // Rotation Matrix Calculations
  const calculateX = (i: number, j: number, k: number, A: number, B: number, C: number) => {
    return (
      j * Math.sin(A) * Math.sin(B) * Math.cos(C) -
      k * Math.cos(A) * Math.sin(B) * Math.cos(C) +
      j * Math.cos(A) * Math.sin(C) +
      k * Math.sin(A) * Math.sin(C) +
      i * Math.cos(B) * Math.cos(C)
    );
  };

  const calculateY = (i: number, j: number, k: number, A: number, B: number, C: number) => {
    return (
      j * Math.cos(A) * Math.cos(C) +
      k * Math.sin(A) * Math.cos(C) -
      j * Math.sin(A) * Math.sin(B) * Math.sin(C) +
      k * Math.cos(A) * Math.sin(B) * Math.sin(C) -
      i * Math.cos(B) * Math.sin(C)
    );
  };

  const calculateZ = (i: number, j: number, k: number, A: number, B: number) => {
    return (
      k * Math.cos(A) * Math.cos(B) -
      j * Math.sin(A) * Math.cos(B) +
      i * Math.sin(B)
    );
  };

  const calculateForSurface = (cubeX: number, cubeY: number, cubeZ: number, ch: string) => {
    const x = calculateX(cubeX, cubeY, cubeZ, A.current, B.current, C.current);
    const y = calculateY(cubeX, cubeY, cubeZ, A.current, B.current, C.current);
    const z = calculateZ(cubeX, cubeY, cubeZ, A.current, B.current) + 100;

    const ooz = 1 / z;
    const xp = Math.floor(width / 2 + 40 * ooz * x * 2);
    const yp = Math.floor(height / 2 + 40 * ooz * y);

    const idx = xp + yp * width;
    if (idx >= 0 && idx < width * height) {
      if (ooz > zBuffer.current[idx]) {
        zBuffer.current[idx] = ooz;
        buffer.current[idx] = ch;
      }
    }
  };

  useEffect(() => {
    const renderInterval = setInterval(() => {
      buffer.current.fill(backgroundASCIICode);
      zBuffer.current.fill(0);

      // Render surfaces
      for (let cubeX = -cubeSize; cubeX < cubeSize; cubeX += 0.8) {
        for (let cubeY = -cubeSize; cubeY < cubeSize; cubeY += 0.8) {
          calculateForSurface(cubeX, cubeY, cubeSize, "#");
          calculateForSurface(cubeSize, cubeY, cubeX, "$");
          calculateForSurface(-cubeSize, cubeY, -cubeX, "@");
          calculateForSurface(-cubeX, cubeY, -cubeSize, "%");
          calculateForSurface(cubeX, cubeSize, cubeY, "*");
          calculateForSurface(cubeX, -cubeSize, -cubeY, "+");
        }
      }

      let output = "";
      for (let k = 0; k < width * height; k++) {
        output += k % width === 0 ? "\\n" : buffer.current[k];
      }
      setFrame(output);

      // Update rotation angles
      A.current += 0.02;
      B.current += 0.05;
      C.current += 0.01;
    }, 30);

    return () => clearInterval(renderInterval);
  }, []);

  return (
    <pre className="text-[8px] sm:text-[10px] md:text-[12px] leading-[0.8] font-mono text-white opacity-80 select-none whitespace-pre">
      {frame}
    </pre>
  );
};

export default AsciiCube;`
        },
        {
          name: "app/page.tsx",
          language: "tsx",
          code: `import AsciiCube from "@/components/AsciiCube";

export default function Home() {
  return (
    <div className="flex flex-col h-screen w-screen bg-[#000000] text-[#d4d4d4] select-none font-mono">
      <main className="flex w-full h-full items-center justify-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <AsciiCube />
      </main>
    </div>
  );
}`
        }
      ]
    },
    conclusion: {
      content: "This creates a responsive, rotating 3D cube rendered entirely with ASCII characters, styled using Tailwind CSS classes for positioning and font adjustments.",
      author: "Alberto"
    },
    relatedTutorialIds: []
  },
  {
    id: 'liquid-steel-background-animation',
    title: 'Liquid Steel Background Animation',
    description: 'This project demonstrates a liquid steel background effect that evaporates on scroll. The effect is built with Next.js, TypeScript, and WebGL for rendering the fluid dynamics.',
    link: 'https://github.com/K4mp47/liquid-steel',
    date: 'January 12, 2026',
    category: '3D',
    image: '/steel.png',
    video: '/liquid-steel.mp4',
    difficulty: 'Advanced',
    duration: 'Long',
    intro: {
      content: "This project demonstrates a liquid steel background effect that evaporates on scroll. The effect is built with Next.js, TypeScript, and WebGL for rendering the fluid dynamics. This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)."
    },
    setup: {
      items: [
        { type: 'text', content: "To set up a new Next.js project, you can use the following command:." },
        { type: 'command', content: "npx create-next-app@latest" },
        { type: 'text', content: "After that, install the required dependencies:" },
        { type: 'command', content: "npm install framer-motion" },
        { type: 'text', content: "Now you are ready to start" }
      ]
    },
    implementation: {
      description: "The main logic is in two files: `components/LiquidBackground.tsx` and `app/page.tsx`.",
      principles: ["WebGL", "Framer Motion", "Shaders"],
      files: [
        {
          name: "components/LiquidBackground.tsx",
          language: "tsx",
          code: ` "use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface LiquidBackgroundProps {
  speed?: number;
  colorScheme?: 'cosmic' | 'ocean' | 'lava' | 'aurora';
  interactive?: boolean;
}

const LiquidBackground: React.FC<LiquidBackgroundProps> = ({
  speed = 0.3,
  colorScheme = 'cosmic',
  interactive = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Mouse interaction with Framer Motion
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Smooth spring animations for mouse movement
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // Transform mouse position to shader coordinates
  const shaderMouseX = useTransform(smoothMouseX, [0, 1], [0, 1]);
  const shaderMouseY = useTransform(smoothMouseY, [0, 1], [1, 0]); // Flip Y

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: false
    });

    if (!gl) {
      setError("WebGL not supported");
      return;
    }

    const vertexShaderSource = \`
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    \`;

    const fragmentShaderSource = \`
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform int u_colorScheme;
      uniform float u_mouseInfluence;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        vec3 i = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        i = mod289(i);
        vec4 p = permute(permute(permute(
          i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
          i.y + vec4(0.0, i1.y, i2.y, 1.0)) +
          i.x + vec4(0.0, i1.x, i2.x, 1.0));
        float n_ = 0.142857142857;
        vec3 ns = n_ * D.wyz - D.xzx;
        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      float pattern(vec2 p, float t, vec2 mouse, out vec2 q, out vec2 r) {
        // Add mouse influence to the pattern
        vec2 mouseOffset = (mouse - 0.5) * u_mouseInfluence;
        
        q = vec2(
          snoise(vec3(p + mouseOffset + vec2(0.0, 0.0), t * 0.1)),
          snoise(vec3(p + mouseOffset + vec2(5.2, 1.3), t * 0.1))
        );
        
        r = vec2(
          snoise(vec3(p + 4.0 * q + vec2(1.7, 9.2), t * 0.15)),
          snoise(vec3(p + 4.0 * q + vec2(8.3, 2.8), t * 0.15))
        );
        
        return snoise(vec3(p + 4.0 * r + mouseOffset * 0.5, t * 0.05));
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float ratio = u_resolution.x / u_resolution.y;
        vec2 p = (uv - 0.5) * 1.5;
        p.x *= ratio;

        float t = u_time * 0.3;
        vec2 q, r;
        float f = pattern(p, t, u_mouse, q, r);

        f = f * 0.5 + 0.5;
        f = smoothstep(0.2, 0.8, f);

        vec3 col_deep, col_mid, col_bright;
        
        if (u_colorScheme == 0) {
          col_deep = vec3(0.01, 0.01, 0.03);
          col_mid = vec3(0.1, 0.15, 0.25);
          col_bright = vec3(0.8, 0.9, 1.0);
        } else if (u_colorScheme == 1) {
          col_deep = vec3(0.0, 0.02, 0.05);
          col_mid = vec3(0.0, 0.15, 0.3);
          col_bright = vec3(0.3, 0.7, 0.9);
        } else if (u_colorScheme == 2) {
          col_deep = vec3(0.05, 0.0, 0.0);
          col_mid = vec3(0.3, 0.05, 0.0);
          col_bright = vec3(1.0, 0.4, 0.0);
        } else {
          col_deep = vec3(0.0, 0.02, 0.03);
          col_mid = vec3(0.0, 0.2, 0.15);
          col_bright = vec3(0.2, 0.9, 0.7);
        }

        vec3 color = mix(col_deep, col_mid, f);

        float light = pow(max(0.0, f), 3.0);
        color += light * col_bright * 0.4;

        float spec = pow(f, 16.0);
        color += spec * col_bright * 0.6;

        float scatter = pow(f, 2.0) * (1.0 - f);
        color += scatter * col_mid * 0.3;

        float edge = pow(1.0 - f, 4.0);
        color += edge * col_mid * 0.2;

        vec3 warpColor = vec3(length(q), length(r), length(q - r)) * 0.1;
        color += warpColor * col_bright * 0.15;

        gl_FragColor = vec4(color, 1.0);
      }
    \`;

    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const program = gl.createProgram();
    const vShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

    if (!program || !vShader || !fShader) {
      setError("Failed to create shader program");
      return;
    }

    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setError("Program link error: " + gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1
    ]), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, 'u_time');
    const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');
    const mouseLocation = gl.getUniformLocation(program, 'u_mouse');
    const colorSchemeLocation = gl.getUniformLocation(program, 'u_colorScheme');
    const mouseInfluenceLocation = gl.getUniformLocation(program, 'u_mouseInfluence');

    const colorSchemeMap = { cosmic: 0, ocean: 1, lava: 2, aurora: 3 };
    gl.uniform1i(colorSchemeLocation, colorSchemeMap[colorScheme]);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = \`\${window.innerWidth}px\`;
      canvas.style.height = \`\${window.innerHeight}px\`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('resize', resize);
    resize();

    // Subscribe to Framer Motion values
    const unsubscribeX = shaderMouseX.on('change', () => { });
    const unsubscribeY = shaderMouseY.on('change', () => { });

    let animationFrame: number;
    const render = (time: number) => {
      gl.uniform1f(timeLocation, time * 0.001 * speed);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform2f(mouseLocation, shaderMouseX.get(), shaderMouseY.get());
      gl.uniform1f(mouseInfluenceLocation, interactive ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    // Trigger entrance animation
    setTimeout(() => setIsVisible(true), 100);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      unsubscribeX();
      unsubscribeY();
      gl.deleteProgram(program);
      gl.deleteShader(vShader);
      gl.deleteShader(fShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, [speed, colorScheme, interactive, shaderMouseX, shaderMouseY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      className="w-full h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    >
      <motion.canvas
        ref={canvasRef}
        initial={{ scale: 1.1, filter: "blur(20px)" }}
        animate={{
          scale: isVisible ? 1 : 1.1,
          filter: isVisible ? "blur(0px)" : "blur(20px)"
        }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      />

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {error}
        </motion.div>
      )}
    </motion.div>
  );
};

export default LiquidBackground;`
        },
        {
          name: "app/page.tsx",
          language: "tsx",
          code: `import LiquidBackground from "@/components/LiquidBackground";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="opacity-70 scale-[100%] flex min-h-screen w-full flex-col items-center justify-between bg-white dark:bg-black sm:items-start">
        <LiquidBackground />
      </main>
    </div>
  );
}`
        }
      ]
    },
    conclusion: {
      content: "This tutorial showed how to create a stunning liquid background animation using WebGL and React. Feel free to experiment with the shader code to create your own unique effects.",
      author: "Alberto"
    },
    relatedTutorialIds: [
      'liquid-background-animation'
    ]
  },
  {
    id: 'iphone-spline-animation',
    title: 'iPhone Animation with Spline',
    description: 'Interactive iPhone animation effect using Spline 3D models within a Next.js application.',
    link: 'https://github.com/k4mp47/iphone-animation',
    date: 'January 18, 2026',
    category: 'Scroll',
    image: '/iphone.png',
    video: '/iphone-animation.mp4',
    difficulty: 'Intermediate',
    duration: 'Medium',
    intro: {
      content: "This project demonstrates an interactive iPhone animation effect using Spline 3D models within a Next.js application. It features a two-column layout with scrollable text content on the left and a fixed 3D Spline model on the right."
    },
    setup: {
      items: [
        { type: 'text', content: "First of all, create the next project and import the required dependencies:" },
        { type: 'command', content: "npx create-next-app@latest" },
        { type: 'command', content: "npm install @splinetool/react-spline" },
        { type: 'text', content: "First, run the development server:" },
        { type: 'command', content: "npm run dev" },
        { type: 'text', content: "Open http://localhost:3000 with your browser to see the result." }
      ]
    },
    implementation: {
      description: "The implementation involves integrating Spline 3D models into a Next.js app with a responsive two-column layout.",
      principles: ["Spline 3D Integration", "Two-Column Layout", "Scrollable Text Content", "Custom Font"],
      files: [
        {
          name: "app/layout.tsx",
          language: "tsx",
          code: `import type { Metadata } from "next";
import { Geist, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={\`\${geistSans.variable} \${splineSansMono.variable} antialiased\`}
      >
        {children}
      </body>
    </html>
  );
}`
        },
        {
          name: "app/page.tsx",
          language: "tsx",
          code: `import Model from "@/components/Spline";

export default function Home() {
  return (
    <div className="flex h-[300vh] items-start bg-zinc-50 dark:bg-[#C9C9C9]">
      <div className="w-1/2 pt-16 pl-16 font-mono bg-[#C9C9C9]">
        <div className="h-[100vh]">
          <h2 className="text-[4rem] spline-sans-mono-bold text-gray-900/80 ">Section 1</h2>
          <p className="text-[1.4rem] spline-sans-mono-medium text-gray-900/40">This is the first section of text. It appears at the top.</p>
        </div>
        <div className="h-[100vh] pt-16">
          <h2 className="text-[4rem] spline-sans-mono-bold text-gray-900/80">Section 2</h2>
          <p className="text-[1.4rem] spline-sans-mono-medium text-gray-900/40">This is the second section of text. You will see this as you scroll down.</p>
        </div>
        <div className="h-[100vh] pt-16">
          <h2 className="text-[4rem] spline-sans-mono-bold text-gray-900/80">Section 3</h2>
          <p className="text-[1.4rem] spline-sans-mono-medium text-gray-900/40">This is the third and final section of text.</p>
        </div>
      </div>
      <main className="w-1/2 flex justify-center h-screen fixed top-0 right-0 bg-[#C9C9C9]">
        <Model />
      </main>
    </div>
  );
}`
        },
        {
          name: "components/Spline.tsx",
          language: "tsx",
          code: `import Spline from '@splinetool/react-spline/next';

export default function Model() {
  return (
    <main className='w-full flex justify-center h-screen'>
      <Spline
        scene="https://prod.spline.design/VkJLd2f-r1Gr0j9b/scene.splinecode"
      />
    </main>
  );
}`
        },
        {
          name: "tailwind.config.ts",
          language: "typescript",
          code: `import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-spline-sans-mono)'],
      },
    },
  },
  plugins: [],
}
export default config`
        }
      ]
    },
    conclusion: {
      content: "This project uses next/font to automatically optimize and load fonts, specifically Geist and Spline Sans Mono.",
      author: "Alberto"
    },
    relatedTutorialIds: []
  },
  {
    id: 'pixelated-clouds-dither-background',
    title: 'Pixelated Clouds Dither Background',
    description: "Recreate Deep-ML's ambient pixelated cloud background using WebGL, Bayer 8×8 matrix dithering, and domain-warped noise.",
    link: 'https://github.com/K4mp47/cloud_background',
    date: 'September 11, 2026',
    category: 'Backgrounds',
    image: '/cloud-background.png',
    video: '/cloud-background.mp4',
    difficulty: 'Intermediate',
    duration: 'Medium',
    subtitle: 'Retro Bayer dithering meets modern WebGL domain warping',
    intro: {
      title: 'Retro pixel dithering in modern WebGL',
      content: 'Deep-ML features a distinctive ambient background: stippled, retro-pixelated clouds that churn and drift smoothly across dark and light themes without visual dot shimmer. This tutorial breaks down how to build this as a standalone, zero-dependency React component using WebGL, Bayer ordered matrix dithering, periodic value noise, and synchronized lattice drift.'
    },
    setup: {
      title: 'Project setup',
      items: [
        { type: 'text', content: 'Start with a React and TypeScript project (Next.js, Vite, or Remix). For lightweight WebGL rendering, we use ogl.' },
        { type: 'command', content: 'npm install ogl' },
        { type: 'text', content: 'Add the PixelatedCloudBackground.tsx component into your components directory. It requires no additional shader files or global providers.' }
      ]
    },
    implementation: {
      title: 'Building the shader & component',
      description: 'The effect consists of four key components: a tileable value noise function, a fractal Brownian motion (fBm) generator, dual-phase domain warping for organic churn, and a Bayer 8×8 dithering threshold matrix whose lattice drifts in sync with the noise field.',
      principles: [
        'Tileable periodic value noise prevents visible boundary resets during continuous drift.',
        'Domain warping applies noise displacements on separate phase vectors so the clouds churn internally as they travel.',
        'A co-drifting Bayer 8×8 matrix snaps to whole pixel cells, preventing stationary dot scintillation and flickering.',
        'Fixed 1.0 device pixel ratio (dpr) and pixelated image-rendering preserve crisp 1:1 hardware pixel alignment.'
      ],
      files: [
        {
          name: 'components/PixelatedCloudBackground.tsx',
          language: 'tsx',
          code: `"use client";

import React, { useEffect, useRef, useState } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

export interface PixelatedCloudBackgroundProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Speed multiplier for noise drift and domain warping (default: 1) */
  speed?: number;
  /** Pause animation drift (default: false) */
  isPaused?: boolean;
  /** Cloud density / tone multiplier (default: 1.0) */
  gain?: number;
  /** Pixel cell size in pixels (default: 2 for authentic Deep-ML look) */
  cellSize?: number;
  /** Whether to apply soft edge dissolve at top & bottom (default: true) */
  enableFade?: boolean;
  /** Optional custom RGB ink color override [R, G, B] with values 0.0 - 1.0 */
  customInk?: [number, number, number] | null;
  /** Additional CSS class names */
  className?: string;
  /** Optional children rendered on top of the background */
  children?: React.ReactNode;
}

const VERTEX_SHADER = /* glsl */ \`
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
\`;

const FRAGMENT_SHADER = /* glsl */ \`
precision highp float;

uniform vec2  uResolution;
uniform vec2  uDrift;
uniform vec2  uWarpPhase;
uniform vec3  uInk;
uniform float uGain;
uniform float uCell;
uniform float uEnableFade;

varying vec2 vUv;

float Bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}

#define Bayer4(a) (Bayer2(0.5 * (a)) * 0.25 + Bayer2(a))
#define Bayer8(a) (Bayer4(0.5 * (a)) * 0.25 + Bayer2(a))

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

/** Periodic value noise that tiles every "period" cells so drift wraps unseen */
float noise2(vec2 x, float period) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  vec2 a = mod(i, period);
  vec2 b = mod(i + 1.0, period);
  return mix(
    mix(hash21(a), hash21(vec2(b.x, a.y)), f.x),
    mix(hash21(vec2(a.x, b.y)), hash21(b), f.x),
    f.y
  );
}

/** Octaves double and period doubles so every octave stays tileable */
float fbm(vec2 p) {
  float amp = 0.5;
  float s = 0.0;
  float per = 64.0;
  for (int i = 0; i < 4; i++) {
    s += amp * noise2(p, per);
    p *= 2.0;
    per *= 2.0;
    amp *= 0.5;
  }
  return s;
}

void main() {
  vec2 frag = vUv * uResolution;
  vec2 q = (frag + uDrift) * 0.004;

  // Domain warp on its own phase for natural churning
  vec2 warp = vec2(
    fbm(q + vec2(1.7, 9.2) + uWarpPhase.x),
    fbm(q + vec2(8.3, 2.8) - uWarpPhase.y)
  );

  float field = fbm(q + warp * 1.55);
  field = smoothstep(0.28, 0.80, field);

  // Vertical edge dissolve
  float vy = frag.y / uResolution.y;
  float verticalFade = smoothstep(0.0, 0.34, vy) * smoothstep(0.0, 0.34, 1.0 - vy);
  float fade = mix(1.0, verticalFade, uEnableFade);

  float tone = field * fade * uGain;

  // Lattice travels with the noise field snapped to whole cells
  vec2 latticeDrift = mod(floor(uDrift / uCell) * uCell, 16.0);
  float th = Bayer8((frag + latticeDrift) / uCell);

  float v = step(th, tone) * step(0.006, tone);

  gl_FragColor = vec4(uInk, v);
}
\`;

const INK_COLORS = {
  dark: [0.247, 0.247, 0.275] as [number, number, number], // Deep-ML dark ink
  light: [0.72, 0.72, 0.76] as [number, number, number],   // Deep-ML light ink
};

const modPositive = (n: number, m: number) => ((n % m) + m) % m;

function getSystemIsDark(): boolean {
  if (typeof window === "undefined") return true;
  if (document.documentElement.classList.contains("dark")) return true;
  if (document.documentElement.classList.contains("light")) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * PixelatedCloudBackground
 *
 * Self-contained, single-file reusable component implementing Deep-ML's
 * exact Bayer 8x8 dithered domain-warped cloud background.
 */
export function PixelatedCloudBackground({
  speed = 1,
  isPaused = false,
  gain = 1,
  cellSize = 2,
  enableFade = true,
  customInk = null,
  className = "",
  children,
  ...rest
}: PixelatedCloudBackgroundProps) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Dynamic parameters ref to avoid re-initializing the WebGL program
  const paramsRef = useRef({
    speed,
    isPaused,
    gain,
    cellSize,
    enableFade,
    customInk,
    isDark,
  });

  // Track system / class-based dark mode without hard external dependencies
  useEffect(() => {
    setMounted(true);
    setIsDark(getSystemIsDark());

    const updateTheme = () => setIsDark(getSystemIsDark());
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", updateTheme);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", updateTheme);
    };
  }, []);

  useEffect(() => {
    paramsRef.current = {
      speed,
      isPaused,
      gain,
      cellSize,
      enableFade,
      customInk,
      isDark,
    };
  }, [speed, isPaused, gain, cellSize, enableFade, customInk, isDark]);

  useEffect(() => {
    if (!mounted) return;
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        dpr: 1, // Fixed 1.0 DPR for crisp retro pixel dithering
        alpha: true,
        antialias: false,
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.display = "block";
    gl.canvas.style.imageRendering = "pixelated";
    host.appendChild(gl.canvas);

    const initialInk = paramsRef.current.customInk
      ? paramsRef.current.customInk
      : paramsRef.current.isDark
      ? INK_COLORS.dark
      : INK_COLORS.light;

    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uResolution: { value: [1, 1] },
        uDrift: { value: [0, 0] },
        uWarpPhase: { value: [0, 0] },
        uInk: { value: [...initialInk] },
        uGain: { value: gain },
        uCell: { value: cellSize },
        uEnableFade: { value: enableFade ? 1.0 : 0.0 },
      },
    });

    const geometry = new Triangle(gl);
    const mesh = new Mesh(gl, { geometry, program });

    const handleResize = () => {
      const width = host.offsetWidth || window.innerWidth || 1920;
      const height = host.offsetHeight || window.innerHeight || 1080;
      renderer.setSize(width, height);
      program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(host);

    let isRunning = true;
    let animId = 0;
    let lastTime = performance.now();
    let accumulatedTime = 0;

    const animate = (now: number) => {
      if (!isRunning) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const p = paramsRef.current;
      if (!p.isPaused) {
        accumulatedTime += dt * p.speed;
      }

      const t = accumulatedTime;
      const currentInk = p.customInk
        ? p.customInk
        : p.isDark
        ? INK_COLORS.dark
        : INK_COLORS.light;

      const uniforms = program.uniforms;
      uniforms.uDrift.value = [
        modPositive(-46 * t, 16000),
        modPositive(19 * t, 16000),
      ];
      uniforms.uWarpPhase.value = [
        modPositive(0.05 * t, 64),
        modPositive(0.04 * t, 64),
      ];
      uniforms.uInk.value = [...currentInk];
      uniforms.uGain.value = p.gain;
      uniforms.uCell.value = p.cellSize;
      uniforms.uEnableFade.value = p.enableFade ? 1.0 : 0.0;

      renderer.render({ scene: mesh });
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      isRunning = false;
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (gl.canvas.parentElement === host) {
        host.removeChild(gl.canvas);
      }
    };
  }, [mounted]);

  return (
    <div
      className={\`relative w-full h-full overflow-hidden \${className}\`}
      {...rest}
    >
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      />
      {children && <div className="relative z-10 w-full h-full">{children}</div>}
    </div>
  );
}

export default PixelatedCloudBackground;
`
        },
        {
          name: 'app/page.tsx',
          language: 'tsx',
          code: `import PixelatedCloudBackground from "@/components/pixelated-cloud-background";

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Single reusable pixelated cloud background component */}
      <PixelatedCloudBackground className="fixed inset-0 w-full h-full" />
    </main>
  );
}
`
        }
      ]
    },
    conclusion: {
      title: 'Performant, zero-CPU ambient aesthetics',
      content: 'By locking the dithering lattice drift to whole pixel cells and delegating all math to a single WebGL fragment shader, this component renders at a silky 60 FPS while consuming virtually zero CPU. It automatically responds to dark and light mode changes and works both as a full-bleed canvas and as a container wrapper.',
      author: 'Alberto'
    },
    relatedTutorialIds: ['liquid-background-animation', 'liquid-steel-background-animation']
  }
];
