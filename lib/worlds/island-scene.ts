// 3D-рушій «Murly Island» на Three.js: острів з містечком, котик-герой, що кумедно хитається,
// транспорт, улюбленці, свій будинок і двір. Будинки й дерева з наборів CC0, усе інше малюється кодом.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HOME_ITEMS } from './home-items';
import { findOf } from './island-life';
import { ADDRS, CODE_FURN, CAFE_MENU, CARS, DISHES, FUR, HOME, HOME_SIZE, HOUSES, PLACES, PRODUCTS, SHELVES, SHOP, SPEED, STYLE, type HomeRooms, type Outfit, type RoomItem, type Spot, ROOM_TYPES } from './island-data';
import { makeHuman, dressHuman } from './island-human';
import type { HumanLook } from './island-data';
import { chalkTex, graffitiTex, neonTex, posterTex, wallpaperTex } from './island-art';

const loader = new GLTFLoader();
const packs = new Map<string, Promise<Map<string, THREE.Object3D>>>();
const PACK: Record<string, string> = { city: '/worlds/kaykit-city.glb', sub: '/worlds/kenney-suburban.glb', nature: '/worlds/kenney-nature.glb', furn: '/worlds/kenney-all.glb', food: '/worlds/kaykit-food.glb', holiday: '/worlds/kaykit-holiday.glb' };
function pack(name: string) {
  if (!packs.has(name)) packs.set(name, loader.loadAsync(PACK[name]).then((g) => new Map(g.scenes.map((sc) => [sc.name, sc as THREE.Object3D]))));
  return packs.get(name)!;
}
// модель з набору: центр сліду в (0,0), низ на y=0, найбільший розмір по горизонталі = size
async function model(p: string, name: string, size: number): Promise<THREE.Group> {
  const scenes = await pack(p);
  const src = scenes.get(name);
  const wrap = new THREE.Group();
  if (!src) return wrap;
  const inner = new THREE.Group(); src.children.forEach((c) => inner.add(c.clone(true)));
  wrap.add(inner);
  const box = new THREE.Box3().setFromObject(inner);
  const s = box.getSize(new THREE.Vector3());
  const k = size / Math.max(s.x, s.z, 0.001);
  inner.scale.setScalar(k);
  const b2 = new THREE.Box3().setFromObject(inner); const c = b2.getCenter(new THREE.Vector3());
  inner.position.set(-c.x, -b2.min.y, -c.z);
  wrap.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.castShadow = true; m.receiveShadow = true;
    // без карти оточення металеві матеріали виходять чорними: робимо їх матовими
    (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => { const st = mt as THREE.MeshStandardMaterial; if (st.metalness !== undefined) { st.metalness = Math.min(st.metalness, 0.15); st.roughness = Math.max(st.roughness ?? 1, 0.45); if (st.map) st.map.anisotropy = 8; } });
  });
  return wrap;
}

// основні кольори моделі будинку: щоб стіни всередині були такі, як ззовні
async function modelColors(p: string, name: string): Promise<string[]> {
  const scenes = await pack(p); const src = scenes.get(name); if (!src) return [];
  const cnt = new Map<string, number>();
  src.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const g = m.geometry as THREE.BufferGeometry; const n = g.index ? g.index.count : g.attributes.position.count; (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => { const c = (mt as THREE.MeshStandardMaterial).color; if (!c) return; const hsl = { h: 0, s: 0, l: 0 }; c.getHSL(hsl); if (hsl.l < 0.25 || hsl.l > 0.95) return; const k = '#' + c.clone().lerp(new THREE.Color('#FFFFFF'), 0.35).getHexString(); cnt.set(k, (cnt.get(k) ?? 0) + n); }); });
  return [...cnt.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
}

// мультяшний матеріал з трьома тонами
let grad: THREE.DataTexture | null = null;
function toon(color: string | number, emissive = 0) {
  if (!grad) {
    grad = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
    grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
  }
  return new THREE.MeshToonMaterial({ color, gradientMap: grad, emissive: emissive ? new THREE.Color(color) : undefined, emissiveIntensity: emissive });
}
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], shadow = true) => { const x = new THREE.Mesh(g, m); x.castShadow = shadow; x.receiveShadow = true; return x; };
const sph = (r: number, c: string | number, seg = 20) => mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)), toon(c));
const box = (w: number, h: number, d: number, c: string | number) => mesh(new THREE.BoxGeometry(w, h, d), toon(c));
const cyl = (rt: number, rb: number, h: number, c: string | number, seg = 16) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), toon(c));

// табличка-надпис над будівлею
// цінник для полиці супермаркету (кешуємо текстури)
const TAGS: Record<string, THREE.CanvasTexture> = {};
function priceTag(name: string, price: number) {
  const k = `${name}|${price}`; if (TAGS[k]) return TAGS[k];
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 100; const x = cv.getContext('2d')!;
  x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 256, 100); x.fillStyle = '#FFC53D'; x.fillRect(0, 0, 256, 14);
  x.fillStyle = '#1A1A1A'; x.textAlign = 'center'; x.textBaseline = 'middle';
  let fs = 34; x.font = `700 ${fs}px Arial`; while (x.measureText(name).width > 236 && fs > 16) { fs -= 2; x.font = `700 ${fs}px Arial`; }
  x.fillText(name, 128, 44); x.font = '800 30px Arial'; x.fillStyle = '#B54708'; x.fillText(`${price} coin${price === 1 ? '' : 's'}`, 128, 80);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; TAGS[k] = t; return t;
}
// цінник-табличка як об'єкт (для кафе, пекарні, бутика)
function tagMesh(name: string, price: number, w = 0.5) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.4), new THREE.MeshBasicMaterial({ map: priceTag(name, price) }));
  return m;
}
const menuPrice = (id: string) => CAFE_MENU.find((x) => x.id === id) ?? PRODUCTS.find((x) => x.id === id);
// кофтинка на плічках для вішаків у бутику: силует футболки, плічка з гачком, смужки або капюшон
function clothesOnHanger(color: string, stripes = false, hood = false) {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-0.07, 0); s.lineTo(-0.15, -0.02); s.lineTo(-0.25, -0.11); s.lineTo(-0.2, -0.19); s.lineTo(-0.14, -0.14); s.lineTo(-0.14, -0.44);
  s.lineTo(0.14, -0.44); s.lineTo(0.14, -0.14); s.lineTo(0.2, -0.19); s.lineTo(0.25, -0.11); s.lineTo(0.15, -0.02); s.lineTo(0.07, 0); s.quadraticCurveTo(0, -0.06, -0.07, 0);
  const shirt = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.012, bevelSegments: 2 }), toon(color));
  shirt.position.z = -0.015; g.add(shirt);
  if (stripes) [-0.2, -0.3].forEach((y) => { const st = box(0.29, 0.035, 0.05, '#FFFFFF'); st.position.set(0, y, 0); g.add(st); });
  if (hood) { const h = mesh(new THREE.TorusGeometry(0.07, 0.03, 8, 16, Math.PI), toon(color)); h.rotation.z = Math.PI; h.position.set(0, -0.005, -0.03); g.add(h); }
  const bar = cyl(0.008, 0.008, 0.36, '#8B5E34', 6); bar.rotation.z = Math.PI / 2; bar.position.set(0, -0.005, 0.03); g.add(bar);
  const hook = mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 12, Math.PI * 1.3), toon('#C9CED6')); hook.position.set(0, 0.04, 0.03); g.add(hook);
  return g;
}
// меню на дошці: ціни беремо з тих самих даних, що й у грі (щоб дошка не розходилася з касою)
const boardLines = (rows: [string, string][]) => rows.map(([id, name]) => { const it = menuPrice(id); return it ? `${name}|${it.price}` : name; });
function sign(text: string, bg = '#1A1A1A', fg = '#FFFFFF', w = 4) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128;
  const x = cv.getContext('2d')!;
  x.fillStyle = bg; x.beginPath(); x.roundRect(6, 6, 500, 116, 40); x.fill();
  x.fillStyle = fg; x.font = 'bold 64px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 256, 68, 470);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false }));
  sp.scale.set(w, w / 4, 1);
  return sp;
}

// ---------- котик-герой ----------
type Rig = { root: THREE.Group; body: THREE.Group; head: THREE.Group; armL: THREE.Group; armR: THREE.Group; legL: THREE.Mesh; legR: THREE.Mesh; tail: THREE.Group; fur: THREE.MeshToonMaterial[]; slots: Record<string, THREE.Group> };
export function makeCat(furColor: string, scale = 1): Rig {
  const fur: THREE.MeshToonMaterial[] = [];
  const furMat = () => { const m = toon(furColor); fur.push(m); return m; };
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const belly = mesh(new THREE.SphereGeometry(0.5, 24, 18), furMat()); belly.scale.set(1, 1.15, 0.92); belly.position.y = 0.62; body.add(belly);
  const tummy = mesh(new THREE.SphereGeometry(0.36, 20, 14), toon('#FFF6E6')); tummy.scale.set(1, 1.15, 0.6); tummy.position.set(0, 0.58, 0.22); body.add(tummy);
  const head = new THREE.Group(); head.position.y = 1.28; body.add(head);
  const earsG = new THREE.Group(); earsG.name = 'ears'; head.add(earsG); const eyesG = new THREE.Group(); eyesG.name = 'eyes'; head.add(eyesG);
  const skull = mesh(new THREE.SphereGeometry(0.46, 26, 20), furMat()); skull.scale.set(1.1, 0.95, 1); head.add(skull);
  [-1, 1].forEach((s) => {
    const cheek = mesh(new THREE.SphereGeometry(0.07, 12, 8), toon('#F7A1B5'), false); cheek.scale.set(1, 0.6, 0.4); cheek.position.set(0.3 * s, -0.1, 0.34); head.add(cheek);
    for (let i = 0; i < 2; i++) { const w = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.32, 4), toon('#1A1A1A'), false); w.rotation.z = Math.PI / 2 + (i ? 0.15 : -0.1) * s; w.position.set(0.36 * s, -0.06 - i * 0.05, 0.36); head.add(w); }
  });
  const nose = mesh(new THREE.SphereGeometry(0.045, 10, 8), toon('#E8678A'), false); nose.position.set(0, -0.04, 0.46); head.add(nose);
  const mouth = mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), toon('#1A1A1A'), false); mouth.rotation.z = Math.PI; mouth.position.set(0, -0.1, 0.45); head.add(mouth);
  const arm = (s: number) => {
    const g = new THREE.Group(); g.position.set(0.48 * s, 0.85, 0);
    const a = mesh(new THREE.CapsuleGeometry(0.11, 0.32, 6, 12), furMat()); a.position.y = -0.22; g.add(a);
    const paw = mesh(new THREE.SphereGeometry(0.13, 12, 10), toon('#FFF6E6')); paw.position.y = -0.44; g.add(paw);
    g.rotation.z = 0.35 * s; body.add(g); return g;
  };
  const armL = arm(-1), armR = arm(1);
  const leg = (s: number) => { const l = mesh(new THREE.CapsuleGeometry(0.13, 0.12, 6, 12), furMat()); l.position.set(0.2 * s, 0.14, 0.02); root.add(l); return l; };
  const legL = leg(-1), legR = leg(1);
  const tail = new THREE.Group(); tail.position.set(0, 0.45, -0.42); body.add(tail);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.15, -0.25), new THREE.Vector3(0, 0.5, -0.32), new THREE.Vector3(0.05, 0.75, -0.2)]);
  tail.add(mesh(new THREE.TubeGeometry(curve, 16, 0.07, 8), furMat()));
  root.userData.cat = { belly, tummy, skull, legL: null as THREE.Mesh | null, legR: null as THREE.Mesh | null };
  const slots: Record<string, THREE.Group> = {};
  (['hat', 'glasses', 'scarf', 'bag', 'hair', 'top'] as const).forEach((k) => { const g = new THREE.Group(); slots[k] = g; (k === 'hat' || k === 'glasses' || k === 'hair' ? head : body).add(g); });
  [['sleeveL', armL], ['sleeveR', armR], ['hand', armR], ['held', armR], ['legL', legL], ['legR', legR]].forEach(([k, par]) => { const g = new THREE.Group(); slots[k as string] = g; (par as THREE.Object3D).add(g); });
  slots.hand.position.set(0, -0.5, 0.08); slots.held.position.set(0, -0.5, 0.08);
  slots.scarf.position.y = 1.0; slots.bag.position.set(0, 0.7, -0.42);
  root.scale.setScalar(scale);
  root.userData.rig = true;
  const rig = { root, body, head, armL, armR, legL, legR, tail, fur, slots };
  catBody(rig, {}, furColor);
  return rig;
}

// фігура, вуха, хвіст і очі котика
function catBody(rig: Rig, o: { shape?: string; ears?: string; tail?: string; eyes?: string }, furC: string) {
  const ud = rig.root.userData.cat as { belly: THREE.Mesh; tummy: THREE.Mesh; skull: THREE.Mesh } | undefined; if (!ud) return;
  const fm = () => toon(furC);
  const shape = o.shape ?? 'classic';
  const B: Record<string, [number, number, number]> = { classic: [1, 1.15, 0.92], slim: [0.8, 1.2, 0.78], chubby: [1.28, 1.08, 1.18], tall: [0.9, 1.25, 0.86], kitten: [0.85, 0.95, 0.8] };
  const bs = B[shape] ?? B.classic; ud.belly.scale.set(...bs); ud.tummy.scale.set(bs[0], bs[1], 0.6 * bs[2] / 0.92);
  rig.slots.top.scale.set(bs[0], bs[1] / 1.15, bs[2] / 0.92);
  const tall = shape === 'tall'; const kit = shape === 'kitten';
  rig.body.position.y = tall ? 0.18 : 0; rig.head.scale.setScalar(kit ? 1.18 : shape === 'slim' ? 0.95 : 1);
  rig.root.userData.legY = 0.14;
  [rig.legL, rig.legR].forEach((l) => { l.scale.set(shape === 'chubby' ? 1.2 : 1, tall ? 1.6 : kit ? 0.8 : 1, shape === 'chubby' ? 1.2 : 1); l.position.y = tall ? 0.3 : 0.14; });
  rig.root.userData.legY = tall ? 0.3 : 0.14;
  rig.armL.position.x = -0.48 * bs[0]; rig.armR.position.x = 0.48 * bs[0];
  // вуха
  const E = rig.head.getObjectByName('ears') as THREE.Group; E.clear();
  const ears = o.ears ?? 'pointy';
  [-1, 1].forEach((s) => {
    if (ears === 'pointy' || ears === 'big') { const k = ears === 'big' ? 1.45 : 1; const ear = mesh(new THREE.ConeGeometry(0.17 * k, 0.32 * k, 4), fm()); ear.position.set(0.27 * s, 0.4 + (k - 1) * 0.12, 0); ear.rotation.z = -0.35 * s; ear.rotation.y = Math.PI / 4; E.add(ear); const inner = mesh(new THREE.ConeGeometry(0.09 * k, 0.18 * k, 4), toon('#F7A1B5')); inner.position.set(0.26 * s, 0.38 + (k - 1) * 0.12, 0.05); inner.rotation.z = -0.35 * s; inner.rotation.y = Math.PI / 4; E.add(inner); }
    if (ears === 'round') { const ear = sph(0.15, furC, 14); ear.scale.z = 0.55; ear.position.set(0.3 * s, 0.36, 0); E.add(ear); const inner = sph(0.085, '#F7A1B5', 10); inner.scale.z = 0.4; inner.position.set(0.3 * s, 0.36, 0.05); E.add(inner); }
    if (ears === 'floppy') { const ear = sph(0.15, furC, 14); ear.scale.set(0.7, 1.3, 0.4); ear.position.set(0.42 * s, 0.12, 0.02); ear.rotation.z = 0.5 * s; E.add(ear); }
  });
  // очі
  const Y = rig.head.getObjectByName('eyes') as THREE.Group; Y.clear();
  const eyes = o.eyes ?? 'round';
  [-1, 1].forEach((s) => {
    if (eyes === 'happy') { const arc = mesh(new THREE.TorusGeometry(0.07, 0.018, 6, 14, Math.PI), toon('#1A1A1A'), false); arc.position.set(0.17 * s, 0.04, 0.44); Y.add(arc); return; }
    if (eyes === 'sleepy') { const lid = mesh(new THREE.TorusGeometry(0.07, 0.016, 6, 14, Math.PI), toon('#1A1A1A'), false); lid.rotation.z = Math.PI; lid.position.set(0.17 * s, 0.08, 0.44); Y.add(lid); return; }
    const big = eyes === 'sparkly' ? 1.35 : 1;
    const eye = mesh(new THREE.SphereGeometry(0.085 * big, 16, 12), toon('#1A1A1A'), false); eye.scale.set(0.9, 1.15, 0.6); eye.position.set(0.17 * s, 0.06, 0.4); Y.add(eye);
    const hi = mesh(new THREE.SphereGeometry(0.03 * big, 8, 6), new THREE.MeshBasicMaterial({ color: '#FFFFFF' }), false); hi.position.set(0.15 * s + 0.02, 0.1, 0.46); Y.add(hi);
    if (eyes === 'sparkly') { const h2 = mesh(new THREE.SphereGeometry(0.016, 6, 4), new THREE.MeshBasicMaterial({ color: '#FFFFFF' }), false); h2.position.set(0.19 * s - 0.01, 0.02, 0.47); Y.add(h2); }
  });
  // хвіст
  const T = rig.tail; T.clear();
  const tl = o.tail ?? 'long';
  if (tl === 'short') { const b = sph(0.11, furC, 12); b.position.set(0, 0.02, -0.05); T.add(b); }
  else {
    const pts = tl === 'curly' ? [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.2, -0.25), new THREE.Vector3(0.15, 0.5, -0.3), new THREE.Vector3(0.05, 0.62, -0.12), new THREE.Vector3(-0.08, 0.5, -0.12)] : [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.15, -0.25), new THREE.Vector3(0, 0.5, -0.32), new THREE.Vector3(0.05, 0.75, -0.2)];
    T.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, tl === 'fluffy' ? 0.11 : 0.07, 8), fm()));
    if (tl === 'fluffy') { const tip = sph(0.15, furC, 12); tip.position.copy(pts[pts.length - 1]); T.add(tip); }
  }
}

function wear(rig: Rig, o: Outfit) {
  const furC = FUR.find((f) => f.id === o.fur)?.color ?? FUR[0].color;
  rig.fur.forEach((m) => m.color.set(furC));
  catBody(rig, o, furC);
  Object.values(rig.slots).forEach((g) => g.clear());
  const it = (id?: string) => SHOP.find((s) => s.id === id);
  const h = it(o.hat); const H = rig.slots.hat;
  if (h) {
    const c = h.color ?? '#1A1A1A';
    if (h.id === 'hat-cap') { const d = sph(0.4, c); d.scale.set(1.1, 0.55, 1.1); d.position.y = 0.3; H.add(d); const v = cyl(0.33, 0.33, 0.03, c, 20); v.scale.set(1, 1, 0.8); v.position.set(0, 0.24, 0.32); H.add(v); }
    if (h.id === 'hat-beanie') { const d = sph(0.43, c); d.scale.set(1.08, 0.62, 1.05); d.position.y = 0.28; H.add(d); const p = sph(0.1, '#FFFFFF'); p.position.y = 0.58; H.add(p); }
    if (h.id === 'hat-chef') { const b = cyl(0.3, 0.3, 0.3, '#FFFFFF'); b.position.y = 0.5; H.add(b); [-0.15, 0, 0.15].forEach((x) => { const p = sph(0.2, '#FFFFFF'); p.position.set(x, 0.72, 0); H.add(p); }); }
    if (h.id === 'hat-top') { const b = cyl(0.27, 0.27, 0.5, '#1E1E24'); b.position.y = 0.62; H.add(b); const r = cyl(0.45, 0.45, 0.04, '#1E1E24', 24); r.position.y = 0.38; H.add(r); const band = cyl(0.28, 0.28, 0.08, '#E5484D'); band.position.y = 0.44; H.add(band); }
    if (h.id === 'hat-crown') { const b = cyl(0.3, 0.27, 0.18, '#FFC53D', 10); b.material = toon('#FFC53D', 0.15); b.position.y = 0.46; H.add(b); for (let i = 0; i < 5; i++) { const sp = mesh(new THREE.ConeGeometry(0.07, 0.18, 6), toon('#FFC53D', 0.15)); const a = (i / 5) * Math.PI * 2; sp.position.set(Math.sin(a) * 0.27, 0.62, Math.cos(a) * 0.27); H.add(sp); const gem = sph(0.04, ['#E5484D', '#3E7BFA', '#30A46C'][i % 3], 8); gem.position.set(Math.sin(a) * 0.3, 0.46, Math.cos(a) * 0.3); H.add(gem); } }
    if (h.id === 'hat-helmet') { const g = mesh(new THREE.SphereGeometry(0.64, 24, 18), new THREE.MeshPhysicalMaterial({ color: '#CFE8FF', transparent: true, opacity: 0.35, roughness: 0.05 }), false); g.position.y = 0.05; H.add(g); const ring = mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 24), toon('#E8E8F0')); ring.rotation.x = Math.PI / 2; ring.position.y = -0.38; H.add(ring); }
    if (h.id === 'hat-flower') { for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const f = sph(0.07, ['#F76AA8', '#FFC53D', '#FFFFFF', '#B79CF0'][i % 4], 8); f.position.set(Math.sin(a) * 0.38, 0.32, Math.cos(a) * 0.36); H.add(f); } }
  }
  const g = it(o.glasses); const G = rig.slots.glasses;
  if (g) {
    const frame = g.id === 'glasses-sun' ? '#1A1A1A' : g.id === 'glasses-star' ? '#F76AA8' : '#6B4F2A';
    [-1, 1].forEach((s) => {
      const lens = g.id === 'glasses-star' ? mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 5), toon('#FFC53D', 0.2), false) : mesh(new THREE.TorusGeometry(0.1, 0.018, 6, 20), toon(frame), false);
      lens.position.set(0.17 * s, 0.07, 0.47); if (g.id === 'glasses-star') lens.rotation.x = Math.PI / 2; G.add(lens);
      if (g.id === 'glasses-sun') { const d = mesh(new THREE.CircleGeometry(0.1, 20), new THREE.MeshBasicMaterial({ color: '#111', transparent: true, opacity: 0.85 }), false); d.position.set(0.17 * s, 0.07, 0.475); G.add(d); }
    });
    const br = box(0.12, 0.02, 0.02, frame); br.position.set(0, 0.08, 0.48); G.add(br);
  }
  const sc = it(o.scarf); const S = rig.slots.scarf;
  if (sc) {
    if (sc.id === 'bow-pink') { [-1, 1].forEach((s) => { const w = mesh(new THREE.ConeGeometry(0.1, 0.16, 8), toon(sc.color!)); w.rotation.z = (Math.PI / 2) * s; w.position.set(0.08 * s, 0, 0.42); S.add(w); }); const k = sph(0.045, sc.color!); k.position.set(0, 0, 0.44); S.add(k); }
    else { const r = mesh(new THREE.TorusGeometry(0.36, 0.08, 8, 24), toon(sc.color!)); r.rotation.x = Math.PI / 2; S.add(r); const t = box(0.14, 0.34, 0.06, sc.color!); t.position.set(0.16, -0.16, 0.33); t.rotation.z = 0.2; S.add(t); }
  }
  if (rig.root.userData.human) dressHuman(rig as never, rig.root.userData.look as HumanLook); else wearStyle(rig, o);
  const b = it(o.bag); const B = rig.slots.bag;
  if (b) {
    if (b.id === 'bag-jetpack') { [-1, 1].forEach((s) => { const t = cyl(0.12, 0.12, 0.5, '#B8C2CC'); t.position.set(0.14 * s, 0, -0.05); B.add(t); const fl = mesh(new THREE.ConeGeometry(0.1, 0.25, 10), new THREE.MeshBasicMaterial({ color: '#FFB224' }), false); fl.rotation.x = Math.PI; fl.position.set(0.14 * s, -0.38, -0.05); fl.name = 'flame'; B.add(fl); }); }
    else if (b.id === 'cape-hero') { const c = mesh(new THREE.PlaneGeometry(0.8, 0.9, 4, 6), new THREE.MeshToonMaterial({ color: b.color, side: THREE.DoubleSide, gradientMap: grad! })); c.position.set(0, -0.15, -0.02); c.rotation.x = 0.15; c.name = 'cape'; B.add(c); }
    else { const p = box(0.5, 0.55, 0.25, b.color!); B.add(p); const f = box(0.36, 0.22, 0.08, '#FFFFFF'); f.position.set(0, -0.08, -0.15); B.add(f); }
  }
}

// зачіски, одяг, взуття і речі в лапках
function wearStyle(rig: Rig, o: Outfit) {
  const S = rig.slots; ['hair', 'top', 'sleeveL', 'sleeveR', 'hand', 'legL', 'legR'].forEach((k) => S[k]?.clear());
  const hc = o.hairC ?? '#6B4F2A', tc = o.topC ?? '#3E7BFA', bc = o.bottomC ?? '#2B4A7A', sc2 = o.shoesC ?? '#E5484D';
  const H = S.hair; const hair = o.hair ?? 'hair-none';
  const cap = () => { const c = sph(0.475, hc, 22); c.scale.set(1.12, 0.55, 1.06); c.position.set(0, 0.17, -0.03); H.add(c); };
  if (hair === 'hair-short') cap();
  if (hair === 'hair-spiky') { cap(); for (let i = 0; i < 7; i++) { const sp = mesh(new THREE.ConeGeometry(0.09, 0.28, 6), toon(hc)); const a = -1.2 + i * 0.4; sp.position.set(Math.sin(a) * 0.3, 0.42, Math.cos(a) * 0.1 - 0.05); sp.rotation.z = -a * 0.4; H.add(sp); } }
  if (hair === 'hair-curly') { cap(); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const c = sph(0.13, hc, 10); c.position.set(Math.cos(a) * 0.38, 0.28 + Math.sin(i) * 0.05, Math.sin(a) * 0.34 - 0.05); H.add(c); } }
  if (hair === 'hair-bob') { cap(); [-1, 1].forEach((d) => { const sd = sph(0.2, hc, 12); sd.scale.set(0.7, 1.4, 1.1); sd.position.set(0.44 * d, -0.06, -0.06); H.add(sd); }); const bk = sph(0.42, hc, 16); bk.scale.set(1.1, 0.9, 0.6); bk.position.set(0, 0.02, -0.25); H.add(bk); }
  if (hair === 'hair-pony') { cap(); const t = sph(0.12, hc, 10); t.position.set(0, 0.25, -0.5); H.add(t); const pt = mesh(new THREE.CapsuleGeometry(0.11, 0.35, 6, 10), toon(hc)); pt.position.set(0, -0.05, -0.6); pt.rotation.x = 0.3; H.add(pt); }
  if (hair === 'hair-bun') { cap(); const b = sph(0.19, hc, 12); b.position.set(0, 0.55, -0.12); H.add(b); }
  if (hair === 'hair-pigtails') { cap(); [-1, 1].forEach((d) => { const p = mesh(new THREE.CapsuleGeometry(0.1, 0.25, 6, 10), toon(hc)); p.position.set(0.52 * d, 0.02, -0.12); p.rotation.z = 0.5 * d; H.add(p); const bw = sph(0.06, '#F76AA8', 8); bw.position.set(0.47 * d, 0.16, -0.12); H.add(bw); }); }
  if (hair === 'hair-mohawk') { for (let i = 0; i < 6; i++) { const m = box(0.08, 0.26 - Math.abs(i - 2.5) * 0.03, 0.14, hc); m.position.set(0, 0.5, 0.22 - i * 0.12); H.add(m); } }
  if (hair === 'hair-long') { cap(); const bk = sph(0.45, hc, 16); bk.scale.set(1.05, 1.35, 0.45); bk.position.set(0, -0.15, -0.3); H.add(bk); }
  if (hair === 'hair-buns') { cap(); [-1, 1].forEach((d) => { const b = sph(0.17, hc, 12); b.position.set(0.3 * d, 0.5, -0.05); H.add(b); }); }
  if (hair === 'hair-waves') { cap(); const bk = sph(0.45, hc, 16); bk.scale.set(1.08, 1.4, 0.45); bk.position.set(0, -0.2, -0.3); H.add(bk); [-1, 1].forEach((d) => { for (let i = 0; i < 5; i++) { const w = sph(0.11, hc, 10); w.position.set((0.44 + (i % 2) * 0.05) * d, 0.05 - i * 0.14, -0.08); H.add(w); } }); }
  if (hair === 'hair-bow') { cap(); const bk = sph(0.45, hc, 16); bk.scale.set(1.05, 1.2, 0.45); bk.position.set(0, -0.1, -0.3); H.add(bk); const bow = new THREE.Group(); [-1, 1].forEach((d) => { const w = sph(0.13, '#FFB3D1', 12); w.scale.set(1.3, 0.85, 0.5); w.position.x = 0.13 * d; bow.add(w); }); const kn = sph(0.06, '#F76AA8', 8); bow.add(kn); bow.position.set(0, 0.48, -0.15); bow.rotation.x = -0.4; H.add(bow); }
  const T = S.top; const top = o.top ?? 'top-none';
  if (top !== 'top-none') {
    let mat = toon(tc);
    if (top === 'top-stripes') { const cv = document.createElement('canvas'); cv.width = 16; cv.height = 64; const x = cv.getContext('2d')!; for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#FFFFFF' : tc; x.fillRect(0, i * 8, 16, 8); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; mat = new THREE.MeshToonMaterial({ map: t, gradientMap: grad! }); }
    const shirt = mesh(new THREE.SphereGeometry(0.515, 24, 18), mat); shirt.scale.set(1, top === 'top-dress' ? 0.8 : 0.85, 0.95); shirt.position.y = 0.74; T.add(shirt);
    const long = top === 'top-jumper' || top === 'top-hoodie' || top === 'top-jacket';
    [S.sleeveL, S.sleeveR].forEach((sl) => { const c = mesh(new THREE.CapsuleGeometry(0.125, long ? 0.3 : 0.06, 6, 10), mat); c.position.y = long ? -0.22 : -0.08; sl.add(c); });
    if (top === 'top-hoodie') { const hd = mesh(new THREE.TorusGeometry(0.25, 0.1, 8, 16), toon(tc)); hd.position.set(0, 1.02, -0.28); hd.rotation.x = 0.6; T.add(hd); }
    if (top === 'top-jacket') { const col = mesh(new THREE.TorusGeometry(0.3, 0.06, 6, 18), toon('#FFFFFF')); col.rotation.x = Math.PI / 2; col.position.y = 1.0; T.add(col); [0.85, 0.7, 0.55].forEach((y) => { const bt = sph(0.035, '#FFC53D', 8); bt.position.set(0, y, 0.48); T.add(bt); }); }
    if (top === 'top-dress') { const sk = mesh(new THREE.CylinderGeometry(0.42, 0.68, 0.55, 20, 1, true), new THREE.MeshToonMaterial({ color: tc, gradientMap: grad!, side: THREE.DoubleSide })); sk.position.y = 0.3; T.add(sk); }
    if (top === 'top-fluffy') { for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2; const b = sph(0.1, tc, 8); b.position.set(Math.cos(a) * 0.5, 0.55 + (i % 3) * 0.14, Math.sin(a) * 0.47); T.add(b); } }
    if (top === 'top-tutu') { for (let i = 0; i < 3; i++) { const sk = mesh(new THREE.CylinderGeometry(0.45 + i * 0.05, 0.75 + i * 0.06, 0.16, 22, 1, true), new THREE.MeshToonMaterial({ color: i === 1 ? '#FFFFFF' : tc, gradientMap: grad!, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })); sk.position.y = 0.42 - i * 0.1; T.add(sk); } const bow = sph(0.08, '#FFFFFF', 8); bow.scale.set(1.6, 0.8, 0.6); bow.position.set(0, 0.96, 0.4); T.add(bow); }
    if (top === 'top-cardigan') { const col = box(0.06, 0.6, 0.05, '#FFFFFF'); col.position.set(0, 0.72, 0.47); T.add(col); [0.9, 0.75, 0.6].forEach((y) => { const bt = sph(0.03, '#FFFFFF', 8); bt.position.set(0.06, y, 0.48); T.add(bt); }); const ht = sph(0.07, '#E5484D', 10); ht.scale.set(1, 0.9, 0.4); ht.position.set(-0.2, 0.85, 0.43); T.add(ht); }
    if (top === 'top-sporty') { [-1, 1].forEach((d) => { const st = box(0.04, 0.7, 0.04, '#FFFFFF'); st.position.set(0.47 * d, 0.7, 0.1); st.rotation.z = 0.15 * d; T.add(st); }); const zip = box(0.02, 0.6, 0.03, '#C9CED6'); zip.position.set(0, 0.72, 0.48); T.add(zip); const col = mesh(new THREE.TorusGeometry(0.28, 0.05, 6, 18), toon(tc)); col.rotation.x = Math.PI / 2; col.position.y = 1.0; T.add(col); }
    if (top === 'top-overalls') { const low = sph(0.52, tc, 20); low.scale.set(1.02, 0.55, 0.96); low.position.y = 0.4; T.add(low); const bib = box(0.36, 0.3, 0.06, tc); bib.position.set(0, 0.72, 0.42); T.add(bib); [-0.14, 0.14].forEach((x) => { const st = box(0.06, 0.4, 0.04, tc); st.position.set(x, 0.92, 0.36); st.rotation.x = -0.3; T.add(st); const bt = sph(0.035, '#FFC53D', 8); bt.position.set(x, 0.84, 0.46); T.add(bt); }); shirt.material = toon('#FFFFFF'); }
  }
  const bottom = o.bottom ?? 'bottom-none';
  if (bottom !== 'bottom-none' && top !== 'top-dress' && top !== 'top-overalls' && top !== 'top-tutu') {
    const c = bottom === 'bottom-jeans' ? (o.bottomC ?? '#3D5A99') : bc;
    if (bottom === 'bottom-tutu') { for (let i = 0; i < 3; i++) { const sk = mesh(new THREE.CylinderGeometry(0.47 + i * 0.04, 0.72 + i * 0.05, 0.14, 22, 1, true), new THREE.MeshToonMaterial({ color: i === 1 ? '#FFFFFF' : c, gradientMap: grad!, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })); sk.position.y = 0.36 - i * 0.08; T.add(sk); } }
    else if (bottom === 'bottom-cargo') { const hip = sph(0.515, c, 20); hip.scale.set(1.01, 0.42, 0.95); hip.position.y = 0.33; T.add(hip); [S.legL, S.legR].forEach((lg, i) => { const l = mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.3, 12), toon(c)); l.position.y = 0.0; lg.add(l); const pk = box(0.12, 0.1, 0.05, c); pk.position.set(0.17 * (i ? 1 : -1), 0.02, 0); lg.add(pk); }); }
    else if (bottom === 'bottom-skirt') { const sk = mesh(new THREE.CylinderGeometry(0.46, 0.64, 0.38, 20, 1, true), new THREE.MeshToonMaterial({ color: c, gradientMap: grad!, side: THREE.DoubleSide })); sk.position.y = 0.32; T.add(sk); }
    else {
      const hip = sph(0.515, c, 20); hip.scale.set(1.01, 0.42, 0.95); hip.position.y = 0.33; T.add(hip);
      if (bottom !== 'bottom-shorts') [S.legL, S.legR].forEach((lg) => { const l = mesh(new THREE.CapsuleGeometry(0.145, 0.12, 6, 10), toon(c)); lg.add(l); });
    }
  }
  const shoes = o.shoes ?? 'shoes-none';
  if (shoes !== 'shoes-none') [S.legL, S.legR].forEach((lg) => {
    if (shoes === 'shoes-boots' || shoes === 'shoes-wellies') { const b = cyl(0.16, 0.17, 0.26, shoes === 'shoes-wellies' ? (o.shoesC ?? '#FFC53D') : (o.shoesC ?? '#6B4F2A'), 12); b.position.y = -0.08; lg.add(b); const toe = box(0.3, 0.12, 0.2, shoes === 'shoes-wellies' ? (o.shoesC ?? '#FFC53D') : (o.shoesC ?? '#6B4F2A')); toe.position.set(0, -0.15, 0.12); lg.add(toe); }
    else if (shoes === 'shoes-fluffy') { const w = cyl(0.2, 0.22, 0.3, sc2, 14); w.position.y = -0.04; lg.add(w); for (let i = 0; i < 2; i++) { const r0 = mesh(new THREE.TorusGeometry(0.2, 0.05, 6, 14), toon(sc2)); r0.rotation.x = Math.PI / 2; r0.position.y = 0.08 - i * 0.16; lg.add(r0); } const s0 = box(0.28, 0.1, 0.34, '#6B4F2A'); s0.position.set(0, -0.17, 0.05); lg.add(s0); }
    else if (shoes === 'shoes-platforms') { const s0 = box(0.28, 0.12, 0.34, sc2); s0.position.set(0, -0.12, 0.05); lg.add(s0); const sole = box(0.3, 0.12, 0.36, '#1A1A1A'); sole.position.set(0, -0.24, 0.05); lg.add(sole); }
    else if (shoes === 'shoes-sparkly') { const s0 = mesh(new THREE.BoxGeometry(0.28, 0.13, 0.36), new THREE.MeshStandardMaterial({ color: sc2, metalness: 0.7, roughness: 0.25 })); s0.position.set(0, -0.15, 0.06); lg.add(s0); const sole = box(0.29, 0.04, 0.37, '#FFFFFF'); sole.position.set(0, -0.21, 0.06); lg.add(sole); for (let i = 0; i < 4; i++) { const st = mesh(new THREE.OctahedronGeometry(0.025), new THREE.MeshBasicMaterial({ color: '#FFFFFF' })); st.position.set(-0.1 + i * 0.07, -0.1, 0.24); lg.add(st); } }
    else if (shoes === 'shoes-sandals') { const s0 = box(0.26, 0.04, 0.36, '#8B5E34'); s0.position.set(0, -0.2, 0.05); lg.add(s0); const st = box(0.27, 0.04, 0.05, sc2); st.position.set(0, -0.15, 0.08); lg.add(st); }
    else { const s0 = box(0.28, 0.13, 0.36, sc2); s0.position.set(0, -0.15, 0.06); lg.add(s0); const sole = box(0.29, 0.04, 0.37, '#FFFFFF'); sole.position.set(0, -0.21, 0.06); lg.add(sole); }
  });
  const Hd = S.hand; const hold = o.hold ?? 'hold-none';
  if (hold === 'hold-balloon') { const st = cyl(0.008, 0.008, 1.3, '#FFFFFF', 4); st.position.y = 0.6; Hd.add(st); const bl = sph(0.32, '#E5484D', 16); bl.scale.y = 1.15; bl.position.y = 1.4; Hd.add(bl); }
  if (hold === 'hold-icecream') { const c = mesh(new THREE.ConeGeometry(0.1, 0.3, 10), toon('#E8B46A')); c.rotation.x = Math.PI; c.position.y = 0.05; Hd.add(c); const sp = sph(0.12, '#F7A1B5', 10); sp.position.y = 0.24; Hd.add(sp); }
  if (hold === 'hold-flower') { const st = cyl(0.015, 0.015, 0.45, '#30A46C', 6); st.position.y = 0.18; Hd.add(st); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const pe = sph(0.06, '#F76AA8', 8); pe.position.set(Math.cos(a) * 0.08, 0.42, Math.sin(a) * 0.08); Hd.add(pe); } const ce = sph(0.05, '#FFC53D', 8); ce.position.y = 0.42; Hd.add(ce); }
  if (hold === 'hold-book') { const b = box(0.32, 0.42, 0.08, '#7C66DC'); b.position.set(0, 0.05, 0.08); Hd.add(b); }
  if (hold === 'hold-phone') { const b = box(0.16, 0.28, 0.03, '#2B2B2B'); b.position.set(0, 0.05, 0.08); Hd.add(b); const sc3 = box(0.13, 0.22, 0.01, '#8EC9F5'); sc3.position.set(0, 0.05, 0.1); Hd.add(sc3); }
  if (hold === 'hold-wand') { const w = cyl(0.02, 0.02, 0.55, '#1A1A1A', 6); w.position.y = 0.22; Hd.add(w); const st = mesh(new THREE.OctahedronGeometry(0.09), toon('#FFC53D', 0.5)); st.position.y = 0.52; Hd.add(st); }
  if (hold === 'hold-guitar') { const g = new THREE.Group(); const b1 = sph(0.22, '#C68A4A', 14); b1.scale.z = 0.35; g.add(b1); const b2 = sph(0.16, '#C68A4A', 14); b2.scale.z = 0.35; b2.position.y = 0.25; g.add(b2); const nk = box(0.06, 0.55, 0.04, '#6B4F2A'); nk.position.y = 0.6; g.add(nk); const hole = sph(0.06, '#1A1A1A', 8); hole.scale.z = 0.2; hole.position.set(0, 0.12, 0.08); g.add(hole); g.rotation.z = 0.6; g.position.set(0.1, 0.1, 0.12); Hd.add(g); }
  if (hold === 'hold-umbrella') { const p = cyl(0.015, 0.015, 1.1, '#2B2B2B', 6); p.position.y = 0.5; Hd.add(p); const c = mesh(new THREE.ConeGeometry(0.75, 0.35, 10), toon('#3E7BFA')); c.position.y = 1.1; Hd.add(c); }
  if (hold === 'hold-rod') { const r = cyl(0.02, 0.025, 1.6, '#6B4F2A', 6); r.position.set(0, 0.6, 0.3); r.rotation.x = 0.6; Hd.add(r); const ln = cyl(0.004, 0.004, 1, '#FFFFFF', 4); ln.position.set(0, 0.85, 1.2); Hd.add(ln); }
  if (hold === 'hold-cupcake') { const c = cyl(0.1, 0.07, 0.12, '#F7A1B5', 10); Hd.add(c); const t = sph(0.11, '#FFFFFF', 10); t.position.y = 0.1; Hd.add(t); const ch = sph(0.03, '#E5484D', 6); ch.position.y = 0.2; Hd.add(ch); }
  if (hold === 'hold-teddy') { const b = sph(0.14, '#C68A4A', 10); b.position.y = 0.05; Hd.add(b); const hd = sph(0.1, '#C68A4A', 10); hd.position.y = 0.24; Hd.add(hd); [-1, 1].forEach((d) => { const e = sph(0.04, '#C68A4A', 6); e.position.set(0.08 * d, 0.32, 0); Hd.add(e); }); }
  rig.root.userData.holding = hold !== 'hold-none' || (S.held?.children.length ?? 0) > 0;
}

// ---------- транспорт і улюбленці ----------
function makeRide(id: string): THREE.Group {
  const g = new THREE.Group();
  if (id === 'ride-skate') { const d = box(0.55, 0.06, 1.3, '#F76AA8'); d.position.y = 0.14; g.add(d); [-0.45, 0.45].forEach((z) => [-0.2, 0.2].forEach((x) => { const w = cyl(0.07, 0.07, 0.06, '#FFC53D'); w.rotation.z = Math.PI / 2; w.position.set(x, 0.07, z); g.add(w); })); }
  if (id === 'ride-bike' || id === 'ride-scooter') {
    const col = id === 'ride-bike' ? '#3E7BFA' : '#E5484D';
    [-0.6, 0.6].forEach((z) => { const w = mesh(new THREE.TorusGeometry(0.32, 0.06, 8, 20), toon('#2B2B2B')); w.rotation.y = Math.PI / 2; w.position.set(0, 0.33, z); g.add(w); });
    const fr = box(0.08, 0.08, 1.2, col); fr.position.y = 0.55; g.add(fr);
    const bar = box(0.6, 0.06, 0.06, '#2B2B2B'); bar.position.set(0, 1.05, 0.55); g.add(bar);
    const st = box(0.06, 0.55, 0.06, col); st.position.set(0, 0.8, 0.55); g.add(st);
    if (id === 'ride-scooter') { const bd = box(0.5, 0.4, 0.9, col); bd.position.set(0, 0.55, -0.15); g.add(bd); const l = sph(0.1, '#FFF7C2'); l.position.set(0, 0.9, 0.66); g.add(l); }
  }
  if (id === 'ride-car') {
    const bd = box(1.2, 0.5, 1.9, '#FFC53D'); bd.position.y = 0.5; g.add(bd);
    const top = box(1.0, 0.45, 0.9, '#FFE08A'); top.position.set(0, 0.95, -0.2); g.add(top);
    [[-0.6, 0.6], [0.6, 0.6], [-0.6, -0.6], [0.6, -0.6]].forEach(([x, z]) => { const w = cyl(0.25, 0.25, 0.2, '#2B2B2B'); w.rotation.z = Math.PI / 2; w.position.set(x, 0.25, z); g.add(w); });
    [-0.35, 0.35].forEach((x) => { const l = sph(0.1, '#FFFFFF'); l.position.set(x, 0.55, 0.96); g.add(l); });
  }
  if (id === 'ride-taxi') {
    const bd = box(1.3, 0.55, 2.1, '#FFC53D'); bd.position.y = 0.5; g.add(bd);
    const top = box(1.1, 0.45, 1.0, '#FFE08A'); top.position.set(0, 1.0, -0.2); g.add(top);
    const sg = box(0.6, 0.22, 0.3, '#1A1A1A'); sg.position.set(0, 1.34, -0.2); g.add(sg);
    for (let i = 0; i < 6; i++) { const c = box(0.2, 0.08, 0.02, i % 2 ? '#1A1A1A' : '#FFFFFF'); c.position.set(-0.5 + i * 0.2, 0.5, 1.06); g.add(c); }
    [[-0.65, 0.65], [0.65, 0.65], [-0.65, -0.65], [0.65, -0.65]].forEach(([x, z]) => { const w = cyl(0.26, 0.26, 0.2, '#2B2B2B'); w.rotation.z = Math.PI / 2; w.position.set(x, 0.26, z); g.add(w); });
    const pas = makeCat('#B79CF0', 0.55); pas.root.position.set(0.3, 0.75, -0.5); g.add(pas.root);
  }
  if (id === 'ride-ufo') {
    const d = mesh(new THREE.SphereGeometry(1.1, 28, 12), toon('#B8C2CC')); d.scale.y = 0.25; d.position.y = 0.6; g.add(d);
    const dome = mesh(new THREE.SphereGeometry(0.55, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#9FE7F5', transparent: true, opacity: 0.4 }), false); dome.position.y = 0.75; g.add(dome);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const l = sph(0.08, ['#FFC53D', '#F76AA8', '#30A46C'][i % 3], 8); l.material = toon(['#FFC53D', '#F76AA8', '#30A46C'][i % 3], 0.6); l.position.set(Math.sin(a) * 1.0, 0.6, Math.cos(a) * 1.0); g.add(l); }
  }
  return g;
}
function makePet(id: string): THREE.Group {
  const g = new THREE.Group();
  if (id === 'pet-chick') { const b = sph(0.25, '#FFD84D'); b.position.y = 0.28; g.add(b); const h = sph(0.17, '#FFD84D'); h.position.set(0, 0.55, 0.08); g.add(h); const bk = mesh(new THREE.ConeGeometry(0.05, 0.12, 6), toon('#F5862D')); bk.rotation.x = Math.PI / 2; bk.position.set(0, 0.54, 0.26); g.add(bk); [-1, 1].forEach((s) => { const e = sph(0.03, '#1A1A1A', 8); e.position.set(0.07 * s, 0.6, 0.22); g.add(e); }); }
  if (id === 'pet-bunny') { const b = sph(0.27, '#FFFFFF'); b.scale.y = 0.9; b.position.y = 0.27; g.add(b); const h = sph(0.2, '#FFFFFF'); h.position.set(0, 0.56, 0.12); g.add(h); [-1, 1].forEach((s) => { const e = mesh(new THREE.CapsuleGeometry(0.05, 0.25, 4, 8), toon('#FFFFFF')); e.position.set(0.08 * s, 0.85, 0.08); e.rotation.z = -0.15 * s; g.add(e); const ey = sph(0.03, '#1A1A1A', 8); ey.position.set(0.08 * s, 0.6, 0.3); g.add(ey); }); const t = sph(0.08, '#FFFFFF', 8); t.position.set(0, 0.25, -0.27); g.add(t); }
  if (id === 'pet-puppy') { const b = sph(0.3, '#C68A4A'); b.scale.set(0.9, 0.8, 1.2); b.position.y = 0.32; g.add(b); const h = sph(0.22, '#C68A4A'); h.position.set(0, 0.6, 0.3); g.add(h); const sn = sph(0.1, '#F3D9B1'); sn.position.set(0, 0.55, 0.48); g.add(sn); const no = sph(0.04, '#1A1A1A', 8); no.position.set(0, 0.6, 0.57); g.add(no); [-1, 1].forEach((s) => { const e = sph(0.1, '#7A4E25'); e.scale.set(0.5, 1, 0.4); e.position.set(0.2 * s, 0.6, 0.28); g.add(e); const ey = sph(0.03, '#1A1A1A', 8); ey.position.set(0.08 * s, 0.67, 0.48); g.add(ey); }); const t = mesh(new THREE.CapsuleGeometry(0.04, 0.2, 4, 8), toon('#C68A4A')); t.position.set(0, 0.5, -0.35); t.rotation.x = -0.7; t.name = 'wag'; g.add(t); }
  if (id === 'pet-kitten') { const b = sph(0.22, '#9AA3AE'); b.scale.set(0.9, 0.85, 1.2); b.position.y = 0.24; g.add(b); const h = sph(0.17, '#9AA3AE'); h.position.set(0, 0.45, 0.2); g.add(h); [-1, 1].forEach((s) => { const e = mesh(new THREE.ConeGeometry(0.06, 0.12, 4), toon('#9AA3AE')); e.position.set(0.09 * s, 0.6, 0.2); g.add(e); const ey = sph(0.03, '#1A1A1A', 8); ey.position.set(0.06 * s, 0.48, 0.35); g.add(ey); }); const t = mesh(new THREE.CapsuleGeometry(0.03, 0.3, 4, 8), toon('#9AA3AE')); t.position.set(0, 0.4, -0.3); t.rotation.x = -0.6; t.name = 'wag'; g.add(t); }
  if (id === 'pet-parrot') { const b = sph(0.18, '#30A46C'); b.scale.y = 1.3; b.position.y = 1.3; g.add(b); const h = sph(0.13, '#E5484D'); h.position.set(0, 1.62, 0.05); g.add(h); const bk = mesh(new THREE.ConeGeometry(0.04, 0.12, 6), toon('#FFC53D')); bk.rotation.x = Math.PI / 2; bk.position.set(0, 1.6, 0.18); g.add(bk); [-1, 1].forEach((s) => { const w = mesh(new THREE.ConeGeometry(0.1, 0.35, 3), toon('#3E7BFA')); w.rotation.z = (Math.PI / 2.2) * s; w.position.set(0.16 * s, 1.3, 0); w.name = 'wing'; g.add(w); const ey = sph(0.025, '#1A1A1A', 8); ey.position.set(0.06 * s, 1.66, 0.12); g.add(ey); }); }
  if (id === 'pet-turtle') { const sh = sph(0.3, '#30A46C', 14); sh.scale.set(1, 0.55, 1.2); sh.position.y = 0.18; g.add(sh); const hd = sph(0.11, '#9ACD4C'); hd.position.set(0, 0.18, 0.42); g.add(hd); [[-0.2, 0.25], [0.2, 0.25], [-0.2, -0.25], [0.2, -0.25]].forEach(([x, z]) => { const l = sph(0.07, '#9ACD4C', 8); l.position.set(x, 0.06, z); g.add(l); }); [-1, 1].forEach((s) => { const ey = sph(0.02, '#1A1A1A', 6); ey.position.set(0.05 * s, 0.22, 0.51); g.add(ey); }); }
  if (id === 'pet-hamster') { const b = sph(0.2, '#E8B46A'); b.scale.set(1, 0.85, 1.1); b.position.y = 0.18; g.add(b); const bel = sph(0.13, '#FFF1C9'); bel.position.set(0, 0.15, 0.12); g.add(bel); [-1, 1].forEach((s) => { const e = sph(0.05, '#E8B46A', 8); e.position.set(0.1 * s, 0.34, 0.05); g.add(e); const ey = sph(0.025, '#1A1A1A', 6); ey.position.set(0.07 * s, 0.24, 0.19); g.add(ey); }); }
  if (id === 'pet-dragon') { const b = sph(0.3, '#30A46C'); b.position.y = 0.4; g.add(b); const h = sph(0.22, '#30A46C'); h.position.set(0, 0.75, 0.15); g.add(h); [-1, 1].forEach((s) => { const w = mesh(new THREE.ConeGeometry(0.2, 0.45, 3), toon('#8EE0B0')); w.rotation.z = (Math.PI / 2.4) * s; w.position.set(0.32 * s, 0.6, -0.05); w.name = 'wing'; g.add(w); const ey = sph(0.04, '#1A1A1A', 8); ey.position.set(0.09 * s, 0.82, 0.33); g.add(ey); const hr = mesh(new THREE.ConeGeometry(0.04, 0.14, 6), toon('#FFE08A')); hr.position.set(0.1 * s, 0.98, 0.1); g.add(hr); }); }
  return g;
}

// свої речі для дому, намальовані кодом
function codeItem(f: string): THREE.Group {
  const g = new THREE.Group();
  if (f === 'x-piano') { const b = box(2, 1.1, 0.8, '#2B2B2B'); b.position.y = 0.75; g.add(b); const top = box(2, 0.9, 0.25, '#2B2B2B'); top.position.set(0, 1.7, -0.28); g.add(top); const keys = box(1.8, 0.06, 0.3, '#FFFFFF'); keys.position.set(0, 1.33, 0.28); g.add(keys); for (let i = 0; i < 9; i++) { const k = box(0.08, 0.05, 0.17, '#111'); k.position.set(-0.8 + i * 0.2, 1.37, 0.2); g.add(k); } [-0.9, 0.9].forEach((x) => { const l = box(0.12, 0.4, 0.12, '#2B2B2B'); l.position.set(x, 0.2, 0.25); g.add(l); }); const st = box(0.9, 0.5, 0.4, '#6B4F2A'); st.position.set(0, 0.25, 0.9); g.add(st); }
  if (f === 'x-easel') { [-0.35, 0.35].forEach((x) => { const l = cyl(0.04, 0.04, 2, '#8B5E34', 6); l.position.set(x, 1, 0); l.rotation.z = x > 0 ? -0.12 : 0.12; g.add(l); }); const bl = cyl(0.04, 0.04, 1.9, '#8B5E34', 6); bl.position.set(0, 0.95, -0.35); bl.rotation.x = 0.3; g.add(bl); const cv = box(1, 0.8, 0.05, '#FFFFFF'); cv.position.set(0, 1.35, 0.05); cv.rotation.x = -0.12; g.add(cv); ['#E5484D', '#FFC53D', '#3E7BFA', '#30A46C'].forEach((c, i) => { const d = sph(0.08, c, 8); d.scale.z = 0.3; d.position.set(-0.3 + i * 0.2, 1.4 - (i % 2) * 0.15, 0.1); g.add(d); }); }
  if (f === 'x-aquarium') { const st = box(1.6, 0.7, 0.7, '#8B5E34'); st.position.y = 0.35; g.add(st); const gl = mesh(new THREE.BoxGeometry(1.5, 0.9, 0.6), new THREE.MeshPhysicalMaterial({ color: '#8EE0F5', transparent: true, opacity: 0.45, roughness: 0.05 }), false); gl.position.y = 1.15; g.add(gl); const sand = box(1.45, 0.08, 0.55, '#F3DFA7'); sand.position.y = 0.75; g.add(sand); ['#F5862D', '#FFC53D', '#3E7BFA'].forEach((c, i) => { const fi = sph(0.08, c, 8); fi.scale.set(1.5, 1, 0.6); fi.position.set(-0.4 + i * 0.4, 1.0 + (i % 2) * 0.2, 0); fi.name = 'fishy'; g.add(fi); }); const pl = mesh(new THREE.ConeGeometry(0.08, 0.5, 5), toon('#30A46C')); pl.position.set(0.55, 1.0, 0); g.add(pl); }
  if (f === 'x-drums') { const bd = cyl(0.45, 0.45, 0.5, '#E5484D', 18); bd.rotation.x = Math.PI / 2; bd.position.set(0, 0.45, 0); g.add(bd); [[-0.55, 0.75], [0.55, 0.75]].forEach(([x, y]) => { const t = cyl(0.22, 0.22, 0.25, '#E5484D', 14); t.position.set(x, y, 0.2); g.add(t); const sk = cyl(0.21, 0.21, 0.02, '#FFFFFF', 14); sk.position.set(x, y + 0.13, 0.2); g.add(sk); }); const cy = cyl(0.3, 0.3, 0.02, '#FFC53D', 16); cy.position.set(0.8, 1.3, -0.2); g.add(cy); const cp = cyl(0.02, 0.02, 1.3, '#B8C2CC', 6); cp.position.set(0.8, 0.65, -0.2); g.add(cp); const sto = cyl(0.2, 0.2, 0.45, '#2B2B2B', 12); sto.position.set(0, 0.22, 0.8); g.add(sto); }
  if (f === 'x-arcade') { const b = box(0.9, 1.9, 0.8, '#7C66DC'); b.position.y = 0.95; g.add(b); const sc = box(0.7, 0.55, 0.05, '#1E2A4A'); sc.position.set(0, 1.45, 0.41); g.add(sc); const glow = box(0.62, 0.45, 0.02, '#30A46C'); glow.position.set(0, 1.45, 0.44); (glow.material as THREE.MeshToonMaterial).emissive = new THREE.Color('#30A46C'); g.add(glow); const pnl = box(0.9, 0.1, 0.4, '#2B2B2B'); pnl.position.set(0, 1.0, 0.5); g.add(pnl); const st = sph(0.06, '#E5484D', 8); st.position.set(-0.2, 1.1, 0.5); g.add(st); [0.1, 0.25].forEach((x) => { const bt = sph(0.05, '#FFC53D', 8); bt.position.set(x, 1.07, 0.55); g.add(bt); }); }
  if (f === 'x-fireplace') {
    const br = box(1.7, 1.3, 0.55, '#B5533C'); br.position.y = 0.65; g.add(br);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { if (i > 0 && i < 4 && j < 2) continue; const b0 = box(0.3, 0.03, 0.02, '#8E3B2A'); b0.position.set(-0.6 + i * 0.3, 0.2 + j * 0.42, 0.28); g.add(b0); }
    const top = box(1.95, 0.12, 0.7, '#F3E7D3'); top.position.y = 1.36; g.add(top);
    const hole = box(0.95, 0.75, 0.3, '#2B1A14'); hole.position.set(0, 0.48, 0.15); g.add(hole);
    [-0.15, 0.15].forEach((x, i) => { const lg = cyl(0.07, 0.07, 0.6, '#6B4F2A', 8); lg.rotation.z = Math.PI / 2; lg.rotation.y = i ? 0.4 : -0.4; lg.position.set(x * 0.3, 0.2, 0.2); g.add(lg); });
    ['#FF7A1A', '#FFC53D', '#FF4D2E'].forEach((c, i) => { const fl = mesh(new THREE.ConeGeometry(0.13 - i * 0.02, 0.45 - i * 0.08, 8), new THREE.MeshBasicMaterial({ color: c }), false); fl.position.set(-0.16 + i * 0.16, 0.45, 0.22); const ph = i * 1.7; fl.onBeforeRender = () => { const k = performance.now() / 140 + ph; fl.scale.set(1 + Math.sin(k * 1.3) * 0.08, 1 + Math.sin(k) * 0.18, 1); }; g.add(fl); });
    ['#E5484D', '#30A46C'].forEach((c, i) => { const sk = box(0.16, 0.26, 0.05, c); sk.position.set(-0.5 + i * 1.0, 1.15, 0.36); g.add(sk); const toe = box(0.14, 0.08, 0.05, c); toe.position.set(-0.45 + i * 1.0, 1.04, 0.36); g.add(toe); const cuff = box(0.18, 0.06, 0.06, '#FFFFFF'); cuff.position.set(-0.5 + i * 1.0, 1.27, 0.36); g.add(cuff); });
    const cl = box(0.3, 0.22, 0.12, '#FFC53D'); cl.position.set(0.55, 1.53, 0); g.add(cl); const face = cyl(0.08, 0.08, 0.02, '#FFFFFF', 14); face.rotation.x = Math.PI / 2; face.position.set(0.55, 1.53, 0.07); g.add(face);
  }
  if (f === 'x-xmastree') {
    const pot = cyl(0.3, 0.24, 0.35, '#B5533C', 14); pot.position.y = 0.17; g.add(pot); const tr = cyl(0.08, 0.08, 0.4, '#6B4F2A', 8); tr.position.y = 0.5; g.add(tr);
    [[0.85, 0.9, 0.8], [0.68, 0.8, 1.3], [0.48, 0.7, 1.75]].forEach(([r, h, y]) => { const c = mesh(new THREE.ConeGeometry(r, h, 14), toon('#2E8B4A')); c.position.y = y; g.add(c); });
    const cols = ['#E5484D', '#FFC53D', '#3E7BFA', '#F76AA8', '#FFFFFF'];
    for (let i = 0; i < 16; i++) { const y = 0.75 + (i / 16) * 1.35; const r = 0.82 - (i / 16) * 0.62; const a = i * 2.4; const b0 = mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshStandardMaterial({ color: cols[i % 5], emissive: cols[i % 5], emissiveIntensity: 0.3, roughness: 0.3 })); b0.position.set(Math.cos(a) * r * 0.85, y, Math.sin(a) * r * 0.85); const ph = i * 0.9; b0.onBeforeRender = () => { (b0.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.2 + (Math.sin(performance.now() / 400 + ph) > 0.3 ? 0.7 : 0); }; g.add(b0); }
    const st = mesh(new THREE.OctahedronGeometry(0.16), new THREE.MeshStandardMaterial({ color: '#FFC53D', emissive: '#FFC53D', emissiveIntensity: 0.8 })); st.position.y = 2.2; st.scale.y = 1.3; g.add(st);
    [['#E5484D', -0.55, 0.3], ['#3E7BFA', 0.5, 0.4], ['#30A46C', 0.1, 0.65]].forEach(([c, x, z]) => { const pr = box(0.32, 0.26, 0.32, c as string); pr.position.set(x as number, 0.13, z as number); g.add(pr); const rb = box(0.34, 0.27, 0.06, '#FFC53D'); rb.position.copy(pr.position); g.add(rb); const rb2 = box(0.06, 0.27, 0.34, '#FFC53D'); rb2.position.copy(pr.position); g.add(rb2); });
  }
  if (f === 'x-toybox') {
    const bx = box(1.1, 0.55, 0.6, '#3E7BFA'); bx.position.y = 0.28; g.add(bx); const band = box(1.12, 0.08, 0.62, '#FFC53D'); band.position.y = 0.45; g.add(band);
    const lid = box(1.1, 0.07, 0.6, '#3E7BFA'); lid.position.set(0, 0.75, -0.42); lid.rotation.x = -1.2; g.add(lid);
    const ball = sph(0.17, '#E5484D', 14); ball.position.set(-0.3, 0.6, 0.05); g.add(ball); const str = mesh(new THREE.TorusGeometry(0.17, 0.02, 6, 18), toon('#FFFFFF')); str.position.copy(ball.position); str.rotation.y = 0.6; g.add(str);
    const rb = box(0.2, 0.22, 0.16, '#B8C2CC'); rb.position.set(0.1, 0.66, 0); g.add(rb); const rh = box(0.16, 0.14, 0.14, '#B8C2CC'); rh.position.set(0.1, 0.85, 0); g.add(rh); [-1, 1].forEach((d) => { const e = sph(0.025, '#30A46C', 6); (e.material as THREE.MeshToonMaterial).emissive = new THREE.Color('#30A46C'); e.position.set(0.1 + d * 0.04, 0.87, 0.07); g.add(e); }); const an = sph(0.03, '#E5484D', 6); an.position.set(0.1, 0.96, 0); g.add(an);
    const tb = sph(0.13, '#C68A4A', 12); tb.position.set(0.38, 0.62, 0.02); g.add(tb); [-1, 1].forEach((d) => { const e = sph(0.045, '#C68A4A', 8); e.position.set(0.38 + d * 0.1, 0.73, 0); g.add(e); });
  }
  if (f === 'x-sewing') {
    const tb = box(1.2, 0.06, 0.6, '#C68A4A'); tb.position.y = 0.75; g.add(tb); [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]].forEach(([x, z]) => { const l = box(0.06, 0.75, 0.06, '#8B5E34'); l.position.set(x, 0.37, z); g.add(l); });
    const base = box(0.6, 0.1, 0.3, '#F4F1E8'); base.position.y = 0.83; g.add(base); const col = box(0.12, 0.32, 0.22, '#F4F1E8'); col.position.set(0.22, 1.02, 0); g.add(col);
    const arm = box(0.55, 0.12, 0.22, '#F4F1E8'); arm.position.set(0.02, 1.2, 0); g.add(arm); const head = box(0.1, 0.18, 0.2, '#F4F1E8'); head.position.set(-0.22, 1.08, 0); g.add(head);
    const stripe = box(0.56, 0.03, 0.23, '#F76AA8'); stripe.position.set(0.02, 1.2, 0); g.add(stripe); const ndl = cyl(0.008, 0.008, 0.1, '#55606E', 4); ndl.position.set(-0.22, 0.95, 0.04); g.add(ndl);
    const wh = cyl(0.08, 0.08, 0.03, '#55606E', 14); wh.rotation.z = Math.PI / 2; wh.position.set(0.31, 1.1, 0); g.add(wh);
    const sp = cyl(0.04, 0.04, 0.08, '#E5484D', 10); sp.position.set(0.05, 1.3, 0); g.add(sp);
    const fab = box(0.4, 0.01, 0.3, '#30A46C'); fab.position.set(-0.3, 0.885, 0.05); fab.rotation.y = 0.3; g.add(fab);
    const spl = cyl(0.04, 0.04, 0.07, '#3E7BFA', 10); spl.position.set(0.45, 0.82, 0.15); g.add(spl);
  }
  if (f === 'x-telescope') { [-1, 0, 1].forEach((k) => { const l = cyl(0.03, 0.03, 1.2, '#55606E', 6); const a = (k / 3) * Math.PI * 2; l.position.set(Math.sin(a) * 0.25, 0.55, Math.cos(a) * 0.25); l.rotation.set(Math.cos(a) * 0.25, 0, -Math.sin(a) * 0.25); g.add(l); }); const tb = cyl(0.12, 0.18, 1.3, '#3E7BFA', 14); tb.position.set(0, 1.35, 0.1); tb.rotation.x = 1.0; g.add(tb); }
  return g;
}

// знахідки: черепашки, квіти, комахи, шишки (маленькі, яскраві, щоб діти помітили)
export function findMesh(id: string): THREE.Group {
  const g = new THREE.Group(); const f = findOf(id); if (!f) return g; const c = f.c, c2 = f.c2 ?? f.c;
  const add = (o: THREE.Object3D, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); g.add(o); return o; };
  switch (id) {
    case 'shell': case 'scallop': { for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; const r0 = add(mesh(new THREE.CapsuleGeometry(0.035, 0.22, 4, 8), toon(i % 2 ? c : c2)), Math.sin(a) * 0.1, 0.06, -Math.cos(a) * 0.02); r0.rotation.set(Math.PI / 2 - 0.25, 0, -a); } add(box(0.1, 0.05, 0.06, c2), 0, 0.04, 0.12); break; }
    case 'pebble': { const p0 = add(sph(0.13, c, 12), 0, 0.07); p0.scale.set(1.3, 0.55, 1); const p1 = add(sph(0.08, c2, 10), 0.16, 0.05, 0.05); p1.scale.set(1.2, 0.6, 1); break; }
    case 'starfish': { for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const arm = add(mesh(new THREE.ConeGeometry(0.06, 0.2, 6), toon(c)), Math.sin(a) * 0.09, 0.04, Math.cos(a) * 0.09); arm.rotation.set(Math.PI / 2, 0, 0); arm.rotation.order = 'YXZ'; arm.rotation.y = a; } add(sph(0.07, c, 10), 0, 0.04).scale.y = 0.5; for (let i = 0; i < 5; i++) add(sph(0.015, c2, 6), Math.sin(i * 1.26) * 0.06, 0.07, Math.cos(i * 1.26) * 0.06); break; }
    case 'conch': { const sp = add(mesh(new THREE.ConeGeometry(0.12, 0.32, 10), toon(c)), 0, 0.1); sp.rotation.z = Math.PI / 2; for (let i = 0; i < 3; i++) { const t0 = add(mesh(new THREE.TorusGeometry(0.1 - i * 0.03, 0.02, 6, 14), toon(c2)), -0.05 + i * 0.08, 0.1); t0.rotation.y = Math.PI / 2; } break; }
    case 'seaglass': { [[0, 0, c], [0.12, 0.05, c2], [-0.1, 0.06, c]].forEach(([x, z, cc]) => { const gm = add(mesh(new THREE.DodecahedronGeometry(0.07), new THREE.MeshPhysicalMaterial({ color: cc as string, transparent: true, opacity: 0.75, roughness: 0.2 })), x as number, 0.05, z as number); gm.scale.y = 0.5; }); break; }
    case 'pearl': { const sh = add(sph(0.14, '#E8DCEB', 14), 0, 0.04); sh.scale.set(1, 0.3, 1); const top = add(sph(0.14, '#E8DCEB', 14), -0.02, 0.16, -0.09); top.scale.set(1, 0.3, 1); top.rotation.x = -0.9; const pr = add(mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.15, metalness: 0.3, emissive: '#FFF6FF', emissiveIntensity: 0.3 })), 0, 0.1, 0.02); pr.name = 'pearl'; break; }
    case 'daisy': case 'tulip': case 'bluebell': case 'poppy': case 'sunflower': case 'rose': {
      const H = id === 'sunflower' ? 0.55 : 0.35; add(cyl(0.012, 0.015, H, '#30A46C', 5), 0, H / 2); const lf = add(sph(0.05, '#3E9B4F', 8), 0.05, H * 0.35); lf.scale.set(1.6, 0.3, 0.8); lf.rotation.z = -0.5;
      if (id === 'tulip') { const b = add(lathe([[0, 0], [0.06, 0.02], [0.07, 0.08], [0.05, 0.13], [0, 0.11]], c, 10), 0, H); b.scale.setScalar(1.2); }
      else if (id === 'bluebell') { for (let i = 0; i < 3; i++) { const bl = add(mesh(new THREE.ConeGeometry(0.04, 0.07, 8, 1, true), toon(c)), 0.04 * (i - 1), H - i * 0.07, 0.03); bl.rotation.x = Math.PI; } }
      else if (id === 'rose') { for (let i = 0; i < 6; i++) { const pt = add(sph(0.045 - i * 0.004, c, 8), Math.cos(i * 2.2) * 0.025, H + 0.02 + i * 0.008, Math.sin(i * 2.2) * 0.025); pt.scale.set(1, 0.8, 0.6); pt.rotation.y = i; } }
      else { const n = id === 'sunflower' ? 12 : id === 'poppy' ? 5 : 10; const R = id === 'sunflower' ? 0.1 : 0.06; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const pt = add(sph(id === 'poppy' ? 0.05 : 0.03, c, 8), Math.cos(a) * R, H, Math.sin(a) * R); pt.scale.set(id === 'poppy' ? 1 : 1.6, 0.35, 0.8); pt.rotation.y = -a; } add(sph(id === 'sunflower' ? 0.07 : 0.03, c2, 10), 0, H + 0.01).scale.y = 0.5; }
      break; }
    case 'ladybird': { const b = add(sph(0.1, c, 14), 0, 0.06); b.scale.set(1, 0.6, 1.2); add(sph(0.05, c2, 10), 0, 0.05, 0.12); add(box(0.005, 0.03, 0.2, c2), 0, 0.12, 0); [[0.05, 0.03], [-0.05, 0.03], [0.04, -0.06], [-0.04, -0.06]].forEach(([x, z]) => add(sph(0.022, c2, 6), x, 0.11, z)); break; }
    case 'snail': { const sh = add(mesh(new THREE.TorusGeometry(0.07, 0.04, 8, 16), toon(c)), 0, 0.12); sh.rotation.y = Math.PI / 2; add(sph(0.045, c, 10), 0, 0.12); const bd = add(mesh(new THREE.CapsuleGeometry(0.035, 0.18, 4, 8), toon(c2)), 0, 0.035, 0.03); bd.rotation.x = Math.PI / 2; [-1, 1].forEach((d) => { const an = add(cyl(0.006, 0.006, 0.08, c2, 4), d * 0.02, 0.1, 0.15); an.rotation.x = 0.4; add(sph(0.012, '#1A1A1A', 6), d * 0.02, 0.14, 0.17); }); break; }
    case 'bee': case 'butterfly': {
      const fly = new THREE.Group(); fly.position.y = 0.35; g.add(fly);
      if (id === 'bee') { const b = sph(0.07, c, 12); b.scale.set(1, 0.9, 1.4); fly.add(b); [-0.03, 0.03].forEach((z) => { const st = mesh(new THREE.TorusGeometry(0.066, 0.012, 6, 16), toon(c2)); st.position.z = z; fly.add(st); }); }
      else { const b = mesh(new THREE.CapsuleGeometry(0.018, 0.12, 4, 8), toon('#1A1A1A')); b.rotation.x = Math.PI / 2; fly.add(b); }
      [-1, 1].forEach((d) => { const w = new THREE.Group(); const wm = mesh(new THREE.CircleGeometry(id === 'bee' ? 0.06 : 0.11, 14), id === 'bee' ? new THREE.MeshBasicMaterial({ color: '#E8F6FF', transparent: true, opacity: 0.8, side: THREE.DoubleSide }) : new THREE.MeshToonMaterial({ color: c, side: THREE.DoubleSide }), false); wm.position.x = d * (id === 'bee' ? 0.06 : 0.1); wm.rotation.x = -Math.PI / 2; w.add(wm); if (id === 'butterfly') { const sp = mesh(new THREE.CircleGeometry(0.035, 10), new THREE.MeshBasicMaterial({ color: c2, side: THREE.DoubleSide }), false); sp.position.set(d * 0.12, 0.002, 0.02); sp.rotation.x = -Math.PI / 2; w.add(sp); } w.position.y = 0.03; const ph = d; w.onBeforeRender = () => { w.rotation.z = ph * Math.sin(performance.now() / (id === 'bee' ? 40 : 160)) * 0.7; }; fly.add(w); });
      fly.onBeforeRender = () => { const t0 = performance.now() / 600; fly.position.set(Math.sin(t0) * 0.12, 0.35 + Math.sin(t0 * 2.3) * 0.08, Math.cos(t0 * 0.8) * 0.1); };
      if (id === 'butterfly') { const fl = add(sph(0.05, '#F76AA8', 8), 0, 0.2); fl.scale.y = 0.4; add(cyl(0.01, 0.01, 0.2, '#30A46C', 4), 0, 0.1); }
      break; }
    case 'caterpillar': { for (let i = 0; i < 6; i++) add(sph(0.045, i % 2 ? c : c2, 10), 0, 0.045 + Math.sin(i * 1.1) * 0.02, -0.15 + i * 0.06); [-1, 1].forEach((d) => add(sph(0.012, '#1A1A1A', 6), d * 0.02, 0.09, 0.19)); const lf = add(sph(0.16, '#7BC86C', 10), 0, 0.005, 0); lf.scale.set(1, 0.05, 1.6); break; }
    case 'acorn': { const n0 = add(sph(0.07, c, 12), 0, 0.08); n0.scale.y = 1.3; const cap = add(sph(0.075, c2, 12), 0, 0.15); cap.scale.y = 0.5; add(cyl(0.01, 0.01, 0.05, c2, 5), 0, 0.2); break; }
    case 'pinecone': { for (let i = 0; i < 5; i++) { const r = 0.08 - Math.abs(i - 1.5) * 0.012; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + i; const sc = add(mesh(new THREE.ConeGeometry(0.03, 0.05, 4), toon(i % 2 ? c : c2)), Math.cos(a) * r, 0.04 + i * 0.045, Math.sin(a) * r); sc.rotation.z = Math.PI; } } break; }
    case 'feather': { const sp = add(cyl(0.006, 0.006, 0.32, '#FFFFFF', 4), 0, 0.03); sp.rotation.x = Math.PI / 2; const v = add(sph(0.08, c, 12), 0, 0.03, 0.03); v.scale.set(0.5, 0.08, 1.7); add(sph(0.04, c2, 8), 0, 0.035, -0.08).scale.set(0.5, 0.08, 1.5); break; }
    case 'mushroom': { add(cyl(0.04, 0.05, 0.14, c2, 10), 0, 0.07); const cp = add(sph(0.11, c, 14), 0, 0.15); cp.scale.y = 0.6; for (let i = 0; i < 5; i++) add(sph(0.018, c2, 6), Math.cos(i * 1.3) * 0.07, 0.2, Math.sin(i * 1.3) * 0.07); break; }
    case 'clover': { add(cyl(0.008, 0.008, 0.2, c, 4), 0, 0.1); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; [-0.3, 0.3].forEach((o) => { const l = add(sph(0.04, c, 8), Math.cos(a + o) * 0.05, 0.2, Math.sin(a + o) * 0.05); l.scale.y = 0.25; }); } break; }
  }
  return g;
}

// іконки для бажань і посуд для чаювання (маленькі моделі, з яких робимо картинки)
export function iconMesh(id: string): THREE.Group {
  const g = new THREE.Group();
  const add = (o: THREE.Object3D, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); g.add(o); return o; };
  const W = '#FFFFFF';
  switch (id) {
    case 'cup': { add(lathe([[0, 0], [0.22, 0], [0.26, 0.05], [0.28, 0.34], [0.25, 0.34], [0.23, 0.06], [0, 0.06]], '#F76AA8', 24)); const h = add(mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 16, Math.PI * 1.3), toon('#F76AA8')), 0.29, 0.18); h.rotation.z = -Math.PI * 0.65; add(cyl(0.38, 0.38, 0.03, W, 24), 0, -0.015); add(cyl(0.24, 0.24, 0.01, '#C68A4A', 20), 0, 0.3); break; }
    case 'plate': { add(lathe([[0, 0], [0.4, 0], [0.5, 0.06], [0.48, 0.07], [0.38, 0.025], [0, 0.025]], W, 32)); add(mesh(new THREE.TorusGeometry(0.43, 0.012, 6, 32), toon('#3E7BFA')), 0, 0.045).rotation.x = Math.PI / 2; break; }
    case 'bowl': add(lathe([[0, 0], [0.15, 0], [0.32, 0.12], [0.36, 0.3], [0.33, 0.3], [0.29, 0.14], [0.13, 0.03], [0, 0.03]], '#30A46C', 28)); break;
    case 'spoon': { const b = add(sph(0.11, '#B8C2CC', 14), 0.32, 0.03); b.scale.set(1.4, 0.25, 1); const h = add(box(0.5, 0.03, 0.05, '#B8C2CC'), -0.05, 0.04); h.rotation.z = 0.05; break; }
    case 'fork': { add(box(0.5, 0.03, 0.06, '#B8C2CC'), -0.1, 0.03); add(box(0.08, 0.03, 0.16, '#B8C2CC'), 0.19, 0.03); for (let i = 0; i < 4; i++) add(box(0.18, 0.03, 0.025, '#B8C2CC'), 0.32, 0.03, -0.06 + i * 0.04); break; }
    case 'knife': { add(box(0.32, 0.05, 0.08, '#55606E'), -0.22, 0.03); const bl = add(box(0.4, 0.02, 0.1, '#D6DCE3'), 0.14, 0.03); bl.scale.z = 1; add(sph(0.05, '#D6DCE3', 8), 0.34, 0.03).scale.set(1, 0.4, 1); break; }
    case 'teapot': { const b = add(sph(0.3, '#7C66DC', 22), 0, 0.28); b.scale.y = 0.85; add(cyl(0.18, 0.2, 0.05, '#7C66DC', 18), 0, 0.53); add(sph(0.05, '#FFC53D', 10), 0, 0.59); const sp = add(cyl(0.035, 0.06, 0.32, '#7C66DC', 8), 0.36, 0.35); sp.rotation.z = -0.9; const h = add(mesh(new THREE.TorusGeometry(0.13, 0.035, 8, 16, Math.PI * 1.2), toon('#7C66DC')), -0.3, 0.3); h.rotation.z = Math.PI * 0.4; add(mesh(new THREE.TorusGeometry(0.305, 0.02, 6, 28), toon(W)), 0, 0.3).rotation.x = Math.PI / 2; break; }
    case 'glass': { add(mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.5, 20, 1, true), new THREE.MeshPhysicalMaterial({ color: '#CDEBFA', transparent: true, opacity: 0.55, roughness: 0.05, side: THREE.DoubleSide }), false), 0, 0.25); add(cyl(0.15, 0.14, 0.3, '#F5862D', 20), 0, 0.16); break; }
    case 'swing': { [-0.5, 0.5].forEach((x) => { const l = add(cyl(0.04, 0.04, 1.4, '#E5484D', 8), x, 0.7); l.rotation.z = x > 0 ? 0.12 : -0.12; }); add(cyl(0.04, 0.04, 1.1, '#E5484D', 8), 0, 1.38).rotation.z = Math.PI / 2; [-0.15, 0.15].forEach((x) => add(cyl(0.01, 0.01, 0.9, '#55606E', 4), x, 0.93)); add(box(0.4, 0.05, 0.18, '#FFC53D'), 0, 0.48); break; }
    case 'ring': { add(mesh(new THREE.TorusGeometry(0.35, 0.14, 12, 24), toon('#F76AA8')), 0, 0.14).rotation.x = Math.PI / 2; for (let i = 0; i < 4; i++) { const st = add(mesh(new THREE.TorusGeometry(0.35, 0.145, 12, 6, 0.35), toon(W)), 0, 0.14); st.rotation.x = Math.PI / 2; st.rotation.z = i * Math.PI / 2; } const w = add(cyl(0.7, 0.7, 0.04, '#58B9E8', 24), 0, 0.01); w.scale.z = 0.8; break; }
    case 'sandcastle': { add(box(0.8, 0.3, 0.6, '#F3DFA7'), 0, 0.15); [[-0.35, -0.25], [0.35, -0.25], [-0.35, 0.25], [0.35, 0.25]].forEach(([x, z]) => { add(cyl(0.12, 0.13, 0.55, '#EFD594', 10), x, 0.27, z); add(mesh(new THREE.ConeGeometry(0.15, 0.2, 10), toon('#E8C97A')), x, 0.65, z); }); add(cyl(0.008, 0.008, 0.3, '#55606E', 4), 0.35, 0.85, -0.25); const fl = add(box(0.14, 0.09, 0.01, '#E5484D'), 0.42, 0.95, -0.25); fl.rotation.y = 0.3; add(box(0.18, 0.18, 0.02, '#C9A85A'), 0, 0.15, 0.31); break; }
    case 'hoop': { add(cyl(0.04, 0.04, 1.5, '#55606E', 8), 0, 0.75, -0.2); add(box(0.7, 0.5, 0.04, W), 0, 1.45, -0.18); add(box(0.24, 0.18, 0.05, '#E5484D'), 0, 1.35, -0.16); add(mesh(new THREE.TorusGeometry(0.18, 0.02, 6, 20), toon('#F5862D')), 0, 1.25, 0.02).rotation.x = Math.PI / 2; const ball = add(sph(0.13, '#F5862D', 16), 0.25, 0.13, 0.3); add(mesh(new THREE.TorusGeometry(0.13, 0.01, 4, 16), toon('#1A1A1A')), ball.position.x, ball.position.y, ball.position.z); break; }
    case 'fountain': { add(lathe([[0, 0], [0.6, 0], [0.62, 0.22], [0.55, 0.22], [0.5, 0.06], [0, 0.06]], '#C9CED6', 28)); add(cyl(0.52, 0.52, 0.04, '#58B9E8', 24), 0, 0.15); add(cyl(0.06, 0.08, 0.5, '#C9CED6', 10), 0, 0.4); add(lathe([[0, 0], [0.25, 0], [0.27, 0.08], [0, 0.04]], '#C9CED6', 20), 0, 0.63); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const d = add(sph(0.04, '#8EC9F5', 6), Math.cos(a) * 0.22, 0.78 - (i % 2) * 0.1, Math.sin(a) * 0.22); d.scale.y = 1.6; } add(sph(0.08, '#8EC9F5', 10), 0, 0.85).scale.y = 1.8; add(cyl(0.05, 0.05, 0.01, '#FFC53D', 12), 0.2, 0.18, 0.15); break; }
    case 'lounger': { const s0 = add(box(0.9, 0.06, 0.4, '#F5862D'), -0.05, 0.25); s0.rotation.z = 0; const b0 = add(box(0.45, 0.06, 0.4, '#F5862D'), -0.6, 0.42); b0.rotation.z = 0.8; [[-0.4, -0.15], [-0.4, 0.15], [0.35, -0.15], [0.35, 0.15]].forEach(([x, z]) => add(cyl(0.02, 0.02, 0.25, W, 4), x, 0.12, z)); for (let i = 0; i < 4; i++) add(box(0.05, 0.062, 0.41, W), -0.4 + i * 0.25, 0.25); add(sph(0.18, '#FFC53D', 14), 0.6, 0.9, -0.3); break; }
    case 'campfire': { for (let i = 0; i < 5; i++) { const lg = add(cyl(0.05, 0.05, 0.6, '#6B4F2A', 8), 0, 0.08); lg.rotation.set(Math.PI / 2, 0, 0); lg.rotation.order = 'YXZ'; lg.rotation.y = (i / 5) * Math.PI * 2; } ['#FF7A1A', '#FFC53D', '#FF4D2E'].forEach((c, i) => add(mesh(new THREE.ConeGeometry(0.14 - i * 0.03, 0.5 - i * 0.1, 8), new THREE.MeshBasicMaterial({ color: c }), false), (i - 1) * 0.08, 0.3, 0)); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; add(sph(0.07, '#9AA3AE', 8), Math.cos(a) * 0.42, 0.04, Math.sin(a) * 0.42).scale.y = 0.6; } add(cyl(0.008, 0.008, 0.6, '#8B5E34', 4), 0.3, 0.35, 0.2).rotation.z = 0.9; add(sph(0.05, W, 8), 0.06, 0.55, 0.2).scale.y = 1.3; break; }
    case 'basket': { add(lathe([[0, 0], [0.3, 0], [0.36, 0.3], [0.33, 0.3], [0.28, 0.03], [0, 0.03]], '#C68A4A', 20)); const h = add(mesh(new THREE.TorusGeometry(0.33, 0.025, 6, 20, Math.PI), toon('#8B5E34')), 0, 0.3); h.rotation.y = Math.PI / 2; add(box(0.62, 0.02, 0.62, '#E5484D'), 0, 0.29).rotation.y = 0.4; [['#E5484D', -0.1, 0.05], ['#30A46C', 0.12, -0.05], ['#FFD84D', 0, 0.12]].forEach(([c, x, z]) => add(sph(0.09, c as string, 10), x as number, 0.33, z as number)); break; }
    case 'note': { add(sph(0.14, '#7C66DC', 14), -0.2, 0.14).scale.set(1.3, 1, 0.6); add(sph(0.14, '#7C66DC', 14), 0.25, 0.24).scale.set(1.3, 1, 0.6); add(box(0.05, 0.7, 0.05, '#7C66DC'), -0.04, 0.5); add(box(0.05, 0.7, 0.05, '#7C66DC'), 0.41, 0.6); const bar = add(box(0.5, 0.1, 0.05, '#7C66DC'), 0.19, 0.9); bar.rotation.z = 0.2; break; }
    case 'garden': { add(box(0.9, 0.12, 0.6, '#7A4E25'), 0, 0.06); for (let i = 0; i < 3; i++) { add(mesh(new THREE.ConeGeometry(0.06, 0.25, 8), toon('#F5862D')), -0.3 + i * 0.3, 0.12, 0).rotation.x = Math.PI; for (let k = 0; k < 3; k++) { const lf = add(cyl(0.012, 0.012, 0.25, '#30A46C', 4), -0.3 + i * 0.3 + (k - 1) * 0.03, 0.3, 0); lf.rotation.z = (k - 1) * 0.3; } } break; }
    case 'bubble': { const b = add(sph(0.4, W, 22), 0, 0.5); b.scale.set(1.3, 0.9, 0.35); const t = add(mesh(new THREE.ConeGeometry(0.1, 0.25, 3), toon(W)), -0.25, 0.12); t.rotation.z = 0.5; [-0.18, 0, 0.18].forEach((x) => add(sph(0.05, '#3E7BFA', 8), x, 0.5, 0.14)); break; }
    case 'heart': { const sh = new THREE.Shape(); sh.moveTo(0, -0.35); sh.bezierCurveTo(-0.5, 0, -0.45, 0.4, -0.2, 0.4); sh.bezierCurveTo(-0.05, 0.4, 0, 0.28, 0, 0.22); sh.bezierCurveTo(0, 0.28, 0.05, 0.4, 0.2, 0.4); sh.bezierCurveTo(0.45, 0.4, 0.5, 0, 0, -0.35); add(mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.15, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 }), toon('#F76AA8')), 0, 0.45, -0.07); break; }
    case 'coffee': { const c = iconMesh('cup'); c.children.forEach((ch) => { if ((ch as THREE.Mesh).isMesh) { const m = (ch as THREE.Mesh).material as THREE.MeshToonMaterial; if (m.color?.getHexString() === 'f76aa8') (ch as THREE.Mesh).material = toon('#FFFFFF'); } }); g.add(c); const fo = add(sph(0.2, '#FFF6E5', 12), 0, 0.33); fo.scale.y = 0.2; add(sph(0.05, '#7A4E25', 8), 0.05, 0.36).scale.y = 0.3; break; }
    case 'dress': { const h = clothesOnHanger('#F76AA8'); h.scale.setScalar(2); add(h, 0, 1); break; }
    case 'parcel': { add(box(0.7, 0.5, 0.5, '#C8925A'), 0, 0.25); add(box(0.72, 0.51, 0.08, '#E5484D'), 0, 0.25); add(box(0.08, 0.51, 0.52, '#E5484D'), 0, 0.25); add(box(0.25, 0.15, 0.01, W), 0.18, 0.3, 0.26); break; }
    case 'board': { [-0.45, 0.45].forEach((x) => add(cyl(0.03, 0.03, 1.2, '#8B5E34', 6), x, 0.6, -0.05)); add(box(1.0, 0.7, 0.05, '#2E5E3E'), 0, 0.85); add(box(1.06, 0.76, 0.03, '#8B5E34'), 0, 0.85, -0.03); [['#FFFFFF', 0.95], ['#FFC53D', 0.8], ['#FFFFFF', 0.68]].forEach(([c, y], i) => add(box(0.5 - i * 0.1, 0.03, 0.01, c as string), -0.1, y as number, 0.03)); break; }
    case 'lighthouse': { for (let i = 0; i < 4; i++) add(cyl(0.3 - i * 0.04, 0.32 - i * 0.04, 0.4, i % 2 ? W : '#E5484D', 16), 0, 0.2 + i * 0.4); add(cyl(0.2, 0.2, 0.25, '#FFE08A', 12), 0, 1.75); add(mesh(new THREE.ConeGeometry(0.26, 0.3, 12), toon('#E5484D')), 0, 2.02); break; }
    case 'scissors': { [-1, 1].forEach((d) => { const bl = add(box(0.06, 0.6, 0.03, '#B8C2CC'), d * 0.06, 0.6); bl.rotation.z = d * 0.25; const ring = add(mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 16), toon('#F76AA8')), d * 0.16, 0.18); ring.rotation.z = 0; }); add(sph(0.03, '#55606E', 8), 0, 0.42, 0.03); add(box(0.08, 0.6, 0.02, '#3E7BFA'), 0.45, 0.4).rotation.z = -0.2; for (let i = 0; i < 8; i++) add(box(0.06, 0.012, 0.02, '#3E7BFA'), 0.5 + i * 0.008, 0.18 + i * 0.06).rotation.z = -0.2; break; }
    case 'magnifier': { const r = add(mesh(new THREE.TorusGeometry(0.28, 0.05, 8, 24), toon('#8B5E34')), 0, 0.7); add(mesh(new THREE.CircleGeometry(0.27, 24), new THREE.MeshPhysicalMaterial({ color: '#CDEBFA', transparent: true, opacity: 0.6 }), false), 0, 0.7); const h = add(cyl(0.05, 0.05, 0.5, '#8B5E34', 8), 0.28, 0.2); h.rotation.z = 0.7; r.rotation.y = 0; break; }
    case 'bag': { add(box(0.6, 0.6, 0.3, '#FFC53D'), 0, 0.3); add(mesh(new THREE.TorusGeometry(0.15, 0.025, 6, 16, Math.PI), toon('#1A1A1A')), 0, 0.6); add(box(0.25, 0.25, 0.01, '#F76AA8'), 0, 0.3, 0.16); break; }
    case 'umbrella': { add(cyl(0.02, 0.02, 1.1, '#2B2B2B', 6), 0, 0.55); add(mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 12, Math.PI), toon('#2B2B2B')), 0.08, 0.02).rotation.z = Math.PI; for (let i = 0; i < 8; i++) { const seg = add(mesh(new THREE.ConeGeometry(0.75, 0.35, 8, 1, true, (i / 8) * Math.PI * 2, Math.PI / 4), new THREE.MeshToonMaterial({ color: i % 2 ? '#3E7BFA' : '#FFC53D', side: THREE.DoubleSide })), 0, 1.2); seg.name = 'u'; } for (let i = 0; i < 5; i++) add(sph(0.02, '#8EC9F5', 6), -0.6 + i * 0.3, 0.5 + (i % 2) * 0.2, 0.3).scale.y = 2; break; }
    case 'snowman': { add(sph(0.38, W, 20), 0, 0.36); add(sph(0.28, W, 18), 0, 0.92); add(sph(0.2, W, 16), 0, 1.33); const n = add(mesh(new THREE.ConeGeometry(0.05, 0.22, 8), toon('#F5862D')), 0, 1.33, 0.27); n.rotation.x = Math.PI / 2; [-0.07, 0.07].forEach((x) => add(sph(0.025, '#1A1A1A', 6), x, 1.4, 0.18)); [0.95, 0.8].forEach((y) => add(sph(0.03, '#1A1A1A', 6), 0, y, 0.27)); add(mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 18), toon('#E5484D')), 0, 1.16).rotation.x = Math.PI / 2; add(cyl(0.14, 0.14, 0.2, '#2B2B2B', 14), 0, 1.6); add(cyl(0.22, 0.22, 0.03, '#2B2B2B', 14), 0, 1.5); break; }
    case 'present': { add(box(0.6, 0.45, 0.6, '#E5484D'), 0, 0.22); add(box(0.62, 0.46, 0.1, '#FFC53D'), 0, 0.22); add(box(0.1, 0.46, 0.62, '#FFC53D'), 0, 0.22); [-1, 1].forEach((d) => { const b = add(mesh(new THREE.TorusGeometry(0.1, 0.035, 8, 14), toon('#FFC53D')), d * 0.1, 0.52); b.rotation.y = Math.PI / 2; b.rotation.x = d * 0.5; }); break; }
  }
  return g;
}

// продукт або страва: справжня модель з набору, а якщо її нема, то намальована кодом
// ---- продукти й страви: кожен намальований так, щоб його легко впізнати ----
const labelCache = new Map<string, THREE.Texture>();
function labelTex(text: string, bg: string, fg = '#1A1A1A', pic?: (x: CanvasRenderingContext2D) => void) {
  const key = `${text}|${bg}|${fg}|${pic ? 'p' : ''}`; const hit = labelCache.get(key); if (hit) return hit;
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d')!;
  x.fillStyle = bg; x.fillRect(0, 0, 256, 256);
  if (pic) pic(x);
  x.fillStyle = fg; x.font = `900 ${text.length > 6 ? 44 : 58}px system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, pic ? 212 : 128, 236);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; labelCache.set(key, t); return t;
}
const lbl = (t: THREE.Texture) => new THREE.MeshToonMaterial({ map: t, gradientMap: toon('#fff').gradientMap });
// коробка з наклейкою спереду
function packBox(w: number, h: number, d: number, c: string, tex: THREE.Texture) { const m = toon(c); return mesh(new THREE.BoxGeometry(w, h, d), [m, m, m, m, lbl(tex), m]); }
function lathe(pts: [number, number][], c: string, seg = 20) { return mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), toon(c)); }
function bottle(k: number, glass: string, cap: string, tex: THREE.Texture, tall = 1) {
  const g = new THREE.Group(); const H = 0.26 * k * tall;
  const body = lathe([[0, 0], [0.06 * k, 0], [0.065 * k, 0.01 * k], [0.065 * k, H * 0.62], [0.04 * k, H * 0.8], [0.022 * k, H * 0.9], [0.022 * k, H], [0, H]], glass); g.add(body);
  const l = mesh(new THREE.CylinderGeometry(0.067 * k, 0.067 * k, H * 0.32, 20, 1, true), lbl(tex)); l.position.y = H * 0.32; g.add(l);
  const cp = cyl(0.026 * k, 0.026 * k, 0.035 * k, cap, 12); cp.position.y = H + 0.017 * k; g.add(cp); return g;
}
const plate = (k: number, c = '#FFFFFF') => { const p = lathe([[0, 0], [0.2 * k, 0], [0.24 * k, 0.03 * k], [0.23 * k, 0.035 * k], [0.18 * k, 0.012 * k], [0, 0.012 * k]], c, 28); return p; };
function drumstick(k: number) { const g = new THREE.Group(); const m = sph(0.06 * k, '#D9954A', 12); m.scale.set(1.5, 0.9, 1); g.add(m); const b = cyl(0.014 * k, 0.014 * k, 0.09 * k, '#FFF6E5', 6); b.rotation.z = Math.PI / 2; b.position.x = 0.11 * k; g.add(b); const kn = sph(0.022 * k, '#FFF6E5', 8); kn.position.x = 0.16 * k; g.add(kn); return g; }
function fishBody(k: number, c: string) { const g = new THREE.Group(); const b = sph(0.07 * k, c, 16); b.scale.set(2, 0.8, 0.9); g.add(b); const t = mesh(new THREE.ConeGeometry(0.06 * k, 0.09 * k, 3), toon(c)); t.rotation.z = Math.PI / 2; t.scale.z = 0.3; t.position.x = -0.17 * k; g.add(t); const e = sph(0.012 * k, '#1A1A1A', 6); e.position.set(0.1 * k, 0.015 * k, 0.05 * k); g.add(e); const bel = sph(0.06 * k, '#E8F2F8', 12); bel.scale.set(1.7, 0.45, 0.8); bel.position.y = -0.02 * k; g.add(bel); return g; }
function sausage(k: number, c = '#B5532F') { const s = mesh(new THREE.CapsuleGeometry(0.025 * k, 0.12 * k, 6, 10), toon(c)); s.rotation.z = Math.PI / 2; return s; }
function pizzaTop(k: number, r: number, g: THREE.Group, y: number) {
  const base = cyl(r, r, 0.025 * k, '#E8B46A', 24); base.position.y = y; g.add(base);
  const sauce = cyl(r * 0.88, r * 0.88, 0.006 * k, '#D9402E', 24); sauce.position.y = y + 0.015 * k; g.add(sauce);
  const ch = cyl(r * 0.8, r * 0.8, 0.006 * k, '#FFD86B', 24); ch.position.y = y + 0.019 * k; g.add(ch);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, rr = r * (i % 2 ? 0.35 : 0.6); const pp = cyl(0.025 * k, 0.025 * k, 0.008 * k, '#B8322A', 12); pp.position.set(Math.cos(a) * rr, y + 0.025 * k, Math.sin(a) * rr); g.add(pp); }
  for (let i = 0; i < 4; i++) { const lf = box(0.02 * k, 0.004 * k, 0.012 * k, '#3E9B4F'); lf.position.set(Math.cos(i * 1.6) * r * 0.45, y + 0.026 * k, Math.sin(i * 1.6) * r * 0.45); g.add(lf); }
}
export async function productObj(id: string, size = 0.4): Promise<THREE.Object3D> {
  const dish = id.startsWith('dish:') ? DISHES.find((d) => `dish:${d.id}` === id) : null;
  const p = dish ? null : PRODUCTS.find((x) => x.id === id);
  const m = dish?.m ?? p?.m; const c = dish?.c ?? p?.c ?? '#E5484D';
  if (m) { const [pk, nm] = m.split(':'); return model(pk, nm, size); }
  const g = new THREE.Group(); const k = size / 0.4; const key = dish ? dish.id : id;
  const add = (o: THREE.Object3D, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); g.add(o); return o; };
  switch (dish ? `dish:${key}` : key) {
    case 'apple': { add(lathe([[0, 0.01 * k], [0.06 * k, 0], [0.11 * k, 0.05 * k], [0.12 * k, 0.11 * k], [0.1 * k, 0.18 * k], [0.05 * k, 0.2 * k], [0.015 * k, 0.17 * k], [0, 0.165 * k]], '#D93A3A', 24)); const st = add(cyl(0.008 * k, 0.01 * k, 0.07 * k, '#6B4F2A', 5), 0, 0.2 * k); st.rotation.z = 0.25; const lf = add(sph(0.035 * k, '#3E9B4F', 8), 0.035 * k, 0.215 * k); lf.scale.set(1.6, 0.25, 0.8); lf.rotation.z = -0.4; const hl = add(sph(0.025 * k, '#F27B6B', 8), 0.07 * k, 0.13 * k, 0.07 * k); hl.scale.set(1, 1.4, 0.4); break; }
    case 'orange': { const b = add(sph(0.11 * k, '#F5862D', 22), 0, 0.105 * k); b.scale.y = 0.95; add(sph(0.012 * k, '#5C8A3A', 6), 0, 0.205 * k); const lf = add(sph(0.03 * k, '#3E9B4F', 8), 0.03 * k, 0.21 * k); lf.scale.set(1.6, 0.25, 0.8); break; }
    case 'pepper': { for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; const l = add(sph(0.06 * k, '#D9302A', 14), Math.cos(a) * 0.035 * k, 0.09 * k, Math.sin(a) * 0.035 * k); l.scale.y = 1.6; } add(cyl(0.025 * k, 0.03 * k, 0.02 * k, '#3E9B4F', 10), 0, 0.185 * k); const st = add(cyl(0.01 * k, 0.012 * k, 0.05 * k, '#3E9B4F', 6), 0, 0.21 * k); st.rotation.z = 0.4; break; }
    case 'banana': { for (let i = 0; i < 3; i++) { const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.14 * k, 0.09 * k, 0), new THREE.Vector3(-0.07 * k, 0.03 * k, 0), new THREE.Vector3(0.04 * k, 0.03 * k, 0), new THREE.Vector3(0.13 * k, 0.1 * k, 0)]); const b = mesh(new THREE.TubeGeometry(cv, 16, 0.03 * k, 8), toon('#FFD84D')); b.position.set(0, i * 0.035 * k, (i - 1) * 0.045 * k); b.rotation.x = (i - 1) * 0.25; g.add(b); } add(box(0.03 * k, 0.04 * k, 0.12 * k, '#8A6A2E'), -0.15 * k, 0.12 * k); add(sph(0.012 * k, '#4A3A1E', 6), 0.135 * k, 0.11 * k); break; }
    case 'strawberries': { add(box(0.26 * k, 0.07 * k, 0.18 * k, '#4FB062'), 0, 0.035 * k); for (let i = 0; i < 6; i++) { const s0 = lathe([[0, 0], [0.025 * k, 0.015 * k], [0.04 * k, 0.05 * k], [0.035 * k, 0.07 * k], [0, 0.075 * k]], '#E8303F', 12); s0.position.set((i % 3 - 1) * 0.075 * k, 0.065 * k, (Math.floor(i / 3) - 0.5) * 0.07 * k); s0.rotation.z = (i % 2 ? 0.3 : -0.3); g.add(s0); const cap = mesh(new THREE.ConeGeometry(0.03 * k, 0.015 * k, 5), toon('#3E9B4F')); cap.position.set(s0.position.x, 0.14 * k, s0.position.z); g.add(cap); for (let d = 0; d < 3; d++) add(sph(0.005 * k, '#FFE36B', 4), s0.position.x + 0.03 * k, 0.09 * k + d * 0.015 * k, s0.position.z + 0.01 * k); } break; }
    case 'cucumber': { const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.14 * k, 0.04 * k, 0), new THREE.Vector3(0, 0.05 * k, 0), new THREE.Vector3(0.14 * k, 0.04 * k, 0)]); add(mesh(new THREE.TubeGeometry(cv, 12, 0.04 * k, 10), toon('#2E7D45'))); for (let i = 0; i < 7; i++) add(sph(0.008 * k, '#5DAA48', 4), -0.12 * k + i * 0.04 * k, 0.085 * k, (i % 2 ? 0.015 : -0.015) * k); add(sph(0.038 * k, '#2E7D45', 8), -0.14 * k, 0.04 * k); add(sph(0.038 * k, '#2E7D45', 8), 0.14 * k, 0.04 * k); break; }
    case 'bread': { const b = add(mesh(new THREE.CapsuleGeometry(0.08 * k, 0.18 * k, 8, 14), toon('#C68A4A')), 0, 0.07 * k); b.rotation.z = Math.PI / 2; b.scale.set(1, 0.85, 1); for (let i = 0; i < 4; i++) { const cut = add(box(0.015 * k, 0.01 * k, 0.1 * k, '#F0D3A0'), -0.09 * k + i * 0.06 * k, 0.137 * k); cut.rotation.y = 0.5; } break; }
    case 'croissant': { for (let i = 0; i < 7; i++) { const t = i / 6; const a = Math.PI * (0.15 + t * 0.7); const r = 0.03 + 0.035 * Math.sin(t * Math.PI); const s0 = add(sph(r * k, i % 2 ? '#E8B46A' : '#D99A4E', 12), Math.cos(a) * 0.12 * k, r * k, Math.sin(a) * 0.12 * k - 0.06 * k); s0.scale.set(1.2, 0.85, 1); } break; }
    case 'cake': { const L = [['#F3D9B1', 0], ['#F7A1B5', 0.045], ['#F3D9B1', 0.06], ['#FFFFFF', 0.105]] as const; L.forEach(([cl, y], i) => { const h = i % 2 ? 0.015 : 0.045; const s0 = mesh(new THREE.CylinderGeometry(0.16 * k, 0.16 * k, h * k, 24, 1, false, 0, Math.PI / 3.2), toon(cl)); s0.position.set(-0.05 * k, (y + h / 2) * k, -0.05 * k); g.add(s0); }); add(sph(0.025 * k, '#C8102E', 10), 0.02 * k, 0.14 * k, 0.07 * k); add(sph(0.03 * k, '#FFFFFF', 8), 0.02 * k, 0.12 * k, 0.07 * k); break; }
    case 'dough': { const b = add(sph(0.12 * k, '#F3E2C8', 18), 0, 0.06 * k); b.scale.set(1.1, 0.5, 1); for (let i = 0; i < 5; i++) add(sph(0.006 * k, '#E8D2B0', 4), Math.cos(i) * 0.06 * k, 0.115 * k, Math.sin(i * 2) * 0.05 * k); break; }
    case 'butter': { add(box(0.2 * k, 0.012 * k, 0.12 * k, '#F4F1E8'), 0, 0.006 * k); add(box(0.16 * k, 0.07 * k, 0.09 * k, '#FFE36B'), 0.02 * k, 0.045 * k); add(packBox(0.08 * k, 0.074 * k, 0.094 * k, '#3E7BFA', labelTex('BUTTER', '#3E7BFA', '#FFFFFF')), -0.05 * k, 0.045 * k); break; }
    case 'eggs': { add(box(0.3 * k, 0.06 * k, 0.17 * k, '#B9AE98'), 0, 0.03 * k); for (let i = 0; i < 6; i++) { const e = add(sph(0.038 * k, '#F6E7C8', 12), -0.095 * k + (i % 3) * 0.095 * k, 0.085 * k, (Math.floor(i / 3) - 0.5) * 0.08 * k); e.scale.y = 1.3; } break; }
    case 'yogurt': { add(lathe([[0, 0], [0.055 * k, 0], [0.07 * k, 0.15 * k], [0, 0.15 * k]], '#FFFFFF', 20)); const l = add(mesh(new THREE.CylinderGeometry(0.069 * k, 0.057 * k, 0.09 * k, 20, 1, true), lbl(labelTex('YOGURT', '#FFFFFF', '#C2185B', (x) => { x.fillStyle = '#F7A1B5'; x.beginPath(); x.arc(128, 90, 60, 0, 7); x.fill(); x.fillStyle = '#E5484D'; x.beginPath(); x.arc(128, 90, 22, 0, 7); x.fill(); }))), 0, 0.07 * k); l.rotation.y = -Math.PI / 2; add(cyl(0.074 * k, 0.074 * k, 0.008 * k, '#F76AA8', 20), 0, 0.154 * k); break; }
    case 'chicken': { add(box(0.28 * k, 0.025 * k, 0.2 * k, '#FFFFFF'), 0, 0.012 * k); [[-0.04, -0.04, 0.3], [0.03, 0.045, -0.4]].forEach(([x, z, r]) => { const d = drumstick(k); d.position.set(x * k, 0.06 * k, z * k); d.rotation.y = r; g.add(d); }); break; }
    case 'fish': { add(box(0.34 * k, 0.025 * k, 0.16 * k, '#FFFFFF'), 0, 0.012 * k); const f = fishBody(k, '#7FA6C9'); f.position.y = 0.075 * k; g.add(f); add(box(0.06 * k, 0.01 * k, 0.05 * k, '#FFE36B'), 0.12 * k, 0.03 * k, 0.05 * k); break; }
    case 'sausages': { add(box(0.28 * k, 0.025 * k, 0.18 * k, '#FFFFFF'), 0, 0.012 * k); for (let i = 0; i < 3; i++) { const s0 = sausage(k); s0.position.set(0, 0.05 * k, (i - 1) * 0.055 * k); g.add(s0); } break; }
    case 'flour': case 'sugar': case 'rice': { const cfg = { flour: ['#F4EEE2', '#3E7BFA', 'FLOUR'], sugar: ['#FFFFFF', '#F76AA8', 'SUGAR'], rice: ['#F3E2C8', '#30A46C', 'RICE'] }[key as 'flour' | 'sugar' | 'rice']; add(packBox(0.17 * k, 0.24 * k, 0.1 * k, cfg[0], labelTex(cfg[2], cfg[0], cfg[1], (x) => { x.fillStyle = cfg[1]; x.fillRect(0, 0, 256, 34); x.fillStyle = key === 'rice' ? '#FFFFFF' : cfg[1]; for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse(70 + (i % 4) * 38, 80 + Math.floor(i / 4) * 28, key === 'rice' ? 12 : 9, key === 'rice' ? 5 : 9, 0.3, 0, 7); x.fill(); } })), 0, 0.12 * k); const top = add(box(0.17 * k, 0.03 * k, 0.05 * k, cfg[0]), 0, 0.255 * k); top.rotation.x = 0.2; break; }
    case 'salt': { add(cyl(0.05 * k, 0.055 * k, 0.15 * k, '#FFFFFF', 16), 0, 0.075 * k); const l = add(mesh(new THREE.CylinderGeometry(0.052 * k, 0.055 * k, 0.07 * k, 16, 1, true), lbl(labelTex('SALT', '#3E7BFA', '#FFFFFF'))), 0, 0.07 * k); l.rotation.y = -Math.PI / 2; add(lathe([[0, 0], [0.05 * k, 0], [0.045 * k, 0.03 * k], [0, 0.045 * k]], '#C9CED6', 16), 0, 0.15 * k); break; }
    case 'pasta': { add(packBox(0.22 * k, 0.12 * k, 0.07 * k, '#3E7BFA', labelTex('PASTA', '#3E7BFA', '#FFFFFF', (x) => { x.fillStyle = '#FFF6D0'; x.fillRect(30, 40, 196, 110); x.strokeStyle = '#E8B23A'; x.lineWidth = 10; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(50 + i * 30, 60); x.quadraticCurveTo(70 + i * 30, 95, 50 + i * 30, 130); x.stroke(); } })), 0, 0.06 * k); break; }
    case 'olive oil': add(bottle(k, '#6E9A2E', '#D9A43A', labelTex('OIL', '#F4EEE2', '#4A6B1E', (x) => { x.fillStyle = '#6E9A2E'; x.beginPath(); x.ellipse(128, 90, 34, 50, 0.3, 0, 7); x.fill(); }), 1.2)); break;
    case 'water': add(bottle(k, '#A9D8F2', '#3E7BFA', labelTex('WATER', '#3E7BFA', '#FFFFFF'), 1.1)); break;
    case 'lemonade': add(bottle(k, '#FFF3A6', '#30A46C', labelTex('LEMON', '#FFE36B', '#1A1A1A', (x) => { x.fillStyle = '#FFD200'; x.beginPath(); x.arc(128, 90, 52, 0, 7); x.fill(); x.strokeStyle = '#FFF6B0'; x.lineWidth = 6; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(128, 90); x.lineTo(128 + Math.cos(i) * 46, 90 + Math.sin(i) * 46); x.stroke(); } }))); break;
    case 'juice': { const t = labelTex('JUICE', '#FFFFFF', '#E8590C', (x) => { x.fillStyle = '#F5862D'; x.beginPath(); x.arc(128, 95, 62, 0, 7); x.fill(); x.fillStyle = '#3E9B4F'; x.beginPath(); x.ellipse(160, 36, 22, 10, -0.5, 0, 7); x.fill(); }); add(packBox(0.11 * k, 0.2 * k, 0.11 * k, '#F5862D', t), 0, 0.1 * k); const roof = add(mesh(new THREE.CylinderGeometry(0.001, 0.078 * k, 0.05 * k, 4, 1), toon('#F5862D')), 0, 0.225 * k); roof.rotation.y = Math.PI / 4; add(cyl(0.015 * k, 0.015 * k, 0.02 * k, '#FFFFFF', 8), 0.025 * k, 0.24 * k); break; }
    case 'chocolate': { add(box(0.24 * k, 0.03 * k, 0.12 * k, '#5A3417'), 0, 0.015 * k); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) add(box(0.045 * k, 0.012 * k, 0.045 * k, '#6E4220'), -0.03 * k + i * 0.055 * k, 0.036 * k, (j - 0.5) * 0.055 * k); add(packBox(0.1 * k, 0.04 * k, 0.13 * k, '#7C66DC', labelTex('CHOC', '#7C66DC', '#FFFFFF')), -0.075 * k, 0.02 * k); break; }
    case 'crisps': { const b = add(packBox(0.18 * k, 0.24 * k, 0.07 * k, '#FFC53D', labelTex('CRISPS', '#FFC53D', '#C2410C', (x) => { for (let i = 0; i < 5; i++) { x.fillStyle = '#F2B23A'; x.beginPath(); x.ellipse(60 + i * 34, 100 + (i % 2) * 20, 24, 16, i, 0, 7); x.fill(); x.strokeStyle = '#C98A1E'; x.lineWidth = 3; x.stroke(); } })), 0, 0.12 * k); b.scale.set(1, 1, 1); add(box(0.18 * k, 0.02 * k, 0.03 * k, '#E5484D'), 0, 0.25 * k); add(box(0.18 * k, 0.02 * k, 0.03 * k, '#E5484D'), 0, -0.005 * k); break; }
    case 'sweets': { const cs = ['#F76AA8', '#3E7BFA', '#FFC53D', '#30A46C', '#7C66DC']; for (let i = 0; i < 5; i++) { const w = new THREE.Group(); const b = sph(0.035 * k, cs[i], 12); b.scale.x = 1.3; w.add(b); [-1, 1].forEach((sd) => { const e = mesh(new THREE.ConeGeometry(0.03 * k, 0.04 * k, 6), toon(cs[i])); e.rotation.z = sd * Math.PI / 2; e.position.x = sd * 0.06 * k; w.add(e); }); w.position.set((i % 3 - 1) * 0.1 * k, 0.035 * k + (i > 2 ? 0.05 * k : 0), (i > 2 ? 0 : (i % 2 ? 0.05 : -0.05)) * k); w.rotation.y = i * 0.9; g.add(w); } break; }
    case 'icecream': { add(lathe([[0, 0], [0.055 * k, 0.17 * k], [0, 0.17 * k]], '#E0A85E', 14)); for (let i = 0; i < 3; i++) { const ln = add(mesh(new THREE.TorusGeometry((0.015 + i * 0.015) * k, 0.003 * k, 4, 14), toon('#B9803E')), 0, (0.05 + i * 0.04) * k); ln.rotation.x = Math.PI / 2; } add(sph(0.06 * k, '#F7A1B5', 14), 0, 0.2 * k); add(sph(0.052 * k, '#FFF3DA', 14), 0, 0.26 * k); add(sph(0.018 * k, '#C8102E', 8), 0, 0.31 * k); break; }
    case 'frozen pizza': { const t = labelTex('PIZZA', '#E5484D', '#FFFFFF'); const top = new THREE.CanvasTexture((() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d')!; x.fillStyle = '#9ED3F0'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#E8B46A'; x.beginPath(); x.arc(128, 128, 100, 0, 7); x.fill(); x.fillStyle = '#D9402E'; x.beginPath(); x.arc(128, 128, 84, 0, 7); x.fill(); x.fillStyle = '#FFD86B'; x.beginPath(); x.arc(128, 128, 72, 0, 7); x.fill(); x.fillStyle = '#B8322A'; [[90, 100], [160, 110], [120, 160], [150, 70], [80, 150]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 14, 0, 7); x.fill(); }); return cv; })()); top.colorSpace = THREE.SRGBColorSpace; const m0 = toon('#9ED3F0'); add(mesh(new THREE.BoxGeometry(0.26 * k, 0.04 * k, 0.26 * k), [m0, m0, lbl(top), m0, lbl(t), m0]), 0, 0.02 * k); break; }
    case 'peas': { add(packBox(0.18 * k, 0.22 * k, 0.06 * k, '#30A46C', labelTex('PEAS', '#30A46C', '#FFFFFF', (x) => { x.fillStyle = '#7ED957'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(70 + (i % 3) * 58, 50 + Math.floor(i / 3) * 44, 20, 0, 7); x.fill(); } x.fillStyle = '#DDF3FF'; x.fillRect(0, 0, 256, 18); })), 0, 0.11 * k); break; }
    // ---- кафе ----
    case 'cafe-cocoa': case 'cafe-tea': case 'cafe-latte': {
      const mug = key === 'cafe-tea' ? '#FFFFFF' : key === 'cafe-latte' ? '#E8DCC8' : '#E5484D';
      if (key === 'cafe-tea') { const sau = cyl(0.13 * k, 0.12 * k, 0.015 * k, '#FFFFFF', 20); sau.position.y = 0.008 * k; g.add(sau); }
      add(lathe([[0, 0], [0.07 * k, 0], [0.09 * k, 0.14 * k], [0.084 * k, 0.14 * k], [0.064 * k, 0.01 * k], [0, 0.01 * k]], mug, 20), 0, 0.015 * k);
      const h = add(mesh(new THREE.TorusGeometry(0.04 * k, 0.012 * k, 6, 14), toon(mug)), 0.095 * k, 0.09 * k); h.rotation.y = Math.PI / 2;
      add(cyl(0.083 * k, 0.083 * k, 0.006 * k, key === 'cafe-tea' ? '#C0703E' : key === 'cafe-latte' ? '#C8A77A' : '#5A3417', 18), 0, 0.14 * k);
      if (key === 'cafe-cocoa') { const cr = add(sph(0.07 * k, '#FFFFFF', 12), 0, 0.16 * k); cr.scale.y = 0.6; ['#FFB3D1', '#FFFFFF', '#FFE08A'].forEach((c0, i) => add(box(0.025 * k, 0.025 * k, 0.025 * k, c0), Math.cos(i * 2) * 0.04 * k, 0.19 * k, Math.sin(i * 2) * 0.04 * k)); }
      if (key === 'cafe-latte') { const ht = add(sph(0.03 * k, '#FFFFFF', 8), 0, 0.145 * k); ht.scale.set(1.2, 0.15, 1); }
      if (key === 'cafe-tea') { const tag = add(box(0.03 * k, 0.04 * k, 0.004 * k, '#FFC53D'), 0.1 * k, 0.1 * k); tag.rotation.z = 0.2; }
      break; }
    case 'cafe-shake': { add(lathe([[0, 0], [0.05 * k, 0], [0.065 * k, 0.24 * k], [0, 0.24 * k]], '#F7A1B5', 18)); const cr = add(sph(0.07 * k, '#FFFFFF', 12), 0, 0.26 * k); cr.scale.y = 0.7; add(sph(0.025 * k, '#C8102E', 8), 0, 0.31 * k); const st = add(cyl(0.008 * k, 0.008 * k, 0.2 * k, '#3E7BFA', 6), 0.03 * k, 0.3 * k); st.rotation.z = -0.25; break; }
    case 'cafe-choccake': { add(plate(k)); [['#5A3417', 0.06], ['#F3E2C8', 0.012], ['#5A3417', 0.06], ['#3B2210', 0.02]].reduce((y, [c0, h]) => { const sl = mesh(new THREE.CylinderGeometry(0.17 * k, 0.17 * k, (h as number) * k, 24, 1, false, 0, Math.PI / 3), toon(c0 as string)); sl.position.set(-0.04 * k, (y + (h as number) / 2) * k, -0.04 * k); g.add(sl); return y + (h as number); }, 0.015); add(sph(0.022 * k, '#C8102E', 8), 0.04 * k, 0.18 * k, 0.07 * k); break; }
    case 'cafe-strawcake': { add(cyl(0.17 * k, 0.17 * k, 0.12 * k, '#FFF3E8', 26), 0, 0.06 * k); add(cyl(0.175 * k, 0.175 * k, 0.03 * k, '#F7A1B5', 26), 0, 0.13 * k); for (let i = 0; i < 7; i++) { const a = i * 0.9; const s0 = lathe([[0, 0], [0.02 * k, 0.01 * k], [0.03 * k, 0.035 * k], [0, 0.055 * k]], '#E8303F', 10); s0.position.set(Math.cos(a) * 0.11 * k, 0.145 * k, Math.sin(a) * 0.11 * k); g.add(s0); } for (let i = 0; i < 12; i++) { const d = add(sph(0.022 * k, '#FFFFFF', 6), Math.cos(i * 0.52) * 0.17 * k, 0.03 * k, Math.sin(i * 0.52) * 0.17 * k); d.scale.y = 0.7; } break; }
    case 'cafe-cupcake': { add(lathe([[0, 0], [0.06 * k, 0], [0.08 * k, 0.09 * k], [0, 0.09 * k]], '#FFC53D', 12)); for (let i = 0; i < 3; i++) { const t = add(mesh(new THREE.TorusGeometry((0.065 - i * 0.02) * k, 0.03 * k, 8, 18), toon('#F7A1B5')), 0, (0.11 + i * 0.035) * k); t.rotation.x = Math.PI / 2; } add(sph(0.022 * k, '#C8102E', 8), 0, 0.21 * k); ['#3E7BFA', '#FFC53D', '#30A46C', '#FFFFFF'].forEach((c0, i) => add(box(0.02 * k, 0.006 * k, 0.006 * k, c0), Math.cos(i * 1.6) * 0.05 * k, 0.15 * k, Math.sin(i * 1.6) * 0.05 * k)); break; }
    case 'cafe-donut': { const d = add(mesh(new THREE.TorusGeometry(0.09 * k, 0.045 * k, 12, 24), toon('#E0A85E')), 0, 0.045 * k); d.rotation.x = Math.PI / 2; const ic = add(mesh(new THREE.TorusGeometry(0.09 * k, 0.046 * k, 12, 24, Math.PI * 2), toon('#F76AA8')), 0, 0.058 * k); ic.rotation.x = Math.PI / 2; ic.scale.z = 0.5; ['#FFFFFF', '#FFC53D', '#3E7BFA', '#30A46C', '#FFFFFF', '#E5484D'].forEach((c0, i) => { const sp = add(box(0.022 * k, 0.006 * k, 0.006 * k, c0), Math.cos(i * 1.05) * 0.09 * k, 0.085 * k, Math.sin(i * 1.05) * 0.09 * k); sp.rotation.y = i; }); break; }
    case 'cafe-cinnamon': { for (let i = 0; i < 3; i++) { const r0 = add(mesh(new THREE.TorusGeometry((0.03 + i * 0.035) * k, 0.03 * k, 8, 20), toon(i % 2 ? '#B8763A' : '#D9A066')), 0, 0.035 * k); r0.rotation.x = Math.PI / 2; } const ic = add(cyl(0.1 * k, 0.1 * k, 0.008 * k, '#FFF6E5', 18), 0, 0.07 * k); ic.scale.set(0.9, 1, 0.8); break; }
    case 'cafe-macarons': { add(box(0.28 * k, 0.04 * k, 0.12 * k, '#FFFFFF'), 0, 0.02 * k); ['#F7A1B5', '#B79CF0', '#8EDBA8', '#FFE08A'].forEach((c0, i) => { const x = -0.1 * k + i * 0.066 * k; const t1 = cyl(0.03 * k, 0.03 * k, 0.018 * k, c0, 14); t1.position.set(x, 0.055 * k, 0); g.add(t1); add(cyl(0.026 * k, 0.026 * k, 0.012 * k, '#FFFFFF', 14), x, 0.07 * k); const t2 = cyl(0.03 * k, 0.03 * k, 0.018 * k, c0, 14); t2.position.set(x, 0.085 * k, 0); g.add(t2); }); break; }
    case 'cafe-cookie': { const c0 = add(cyl(0.1 * k, 0.1 * k, 0.025 * k, '#D9A066', 18), 0, 0.0125 * k); c0.scale.z = 0.95; for (let i = 0; i < 7; i++) add(sph(0.014 * k, '#4A2C14', 6), Math.cos(i * 0.9) * 0.06 * k, 0.027 * k, Math.sin(i * 0.9) * 0.055 * k); break; }
    // ---- страви ----
    case 'dish:pancakes': { add(plate(k)); for (let i = 0; i < 4; i++) add(cyl(0.14 * k, 0.14 * k, 0.025 * k, i % 2 ? '#E8B46A' : '#DDA458', 24), 0, (0.025 + i * 0.026) * k); add(lathe([[0, 0], [0.12 * k, 0], [0.1 * k, 0.01 * k], [0, 0.012 * k]], '#B5651D', 20), 0, 0.12 * k); add(box(0.05 * k, 0.025 * k, 0.05 * k, '#FFE36B'), 0, 0.14 * k); break; }
    case 'dish:omelette': { add(plate(k)); const o = add(mesh(new THREE.SphereGeometry(0.13 * k, 20, 10, 0, Math.PI), toon('#FFD54A')), 0, 0.015 * k); o.rotation.x = -Math.PI / 2; o.scale.z = 0.35; for (let i = 0; i < 3; i++) add(box(0.02 * k, 0.005 * k, 0.012 * k, '#3E9B4F'), (i - 1) * 0.05 * k, 0.06 * k, -0.02 * k); break; }
    case 'dish:friedegg': { add(plate(k)); const w = add(sph(0.12 * k, '#FFFFFF', 18), 0, 0.016 * k); w.scale.set(1, 0.08, 0.85); add(sph(0.045 * k, '#FFB300', 14), 0.01 * k, 0.03 * k); break; }
    case 'dish:pizza': case 'dish:hotpizza': { add(plate(k, '#E3D2B8')); pizzaTop(k, 0.2 * k, g, 0.02 * k); break; }
    case 'dish:pasta': { add(plate(k)); for (let i = 0; i < 10; i++) { const t = add(mesh(new THREE.TorusGeometry((0.04 + (i % 3) * 0.025) * k, 0.008 * k, 5, 18), toon('#F2CF5B')), Math.cos(i * 2.3) * 0.02 * k, (0.025 + i * 0.006) * k, Math.sin(i * 2.3) * 0.02 * k); t.rotation.x = Math.PI / 2 + (i % 3) * 0.2; } const s0 = add(sph(0.06 * k, '#D9402E', 12), 0, 0.085 * k); s0.scale.y = 0.4; add(sph(0.012 * k, '#3E9B4F', 6), 0.01 * k, 0.1 * k); break; }
    case 'dish:chips': { add(plate(k)); for (let i = 0; i < 16; i++) { const f = add(box(0.018 * k, 0.018 * k, 0.12 * k, i % 3 ? '#F2C14E' : '#E5A93A'), Math.cos(i * 1.7) * 0.07 * k, (0.025 + (i % 4) * 0.012) * k, Math.sin(i * 1.7) * 0.05 * k); f.rotation.y = i * 0.8; } add(lathe([[0, 0], [0.04 * k, 0], [0.04 * k, 0.03 * k], [0, 0.03 * k]], '#D9402E', 12), 0.13 * k, 0.012 * k, 0.07 * k); break; }
    case 'dish:toastie': { add(plate(k)); add(box(0.16 * k, 0.025 * k, 0.16 * k, '#C68A4A'), 0, 0.025 * k); add(box(0.17 * k, 0.012 * k, 0.17 * k, '#FFD54A'), 0, 0.044 * k); const tp = add(box(0.16 * k, 0.025 * k, 0.16 * k, '#B8763A'), 0, 0.062 * k); tp.rotation.y = 0.15; for (let i = 0; i < 3; i++) add(box(0.14 * k, 0.003 * k, 0.012 * k, '#8A5427'), 0, 0.076 * k, (i - 1) * 0.04 * k); break; }
    case 'dish:grilledfish': { add(plate(k)); const f = fishBody(k, '#C99A5A'); f.position.y = 0.05 * k; g.add(f); for (let i = 0; i < 3; i++) add(box(0.01 * k, 0.004 * k, 0.08 * k, '#6B3E1E'), (-0.06 + i * 0.05) * k, 0.1 * k); const lm = add(mesh(new THREE.CylinderGeometry(0.04 * k, 0.04 * k, 0.015 * k, 16, 1, false, 0, Math.PI), toon('#FFE36B')), 0.14 * k, 0.03 * k, 0.08 * k); lm.rotation.z = Math.PI / 2; break; }
    case 'dish:chickenrice': { add(plate(k)); const r = add(sph(0.1 * k, '#FBF8F0', 14), -0.05 * k, 0.02 * k); r.scale.y = 0.45; const d = drumstick(k); d.position.set(0.07 * k, 0.05 * k, 0.03 * k); d.rotation.y = 0.6; g.add(d); for (let i = 0; i < 3; i++) add(sph(0.012 * k, '#3E9B4F', 6), (-0.08 + i * 0.03) * k, 0.07 * k, -0.02 * k); break; }
    case 'dish:sausagemash': { add(plate(k)); const ms = add(sph(0.09 * k, '#F6E7B8', 14), -0.06 * k, 0.02 * k); ms.scale.y = 0.55; for (let i = 0; i < 2; i++) { const s0 = sausage(k); s0.position.set(0.07 * k, 0.04 * k, (i - 0.5) * 0.06 * k); s0.rotation.y = 0.3; g.add(s0); } for (let i = 0; i < 8; i++) add(sph(0.013 * k, '#5DBB4A', 6), (-0.02 + (i % 4) * 0.025) * k, 0.025 * k, (0.1 + Math.floor(i / 4) * 0.025) * k); break; }
    case 'dish:fruitsalad': { add(lathe([[0, 0], [0.08 * k, 0], [0.16 * k, 0.08 * k], [0.15 * k, 0.085 * k], [0.07 * k, 0.015 * k], [0, 0.015 * k]], '#FFFFFF', 24)); const cs = ['#D93A3A', '#FFD84D', '#F5862D', '#E8303F', '#7BC86C', '#7C66DC']; for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 0.03 + (i % 3) * 0.03; add(i % 2 ? box(0.03 * k, 0.03 * k, 0.03 * k, cs[i % 6]) : sph(0.02 * k, cs[i % 6], 8), Math.cos(a) * r * k, (0.06 + (i % 2) * 0.015) * k, Math.sin(a) * r * k); } break; }
    case 'dish:mystery': { add(lathe([[0, 0], [0.08 * k, 0], [0.15 * k, 0.09 * k], [0.14 * k, 0.095 * k], [0.07 * k, 0.015 * k], [0, 0.015 * k]], '#7C66DC', 24)); add(cyl(0.13 * k, 0.13 * k, 0.01 * k, '#9ACD4C', 24), 0, 0.075 * k); for (let i = 0; i < 5; i++) add(sph((0.012 + (i % 2) * 0.008) * k, '#C8E87A', 8), Math.cos(i * 1.3) * 0.06 * k, 0.085 * k, Math.sin(i * 1.3) * 0.06 * k); break; }
    default: {
      if (dish) { add(plate(k)); const f = add(sph(0.12 * k, c, 14), 0, 0.03 * k); f.scale.y = 0.45; }
      else add(box(0.16 * k, 0.14 * k, 0.16 * k, c), 0, 0.07 * k);
    }
  }
  return g;
}


async function yardItem(id: string): Promise<THREE.Object3D | null> {
  if (id === 'yard-garden') { const g = new THREE.Group(); [-1.4, 0, 1.4].forEach((x, i) => { const b = box(1.1, 0.3, 2.4, '#8B5E34'); b.position.set(x, 0.15, 0); g.add(b); const soil = box(0.95, 0.05, 2.25, '#5A3E22'); soil.position.set(x, 0.31, 0); soil.name = `bed${i}`; g.add(soil); }); return g; }
  let g: THREE.Object3D | null = null;
      if (id === 'yard-bench') g = await model('city', 'bench', 2);
  if (id === 'yard-lamp') g = await model('city', 'streetlight', 1.2);
  if (id === 'yard-fire') g = await model('nature', 'campfire_stones', 1.4);
  if (id === 'yard-tent') g = await model('nature', 'tent_detailedOpen', 2.6);
  if (id === 'yard-tree') g = await model('nature', 'tree_palm', 3.6);
  if (id === 'yard-flowers') { const f = new THREE.Group(); const bed = box(2.4, 0.3, 1, '#8B5E34'); bed.position.y = 0.15; f.add(bed); for (let k = 0; k < 8; k++) { const fl = sph(0.14, ['#F76AA8', '#FFC53D', '#E5484D', '#B79CF0'][k % 4], 8); fl.position.set(-1 + (k % 4) * 0.66, 0.5, k < 4 ? -0.2 : 0.2); f.add(fl); } g = f; }
  if (id === 'yard-fenceall') { const f = new THREE.Group(); for (let k = 0; k < 2; k++) { const a = await model('sub', 'fence', 2); a.position.set(-1 + k * 2, 0, 0); f.add(a); const b = await model('sub', 'fence', 2); b.rotation.y = Math.PI / 2; b.position.set(-2, 0, 1 + k * 2); f.add(b); } return f; }
  if (id === 'yard-fence') { const f = new THREE.Group(); const n = id === 'yard-fence' ? 6 : 5; for (let side = 0; side < (id === 'yard-fence' ? 1 : 2); side++) { const s = new THREE.Group(); for (let k = 0; k < n; k++) { const p = box(0.18, 1, 0.12, '#FFFFFF'); p.position.set(-1.5 + k * 0.6, 0.5, 0); s.add(p); const tip = box(0.12, 0.12, 0.13, '#FFFFFF'); tip.rotation.z = Math.PI / 4; tip.position.set(-1.5 + k * 0.6, 1.0, 0); s.add(tip); } const r = box(0.6 * n + 0.2, 0.12, 0.08, '#D9CFBF'); r.position.set(-1.5 + 0.3 * (n - 1), 0.7, 0.07); s.add(r); const r2 = r.clone(); r2.position.y = 0.3; s.add(r2); if (side === 1) { s.rotation.y = -Math.PI / 2; s.position.set(-1.6, 0, 1.6); } f.add(s); } g = f; }
  if (id === 'yard-hedge') { const f = new THREE.Group(); for (let k = 0; k < 5; k++) { const h = box(0.8, 0.9, 0.7, k % 2 ? '#3E9B4F' : '#4FB062'); h.position.set(-1.6 + k * 0.8, 0.45, 0); f.add(h); const t = sph(0.3, '#5CC072', 8); t.position.set(-1.6 + k * 0.8, 0.95, 0); f.add(t); } g = f; }
  if (id === 'yard-path') { const f = new THREE.Group(); for (let k = 0; k < 4; k++) { const st = cyl(0.42, 0.45, 0.12, k % 2 ? '#B8B2A7' : '#CEC8BC', 10); st.position.set((k % 2 ? 0.25 : -0.25), 0.06, -1.5 + k * 1); f.add(st); } g = f; }
  if (id === 'yard-planters') { const f = new THREE.Group(); [-0.9, 0.9].forEach((x) => { const pot = box(1.1, 0.6, 0.7, '#C0703E'); pot.position.set(x, 0.3, 0); f.add(pot); for (let k = 0; k < 3; k++) { const fl = sph(0.2, ['#F76AA8', '#FFC53D', '#E5484D'][k], 8); fl.position.set(x - 0.3 + k * 0.3, 0.75, 0); f.add(fl); const lf = sph(0.16, '#4FB062', 6); lf.position.set(x - 0.3 + k * 0.3, 0.6, 0.15); f.add(lf); } }); g = f; }
  if (id === 'yard-tramp') { const f = new THREE.Group(); const mat = cyl(1.4, 1.4, 0.08, '#2B2B2B', 28); mat.position.y = 0.7; f.add(mat); const rim = mesh(new THREE.TorusGeometry(1.45, 0.12, 8, 32), toon('#3E7BFA')); rim.rotation.x = Math.PI / 2; rim.position.y = 0.72; f.add(rim); for (let k = 0; k < 4; k++) { const l = cyl(0.05, 0.05, 0.7, '#55606E'); const a = (k / 4) * Math.PI * 2; l.position.set(Math.sin(a) * 1.3, 0.35, Math.cos(a) * 1.3); f.add(l); } g = f; }
  if (id === 'yard-pool') { const f = new THREE.Group(); const b = box(4, 0.4, 2.6, '#FFFFFF'); b.position.y = 0.2; f.add(b); const w = mesh(new THREE.PlaneGeometry(3.6, 2.2), new THREE.MeshStandardMaterial({ color: '#58B9E8', roughness: 0.1 }), false); w.rotation.x = -Math.PI / 2; w.position.y = 0.41; f.add(w); const duck = sph(0.2, '#FFD84D', 10); duck.position.set(0.8, 0.5, 0.3); f.add(duck); g = f; }
  return g;
}


// ---- кімнати в домі: стіни з проходами, підлога й табличка для кожної кімнати ----
type Rect = { x0: number; x1: number; z0: number; z1: number };
function roomPlan(layout: number, W: number, D: number): { rects: Rect[]; walls: { a: [number, number]; b: [number, number]; gap: number | null }[] } {
  const L = -W / 2, R = W / 2, B = -D / 2, F = D / 2;
  if (layout === 1) return { rects: [{ x0: L, x1: 0, z0: B, z1: F }, { x0: 0, x1: R, z0: B, z1: F }], walls: [{ a: [0, B], b: [0, F], gap: D * 0.15 }] };
  if (layout === 2) return { rects: [{ x0: L, x1: R, z0: B, z1: 0 }, { x0: L, x1: R, z0: 0, z1: F }], walls: [{ a: [L, 0], b: [R, 0], gap: W * 0.22 }] };
  if (layout === 3) return { rects: [{ x0: L, x1: 0, z0: B, z1: 0 }, { x0: 0, x1: R, z0: B, z1: 0 }, { x0: L, x1: R, z0: 0, z1: F }], walls: [{ a: [L, 0], b: [0, 0], gap: -W / 4 }, { a: [0, 0], b: [R, 0], gap: W / 4 }, { a: [0, B], b: [0, 0], gap: null }] };
  if (layout === 4) return { rects: [{ x0: L, x1: 0, z0: B, z1: 0 }, { x0: 0, x1: R, z0: B, z1: 0 }, { x0: L, x1: 0, z0: 0, z1: F }, { x0: 0, x1: R, z0: 0, z1: F }], walls: [{ a: [L, 0], b: [0, 0], gap: -W / 4 }, { a: [0, 0], b: [R, 0], gap: W / 4 }, { a: [0, B], b: [0, 0], gap: -D / 4 }, { a: [0, 0], b: [0, F], gap: D / 4 }] };
  return { rects: [{ x0: L, x1: R, z0: B, z1: F }], walls: [] };
}
function roomFloorTex(type: string): THREE.Texture | null {
  if (type === 'living') return null;
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d')!;
  if (type === 'kitchen') { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#F4F1E8' : '#3C4A5C'; x.fillRect(i * 32, j * 32, 32, 32); } }
  else if (type === 'bathroom') { x.fillStyle = '#DDF0FA'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#A9D3EA'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); } }
  else if (type === 'bedroom') { x.fillStyle = '#D9CCF2'; x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 60; i++) { x.beginPath(); x.arc((i * 73) % 256, (i * 151) % 256, 3, 0, Math.PI * 2); x.fill(); } }
  else if (type === 'playroom') { const c = ['#FF8FB8', '#FFD36E', '#8EDBA8', '#8EC9F5', '#B79CF0']; for (let i = 0; i < 8; i++) { x.fillStyle = c[i % c.length]; x.fillRect(i * 32, 0, 32, 256); } }
  else if (type === 'study') { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#8B5E34' : '#7A5230'; x.fillRect(0, i * 32, 256, 32); } }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function buildRoomParts(g: THREE.Group, o: { x: number; z: number }, rooms: HomeRooms | undefined, W: number, D: number, cols: { x: number; z: number; r: number }[]) {
  const layout = rooms?.layout ?? 0; const plan = roomPlan(layout, W, D);
  const wallM = toon('#F4EEE2'); const trim = toon('#C9B79C');
  plan.walls.forEach(({ a, b, gap }) => {
    const horiz = a[1] === b[1]; const lo = horiz ? a[0] : a[1], hi = horiz ? b[0] : b[1];
    const parts: [number, number][] = gap === null ? [[lo, hi]] : [[lo, gap - 1.05], [gap + 1.05, hi]];
    parts.forEach(([p0, p1]) => {
      const len = p1 - p0; if (len < 0.1) return; const mid = (p0 + p1) / 2;
      const w = mesh(new THREE.BoxGeometry(horiz ? len : 0.22, 1.15, horiz ? 0.22 : len), wallM); w.position.set(horiz ? mid : a[0], 0.575, horiz ? a[1] : mid); g.add(w);
      const t = mesh(new THREE.BoxGeometry(horiz ? len + 0.04 : 0.3, 0.08, horiz ? 0.3 : len + 0.04), trim); t.position.set(horiz ? mid : a[0], 1.19, horiz ? a[1] : mid); g.add(t);
      for (let p = p0 + 0.2; p <= p1 - 0.15; p += 0.4) cols.push({ x: o.x + (horiz ? p : a[0]), z: o.z + (horiz ? a[1] : p), r: 0.15 });
    });
  });
  if (layout === 0) return;
  plan.rects.forEach((r, i) => {
    const type = rooms?.types?.[i] ?? 'living'; const rt = ROOM_TYPES.find((x) => x.id === type) ?? ROOM_TYPES[0];
    const tex = roomFloorTex(type);
    if (tex) { const w = r.x1 - r.x0, d = r.z1 - r.z0; tex.repeat.set(w / 3, d / 3); const f = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, d - 0.1), new THREE.MeshToonMaterial({ map: tex, gradientMap: toon('#fff').gradientMap })); f.rotation.x = -Math.PI / 2; f.position.set((r.x0 + r.x1) / 2, 0.016, (r.z0 + r.z1) / 2); f.receiveShadow = true; g.add(f); }
    const label = rt.en.charAt(0).toUpperCase() + rt.en.slice(1);
    const sg = sign(label, '#FFFFFF', '#1A1A1A', 2.2); const cx = (r.x0 + r.x1) / 2;
    if (r.z0 <= -D / 2 + 0.01) sg.position.set(cx, 3.05, -D / 2 + 0.3); else sg.position.set(cx, 1.65, r.z0 + 0.1);
    g.add(sg);
  });
}
// ---------- мініатюри речей для магазину: малюємо справжню 3D-модель у маленьку картинку ----------
let tR: THREE.WebGLRenderer | null = null; let tS: THREE.Scene; let tC: THREE.PerspectiveCamera;
const thumbCache = new Map<string, string>(); let tq: Promise<unknown> = Promise.resolve();
export function thumbFor(id: string): Promise<string> {
  const c = thumbCache.get(id); if (c) return Promise.resolve(c);
  const job = tq.then(() => renderThumb(id)).then((u) => { if (u) thumbCache.set(id, u); return u; });
  tq = job.catch(() => ''); return job.catch(() => '');
}
async function thumbObj(id: string): Promise<THREE.Object3D | null> {
  if (id.startsWith('dish:') || id.startsWith('cafe-') || PRODUCTS.some((x) => x.id === id)) return productObj(id, 1);
  const furOf = FUR.find((f) => f.id === id);
  if (furOf) return makeCat(furOf.color).root;
  if (id.startsWith('ride-')) { const g = makeRide(id); const glb: Record<string, string> = { 'ride-hatch': 'car_hatchback', 'ride-sedan': 'car_sedan', 'ride-wagon': 'car_stationwagon', 'ride-yellow': 'car_taxi', 'ride-police': 'car_police' }; if (glb[id]) { const m = await model('city', glb[id], 2.6); const b = new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3()); if (b.x > b.z) m.rotation.y = Math.PI / 2; g.add(m); } return g; }
  if (id.startsWith('pet-')) return makePet(id);
  if (id.startsWith('house-')) return model('sub', HOUSES[Number(id.split('-')[1])], 7);
  if (id.startsWith('wall-') || id.startsWith('floor-')) {
    const it = SHOP.find((x) => x.id === id); const c = it?.color ?? '#F3E7D3';
    const kind = id.split('-')[1]; const t = id.startsWith('wall-') ? wallpaperTex((['stripes', 'dots', 'checks', 'waves', 'stars', 'hearts', 'bricks'].includes(kind) ? kind : 'stripes') as 'stripes', '#FFFFFF', c) : wallpaperTex('checks', c, new THREE.Color(c).multiplyScalar(0.9).getStyle());
    t.repeat.set(1.5, 1.5); const pl = new THREE.Mesh(new THREE.BoxGeometry(1.6, id.startsWith('wall-') ? 1.6 : 0.1, id.startsWith('wall-') ? 0.1 : 1.6), new THREE.MeshBasicMaterial({ map: t })); if (!id.startsWith('wall-')) pl.rotation.x = 0.5; return pl;
  }
  if (id.startsWith('yard-')) return yardItem(id);
  if (id.startsWith('x-')) return codeItem(id);
  if (id.startsWith('ic-')) return iconMesh(id.slice(3));
  if (id.startsWith('find-')) { const g = findMesh(id.slice(5)); g.scale.setScalar(3); return g; }
  const it = SHOP.find((x) => x.id === id);
  const part = id.split('-')[0];
  const o: Outfit = { fur: 'fur-ginger' };
  if (it) (o as Record<string, string>)[it.sub] = id;
  else if (['hair', 'top', 'bottom', 'shoes', 'hold'].includes(part)) { (o as Record<string, string>)[part] = id; if (part === 'bottom' || part === 'shoes') o.top = 'top-none'; }
  else return null;
  const rig = makeCat(FUR[0].color); wear(rig, o);
  if (it?.sub === 'bag') rig.root.rotation.y = Math.PI * 0.8;
  if (part === 'hold') { rig.armR.rotation.x = -0.7; rig.armR.rotation.z = 0.25; }
  rig.root.updateMatrixWorld(true);
  return rig.root;
}
async function renderThumb(id: string) {
  if (!tR) {
    tR = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); tR.setSize(160, 160); tR.setPixelRatio(1); tR.outputColorSpace = THREE.SRGBColorSpace;
    tS = new THREE.Scene(); tS.add(new THREE.HemisphereLight('#FFFFFF', '#9BC97A', 1.6)); const d = new THREE.DirectionalLight('#FFF4DD', 2); d.position.set(3, 5, 4); tS.add(d);
    tC = new THREE.PerspectiveCamera(30, 1, 0.05, 200);
  }
  const obj = await thumbObj(id); if (!obj) return '';
  tS.add(obj); obj.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(obj); const c = b.getCenter(new THREE.Vector3()); const sz = b.getSize(new THREE.Vector3());
  const r = Math.max(sz.x, sz.y, sz.z) * 0.62; const dist = r / Math.tan((15 * Math.PI) / 180);
  tC.position.set(c.x + dist * 0.45, c.y + dist * 0.3, c.z + dist * 0.85); tC.lookAt(c); tC.updateProjectionMatrix();
  tR.render(tS, tC); const url = tR.domElement.toDataURL('image/png');
  tS.remove(obj); return url;
}

// ---------- сцена ----------
export type IslandEvents = { onPoseEnd?: () => void; onNear: (spot: Spot | null) => void; onFps?: (low: boolean) => void; onStar?: (id: string) => void; onClock?: (hour: number, rain: boolean) => void; onPlace?: (x: number, z: number) => void; onPick?: (i: number) => void; onPickup?: () => void; onProp?: (i: number) => void; onPut?: (x: number, y: number, z: number) => void; onFind?: (i: number, id: string) => void };
export const ROOM = { x: 400, z: 0, w: 14, d: 11 };
// що можна робити з предметом
export const USE: Record<string, string> = {
  sit: 'Sit down', sleep: 'Go to sleep', fridge: 'Open the fridge', cook: 'Cook something', tv: 'Watch TV', read: 'Read a book', music: 'Play some music',
  bath: 'Have a bath', shower: 'Have a shower', wash: 'Wash your hands', computer: 'Play a computer game', homework: 'Do your homework', coffee: 'Make hot chocolate',
  toast: 'Make toast', micro: 'Heat up some food', washer: 'Wash your clothes', plant: 'Water the plant', hug: 'Hug the teddy bear', mirror: 'Look in the mirror',
  wardrobe: 'Try on clothes', marsh: 'Roast marshmallows', swing: 'Swing', swim: 'Go for a swim', wish: 'Make a wish', lamp: 'Turn on the lamp',
  piano: 'Play the piano', paint: 'Paint a picture', aquarium: 'Feed the fish', drums: 'Play the drums', arcade: 'Play the arcade game', telescope: 'Look through the telescope',
  hoops: 'Shoot some hoops', sunbathe: 'Lie in the sun', sand: 'Build a sandcastle', picnic: 'Have a picnic', garden: 'Look after the garden', table: 'Sit and have a snack',
  fire: 'Warm up by the fireplace', snowman: 'Build a snowman', tree: 'Decorate the tree', toys: 'Play with the toys', sew: 'Use the sewing machine',
};
export function useKind(f: string): string | null {
  const X: Record<string, string> = { 'x-piano': 'piano', 'x-easel': 'paint', 'x-aquarium': 'aquarium', 'x-drums': 'drums', 'x-arcade': 'arcade', 'x-telescope': 'telescope', 'x-fireplace': 'fire', 'x-xmastree': 'tree', 'x-toybox': 'toys', 'x-sewing': 'sew' };
  if (X[f]) return X[f];
  if (/^(chair|stoolBar|loungeSofa|loungeChair|loungeDesign|bench|chairDesk)/.test(f)) return 'sit';
  if (/^bed(Single|Double|Bunk)/.test(f)) return 'sleep';
  if (/^kitchenFridge/.test(f)) return 'fridge';
  if (/^kitchenStove/.test(f)) return 'cook';
  if (/^television/.test(f)) return 'tv';
  if (/^(bookcase|books)/.test(f)) return 'read';
  if (/^(radio|speaker)/.test(f)) return 'music';
  if (f === 'bathtub') return 'bath';
  if (/^shower/.test(f)) return 'shower';
  if (/^(bathroomSink|kitchenSink)/.test(f)) return 'wash';
  if (/^(computerScreen|laptop)/.test(f)) return 'computer';
  if (/^desk/.test(f)) return 'homework';
  if (f === 'kitchenCoffeeMachine') return 'coffee';
  if (f === 'toaster') return 'toast';
  if (f === 'kitchenMicrowave') return 'micro';
  if (/^washer/.test(f)) return 'washer';
  if (f === 'pottedPlant') return 'plant';
  if (f === 'bear') return 'hug';
  if (f === 'bathroomMirror') return 'mirror';
  if (/^coatRack/.test(f)) return 'wardrobe';
  if (/^lamp/.test(f)) return 'lamp';
  return null;
}
export type UseMeta = { kind: string; x: number; z: number; y: number; rot: number; room: string; name?: string };
// назви предметів англійською: для табличок над речами і словничка
const NAMES: Record<string, string> = Object.fromEntries([...HOME_ITEMS.map((h) => [h.file, h.en]), ...CODE_FURN.map((c) => [c.f, c.en])]);
export const itemName = (f: string) => NAMES[f] ?? null;
let sparkT: THREE.CanvasTexture | null = null;
function sparkleTex() {
  if (sparkT) return sparkT; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d')!;
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,240,180,.8)'); gr.addColorStop(1, 'rgba(255,240,180,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(32, 2); x.lineTo(36, 28); x.lineTo(62, 32); x.lineTo(36, 36); x.lineTo(32, 62); x.lineTo(28, 36); x.lineTo(2, 32); x.lineTo(28, 28); x.closePath(); x.fill();
  sparkT = new THREE.CanvasTexture(cv); return sparkT;
}
const wordTexCache = new Map<string, THREE.CanvasTexture>();
function wordTag(text: string) {
  let t = wordTexCache.get(text);
  if (!t) {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 112; const x = cv.getContext('2d')!;
    x.font = '800 54px system-ui, sans-serif'; const w = Math.min(496, x.measureText(text).width + 56);
    x.fillStyle = '#1A1A1A'; x.beginPath(); x.roundRect(256 - w / 2, 8, w, 92, 30); x.fill();
    x.fillStyle = '#FFF6D0'; x.beginPath(); x.roundRect(256 - w / 2 + 5, 13, w - 10, 82, 26); x.fill();
    x.fillStyle = '#1A1A1A'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 56, 470);
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; wordTexCache.set(text, t);
  }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, depthWrite: false, transparent: true }));
  sp.scale.set(1.5, 0.33, 1); sp.renderOrder = 20; sp.visible = false; sp.userData.word = text; return sp;
}
export type Pose = { kind: 'sit' | 'sleep' | 'use' | 'swim' | 'swing' | 'ground'; x: number; z: number; y: number; rot: number };
// інтер'єри будівель: [файл меблів, x, z, поворот, на чому стоїть (індекс)]
type IItem = [string, number, number, number, number?];
type IDef = { id: string; job: string; title?: string; floor: [string, string]; wall: string; items: IItem[]; npc?: [string, string, number, number, string?]; spot: [number, number]; w?: number; d?: number; model?: string };
const BAR = (z = -2.6, n = 4): IItem[] => Array.from({ length: n }, (_, i) => ['kitchenBar', (i - (n - 1) / 2) * 1.03, z, 0] as IItem);
const FLOOR_PAT: Record<string, string> = { post: 'herring', cafe: 'checks', store: 'tiles', bakery: 'terracotta', boutique: 'marble', salon: 'checks', supermarket: 'tiles', tent: 'grass', school: 'planks', lighthouse: 'planks' };
export const INTERIORS: IDef[] = [
  { id: 'post', job: 'post', title: 'POST OFFICE', floor: ['#E9DCC3', '#DCCDB0'], wall: '#F7D9D6', npc: ['Postmaster Pepper', '#9AA3AE', 0, -3.7, 'hat-cap'], spot: [0, -1.3],
    items: [...BAR(), ['cardboardBoxClosed', -1.5, -2.6, 0.3, 0], ['cardboardBoxOpen', 1.5, -2.6, 0, 3], ['bookcaseClosedWide', 3.6, -4.95, 0], ['cardboardBoxClosed', 5, -2, 0.4], ['cardboardBoxClosed', 5.6, -1.4, 0], ['cardboardBoxClosed', 5, -2, 0.2, 8], ['pottedPlant', 6.2, 4.4, 0], ['rugRound', 0, 1.2, 0], ['chair', -5.6, -1, 1.57]] },
  { id: 'cafe', job: 'cafe', title: 'CAT CAFE', floor: ['#F7E1EA', '#EFD0DD'], wall: '#FFF1F6', npc: ['Chef Mia', '#F7F3EA', 0, -3.7, 'hat-chef'], spot: [0, -1.3],
    items: [...BAR(), ['kitchenCoffeeMachine', -0.5, -2.6, 0, 1], ['toaster', 0.6, -2.6, 0, 2], ['kitchenFridge', -3.4, -4.95, 0], ['kitchenCabinet', -2.3, -4.95, 0],
      ['tableRound', -3.6, 1.6, 0], ['chair', -4.7, 1.6, 1.57], ['chair', -2.5, 1.6, -1.57], ['tableRound', 1.4, 2.2, 0], ['chair', 0.3, 2.2, 1.57], ['chair', 2.5, 2.2, -1.57], ['tableRound', 4.8, 0, 0], ['chair', 4.8, 1.1, 3.14], ['chair', 4.8, -1.1, 0], ['pottedPlant', 6.2, -4.6, 0]] },
  { id: 'store', job: 'store', title: 'MURLY STORE', floor: ['#E7E2F7', '#DAD3F0'], wall: '#F3F0FF', npc: ['Mr Button', '#B79CF0', 0, -3.7, 'glasses-round'], spot: [0, -1.3],
    items: [...BAR(), ['bookcaseOpen', -5.8, -4.95, 0], ['bookcaseOpen', -4.8, -4.95, 0], ['bookcaseOpen', -3.8, -4.95, 0], ['cabinetTelevision', 3.4, -4.95, 0], ['televisionModern', 3.4, -4.95, 0, 7], ['speaker', 5.2, -4.95, 0], ['speaker', 1.8, -4.95, 0],
      ['cardboardBoxClosed', 5.2, 1.2, 0.3], ['cardboardBoxOpen', 5.8, 2, 0], ['rugRound', 0, 1.3, 0], ['lampRoundFloor', 6.2, -2.5, 0], ['loungeChair', -4.8, -1.2, 1.57]] },
  { id: 'bakery', job: 'bakery', title: 'BAKERY', floor: ['#F3E2C8', '#E8D3B2'], wall: '#FFF6E8', npc: ['Baker Bob', '#F4A340', 0, -3.7, 'hat-chef'], spot: [0, -1.3],
    items: [...BAR(), ['toaster', -1.5, -2.6, 0, 0], ['kitchenStove', -4.6, -4.8, 0], ['kitchenStove', -3.5, -4.8, 0], ['kitchenCabinet', -2.4, -4.8, 0], ['kitchenFridgeLarge', 4.6, -4.8, 0], ['kitchenCabinet', 3.4, -4.8, 0], ['kitchenCoffeeMachine', 3.4, -4.8, 0, 9],
      ['tableCloth', 3.2, 2.2, 0], ['chair', 2.1, 2.2, 1.57], ['chair', 4.3, 2.2, -1.57], ['pottedPlant', -5.6, 4.4, 0]] },
  { id: 'boutique', job: 'boutique', title: 'BOUTIQUE', floor: ['#DDF0E4', '#CCE7D6'], wall: '#F2FBF5', npc: ['Miss Silk', '#F7A8C8', 0, -3.7, 'hat-flower'], spot: [0, -1.3],
    items: [...BAR(-2.6, 2), ['coatRackStanding', -4.8, -4.6, 0], ['coatRackStanding', -3.6, -4.6, 0], ['coatRackStanding', -2.4, -4.6, 0], ['coatRackStanding', 3.4, -4.6, 0], ['coatRackStanding', 4.6, -4.6, 0], ['coatRackStanding', 5.4, 0.4, 0],
      ['loungeSofa', -2.4, 3.9, 3.14], ['rugRound', 1.5, 2.0, 0], ['bookcaseClosedWide', 1.8, -4.95, 0], ['pottedPlant', 6.2, -4.6, 0]] },
  { id: 'salon', job: 'salon', title: 'HAIR SALON', floor: ['#FBE3F0', '#F3CFE3'], wall: '#FFF4FA', npc: ['Stylist Stella', '#F7F3EA', 0, -3.7, 'bow-pink'], spot: [0, -1.3],
    items: [...BAR(-2.6, 2), ['bathroomCabinet', -5.2, -4.8, 0], ['bathroomMirror', -5.2, -4.95, 0, 2], ['chairModernCushion', -5.2, -3.6, Math.PI], ['bathroomCabinet', -3.2, -4.8, 0], ['bathroomMirror', -3.2, -4.95, 0, 5], ['chairModernCushion', -3.2, -3.6, Math.PI],
      ['bathroomCabinet', 3.2, -4.8, 0], ['bathroomMirror', 3.2, -4.95, 0, 8], ['chairModernCushion', 3.2, -3.6, Math.PI], ['bathroomSink', 5.4, -4.8, 0], ['loungeDesignSofa', -3, 3.9, Math.PI], ['tableCoffee', -3, 2.6, 0], ['rugRound', 1.8, 1.6, 0], ['lampRoundFloor', 6.2, 3.6, 0], ['pottedPlant', 6.2, -2.6, 0], ['pottedPlant', -6.2, 4.4, 0]] },
  { id: 'tent', job: 'campbook', title: 'CAMP MURLY', floor: ['#B7D98A', '#A6CC78'], wall: '#E9E2C3', spot: [3.6, 1.2],
    items: [['bedSingle', -3.4, -3.6, 0], ['bedSingle', -1.2, -3.6, 0], ['lampRoundFloor', 1.6, -4.8, 0], ['cardboardBoxOpen', 4.2, -4.4, 0.3], ['rugRound', -2.2, 0.4, 0], ['radio', 5.2, -2.2, -1.57], ['chair', 3.6, 0, 3.14]] },
  { id: 'school', job: 'school', title: 'MURLY SCHOOL', floor: ['#E7E2F7', '#DAD3F0'], wall: '#FFF8E1', npc: ['Miss Apple', '#F7F3EA', 0, -4.2, 'glasses-round'], spot: [0, -2.8],
    items: [['desk', -3.6, -0.6, 3.14], ['chair', -3.6, 0.3, 3.14], ['desk', -1.2, -0.6, 3.14], ['chair', -1.2, 0.3, 3.14], ['desk', 1.2, -0.6, 3.14], ['chair', 1.2, 0.3, 3.14], ['desk', 3.6, -0.6, 3.14], ['chair', 3.6, 0.3, 3.14],
      ['desk', -2.4, 2.4, 3.14], ['chair', -2.4, 3.3, 3.14], ['desk', 2.4, 2.4, 3.14], ['chair', 2.4, 3.3, 3.14], ['bookcaseOpen', 5.8, -4.95, 0], ['bookcaseOpen', 4.8, -4.95, 0], ['pottedPlant', -6.2, -4.6, 0], ['books', -3.6, -0.6, 0, 0], ['laptop', 3.6, -0.6, 3.14, 6]] },
  { id: 'supermarket', job: 'checkout', title: 'SUPERMARKET', floor: ['#F4F1E8', '#E6E2D6'], wall: '#FFFFFF', w: 20, d: 14, npc: ['Cashier Sam', '#8FE3C4', -3, 6.1, 'hat-cap'], spot: [-3, 3.9],
    items: [['kitchenBar', -3.5, 5.1, Math.PI], ['kitchenBar', -2.5, 5.1, Math.PI], ['cardboardBoxClosed', 8.5, 5.6, 0.3], ['cardboardBoxClosed', 8.9, 5, 0], ['pottedPlant', 9.3, -6.2, 0]] },
  { id: 'lighthouse', job: 'keeper', title: 'LIGHTHOUSE', floor: ['#E1E6EC', '#D3DAE2'], wall: '#FFFFFF', npc: ['Captain Ted', '#3A3A44', 0, -2, 'hat-beanie'], spot: [0, -0.7],
    items: [['desk', 3, -4.85, 0], ['radio', 3, -4.85, 0, 0], ['chair', 3, -3.8, 3.14], ['bedSingle', -4.8, -3.6, 0], ['bookcaseOpen', 5.6, -4.95, 0], ['x-telescope', -1.8, -4.2, 0], ['lampRoundFloor', -2.8, -4.9, 0], ['rugRound', 0, -1, 0], ['pottedPlant', 6.2, 4.4, 0]] },
];
// ---- будинки на вулицях: кожен свого розміру, з господарем і своїми меблями ----
const K = {
  kitchen: (x0: number, b: number): IItem[] => [['kitchenFridge', x0, b, 0], ['kitchenCabinet', x0 + 1.03, b, 0], ['kitchenStove', x0 + 2.06, b, 0], ['kitchenSink', x0 + 3.09, b, 0], ['kitchenCabinet', x0 + 4.12, b, 0]],
  dining: (x: number, z: number, n = 4): IItem[] => [['tableRound', x, z, 0], ['chair', x - 1.15, z, Math.PI / 2], ['chair', x + 1.15, z, -Math.PI / 2], ...(n > 2 ? [['chair', x, z - 1.15, 0], ['chair', x, z + 1.15, Math.PI]] as IItem[] : [])],
  living: (x: number, b: number, z: number): IItem[] => [['cabinetTelevision', x, b, 0], ['televisionModern', x, b, 0, -1], ['rugRounded', x, z - 0.3, 0], ['tableCoffee', x, z - 0.4, 0], ['loungeSofa', x, z + 0.9, Math.PI], ['lampRoundFloor', x + 1.8, z + 1, 0]],
  bed: (x: number, b: number, double = true): IItem[] => [[double ? 'bedDouble' : 'bedSingle', x, b + 1.4, 0], ['cabinetBed', x - (double ? 1.5 : 1.1), b + 0.2, 0], ['cabinetBedDrawer', x + (double ? 1.5 : 1.1), b + 0.2, 0], ['lampRoundTable', x - (double ? 1.5 : 1.1), b + 0.2, 0, -1]],
  study: (x: number, b: number): IItem[] => [['desk', x, b, 0], ['computerScreen', x, b, 0, -1], ['chairDesk', x, b + 0.9, Math.PI], ['bookcaseOpen', x + 1.6, b, 0]],
};
// '-1' у полі «на чому» = на попередньому предметі
function fixOn(list: IItem[]): IItem[] { return list.map((it, i) => (it[4] === -1 ? [it[0], it[1], it[2], it[3], i - 1] as IItem : it)); }
function houseDef(a: { id: string; model: string }, who: [string, string, string?], w: number, d: number, job: string, items: (W: number, D: number, b: number) => IItem[], floor: [string, string]): IDef {
  const b = -d / 2 + 0.55;
  return { id: `house-${a.id}`, job, floor, wall: '#F3E7D3', model: a.model, w, d, npc: [who[0], who[1], 0.6, 0, who[2]], spot: [0.6, 1.3], items: fixOn(items(w, d, b)) };
}
const HOUSE_DEFS: IDef[] = [
  houseDef(ADDRS[0], ['Grandma Rose', '#F7F3EA', 'glasses-round'], 11, 9, 'guest', (W, D, b) => [...K.kitchen(-W / 2 + 0.9, b), ...K.dining(-1.6, 0.6, 2), ...K.living(W / 2 - 2.4, b, 0.4), ['pottedPlant', W / 2 - 0.6, D / 2 - 0.7, 0], ['bear', -0.2, 0.6, 0, -1]], ['#D9B38C', '#CFA67C']),
  houseDef(ADDRS[1], ['Lily', '#F7A8C8', 'bow-pink'], 14, 11, 'visit', (W, D, b) => [...K.kitchen(-W / 2 + 0.9, b), ...K.dining(-3, 0.8), ...K.living(3.2, b, 0.5), ['bedBunk', W / 2 - 1.2, D / 2 - 2, Math.PI / 2], ['pottedPlant', -W / 2 + 0.6, -D / 2 + 3, 0]], ['#F3E2C8', '#E8D3B2']),
  houseDef(ADDRS[2], ['Captain Paws', '#3A3A44', 'hat-beanie'], 15, 11, 'visit', (W, D, b) => [['x-piano', -W / 2 + 2, b + 0.3, 0], ['x-drums', -W / 2 + 4.8, b + 0.7, 0], ['x-aquarium', 0.8, b + 0.2, 0], ['x-telescope', W / 2 - 1.2, b + 0.8, -0.5], ...K.living(3.6, b + 2.2, 2.2).slice(2), ['bookcaseOpen', W / 2 - 2.6, b, 0], ['rugRound', -2, 1.5, 0]], ['#C9D8E8', '#B8CADD']),
  houseDef(ADDRS[3], ['Grandma Whiskers', '#9AA3AE', 'glasses-round'], 12, 9, 'visit', (W, D, b) => [...K.kitchen(-W / 2 + 0.9, b), ...K.bed(W / 2 - 2.2, b), ['loungeChair', -1, 1.4, Math.PI * 0.8], ['pottedPlant', -2.2, 2.6, 0], ['pottedPlant', W / 2 - 0.6, D / 2 - 0.7, 0], ['rugRounded', -1, 0.8, 0]], ['#E9DCC3', '#DCCDB0']),
  houseDef(ADDRS[4], ['Tom', '#F4A340', 'hat-cap'], 14, 10, 'visit', (W, D, b) => [['x-arcade', -W / 2 + 1.2, b + 0.2, 0], ...K.study(-W / 2 + 3.2, b), ...K.living(2.6, b, 0.6), ['bedBunk', W / 2 - 1.1, D / 2 - 1.9, -Math.PI / 2], ['speaker', 0.3, b, 0], ['rugSquare', -2.6, 1.3, 0]], ['#DCE9F7', '#C9DCF0']),
  houseDef(ADDRS[5], ['Daisy', '#F7F3EA', 'hat-flower'], 16, 12, 'visit', (W, D, b) => [...K.kitchen(-W / 2 + 0.9, b), ...K.dining(-3.6, 1), ...K.living(3.4, b, 0.6), ['x-aquarium', W / 2 - 1.3, b + 0.2, 0], ['x-piano', -0.2, b + 0.3, 0], ['pottedPlant', W / 2 - 0.6, D / 2 - 0.7, 0], ['pottedPlant', -W / 2 + 0.6, D / 2 - 3.4, 0]], ['#F7E1EA', '#EFD0DD']),
  houseDef(ADDRS[6], ['Professor Meow', '#B79CF0', 'glasses-round'], 13, 10, 'visit', (W, D, b) => [['bookcaseOpen', -W / 2 + 1, b, 0], ['bookcaseOpen', -W / 2 + 2, b, 0], ['bookcaseClosedWide', -W / 2 + 3.4, b, 0], ...K.study(0.4, b), ['x-telescope', W / 2 - 1.2, b + 0.6, -0.4], ['x-easel', W / 2 - 1.4, 1.8, -Math.PI / 2], ['loungeChair', -2, 1.4, Math.PI * 0.8], ['rugRound', -1.2, 1, 0]], ['#E7E2F7', '#DAD3F0']),
  houseDef(ADDRS[7], ['Ruby', '#E5484D', 'hat-flower'], 12, 9, 'visit', (W, D, b) => [['coatRackStanding', -W / 2 + 1, b + 0.2, 0], ['coatRackStanding', -W / 2 + 2, b + 0.2, 0], ['x-easel', -W / 2 + 3.4, b + 0.5, 0], ...K.bed(W / 2 - 2, b, false), ['loungeSofa', -0.6, 1.6, Math.PI], ['tableCoffee', -0.6, 0.5, 0], ['pottedPlant', W / 2 - 0.6, D / 2 - 0.7, 0], ['rugRounded', -0.6, 0.8, 0]], ['#FFF1CC', '#FFE4A8']),
];

function wearHat(rig: Rig, item: string) {
  const cols = rig.fur.map((m) => m.color.clone());
  const slot = SHOP.find((x) => x.id === item)?.sub ?? 'hat';
  wear(rig, { fur: 'fur-ginger', [slot]: item } as Outfit); rig.fur.forEach((m, i) => m.color.copy(cols[i]));
}
const FK = 2.4;
// зірки, які можна знайти на острові
export const STARS: [number, number][] = [[-60, 20], [55, 30], [10, -55], [-35, -45], [62, -5], [-8, 48], [40, -40], [-58, -22], [25, 55], [-22, 2]];
const NPC_NAMES = ['Mr Fluff', 'Lily', 'Captain Paws', 'Grandma Whiskers', 'Tom', 'Daisy', 'Professor Meow', 'Ruby'];
export class IslandScene {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); cam: THREE.PerspectiveCamera;
  clock = new THREE.Clock(); raf = 0; disposed = false;
  hero: Rig; heroPos = new THREE.Vector3(0, 0, 8); heroRot = Math.PI; vel = new THREE.Vector3(); vy = 0; onGround = true;
  camYaw = Math.PI; camPitch = 0.42; camDist = 9;
  keys = new Set<string>(); joy = { x: 0, y: 0 }; run = false;
  colliders: { x: number; z: number; r: number }[] = [];
  spots: Spot[] = []; near: Spot | null = null;
  ride: THREE.Group | null = null; rideId: string | null = null;
  pet: THREE.Group | null = null; petPos = new THREE.Vector3(); petId: string | null = null;
  homeGroup = new THREE.Group(); yardGroup = new THREE.Group();
  skyDome!: THREE.Mesh; skyU!: { top: { value: THREE.Color }; mid: { value: THREE.Color }; bot: { value: THREE.Color } };
  marker: THREE.Group; markerOn = false; carry: THREE.Mesh;
  water: THREE.Mesh; npcs: { rig: Rig; home: THREE.Vector3; t: number; goal: THREE.Vector3 }[] = [];
  clouds: THREE.Group[] = []; tramp: THREE.Vector3 | null = null;
  ev: IslandEvents; el: HTMLElement; wob = { lean: 0, leanV: 0, sq: 1, sqV: 0 };
  ro: ResizeObserver;
  goal: THREE.Vector3 | null = null; goalRing: THREE.Mesh | null = null; danceT = 0;
  hemi!: THREE.HemisphereLight; cloudMat = new THREE.MeshToonMaterial({ color: '#FFFFFF' });
  dayP = 0.1; rain = 0; raining = false; weatherT = 70; rainObj: THREE.LineSegments | null = null;
  glows: THREE.Mesh[] = []; beam: THREE.Mesh | null = null; skyStars: THREE.Points | null = null; moon: THREE.Mesh | null = null;
  flies: { g: THREE.Group; c: THREE.Vector3; ph: number; glow: boolean }[] = []; birds: { g: THREE.Group; r: number; h: number; ph: number; v: number }[] = [];
  boats: { g: THREE.Group; r: number; ph: number; v: number }[] = []; lastHour = -1;
  inside = false; roomId: string | null = null; cur = { x: ROOM.x, z: ROOM.z }; sizes: Record<string, { w: number; d: number }> = {}; roomColsExtra: { room: string; x: number; z: number; r: number }[] = []; shelfPos: Record<string, { x: number; z: number }> = {}; curW = ROOM.w; curD = ROOM.d; origins: Record<string, { x: number; z: number }> = {}; roomCols: Record<string, { x: number; z: number; r: number }[]> = {}; keepers: Rig[] = [];
  outPos = new THREE.Vector3(); roomGroup = new THREE.Group(); roomItems = new THREE.Group(); roomCol: { x: number; z: number; r: number }[] = [];
  portrait = false; portraitShift = 1.2;
  focus: { x: number; y: number; z: number } | null = null;
  propsGroup = new THREE.Group(); propSeq = 0; heldObj: THREE.Object3D | null = null; heldId: string | null = null;
  async setProps(list: { f: string; x: number; y: number; z: number }[]) {
    const seq = ++this.propSeq; const objs = await Promise.all(list.map((p) => productObj(p.f, 0.45).catch(() => new THREE.Group())));
    if (seq !== this.propSeq) return; this.propsGroup.clear();
    objs.forEach((o, i) => { const p = list[i]; o.position.set(p.x, p.y, p.z); o.traverse((q) => { q.userData.prop = i; }); o.userData.prop = i; this.propsGroup.add(o); });
  }
  async setHeld(id: string | null) {
    if (this.heldObj) { this.hero.slots.held.remove(this.heldObj); this.heldObj = null; } this.heldId = id;
    if (!id) { this.hero.root.userData.holding = !!this.hero.slots.hand.children.length; return; }
    const o = await productObj(id, 0.36); if (this.heldId !== id) return; o.position.set(0, -0.05, 0.12); this.hero.slots.held.add(o); this.heldObj = o; this.hero.root.userData.holding = true;
  }
  surfaceAt(ray: THREE.Raycaster): THREE.Vector3 | null {
    const targets: THREE.Object3D[] = []; this.scene.children.forEach((c) => { if (c !== this.hero.root && c !== this.water && c.visible) targets.push(c); });
    const hits = ray.intersectObjects(targets, true);
    for (const h of hits) { if (h.object.userData.prop !== undefined) continue; const n = h.face?.normal.clone().transformDirection(h.object.matrixWorld); if (n && n.y > 0.7 && h.point.distanceTo(this.heroPos) < 7) return h.point.clone(); }
    return null;
  }
  pose: Pose | null = null; useMeta: Record<string, UseMeta> = {}; useN = 0; tags: THREE.Sprite[] = []; showNames = false; tagT = 0; bubbleObj: THREE.Sprite | null = null; bubbleT = 0; nameTag: THREE.Sprite | null = null;
  followers = new Set<number>(); npcDanceT: number[] = []; npcBubbles: (THREE.Sprite | null)[] = [];
  placing: string | null = null; decorate = false; roomList: RoomItem[] = []; roomSeq = 0;
  stars: { id: string; obj: THREE.Group }[] = []; got = new Set<string>();
  finds: { i: number; id: string; obj: THREE.Group; y: number }[] = []; findGroup = new THREE.Group();
  ray = new THREE.Raycaster(); ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  constructor(el: HTMLElement, ev: IslandEvents) {
    this.el = el; this.ev = ev;
    const low = /Android|iPhone|iPad/i.test(navigator.userAgent) && (navigator.hardwareConcurrency ?? 4) <= 4;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, low ? 1.5 : 2));
    this.renderer.shadowMap.enabled = false; // тіні вимкнені на прохання: темні плями на підлозі заважали
    this.renderer.toneMapping = THREE.NeutralToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(this.renderer.domElement);
    // м'яке світло оточення: моделі виглядають об'ємно й чисто, як у Sims
    { const pm = new THREE.PMREMGenerator(this.renderer); this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.45; }
    this.cam = new THREE.PerspectiveCamera(55, 1, 0.3, 600);
    this.scene.background = new THREE.Color('#9ED8F7');
    this.scene.fog = new THREE.Fog('#BFE6FA', 70, 220);
    // небо з градієнтом: насичене вгорі, світле біля горизонту
    this.skyU = { top: { value: new THREE.Color('#5DB7F0') }, mid: { value: new THREE.Color('#9ED8F7') }, bot: { value: new THREE.Color('#E8F6FF') } };
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 16), new THREE.ShaderMaterial({ uniforms: this.skyU, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying float vY; void main(){ float h = clamp(vY, -0.2, 1.0); vec3 c = h < 0.12 ? mix(bot, mid, smoothstep(-0.05, 0.12, h)) : mix(mid, top, smoothstep(0.12, 0.7, h)); gl_FragColor = vec4(c, 1.0); }' }));
    this.skyDome.renderOrder = -1; this.skyDome.frustumCulled = false; this.scene.add(this.skyDome);

    const hemi = new THREE.HemisphereLight('#E8F6FF', '#9BC97A', 1.25); this.scene.add(hemi); this.hemi = hemi; this.cloudMat.gradientMap = toon('#fff').gradientMap;
    const sun = new THREE.DirectionalLight('#FFF4DD', 2.3); sun.position.set(40, 60, 25); sun.castShadow = true;
    sun.shadow.mapSize.set(low ? 1024 : 4096, low ? 1024 : 4096); sun.shadow.radius = 3;
    const sc = sun.shadow.camera as THREE.OrthographicCamera; sc.left = -40; sc.right = 40; sc.top = 40; sc.bottom = -40; sc.far = 160; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target); this.sun = sun;

    this.buildGround();
    this.water = this.buildWater();
    this.hero = makeCat(FUR[0].color);
    this.scene.add(this.hero.root);
    this.carry = box(0.6, 0.45, 0.6, '#C8925A'); this.carry.visible = false; this.hero.body.add(this.carry); this.carry.position.set(0, 1.0, 0.55);
    const tape = box(0.62, 0.08, 0.2, '#F3D9B1'); tape.position.y = 0.2; this.carry.add(tape);
    this.marker = this.buildMarker();
    this.scene.add(this.homeGroup, this.yardGroup);
    void this.buildTown().then(() => { if (!low) this.scatterGrass(); });
    this.buildSky(); this.buildLife(); this.buildRoom();

    const resize = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; this.renderer.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); };
    this.ro = new ResizeObserver(resize); this.ro.observe(el); resize();
    window.addEventListener('keydown', this.kd); window.addEventListener('keyup', this.ku);
    const cv = this.renderer.domElement;
    cv.addEventListener('pointerdown', this.pd); window.addEventListener('pointermove', this.pm); window.addEventListener('pointerup', this.pu);
    cv.addEventListener('wheel', this.wh, { passive: true });
    this.loop();
  }
  sun: THREE.DirectionalLight;

  // ---- земля, пісок, дороги ----
  buildGround() {
    const R = 78;
    const g = new THREE.CircleGeometry(R, 96, 0, Math.PI * 2); g.rotateX(-Math.PI / 2);
    // шари землі: щоб не «пробивали» одне одного здалеку, задаємо їм порядок через polygonOffset
    // плоскі шари поверх трави: всі однаково «підняті» над травою, а між собою малюються по черзі (renderOrder), без боротьби глибин
    const layer = (m: THREE.Material, k: number) => { m.polygonOffset = true; m.polygonOffsetFactor = -4; m.polygonOffsetUnits = -4; m.depthWrite = false; m.userData.ord = k; return m; };
    const sandM = toon('#F3DFA7'); sandM.polygonOffset = true; sandM.polygonOffsetFactor = sandM.polygonOffsetUnits = 8; const sand = mesh(g, sandM, false); sand.position.y = -0.05; this.scene.add(sand);
    // кільця замість «віяла» трикутників: інакше пагорби на краю нахиляють довгі трикутники і трава вилазить на дороги
    const gg = new THREE.RingGeometry(0, 68, 128, 34); gg.rotateX(-Math.PI / 2);
    const pos = gg.attributes.position as THREE.BufferAttribute;
    // трава з легкими пагорбами по краях
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); const d = Math.hypot(x, z); pos.setY(i, d > 55 ? Math.sin(x * 0.2) * Math.cos(z * 0.17) * 0.6 * ((d - 55) / 13) : 0); }
    gg.computeVertexNormals();
    const grass = mesh(gg, toon('#8BCB62'), false); this.scene.add(grass);
    // дороги: хрест і кільце
    const road = layer(toon('#5E6470'), 3); const line = layer(toon('#FFFFFF'), 4); const walkM = layer(new THREE.MeshToonMaterial({ map: (() => { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const x = cv.getContext('2d')!; x.fillStyle = '#DAD3C3'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#C9C1AF'; for (let i = 0; i <= 4; i++) { x.fillRect(0, i * 32 - 1, 128, 3); x.fillRect(i * 32 - 1, 0, 3, 128); } const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })(), gradientMap: toon('#fff').gradientMap }), 2);
    const flat = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, rot = 0) => { const p0 = mesh(geo, m, false); p0.rotation.x = -Math.PI / 2; p0.rotation.z = rot; p0.position.set(x, y, z); p0.receiveShadow = true; p0.renderOrder = (m.userData.ord as number) ?? 0; this.scene.add(p0); return p0; };
    const strip = (w: number, l: number, rot = 0) => {
      flat(new THREE.PlaneGeometry(w, l), road, 0, 0.02, 0, rot);
      // тротуари з плиткою по обидва боки
      [-1, 1].forEach((sd) => { const ox = rot ? 0 : sd * (w / 2 + 0.7), oz = rot ? sd * (w / 2 + 0.7) : 0; const wg = new THREE.PlaneGeometry(1.4, l); const uv = wg.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1, uv.getY(i) * l / 1.4); flat(wg, walkM, ox, 0.02, oz, rot); });
      // білі краї й пунктир посередині
      [-1, 1].forEach((sd) => flat(new THREE.PlaneGeometry(0.14, l), line, rot ? 0 : sd * (w / 2 - 0.25), 0.025, rot ? sd * (w / 2 - 0.25) : 0, rot));
      const n = Math.floor(l / 3);
      for (let i = 0; i < n; i++) { const t = -l / 2 + 1.5 + i * 3; if (Math.abs(t) < 10.5) continue; flat(new THREE.PlaneGeometry(0.25, 1.4), line, rot ? t : 0, 0.03, rot ? 0 : t, rot); }
    };
    strip(6, 110); strip(6, 110, Math.PI / 2);
    flat(new THREE.RingGeometry(30, 35, 96), road, 0, 0.02, 0);
    [30.15, 34.85].forEach((rr) => flat(new THREE.RingGeometry(rr - 0.07, rr + 0.07, 96), line, 0, 0.025, 0));
    // площа з фонтаном
    // мощена площа з бордюром
    const pcv = document.createElement('canvas'); pcv.width = 256; pcv.height = 256; { const x = pcv.getContext('2d')!; x.fillStyle = '#EADFC8'; x.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 3 === 0 ? '#E0D2B4' : (r * c) % 4 === 1 ? '#F2E8D4' : '#EADFC8'; x.fillRect(c * 32 + 2 + (r % 2) * 16, r * 32 + 2, 28, 28); } }
    const ptx = new THREE.CanvasTexture(pcv); ptx.wrapS = ptx.wrapT = THREE.RepeatWrapping; ptx.repeat.set(4, 4); ptx.colorSpace = THREE.SRGBColorSpace;
    flat(new THREE.CircleGeometry(9.6, 64), layer(new THREE.MeshToonMaterial({ map: ptx, gradientMap: toon('#fff').gradientMap }), 5), 0, 0.02, 0);
    const curb = mesh(new THREE.TorusGeometry(9.6, 0.14, 6, 96), toon('#CFC3A8')); curb.rotation.x = -Math.PI / 2; curb.scale.z = 0.6; curb.position.y = 0.03; this.scene.add(curb);
    const basin = cyl(3.2, 3.4, 0.7, '#D8CBB0', 32); basin.position.y = 0.35; this.scene.add(basin);
    const pool = mesh(new THREE.CircleGeometry(2.9, 32), new THREE.MeshStandardMaterial({ color: '#58B9E8', roughness: 0.15, metalness: 0.1 }), false); pool.rotation.x = -Math.PI / 2; pool.position.y = 0.68; this.scene.add(pool);
    const col = cyl(0.35, 0.5, 2, '#D8CBB0'); col.position.y = 1.4; this.scene.add(col);
    const top = cyl(1.1, 0.4, 0.3, '#D8CBB0', 24); top.position.y = 2.4; this.scene.add(top);
    const fishy = makeCat('#F4A340', 0.7); fishy.root.position.y = 2.55; fishy.armL.rotation.z = -2.6; fishy.armR.rotation.z = 2.6; this.scene.add(fishy.root);
    this.colliders.push({ x: 0, z: 0, r: 3.6 });
  }
  // кущики трави й дрібні квіти: оминаємо дороги, площу і будинки
  scatterGrass() {
    const ok = (x: number, z: number) => {
      const r = Math.hypot(x, z);
      if (r > 54 || r < 10.5) return false;
      if (Math.abs(x) < 4.8 || Math.abs(z) < 4.8) return false;
      if (r > 29 && r < 36) return false; if (r < 11.5) return false;
      for (const c of this.colliders) if (Math.hypot(x - c.x, z - c.z) < c.r + 1.5) return false;
      return true;
    };
    let seed = 7; const rnd = () => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return seed / 4294967296; };
    const blade = new THREE.ConeGeometry(0.06, 0.42, 3); blade.translate(0, 0.21, 0);
    const parts: THREE.BufferGeometry[] = [];
    [[0, 0, 0], [0.08, 0.3, 0.05], [-0.07, -0.35, -0.04], [0.02, 0.15, -0.09]].forEach(([dx, tilt, dz]) => { const b = blade.clone(); b.rotateZ(tilt); b.translate(dx, 0, dz); parts.push(b); });
    // ручне злиття геометрій (без додаткових імпортів)
    const merged = new THREE.BufferGeometry(); const posArr: number[] = []; const norArr: number[] = [];
    parts.forEach((pg) => { const ng = pg.toNonIndexed(); ng.computeVertexNormals(); posArr.push(...(ng.attributes.position.array as Float32Array)); norArr.push(...(ng.attributes.normal.array as Float32Array)); });
    merged.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3)); merged.setAttribute('normal', new THREE.Float32BufferAttribute(norArr, 3));
    const N = 2600; const grass = new THREE.InstancedMesh(merged, toon('#FFFFFF'), N); grass.receiveShadow = true;
    const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const sc = new THREE.Vector3(); const pos = new THREE.Vector3(); const col = new THREE.Color();
    const greens = ['#6FB84A', '#7CC456', '#5DA83E', '#8BCB62', '#69B04B'];
    let n = 0;
    for (let tries = 0; tries < N * 4 && n < N; tries++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 54; const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!ok(x, z)) continue;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * 6.28); const k = 0.7 + rnd() * 0.8; sc.set(k, k * (0.8 + rnd() * 0.6), k); pos.set(x, 0, z);
      m.compose(pos, q, sc); grass.setMatrixAt(n, m); grass.setColorAt(n, col.set(greens[n % greens.length])); n++;
    }
    grass.count = n; grass.instanceMatrix.needsUpdate = true; if (grass.instanceColor) grass.instanceColor.needsUpdate = true; this.scene.add(grass);
    // квіти: кругла голівка на тонкому стеблі
    const flowerG = new THREE.SphereGeometry(0.09, 8, 6); flowerG.scale(1, 0.7, 1); flowerG.translate(0, 0.34, 0);
    const stemG = new THREE.CylinderGeometry(0.012, 0.012, 0.32, 4); stemG.translate(0, 0.16, 0);
    const F = 420; const heads = new THREE.InstancedMesh(flowerG, toon('#FFFFFF'), F); const stems = new THREE.InstancedMesh(stemG, toon('#4E9A3E'), F);
    const fc = ['#FFFFFF', '#FFD84D', '#F76AA8', '#B79CF0', '#FF8A5C'];
    let f = 0;
    for (let tries = 0; tries < F * 6 && f < F; tries++) {
      // квіти купками
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 54; const cx = Math.cos(a) * r, cz = Math.sin(a) * r; const cc = fc[Math.floor(rnd() * fc.length)];
      for (let j = 0; j < 6 && f < F; j++) { const x = cx + (rnd() - 0.5) * 1.6, z = cz + (rnd() - 0.5) * 1.6; if (!ok(x, z)) continue; const k = 0.8 + rnd() * 0.5; m.compose(pos.set(x, 0, z), q.identity(), sc.set(k, k, k)); heads.setMatrixAt(f, m); stems.setMatrixAt(f, m); heads.setColorAt(f, col.set(cc)); f++; }
    }
    heads.count = f; stems.count = f; heads.instanceMatrix.needsUpdate = true; stems.instanceMatrix.needsUpdate = true; if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
    this.scene.add(heads, stems);
  }
  buildWater(): THREE.Mesh {
    const g = new THREE.PlaneGeometry(600, 600, 120, 120); g.rotateX(-Math.PI / 2);
    const m = new THREE.MeshStandardMaterial({ color: '#3FB4E6', roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.92, flatShading: true });
    const w = new THREE.Mesh(g, m); w.position.y = -0.25; w.receiveShadow = true; this.scene.add(w);
    const foam = mesh(new THREE.RingGeometry(77.5, 80, 96), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.55 }), false); foam.rotation.x = -Math.PI / 2; foam.position.y = -0.12; this.scene.add(foam);
    return w;
  }
  buildMarker() {
    const g = new THREE.Group();
    const ring = mesh(new THREE.TorusGeometry(1.4, 0.12, 8, 36), toon('#FFC53D', 0.6), false); ring.rotation.x = Math.PI / 2; ring.position.y = 0.15; g.add(ring);
    const arr = mesh(new THREE.ConeGeometry(0.45, 0.8, 4), toon('#FFC53D', 0.6), false); arr.rotation.x = Math.PI; arr.position.y = 4.2; arr.name = 'arrow'; g.add(arr);
    g.visible = false; this.scene.add(g); return g;
  }

  async buildTown() {
    const add = async (p: string, name: string, x: number, z: number, size: number, rot = 0, col = 0) => {
      const m = await model(p, name, size); m.position.set(x, 0, z); m.rotation.y = rot; this.scene.add(m);
      if (col) this.colliders.push({ x, z, r: col });
      return m;
    };
    // громадські будівлі
    const pub: [string, number, number, number, string, string, string][] = [
      ['building_A', -18, -16, 0, 'POST OFFICE', '#E5484D', 'post'],
      ['building_C', 18, -16, 0, 'CAT CAFE', '#F76AA8', 'cafe'],
      ['building_B', 18, 16, Math.PI, 'MURLY STORE', '#7C66DC', 'store'],
    ];
    for (const [file, x, z, rot, label, bg, id] of pub) {
      const m = await add('city', file, x, z, 9, rot, 5.2);
      const h = new THREE.Box3().setFromObject(m).max.y;
      const s = sign(label, bg, '#FFFFFF', 6); s.position.set(x, h + 1.4, z); this.scene.add(s);
      const dz = z + (rot ? -5.6 : 5.6);
      this.spots.push({ id: `enter-${id}`, x, z: dz, r: 2.6, label });
      const mat = mesh(new THREE.CircleGeometry(1.3, 24), toon(bg), false); mat.rotation.x = -Math.PI / 2; mat.position.set(x, 0.04, dz); this.scene.add(mat);
    }
    // пекарня і бутик
    for (const [id, file] of [['bakery', 'building_D'], ['boutique', 'building_E'], ['school', 'building_F'], ['salon', 'building_H']] as const) {
      const P = PLACES[id]; const m = await add('city', file, P.x, P.z, 9, 0, 5.2);
      const h = new THREE.Box3().setFromObject(m).max.y;
      const sg = sign(P.label, P.color, '#FFFFFF', 6); sg.position.set(P.x, h + 1.4, P.z); this.scene.add(sg);
      this.spots.push({ id: `enter-${id}`, x: P.x, z: P.z + 5.6, r: 2.6, label: P.label });
      const mat = mesh(new THREE.CircleGeometry(1.3, 24), toon(P.color), false); mat.rotation.x = -Math.PI / 2; mat.position.set(P.x, 0.04, P.z + 5.6); this.scene.add(mat);
    }
    this.buildBakeryDeco(PLACES.bakery.x, PLACES.bakery.z + 4.4);
    { const P = PLACES.supermarket; const m = await add('city', 'building_G', P.x, P.z, 10, Math.PI, 5.6); const h = new THREE.Box3().setFromObject(m).max.y;
      const sg = sign(P.label, P.color, '#FFFFFF', 6.5); sg.position.set(P.x, h + 1.4, P.z); this.scene.add(sg);
      this.spots.push({ id: 'enter-supermarket', x: P.x, z: P.z - 5.9, r: 2.6, label: P.label });
      const mat = mesh(new THREE.CircleGeometry(1.3, 24), toon(P.color), false); mat.rotation.x = -Math.PI / 2; mat.position.set(P.x, 0.04, P.z - 5.9); this.scene.add(mat);
      for (let i = 0; i < 3; i++) { const cart = box(0.8, 0.6, 1.1, '#B8C2CC'); cart.position.set(P.x + 3 + i * 0.3, 0.6, P.z - 6.5 + i * 0.2); this.scene.add(cart); } }

    // стоянка таксі
    { const T = PLACES.taxi; const pole = cyl(0.08, 0.08, 3, '#55606E'); pole.position.set(T.x + 1.6, 1.5, T.z); this.scene.add(pole);
      const sg = sign('TAXI', '#FFC53D', '#1A1A1A', 2.6); sg.position.set(T.x + 1.6, 3.4, T.z); this.scene.add(sg);
      const car = makeRide('ride-taxi'); car.children.slice(-1)[0].visible = false; car.position.set(T.x - 1.2, 0, T.z - 1); car.rotation.y = Math.PI / 2; this.scene.add(car);
      this.colliders.push({ x: T.x - 1.2, z: T.z - 1, r: 1.3 });
      this.spots.push({ id: 'taxi', x: T.x + 0.4, z: T.z + 1.8, r: 2.4, label: 'TAXI' }); }
    this.buildPier();
    this.buildIceCream(); this.buildBoard(); this.buildCampsite(48, 18); this.buildFun();
    this.mural('MURLY ISLAND', ['#F76AA8', '#FFC53D', '#3E7BFA', '#30A46C'], -6, 24); this.mural('BE KIND', ['#7C66DC', '#F5862D', '#E5484D'], 24, -50); this.mural('HELLO!', ['#30A46C', '#3E7BFA', '#FFC53D'], -48, -32);
    // фруктовий ринок: власний ларьок
    this.buildStall(-18, 16); this.spots.push({ id: 'market', x: -18, z: 11.5, r: 2.6, label: 'FRUIT MARKET' });
    // будинки для доставки з номерами
    for (const a of ADDRS) {
      await add('sub', a.model, a.x, a.z, 7.5, a.rot, 4.2);
      const fx = a.x + Math.sin(a.rot) * 5, fz = a.z + Math.cos(a.rot) * 5;
      const post = cyl(0.08, 0.08, 1.2, '#6B4F2A'); post.position.set(fx + 1.4, 0.6, fz); this.scene.add(post);
      const mb = box(0.5, 0.4, 0.7, '#3E7BFA'); mb.position.set(fx + 1.4, 1.35, fz); this.scene.add(mb);
      const s = sign(`No ${a.no}`, '#FFFFFF', '#1A1A1A', 1.8); s.position.set(fx + 1.4, 2.2, fz); this.scene.add(s);
      this.spots.push({ id: `door-${a.id}`, x: fx, z: fz, r: 2.4, label: `${a.no} ${a.street}` });
    }
    // таблички вулиць
    const street = (t: string, x: number, z: number) => { const p = cyl(0.07, 0.07, 2.6, '#55606E'); p.position.set(x, 1.3, z); this.scene.add(p); const s = sign(t, '#30A46C', '#FFFFFF', 3.4); s.position.set(x, 3, z); this.scene.add(s); };
    street('Sunny Street', -34, 4); street('Oak Street', 12, 30); street('Beach Road', 40, -4);
    // дитячий майданчик і великий дуб (орієнтири з адрес)
    const oak = await add('nature', 'tree_oak', -46, -14, 6, 0, 1.2); oak.scale.setScalar(1.3);
    this.buildPlayground(-30, 10);
    this.buildLighthouse(56, -42);
    // дерева, кущі, квіти
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const free = (x: number, z: number) => this.colliders.every((c) => Math.hypot(c.x - x, c.z - z) > c.r + 2.5) && Math.abs(x) > 5 && Math.abs(z) > 5 && Math.abs(Math.hypot(x, z) - 32.5) > 4.5 && Math.hypot(x - HOME.x, z - HOME.z) > 12;
    const trees = ['tree_default', 'tree_fat', 'tree_pineRoundA', 'tree_small', 'tree_oak'];
    let n = 0;
    for (let i = 0; i < 400 && n < 70; i++) {
      const a = Math.random() * Math.PI * 2, d = rnd(12, 62); const x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (!free(x, z)) continue;
      n++;
      void add('nature', trees[n % trees.length], x, z, rnd(2.6, 4.2), rnd(0, 6), 0.7);
    }
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2 + rnd(-0.05, 0.05); const d = rnd(70, 74); void add('nature', 'tree_palm', Math.cos(a) * d, Math.sin(a) * d, rnd(3, 4.5), rnd(0, 6), 0.5); }
    const flowers = ['flower_redA', 'flower_yellowA', 'flower_purpleA', 'plant_bush', 'mushroom_red', 'rock_largeA'];
    for (let i = 0; i < 90; i++) { const a = Math.random() * Math.PI * 2, d = rnd(10, 64); const x = Math.cos(a) * d, z = Math.sin(a) * d; if (free(x, z)) void add('nature', flowers[i % flowers.length], x, z, rnd(0.6, 1.4), rnd(0, 6)); }
    // машини, лавки, ліхтарі
    for (const [x, z, r] of [[-3, -24, 0], [3, 22, Math.PI], [-26, 2.6, Math.PI / 2]] as const) void add('city', ['car_taxi', 'car_sedan', 'car_hatchback'][Math.abs(x) % 3], x, z, 2.6, r, 1.3);
    for (const [x, z] of [[-6, -9], [6, -9], [-6, 9], [6, 9], [-20, -24], [20, -24], [-22, 22], [24, 22], [-36, 0], [36, 0], [0, -40], [0, 40]]) void add('city', 'streetlight', x, z, 1.2, 0, 0.3).then((m) => { const h = new THREE.Box3().setFromObject(m).max.y; this.glow(x, h - 0.15, z, 0.35); });
    for (const [x, z, r] of [[-9.5, 0, Math.PI / 2], [9.5, 0, -Math.PI / 2]]) { void add('city', 'bench', x, z, 2, r, 0.8); this.addUse('sit', x, z, 0.45, r, 'out', 1.4); }
    this.addUse('wish', 0, 4.4, 0, Math.PI, 'out', 1.4);
    // хмари
    for (let i = 0; i < 14; i++) {
      const c = new THREE.Group();
      for (let k = 0; k < 5; k++) { const s = mesh(new THREE.SphereGeometry(rnd(2.5, 4.5), 14, 10), this.cloudMat, false); s.position.set(k * 3 - 6, rnd(-0.6, 1), rnd(-1.5, 1.5)); c.add(s); }
      const a = rnd(0, Math.PI * 2), rr = rnd(175, 240); c.position.set(Math.cos(a) * rr, rnd(30, 52), Math.sin(a) * rr); c.userData.v = rnd(0.6, 1.4); c.userData.a = a; c.userData.rr = rr; c.userData.cloud = true; this.scene.add(c); this.clouds.push(c);
    }
    // жителі-котики
    const cols = ['#9AA3AE', '#F7F3EA', '#3A3A44', '#F4A340', '#B79CF0', '#8FE3C4'];
    for (let i = 0; i < 8; i++) {
      const rig = makeCat(cols[i % cols.length], 0.85);
      const home = new THREE.Vector3(rnd(-25, 25), 0, rnd(-25, 25));
      rig.root.position.copy(home); this.scene.add(rig.root);
      this.npcs.push({ rig, home, t: rnd(0, 4), goal: home.clone() });
    }
    // зірки для збирання
    STARS.forEach(([x, z], i) => {
      const g = new THREE.Group();
      const shape = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2; const r = k % 2 ? 0.22 : 0.5; k ? shape.lineTo(Math.cos(a) * r, Math.sin(a) * r) : shape.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      const m = mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.15, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }), toon('#FFC53D', 0.5)); m.position.z = -0.07; g.add(m);
      g.position.set(x, 1, z); g.visible = !this.got.has(`s${i}`); this.scene.add(g); this.stars.push({ id: `s${i}`, obj: g });
    });
    // твій ділянка
    const plotM = toon('#A6D97F'); plotM.polygonOffset = true; plotM.polygonOffsetFactor = plotM.polygonOffsetUnits = -4; plotM.depthWrite = false; const plot = mesh(new THREE.PlaneGeometry(18, 16), plotM, false); plot.renderOrder = 1; plot.rotation.x = -Math.PI / 2; plot.position.set(HOME.x, 0.02, HOME.z); this.scene.add(plot);
    this.spots.push({ id: 'home', x: HOME.x, z: HOME.z - 7, r: 3, label: 'MY HOME' });
    this.setHouse(this.houseLevel); this.setYard(this.yardList);
  }
  buildStall(x: number, z: number) {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const t = box(5, 1, 2, '#C8925A'); t.position.y = 0.5; g.add(t);
    [[-2.3, -0.9], [2.3, -0.9], [-2.3, 0.9], [2.3, 0.9]].forEach(([a, b]) => { const p = cyl(0.08, 0.08, 3, '#8B5E34'); p.position.set(a, 1.5, b); g.add(p); });
    for (let i = 0; i < 6; i++) { const r = box(0.85, 0.08, 2.4, i % 2 ? '#FFFFFF' : '#E5484D'); r.position.set(-2.1 + i * 0.85, 3.05, 0); r.rotation.x = 0.12; g.add(r); }
    const fruitC = ['#E5484D', '#FFD84D', '#F5862D', '#9ACD4C', '#FFF06B', '#E5484D'];
    fruitC.forEach((c, i) => { for (let k = 0; k < 5; k++) { const f = sph(0.16, c, 10); f.position.set(-2 + i * 0.8 + (k % 2) * 0.2, 1.1 + Math.floor(k / 2) * 0.12, -0.4 + (k % 3) * 0.3); g.add(f); } });
    const s = sign('FRUIT MARKET', '#F5862D', '#FFFFFF', 5); s.position.set(0, 4.2, 0); g.add(s);
    g.rotation.y = Math.PI; this.scene.add(g); this.colliders.push({ x, z, r: 2.8 });
  }
  buildPlayground(x: number, z: number) {
    const sl = box(1, 2, 1, '#3E7BFA'); sl.position.set(x, 1, z); this.scene.add(sl);
    const sld = box(0.9, 0.1, 3, '#FFC53D'); sld.position.set(x, 1, z + 1.8); sld.rotation.x = 0.6; this.scene.add(sld);
    [-1, 1].forEach((s) => { const p = cyl(0.07, 0.07, 2.6, '#E5484D'); p.position.set(x + 3 + s * 1.3, 1.3, z); p.rotation.z = 0.15 * s; this.scene.add(p); });
    const bar = cyl(0.07, 0.07, 2.7, '#E5484D'); bar.rotation.z = Math.PI / 2; bar.position.set(x + 3, 2.55, z); this.scene.add(bar);
    const seat = box(0.6, 0.06, 0.3, '#30A46C'); seat.position.set(x + 3, 0.6, z); this.scene.add(seat);
    this.addUse('swing', x + 3, z, 0.45, 0, 'out', 1.6);
    this.colliders.push({ x, z, r: 1 }, { x: x + 3, z, r: 1.4 });
  }
  buildLighthouse(x: number, z: number) {
    for (let i = 0; i < 5; i++) { const s = cyl(1.6 - i * 0.18, 1.78 - i * 0.18, 2, i % 2 ? '#E5484D' : '#FFFFFF', 24); s.position.set(x, 1 + i * 2, z); this.scene.add(s); }
    const lamp = cyl(0.8, 0.8, 1.2, '#FFF3A6', 16); lamp.material = toon('#FFF3A6', 0.8); lamp.position.set(x, 10.6, z); this.scene.add(lamp);
    const roof = mesh(new THREE.ConeGeometry(1.1, 1.2, 16), toon('#E5484D')); roof.position.set(x, 11.8, z); this.scene.add(roof);
    const bg = new THREE.ConeGeometry(3, 34, 20, 1, true); bg.translate(0, -17, 0); bg.rotateZ(Math.PI / 2);
    const beam = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: '#FFF3A6', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    beam.position.set(x, 10.6, z); this.scene.add(beam); this.beam = beam; this.glow(x, 10.6, z, 1.1);
    this.colliders.push({ x, z, r: 2 });
    const dr = box(1, 1.8, 0.2, '#8B5E34'); dr.position.set(x, 0.9, z + 1.7); this.scene.add(dr);
    this.spots.push({ id: 'enter-lighthouse', x, z: z + 3.2, r: 2, label: 'LIGHTHOUSE' });
  }

  glow(x: number, y: number, z: number, r: number) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), new THREE.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.position.set(x, y, z); this.scene.add(m); this.glows.push(m);
  }
  buildBakeryDeco(x: number, z: number) {
    // вітрина з тортами перед пекарнею
    const t = box(3, 0.9, 1, '#FFFFFF'); t.position.set(x + 3.4, 0.45, z); this.scene.add(t);
    [['#7A4E25', 0], ['#F7A1B5', 1], ['#FFE36B', 2]].forEach(([c, i]) => { const k = cyl(0.32, 0.32, 0.4, c as string, 16); k.position.set(x + 2.4 + (i as number) * 1, 1.1, z); this.scene.add(k); const ch = sph(0.08, '#E5484D', 8); ch.position.set(x + 2.4 + (i as number) * 1, 1.36, z); this.scene.add(ch); });
    this.colliders.push({ x: x + 3.4, z, r: 1.5 });
  }
  buildPier() {
    const wood = toon('#B8865A'); const P = PLACES.pier;
    for (let i = 0; i < 12; i++) { const pl = mesh(new THREE.BoxGeometry(3, 0.18, 1.5), wood); pl.position.set(0, 0.25, -66 - i * 1.6); this.scene.add(pl); }
    for (let i = 0; i < 7; i++) [-1.4, 1.4].forEach((x) => { const po = cyl(0.14, 0.14, 2, '#8B5E34', 8); po.position.set(x, -0.3, -67 - i * 3); this.scene.add(po); });
    const hut = box(1.2, 1.4, 1.2, '#3E7BFA'); hut.position.set(1.0, 1.0, -85); this.scene.add(hut);
    const rod = cyl(0.03, 0.03, 2.6, '#6B4F2A', 6); rod.position.set(-0.9, 1.4, -85.5); rod.rotation.x = -0.6; this.scene.add(rod);
    const sg = sign(P.label, P.color, '#FFFFFF', 5); sg.position.set(0, 3, -66); this.scene.add(sg);
    this.spots.push({ id: 'pier', x: 0, z: -82, r: 2.2, label: P.label });
    this.spots.push({ id: 'boat', x: 0, z: -85.5, r: 1.4, label: 'BOAT' });
    const bt = box(1.4, 0.5, 2.6, '#FFFFFF'); bt.position.set(2.8, -0.1, -85); this.scene.add(bt); const bs = box(1.45, 0.1, 2.65, '#3E7BFA'); bs.position.set(2.8, 0.05, -85); this.scene.add(bs);
    this.spots.push({ id: 'boat-dock', x: 0, z: -92, r: 4, label: 'PIER' });
  }
  buildIceCream() {
    const P = PLACES.icecream; const g = new THREE.Group(); g.position.set(P.x, 0, P.z);
    const cart = box(2.4, 1.2, 1.3, '#F7A8C8'); cart.position.y = 0.9; g.add(cart);
    const top = box(2.5, 0.12, 1.4, '#FFFFFF'); top.position.y = 1.56; g.add(top);
    [-0.8, 0.8].forEach((x) => { const w = cyl(0.3, 0.3, 0.16, '#2B2B2B'); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, 0.68); g.add(w); });
    ['#7A4E25', '#F7A1B5', '#A8EBCB'].forEach((c, i) => { const sc = sph(0.2, c, 12); sc.position.set(-0.6 + i * 0.6, 1.78, 0); g.add(sc); });
    const pole = cyl(0.05, 0.05, 2.6, '#FFFFFF', 8); pole.position.set(0, 2.2, -0.3); g.add(pole);
    for (let i = 0; i < 8; i++) { const seg = mesh(new THREE.ConeGeometry(1.8, 0.8, 8, 1, true, (i / 8) * Math.PI * 2, Math.PI / 4), new THREE.MeshToonMaterial({ color: i % 2 ? '#FFFFFF' : '#F76AA8', side: THREE.DoubleSide })); seg.position.set(0, 3.7, -0.3); g.add(seg); }
    const cone = mesh(new THREE.ConeGeometry(0.35, 1, 12), toon('#E8B46A')); cone.rotation.x = Math.PI; cone.position.set(1.6, 2.1, 0); g.add(cone);
    const ball = sph(0.4, '#F7A1B5', 14); ball.position.set(1.6, 2.75, 0); g.add(ball);
    const sg = sign(P.label, P.color, '#FFFFFF', 4); sg.position.set(0, 4.6, -0.3); g.add(sg);
    const vendor = makeCat('#FFF1C9', 0.85); vendor.root.position.set(0, 0, -1.1); g.add(vendor.root); wearHat(vendor, 'hat-cap');
    this.scene.add(g); this.colliders.push({ x: P.x, z: P.z, r: 1.6 });
    this.spots.push({ id: 'icecream', x: P.x, z: P.z + 2.6, r: 2.2, label: P.label });
  }
  buildBoard() {
    const P = PLACES.board; const g = new THREE.Group(); g.position.set(P.x, 0, P.z); g.rotation.y = Math.PI / 4;
    [-0.9, 0.9].forEach((x) => { const p = cyl(0.07, 0.07, 2.2, '#6B4F2A', 8); p.position.set(x, 1.1, 0); g.add(p); });
    const b = box(2.2, 1.3, 0.1, '#C8925A'); b.position.y = 1.6; g.add(b);
    [[-0.6, 1.8, '#FFFFFF'], [0.1, 1.5, '#FFF3A6'], [0.65, 1.85, '#DCE9F7'], [-0.3, 1.3, '#FFE0EA']].forEach(([x, y, c]) => { const n = mesh(new THREE.PlaneGeometry(0.5, 0.42), new THREE.MeshBasicMaterial({ color: c as string }), false); n.position.set(x as number, y as number, 0.06); n.rotation.z = (Math.random() - 0.5) * 0.2; g.add(n); });
    const sg = sign('LOST & FOUND', '#8B5E34', '#FFFFFF', 2.8); sg.position.set(0, 2.7, 0); g.add(sg);
    this.scene.add(g); this.colliders.push({ x: P.x, z: P.z, r: 0.7 });
    this.spots.push({ id: 'board', x: P.x + 1.1, z: P.z + 1.1, r: 2, label: P.label });
  }
  // загублена річ на острові: блищить, поки її не знайдуть
  lostObj: THREE.Group | null = null;
  setLost(x: number | null, z = 0, kind = 'ball', color = '#3E7BFA') {
    if (this.lostObj) { this.scene.remove(this.lostObj); this.lostObj = null; }
    if (x === null) return;
    const g = new THREE.Group();
    if (kind === 'umbrella') { const c = mesh(new THREE.ConeGeometry(0.6, 0.35, 10), toon(color)); c.position.y = 0.7; g.add(c); const h = cyl(0.03, 0.03, 0.7, '#2B2B2B', 6); h.position.y = 0.35; g.add(h); }
    else if (kind === 'bear') { const b = sph(0.25, color); b.position.y = 0.25; g.add(b); const hd = sph(0.18, color); hd.position.y = 0.6; g.add(hd); [-1, 1].forEach((sd) => { const e = sph(0.07, color, 8); e.position.set(0.13 * sd, 0.75, 0); g.add(e); }); }
    else if (kind === 'kite') { const k = mesh(new THREE.OctahedronGeometry(0.4, 0), toon(color)); k.scale.set(1, 1.3, 0.15); k.position.y = 0.5; g.add(k); }
    else if (kind === 'hat') { const r = cyl(0.4, 0.4, 0.04, color, 16); r.position.y = 0.05; g.add(r); const t = cyl(0.25, 0.27, 0.3, color, 16); t.position.y = 0.22; g.add(t); }
    else if (kind === 'bag') { const b = box(0.5, 0.4, 0.2, color); b.position.y = 0.2; g.add(b); const h = mesh(new THREE.TorusGeometry(0.15, 0.03, 6, 12, Math.PI), toon(color)); h.position.y = 0.4; g.add(h); }
    else if (kind === 'chest') { const b = box(0.9, 0.5, 0.6, '#8B5E34'); b.position.y = 0.25; g.add(b); const lid = cyl(0.3, 0.3, 0.9, '#8B5E34', 12, ); lid.rotation.z = Math.PI / 2; lid.scale.set(1, 1, 1); lid.position.y = 0.5; g.add(lid); const band = box(0.95, 0.08, 0.65, '#FFC53D'); band.position.y = 0.48; g.add(band); const lock = box(0.15, 0.18, 0.05, '#FFC53D'); lock.position.set(0, 0.4, 0.32); g.add(lock); }
    else { const b = sph(0.3, color, 16); b.position.y = 0.3; g.add(b); }
    const spark = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8), new THREE.MeshBasicMaterial({ color: '#FFF3A6', transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending }));
    spark.position.y = 0.4; spark.name = 'spark'; g.add(spark);
    g.position.set(x, 0, z); this.scene.add(g); this.lostObj = g;
  }

  // ---- човен ----
  boating = false; boat: THREE.Group | null = null;
  startBoat() {
    if (this.boating) return; this.boating = true; this.setRide(null);
    const b = new THREE.Group(); const hull = box(1.6, 0.6, 3.2, '#FFFFFF'); hull.position.y = 0.05; b.add(hull); const stripe = box(1.65, 0.12, 3.25, '#3E7BFA'); stripe.position.y = 0.2; b.add(stripe);
    const bow = mesh(new THREE.ConeGeometry(0.8, 1.2, 4), toon('#FFFFFF')); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, 0.4); bow.position.set(0, 0.05, 2.1); b.add(bow);
    const mast = cyl(0.05, 0.05, 3, '#6B4F2A', 6); mast.position.set(0, 1.8, -0.2); b.add(mast);
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 2.6); sh.lineTo(1.6, 0); sh.closePath(); const sail = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshToonMaterial({ color: '#F76AA8', side: THREE.DoubleSide })); sail.rotation.y = -Math.PI / 2; sail.position.set(0, 0.6, 0); b.add(sail);
    this.hero.root.add(b); this.boat = b; this.heroPos.set(0, 0, -92); this.vel.set(0, 0, 0); this.heroRot = Math.PI;
  }
  stopBoat() { if (!this.boating) return; this.boating = false; if (this.boat) this.hero.root.remove(this.boat); this.boat = null; this.heroPos.set(0, 0, -82); this.vel.set(0, 0, 0); this.setRide(this.rideId); }
  // ---- зима: сніг і сніговики ----
  winter = (() => { const d = new Date(); const m = d.getMonth(); return m === 11 || m === 0 || m === 1 || (m === 10 && d.getDate() >= 25); })();
  snowObj: THREE.Points | null = null;
  buildSnowman() {
    const g = new THREE.Group(); const f = new THREE.Vector3(Math.sin(this.heroRot), 0, Math.cos(this.heroRot)).multiplyScalar(1.8); g.position.copy(this.heroPos).add(f); g.position.y = 0;
    [[0.55, 0.5], [0.4, 1.25], [0.28, 1.8]].forEach(([r, y]) => { const b = sph(r, '#FFFFFF', 16); b.position.y = y; g.add(b); });
    const nose = mesh(new THREE.ConeGeometry(0.05, 0.25, 8), toon('#F5862D')); nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.8, 0.3); g.add(nose);
    [-1, 1].forEach((s) => { const e = sph(0.04, '#1A1A1A', 6); e.position.set(0.09 * s, 1.88, 0.24); g.add(e); const arm = cyl(0.02, 0.02, 0.6, '#6B4F2A', 4); arm.rotation.z = (Math.PI / 2.6) * s; arm.position.set(0.55 * s, 1.35, 0); g.add(arm); });
    const hat = cyl(0.2, 0.2, 0.3, '#1A1A1A', 12); hat.position.y = 2.15; g.add(hat); const brim = cyl(0.3, 0.3, 0.03, '#1A1A1A', 12); brim.position.y = 2.01; g.add(brim);
    const sc = mesh(new THREE.TorusGeometry(0.33, 0.07, 6, 16), toon('#E5484D')); sc.rotation.x = Math.PI / 2; sc.position.y = 1.55; g.add(sc);
    g.lookAt(this.heroPos.x, 0, this.heroPos.z); this.scene.add(g); this.snowmen.push(g); if (this.snowmen.length > 4) this.scene.remove(this.snowmen.shift()!);
  }
  snowmen: THREE.Group[] = [];
  // ---- феєрверки ----
  fireworksOn = false; fwT = 0; fws: { p: THREE.Points; v: Float32Array; t: number }[] = [];
  burst() {
    const n = 120; const pos = new Float32Array(n * 3); const v = new Float32Array(n * 3); const a = Math.random() * Math.PI * 2; const d = 95 + Math.random() * 20;
    const cx = Math.cos(a) * d, cy = 30 + Math.random() * 15, cz = Math.sin(a) * d;
    for (let i = 0; i < n; i++) { pos.set([cx, cy, cz], i * 3); const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1); const sp = 9 + Math.random() * 4; v.set([Math.sin(ph) * Math.cos(th) * sp, Math.cos(ph) * sp, Math.sin(ph) * Math.sin(th) * sp], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color: ['#FF5C8A', '#FFC53D', '#5CC8FF', '#7CFF9B', '#C79CFF'][Math.floor(Math.random() * 5)], size: 1.4, transparent: true, opacity: 1, fog: false, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(p); this.fws.push({ p, v, t: 0 });
  }
  // ---- інші гравці по мережі ----
  others = new Map<string, { rig: Rig; tx: number; tz: number; tr: number; last: number; tag: THREE.Sprite | null; name: string; key: string; bub: THREE.Sprite | null; ride: THREE.Group | null; rideId: string | null; danceT: number }>();
  upsertOther(p: { id: string; n: string; x: number; z: number; r: number; room?: string | null; o?: Record<string, string | undefined>; ride?: string | null }) {
    let o = this.others.get(p.id);
    if (!o) { const rig = makeCat(FUR[0].color); rig.root.position.set(p.x, 0, p.z); this.scene.add(rig.root); o = { rig, tx: p.x, tz: p.z, tr: p.r, last: 0, tag: null, name: '', key: '', bub: null, ride: null, rideId: null, danceT: 0 }; this.others.set(p.id, o); }
    o.tx = p.x; o.tz = p.z; o.tr = p.r; o.last = performance.now();
    const key = JSON.stringify(p.o ?? {});
    if (p.o && key !== o.key) { o.key = key; wear(o.rig, p.o as unknown as Outfit); }
    if ((p.ride ?? null) !== o.rideId) { if (o.ride) o.rig.root.remove(o.ride); o.rideId = p.ride ?? null; o.ride = o.rideId ? makeRide(o.rideId) : null; if (o.ride) o.rig.root.add(o.ride); }
    if (p.n !== o.name) { o.name = p.n; if (o.tag) o.rig.root.remove(o.tag); const t = sign(p.n || 'Cat', '#7C66DC', '#FFFFFF', 1.6); t.position.y = 2.25; (t.material as THREE.SpriteMaterial).depthTest = false; o.rig.root.add(t); o.tag = t; }
  }
  removeOther(id: string) { const o = this.others.get(id); if (!o) return; this.scene.remove(o.rig.root); this.others.delete(id); }
  otherSay(id: string, text: string) {
    const o = this.others.get(id); if (!o) return; if (o.bub) o.rig.root.remove(o.bub);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.speechTex(text.length > 22 ? text.slice(0, 21) + '…' : text, '#E8F6FF'), depthTest: false })); sp.scale.set(2.2, 0.92, 1); sp.position.y = 2.95; o.rig.root.add(sp); o.bub = sp;
    window.setTimeout(() => { if (o.bub === sp) { o.rig.root.remove(sp); o.bub = null; } }, 4000);
  }
  otherDance(id: string) { const o = this.others.get(id); if (o) o.danceT = 2.4; }
  stepOthers(dt: number, t: number) {
    const now = performance.now();
    for (const [id, o] of this.others) {
      if (now - o.last > 12000) { this.removeOther(id); continue; }
      const p = o.rig.root.position; const dx = o.tx - p.x, dz = o.tz - p.z; const d = Math.hypot(dx, dz);
      if (d > 30) p.set(o.tx, 0, o.tz); else { p.x += dx * Math.min(1, dt * 8); p.z += dz * Math.min(1, dt * 8); }
      let dr = o.tr - o.rig.root.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); o.rig.root.rotation.y += dr * Math.min(1, dt * 10);
      const moving = d > 0.05 && !o.rideId; const q = t * 10 + p.x;
      o.rig.body.position.y = (o.rideId ? (CARS.includes(o.rideId) ? 0.55 : 0.25) : 0) + (moving ? Math.abs(Math.sin(q)) * 0.1 : 0);
      o.rig.armL.rotation.x = moving ? Math.sin(q) * 0.8 : 0; o.rig.armR.rotation.x = moving ? -Math.sin(q) * 0.8 : 0;
      o.rig.legL.position.z = moving ? Math.sin(q) * 0.18 : 0; o.rig.legR.position.z = moving ? -Math.sin(q) * 0.18 : 0;
      o.rig.legL.visible = o.rig.legR.visible = !CARS.includes(o.rideId ?? '');
      if (o.danceT > 0) { o.danceT -= dt; o.rig.armL.rotation.z = -2.4 + Math.sin(t * 12) * 0.5; o.rig.armR.rotation.z = 2.4 + Math.sin(t * 12 + 1) * 0.5; o.rig.body.rotation.y = Math.sin(t * 6) * 0.5; } else { o.rig.armL.rotation.z = -0.35; o.rig.armR.rotation.z = 0.35; o.rig.body.rotation.y = 0; }
    }
  }

  // ---- хованки ----
  hideNpc(i: number, x: number, z: number) { const n = this.npcs[i]; if (!n) return; this.followers.delete(i); n.rig.root.position.set(x, 0, z); n.home.set(x, 0, z); n.goal.set(x, 0, z); n.t = 999; }
  npcPos(i: number) { return this.npcs[i]?.rig.root.position; }

  // небо: зорі вночі, місяць, дощ
  buildSky() {
    const n = 500; const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, b = Math.random() * 1.2 + 0.15; pos[i * 3] = Math.cos(a) * Math.cos(b) * 260; pos[i * 3 + 1] = Math.sin(b) * 260; pos[i * 3 + 2] = Math.sin(a) * Math.cos(b) * 260; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.skyStars = new THREE.Points(g, new THREE.PointsMaterial({ color: '#FFFFFF', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
    this.scene.add(this.skyStars);
    this.moon = new THREE.Mesh(new THREE.SphereGeometry(9, 20, 14), new THREE.MeshBasicMaterial({ color: '#FFF6D8', fog: false, transparent: true, opacity: 0 })); this.scene.add(this.moon);
    const m = 1400; const rp = new Float32Array(m * 6);
    for (let i = 0; i < m; i++) { const x = (Math.random() - 0.5) * 50, y = Math.random() * 26, z = (Math.random() - 0.5) * 50; rp.set([x, y, z, x, y - 0.7, z], i * 6); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
    { const k = 1500; const sp = new Float32Array(k * 3); for (let i = 0; i < k; i++) sp.set([(Math.random() - 0.5) * 50, Math.random() * 26, (Math.random() - 0.5) * 50], i * 3); const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); this.snowObj = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#FFFFFF', size: 0.18, transparent: true, opacity: 0.9, depthWrite: false })); this.snowObj.visible = false; this.snowObj.frustumCulled = false; this.scene.add(this.snowObj); }
    this.rainObj = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: '#CFE3F5', transparent: true, opacity: 0.55, depthWrite: false })); this.rainObj.visible = false; this.rainObj.frustumCulled = false; this.scene.add(this.rainObj);
  }
  // метелики, світлячки, птахи, човни
  buildLife() {
    const wingC = ['#F76AA8', '#FFC53D', '#8EC9F5', '#B79CF0', '#F5862D'];
    for (let i = 0; i < 26; i++) {
      const glow = i >= 14; const g = new THREE.Group();
      if (glow) { g.add(new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: '#E9FF8A', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }))); }
      else [-1, 1].forEach((sd) => { const wg = new THREE.PlaneGeometry(0.34, 0.26); wg.translate(0.17 * sd, 0, 0); const w = new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ color: wingC[i % wingC.length], side: THREE.DoubleSide })); w.name = sd < 0 ? 'wl' : 'wr'; g.add(w); });
      const a = Math.random() * Math.PI * 2, d = 10 + Math.random() * 50;
      const c = new THREE.Vector3(Math.cos(a) * d, 0, Math.sin(a) * d); g.position.copy(c); this.scene.add(g);
      this.flies.push({ g, c, ph: Math.random() * 10, glow });
    }
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Group(); const m = toon('#2B2B2B');
      [-1, 1].forEach((sd) => { const w = mesh(new THREE.BoxGeometry(0.9, 0.05, 0.25), m, false); w.position.x = 0.45 * sd; w.name = sd < 0 ? 'wl' : 'wr'; const pv = new THREE.Group(); pv.add(w); pv.name = sd < 0 ? 'pl' : 'pr'; g.add(pv); });
      this.scene.add(g); this.birds.push({ g, r: 25 + Math.random() * 40, h: 24 + Math.random() * 12, ph: Math.random() * 6, v: 0.12 + Math.random() * 0.1 });
    }
    const sails = ['#FFFFFF', '#E5484D', '#FFC53D'];
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      const hull = box(1.8, 0.8, 5, ['#3E7BFA', '#FFFFFF', '#30A46C'][i]); hull.position.y = 0.2; g.add(hull);
      const bow = mesh(new THREE.ConeGeometry(0.9, 1.6, 4), toon(['#3E7BFA', '#FFFFFF', '#30A46C'][i])); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, 0.5); bow.position.set(0, 0.2, 3.2); g.add(bow);
      const mast = cyl(0.08, 0.08, 5, '#6B4F2A', 6); mast.position.y = 2.8; g.add(mast);
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 4.2); sh.lineTo(2.6, 0); sh.closePath();
      const sail = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshToonMaterial({ color: sails[i], side: THREE.DoubleSide })); sail.rotation.y = -Math.PI / 2; sail.position.set(0, 0.8, 0.1); g.add(sail);
      this.scene.add(g); this.boats.push({ g, r: 92 + i * 14, ph: (i / 3) * Math.PI * 2, v: 0.012 + i * 0.004 });
    }
  }

  flames: THREE.Mesh[] = [];
  gardenObj: THREE.Group | null = null; gardenPlots: ({ crop: string; p: number } | null)[] = [];
  setGarden(plots: ({ crop: string; p: number } | null)[]) {
    this.gardenPlots = plots; const g = this.gardenObj; if (!g) return;
    g.children.filter((c) => c.name === 'crop').forEach((c) => g.remove(c));
    const col: Record<string, string> = { lettuce: '#7BC86C', carrot: '#F5862D', tomato: '#E5484D', strawberry: '#F7465E', corn: '#FFD84D', pumpkin: '#F5862D' };
    plots.forEach((pl, i) => { if (!pl) return; const x = -1.4 + i * 1.4; for (let k = 0; k < 3; k++) { const z = -0.7 + k * 0.7; const s0 = 0.25 + pl.p * 0.75; const leaf = mesh(new THREE.ConeGeometry(0.18 * s0, 0.5 * s0, 6), toon('#30A46C')); leaf.position.set(x, 0.33 + 0.25 * s0, z); leaf.name = 'crop'; g.add(leaf); if (pl.p >= 1) { const fr = sph(pl.crop === 'pumpkin' ? 0.28 : 0.11, col[pl.crop] ?? '#E5484D', 10); fr.position.set(x + 0.12, 0.45, z); fr.name = 'crop'; g.add(fr); } } });
  }
  buildFun() {
    // баскетбольне кільце біля майданчика
    const hx = -24, hz = 18; const pole = cyl(0.1, 0.1, 3.4, '#55606E', 8); pole.position.set(hx, 1.7, hz - 1); this.scene.add(pole);
    const bb = box(1.6, 1.1, 0.08, '#FFFFFF'); bb.position.set(hx, 3.2, hz - 0.95); this.scene.add(bb); const sq = box(0.6, 0.45, 0.09, '#E5484D'); sq.position.set(hx, 3.1, hz - 0.92); this.scene.add(sq);
    const ring = mesh(new THREE.TorusGeometry(0.3, 0.04, 6, 16), toon('#F5862D')); ring.rotation.x = Math.PI / 2; ring.position.set(hx, 2.85, hz - 0.55); this.scene.add(ring);
    const ball = sph(0.18, '#F5862D', 12); ball.position.set(hx + 0.8, 0.18, hz + 1.2); this.scene.add(ball); this.colliders.push({ x: hx, z: hz - 1, r: 0.4 });
    this.addUse('hoops', hx, hz + 1.6, 0, Math.PI, 'out', 1.6);
    // шезлонги з парасольками на пляжі
    [[10, -68], [14, -66.6], [18, -64.6]].forEach(([x, z], i) => {
      const a = Math.atan2(-x, -z); const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = a;
      const bed = box(0.8, 0.12, 2, ['#F76AA8', '#3E7BFA', '#FFC53D'][i]); bed.position.y = 0.4; g.add(bed); const back = box(0.8, 0.1, 0.8, ['#F76AA8', '#3E7BFA', '#FFC53D'][i]); back.position.set(0, 0.7, -0.9); back.rotation.x = -0.9; g.add(back);
      [[-0.35, -0.8], [0.35, -0.8], [-0.35, 0.8], [0.35, 0.8]].forEach(([lx, lz]) => { const l = box(0.06, 0.4, 0.06, '#FFFFFF'); l.position.set(lx, 0.2, lz); g.add(l); });
      const pp = cyl(0.04, 0.04, 2.6, '#FFFFFF', 6); pp.position.set(0.8, 1.3, 0); g.add(pp);
      for (let k = 0; k < 8; k++) { const seg = mesh(new THREE.ConeGeometry(1.3, 0.5, 8, 1, true, (k / 8) * Math.PI * 2, Math.PI / 4), new THREE.MeshToonMaterial({ color: k % 2 ? '#FFFFFF' : ['#F76AA8', '#3E7BFA', '#FFC53D'][i], side: THREE.DoubleSide })); seg.position.set(0.8, 2.6, 0); g.add(seg); }
      this.scene.add(g); this.addUse('sunbathe', x, z, 0.5, a, 'out', 1.4);
    });
    // місце для піщаного замку
    const sx = 4, sz = -71; const pail = cyl(0.18, 0.13, 0.3, '#3E7BFA', 10); pail.position.set(sx + 0.8, 0.15, sz); this.scene.add(pail); const spade = box(0.1, 0.5, 0.04, '#E5484D'); spade.position.set(sx + 1.1, 0.25, sz); spade.rotation.z = 0.5; this.scene.add(spade);
    this.addUse('sand', sx, sz, 0, 0, 'out', 1.5);
    // пікнік у парку
    const px = -12, pz = 6; const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; const x2 = cv.getContext('2d')!; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x2.fillStyle = (i + j) % 2 ? '#FFFFFF' : '#E5484D'; x2.fillRect(i * 16, j * 16, 16, 16); } const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const bl = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshToonMaterial({ map: tx, gradientMap: grad! })); bl.rotation.x = -Math.PI / 2; bl.position.set(px, 0.03, pz); bl.receiveShadow = true; this.scene.add(bl);
    const bk = box(0.6, 0.4, 0.4, '#C8925A'); bk.position.set(px + 0.7, 0.2, pz - 0.6); this.scene.add(bk); const ap = sph(0.1, '#E5484D', 8); ap.position.set(px - 0.5, 0.1, pz + 0.4); this.scene.add(ap);
    this.addUse('picnic', px, pz, 0.12, 0, 'out', 1.6);
  }
  sandcastles: THREE.Group[] = [];
  buildSandcastle() {
    const g = new THREE.Group(); const x = 4 + (Math.random() - 0.5) * 2, z = -72 - Math.random() * 1.5; g.position.set(x, 0, z);
    const base = cyl(0.55, 0.65, 0.4, '#E8CF8F', 12); base.position.y = 0.2; g.add(base); [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].forEach(([a, b]) => { const t = cyl(0.16, 0.18, 0.5, '#E8CF8F', 8); t.position.set(a, 0.45, b); g.add(t); const r = mesh(new THREE.ConeGeometry(0.18, 0.25, 8), toon('#E8CF8F')); r.position.set(a, 0.82, b); g.add(r); }); const fl = box(0.2, 0.12, 0.01, '#E5484D'); fl.position.set(0.1, 1.0, 0); g.add(fl); const fp = cyl(0.01, 0.01, 0.4, '#FFFFFF', 4); fp.position.set(0, 0.85, 0); g.add(fp);
    this.scene.add(g); this.sandcastles.push(g); if (this.sandcastles.length > 3) this.scene.remove(this.sandcastles.shift()!);
  }
  petTrick() { this.petTrickT = 2; }
  petTrickT = 0;
  buildCampsite(x: number, z: number) {
    void model('nature', 'tent_detailedOpen', 4).then((m) => { m.position.set(x, 0, z - 3); m.rotation.y = 0; this.scene.add(m); });
    this.colliders.push({ x, z: z - 3, r: 2 });
    void model('nature', 'campfire_stones', 1.6).then((m) => { m.position.set(x, 0, z + 2); this.scene.add(m); });
    for (let i = 0; i < 3; i++) { const f = mesh(new THREE.ConeGeometry(0.28 - i * 0.07, 0.8 - i * 0.15, 8), new THREE.MeshBasicMaterial({ color: ['#FF7A1A', '#FFB224', '#FFE680'][i] }), false); f.position.set(x, 0.45, z + 2); this.scene.add(f); this.flames.push(f); }
    this.glow(x, 0.6, z + 2, 0.9);
    this.colliders.push({ x, z: z + 2, r: 0.8 });
    [[-2, 0.5, Math.PI / 2 + 0.5], [2, 0.5, -Math.PI / 2 - 0.5], [0, 4.2, Math.PI]].forEach(([dx, dz, r]) => { const lg = cyl(0.28, 0.28, 1.6, '#8B5E34', 10); lg.rotation.z = Math.PI / 2; lg.rotation.y = r + Math.PI / 2; lg.position.set(x + dx, 0.28, z + 2 + dz); this.scene.add(lg); this.addUse('sit', x + dx, z + 2 + dz, 0.45, Math.atan2(-dx, -dz), 'out', 1.3); });
    this.addUse('marsh', x + 1.2, z + 3.4, 0, Math.atan2(-1.2, -1.4), 'out', 1.1);
    const sg = sign('CAMPSITE', '#30A46C', '#FFFFFF', 3.4); sg.position.set(x + 3.5, 2.6, z - 1); this.scene.add(sg); const p = cyl(0.07, 0.07, 2.2, '#6B4F2A'); p.position.set(x + 3.5, 1.1, z - 1); this.scene.add(p);
    this.spots.push({ id: 'enter-tent', x, z: z - 0.6, r: 1.6, label: 'CAMP TENT' });
  }

  // ---- кімнати всередині будівель ----
  // оболонка кімнати: підлога, дві стіни з вікнами, двері, вихід
  buildShell(g: THREE.Group, o: { x: number; z: number }, floorA: string, floorB: string, wall: string, title?: string, W = ROOM.w, D = ROOM.d, pat = 'planks') {
    const yard = mesh(new THREE.CircleGeometry(60, 48), toon('#8BCB62'), false); yard.rotation.x = -Math.PI / 2; yard.position.y = -0.09; g.add(yard);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x = cv.getContext('2d')!;
    if (pat === 'checks') { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? floorA : floorB; x.fillRect(i * 32, j * 32, 32, 32); } }
    else if (pat === 'tiles' || pat === 'terracotta') { x.fillStyle = floorA; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i * 3 + j) % 3 ? floorA : floorB; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } x.fillStyle = pat === 'terracotta' ? '#E8D2B0' : 'rgba(0,0,0,.12)'; for (let i = 0; i <= 4; i++) { x.fillRect(i * 64 - 2, 0, 4, 256); x.fillRect(0, i * 64 - 2, 256, 4); } }
    else if (pat === 'herring') { x.fillStyle = floorB; x.fillRect(0, 0, 256, 256); for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { x.save(); x.translate(c * 32, r * 32); x.rotate((r + c) % 2 ? Math.PI / 4 : -Math.PI / 4); x.fillStyle = (r * c) % 3 ? floorA : floorB; x.fillRect(-20, -6, 40, 12); x.strokeStyle = 'rgba(0,0,0,.15)'; x.strokeRect(-20, -6, 40, 12); x.restore(); } }
    else if (pat === 'marble') { x.fillStyle = floorA; x.fillRect(0, 0, 256, 256); x.strokeStyle = floorB; x.lineWidth = 2; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo((i * 53) % 256, 0); x.bezierCurveTo((i * 31) % 256, 90, (i * 71) % 256, 170, (i * 97) % 256, 256); x.stroke(); } x.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i <= 2; i++) { x.fillRect(i * 128 - 1, 0, 2, 256); x.fillRect(0, i * 128 - 1, 256, 2); } }
    else if (pat === 'grass') { x.fillStyle = floorA; x.fillRect(0, 0, 256, 256); x.fillStyle = floorB; for (let i = 0; i < 300; i++) x.fillRect((i * 37) % 256, (i * 71) % 256, 2, 6); }
    else { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? floorA : floorB; x.fillRect(0, i * 32, 256, 32); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, i * 32 + 31, 256, 1); x.fillRect(((i * 97) % 200) + 20, i * 32, 1, 32); } }
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshToonMaterial({ map: tx, gradientMap: toon('#fff').gradientMap })); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.01; floor.receiveShadow = true; floor.name = 'floor'; g.add(floor);
    const wallM = toon(wall); const H = 3.6;
    const back = mesh(new THREE.BoxGeometry(W, H, 0.3), wallM); back.position.set(0, H / 2, -D / 2); g.add(back);
    const left = mesh(new THREE.BoxGeometry(0.3, H, D), wallM); left.position.set(-W / 2, H / 2, 0); g.add(left);
    const low = toon('#E3D2B8');
    const right = mesh(new THREE.BoxGeometry(0.3, 0.4, D), low); right.position.set(W / 2, 0.2, 0); g.add(right);
    const front = mesh(new THREE.BoxGeometry(W, 0.4, 0.3), low); front.position.set(0, 0.2, D / 2); g.add(front);
    [-W * 0.31, W * 0.31].forEach((wx) => { const w = mesh(new THREE.PlaneGeometry(2.2, 1.6), new THREE.MeshBasicMaterial({ color: '#BFE6FA' }), false); w.position.set(wx, 2.1, -D / 2 + 0.16); g.add(w); const fr = box(2.4, 0.12, 0.1, '#FFFFFF'); fr.position.set(wx, 2.1, -D / 2 + 0.18); g.add(fr); const fv = box(0.12, 1.7, 0.1, '#FFFFFF'); fv.position.set(wx, 2.1, -D / 2 + 0.18); g.add(fv); });
    if (title) { const sg = sign(title, '#1A1A1A', '#FFFFFF', 4.4); sg.position.set(0, 3.15, -D / 2 + 1.1); g.add(sg); }
    else { const pic = box(1.4, 1, 0.08, '#FFC53D'); pic.position.set(-W / 2 + 0.2, 2.2, -2); pic.rotation.y = Math.PI / 2; g.add(pic); const pin = box(1.2, 0.8, 0.09, '#8EC9F5'); pin.position.set(-W / 2 + 0.21, 2.2, -2); pin.rotation.y = Math.PI / 2; g.add(pin); }
    const door = box(0.12, 2.4, 1.4, '#8B5E34'); door.position.set(-W / 2 + 0.2, 1.2, 3); g.add(door);
    const knob = sph(0.08, '#FFC53D', 8); knob.position.set(-W / 2 + 0.3, 1.2, 2.5); g.add(knob);
    const mat = mesh(new THREE.CircleGeometry(1, 24), toon('#FFC53D'), false); mat.rotation.x = -Math.PI / 2; mat.position.set(-W / 2 + 1.3, 0.03, 3); g.add(mat);
    this.spots.push({ id: 'room-exit', x: o.x - W / 2 + 1.3, z: o.z + 3, r: 1.6, label: 'EXIT' });
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const b = sph(1 + Math.random(), '#6FB64C', 12); b.position.set(Math.cos(a) * 16, 0.4, Math.sin(a) * 14); g.add(b); }
  }
  guestGroup = new THREE.Group();
  // дім іншого гравця, до якого прийшли в гості
  async buildGuestHome(d: { room: RoomItem[]; level: number; wall: string; floor: string; rooms?: HomeRooms }) {
    const o = { x: ROOM.x - 160, z: ROOM.z }; this.origins.guesthome = o;
    const g = this.guestGroup; g.clear(); g.position.set(o.x, 0, o.z); if (!g.parent) this.scene.add(g);
    this.spots = this.spots.filter((sp) => !(sp.id === 'room-exit' && Math.abs(sp.x - o.x) < 15 && Math.abs(sp.z - o.z) < 15));
    const [W, D] = HOME_SIZE[Math.max(1, d.level)] ?? [ROOM.w, ROOM.d]; this.sizes.guesthome = { w: W, d: D };
    const FL: Record<string, [string, string]> = { 'floor-light': ['#D9B38C', '#CFA67C'], 'floor-dark': ['#8B5E34', '#7A5230'], 'floor-tiles': ['#F4F1E8', '#E0DCD0'], 'floor-carpet': ['#8EC9F5', '#86BFEA'], 'floor-pink': ['#F7B7C8', '#F0AABD'] };
    const fl = FL[d.floor] ?? FL['floor-light']; const keep = this.homeWall; this.homeWall = d.wall;
    this.buildShell(g, o, fl[0], fl[1], '#F3E7D3', undefined, W, D); this.dressRoom('home', g, W, D); this.homeWall = keep;
    const scenes = await pack('furn'); const cols: { x: number; z: number; r: number }[] = []; this.roomCols.guesthome = cols; buildRoomParts(g, o, d.rooms, W, D, cols);
    (d.room ?? []).slice(0, 80).forEach((it) => {
      const src = it.f.startsWith('x-') ? null : scenes.get(it.f); if (!src && !it.f.startsWith('x-')) return;
      const gg = new THREE.Group(); const inner = new THREE.Group(); if (src) { src.children.forEach((c) => inner.add(c.clone(true))); inner.scale.setScalar(FK); } else inner.add(codeItem(it.f)); gg.add(inner);
      const b = new THREE.Box3().setFromObject(inner); const c = b.getCenter(new THREE.Vector3()); inner.position.set(-c.x, -b.min.y, -c.z);
      gg.position.set(Math.max(-W / 2 + 0.5, Math.min(W / 2 - 0.5, it.x)), 0, Math.max(-D / 2 + 0.5, Math.min(D / 2 - 0.5, it.z))); gg.rotation.y = it.r; g.add(gg);
      const sz = b.getSize(new THREE.Vector3()); if (!/^rug/.test(it.f) && sz.y > 0.4) cols.push({ x: o.x + gg.position.x, z: o.z + gg.position.z, r: Math.max(0.2, Math.min(sz.x, sz.z) / 2 * 0.9) });
    });
  }
  homeKey = ''; homeWall = ''; homeRooms: HomeRooms | undefined; partCol: { x: number; z: number; r: number }[] = [];
  // мій дім усередині: розмір залежить від будинку, шпалери й підлога купуються в магазині
  setHome(level: number, wall: string, floor: string, rooms?: HomeRooms) {
    const key = `${level}|${wall}|${floor}|${JSON.stringify(rooms ?? null)}`; if (key === this.homeKey) return; this.homeKey = key; this.homeWall = wall; this.homeRooms = rooms;
    const g = this.roomGroup; [...g.children].forEach((c) => { if (c !== this.roomItems) g.remove(c); });
    this.spots = this.spots.filter((sp) => !(sp.id === 'room-exit' && Math.abs(sp.x - ROOM.x) < 15 && Math.abs(sp.z - ROOM.z) < 15));
    const [W, D] = HOME_SIZE[Math.max(1, level)] ?? [ROOM.w, ROOM.d]; this.sizes.home = { w: W, d: D };
    if (this.roomId === 'home') { this.curW = W; this.curD = D; }
    const FL: Record<string, [string, string]> = { 'floor-light': ['#D9B38C', '#CFA67C'], 'floor-dark': ['#8B5E34', '#7A5230'], 'floor-tiles': ['#F4F1E8', '#E0DCD0'], 'floor-carpet': ['#8EC9F5', '#86BFEA'], 'floor-pink': ['#F7B7C8', '#F0AABD'] };
    const fl = FL[floor] ?? FL['floor-light'];
    this.buildShell(g, ROOM, fl[0], fl[1], '#F3E7D3', undefined, W, D);
    this.dressRoom('home', g, W, D);
    this.partCol = []; buildRoomParts(g, ROOM, rooms, W, D, this.partCol);
  }
  buildRoom() {
    const g = this.roomGroup; g.position.set(ROOM.x, 0, ROOM.z); this.scene.add(g); g.add(this.roomItems); this.scene.add(this.propsGroup);
    this.setHome(1, '', 'floor-light');
    this.origins.home = { x: ROOM.x, z: ROOM.z };
    [...INTERIORS, ...HOUSE_DEFS].forEach((d, i) => { const o = { x: ROOM.x, z: ROOM.z + 150 * (i + 1) }; this.origins[d.id] = o; void this.buildInterior(d, o); });
  }
  async buildInterior(d: IDef, o: { x: number; z: number }) {
    const g = new THREE.Group(); g.position.set(o.x, 0, o.z); this.scene.add(g);
    const W = d.w ?? ROOM.w, D = d.d ?? ROOM.d; this.sizes[d.id] = { w: W, d: D };
    let wall = d.wall;
    if (d.model) { const c = await modelColors('sub', d.model); if (c[0]) wall = c[0]; }
    this.buildShell(g, o, d.floor[0], d.floor[1], wall, d.title, W, D, FLOOR_PAT[d.id]);
    this.dressRoom(d.id, g, W, D);
    const cols: { x: number; z: number; r: number }[] = []; this.roomCols[d.id] = cols;
    this.spots.push({ id: d.job, x: o.x + d.spot[0], z: o.z + d.spot[1], r: 1.8, label: d.npc ? d.npc[0] : d.title ?? '' });
    const scenes = await pack('furn');
    const tops: number[] = [];
    d.items.forEach(([f, x, z, r, on]) => {
      const src = f.startsWith('x-') ? null : scenes.get(f); if (!src && !f.startsWith('x-')) { tops.push(0); return; }
      const it = new THREE.Group(); const inner = new THREE.Group(); if (src) { src.children.forEach((c) => inner.add(c.clone(true))); inner.scale.setScalar(FK); } else inner.add(codeItem(f)); it.add(inner);
      const b = new THREE.Box3().setFromObject(inner); const c = b.getCenter(new THREE.Vector3()); inner.position.set(-c.x, -b.min.y, -c.z);
      it.traverse((q) => { const m = q as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => { const st = mt as THREE.MeshStandardMaterial; if (st.metalness !== undefined) { st.metalness = Math.min(st.metalness, 0.15); st.roughness = Math.max(st.roughness ?? 1, 0.45); if (st.map) st.map.anisotropy = 8; } }); } });
      const sz = b.getSize(new THREE.Vector3());
      const y = on !== undefined ? tops[on] ?? 0 : 0;
      it.position.set(x, y, z); it.rotation.y = r; g.add(it); tops.push(y + sz.y);
      const nm = itemName(f); if (nm && !/^rug/.test(f)) { const tg = wordTag(nm); tg.position.set(0, sz.y + 0.35, 0); it.add(tg); this.tags.push(tg); }
      const kind = useKind(f);
      if (kind && !(d.id !== 'house' && d.id !== 'tent' && d.id !== 'lighthouse' && kind === 'sit' && Math.hypot(x - d.spot[0], z - d.spot[1]) < 1.2)) {
        const seatY = kind === 'sit' ? y + sz.y * (/^(loungeSofa|loungeChair|loungeDesign)/.test(f) ? 0.38 : /^stoolBar/.test(f) ? 0.85 : 0.42) : y + sz.y;
        const front = kind === 'sit' || kind === 'sleep' ? 0 : 0.9;
        this.addUse(kind, o.x + x + Math.sin(r) * front, o.z + z + Math.cos(r) * front, seatY, kind === 'sit' || kind === 'sleep' ? r : r + Math.PI, d.id, kind === 'sit' ? 1.0 : 1.3, nm ?? undefined);
      }
      if (on === undefined && !/^rug/.test(f) && sz.y > 0.4) cols.push({ x: o.x + x, z: o.z + z, r: Math.max(0.3, Math.min(sz.x, sz.z) / 2 * 0.95) });
    });
    // господар за прилавком
    if (d.npc) {
      const rig = makeCat(d.npc[1], 0.9); rig.root.position.set(d.npc[2], 0, d.npc[3]); g.add(rig.root); this.keepers.push(rig);
      if (d.npc[4]) wearHat(rig, d.npc[4]);
    }
  }
  // ---- оформлення кімнат ----
  art(g: THREE.Group, t: THREE.Texture, w: number, h: number, x: number, y: number, z: number, ry = 0, back = false) {
    const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, polygonOffset: back, polygonOffsetFactor: back ? 1 : 0, polygonOffsetUnits: back ? 1 : 0 });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; g.add(p); return p;
  }
  wallpaper(g: THREE.Group, t: THREE.Texture, W = ROOM.w, D = ROOM.d) {
    t.repeat.set(5, 1.3); const b = this.art(g, t, W, 3.6, 0, 1.8, -D / 2 + 0.152, 0, true); b.material.transparent = false;
    const t2 = t.clone(); t2.needsUpdate = true; t2.repeat.set(4, 1.3); const l = this.art(g, t2, D, 3.6, -W / 2 + 0.152, 1.8, 0, Math.PI / 2, true); l.material.transparent = false;
  }
  lamps(g: THREE.Group, xs: number[], z: number, c: string) {
    xs.forEach((x) => { const cord = cyl(0.01, 0.01, 0.8, '#2B2B2B', 4); cord.position.set(x, 3.2, z); g.add(cord); const sh = mesh(new THREE.ConeGeometry(0.32, 0.3, 14, 1, true), new THREE.MeshToonMaterial({ color: c, side: THREE.DoubleSide, gradientMap: grad! }), false); sh.position.set(x, 2.7, z); g.add(sh); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: '#FFF3C2' })); bulb.position.set(x, 2.6, z); g.add(bulb); });
  }
  goods(g: THREE.Group, x0: number, x1: number, z: number, ys: number[], colors: string[], kind: 'box' | 'bread' | 'ball' | 'shirt' = 'box') {
    let k = 0;
    ys.forEach((y) => { for (let x = x0; x <= x1; x += 0.28) { const c = colors[k++ % colors.length]; let o: THREE.Mesh;
      if (kind === 'bread') { o = mesh(new THREE.CapsuleGeometry(0.08, 0.14, 4, 8), toon(c)); o.rotation.z = Math.PI / 2; }
      else if (kind === 'ball') o = sph(0.1, c, 10);
      else if (kind === 'shirt') { o = box(0.28, 0.34, 0.06, c); }
      else o = box(0.18, 0.22 + (k % 3) * 0.05, 0.14, c);
      o.position.set(x, y, z); g.add(o); } });
  }
  mural(text: string, colors: string[], x: number, z: number) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(-x, -z);
    const w = box(7.4, 2.8, 0.4, '#E9DCC3'); w.position.y = 1.4; g.add(w);
    const t = graffitiTex(text, colors, '#F4EEE2'); this.art(g, t, 7.2, 2.6, 0, 1.4, 0.21); const t2 = graffitiTex(text, [...colors].reverse(), '#F4EEE2'); this.art(g, t2, 7.2, 2.6, 0, 1.4, -0.21, Math.PI);
    this.scene.add(g); this.colliders.push({ x: x + Math.sin(g.rotation.y + Math.PI / 2) * 2.4, z: z + Math.cos(g.rotation.y + Math.PI / 2) * 2.4, r: 1.3 }, { x, z, r: 1.3 }, { x: x - Math.sin(g.rotation.y + Math.PI / 2) * 2.4, z: z - Math.cos(g.rotation.y + Math.PI / 2) * 2.4, r: 1.3 });
  }
  dressRoom(id: string, g: THREE.Group, W = ROOM.w, D = ROOM.d) {
    const BZ = -D / 2 + 0.17, LX = -W / 2 + 0.17, R = Math.PI / 2;
    const flagC = ['#E5484D', '#FFC53D', '#30A46C', '#3E7BFA', '#F76AA8', '#7C66DC'];
    // гірлянда з прапорців: лише вдома, у кафе й у школі
    if (['home', 'cafe', 'school', 'icecream'].includes(id)) [[-W / 2 + 0.2, -D / 2 + 0.3, W / 2 - 0.2, D / 2 - 1], [-W / 2 + 0.2, D / 2 - 1, W / 2 - 0.2, -D / 2 + 0.3]].forEach(([x0, z0, x1, z1], k) => { const n = 18; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; const y = 3.45 - Math.sin(t * Math.PI) * 0.5; const sh = new THREE.Shape(); sh.moveTo(-0.18, 0); sh.lineTo(0.18, 0); sh.lineTo(0, -0.38); sh.closePath(); const f = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: flagC[(i + k) % flagC.length], side: THREE.DoubleSide })); f.position.set(x, y, z); f.rotation.y = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2; g.add(f); } });
    // кульки в кутку
    if (['home', 'cafe'].includes(id)) [[W / 2 - 0.8, D / 2 - 1.2], [-W / 2 + 0.8, -D / 2 + 0.9]].forEach(([bx, bz], k) => { for (let i = 0; i < 3; i++) { const b = sph(0.28, flagC[(i + k * 2) % flagC.length], 14); b.scale.y = 1.15; b.position.set(bx + (i - 1) * 0.35, 2.4 + (i % 2) * 0.35, bz); g.add(b); const st = cyl(0.006, 0.006, 2.2, '#FFFFFF', 4); st.position.set(bx + (i - 1) * 0.2, 1.2, bz); g.add(st); } });
    // великий кольоровий килим
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const x2 = cv.getContext('2d')!; flagC.forEach((c, i) => { x2.fillStyle = c; x2.beginPath(); x2.arc(128, 128, 128 - i * 20, 0, Math.PI * 2); x2.fill(); }); const rt = new THREE.CanvasTexture(cv); rt.colorSpace = THREE.SRGBColorSpace;
    if (['cafe', 'school'].includes(id)) { const rug = new THREE.Mesh(new THREE.CircleGeometry(1.6, 40), new THREE.MeshBasicMaterial({ map: rt })); rug.rotation.x = -Math.PI / 2; rug.position.set(W * 0.18, 0.025, D * 0.2); g.add(rug); }
    if (id === 'post') {
      this.wallpaper(g, wallpaperTex('stripes', '#FFD6D1', '#FFB3AA'), W, D);
      this.art(g, posterTex({ title: 'SEND A SMILE', lines: ['Letters', 'Parcels', 'Postcards'], bg: '#FFF3A6', icons: [['envelope', '#FFFFFF'], ['heart', '#E5484D']] }), 1.5, 2.0, -2.2, 2.0, BZ);
      this.art(g, posterTex({ title: 'ISLAND MAP', lines: ['Sunny Street', 'Oak Street', 'Beach Road'], bg: '#BFE6FA', icons: [['star', '#FFC53D'], ['fish', '#F5862D'], ['sun', '#FFC53D']] }), 1.5, 2.0, 2.2, 2.0, BZ);
      this.art(g, graffitiTex('POST!', ['#E5484D', '#FFC53D', '#3E7BFA']), 5.2, 1.95, LX, 2.3, -1.6, R);
      const mb = box(0.7, 1.1, 0.6, '#E5484D'); mb.position.set(6.2, 0.55, -3.2); g.add(mb); const top = cyl(0.35, 0.35, 0.6, '#E5484D', 14); top.rotation.z = R; top.position.set(6.2, 1.1, -3.2); g.add(top);
      this.lamps(g, [-1.5, 1.5], -2.6, '#E5484D');
    }
    if (id === 'cafe') {
      this.wallpaper(g, wallpaperTex('dots', '#FFE3EE', '#FF8FB8'), W, D);
      this.art(g, chalkTex('MENU', boardLines([['cafe-cocoa', 'Hot chocolate'], ['cafe-latte', 'Coffee'], ['cafe-tea', 'Tea'], ['cafe-shake', 'Milkshake'], ['cafe-cupcake', 'Cupcake']])), 2.2, 1.65, -2.3, 2.05, BZ);
      this.art(g, posterTex({ title: 'CAT CAFE', lines: ['Fresh every day'], bg: '#FFE0EA', icons: [['cup', '#FFFFFF'], ['cat', '#F4A340']] }), 1.5, 2.0, 2.3, 2.0, BZ);
      this.art(g, neonTex('COFFEE', '#FF7EB6'), 1.9, 0.6, LX, 3.05, 3.0, R);
      this.art(g, graffitiTex('YUM!', ['#F76AA8', '#FFC53D', '#30A46C']), 5.2, 1.95, LX, 2.3, -1.4, R);
      [[-3.6, 1.6], [1.4, 2.2], [4.8, 0]].forEach(([x, z]) => { const c = cyl(0.08, 0.06, 0.14, '#FFFFFF', 10); c.position.set(x + 0.15, 0.97, z); g.add(c); const cake = sph(0.1, '#F7A1B5', 8); cake.position.set(x - 0.2, 0.97, z + 0.1); g.add(cake); });
      this.lamps(g, [-1.5, 0, 1.5], -2.6, '#F76AA8');
    }
    if (id === 'store') {
      this.wallpaper(g, wallpaperTex('checks', '#ECE6FF', '#C9B8FF'), W, D);
      this.art(g, posterTex({ title: 'BIG SALE!', lines: ['Bikes', 'Toys', 'Pets'], bg: '#E5484D', fg: '#FFFFFF', icons: [['star', '#FFC53D'], ['star', '#FFFFFF']] }), 1.5, 2.0, -2.2, 2.0, BZ);
      this.art(g, posterTex({ title: 'NEW TOYS', lines: ['Fun for everyone'], bg: '#FFF3A6', icons: [['balloon', '#3E7BFA'], ['balloon', '#F76AA8'], ['star', '#30A46C']] }), 1.5, 2.0, 0.4, 2.0, BZ);
      this.art(g, graffitiTex('MURLY', ['#7C66DC', '#F76AA8', '#FFC53D']), 5.2, 1.95, LX, 2.3, -1.4, R);
      this.goods(g, -6.15, -3.5, -4.85, [0.45, 1.05, 1.65], ['#E5484D', '#FFC53D', '#3E7BFA', '#30A46C', '#F76AA8', '#7C66DC']);
      this.lamps(g, [-1.5, 1.5], -2.6, '#7C66DC');
    }
    if (id === 'bakery') {
      this.wallpaper(g, wallpaperTex('stripes', '#FFF1CC', '#FFD36E'), W, D);
      this.art(g, posterTex({ title: 'FRESH BREAD', lines: ['Every morning'], bg: '#F3D27A', icons: [['bread', '#C68A4A'], ['bread', '#E8B46A']] }), 1.5, 2.0, -1.1, 2.0, BZ);
      this.art(g, chalkTex('TODAY', boardLines([['cafe-choccake', 'Chocolate cake'], ['cafe-cupcake', 'Cupcake'], ['bread', 'Bread'], ['croissant', 'Croissant'], ['cafe-cinnamon', 'Cinnamon bun']])), 2.0, 1.5, 1.6, 2.05, BZ);
      this.art(g, graffitiTex('YUMMY', ['#F5862D', '#F76AA8', '#7A4E25']), 5.2, 1.95, LX, 2.3, -1.4, R);
      this.goods(g, 2.6, 4.2, -4.85, [1.15], ['#C68A4A', '#E8B46A', '#8B5E34'], 'bread');
      this.lamps(g, [-1.5, 1.5], -2.6, '#F5862D');
    }
    if (id === 'boutique') {
      this.wallpaper(g, wallpaperTex('hearts', '#E2F7EA', '#FF9CC2'), W, D);
      this.art(g, posterTex({ title: 'NEW STYLE', lines: ['Spring collection'], bg: '#F7B7C8', icons: [['shirt', '#3E7BFA'], ['shirt', '#FFC53D'], ['shirt', '#30A46C']] }), 1.5, 2.0, 0.2, 2.0, BZ);
      this.art(g, graffitiTex('FASHION', ['#F76AA8', '#7C66DC', '#30A46C']), 5.2, 1.95, LX, 2.3, -2.6, R);
      const mir = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.9), new THREE.MeshStandardMaterial({ color: '#DCEFFA', roughness: 0.05, metalness: 0.3 })); mir.position.set(LX + 0.02, 1.2, 0.6); mir.rotation.y = R; g.add(mir);
      const fr = box(0.06, 2.05, 1.15, '#FFC53D'); fr.position.set(LX - 0.01, 1.2, 0.6); g.add(fr);
      // одяг на вішаках з цінниками (ціни з магазину STYLE)
      [[-4.8, -4.6], [-3.6, -4.6], [-2.4, -4.6], [3.4, -4.6], [4.6, -4.6], [5.4, 0.4]].forEach(([x, z], i) => { const sh = clothesOnHanger(['#F76AA8', '#3E7BFA', '#FFC53D', '#30A46C', '#7C66DC', '#E5484D'][i], i === 3, i === 0); sh.position.set(x, 1.55, z + 0.22); g.add(sh);
        const it = STYLE.find((q) => q.id === ['top-hoodie', 'top-jumper', 'top-jacket', 'top-stripes', 'top-fluffy', 'top-sporty'][i]); if (it) { const tg = new THREE.Sprite(new THREE.SpriteMaterial({ map: priceTag(it.en, it.price) })); tg.scale.set(0.6, 0.24, 1); tg.position.set(x, 0.85, z + 0.3); g.add(tg); } });
      this.lamps(g, [-1, 1], -2.6, '#30A46C');
    }
    if (id.startsWith('house')) {
      this.wallpaper(g, wallpaperTex('waves', '#E3F0FA', '#A9CDEB'), W, D);
      this.art(g, posterTex({ title: 'HOME SWEET HOME', bg: '#FFF8D6', icons: [['heart', '#E5484D'], ['cat', '#F7F3EA'], ['heart', '#F76AA8']], w: 512, h: 256 }), 2, 1, -1, 2.6, BZ);
      [[-5, 1.9, '#F4A340'], [-5, 0.5, '#9AA3AE']].forEach(([z, y, c]) => this.art(g, posterTex({ title: '', bg: '#FFFFFF', icons: [['cat', c as string]], w: 256, h: 256, frame: '#8B5E34' }), 0.7, 0.7, LX, y as number + 0.2, z as number + 3, R));
      const clock = cyl(0.35, 0.35, 0.06, '#FFFFFF', 24); clock.rotation.x = R; clock.position.set(2.8, 2.6, BZ); g.add(clock); const hand1 = box(0.03, 0.22, 0.02, '#1A1A1A'); hand1.position.set(2.8, 2.7, BZ + 0.05); g.add(hand1); const hand2 = box(0.16, 0.03, 0.02, '#1A1A1A'); hand2.position.set(2.87, 2.6, BZ + 0.05); g.add(hand2);
    }
    if (id === 'lighthouse') {
      this.wallpaper(g, wallpaperTex('waves', '#EAF5FF', '#8EC9F5'), W, D);
      this.art(g, posterTex({ title: 'KEEP THE LIGHT ON', lines: ['Ships need us'], bg: '#BFE6FA', icons: [['anchor', '#3E7BFA'], ['fish', '#F5862D']] }), 1.5, 2.0, -1.2, 2.0, BZ);
      this.art(g, graffitiTex('AHOY!', ['#3E7BFA', '#E5484D', '#FFFFFF']), 5.2, 1.95, LX, 2.3, -2.4, R);
      const wheel = new THREE.Group(); wheel.add(mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 24), toon('#8B5E34'))); for (let i = 0; i < 8; i++) { const sp = box(0.05, 1.3, 0.05, '#8B5E34'); sp.rotation.z = (i / 8) * Math.PI; wheel.add(sp); } wheel.position.set(LX + 0.1, 1.6, 1); wheel.rotation.y = R; g.add(wheel);
    }
    if (id === 'supermarket') {
      this.wallpaper(g, wallpaperTex('checks', '#FFFFFF', '#FFE0E3'), W, D);
      this.art(g, posterTex({ title: 'FRESH FOOD', lines: ['Fruit, bread, milk', 'and much more!'], bg: '#BDE5C4', icons: [['star', '#FFC53D'], ['fish', '#3E7BFA'], ['bread', '#C68A4A']] }), 1.5, 2.0, LX, 2.0, 0, R);
      const o = g.position;
      SHELVES.forEach((sh, i) => {
        const row = i < 4 ? 0 : 1; const x = -6.6 + (i % 4) * 4.2 + 0.6, z = row ? 0.2 : -4.4;
        const u = new THREE.Group(); u.position.set(x, 0, z); g.add(u);
        const back = box(3.4, 2.3, 0.1, '#F4F1E8'); back.position.set(0, 1.15, -0.4); u.add(back);
        [-1.7, 1.7].forEach((sx) => { const side = box(0.08, 2.3, 0.85, sh.c); side.position.set(sx, 1.15, 0); u.add(side); });
        [0.15, 0.8, 1.45, 2.1].forEach((y) => { const pl = box(3.4, 0.06, 0.85, '#FFFFFF'); pl.position.set(0, y, 0); u.add(pl); });
        const top = box(3.5, 0.35, 0.15, sh.c); top.position.set(0, 2.45, 0.38); u.add(top);
        const lab = sign(sh.en.toUpperCase(), sh.c, '#FFFFFF', 3.2); lab.position.set(0, 2.85, 0.3); u.add(lab);
        const prods = PRODUCTS.filter((p) => p.cat === sh.id);
        [0.2, 0.85, 1.5].forEach((y, lv) => { for (let k = 0; k < 6; k++) { const pr = prods[(k + lv * 2) % prods.length]; const pid = pr.id; void productObj(pid, 0.42).then((ob) => { ob.position.set(-1.4 + k * 0.56, y, 0.1); u.add(ob); });
          // цінник на краю полиці: назва англійською і ціна в монетках
          const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.2), new THREE.MeshBasicMaterial({ map: priceTag(pr.en, pr.price) })); tag.position.set(-1.4 + k * 0.56, y - 0.07, 0.435); u.add(tag); } });
        this.roomColsExtra.push({ room: 'supermarket', x: o.x + x, z: o.z + z, r: 1.0 }, { room: 'supermarket', x: o.x + x - 1.2, z: o.z + z, r: 0.8 }, { room: 'supermarket', x: o.x + x + 1.2, z: o.z + z, r: 0.8 });
        this.spots.push({ id: `shelf:${sh.id}`, x: o.x + x, z: o.z + z + 1.4, r: 1.4, label: sh.en });
        this.shelfPos[sh.id] = { x: o.x + x, z: o.z + z };
      });
    }
    if (id === 'school') {
      this.wallpaper(g, wallpaperTex('stars', '#FFF8E1', '#FFE08A'), W, D);
      this.art(g, chalkTex('TODAY: ENGLISH', ['Hello! = Привіт!', 'I am a cat.', 'She is happy.', 'We like books!']), 4.2, 2.0, -1.2, 2.2, BZ);
      this.art(g, posterTex({ title: 'A B C', lines: ['apple  ball  cat', 'dog  egg  fish'], bg: '#BDE5C4', icons: [['star', '#FFC53D'], ['cat', '#F4A340'], ['fish', '#3E7BFA']] }), 1.5, 2.0, 2.8, 2.0, BZ);
      this.art(g, graffitiTex('LEARN & PLAY', ['#7C66DC', '#30A46C', '#F5862D']), 5.2, 1.9, LX, 2.3, -1.6, R);
    }
    if (id === 'tent') {
      this.wallpaper(g, wallpaperTex('stripes', '#E9E2C3', '#C8DB8F'), W, D);
      this.art(g, graffitiTex('CAMP MURLY', ['#30A46C', '#F5862D', '#FFC53D']), 5.6, 1.9, 0.5, 2.3, BZ);
      this.art(g, posterTex({ title: 'NIGHT SKY', lines: ['Look at the stars!'], bg: '#1E2A4A', fg: '#FFFFFF', icons: [['star', '#FFC53D'], ['star', '#FFFFFF'], ['star', '#FFC53D']] }), 1.5, 2.0, LX, 2.0, -2.2, R);
    }
    if (id === 'home') {
      const WP: Record<string, ['stripes' | 'dots' | 'checks' | 'waves' | 'stars' | 'hearts' | 'bricks', string, string]> = { 'wall-stripes': ['stripes', '#FFD6D1', '#FFB3AA'], 'wall-dots': ['dots', '#E3F0FA', '#8EC9F5'], 'wall-stars': ['stars', '#FFF3DA', '#FFD36E'], 'wall-hearts': ['hearts', '#FFF0F5', '#FF9CC2'], 'wall-checks': ['checks', '#E2F7EA', '#A8EBCB'], 'wall-waves': ['waves', '#E3F0FA', '#8EC9F5'], 'wall-bricks': ['bricks', '#E07A5F', '#F4EEE2'] };
      const wp = WP[this.homeWall]; if (wp) this.wallpaper(g, wallpaperTex(wp[0], wp[1], wp[2]), W, D);
      this.art(g, posterTex({ title: 'MY HOME', bg: '#FFE08A', icons: [['heart', '#E5484D'], ['star', '#FFFFFF']], w: 512, h: 256 }), 2, 1, 0, 3.0, BZ);
    }
    this.themeDecor(id, g, W, D);
  }
  // ---- тематичні меблі й декор: кожне місце своє ----
  themeDecor(id: string, g: THREE.Group, W: number, D: number) {
    const BZ = -D / 2 + 0.17, R = Math.PI / 2;
    const put = (o: THREE.Object3D, x: number, y: number, z: number, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
    const prod = (pid: string, sz: number, x: number, y: number, z: number, ry = 0) => { void productObj(pid, sz).then((ob) => put(ob, x, y, z, ry)); };
    const globeLamp = (x: number, z: number, c: string, y = 3.0) => { const w = cyl(0.01, 0.01, 3.4 - y, '#555555', 4); w.position.set(x, (3.4 + y) / 2 + 0.2, z); g.add(w); const b = mesh(new THREE.SphereGeometry(0.28, 16, 12), new THREE.MeshToonMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: 0.35 })); b.position.set(x, y, z); g.add(b); };
    if (id === 'post') {
      // стіна з комірками для листів
      const wall = new THREE.Group(); const frame = box(2.6, 1.7, 0.4, '#8B5E34'); frame.position.y = 0.85; wall.add(frame);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const hole = box(0.36, 0.32, 0.05, '#5A3E22'); hole.position.set(-1.05 + c * 0.42, 0.25 + r * 0.4, 0.2); wall.add(hole); if ((r * 6 + c) % 3 !== 1) { const env = box(0.28, 0.18, 0.02, ['#FFFFFF', '#FFE08A', '#BFE6FA', '#F7B7C8'][(r + c) % 4]); env.position.set(-1.05 + c * 0.42, 0.28 + r * 0.4, 0.24); env.rotation.z = ((r + c) % 2 ? 0.15 : -0.1); wall.add(env); } }
      put(wall, -4.2, 1.0, BZ + 0.25);
      const cart = new THREE.Group(); const bin = box(1.0, 0.6, 0.6, '#3E7BFA'); bin.position.y = 0.55; cart.add(bin); [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].forEach(([x, z]) => { const wh = cyl(0.1, 0.1, 0.06, '#1A1A1A', 12); wh.rotation.x = R; wh.position.set(x, 0.12, z); cart.add(wh); }); for (let i = 0; i < 3; i++) { const pk = box(0.35, 0.25, 0.3, '#C8A77A'); pk.position.set(-0.25 + i * 0.25, 0.95 + (i % 2) * 0.1, 0); pk.rotation.y = i * 0.4; cart.add(pk); }
      put(cart, -5.4, 0, 0.4, 0.4);
      const sc = new THREE.Group(); sc.add(box(0.5, 0.08, 0.4, '#C9CED6')); const dial = cyl(0.14, 0.14, 0.04, '#FFFFFF', 16); dial.rotation.x = R; dial.position.set(0, 0.15, 0.2); sc.add(dial); put(sc, 1.6, 1.0, -2.6);
    }
    if (id === 'cafe') {
      // вітрина з тортами під скляним куполом
      [-1.6, 1.6].forEach((x, i) => { const st = cyl(0.3, 0.3, 0.05, '#FFFFFF', 20); st.position.set(x, 1.05, -2.55); g.add(st); prod(i ? 'cafe-strawcake' : 'cafe-cupcake', 0.9, x, 1.08, -2.55);
        { const it = menuPrice(i ? 'cafe-strawcake' : 'cafe-cupcake'); if (it) { const tg = tagMesh(it.en, it.price, 0.56); tg.position.set(x, 0.98, -2.2); g.add(tg); } } const dome = mesh(new THREE.SphereGeometry(0.34, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#E8F6FF', transparent: true, opacity: 0.35, roughness: 0.05 }), false); dome.position.set(x, 1.08, -2.55); g.add(dome); });
      // смугастий навіс над прилавком
      for (let i = 0; i < 8; i++) { const st = box(0.6, 0.06, 0.9, i % 2 ? '#FFFFFF' : '#F76AA8'); st.position.set(-2.1 + i * 0.6, 2.75, -3.9); st.rotation.x = 0.35; g.add(st); }
      [-4, -1.2, 1.8, 4.6].forEach((x, i) => globeLamp(x, 1.2, ['#FFB3D1', '#FFE08A', '#BDE5C4', '#C9B8FF'][i]));
    }
    if (id === 'store') {
      // магазин іграшок: піраміда кубиків, ведмедики, м'яч, ракета
      const cols = ['#E5484D', '#FFC53D', '#3E7BFA', '#30A46C', '#F76AA8', '#7C66DC'];
      let n = 0; for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - r; c++) { const b = box(0.45, 0.45, 0.45, cols[n++ % 6]); b.position.set(-1.6 + c * 0.47 + r * 0.235, 0.225 + r * 0.45, 3.4); b.rotation.y = (n % 2) * 0.15; g.add(b); }
      const ball = sph(0.5, '#E5484D', 20); ball.position.set(1.2, 0.5, 3.6); g.add(ball); const band = mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 30), toon('#FFFFFF')); band.position.copy(ball.position); band.rotation.y = 0.6; g.add(band);
      const rk = new THREE.Group(); const body = cyl(0.28, 0.32, 1.5, '#FFFFFF', 18); body.position.y = 1.0; rk.add(body); const nose = mesh(new THREE.ConeGeometry(0.28, 0.5, 18), toon('#E5484D')); nose.position.y = 2.0; rk.add(nose); const win = cyl(0.12, 0.12, 0.05, '#8EC9F5', 16); win.rotation.x = R; win.position.set(0, 1.3, 0.3); rk.add(win); for (let i = 0; i < 3; i++) { const fin = box(0.05, 0.5, 0.4, '#3E7BFA'); fin.position.set(Math.cos(i * 2.1) * 0.3, 0.35, Math.sin(i * 2.1) * 0.3); fin.rotation.y = -i * 2.1; rk.add(fin); } put(rk, 6.0, 0, 3.2);
      void model('furn', 'bear', 0.8).then((b) => { put(b, -4.6, 0, -3.7, 0.3); const b2 = b.clone(true); put(b2, -3.7, 0, -3.8, -0.2); b2.scale.multiplyScalar(0.75); });
      for (let i = 0; i < 9; i++) { const st = mesh(new THREE.OctahedronGeometry(0.15), new THREE.MeshToonMaterial({ color: '#FFC53D', emissive: new THREE.Color('#FFC53D'), emissiveIntensity: 0.3 })); st.position.set(-5 + i * 1.3, 3.0 + (i % 2) * 0.25, -1 + (i % 3)); g.add(st); }
    }
    if (id === 'bakery') {
      // цегляна піч із вогником
      const ov = new THREE.Group(); const bricks = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 1.2), new THREE.MeshToonMaterial({ map: wallpaperTex('bricks', '#C0603E', '#E8D2B0'), gradientMap: toon('#fff').gradientMap })); bricks.position.y = 1.0; ov.add(bricks);
      const mouth = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 20, 1, false, 0, Math.PI), toon('#2B1A10')); mouth.rotation.set(R, 0, R); mouth.position.set(0, 0.75, 0.6); ov.add(mouth); const fire = mesh(new THREE.ConeGeometry(0.22, 0.4, 8), new THREE.MeshBasicMaterial({ color: '#FF8A2E' })); fire.position.set(0, 0.6, 0.55); ov.add(fire);
      const chim = box(0.5, 1.4, 0.5, '#A34E32'); chim.position.set(0, 2.7, -0.2); ov.add(chim); put(ov, -6.0, 0, -3.6);
      // балки під стелею
      // полиця з хлібом на задній стіні замість балок (балки закривали огляд)
      { const sh = box(3.2, 0.08, 0.5, '#8B5E34'); sh.position.set(3.4, 2.2, -D / 2 + 0.45); g.add(sh); [2.2, 2.9, 3.6, 4.3].forEach((x, i) => { const pid = i % 2 ? 'bread' : 'croissant'; prod(pid, 0.6, x, 2.25, -D / 2 + 0.45); const it = menuPrice(pid); if (it) { const tg = tagMesh(it.en, it.price, 0.5); tg.position.set(x, 2.1, -D / 2 + 0.72); g.add(tg); } }); }
      // мішки борошна і справжній хліб на вітрині
      prod('flour', 1.2, -5.9, 0, 0.6, 0.3); prod('flour', 1.2, -5.3, 0, 1.2, -0.2); prod('sugar', 1.1, -5.9, 0, 1.6, 0.5);
      [-1.6, -0.8, 0, 0.8, 1.6].forEach((x, i) => { const pid = ['cafe-cupcake', 'cafe-donut', 'cafe-strawcake', 'cafe-cinnamon', 'cafe-choccake'][i]; prod(pid, 0.75, x, 1.02, -2.55, 0.2 * i);
        const it = menuPrice(pid); if (it) { const tg = tagMesh(it.en, it.price, 0.5); tg.position.set(x, 0.92, -2.27); g.add(tg); } });
      // вітрина зі склом
      { const glass = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.5, 0.5), new THREE.MeshPhysicalMaterial({ color: '#E8F6FF', transparent: true, opacity: 0.25, roughness: 0.05 })); glass.position.set(0, 1.27, -2.55); g.add(glass); }
    }
    if (id === 'boutique') {
      // манекени в сукнях
      [[-0.2, 3.6, '#F76AA8', 'top-dress'], [1.2, 3.9, '#7C66DC', 'top-tutu'], [2.6, 3.6, '#30A46C', 'top-cardigan']].forEach(([x, z, , sid]) => { const it = STYLE.find((q) => q.id === sid); if (it) { const tg = new THREE.Sprite(new THREE.SpriteMaterial({ map: priceTag(it.en, it.price) })); tg.scale.set(0.7, 0.28, 1); tg.position.set(x as number, 0.55, z as number); g.add(tg); } });
      [[-0.2, 3.6, '#F76AA8'], [1.2, 3.9, '#7C66DC'], [2.6, 3.6, '#30A46C']].forEach(([x, z, c]) => { const m0 = new THREE.Group(); const base = cyl(0.3, 0.3, 0.06, '#FFFFFF', 18); base.position.y = 0.03; m0.add(base); const pole = cyl(0.03, 0.03, 0.8, '#C9CED6', 6); pole.position.y = 0.45; m0.add(pole); const dress = mesh(new THREE.ConeGeometry(0.42, 1.0, 18), toon(c as string)); dress.position.y = 1.3; m0.add(dress); const torso = cyl(0.17, 0.22, 0.45, c as string, 14); torso.position.y = 1.95; m0.add(torso); const head = sph(0.16, '#F4EEE2', 14); head.position.y = 2.35; m0.add(head); put(m0, x as number, 0, z as number); });
      // примірочна з шторкою
      const fit = new THREE.Group(); const rod = cyl(0.03, 0.03, 1.6, '#C9A33A', 6); rod.rotation.z = R; rod.position.y = 2.4; fit.add(rod); for (let i = 0; i < 6; i++) { const f = box(0.26, 2.2, 0.05, i % 2 ? '#E5484D' : '#C8283C'); f.position.set(-0.65 + i * 0.26, 1.25, (i % 2) * 0.06); fit.add(f); } put(fit, 5.6, 0, 2.4, -R);
      // люстра
      const ch = new THREE.Group(); const ring = mesh(new THREE.TorusGeometry(0.6, 0.05, 8, 24), toon('#C9A33A')); ring.rotation.x = R; ch.add(ring); for (let i = 0; i < 8; i++) { const cr = mesh(new THREE.OctahedronGeometry(0.08), new THREE.MeshToonMaterial({ color: '#E8F6FF', emissive: new THREE.Color('#BFE6FA'), emissiveIntensity: 0.4 })); cr.position.set(Math.cos(i * 0.785) * 0.6, -0.15, Math.sin(i * 0.785) * 0.6); ch.add(cr); } put(ch, 0, 3.1, 1.2);
    }
    if (id === 'supermarket') {
      // візки біля входу
      for (let i = 0; i < 3; i++) { const c0 = new THREE.Group(); const bs = box(0.8, 0.5, 0.55, '#C9CED6'); bs.position.y = 0.75; c0.add(bs); const in0 = box(0.72, 0.45, 0.47, '#E5484D'); in0.position.y = 0.8; c0.add(in0); const hd = cyl(0.03, 0.03, 0.6, '#3E7BFA', 6); hd.rotation.x = R; hd.position.set(-0.45, 1.1, 0); c0.add(hd); [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]].forEach(([x, z]) => { const wh = cyl(0.07, 0.07, 0.05, '#1A1A1A', 10); wh.rotation.x = R; wh.position.set(x, 0.08, z); c0.add(wh); }); put(c0, -W / 2 + 3.2 + i * 0.45, 0, D / 2 - 1.9, 0.2); }
    }
    if (id === 'lighthouse') {
      const ring = new THREE.Group(); const t = mesh(new THREE.TorusGeometry(0.45, 0.14, 10, 24), toon('#FFFFFF')); ring.add(t); for (let i = 0; i < 4; i++) { const s0 = mesh(new THREE.TorusGeometry(0.45, 0.145, 10, 4, 0.5), toon('#E5484D')); s0.rotation.z = i * R; ring.add(s0); } put(ring, 2.5, 2.1, BZ + 0.1);
      const rope = mesh(new THREE.TorusGeometry(0.35, 0.09, 8, 20), toon('#C8A77A')); rope.rotation.x = R; rope.position.set(5, 0.1, 3); g.add(rope); const rope2 = rope.clone(); rope2.position.y = 0.25; rope2.scale.setScalar(0.8); g.add(rope2);
      const lan = new THREE.Group(); lan.add(box(0.4, 0.06, 0.4, '#2B2B2B')); const gl = mesh(new THREE.BoxGeometry(0.34, 0.45, 0.34), new THREE.MeshToonMaterial({ color: '#FFE08A', emissive: new THREE.Color('#FFC53D'), emissiveIntensity: 0.6 })); gl.position.y = 0.26; lan.add(gl); const tp = mesh(new THREE.ConeGeometry(0.28, 0.2, 4), toon('#2B2B2B')); tp.position.y = 0.58; tp.rotation.y = Math.PI / 4; lan.add(tp); put(lan, -4, 0, 3);
    }
    if (id === 'tent') {
      ['#3E7BFA', '#30A46C'].forEach((c, i) => { const bag = mesh(new THREE.CapsuleGeometry(0.35, 1.4, 6, 12), toon(c)); bag.rotation.x = R; bag.scale.y = 0.4; bag.position.set(-2 + i * 1.2, 0.18, 1.5); g.add(bag); const pil = box(0.6, 0.15, 0.35, '#FFFFFF'); pil.position.set(-2 + i * 1.2, 0.3, 0.6); g.add(pil); });
      const lan = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.35, 12), new THREE.MeshToonMaterial({ color: '#FFE08A', emissive: new THREE.Color('#FFC53D'), emissiveIntensity: 0.7 })); lan.position.set(1.5, 0.2, 1.4); g.add(lan);
    }
    if (id === 'school') {
      const gl = new THREE.Group(); const st = cyl(0.05, 0.25, 0.6, '#8B5E34', 10); st.position.y = 0.3; gl.add(st); const earth = sph(0.4, '#3E7BFA', 20); earth.position.y = 1.0; gl.add(earth); for (let i = 0; i < 5; i++) { const land = sph(0.14, '#30A46C', 8); land.scale.set(1.4, 0.5, 1); land.position.set(Math.cos(i * 1.3) * 0.34, 1.0 + Math.sin(i * 2) * 0.2, Math.sin(i * 1.3) * 0.34); gl.add(land); } put(gl, 5.6, 0, -3.8);
      ['#FFC53D', '#E5484D', '#3E7BFA'].forEach((c, i) => { const p0 = new THREE.Group(); const b = cyl(0.12, 0.12, 1.6, c, 6); b.position.y = 0.8; p0.add(b); const tip = mesh(new THREE.ConeGeometry(0.12, 0.3, 6), toon('#F3D9B1')); tip.position.y = 1.75; p0.add(tip); const lead = mesh(new THREE.ConeGeometry(0.04, 0.1, 6), toon('#1A1A1A')); lead.position.y = 1.93; p0.add(lead); put(p0, -5.8 + i * 0.35, 0, 3.6); });
    }
  }
  // ---- предмети, якими можна користуватися ----
  addUse(kind: string, x: number, z: number, y: number, rot: number, room: string, r = 1.3, name?: string) {
    const id = `use:${this.useN++}`; this.useMeta[id] = { kind, x, z, y, rot, room, name };
    this.spots.push({ id, x, z, r, label: USE[kind] ?? kind }); return id;
  }
  clearUses(room: string) { const ids = Object.keys(this.useMeta).filter((k) => this.useMeta[k].room === room); ids.forEach((k) => delete this.useMeta[k]); this.spots = this.spots.filter((s) => !ids.includes(s.id)); }
  setPose(kind: Pose['kind'] | null, m?: { x: number; z: number; y: number; rot: number }) {
    if (!kind || !m) { this.endPose(); return; }
    this.pose = { kind, ...m }; this.goal = null; if (this.goalRing) this.goalRing.visible = false; this.vel.set(0, 0, 0);
  }
  endPose() {
    if (!this.pose) return; this.pose = null; const h = this.hero;
    h.root.rotation.set(0, this.heroRot, 0); h.legL.rotation.x = h.legR.rotation.x = 0; h.legL.position.y = h.legR.position.y = (h.root.userData.legY ?? 0.14); h.body.rotation.set(0, 0, 0);
    this.ev.onPoseEnd?.();
  }
  applyPose(t: number) {
    const p = this.pose!; const h = this.hero;
    if (p.kind === 'sit' || p.kind === 'ground' || p.kind === 'swing') {
      const sw = p.kind === 'swing' ? Math.sin(t * 2.4) * 0.5 : 0;
      h.root.position.set(p.x + Math.sin(p.rot) * sw, p.y + (p.kind === 'swing' ? Math.abs(sw) * 0.3 : 0), p.z + Math.cos(p.rot) * sw);
      h.legL.rotation.x = h.legR.rotation.x = -1.4; h.legL.position.y = h.legR.position.y = (h.root.userData.legY ?? 0.14) + 0.16; h.legL.position.z = h.legR.position.z = 0.15;
      h.body.position.y = 0; h.body.rotation.x = p.kind === 'swing' ? -sw * 0.3 : 0; h.body.scale.set(1, 1, 1);
      h.armL.rotation.x = h.armR.rotation.x = p.kind === 'swing' ? -2.4 : -0.3; h.armL.rotation.z = -0.35; h.armR.rotation.z = 0.35;
    }
    if (p.kind === 'sleep') { h.root.position.set(p.x, p.y + 0.45, p.z); h.root.rotation.set(0, p.rot, Math.PI / 2 * 0.92); h.body.rotation.set(0, 0, 0); h.body.position.y = Math.sin(t * 1.5) * 0.02; h.armL.rotation.x = h.armR.rotation.x = 0; }
    if (p.kind === 'use') { h.root.position.set(p.x, 0, p.z); h.armR.rotation.x = -1.1 + Math.sin(t * 7) * 0.35; h.armL.rotation.x = -0.9 + Math.cos(t * 7) * 0.3; h.body.rotation.z = Math.sin(t * 3) * 0.04; }
    if (p.kind === 'swim') { h.root.position.set(p.x + Math.sin(t * 0.8) * 0.6, p.y - 0.35 + Math.sin(t * 3) * 0.05, p.z); h.armL.rotation.x = Math.sin(t * 6) * 1.6; h.armR.rotation.x = -Math.sin(t * 6) * 1.6; h.armL.rotation.z = -1.2; h.armR.rotation.z = 1.2; }
  }
  // хмаринка над головою
  speechTex(text: string, bg = '#FFFFFF') {
    const cv = document.createElement('canvas'); cv.width = 384; cv.height = 160; const x = cv.getContext('2d')!;
    x.fillStyle = bg; x.strokeStyle = '#1A1A1A'; x.lineWidth = 8; x.beginPath(); x.roundRect(8, 8, 368, 110, 40); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(170, 114); x.lineTo(192, 150); x.lineTo(214, 114); x.fill(); x.stroke(); x.fillStyle = bg; x.fillRect(172, 106, 40, 12);
    x.fillStyle = '#1A1A1A'; x.font = '800 56px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 192, 64, 340);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  bubble(text: string, secs = 2.5, bg = '#FFFFFF') {
    if (this.bubbleObj) { this.hero.root.remove(this.bubbleObj); this.bubbleObj = null; }
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.speechTex(text, bg), depthTest: false })); sp.scale.set(1.9, 0.8, 1); sp.position.y = 2.75; sp.renderOrder = 10;
    this.hero.root.add(sp); this.bubbleObj = sp; this.bubbleT = secs;
  }
  npcBubble(i: number, text: string, bg = '#FFE0EA') {
    const n = this.npcs[i]; if (!n) return; const old = this.npcBubbles[i]; if (old) n.rig.root.remove(old);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.speechTex(text, bg), depthTest: false })); sp.scale.set(1.9, 0.8, 1); sp.position.y = 2.6; n.rig.root.add(sp); this.npcBubbles[i] = sp;
    window.setTimeout(() => { if (this.npcBubbles[i] === sp) { n.rig.root.remove(sp); this.npcBubbles[i] = null; } }, 2600);
  }
  setName(name: string) {
    if (this.nameTag) { this.hero.root.remove(this.nameTag); this.nameTag = null; }
    if (!name) return; const sp = sign(name, '#1A1A1A', '#FFFFFF', 1.6); sp.position.y = 2.25; (sp.material as THREE.SpriteMaterial).depthTest = false; sp.renderOrder = 9; this.hero.root.add(sp); this.nameTag = sp;
  }
  npcDance(i: number) { this.npcDanceT[i] = 3; }
  toggleFollow(i: number) { if (this.followers.has(i)) this.followers.delete(i); else this.followers.add(i); return this.followers.has(i); }
  skipToMorning() { this.dayP = 0.02; }
  enterRoom(id: string) {
    const o = this.origins[id]; if (!o || this.inside) return;
    this.outPos.copy(this.heroPos); this.inside = true; this.roomId = id; this.cur = o; this.curW = this.sizes[id]?.w ?? ROOM.w; this.curD = this.sizes[id]?.d ?? ROOM.d;
    this.heroPos.set(o.x - this.curW / 2 + 2.2, 0, o.z + 3); this.vel.set(0, 0, 0); this.camYaw = 0.3; this.camPitch = 0.62; this.camDist = 8.5; this.cam.position.set(o.x, 8, o.z + 11);
    if (this.pet) this.petPos.copy(this.heroPos); this.goal = null; if (this.goalRing) this.goalRing.visible = false;
    try { this.buildBackdrop(o, this.curW, this.curD); } catch { /* */ }
  }
  enterHome() { this.enterRoom('home'); }
  // вид з вікна: навколо кімнати ставимо копії справжніх сусідніх будинків, доріг і ліхтарів з міста
  backdrop = new THREE.Group();
  buildBackdrop(o: { x: number; z: number }, W: number, D: number) {
    this.backdrop.clear(); if (!this.backdrop.parent) this.scene.add(this.backdrop);
    const R = 48; const out = this.outPos.clone();
    const skip = (x: THREE.Object3D) => x.userData.rig || x.userData.cloud || (x as THREE.Light).isLight || x === this.backdrop || x === this.roomGroup || x === this.guestGroup || x === this.propsGroup || x === this.water;
    // 1) збираємо речі міста поруч
    const items: { obj: THREE.Object3D; c: THREE.Vector3; s: THREE.Vector3; bb: THREE.Box3 }[] = [];
    const visit = (obj: THREE.Object3D, depth: number) => {
      if (items.length > 600 || skip(obj) || !obj.visible) return;
      const bb = new THREE.Box3().setFromObject(obj); if (bb.isEmpty()) return; const sz = bb.getSize(new THREE.Vector3()); const c = bb.getCenter(new THREE.Vector3());
      if (c.x > 250) return;
      if (sz.x > 40 || sz.z > 40) { if (depth < 3) obj.children.forEach((ch) => visit(ch, depth + 1)); return; }
      if (Math.hypot(c.x - out.x, c.z - out.z) > R + 12) return;
      items.push({ obj, c, s: sz, bb });
    };
    this.scene.children.slice().forEach((ch) => visit(ch, 0));
    // 2) будівля, в яку ми зайшли: найбільша поруч із дверима; кімната стає на її місце
    let me: (typeof items)[number] | null = null;
    for (const it of items) { if (it.s.y < 2.5) continue; const d = Math.hypot(it.c.x - out.x, it.c.z - out.z); if (d > 13) continue; if (!me || it.s.x * it.s.y * it.s.z > me.s.x * me.s.y * me.s.z) me = it; }
    const at = me ? me.c.clone() : out;
    const dx = o.x - at.x, dz = o.z - at.z;
    const room = new THREE.Box3(new THREE.Vector3(o.x - W / 2 - 1.2, -1, o.z - D / 2 - 1.2), new THREE.Vector3(o.x + W / 2 + 1.2, 60, o.z + D / 2 + 1.2));
    for (const it of items) {
      if (it === me) continue;
      if (Math.hypot(it.c.x - at.x, it.c.z - at.z) > R) continue;
      const flat = it.s.y < 0.35;
      if (me && !flat && Math.abs(it.c.x - at.x) < me.s.x / 2 + 0.5 && Math.abs(it.c.z - at.z) < me.s.z / 2 + 0.5) continue; // вивіска й декор самої будівлі
      const moved = it.bb.clone().translate(new THREE.Vector3(dx, 0, dz)); if (!flat && moved.intersectsBox(room)) continue;
      // камера дивиться спереду: високі речі між камерою й кімнатою не ставимо, щоб не закривали огляд
      { const mc = moved.getCenter(new THREE.Vector3()); if (!flat && it.s.y > 1.2 && mc.z > o.z + D / 2 - 1 && mc.z < o.z + D / 2 + 18 && Math.abs(mc.x - o.x) < W / 2 + 10) continue; }
      it.obj.updateWorldMatrix(true, false); const cl = it.obj.clone(true);
      it.obj.matrixWorld.decompose(cl.position, cl.quaternion, cl.scale); cl.position.x += dx; cl.position.z += dz; cl.position.y -= flat ? 0.04 : 0.02;
      this.backdrop.add(cl);
    }
  }
  exitHome() {
    if (!this.inside) return; this.inside = false; this.roomId = null; this.decorate = false; this.placing = null; this.backdrop.clear();
    this.heroPos.copy(this.outPos); this.heroPos.y = 0; this.vel.set(0, 0, 0); this.camYaw = this.heroRot + Math.PI; this.camPitch = 0.42; this.camDist = 9;
    this.cam.position.set(this.heroPos.x + Math.sin(this.camYaw) * 9, 5, this.heroPos.z + Math.cos(this.camYaw) * 9); if (this.pet) this.petPos.copy(this.heroPos); this.goal = null;
  }
  async setRoom(list: RoomItem[]) {
    const seq = ++this.roomSeq; this.roomList = list;
    const scenes = await pack('furn');
    if (seq !== this.roomSeq) return;
    this.roomItems.clear(); this.roomCol = []; this.clearUses('home');
    list.forEach((it, i) => {
      const src = it.f.startsWith('x-') ? null : scenes.get(it.f); if (!src && !it.f.startsWith('x-')) return;
      // справжній масштаб Kenney: 1 одиниця ≈ 1/FK нашого світу
      const g = new THREE.Group(); const inner = new THREE.Group(); if (src) { src.children.forEach((c) => inner.add(c.clone(true))); inner.scale.setScalar(FK); } else inner.add(codeItem(it.f)); g.add(inner);
      const b = new THREE.Box3().setFromObject(inner); const c = b.getCenter(new THREE.Vector3()); inner.position.set(-c.x, -b.min.y, -c.z);
      g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.userData.idx = i; (Array.isArray(m.material) ? m.material : [m.material]).forEach((mt) => { const st = mt as THREE.MeshStandardMaterial; if (st.metalness !== undefined) { st.metalness = Math.min(st.metalness, 0.15); st.roughness = Math.max(st.roughness ?? 1, 0.45); if (st.map) st.map.anisotropy = 8; } }); } });
      g.position.set(it.x, 0, it.z); g.rotation.y = it.r; g.userData.idx = i; this.roomItems.add(g);
      { const kind = useKind(it.f); const hb = new THREE.Box3().setFromObject(inner); const hh = hb.max.y - hb.min.y;
        const nm = itemName(it.f); if (nm && !/^rug/.test(it.f)) { const tg = wordTag(nm); tg.position.set(0, hh + 0.35, 0); g.add(tg); this.tags.push(tg); }
        if (kind) { const front = kind === 'sit' || kind === 'sleep' ? 0 : 0.9; this.addUse(kind, ROOM.x + it.x + Math.sin(it.r) * front, ROOM.z + it.z + Math.cos(it.r) * front, kind === 'sit' ? hh * (/^lounge/.test(it.f) ? 0.38 : 0.42) : hh, kind === 'sit' || kind === 'sleep' ? it.r : it.r + Math.PI, 'home', kind === 'sit' ? 1.0 : 1.3, nm ?? undefined); } }
      const sz = b.getSize(new THREE.Vector3()); const r = Math.min(sz.x, sz.z) / 2;
      if (!/^rug/.test(it.f) && sz.y > 0.4) this.roomCol.push({ x: ROOM.x + it.x, z: ROOM.z + it.z, r: Math.max(0.2, r * 0.9) });
    });
  }

  // ---- мій дім ----
  houseLevel = 0; yardList: string[] = [];
  async setHouse(level: number) {
    this.houseLevel = level;
    this.homeGroup.clear();
    this.colliders = this.colliders.filter((c) => !(c as { home?: boolean }).home);
    if (!level) {
      const s = sign('FOR SALE', '#30A46C', '#FFFFFF', 3.4); s.position.set(HOME.x, 2.4, HOME.z); this.homeGroup.add(s);
      const p = cyl(0.08, 0.08, 1.6, '#6B4F2A'); p.position.set(HOME.x, 0.8, HOME.z); this.homeGroup.add(p);
      return;
    }
    const h = await model('sub', HOUSES[level], [0, 6, 7.5, 9, 10.5][level] ?? 9);
    h.position.set(HOME.x, 0, HOME.z + 1); this.homeGroup.add(h);
    const s = sign('MY HOME', '#FFC53D', '#1A1A1A', 3.4); s.position.set(HOME.x, new THREE.Box3().setFromObject(h).max.y + 1.2, HOME.z + 1); this.homeGroup.add(s);
    this.colliders.push(Object.assign({ x: HOME.x, z: HOME.z + 1, r: 3.8 + level * 0.4 }, { home: true }));
  }
  async setYard(list: string[]) {
    this.yardList = list; this.yardGroup.clear(); this.tramp = null; this.clearUses('yard'); this.spots = this.spots.filter((x) => x.label !== 'MY TENT');
    const slot = (i: number) => { const a = [[-7, -5], [7, -5], [-7, 5], [7, 5], [-4, -6.5], [4, -6.5], [-8, 0], [8, 0], [0, 7]][i % 9]; return { x: HOME.x + a[0], z: HOME.z + a[1] }; };
    const around = ['yard-fenceall', 'yard-hedge', 'yard-path', 'yard-planters'];
    const slotList = list.filter((x) => !around.includes(x));
    if (list.includes('yard-fenceall') || list.includes('yard-hedge')) {
      const hedge = !list.includes('yard-fenceall'); const x0 = HOME.x - 9, x1 = HOME.x + 9, z0 = HOME.z - 8, z1 = HOME.z + 8;
      const seg = async (x: number, z: number, rot: number) => { let g: THREE.Object3D; if (hedge) { const h = new THREE.Group(); const b = box(2, 1.1, 0.7, '#4E9A3E'); b.position.y = 0.55; h.add(b); for (let k = 0; k < 3; k++) { const sp = sph(0.45, '#5DAA48', 10); sp.position.set(-0.65 + k * 0.65, 1.05, 0); h.add(sp); } g = h; } else g = await model('sub', 'fence', 2); g.position.set(x, 0, z); g.rotation.y = rot; this.yardGroup.add(g); };
      for (let x = x0 + 1; x < x1; x += 2) { await seg(x, z1, 0); if (Math.abs(x - HOME.x) > 2.2) await seg(x, z0, 0); }
      for (let z = z0 + 1; z < z1; z += 2) { await seg(x0, z, Math.PI / 2); await seg(x1, z, Math.PI / 2); }
    }
    if (list.includes('yard-path')) for (let k = 0; k < 4; k++) { const st = await model('sub', 'path-stones-short', 1.6); st.position.set(HOME.x, 0.02, HOME.z - 7.6 + k * 1.5); this.yardGroup.add(st); }
    if (list.includes('yard-planters')) for (const dx of [-3.4, 3.4]) { const pl = await model('sub', 'planter', 1.8); pl.position.set(HOME.x + dx, 0, HOME.z - 4.6); this.yardGroup.add(pl); }
    for (let i = 0; i < slotList.length; i++) {
      const id = slotList[i]; const { x, z } = slot(i);
      const g = await yardItem(id); if (id === 'yard-tramp') this.tramp = new THREE.Vector3(x, 0, z);
      if (!g) continue;
      g.position.set(x, 0, z); this.yardGroup.add(g);
      if (id === 'yard-bench') this.addUse('sit', x, z, 0.45, 0, 'yard', 1.3);
      if (id === 'yard-fire') this.addUse('marsh', x, z + 1.2, 0, Math.PI, 'yard', 1.3);
      if (id === 'yard-pool') this.addUse('swim', x, z, 0.4, 0, 'yard', 2.2);
      if (id === 'yard-tent') this.spots.push({ id: 'enter-tent', x, z: z + 1.8, r: 1.6, label: 'MY TENT' });
      if (id === 'yard-garden') { this.addUse('garden', x, z + 1.8, 0, Math.PI, 'yard', 1.8); this.gardenObj = g as THREE.Group; this.setGarden(this.gardenPlots); }
    }
  }

  // ---- персонаж, транспорт, улюбленець ----
  setOutfit(o: Outfit) { this.lastOutfit = o; wear(this.hero, o); }
  lastOutfit: Outfit | null = null; avatarKey = 'cat';
  // котик або людинка: міняємо модель героя, зберігаючи все, що до неї прикріплено
  setAvatar(mode: 'cat' | 'human', look?: HumanLook) {
    const key = mode === 'human' && look ? `human|${JSON.stringify(look)}` : 'cat';
    if (key === this.avatarKey) return;
    const sameKind = (mode === 'human') === !!this.hero.root.userData.human;
    if (sameKind && mode === 'human' && look) { this.avatarKey = key; this.hero.root.userData.look = look; if (this.lastOutfit) wear(this.hero, this.lastOutfit); else dressHuman(this.hero as never, look); return; }
    this.avatarKey = key;
    const old = this.hero; const next = (mode === 'human' && look ? makeHuman(look) : makeCat(FUR[0].color)) as unknown as Rig;
    next.root.position.copy(old.root.position); next.root.rotation.copy(old.root.rotation);
    [...old.root.children].forEach((c) => { if (c !== old.body && !old.root.userData.legs?.includes(c) && c !== old.legL && c !== old.legR) next.root.add(c); });
    if (this.carry.parent) next.body.add(this.carry);
    if (this.heldObj) next.slots.held.add(this.heldObj);
    this.scene.remove(old.root); this.scene.add(next.root); this.hero = next;
    if (this.lastOutfit) wear(this.hero, this.lastOutfit);
  }
  setRide(id: string | null) {
    if (this.ride) { this.hero.root.remove(this.ride); this.ride = null; }
    this.rideId = id;
    if (id) {
      this.ride = makeRide(id); this.hero.root.add(this.ride);
      const glb: Record<string, string> = { 'ride-hatch': 'car_hatchback', 'ride-sedan': 'car_sedan', 'ride-wagon': 'car_stationwagon', 'ride-yellow': 'car_taxi', 'ride-police': 'car_police' };
      if (glb[id]) { const holder = this.ride; void model('city', glb[id], 2.6).then((m) => { const b = new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3()); if (b.x > b.z) m.rotation.y = Math.PI / 2; m.position.y = 0.05; holder.add(m); }); }
    }
  }
  setPet(id: string | null) {
    if (this.pet) { this.scene.remove(this.pet); this.pet = null; }
    this.petId = id;
    if (id) { this.pet = makePet(id); this.petPos.copy(this.heroPos).add(new THREE.Vector3(1.5, 0, -1.5)); this.pet.position.copy(this.petPos); this.scene.add(this.pet); }
  }
  setCarry(on: boolean) { this.carry.visible = on; }
  // денні знахідки: розкладаємо по пляжу, траві й під деревами, оминаючи будинки
  spawnFinds(list: { id: string; set: string }[], got: number[], seed: string) {
    this.findGroup.clear(); this.finds = []; if (!this.findGroup.parent) this.scene.add(this.findGroup);
    let h = 7; for (const ch of seed) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return (h >>> 8) / 16777216; };
    const free = (x: number, z: number) => this.colliders.every((c) => Math.hypot(c.x - x, c.z - z) > c.r + 1.6) && Math.hypot(x - HOME.x, z - HOME.z) > 9 && !(Math.abs(x) < 4 && z < -55);
    list.forEach((f, i) => {
      let x = 0, z = 0;
      for (let k = 0; k < 40; k++) {
        const a = rnd() * Math.PI * 2; const r = f.set === 'beach' ? 70 + rnd() * 5 : f.set === 'nature' ? 20 + rnd() * 42 : 12 + rnd() * 50;
        x = Math.cos(a) * r; z = Math.sin(a) * r; if (free(x, z)) break;
      }
      const g = new THREE.Group(); const m = findMesh(f.id); m.scale.setScalar(1.7); g.add(m);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkleTex(), transparent: true, depthWrite: false })); sp.scale.set(0.55, 0.55, 1); sp.position.y = 0.9; g.add(sp);
      const y = 0; g.position.set(x, y, z); g.visible = !got.includes(i); this.findGroup.add(g);
      this.finds.push({ i, id: f.id, obj: g, y });
    });
  }
  // сніговик біля дому (тільки взимку): 0 купа снігу, 1 низ, 2 середина, 3 готовий
  snowGroup: THREE.Group | null = null;
  setSnowman(stage: number) {
    if (!this.winter) return; const X = HOME.x + 3.8, Z = HOME.z - 5.8;
    if (!this.snowGroup) { this.snowGroup = new THREE.Group(); this.snowGroup.position.set(X, 0, Z); this.snowGroup.rotation.y = Math.PI; this.scene.add(this.snowGroup); this.addUse("snowman", X, Z - 1.3, 0, 0, "out", 1.5); this.colliders.push({ x: X, z: Z, r: 0.7 }); }
    const g = this.snowGroup; g.clear(); const W = '#FFFFFF';
    const pile = sph(0.9, '#F4F8FC', 16); pile.scale.set(1.4, 0.3, 1.2); pile.position.set(0.9, 0, 0.3); g.add(pile);
    if (stage < 1) { const sp = sph(0.25, W, 12); sp.position.set(0, 0.2, 0); g.add(sp); return; }
    const b1 = sph(0.6, W, 20); b1.position.y = 0.55; g.add(b1);
    if (stage >= 2) { const b2 = sph(0.44, W, 18); b2.position.y = 1.4; g.add(b2); [0.4, 0.2].forEach((dy) => { const bt = sph(0.05, '#1A1A1A', 8); bt.position.set(0, 1.4 + dy - 0.2, 0.42); g.add(bt); }); }
    if (stage >= 3) {
      const h = sph(0.32, W, 16); h.position.y = 2.05; g.add(h);
      const n = mesh(new THREE.ConeGeometry(0.07, 0.35, 8), toon('#F5862D')); n.rotation.x = Math.PI / 2; n.position.set(0, 2.05, 0.45); g.add(n);
      [-0.11, 0.11].forEach((x) => { const e = sph(0.04, '#1A1A1A', 8); e.position.set(x, 2.15, 0.28); g.add(e); });
      for (let i = 0; i < 5; i++) { const m = sph(0.025, '#1A1A1A', 6); m.position.set(-0.12 + i * 0.06, 1.93 - Math.sin((i / 4) * Math.PI) * 0.05, 0.29); g.add(m); }
      const sc = mesh(new THREE.TorusGeometry(0.32, 0.09, 8, 20), toon('#E5484D')); sc.rotation.x = Math.PI / 2; sc.position.y = 1.78; g.add(sc); const tl = box(0.16, 0.45, 0.06, '#E5484D'); tl.position.set(0.22, 1.55, 0.33); g.add(tl);
      const hat = cyl(0.22, 0.22, 0.32, '#2B2B2B', 16); hat.position.y = 2.45; g.add(hat); const br = cyl(0.36, 0.36, 0.04, '#2B2B2B', 16); br.position.y = 2.3; g.add(br);
      [-1, 1].forEach((d) => { const a = cyl(0.025, 0.03, 0.8, '#6B4F2A', 5); a.position.set(d * 0.65, 1.55, 0); a.rotation.z = d * 1.0; g.add(a); });
    }
  }
  setGot(ids: string[]) { ids.forEach((id) => this.got.add(id)); this.stars.forEach((s) => { s.obj.visible = !this.got.has(s.id); }); }
  npcName(i: number) { return NPC_NAMES[i % NPC_NAMES.length]; }
  setMarker(x: number | null, z = 0) { this.markerOn = x !== null; this.marker.visible = this.markerOn; if (x !== null) this.marker.position.set(x, 0, z); }
  spotPos(id: string) { return this.spots.find((s) => s.id === id); }
  setHeroPos(x: number, z: number) { this.heroPos.set(x, 0, z); this.vel.set(0, 0, 0); this.cam.position.set(x, 6, z + 9); if (this.pet) this.petPos.set(x + 1, 0, z); }
  teleportHome() { this.heroPos.set(HOME.x, 0, HOME.z - 9); }

  // ---- керування ----
  kd = (e: KeyboardEvent) => { if ((e.target as HTMLElement)?.tagName === 'INPUT') return; this.keys.add(e.code); if (e.code === 'Space') { e.preventDefault(); this.jump(); } };
  ku = (e: KeyboardEvent) => { this.keys.delete(e.code); };
  drag: { id: number; x: number; y: number } | null = null;
  downAt = { x: 0, y: 0, t: 0 };
  pd = (e: PointerEvent) => { this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.downAt = { x: e.clientX, y: e.clientY, t: performance.now() }; };
  pm = (e: PointerEvent) => { if (!this.drag || e.pointerId !== this.drag.id) return; const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y; this.drag.x = e.clientX; this.drag.y = e.clientY; this.camYaw -= dx * 0.006; this.camPitch = THREE.MathUtils.clamp(this.camPitch + dy * 0.004, 0.12, 1.2); };
  pu = (e: PointerEvent) => {
    if (this.drag?.id !== e.pointerId) return;
    this.drag = null;
    // короткий дотик або клік без руху: іти в цю точку
    if (Math.hypot(e.clientX - this.downAt.x, e.clientY - this.downAt.y) < 8 && performance.now() - this.downAt.t < 400) {
      const r = this.renderer.domElement.getBoundingClientRect();
      const v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      this.ray.setFromCamera(v, this.cam);
      const hit = new THREE.Vector3();
      if (!this.decorate) {
        const ph = this.ray.intersectObject(this.propsGroup, true).find((h) => h.object.userData.prop !== undefined);
        if (ph && !this.heldId) { this.ev.onProp?.(ph.object.userData.prop as number); return; }
        if (this.heldId) { const pt = this.surfaceAt(this.ray); if (pt) { this.ev.onPut?.(pt.x, pt.y, pt.z); return; } }
      }
      if (this.inside && this.decorate) {
        if (!this.placing) { const hits = this.ray.intersectObject(this.roomItems, true); const h0 = hits.find((h) => h.object.userData.idx !== undefined); if (h0) { this.ev.onPick?.(h0.object.userData.idx as number); return; } }
        if (this.placing && this.ray.ray.intersectPlane(this.ground, hit)) { const lx = THREE.MathUtils.clamp(hit.x - this.cur.x, -this.curW / 2 + 0.8, this.curW / 2 - 0.8), lz = THREE.MathUtils.clamp(hit.z - this.cur.z, -this.curD / 2 + 0.8, this.curD / 2 - 0.8); this.ev.onPlace?.(lx, lz); }
        return;
      }
      if (this.ray.ray.intersectPlane(this.ground, hit) && (this.inside ? Math.abs(hit.x - this.cur.x) < this.curW / 2 && Math.abs(hit.z - this.cur.z) < this.curD / 2 : Math.hypot(hit.x, hit.z) < 73 || (Math.abs(hit.x) < 1.5 && hit.z < -70 && hit.z > -86))) this.walkTo(hit.x, hit.z);
    }
  };
  walkTo(x: number, z: number) {
    this.goal = new THREE.Vector3(x, 0, z);
    if (!this.goalRing) { this.goalRing = mesh(new THREE.RingGeometry(0.35, 0.55, 24), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.85 }), false); this.goalRing.rotation.x = -Math.PI / 2; this.scene.add(this.goalRing); }
    this.goalRing.position.set(x, 0.06, z); this.goalRing.visible = true;
  }
  dance() { this.danceT = 2.4; }
  wh = (e: WheelEvent) => { this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.01, 4.5, 18); };
  jump() { if (this.pose) { this.endPose(); return; } if (this.onGround) { this.vy = this.rideId === 'ride-ufo' ? 9 : 7.5; this.onGround = false; this.wob.sqV -= 3; } }
  setJoy(x: number, y: number) { this.joy.x = x; this.joy.y = y; }

  // ---- цикл ----
  frames = 0; fpsT = 0;
  loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(this.clock.getDelta(), 0.05); const t = this.clock.elapsedTime;
    this.step(dt, t);
    this.tagT += dt; if (this.tagT > 0.25) { this.tagT = 0; this.updateTags(); }
    this.renderer.render(this.scene, this.cam);
    this.frames++; this.fpsT += dt;
    if (this.fpsT > 3) { const fps = this.frames / this.fpsT; this.frames = 0; this.fpsT = 0; if (fps < 28 && this.renderer.shadowMap.enabled && this.renderer.getPixelRatio() > 1) { this.renderer.setPixelRatio(1); this.ev.onFps?.(true); } }
  };
  // таблички з назвами речей англійською: видно поруч із котиком, коли ввімкнено «Names»
  setNames(on: boolean) { this.showNames = on; this.updateTags(); }
  updateTags() {
    const v = new THREE.Vector3();
    this.tags = this.tags.filter((tg) => { let o: THREE.Object3D = tg; while (o.parent) o = o.parent; return o === this.scene; });
    for (const tg of this.tags) {
      if (!this.showNames) { tg.visible = false; continue; }
      tg.getWorldPosition(v); tg.visible = Math.hypot(v.x - this.heroPos.x, v.z - this.heroPos.z) < 4.2;
    }
  }
  step(dt: number, t: number) {
    const k = this.keys;
    let ix = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0) + this.joy.x;
    let iz = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) + this.joy.y;
    if (Math.hypot(ix, iz) > 0.05 && this.goal) { this.goal = null; if (this.goalRing) this.goalRing.visible = false; }
    let goalDir: THREE.Vector3 | null = null;
    if (this.goal) { const d = this.goal.clone().sub(this.heroPos); d.y = 0; if (d.length() < 0.5) { this.goal = null; if (this.goalRing) this.goalRing.visible = false; } else {
      goalDir = d.normalize();
      // обхід перешкод: якщо будинок попереду, ідемо по дотичній
      for (const c of this.boating ? [] : this.inside ? (this.roomId === 'home' ? [...this.roomCol, ...this.partCol] : [...(this.roomCols[this.roomId ?? ''] ?? []), ...this.roomColsExtra.filter((x) => x.room === this.roomId)]) : this.colliders) {
        const tx = c.x - this.heroPos.x, tz = c.z - this.heroPos.z; const dist = Math.hypot(tx, tz);
        const along = tx * goalDir.x + tz * goalDir.z;
        if (along <= 0 || dist > c.r + 2.5 || along > d.length() + 0.5) continue;
        if (Math.abs(tx * goalDir.z - tz * goalDir.x) < c.r + 0.7) {
          const t1 = new THREE.Vector3(tz, 0, -tx).normalize(), t2 = t1.clone().negate();
          goalDir = (t1.dot(goalDir) > t2.dot(goalDir) ? t1 : t2).lerp(goalDir, 0.15).normalize(); break;
        }
      }
    } }
    const len = Math.hypot(ix, iz); if (len > 1) { ix /= len; iz /= len; }
    if (this.pose && (len > 0.1 || this.goal)) this.endPose();
    const running = k.has('ShiftLeft') || k.has('ShiftRight') || this.run;
    const base = 5.2 * (this.boating ? 2.6 : this.rideId ? SPEED[this.rideId] ?? 1 : running ? 1.6 : 1);
    // напрям відносно камери
    const fwd = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const want = goalDir ? goalDir.multiplyScalar(base) : fwd.multiplyScalar(iz).add(right.multiplyScalar(ix)).multiplyScalar(base);
    const acc = this.onGround ? 10 : 4;
    const prevV = this.vel.clone();
    this.vel.lerp(want, 1 - Math.exp(-acc * dt));
    this.heroPos.addScaledVector(this.vel, dt);
    // стрибки й гравітація (батут підкидає вище)
    const fly = this.rideId === 'ride-ufo';
    this.vy -= (fly ? 9 : 22) * dt; this.heroPos.y += this.vy * dt;
    const onDeck = !this.inside && Math.abs(this.heroPos.x) < 1.6 && this.heroPos.z < -66;
    const groundY = fly && len > 0.1 ? 1.2 : onDeck ? 0.34 : 0;
    if (this.heroPos.y <= groundY) {
      if (!this.onGround && this.vy < -6) this.wob.sqV += this.vy * 0.25;
      this.heroPos.y = groundY; this.vy = 0; this.onGround = true;
      if (this.tramp && Math.hypot(this.heroPos.x - this.tramp.x, this.heroPos.z - this.tramp.z) < 1.4) { this.vy = 13; this.onGround = false; this.wob.sqV -= 4; }
    }
    // зіткнення з будинками й межею острова
    for (const c of this.inside ? (this.roomId === 'home' ? [...this.roomCol, ...this.partCol] : this.roomCols[this.roomId ?? ''] ?? []) : this.colliders) {
      const dx = this.heroPos.x - c.x, dz = this.heroPos.z - c.z; const d = Math.hypot(dx, dz); const r = c.r + 0.45;
      if (d < r && d > 0.0001) { this.heroPos.x = c.x + (dx / d) * r; this.heroPos.z = c.z + (dz / d) * r; }
    }
    if (this.inside) { this.heroPos.x = THREE.MathUtils.clamp(this.heroPos.x, this.cur.x - this.curW / 2 + 0.6, this.cur.x + this.curW / 2 - 0.6); this.heroPos.z = THREE.MathUtils.clamp(this.heroPos.z, this.cur.z - this.curD / 2 + 0.6, this.cur.z + this.curD / 2 - 0.6); }
    else {
      if (this.boating) { const d0 = Math.hypot(this.heroPos.x, this.heroPos.z); const k0 = THREE.MathUtils.clamp(d0, 84, 170) / Math.max(d0, 0.001); this.heroPos.x *= k0; this.heroPos.z *= k0; }
      const onPier = !this.boating && Math.abs(this.heroPos.x) < 1.6 && this.heroPos.z < -69 && this.heroPos.z > -86.5;
      const R = 73; const dc = Math.hypot(this.heroPos.x, this.heroPos.z);
      if (onPier) { if (this.heroPos.z < -71) this.heroPos.x = THREE.MathUtils.clamp(this.heroPos.x, -1.3, 1.3); this.heroPos.z = Math.max(this.heroPos.z, -85.6); }
      else if (dc > R && !this.boating) { this.heroPos.x *= R / dc; this.heroPos.z *= R / dc; }
    }
    if (this.pose) { this.heroPos.set(this.pose.x, 0, this.pose.z); this.heroRot = this.pose.rot; this.vel.set(0, 0, 0); this.vy = 0; }
    const speed = Math.hypot(this.vel.x, this.vel.z);
    if (speed > 0.3) { const tr = Math.atan2(this.vel.x, this.vel.z); let d = tr - this.heroRot; d = Math.atan2(Math.sin(d), Math.cos(d)); this.heroRot += d * (1 - Math.exp(-10 * dt)); }
    // «желейна» хода: нахил від прискорення, пружинне стискання
    const accel = this.vel.clone().sub(prevV).length() / Math.max(dt, 0.001);
    const W = this.wob;
    W.leanV += ((Math.min(speed, 12) * 0.035 + Math.min(accel, 40) * 0.004) - W.lean) * 60 * dt - W.leanV * 8 * dt; W.lean += W.leanV * dt;
    W.sqV += (1 - W.sq) * 140 * dt - W.sqV * 9 * dt; W.sq += W.sqV * dt;
    const h = this.hero; const ride = !!this.rideId;
    h.root.position.copy(this.heroPos); h.root.rotation.y = this.heroRot;
    const walk = !ride && this.onGround && speed > 0.4; const ph = t * (running ? 14 : 10);
    h.body.position.y = (ride ? (CARS.includes(this.rideId!) ? 0.55 : 0.25) : 0) + (walk ? Math.abs(Math.sin(ph)) * 0.12 : Math.sin(t * 2) * 0.02);
    h.body.rotation.x = W.lean + (walk ? 0 : 0); h.body.rotation.z = walk ? Math.sin(ph) * 0.12 : Math.sin(t * 1.3) * 0.03;
    h.body.scale.set(1 / Math.sqrt(W.sq), W.sq, 1 / Math.sqrt(W.sq));
    h.head.rotation.z = Math.sin(t * 1.7) * 0.05 - h.body.rotation.z * 0.6; h.head.rotation.x = -W.lean * 0.5;
    const flail = !this.onGround ? 1 : 0;
    h.armL.rotation.x = walk ? Math.sin(ph) * 0.9 : Math.sin(t * 2) * 0.08; h.armR.rotation.x = walk ? -Math.sin(ph) * 0.9 : -Math.sin(t * 2) * 0.08;
    h.armL.rotation.z = -0.35 - flail * (1.6 + Math.sin(t * 18) * 0.4) - (ride ? 0.6 : 0); h.armR.rotation.z = 0.35 + flail * (1.6 + Math.sin(t * 18 + 1) * 0.4) + (ride ? 0.6 : 0);
    h.legL.position.z = walk ? Math.sin(ph) * 0.18 : 0; h.legR.position.z = walk ? -Math.sin(ph) * 0.18 : 0;
    h.legL.visible = h.legR.visible = !CARS.includes(this.rideId ?? '');
    h.tail.rotation.y = Math.sin(t * 3) * 0.4; h.tail.rotation.x = -W.lean;
    if (h.root.userData.holding && this.danceT <= 0) { h.armR.rotation.x = -0.7; h.armR.rotation.z = 0.25; }
    if (this.danceT > 0) { this.danceT -= dt; h.armL.rotation.z = -2.4 + Math.sin(t * 12) * 0.5; h.armR.rotation.z = 2.4 + Math.sin(t * 12 + 1) * 0.5; h.body.rotation.y = Math.sin(t * 6) * 0.5; h.body.position.y += Math.abs(Math.sin(t * 12)) * 0.15; } else h.body.rotation.y = 0;
    // зірки: обертаються і збираються
    for (const fd of this.finds) { if (!fd.obj.visible) continue; const sp = fd.obj.children[1]; if (sp) { sp.position.y = 0.85 + Math.sin(t * 3 + fd.i) * 0.12; (sp as THREE.Sprite).material.rotation = t; } if (!this.inside && Math.hypot(fd.obj.position.x - this.heroPos.x, fd.obj.position.z - this.heroPos.z) < 1.3) { fd.obj.visible = false; this.ev.onFind?.(fd.i, fd.id); } }
    for (const st of this.stars) { if (this.got.has(st.id)) continue; st.obj.rotation.y = t * 2; st.obj.position.y = 1 + Math.sin(t * 3 + st.obj.position.x) * 0.2; if (Math.hypot(st.obj.position.x - this.heroPos.x, st.obj.position.z - this.heroPos.z) < 1.3) { this.got.add(st.id); st.obj.visible = false; this.ev.onStar?.(st.id); } }
    if (this.lostObj && !this.inside) {
      const sp = this.lostObj.getObjectByName('spark'); if (sp) sp.scale.setScalar(1 + Math.sin(t * 5) * 0.25);
      if (Math.hypot(this.lostObj.position.x - this.heroPos.x, this.lostObj.position.z - this.heroPos.z) < 1.4) { this.setLost(null); this.ev.onPickup?.(); }
    }
    if (this.pose) this.applyPose(t);
    if (this.boating) { h.root.position.y = -0.1 + Math.sin(t * 1.6) * 0.12; h.root.rotation.z = Math.sin(t * 1.1) * 0.05; h.body.position.y = 0.45; h.legL.visible = h.legR.visible = false; }
    if (this.bubbleObj) { this.bubbleT -= dt; if (this.bubbleT <= 0) { this.hero.root.remove(this.bubbleObj); this.bubbleObj = null; } }
    const cape = h.slots.bag.getObjectByName('cape'); if (cape) cape.rotation.x = 0.15 + Math.min(speed, 10) * 0.08 + Math.sin(t * 8) * 0.05;
    h.slots.bag.children.forEach((c) => { if (c.name === 'flame') { c.visible = !this.onGround; c.scale.y = 0.8 + Math.random() * 0.5; } });
    if (this.ride) { this.ride.position.y = this.rideId === 'ride-ufo' ? Math.sin(t * 3) * 0.1 : 0; this.ride.rotation.y = this.rideId === 'ride-ufo' ? t * 2 : 0; }
    // улюбленець біжить слідом
    if (this.pet) {
      const behind = new THREE.Vector3(Math.sin(this.heroRot) * -1.6 + 0.8, 0, Math.cos(this.heroRot) * -1.6);
      const goal = this.heroPos.clone().add(behind); goal.y = 0;
      const d = goal.distanceTo(this.petPos);
      if (d > 0.4) this.petPos.lerp(goal, 1 - Math.exp(-(d > 8 ? 6 : 3) * dt));
      const fly = this.petId === 'pet-dragon' || this.petId === 'pet-parrot';
      this.pet.position.set(this.petPos.x, (fly ? 1.2 + Math.sin(t * 4) * 0.2 : Math.abs(Math.sin(t * 9)) * (d > 0.6 ? 0.2 : 0.02)), this.petPos.z);
      this.pet.lookAt(this.heroPos.x, this.pet.position.y, this.heroPos.z);
      if (this.petTrickT > 0) { this.petTrickT -= dt; this.pet.position.y += Math.abs(Math.sin(this.petTrickT * 6)) * 0.8; this.pet.rotation.y += (2 - this.petTrickT) * Math.PI * 2; }
      this.pet.children.forEach((c) => { if (c.name === 'wag') c.rotation.z = Math.sin(t * 14) * 0.6; if (c.name === 'wing') c.rotation.x = Math.sin(t * 12) * 0.5; });
    }
    // жителі гуляють
    for (const [ni, n] of this.npcs.entries()) {
      if (this.followers.has(ni) && !this.inside) {
        const k = [...this.followers].indexOf(ni); const back = new THREE.Vector3(Math.sin(this.heroRot + 2.5 + k * 0.6) * (2 + k * 0.6), 0, Math.cos(this.heroRot + 2.5 + k * 0.6) * (2 + k * 0.6));
        n.goal.copy(this.heroPos).add(back); n.goal.y = 0; n.t = 1; const p = n.rig.root.position; const dv = n.goal.clone().sub(p); const dd = dv.length();
        if (dd > 25) p.copy(n.goal);
        if (dd > 0.4) { dv.normalize(); p.addScaledVector(dv, Math.min(dd, (dd > 4 ? 9 : 5) * dt)); n.rig.root.rotation.y = Math.atan2(dv.x, dv.z); const q = t * 11; n.rig.body.position.y = Math.abs(Math.sin(q)) * 0.1; n.rig.armL.rotation.x = Math.sin(q) * 0.8; n.rig.armR.rotation.x = -Math.sin(q) * 0.8; }
        else { n.rig.body.position.y = 0; n.rig.root.lookAt(this.heroPos.x, 0, this.heroPos.z); }
        continue;
      }
      if ((this.npcDanceT[ni] ?? 0) > 0) { this.npcDanceT[ni] -= dt; n.rig.armL.rotation.z = -2.4 + Math.sin(t * 12) * 0.5; n.rig.armR.rotation.z = 2.4 + Math.sin(t * 12 + 1) * 0.5; n.rig.body.rotation.y = Math.sin(t * 6) * 0.5; n.rig.body.position.y = Math.abs(Math.sin(t * 12)) * 0.15; if (this.npcDanceT[ni] <= 0) { n.rig.armL.rotation.z = -0.35; n.rig.armR.rotation.z = 0.35; n.rig.body.rotation.y = 0; } continue; }
      n.t -= dt;
      if (n.t < 0) { n.t = 3 + Math.random() * 5; n.goal.set(n.home.x + (Math.random() - 0.5) * 14, 0, n.home.z + (Math.random() - 0.5) * 14); }
      const p = n.rig.root.position; const dv = n.goal.clone().sub(p); const dd = dv.length();
      if (dd > 0.3) { dv.normalize(); p.addScaledVector(dv, Math.min(dd, 1.6 * dt)); n.rig.root.rotation.y = Math.atan2(dv.x, dv.z); const q = t * 9 + n.home.x; n.rig.body.position.y = Math.abs(Math.sin(q)) * 0.1; n.rig.armL.rotation.x = Math.sin(q) * 0.8; n.rig.armR.rotation.x = -Math.sin(q) * 0.8; n.rig.body.rotation.z = Math.sin(q) * 0.1; }
      else { n.rig.body.position.y = 0; n.rig.armR.rotation.z = 0.35 + Math.max(0, Math.sin(t * 3 + n.home.z)) * 1.6; }
      for (const c of this.colliders) { const dx = p.x - c.x, dz = p.z - c.z; const d = Math.hypot(dx, dz); if (d < c.r + 0.4 && d > 0.001) { p.x = c.x + (dx / d) * (c.r + 0.4); p.z = c.z + (dz / d) * (c.r + 0.4); n.t = 0; } }
    }
    // вода й хмари
    const wp = this.water.geometry.attributes.position as THREE.BufferAttribute;
    if (this.frames % 2 === 0) { for (let i = 0; i < wp.count; i++) { const x = wp.getX(i), z = wp.getZ(i); const r = Math.hypot(x, z); const k = THREE.MathUtils.clamp((r - 78) / 6, 0, 1); wp.setY(i, k > 0 ? (Math.sin(x * 0.12 + t * 1.2) * 0.18 + Math.cos(z * 0.1 + t) * 0.15) * k - (1 - k) * 0.6 : -0.6); } wp.needsUpdate = true; this.water.geometry.computeVertexNormals(); }
    this.clouds.forEach((c) => { c.userData.a += (c.userData.v * dt) / c.userData.rr; c.position.x = Math.cos(c.userData.a) * c.userData.rr; c.position.z = Math.sin(c.userData.a) * c.userData.rr; });
    if (this.markerOn) { const a = this.marker.getObjectByName('arrow')!; a.position.y = 4.2 + Math.sin(t * 3) * 0.4; a.rotation.y = t * 2; }
    this.stepWorld(dt, t); if (this.inside) this.stepKeepers(t); this.stepOthers(dt, t);
    // камера позаду героя
    if (this.inside) this.camYaw = THREE.MathUtils.clamp(this.camYaw, -0.25, 1.25);
    else if (speed > 1 && !this.drag && (Math.abs(this.joy.x) + Math.abs(this.joy.y) > 0 || k.size)) { let d = (this.heroRot + Math.PI) - this.camYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.camYaw += d * (1 - Math.exp(-1.2 * dt)); }
    if (this.focus) {
      const f0 = this.focus; const cp = new THREE.Vector3(f0.x, f0.y + 0.5, f0.z + 2.6); this.cam.position.lerp(cp, 1 - Math.exp(-6 * dt)); this.cam.lookAt(f0.x, f0.y, f0.z);
    } else if (this.portrait) {
      const f = new THREE.Vector3(Math.sin(this.heroRot), 0, Math.cos(this.heroRot)); const rgt = new THREE.Vector3(Math.cos(this.heroRot), 0, -Math.sin(this.heroRot));
      const tg = this.heroPos.clone().add(new THREE.Vector3(0, 1.0, 0)).addScaledVector(rgt, this.portraitShift);
      const cp = this.heroPos.clone().addScaledVector(f, 4.2).add(new THREE.Vector3(0, 1.6, 0)).addScaledVector(rgt, this.portraitShift);
      this.cam.position.lerp(cp, 1 - Math.exp(-6 * dt)); this.cam.lookAt(tg);
      this.hero.root.rotation.y = this.heroRot + Math.sin(t * 0.8) * 0.5;
    } else {
    const target = this.heroPos.clone().add(new THREE.Vector3(0, 1.4, 0));
    const camPos = target.clone().add(new THREE.Vector3(Math.sin(this.camYaw) * Math.cos(this.camPitch), Math.sin(this.camPitch), Math.cos(this.camYaw) * Math.cos(this.camPitch)).multiplyScalar(this.camDist));
    camPos.y = Math.max(camPos.y, 0.8);
    this.cam.position.lerp(camPos, 1 - Math.exp(-8 * dt)); this.cam.lookAt(target);
    }
    this.sun.position.set(this.heroPos.x + 40, 60, this.heroPos.z + 25); this.sun.target.position.copy(this.heroPos);
    // що поруч
    let near: Spot | null = null;
    for (const s of this.spots) if (Math.hypot(s.x - this.heroPos.x, s.z - this.heroPos.z) < s.r) { near = s; break; }
    if (!near) this.npcs.forEach((n, i) => { const p = n.rig.root.position; if (!near && Math.hypot(p.x - this.heroPos.x, p.z - this.heroPos.z) < 2.2) { near = { id: `npc-${i}`, x: p.x, z: p.z, r: 2.2, label: NPC_NAMES[i % NPC_NAMES.length] }; n.t = 2; n.goal.copy(p); n.rig.root.lookAt(this.heroPos.x, 0, this.heroPos.z); } });
    if (near?.id !== this.near?.id) { this.near = near; this.ev.onNear(near); }
  }

  // день і ніч (8 хвилин на добу), дощ, живність
  stepWorld(dt: number, t: number) {
    this.dayP = (this.dayP + dt / 480) % 1;
    const e = Math.sin(this.dayP * Math.PI * 2);
    const day = THREE.MathUtils.smoothstep(e, -0.18, 0.28);
    // погода: іноді дощ
    this.weatherT -= dt;
    if (this.weatherT < 0) { this.raining = this.raining ? false : Math.random() < 0.3; this.weatherT = this.raining ? 45 + Math.random() * 40 : 80 + Math.random() * 60; }
    this.rain += ((this.raining && !this.inside ? 1 : 0) - this.rain) * Math.min(1, dt * 0.5);
    const sky = new THREE.Color('#141E3C').lerp(new THREE.Color('#9ED8F7'), day);
    const dusk = Math.max(0, 1 - Math.abs(e) / 0.22) * (e > -0.2 ? 1 : 0);
    sky.lerp(new THREE.Color('#F4A27A'), dusk * 0.55).lerp(new THREE.Color(day > 0.5 ? '#8E9BA8' : '#2A3242'), this.rain * 0.65);
    (this.scene.background as THREE.Color).copy(sky);
    if (this.skyU) { this.skyU.mid.value.copy(sky); this.skyU.top.value.copy(sky).multiplyScalar(0.78).lerp(new THREE.Color('#2E6FD8'), 0.25 * day); this.skyU.bot.value.copy(sky).lerp(new THREE.Color(dusk > 0.05 ? '#FFC9A0' : '#FFFFFF'), 0.35 * day + dusk * 0.4); this.skyDome.position.copy(this.cam.position); }
    (this.scene.fog as THREE.Fog).color.copy(sky).lerp(new THREE.Color('#FFFFFF'), 0.15 * day);
    this.hemi.intensity = (0.32 + 0.95 * day) * (1 - this.rain * 0.25);
    this.sun.intensity = (0.12 + 2.2 * day) * (1 - this.rain * 0.55);
    if (this.inside) { this.hemi.intensity = Math.max(this.hemi.intensity, 1.1); this.sun.intensity = Math.max(this.sun.intensity, 1.4); }
    this.sun.color.set('#FFF4DD').lerp(new THREE.Color('#FFB27A'), dusk * 0.7);
    this.cloudMat.color.set('#FFFFFF').lerp(new THREE.Color('#56617E'), 1 - day).lerp(new THREE.Color('#9AA3AE'), this.rain * 0.6);
    const night = 1 - day;
    this.flames.forEach((f, i) => { f.scale.set(1 + Math.sin(t * 9 + i) * 0.12, 1 + Math.sin(t * 13 + i * 2) * 0.2, 1 + Math.cos(t * 9 + i) * 0.12); });
    this.glows.forEach((g) => { (g.material as THREE.MeshBasicMaterial).opacity = night * 0.85; g.visible = night > 0.05; });
    if (this.beam) { (this.beam.material as THREE.MeshBasicMaterial).opacity = night * 0.22; this.beam.visible = night > 0.05; this.beam.rotation.y = t * 0.8; }
    if (this.skyStars) { (this.skyStars.material as THREE.PointsMaterial).opacity = night * (1 - this.rain); this.skyStars.position.set(this.heroPos.x, 0, this.heroPos.z); }
    if (this.moon) { const a = this.dayP * Math.PI * 2; this.moon.position.set(this.heroPos.x - Math.cos(a) * 200, Math.max(-40, -e * 180 + 10), this.heroPos.z - 120); (this.moon.material as THREE.MeshBasicMaterial).opacity = night * (1 - this.rain * 0.8); }
    if (this.snowObj) { this.snowObj.visible = this.winter && this.rain > 0.03; if (this.snowObj.visible) { this.snowObj.position.set(this.heroPos.x + Math.sin(t * 0.5) * 2, ((-t * 3) % 26 + 26) % 26 - 6, this.heroPos.z); (this.snowObj.material as THREE.PointsMaterial).opacity = 0.9 * this.rain; } }
    // феєрверки вночі
    if (this.fireworksOn && night > 0.6 && !this.inside) { this.fwT -= dt; if (this.fwT < 0) { this.burst(); this.fwT = 0.7 + Math.random() * 1.2; } }
    for (let i = this.fws.length - 1; i >= 0; i--) { const f = this.fws[i]; f.t += dt; const pa = f.p.geometry.attributes.position as THREE.BufferAttribute; for (let k = 0; k < pa.count; k++) { f.v[k * 3 + 1] -= 6 * dt; pa.setXYZ(k, pa.getX(k) + f.v[k * 3] * dt, pa.getY(k) + f.v[k * 3 + 1] * dt, pa.getZ(k) + f.v[k * 3 + 2] * dt); } pa.needsUpdate = true; (f.p.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - f.t / 1.8); if (f.t > 1.8) { this.scene.remove(f.p); f.p.geometry.dispose(); this.fws.splice(i, 1); } }
    if (this.rainObj) { this.rainObj.visible = !this.winter && this.rain > 0.03; if (this.rainObj.visible) { (this.rainObj.material as THREE.LineBasicMaterial).opacity = 0.55 * this.rain; this.rainObj.position.set(this.heroPos.x, ((-t * 24) % 26 + 26) % 26 - 6, this.heroPos.z); } }
    const hour = Math.floor((this.dayP * 24 + 6) % 24 * 2) / 2;
    if (hour !== this.lastHour) { this.lastHour = hour; this.ev.onClock?.(hour, this.raining); }
    // метелики вдень, світлячки вночі
    for (const f of this.flies) {
      const on = f.glow ? night > 0.5 : day > 0.4 && this.rain < 0.3;
      f.g.visible = on; if (!on) continue;
      const k = t * 0.4 + f.ph;
      f.g.position.set(f.c.x + Math.sin(k) * 3 + Math.sin(k * 2.3) * 0.8, (f.glow ? 0.8 : 0.7) + Math.sin(k * 3.1) * 0.4 + 0.4, f.c.z + Math.cos(k * 0.8) * 3);
      if (!f.glow) { const fl = Math.sin(t * 22 + f.ph) * 1.1; f.g.children.forEach((w) => { w.rotation.y = w.name === 'wl' ? fl : -fl; }); f.g.rotation.y = -k; }
      else (f.g.children[0] as THREE.Mesh).scale.setScalar(0.7 + Math.sin(t * 5 + f.ph) * 0.4);
    }
    for (const b of this.birds) {
      b.g.visible = day > 0.3 && this.rain < 0.5; const a = t * b.v + b.ph;
      b.g.position.set(Math.cos(a) * b.r, b.h + Math.sin(t + b.ph) * 1.5, Math.sin(a) * b.r); b.g.rotation.y = -a;
      const fl = Math.sin(t * 9 + b.ph) * 0.5; b.g.children.forEach((p) => { p.rotation.z = p.name === 'pl' ? -fl : fl; });
    }
    for (const b of this.boats) { const a = t * b.v + b.ph; b.g.position.set(Math.cos(a) * b.r, -0.1 + Math.sin(t * 1.4 + b.ph) * 0.15, Math.sin(a) * b.r); b.g.rotation.y = -a; b.g.rotation.z = Math.sin(t * 1.1 + b.ph) * 0.05; }
  }
  // господарі в кімнатах ледь погойдуються
  stepKeepers(t: number) { this.keepers.forEach((k, i) => { k.body.rotation.z = Math.sin(t * 1.5 + i) * 0.05; k.armR.rotation.z = 0.35 + Math.max(0, Math.sin(t * 2 + i)) * 0.8; }); }
  setDecor(on: boolean, placing: string | null) { this.decorate = on; this.placing = placing; }

  dispose() {
    this.disposed = true; cancelAnimationFrame(this.raf); this.ro.disconnect();
    window.removeEventListener('keydown', this.kd); window.removeEventListener('keyup', this.ku);
    window.removeEventListener('pointermove', this.pm); window.removeEventListener('pointerup', this.pu);
    this.renderer.dispose(); this.renderer.domElement.remove();
  }
}
