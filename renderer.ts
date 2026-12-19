import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Offline frame-sequence renderer for the Janus product cuts.
// Driven headlessly by scripts/render-frames.mjs (Playwright), not shown to visitors.
// window.ready / window.setScene / window.setT / window.resize are the remote-control API.

const canvas = document.getElementById('c') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const scene = new THREE.Scene();
scene.environment = envTex;

const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.05, 100);

// Key + rim + fill, consistent across both products.
const key = new THREE.DirectionalLight(0xbfd6ff, 3.1);
key.position.set(4.2, 6, 3.5);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.near = 1;
key.shadow.camera.far = 20;
key.shadow.camera.left = -6;
key.shadow.camera.right = 6;
key.shadow.camera.top = 6;
key.shadow.camera.bottom = -6;
key.shadow.bias = -0.0015;
scene.add(key);
const rim = new THREE.DirectionalLight(0x2790ff, 2.4);
rim.position.set(-5, 3.2, -4);
scene.add(rim);
const fill = new THREE.AmbientLight(0x1a2740, 0.65);
scene.add(fill);

// Ground: a soft radial disc so the product has a shadow plane without a hard horizon.
function makeGroundTex() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 512;
  const x = cv.getContext('2d')!;
  const g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0, 'rgba(10,14,22,0.85)');
  g.addColorStop(0.6, 'rgba(10,14,22,0.4)');
  g.addColorStop(1, 'rgba(10,14,22,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const ground = new THREE.Mesh(
  new THREE.CircleGeometry(6, 64),
  new THREE.MeshBasicMaterial({map: makeGroundTex(), transparent: true, depthWrite: false}),
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.001;
ground.receiveShadow = true;
scene.add(ground);

const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const groups: Record<string, THREE.Group> = {};
let current: THREE.Group | null = null;

// The organic body-shell surfaces are modelled with duplicated per-face vertices
// (so every mesh keeps a flat default normal); the mechanical parts (crossmembers,
// battery blocks, brake parts) are meant to stay crisp and flat, like an exploded
// parts diagram, so only these panels get their normals smoothed and a clearcoat.
const SMOOTH_PANELS = new Set([
  'Sculpted_aerodynamic_body_shell',
  'Floating_silver_roof_crown',
  'Front_bonnet_panel',
  'Rear_liftback_panel',
  'Panoramic_smoked_glass_greenhouse',
  'Aerodynamic_side_mirror',
]);

function smoothNormals(geo: THREE.BufferGeometry, angleDeg = 60) {
  const nonIndexed = geo.index ? geo.toNonIndexed() : geo;
  const pos = nonIndexed.attributes.position;
  // Defensive: some meshopt-decoded primitives report an index/vertex count that
  // isn't an exact multiple of 3 (a stray trailing vertex). Drop any remainder
  // rather than reading past the attribute's end.
  const triCount = Math.floor(pos.count / 3);
  const faceNormals = new Float32Array(triCount * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), cb = new THREE.Vector3(), ab = new THREE.Vector3();
  const key = (i: number) => `${pos.getX(i).toFixed(3)},${pos.getY(i).toFixed(3)},${pos.getZ(i).toFixed(3)}`;
  const byPos = new Map<string, number[]>();
  for (let f = 0; f < triCount; f++) {
    const i0 = f * 3, i1 = i0 + 1, i2 = i0 + 2;
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
    cb.subVectors(c, b); ab.subVectors(a, b); cb.cross(ab);
    faceNormals[f * 3] = cb.x; faceNormals[f * 3 + 1] = cb.y; faceNormals[f * 3 + 2] = cb.z;
    for (const i of [i0, i1, i2]) {
      const k = key(i);
      const list = byPos.get(k);
      if (list) list.push(f); else byPos.set(k, [f]);
    }
  }
  const cosLimit = Math.cos((angleDeg * Math.PI) / 180);
  const out = new Float32Array(pos.count * 3);
  const fn = new THREE.Vector3(), gn = new THREE.Vector3(), acc = new THREE.Vector3();
  for (let f = 0; f < triCount; f++) {
    fn.set(faceNormals[f * 3], faceNormals[f * 3 + 1], faceNormals[f * 3 + 2]).normalize();
    for (let corner = 0; corner < 3; corner++) {
      const i = f * 3 + corner;
      const list = byPos.get(key(i))!;
      acc.set(0, 0, 0);
      for (const g of list) {
        gn.set(faceNormals[g * 3], faceNormals[g * 3 + 1], faceNormals[g * 3 + 2]).normalize();
        if (fn.dot(gn) >= cosLimit) acc.add(gn);
      }
      acc.normalize();
      out[i * 3] = acc.x; out[i * 3 + 1] = acc.y; out[i * 3 + 2] = acc.z;
    }
  }
  nonIndexed.setAttribute('normal', new THREE.BufferAttribute(out, 3));
  return nonIndexed;
}

async function load(name: string, url: string, upAxisZ = false) {
  const gltf = await loader.loadAsync(url);
  const g = gltf.scene;
  if (upAxisZ) g.rotation.x = -Math.PI / 2;
  g.updateMatrixWorld(true);
  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      const m = o as THREE.Mesh;
      m.castShadow = true;
      m.receiveShadow = true;
      const src = m.material as THREE.MeshStandardMaterial;
      if (SMOOTH_PANELS.has(m.name)) {
        m.geometry = smoothNormals(m.geometry);
        const phys = new THREE.MeshPhysicalMaterial({
          color: src.color.clone(),
          metalness: Math.min(1, src.metalness + 0.1),
          roughness: Math.max(0.12, src.roughness * 0.75),
          clearcoat: m.name.includes('glass') || m.name.includes('Panoramic') ? 0 : 1,
          clearcoatRoughness: 0.06,
          transparent: src.transparent,
          opacity: src.opacity,
          envMapIntensity: 1.6,
        });
        m.material = phys;
      } else if (src && 'envMapIntensity' in src) {
        src.envMapIntensity = 1.2;
      }
    }
  });
  const box = new THREE.Box3().setFromObject(g);
  const size = new THREE.Vector3();
  box.getSize(size);
  const center = new THREE.Vector3();
  box.getCenter(center);
  const scale = 2.4 / Math.max(size.x, size.y, size.z);
  g.scale.setScalar(scale);
  g.position.sub(center.multiplyScalar(scale));
  const box2 = new THREE.Box3().setFromObject(g);
  g.position.y -= box2.min.y;
  g.visible = false;
  scene.add(g);
  groups[name] = g;
}

type Beat = {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
};
// H1 after scaling: length (x) ~2.4, height (y) ~0.97, width (z) ~1.19, resting on y=0.
// GEOENERGY after scaling: footprint (x/z) ~2.4 x 1.78, height (y) ~0.15 — a low wide site model.
const paths: Record<string, Beat[]> = {
  h1: [
    {pos: [2.9, 1.05, 3.2], look: [0, 0.42, 0], fov: 26},
    {pos: [1.75, 0.68, 1.95], look: [0.15, 0.48, 0.05], fov: 23},
    {pos: [0.05, 0.62, 1.55], look: [0, 0.5, 0], fov: 20},
    {pos: [-1.55, 0.95, -1.1], look: [-0.25, 0.4, -0.2], fov: 23},
  ],
  geo: [
    {pos: [0, 2.3, 3.0], look: [0, 0.1, 0], fov: 30},
    {pos: [1.35, 1.0, 1.2], look: [0.25, 0.2, -0.15], fov: 23},
    {pos: [-1.1, 0.7, -0.35], look: [-0.15, 0.18, -0.5], fov: 21},
    {pos: [0, 2.0, -1.9], look: [0, 0.1, 0], fov: 26},
  ],
};

function smoothstep(e0: number, e1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function lerpVec(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function placeCamera(name: string, t: number) {
  const pts = paths[name];
  const n = pts.length - 1;
  const seg = Math.min(n - 1, Math.floor(t * n));
  const localT = smoothstep(0, 1, t * n - seg);
  const pos = lerpVec(pts[seg].pos, pts[seg + 1].pos, localT);
  const look = lerpVec(pts[seg].look, pts[seg + 1].look, localT);
  let fov = lerp(pts[seg].fov, pts[seg + 1].fov, localT);
  // Portrait cut: the close-in desktop beats land too tight on a single flat
  // panel once cropped to a tall frame, so pull the camera back and open the
  // fov a little to keep more of the product's silhouette in frame.
  if (aspect === 'm') {
    const pullback = 1.45;
    pos[0] = look[0] + (pos[0] - look[0]) * pullback;
    pos[1] = look[1] + (pos[1] - look[1]) * pullback;
    pos[2] = look[2] + (pos[2] - look[2]) * pullback;
    fov = Math.min(45, fov + 6);
  }
  camera.fov = fov;
  camera.position.set(...pos);
  camera.lookAt(...look);
  camera.updateProjectionMatrix();
}

let aspect: 'd' | 'm' = 'd';
function applySize() {
  const w = aspect === 'd' ? 1600 : 1000;
  const h = aspect === 'd' ? 900 : 1500;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
applySize();

(window as any).setAspect = (a: 'd' | 'm') => { aspect = a; applySize(); };
(window as any).setScene = (name: string) => {
  if (current) current.visible = false;
  current = groups[name];
  if (current) current.visible = true;
};
(window as any).setT = (name: string, t: number) => {
  placeCamera(name, t);
  renderer.render(scene, camera);
};
(window as any).__dumpMats = (name: string) => {
  const g = groups[name];
  const out: any[] = [];
  g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      const mat = m.material as THREE.MeshStandardMaterial;
      out.push({mesh: m.name, mat: mat.name, color: mat.color?.getHexString(), transparent: mat.transparent, opacity: mat.opacity, metalness: mat.metalness, roughness: mat.roughness, verts: m.geometry.attributes.position.count});
    }
  });
  return out;
};
(window as any).ready = (async () => {
  await Promise.all([
    load('h1', '/models/h1-sleek.glb', true),
    load('geo', '/models/plant.glb', false),
  ]);
  return true;
})();
