// Scoped WebGL moment for the Motion chapter.
// One fixed full-viewport renderer draws planes synced to each .film__media rect.
// Falls back silently to the plain <img> if WebGL is unavailable or reduced-motion.
import * as THREE from 'three';

const vertex = /* glsl */`
  uniform float uTime;
  uniform float uHover;
  uniform float uVelocity;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float wave = sin(p.y * 6.0 + uTime * 1.5) * 0.5 + 0.5;
    p.z += wave * (abs(uVelocity) * 0.6 + uHover * 0.15);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */`
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uPlane;
  uniform vec2 uImage;
  uniform float uHover;
  uniform float uVelocity;
  uniform float uTime;
  varying vec2 vUv;

  // cover-fit uv
  vec2 cover(vec2 uv, vec2 plane, vec2 image) {
    float pa = plane.x / plane.y;
    float ia = image.x / image.y;
    vec2 scale = pa > ia ? vec2(1.0, ia / pa) : vec2(pa / ia, 1.0);
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uv = cover(vUv, uPlane, uImage);
    float shift = (abs(uVelocity) * 0.03 + uHover * 0.006);
    float bend = sin(uv.y * 3.14159 + uTime) * uVelocity * 0.02;
    uv.x += bend;
    float r = texture2D(uTexture, uv + vec2(shift, 0.0)).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, uv - vec2(shift, 0.0)).b;
    vec3 col = vec3(r, g, b);
    // subtle vignette + hover lift
    float d = distance(vUv, vec2(0.5));
    col *= 1.0 - d * 0.35;
    col += uHover * 0.04;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) { return false; }
}

export function initFilmGL({ reduced }) {
  if (reduced || !webglOK()) return;

  const anchors = [...document.querySelectorAll('.film__media[data-gl]')];
  if (!anchors.length) return;

  let renderer, camera, scene;
  const planes = [];
  let active = false;
  let lastScroll = window.scrollY;
  let velocity = 0;
  const loader = new THREE.TextureLoader();

  const canvas = document.createElement('canvas');
  Object.assign(canvas.style, {
    position: 'fixed', inset: '0', width: '100%', height: '100%',
    pointerEvents: 'none', zIndex: '1',
  });

  function setup() {
    scene = new THREE.Scene();
    const w = window.innerWidth, h = window.innerHeight;
    camera = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, -1000, 1000);
    camera.position.z = 10;
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
  }

  function addPlane(anchor) {
    const img = anchor.querySelector('img');
    const url = anchor.dataset.gl;
    const geo = new THREE.PlaneGeometry(1, 1, 24, 24);
    const mat = new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, transparent: true,
      uniforms: {
        uTexture: { value: null },
        uPlane: { value: new THREE.Vector2(1, 1) },
        uImage: { value: new THREE.Vector2(16, 9) },
        uHover: { value: 0 }, uTargetHover: { value: 0 },
        uVelocity: { value: 0 }, uTime: { value: 0 },
      },
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    scene.add(mesh);
    const rec = { anchor, img, mesh, mat, loaded: false, url };
    planes.push(rec);

    loader.load(url, (tex) => {
      tex.minFilter = THREE.LinearFilter;
      mat.uniforms.uTexture.value = tex;
      mat.uniforms.uImage.value.set(tex.image.width, tex.image.height);
      rec.loaded = true;
      img.style.opacity = '0';
      mesh.visible = true;
    });

    anchor.addEventListener('mouseenter', () => (mat.uniforms.uTargetHover.value = 1));
    anchor.addEventListener('mouseleave', () => (mat.uniforms.uTargetHover.value = 0));
  }

  function layout() {
    const w = window.innerWidth, h = window.innerHeight;
    planes.forEach((p) => {
      const r = p.anchor.getBoundingClientRect();
      if (r.bottom < -200 || r.top > h + 200 || !p.loaded) { p.mesh.visible = p.loaded && false; return; }
      p.mesh.visible = true;
      p.mesh.scale.set(r.width, r.height, 1);
      p.mesh.position.set(r.left + r.width / 2 - w / 2, -(r.top + r.height / 2 - h / 2), 0);
      p.mat.uniforms.uPlane.value.set(r.width, r.height);
    });
  }

  function onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.left = -w / 2; camera.right = w / 2; camera.top = h / 2; camera.bottom = -h / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  const clock = new THREE.Clock();
  function render() {
    if (!active) return;
    requestAnimationFrame(render);
    const t = clock.getElapsedTime();
    const cur = window.scrollY;
    velocity += ((cur - lastScroll) - velocity) * 0.2;
    lastScroll = cur;
    const vNorm = Math.max(-1, Math.min(1, velocity / 40));
    layout();
    planes.forEach((p) => {
      p.mat.uniforms.uTime.value = t;
      p.mat.uniforms.uHover.value += (p.mat.uniforms.uTargetHover.value - p.mat.uniforms.uHover.value) * 0.08;
      p.mat.uniforms.uVelocity.value += (vNorm - p.mat.uniforms.uVelocity.value) * 0.1;
    });
    renderer.render(scene, camera);
  }

  // Only spin up the renderer when the Motion chapter is near.
  const gate = new IntersectionObserver((entries) => {
    const near = entries.some((e) => e.isIntersecting);
    if (near && !active) {
      if (!renderer) { setup(); document.body.appendChild(canvas); anchors.forEach(addPlane); }
      active = true; clock.start(); render();
    } else if (!near && active) {
      active = false;
    }
  }, { rootMargin: '300px 0px' });

  const motionSec = document.getElementById('motion');
  if (motionSec) gate.observe(motionSec);
  window.addEventListener('resize', () => { if (renderer) onResize(); });
}
