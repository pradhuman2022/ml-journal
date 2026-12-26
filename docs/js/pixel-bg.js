// The site's background: a floor of blocks that rise and fall, like units in a network switching on and off.
// It is drawn small and stretched over the window, so every pixel shows.
// shortcut: three.js is served unminified (about 420 KB compressed), bundle it if page weight starts to matter.
import * as THREE from '../vendor/three/three.module.js';

const PIXEL = 2;   // one drawn pixel covers this many screen pixels
const N = 128;     // blocks per side: fills a window up to 2.4 times wider than it is tall
const VIEW = 44;   // blocks visible from the top of the window to the bottom, roughly. A bigger number means smaller blocks (keep N near 3 times this)
const FPS = 12;    // low on purpose: the blocks move in steps, and it is easy on the battery

// Block colour by level: dim greys, lighter when high, so the waves show without pulling the eye from the text.
const LEVELS = ['#1a1a1a', '#1f1f1f', '#242424', '#2a2a2a', '#303030', '#373737', '#3f3f3f', '#4a4a4a', '#6a6a6a']
  .map((c) => new THREE.Color(c));

const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
if (gl) start();   // no 3D support: the page keeps its plain CSS background

function start() {
  canvas.id = 'pixel-bg';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl });
  renderer.setClearColor('#000');
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera();
  camera.position.set(60, 60, 60);   // the same distance on all three axes: the isometric view of pixel-art games
  camera.lookAt(0, 0, 0);

  // One box with three flat shades and no lights. Faces come in the order +x, -x, +y, -y, +z, -z, four corners each.
  const box = new THREE.BoxGeometry(0.86, 1, 0.86).translate(0, 0.5, 0);
  const shades = [0.22, 0.22, 1, 1, 0.5, 0.5];
  box.setAttribute('color', new THREE.Float32BufferAttribute(shades.flatMap((s) => Array(12).fill(s)), 3));
  const blocks = new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial({ vertexColors: true }), N * N);
  blocks.frustumCulled = false;      // the floor always fills the view
  scene.add(blocks);

  // Slow overlapping waves, between -1 and 1.
  const wave = (i, j, t) =>
    0.6 * Math.sin(i * 0.21 + t * 0.5) * Math.cos(j * 0.17 - t * 0.35) + 0.4 * Math.sin((i + j) * 0.09 - t * 0.25);

  const m = new THREE.Matrix4();
  function draw(t) {
    for (let i = 0, k = 0; i < N; i++) {
      for (let j = 0; j < N; j++, k++) {
        const level = Math.round(wave(i, j, t) * 4) + 4;   // nine levels, so blocks move in steps
        blocks.setMatrixAt(k, m.makeScale(1, 0.3 * (level + 1), 1).setPosition(i - N / 2, 0, j - N / 2));
        blocks.setColorAt(k, LEVELS[level]);
      }
    }
    blocks.instanceMatrix.needsUpdate = true;
    blocks.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function resize() {
    renderer.setSize(Math.ceil(innerWidth / PIXEL), Math.ceil(innerHeight / PIXEL), false);   // false: CSS keeps it stretched
    camera.top = VIEW / 2;
    camera.bottom = -camera.top;
    camera.right = camera.top * innerWidth / innerHeight;
    camera.left = -camera.right;
    camera.far = 300;
    camera.updateProjectionMatrix();
  }

  let t = 0;
  let last = -Infinity;
  addEventListener('resize', () => { resize(); draw(t); });
  resize();
  draw(t);

  // People who ask their system for less motion get the still picture.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  requestAnimationFrame(function frame(now) {
    requestAnimationFrame(frame);
    if (now - last < 1000 / FPS) return;
    last = now;
    t = now / 1000;
    draw(t);
  });
}
