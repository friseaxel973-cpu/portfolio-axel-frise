import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* My Worldwide Box, box Angleterre : modèle 3D interactif.
   Unités : centimètres. La box repose sur y = 0. */

const W = 32, D = 22, H = 14, T = 0.3, LIP = 4;
const BG = 0x2b1a12;

function noiseNormal(size, scale, strength, seed) {
  // Bruit fractal converti en carte de normales (grain du carton, poils de peluche)
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const h = new Float32Array(size * size);
  for (let oct = 0, amp = 1, f = scale; oct < 4; oct++, amp *= 0.5, f *= 2) {
    const g = Math.max(2, Math.round(f));
    const grid = new Float32Array((g + 1) * (g + 1)).map(() => rnd());
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const gx = (x / size) * g, gy = (y / size) * g;
      const x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
      const ix = (a, b) => grid[(b % g) * (g + 1) + (a % g)];
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const v = (ix(x0, y0) * (1 - sx) + ix(x0 + 1, y0) * sx) * (1 - sy) + (ix(x0, y0 + 1) * (1 - sx) + ix(x0 + 1, y0 + 1) * sx) * sy;
      h[y * size + x] += v * amp;
    }
  }
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    const dx = h[y * size + ((x + 1) % size)] - h[y * size + ((x - 1 + size) % size)];
    const dy = h[((y + 1) % size) * size + x] - h[((y - 1 + size) % size) * size + x];
    const n = new THREE.Vector3(-dx * strength, -dy * strength, 1).normalize();
    data[i * 4] = (n.x * 0.5 + 0.5) * 255; data[i * 4 + 1] = (n.y * 0.5 + 0.5) * 255; data[i * 4 + 2] = (n.z * 0.5 + 0.5) * 255; data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true;
  return t;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function unionJack(g, w, h) {
  g.fillStyle = '#012169'; g.fillRect(0, 0, w, h);
  const d = Math.hypot(w, h);
  g.save(); g.translate(w / 2, h / 2);
  for (const a of [Math.atan2(h, w), -Math.atan2(h, w)]) {
    g.save(); g.rotate(a); g.fillStyle = '#fff'; g.fillRect(-d / 2, -h * 0.1, d, h * 0.2); g.fillStyle = '#C8102E'; g.fillRect(-d / 2, -h * 0.035, d, h * 0.07); g.restore();
  }
  g.restore();
  g.fillStyle = '#fff'; g.fillRect(w * 0.41, 0, w * 0.18, h); g.fillRect(0, h * 0.4, w, h * 0.2);
  g.fillStyle = '#C8102E'; g.fillRect(w * 0.445, 0, w * 0.11, h); g.fillRect(0, h * 0.44, w, h * 0.12);
}

export function initBox3D(root, base) {
  const stage = root.querySelector('.b3-stage');
  const cap = root.querySelector('.b3-cap');
  const list = root.querySelector('.b3-list') || root.parentElement.querySelector('.b3-list');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (e) { root.classList.add('b3-nogl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  stage.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'La box Angleterre en 3D : une valise en carton avec son contenu');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 85, 175);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;

  const camera = new THREE.PerspectiveCamera(30, 1, 1, 600);
  let camK = 1;
  const VIEWS = {
    home: { p: new THREE.Vector3(54, 46, 80), t: new THREE.Vector3(0, 13, 0) },
    inside: { p: new THREE.Vector3(0, 66, 26), t: new THREE.Vector3(0, 2, 0) },
    table: { p: new THREE.Vector3(0, 82, 96), t: new THREE.Vector3(0, 0, 14) },
  };
  camera.position.copy(VIEWS.home.p);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(VIEWS.home.t);
  controls.enableDamping = true; controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.maxPolarAngle = 1.42;
  controls.autoRotate = false; controls.autoRotateSpeed = 0.55;
  controls.addEventListener('start', () => { controls.autoRotate = false; camTween = null; });

  // Lumières : une lumière principale chaude, un contre-jour, l'environnement fait le reste
  const key = new THREE.DirectionalLight(0xfff1dc, 2.6);
  key.position.set(28, 58, 34); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 10, far: 160 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd7a8, 1.1); rim.position.set(-40, 30, -45); scene.add(rim);
  const spot = new THREE.SpotLight(0xffe3bd, 900, 160, 0.55, 0.9, 1.6); spot.position.set(0, 90, 30); spot.target.position.set(0, 0, 6); scene.add(spot, spot.target);

  const floor = new THREE.Mesh(new THREE.CircleGeometry(260, 64), new THREE.MeshStandardMaterial({ color: 0x33200f, roughness: 0.92 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // Textures
  const loader = new THREE.TextureLoader();
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const tex = (n, srgb = true) => { const t = loader.load(base + n); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
  const paperN = noiseNormal(256, 18, 2.2, 7); paperN.repeat.set(3, 3);
  const furN = noiseNormal(256, 90, 6, 11); furN.repeat.set(3, 3);

  const extMat = (n) => new THREE.MeshPhysicalMaterial({ map: tex(n), roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.45, normalMap: paperN, normalScale: new THREE.Vector2(0.12, 0.12) });
  const inMat = (n) => new THREE.MeshStandardMaterial({ map: tex(n), roughness: 0.82, normalMap: paperN, normalScale: new THREE.Vector2(0.18, 0.18) });
  const edge = new THREE.MeshStandardMaterial({ color: 0xc09a6b, roughness: 0.95 });

  const box = new THREE.Group(); scene.add(box);
  const add = (geo, mats, x, y, z, parent = box) => { const m = new THREE.Mesh(geo, mats); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  // ordre des faces : +x, -x, +y, -y, +z, -z. Chaque paroi tourne sur sa charnière, comme le gabarit qu'on plie.
  const pv = (x, y, z, parent = box) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const pFront = pv(0, 0, D / 2), pBack = pv(0, 0, -D / 2), pLeft = pv(-W / 2, 0, 0), pRight = pv(W / 2, 0, 0);
  add(new THREE.BoxGeometry(W, H, T), [edge, edge, edge, edge, extMat('front.webp'), inMat('in-front.webp')], 0, H / 2, -T / 2, pFront);
  add(new THREE.BoxGeometry(W, H, T), [edge, edge, edge, edge, inMat('in-back.webp'), extMat('back.webp')], 0, H / 2, T / 2, pBack);
  add(new THREE.BoxGeometry(T, H, D - 2 * T), [inMat('in-left.webp'), extMat('left.webp'), edge, edge, edge, edge], T / 2, H / 2, 0, pLeft);
  add(new THREE.BoxGeometry(T, H, D - 2 * T), [extMat('right.webp'), inMat('in-right.webp'), edge, edge, edge, edge], -T / 2, H / 2, 0, pRight);
  add(new THREE.BoxGeometry(W, T, D), [edge, edge, inMat('in-bottom.webp'), extMat('back.webp'), edge, edge], 0, T / 2, 0);

  // Le couvercle : charnière à l'arrière, découpe de la poignée près du bord avant
  const lid = pv(0, H, 0, pBack);
  const shape = new THREE.Shape();
  shape.moveTo(-W / 2, -D); shape.lineTo(W / 2, -D); shape.lineTo(W / 2, 0); shape.lineTo(-W / 2, 0); shape.closePath();
  const hole = new THREE.Path(); const hz0 = D - 2.7, hz1 = D - 1.7, hw = 4;
  hole.moveTo(-hw, -hz1); hole.lineTo(-hw, -hz0); hole.lineTo(hw, -hz0); hole.lineTo(hw, -hz1); hole.closePath();
  shape.holes.push(hole);
  const capGeo = new THREE.ShapeGeometry(shape, 8); capGeo.rotateX(-Math.PI / 2);
  const p = capGeo.attributes.position, uv = capGeo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + W / 2) / W, 1 - p.getZ(i) / D);
  const top = add(capGeo, extMat('lid.webp'), 0, T + 0.002, 0, lid);
  const under = add(capGeo.clone(), inMat('in-lid.webp'), 0, -0.002, 0, lid); under.material.side = THREE.BackSide;
  const sides = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false }); sides.rotateX(-Math.PI / 2);
  const sidesMesh = add(sides, [new THREE.MeshBasicMaterial({ visible: false }), edge], 0, 0, 0, lid);
  const pLip = pv(0, T, D, lid);
  add(new THREE.BoxGeometry(W + 2 * T, LIP, T), [edge, edge, edge, edge, extMat('lip.webp'), inMat('in-front.webp')], 0, -LIP / 2, T / 2, pLip);
  const flaps = [];
  const flapShape = new THREE.Shape(); flapShape.moveTo(0, 0); flapShape.lineTo(D, 0); flapShape.lineTo(D, -LIP); flapShape.closePath();
  for (const sx of [-1, 1]) {
    const fg = new THREE.ShapeGeometry(flapShape); fg.rotateY(-Math.PI / 2);
    const fm = new THREE.MeshPhysicalMaterial({ map: tex('flap.webp'), roughness: 0.5, clearcoat: 0.3, side: THREE.DoubleSide });
    const pf = pv(sx * (W / 2 + T + 0.01), T, 0, lid); pf.userData.sx = sx; flaps.push(pf); add(fg, fm, 0, 0, 0, pf);
  }
  const LID_OPEN = -1.78;
  let lidAngle = LID_OPEN, lidTarget = LID_OPEN;

  // ---------- Le contenu de la box Angleterre ----------
  const items = [];
  const furMat = (c, sheen) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 1, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color(sheen), normalMap: furN, normalScale: new THREE.Vector2(0.38, 0.38) });
  const sph = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const cap3 = (r, l, mat, parent) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 8, 24), mat); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  function makeBear() {
    const g = new THREE.Group();
    const fur = furMat(0xb88452, 0xf2d6ad), muzzle = furMat(0xe2c39a, 0xfff0d8);
    const red = new THREE.MeshPhysicalMaterial({ color: 0xb10f1d, roughness: 0.75, sheen: 0.6, sheenColor: new THREE.Color(0xff6b6b), normalMap: furN, normalScale: new THREE.Vector2(0.25, 0.25) });
    const black = furMat(0x0d0d0d, 0x4a4a4a); black.normalScale.set(0.9, 0.9);
    const gold = new THREE.MeshStandardMaterial({ color: 0xd9a93a, metalness: 1, roughness: 0.3 });
    const gloss = new THREE.MeshPhysicalMaterial({ color: 0x050505, roughness: 0.15, clearcoat: 1 });
    const white = new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.7 });
    sph(4.6, red, 0, 7.2, 0, 1, 1.22, 0.92, g);
    const belt = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.42, 12, 48), white); belt.rotation.x = Math.PI / 2; belt.position.y = 5.6; belt.scale.set(1, 0.92, 1); g.add(belt);
    [8.4, 10.1, 11.6].forEach((y, i) => sph(0.32, gold, 0, y, 4.05 - i * 0.18, 1, 1, 0.6, g));
    sph(4.1, fur, 0, 15.6, 0.2, 1, 0.95, 0.95, g);
    sph(1.9, muzzle, 0, 14.6, 3.5, 1.05, 0.78, 0.8, g);
    sph(0.6, gloss, 0, 15.25, 4.95, 1.25, 0.8, 0.8, g);
    sph(0.42, gloss, -1.35, 16.5, 3.55, 1, 1, 0.7, g); sph(0.42, gloss, 1.35, 16.5, 3.55, 1, 1, 0.7, g);
    sph(1.35, fur, -3.25, 18.2, -0.3, 1, 1, 0.55, g); sph(1.35, fur, 3.25, 18.2, -0.3, 1, 1, 0.55, g);
    sph(4.4, black, 0, 21.2, -0.2, 1, 1.42, 1, g);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.12, 8, 48, Math.PI), gold); strap.rotation.z = Math.PI; strap.position.set(0, 15.8, 0.6); strap.scale.set(1, 0.85, 1); g.add(strap);
    for (const s of [-1, 1]) {
      const arm = cap3(1.45, 4.6, red, g); arm.position.set(s * 4.7, 8.6, 1.2); arm.rotation.set(0.55, 0, s * 0.42);
      sph(1.45, fur, s * 5.7, 5.7, 2.7, 1, 1, 1, g);
      const leg = cap3(1.85, 3.2, fur, g); leg.position.set(s * 2.6, 2.1, 3.1); leg.rotation.x = Math.PI / 2 - 0.15;
      sph(1.5, muzzle, s * 2.6, 2.35, 5.7, 1, 1.05, 0.35, g);
    }
    return g;
  }

  function makeBook() {
    const g = new THREE.Group();
    const cover = canvasTex(560, 760, (c, w, h) => {
      unionJack(c, w, h);
      c.fillStyle = 'rgba(255,255,255,.94)'; c.fillRect(30, 110, w - 60, 250);
      c.fillStyle = '#012169'; c.textAlign = 'center';
      c.font = '800 44px Arial, sans-serif'; c.fillText('DICTIONNAIRE', w / 2, 180);
      c.fillStyle = '#C8102E'; c.font = '800 40px Arial, sans-serif'; c.fillText('ANGLAIS – FRANÇAIS', w / 2, 240);
      c.fillStyle = '#012169'; c.font = '700 34px Arial, sans-serif'; c.fillText('ILLUSTRÉ', w / 2, 300);
      c.fillStyle = '#F5C400'; c.beginPath(); c.arc(w - 90, 90, 62, 0, 7); c.fill();
      c.fillStyle = '#012169'; c.font = '800 22px Arial'; c.fillText('+ de 2 000', w - 90, 84); c.fillText('mots', w - 90, 110);
    });
    const spine = canvasTex(80, 760, (c, w, h) => { c.fillStyle = '#012169'; c.fillRect(0, 0, w, h); c.fillStyle = '#C8102E'; c.fillRect(0, 60, w, 14); c.fillRect(0, h - 74, w, 14); c.save(); c.translate(w / 2, h / 2); c.rotate(Math.PI / 2); c.fillStyle = '#fff'; c.font = '700 30px Arial'; c.textAlign = 'center'; c.fillText('ANGLAIS – FRANÇAIS', 0, 10); c.restore(); });
    const pages = canvasTex(64, 512, (c, w, h) => { c.fillStyle = '#efe7d6'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(120,100,70,${0.06 + Math.random() * 0.08})`; c.fillRect(x, 0, 1, h); } });
    const pagesTop = pages.clone(); pagesTop.rotation = Math.PI / 2; pagesTop.center.set(0.5, 0.5); pagesTop.needsUpdate = true;
    const cv = new THREE.MeshPhysicalMaterial({ map: cover, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25 });
    const back = new THREE.MeshPhysicalMaterial({ color: 0x012169, roughness: 0.4, clearcoat: 0.5 });
    const sp = new THREE.MeshPhysicalMaterial({ map: spine, roughness: 0.4, clearcoat: 0.5 });
    const pg = new THREE.MeshStandardMaterial({ map: pages, roughness: 0.9 });
    const pgT = new THREE.MeshStandardMaterial({ map: pagesTop, roughness: 0.9 });
    const b = new THREE.Mesh(new RoundedBoxGeometry(14, 19, 2.6, 2, 0.12), cv);
    // RoundedBoxGeometry n'a qu'un groupe : on garde la couverture partout, puis on habille les tranches
    b.castShadow = b.receiveShadow = true; g.add(b);
    const addPl = (w, h, mat, x, y, z, ry = 0, rx = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); g.add(m); return m; };
    addPl(2.6, 19, sp, -7.005, 0, 0, -Math.PI / 2);
    addPl(2.3, 18.6, pg, 7.005, 0, 0, Math.PI / 2);
    addPl(13.6, 2.3, pgT, 0, 9.505, 0, 0, -Math.PI / 2);
    addPl(14, 19, back, 0, 0, -1.305, Math.PI);
    return g;
  }

  function makeGlobe() {
    const g = new THREE.Group();
    const label = canvasTex(512, 64, (c, w, h) => { c.fillStyle = '#16110d'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8c35a'; c.font = '700 34px Georgia, serif'; c.textAlign = 'center'; for (let i = 0; i < 2; i++) c.fillText('LONDON', w / 4 + i * w / 2, 44); });
    const baseMat = new THREE.MeshPhysicalMaterial({ map: label, color: 0xffffff, roughness: 0.3, clearcoat: 1 });
    const baseGeo = new THREE.CylinderGeometry(2.7, 3.2, 2, 48, 1, false);
    const bs = new THREE.Mesh(baseGeo, [baseMat, new THREE.MeshPhysicalMaterial({ color: 0x16110d, roughness: 0.3, clearcoat: 1 }), baseMat]);
    bs.position.y = 1; bs.castShadow = true; g.add(bs);
    const stone = new THREE.MeshStandardMaterial({ color: 0xcdb27a, roughness: 0.55, metalness: 0.2 });
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.6, 0.9), stone); tower.position.y = 3.9; g.add(tower);
    const clock = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.1, 1.15), stone); clock.position.y = 5.2; g.add(clock);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), new THREE.MeshStandardMaterial({ color: 0xfff6dc, roughness: 0.4 })); face.position.set(0, 5.2, 0.58); g.add(face);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.6, 4), new THREE.MeshStandardMaterial({ color: 0x3f5b4a, roughness: 0.5, metalness: 0.4 })); roof.position.y = 6.55; roof.rotation.y = Math.PI / 4; g.add(roof);
    const bus = new THREE.Mesh(new RoundedBoxGeometry(1.6, 1, 0.6, 2, 0.12), new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.4 })); bus.position.set(1.3, 2.6, 0.6); g.add(bus);
    const snowGeo = new THREE.BufferGeometry(); const N = 140, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const r = 3.1 * Math.cbrt(Math.random()), th = Math.random() * 6.28, ph = Math.acos(2 * Math.random() - 1); pos[i * 3] = r * Math.sin(ph) * Math.cos(th); pos[i * 3 + 1] = 5.4 + r * Math.cos(ph); pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th); }
    snowGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, transparent: true, opacity: 0.9 }));
    g.add(snow); g.userData.snow = snow;
    const glass = new THREE.Mesh(new THREE.SphereGeometry(3.5, 64, 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, transmission: 1, thickness: 0.6, ior: 1.45, clearcoat: 1, envMapIntensity: 1.2 }));
    glass.position.y = 5.3; glass.castShadow = false; g.add(glass);
    return g;
  }

  function makeBus() {
    const g = new THREE.Group();
    const side = canvasTex(512, 340, (c, w, h) => {
      c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#1b2430'; for (let i = 0; i < 6; i++) { c.fillRect(26 + i * 78, 32, 64, 76); c.fillRect(26 + i * 78, 168, 64, 70); }
      c.fillStyle = '#f2efe6'; c.fillRect(0, 136, w, 16); c.fillStyle = '#f4c300'; c.font = '700 30px Arial'; c.textAlign = 'center'; c.fillText('LONDON', w / 2, 290);
    });
    const front = canvasTex(256, 340, (c, w, h) => { c.fillStyle = '#c8102e'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b2430'; c.fillRect(24, 30, w - 48, 80); c.fillRect(24, 166, w - 48, 74); c.fillStyle = '#111'; c.fillRect(40, 8, w - 80, 20); c.fillStyle = '#ffb000'; c.font = '700 16px Arial'; c.textAlign = 'center'; c.fillText('12  PICCADILLY', w / 2, 24); c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(50, 300, 14, 0, 7); c.arc(w - 50, 300, 14, 0, 7); c.fill(); });
    const sm = new THREE.MeshPhysicalMaterial({ map: side, roughness: 0.3, clearcoat: 0.8 });
    const fm = new THREE.MeshPhysicalMaterial({ map: front, roughness: 0.3, clearcoat: 0.8 });
    const rf = new THREE.MeshPhysicalMaterial({ color: 0xb30d27, roughness: 0.35, clearcoat: 0.8 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.2, 2.3), [fm, fm, rf, rf, sm, sm]); body.position.y = 2.5; body.castShadow = true; g.add(body);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.6 });
    for (const x of [-2.1, 2.1]) for (const z of [-1.05, 1.05]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.4, 24), wheelMat); w.rotation.x = Math.PI / 2; w.position.set(x, 0.62, z); w.castShadow = true; g.add(w); }
    const metal = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 1, roughness: 0.22 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.13, 12, 40), metal); ring.position.set(-2.4, 6.2, 0); g.add(ring);
    const link = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.08, 8, 20), metal); link.position.set(-2.4, 4.85, 0); link.rotation.y = Math.PI / 2; g.add(link);
    return g;
  }

  function makeShot() {
    const g = new THREE.Group();
    const pts = [new THREE.Vector2(0, 0), new THREE.Vector2(1.45, 0), new THREE.Vector2(1.55, 0.05), new THREE.Vector2(1.95, 5), new THREE.Vector2(1.82, 5), new THREE.Vector2(1.42, 0.7), new THREE.Vector2(0, 0.7)];
    const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transmission: 1, thickness: 0.4, ior: 1.5, clearcoat: 1, side: THREE.DoubleSide }));
    glass.castShadow = true; g.add(glass);
    const lbl = canvasTex(512, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#c8102e'; c.font = 'italic 700 54px Georgia, serif'; c.textAlign = 'center'; c.fillText('Londres', 128, 80); c.fillText('Londres', 384, 80); c.fillStyle = '#012169'; c.fillRect(30, 96, 196, 6); c.fillRect(286, 96, 196, 6); });
    const dec = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.73, 2.2, 48, 1, true), new THREE.MeshStandardMaterial({ map: lbl, transparent: true, roughness: 0.5, depthWrite: false }));
    dec.position.y = 2.8; g.add(dec);
    return g;
  }

  function makeCoins() {
    const g = new THREE.Group();
    const cu = new THREE.MeshStandardMaterial({ color: 0xb8733e, metalness: 1, roughness: 0.33 });
    [[0, 0.08, 0, 0], [1.6, 0.08, 0.9, 0.3], [0.5, 0.25, 1.4, 1.1]].forEach(([x, y, z, r]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.16, 40), cu); c.position.set(x, y, z); c.rotation.set(r * 0.12, r, r * 0.08); c.castShadow = true; g.add(c); });
    return g;
  }

  function makeDisc(img, r, h, rimColor, metal) {
    const g = new THREE.Group();
    const side = new THREE.MeshStandardMaterial({ color: rimColor, metalness: metal ? 1 : 0, roughness: metal ? 0.25 : 0.6 });
    const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), side); d.position.y = h / 2; d.castShadow = true; g.add(d);
    const t = tex(img); const face = new THREE.Mesh(new THREE.CircleGeometry(r * 0.98, 48), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.25, clearcoat: metal ? 1 : 0.6 }));
    face.rotation.x = -Math.PI / 2; face.position.y = h + 0.005; g.add(face);
    return g;
  }

  function makePaper(img, w, h, curl) {
    const geo = new THREE.PlaneGeometry(w, h, 12, 12);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (w / 2); p.setZ(i, curl * (x * x)); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex(img), roughness: 0.85, side: THREE.DoubleSide, normalMap: paperN, normalScale: new THREE.Vector2(0.1, 0.1) }));
    m.castShadow = m.receiveShadow = true;
    const g = new THREE.Group(); g.add(m); return g;
  }


  function makeTea() {
    const g = new THREE.Group();
    const lbl = canvasTex(1024, 512, (c, w, h) => {
      c.fillStyle = '#0f2a4a'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#c9a24a'; c.fillRect(0, 26, w, 8); c.fillRect(0, h - 34, w, 8);
      for (let k = 0; k < 2; k++) { const x0 = k * w / 2; c.fillStyle = '#f1e6cf'; c.textAlign = 'center'; c.font = 'italic 600 56px Georgia, serif'; c.fillText('English', x0 + w / 4, 200); c.font = '700 64px Georgia, serif'; c.fillText('Breakfast', x0 + w / 4, 280); c.fillStyle = '#c9a24a'; c.font = '600 34px Georgia, serif'; c.fillText('THÉ NOIR · 20 SACHETS', x0 + w / 4, 350); }
    });
    const side = new THREE.MeshPhysicalMaterial({ map: lbl, metalness: 0.35, roughness: 0.35, clearcoat: 0.6 });
    const metal = new THREE.MeshStandardMaterial({ color: 0xc9a24a, metalness: 1, roughness: 0.28 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 8.6, 56, 1, true), side); body.position.y = 4.3; body.castShadow = true; g.add(body);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(3.3, 56), metal); bot.rotation.x = Math.PI / 2; bot.position.y = 0.01; g.add(bot);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(3.42, 3.42, 1.1, 56), metal); lid.position.y = 8.75; lid.castShadow = true; g.add(lid);
    return g;
  }
  function makeShortbread() {
    const g = new THREE.Group();
    const tartan = canvasTex(512, 512, (c, w, h) => {
      c.fillStyle = '#9b1c22'; c.fillRect(0, 0, w, h);
      const band = (x, y, ww, hh, col) => { c.fillStyle = col; c.fillRect(x, y, ww, hh); };
      for (let i = 0; i < 4; i++) { band(i * 128 + 40, 0, 48, h, 'rgba(18,40,28,.75)'); band(0, i * 128 + 40, w, 48, 'rgba(18,40,28,.75)'); band(i * 128 + 60, 0, 6, h, 'rgba(230,200,90,.8)'); band(0, i * 128 + 60, w, 6, 'rgba(230,200,90,.8)'); }
    });
    const topT = canvasTex(1024, 640, (c, w, h) => {
      c.drawImage(tartan.image, 0, 0, w, h); c.fillStyle = 'rgba(244,236,218,.96)'; c.fillRect(140, 190, w - 280, 260);
      c.strokeStyle = '#9b1c22'; c.lineWidth = 6; c.strokeRect(156, 206, w - 312, 228);
      c.fillStyle = '#2a1a12'; c.textAlign = 'center'; c.font = 'italic 600 54px Georgia, serif'; c.fillText('Butter', w / 2, 290); c.font = '700 86px Georgia, serif'; c.fillText('Shortbread', w / 2, 380);
    });
    const tm = new THREE.MeshPhysicalMaterial({ map: tartan, roughness: 0.4, metalness: 0.3, clearcoat: 0.8 });
    const tt = new THREE.MeshPhysicalMaterial({ map: topT, roughness: 0.4, metalness: 0.3, clearcoat: 0.8 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(12, 4.2, 7.6), [tm, tm, tt, tm, tm, tm]); b.position.y = 2.1; b.castShadow = b.receiveShadow = true; g.add(b);
    return g;
  }
  const E = (x, y, z, rx = 0, ry = 0, rz = 0) => ({ p: new THREE.Vector3(x, y, z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)) });
  const FLAT = -Math.PI / 2;
  const CW = 9, CH = 12.6;
  const defs = [
    { id: 'lettre', short: 'La lettre du pays', name: 'La lettre « Welcome to England »', text: 'La carte du pays du mois : l’Angleterre, entre tradition et modernité, de Sherlock Holmes aux Beatles.', make: () => makePaper('letter.webp', CW, CH, 0.2), home: E(-14.9, T + CH / 2 + 0.2, 4.2, 0, Math.PI / 2 - 0.05), out: E(-3, 0.08, 24, FLAT, 0, -0.06) },
    { id: 'recette', short: 'La carte recette', name: 'La carte recette', text: 'La recette du mois : les scones, à déguster avec confiture de fraise et clotted cream, comme au tea time.', make: () => makePaper('recipe.webp', CW, CH, 0.2), home: E(3.2, T + CH / 2 + 0.2, -9.3, -0.1, 0), out: E(8, 0.08, 24, FLAT, 0, 0.08) },
    { id: 'merci', short: 'La carte merci', name: 'La carte de remerciement', text: '« Merci d’avoir commandé » : son QR code mène à la présentation détaillée des produits de la box.', make: () => makePaper('merci.webp', CW, CH, 0.1), home: E(15.0, T + CH / 2 + 0.2, 1.2, 0, -Math.PI / 2 + 0.05), out: E(19, 0.08, 23, FLAT, 0, 0.2) },
    { id: 'the', short: 'Le thé', name: 'Le thé English Breakfast', text: 'La spécialité du mois : de quoi préparer son propre tea time.', make: makeTea, home: E(-9.8, T, -5.6, 0, 0.6), out: E(-26, 0, 8, 0, 0.6) },
    { id: 'biscuits', short: 'Les sablés', name: 'Les sablés au beurre', text: 'Le snack du mois, dans une boîte en métal qu’on garde après.', make: makeShortbread, home: E(4.8, T, -3.4, 0, -0.06), out: E(-14, 0, 12, 0, 0.25) },
    { id: 'globe', short: 'La boule à neige', name: 'La boule à neige de Londres', text: 'Le mini objet typique du mois : Big Ben et un bus rouge sous la neige.', make: makeGlobe, home: E(10.8, T, 6.6, 0, -0.5), out: E(26, 0, 9, 0, -0.4) },
    { id: 'bus', short: 'Le bus', name: 'Le porte-clés bus à impériale', text: 'Le bus rouge à deux étages, symbole de Londres, à accrocher à ses clés.', make: makeBus, home: E(-9.0, T, 7.2, 0, 0.2), out: E(16, 0, 34, 0, -0.35) },
    { id: 'magnet', short: 'Le magnet', name: 'Le magnet du mois', text: 'Un magnet par box : pays après pays, ils forment peu à peu un planisphère sur le frigo.', make: () => makeDisc('magnet.webp', 3.1, 0.45, 0xf4f1ea, false), home: E(-1.4, T, 5.0, 0, 0.3), out: E(-1, 0, 36, 0, 0.2) },
    { id: 'pins', short: 'Les pins', name: 'Les pins de la marque', text: 'Des pins aux couleurs de la box, pour garder un souvenir de chaque voyage.', make: () => { const g = new THREE.Group(); const a = makeDisc('pin-1.webp', 1.35, 0.22, 0xcfcfcf, true); const b = makeDisc('pin-2.webp', 1.35, 0.22, 0xcfcfcf, true); b.position.set(2.4, 0, 1.0); g.add(a, b); return g; }, home: E(3.2, T, 8.0, 0, 0.4), out: E(7, 0, 37, 0, 0.2) },
    { id: 'pieces', short: 'Les pennies', name: 'Des pennies', text: 'Quelques vraies pièces anglaises, pour le dépaysement.', make: makeCoins, home: E(-6.2, T, 1.0, 0, 0.4), out: E(-11, 0, 35) },
  ];
  const content = new THREE.Group(); box.add(content);
  for (const d of defs) {
    const o = d.make(); o.position.copy(d.home.p); o.quaternion.copy(d.home.q);
    o.traverse((m) => { if (m.isMesh) { m.castShadow = m.castShadow !== false; m.userData.item = d; } });
    content.add(o); d.obj = o; d.lift = 0; d.t = 0; items.push(d);
  }

  // ---------- Animations ----------
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let state = { open: true, empty: false };
  let camTween = null;
  function goView(name, dur = 1.6) {
    const v = VIEWS[name];
    camTween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: v.p.clone().sub(v.t).multiplyScalar(camK).add(v.t), t1: v.t.clone(), s: performance.now(), d: reduce ? 0.01 : dur };
  }
  function setOpen(o) { state.open = o; lidTarget = o ? LID_OPEN : 0; if (!o && state.empty) {} sync(); }
  function setEmpty(e) {
    state.empty = e;
    if (e && !state.open) setOpen(true);
    const wait = e && lidAngle > LID_OPEN * 0.7 ? 450 : 0;
    items.forEach((d, i) => { d.anim = { from: d.t, to: e ? 1 : 0, s: performance.now() + (reduce ? 0 : wait + (e ? i : items.length - i) * 90), d: reduce ? 0.01 : 1.15 }; });
    goView(e ? 'table' : 'home');
    sync();
  }
  let selected = null;
  function select(d) {
    selected = d;
    items.forEach((x) => (x.liftTarget = x === d ? 1 : 0));
    list.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === (d && d.id))));
    if (d) { cap.querySelector('b').textContent = d.name; cap.querySelector('span').textContent = d.text; cap.hidden = false; }
    else cap.hidden = true;
  }
  function sync() {
    const bo = root.querySelector('[data-b3="open"]'), be = root.querySelector('[data-b3="empty"]');
    bo.textContent = state.open ? 'Fermer la box' : 'Ouvrir la box';
    be.textContent = state.empty ? 'Tout remettre dans la box' : 'Vider la box';
    bo.disabled = state.empty;
  }
  root.querySelector('[data-b3="open"]').addEventListener('click', () => { controls.autoRotate = false; setOpen(!state.open); goView('home'); });
  root.querySelector('[data-b3="empty"]').addEventListener('click', () => { controls.autoRotate = false; select(null); setEmpty(!state.empty); });
  root.querySelector('[data-b3="inside"]').addEventListener('click', () => { controls.autoRotate = false; if (state.empty) setEmpty(false); setOpen(true); goView('inside'); });
  defs.forEach((d) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = d.id; b.textContent = d.short; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { controls.autoRotate = false; if (!state.open) setOpen(true); select(selected === d ? null : d); }); list.appendChild(b); });

  // Clic sur un objet (sans le confondre avec une rotation)
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(content.children, true).find((h) => h.object.userData.item);
    if (hit) { controls.autoRotate = false; select(selected === hit.object.userData.item ? null : hit.object.userData.item); }
    else if (ray.intersectObject(box, true).length && !state.open) setOpen(true);
    else select(null);
  });
  renderer.domElement.addEventListener('pointermove', (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    renderer.domElement.style.cursor = ray.intersectObjects(content.children, true).some((h) => h.object.userData.item) ? 'pointer' : 'grab';
  });

  // ---------- Pliage ----------
  const HALF = Math.PI / 2;
  const tall = root.classList.contains('b3-tall');
  let prog = tall && !reduce ? 0 : 1, wasBuilt = null;
  const stepEls = [...root.querySelectorAll('.b3-steps li')];
  items.forEach((d, i) => (d.order = i));
  const KEYS = [
    [0, new THREE.Vector3(0, 128, 62), new THREE.Vector3(0, 0, -11)],
    [0.42, new THREE.Vector3(46, 74, 66), new THREE.Vector3(0, 5, -2)],
    [0.68, new THREE.Vector3(60, 38, 62), new THREE.Vector3(0, 10, 0)],
    [0.9, VIEWS.home.p, VIEWS.home.t],
    [1, VIEWS.home.p, VIEWS.home.t],
  ];
  function camPath(p, pos, tgt) {
    let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
    const [a0, p0, t0] = KEYS[i], [a1, p1, t1] = KEYS[i + 1];
    const k = ease(Math.min(1, Math.max(0, (p - a0) / (a1 - a0))));
    pos.lerpVectors(p0, p1, k); tgt.lerpVectors(t0, t1, k); pos.sub(tgt).multiplyScalar(camK).add(tgt); camera.lookAt(tgt);
  }

  // ---------- Boucle ----------
  const q = new THREE.Quaternion(), v = new THREE.Vector3();
  let running = false, last = performance.now();
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    // progression du pliage, pilotée par le défilement
    const r = root.getBoundingClientRect();
    const span = Math.max(1, r.height - innerHeight);
    const pTarget = reduce || !tall ? 1 : Math.min(1, Math.max(0, -r.top / span));
    prog += (pTarget - prog) * (1 - Math.pow(0.0008, dt));
    if (Math.abs(pTarget - prog) < 0.0005) prog = pTarget;
    const seg = (a, b) => ease(Math.min(1, Math.max(0, (prog - a) / (b - a))));
    const k1 = seg(0.06, 0.26), k2 = seg(0.18, 0.4), k3 = seg(0.36, 0.5), k4 = seg(0.48, 0.62), k5 = seg(0.74, 0.86);
    pLeft.rotation.z = HALF * (1 - k1); pRight.rotation.z = -HALF * (1 - k1);
    pFront.rotation.x = HALF * (1 - k2); pBack.rotation.x = -HALF * (1 - k2);
    pLip.rotation.x = -HALF * (1 - k3); flaps.forEach((f) => (f.rotation.z = f.userData.sx * HALF * (1 - k3)));
    const built = prog >= 0.999;
    if (!built) { lidAngle = -HALF * (1 - k4) + LID_OPEN * k5; lidTarget = LID_OPEN; state.open = k5 > 0.5; }
    else lidAngle += (lidTarget - lidAngle) * (reduce ? 1 : 1 - Math.pow(0.0025, dt));
    lid.rotation.x = lidAngle;
    const drop = Math.min(1, Math.max(0, (prog - 0.84) / 0.16));
    if (built !== wasBuilt) { wasBuilt = built; root.classList.toggle('b3-ready', built); controls.enabled = built; if (!built) { if (state.empty) setEmpty(false); select(null); controls.autoRotate = false; } sync(); }
    stepEls.forEach((el, i) => el.classList.toggle('on', i === (prog < 0.12 ? 0 : prog < 0.6 ? 1 : prog < 0.76 ? 2 : 3)));
    if (!built) {
      // caméra scénarisée : du dessus pour lire le gabarit, puis vers la vue d'ensemble
      camPath(prog, camera.position, controls.target);
    }
    // objets
    for (const d of items) {
      if (d.anim) { const k = Math.min(1, Math.max(0, (now - d.anim.s) / (d.anim.d * 1000))); d.t = d.anim.from + (d.anim.to - d.anim.from) * ease(k); if (k >= 1) d.anim = null; }
      d.lift += ((d.liftTarget || 0) - d.lift) * (1 - Math.pow(0.002, dt));
      v.lerpVectors(d.home.p, d.out.p, d.t); v.y += Math.sin(d.t * Math.PI) * 18 + d.lift * 2.4;
      const di = Math.min(1, Math.max(0, drop * 1.6 - d.order * 0.06)); d.obj.visible = di > 0.001;
      v.y += (1 - ease(di)) * 34;
      d.obj.position.copy(v);
      q.slerpQuaternions(d.home.q, d.out.q, d.t); d.obj.quaternion.copy(q);
      if (d.lift > 0.001) d.obj.rotateY(Math.sin(now / 600) * 0.06 * d.lift);
      if (d.obj.userData.snow) d.obj.children.forEach((c) => { if (c.isPoints) c.rotation.y += dt * 0.25; });
    }
    if (camTween && built) {
      const k = Math.min(1, (now - camTween.s) / (camTween.d * 1000)), e = ease(k);
      camera.position.lerpVectors(camTween.p0, camTween.p1, e); controls.target.lerpVectors(camTween.t0, camTween.t1, e);
      if (k >= 1) camTween = null;
    }
    if (built) controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = 30; camK = camera.aspect < 0.75 ? 1.9 : camera.aspect < 1.2 ? 1.35 : 1; scene.fog.near = 95 * camK; scene.fog.far = 200 * camK; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage); resize();
  let opened = false;
  const io = new IntersectionObserver((es) => {
    const vis = es[0].isIntersecting;
    if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(frame);  }
    if (!vis) running = false;
  }, { threshold: 0.15 });
  io.observe(root);
  sync();
  const api = { setOpen, setEmpty, select, goView, items, renderer, scene, camera, controls }; window.__b3 = api; return api;
}

window.initBox3D = initBox3D;
