/* Longships, built from curves. A ship lies along x with its bow at +x. */
import * as THREE from "../lib/three.module.js";
import { ink, PAL, rgb } from "./ink.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const HALF = 8;
const BEAM = 1.8, STRAKES = 7;
const beam = (u) => BEAM * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.5)), 0.8);
const keel = (u) => -0.5 + 2.5 * Math.pow(Math.abs(u), 4.5);
const rail = (u) => 1.55 + 2.5 * Math.pow(Math.abs(u), 3.6);
const side = (u, v, s, out = 0) => V(u * HALF, keel(u) + (rail(u) - keel(u)) * v, s * (beam(u) * Math.pow(v, 0.5) + out));

function skin(s, inner) {
  const g = new THREE.BufferGeometry(), P = [], UV = [], I = [], N = 44, K = inner ? 3 : STRAKES;
  for (let k = 0; k < K; k++) {
    const b = P.length / 3;
    for (let i = 0; i <= N; i++) for (let t = 0; t < 2; t++) {
      const u = (i / N) * 2 - 1, taper = 1 - Math.pow(Math.abs(u), 8);
      const p = side(u, (k + t) / K, s, inner ? -0.09 * taper : (t ? 0 : 0.085 * taper));
      P.push(p.x, p.y, p.z); UV.push(i / N, k + t * 0.999);
    }
    for (let i = 0; i < N; i++) {
      const a = b + i * 2, flip = (s > 0) !== !!inner;
      if (flip) I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); else I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  return g;
}
function deckGeo() {
  const g = new THREE.BufferGeometry(), P = [], UV = [], I = [], N = 30, y = 0.62;
  for (let i = 0; i <= N; i++) {
    const u = ((i / N) * 2 - 1) * 0.84, yy = Math.max(y, keel(u) + 0.35), v = (yy - keel(u)) / (rail(u) - keel(u)), w = beam(u) * Math.pow(v, 0.5) - 0.06;
    P.push(u * HALF, yy, w, u * HALF, yy, -w); UV.push((i / N) * 5, w * 3.2 + 20, (i / N) * 5, -w * 3.2 + 20);
    if (i < N) { const a = i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  return g;
}
export const tube = (pts, r, seg = 24, rad = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, rad, false);
export function rope(a, b, r = 0.03, sag = 0) { const m = a.clone().lerp(b, 0.5); m.y -= sag; return tube([a, m, b], r, 10, 5); }

function taperTube(pts, r0, r1, seg = 40) {            // a post that thins toward its tip
  const g = tube(pts, 1, seg, 8), c = new THREE.CatmullRomCurve3(pts), p = g.attributes.position, tmp = V(0, 0, 0);
  for (let i = 0; i <= seg; i++) { const q = c.getPointAt(i / seg), r = r0 + (r1 - r0) * (i / seg); for (let k = 0; k <= 8; k++) { const j = i * 9 + k; tmp.fromBufferAttribute(p, j).sub(q).multiplyScalar(r).add(q); p.setXYZ(j, tmp.x, tmp.y, tmp.z); } }
  g.computeVertexNormals(); return g;
}
function spiral(cx, cy, r, turns, start, dir, n = 22) { const o = []; for (let i = 0; i <= n; i++) { const k = i / n, a = start + dir * k * turns * Math.PI * 2, q = r * (1 - k * 0.8); o.push(V(cx + Math.cos(a) * q, cy + Math.sin(a) * q, 0)); } return o; }

function wolfHead() {
  const s = new THREE.Shape();
  [[-0.5, -0.9], [-0.55, 0.1], [-0.62, 0.75], [-0.5, 1.35], [-0.32, 0.92], [-0.12, 1.3], [0.02, 0.85], [0.5, 0.66], [1.28, 0.5], [1.42, 0.3], [1.36, 0.14], [1.1, 0.16], [0.98, 0.02], [0.82, 0.16], [0.7, 0.02], [0.52, 0.1], [0.46, -0.02],
    [0.62, -0.1], [0.74, 0.0], [0.86, -0.12], [1.12, -0.12], [1.1, -0.32], [0.7, -0.42], [0.3, -0.42], [0.12, -0.9]].forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 1 }); g.translate(0, 0, -0.18); return g;
}

/* A person: cloak, head, helmet. Instanced, because a crew is thirty of them. */
export function people(list) {
  const g = new THREE.Group(), n = list.length;
  const body = new THREE.CylinderGeometry(0.17, 0.36, 0.95, 9); body.translate(0, 0.47, 0);
  const head = new THREE.SphereGeometry(0.17, 12, 9); head.translate(0, 1.12, 0);
  const helm = new THREE.ConeGeometry(0.205, 0.32, 12); helm.translate(0, 1.31, 0);
  const parts = [[body, ink("#ffffff")], [head, ink(PAL.skin)], [helm, ink("#ffffff", { hd: V(1, 0.4, 0) })]].map(([geo, m]) => { const x = new THREE.InstancedMesh(geo, m, n); x.frustumCulled = false; g.add(x); return x; });
  const cloaks = [PAL.woodDark, PAL.deep, PAL.vellum, PAL.madder, PAL.iron, PAL.wood], d = new THREE.Object3D(), col = new THREE.Color();
  const set = (c, h) => { const v = rgb(h); return c.setRGB(v.x, v.y, v.z); };
  list.forEach((p, i) => { parts[0].setColorAt(i, set(col, p.cloak || cloaks[(i * 7 + 3) % 6])); parts[2].setColorAt(i, set(col, i % 4 === 1 ? PAL.woodDark : "#8d897c")); });
  let shown = n;
  g.userData.update = (t) => { for (let i = 0; i < n; i++) { const p = list[i]; d.position.set(p.x, p.y + (p.sit ? -0.3 : 0), p.z); d.rotation.set(0, 0, p.sit ? Math.sin(t * 1.7 + p.x * 0.05) * 0.16 * (p.dir || 1) : Math.sin(t * 1.2 + i) * 0.03); d.scale.setScalar(i < shown ? p.s || 1 : 0.0001); d.updateMatrix(); parts.forEach((m) => m.setMatrixAt(i, d.matrix)); } parts.forEach((m) => (m.instanceMatrix.needsUpdate = true)); };
  g.userData.show = (k) => { shown = Math.round(n * k); };
  g.userData.update(0); g.userData.mats = parts.map((p) => p.material);
  return g;
}

export function buildShip(o) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const M = {
    hull: ink(o.hull, { pat: 1, huv: 1 }), inner: ink(PAL.woodDark, { pat: 1, huv: 1 }), deck: ink(PAL.wood, { pat: 5, huv: 1.2 }), post: ink(o.trim, { hd: V(0.4, 1, 0) }),
    spar: ink(PAL.wood, { hd: V(1, 0.15, 0.2) }), rope: ink(PAL.woodDark, { shade: 0.3 }), iron: ink(PAL.iron), chest: ink(PAL.wood, { hd: V(0.2, 1, 0.3) }), oar: ink(PAL.vellum, { hd: V(0, 1, 0) }),
    shield: ink(o.shieldA, { pat: 2, col2: o.shieldB }), sail: ink(o.sailA, { sail: true, pat: o.sailPat, col2: o.sailB, hd: V(1, 0.5, 0), belly: o.belly ?? 1.2, shade: o.mine ? 0.55 : 1 }), wound: ink(PAL.ink, { shade: 0, double: true }), plank: ink(PAL.vellum, { hd: V(1, 0.3, 0) })
  };
  const add = (geo, m, p = body) => { const x = new THREE.Mesh(geo, m); x.frustumCulled = false; p.add(x); return x; };
  for (const s of [1, -1]) {
    add(skin(s), M.hull); add(skin(s, true), M.inner);
    const line = []; for (let i = 0; i <= 26; i++) { const u = (i / 26) * 2 - 1; line.push(side(u, 1, s, 0.03)); } add(tube(line, 0.085, 60, 6), M.post);
  }
  add(deckGeo(), M.deck);
  /* stem and stern */
  const low = [V(5.6, -0.45, 0), V(6.9, 0.35, 0), V(7.75, 1.7, 0), V(8.1, 3.3, 0)];
  if (o.head === "wolf") { add(taperTube([...low, V(8.35, 4.6, 0), V(8.7, 5.6, 0)], 0.3, 0.26), M.post); const h = add(wolfHead(), M.post); h.position.set(8.95, 6.2, 0); h.rotation.z = -0.05; h.scale.setScalar(1.12); }
  else add(taperTube([...low, V(8.35, 4.7, 0), ...spiral(9.05, 5.7, 0.85, 1.45, Math.PI * 1.12, -1)], 0.3, 0.12, 80), M.post);
  const st = low.map((p) => V(-p.x, p.y, 0));
  if (o.shortStern) add(taperTube([...st, V(-8.2, 3.9, 0)], 0.3, 0.24), M.post);
  else add(taperTube([...st, V(-8.4, 4.6, 0), ...spiral(-8.85, 5.35, 0.6, 1.3, Math.PI * -0.05, 1)], 0.28, 0.1, 70), M.post);
  /* steering oar */
  const helm = add(taperTube([V(-6.3, 3.2, 1.35), V(-6.6, 1.4, 1.6), V(-6.9, -0.8, 1.65)], 0.09, 0.2), M.spar); helm.scale.z = 1;

  /* shields */
  const nS = 10, sg = new THREE.CylinderGeometry(0.56, 0.56, 0.1, 22); sg.rotateX(Math.PI / 2);
  const shields = new THREE.InstancedMesh(sg, M.shield, nS * 2), boss = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 10, 8), M.iron, nS * 2); shields.frustumCulled = boss.frustumCulled = false; body.add(shields, boss);
  const d = new THREE.Object3D(), c = new THREE.Color();
  const setShields = (f) => { for (let i = 0; i < nS * 2; i++) { const s = i < nS ? 1 : -1, k = i % nS, x = -5.1 + k * 1.13, u = x / HALF, keep = ((k * 7 + 2) % nS) / nS < f; d.position.set(x, rail(u) - 0.08, s * (beam(u) + 0.13)); d.rotation.set(s * -0.12, 0, ((k * 37) % 7) * 0.4); d.scale.setScalar(keep ? 1 : 0.0001); d.updateMatrix(); shields.setMatrixAt(i, d.matrix); d.position.z += s * 0.08; d.updateMatrix(); boss.setMatrixAt(i, d.matrix); } shields.instanceMatrix.needsUpdate = boss.instanceMatrix.needsUpdate = true; };
  for (let i = 0; i < nS * 2; i++) { const v = i % 2 ? 1 : 0.8; shields.setColorAt(i, c.setRGB(v, v, v)); } setShields(1);

  /* oars, rowed in time */
  const nO = 9, og = new THREE.CylinderGeometry(0.05, 0.05, 4.6, 6); og.translate(0, -1.5, 0); const bg = new THREE.BoxGeometry(0.26, 1, 0.06); bg.translate(0, -3.9, 0);
  const oars = new THREE.InstancedMesh(og, M.oar, nO * 2), blades = new THREE.InstancedMesh(bg, M.oar, nO * 2); oars.frustumCulled = blades.frustumCulled = false; body.add(oars, blades);
  let oarKeep = 1;
  const setOars = (t, pull) => { for (let i = 0; i < nO * 2; i++) { const s = i < nO ? 1 : -1, k = i % nO, x = -4.55 + k * 1.13; d.position.set(x, rail(x / HALF) - 0.42, s * beam(x / HALF)); d.rotation.set(s * -(0.98 + 0.1 * Math.cos(t * 1.7) * pull), 0, 0.12 + Math.sin(t * 1.7) * 0.34 * pull, "YXZ"); d.scale.setScalar(((k * 5 + 1) % nO) / nO < oarKeep ? 1 : 0.0001); d.updateMatrix(); oars.setMatrixAt(i, d.matrix); blades.setMatrixAt(i, d.matrix); } oars.instanceMatrix.needsUpdate = blades.instanceMatrix.needsUpdate = true; };

  /* crew at the benches, and a few on their feet */
  const list = [];
  for (let k = 0; k < 9; k++) for (const s of [1, -1]) if (!(k === 4 || k === 5) || !o.mine) list.push({ x: -4.4 + k * 1.13, y: 0.98, z: s * 0.95, sit: true, dir: 1 });
  list.sort((a, b) => ((a.x * 13.7 + a.z * 7) % 3) - ((b.x * 13.7 + b.z * 7) % 3));
  list.unshift({ x: -6.2, y: 1.15, z: 0.35, s: 1.12, cloak: o.mine ? PAL.deep : PAL.madder }); if (!o.mine) list.unshift({ x: 5.4, y: 1.0, z: 0.5, s: 1.1, cloak: PAL.ink }, { x: 6.0, y: 1.25, z: -0.2 });
  else list.push({ x: 5.6, y: 1.0, z: 0.3, s: 1.05, cloak: PAL.madder });
  const crew = people(list); body.add(crew);

  /* the hold: chests and barrels amidships */
  const cargo = new THREE.Group(); body.add(cargo);
  const lids = [[-0.4, 0.35, 1.1, 0.6], [0.55, -0.5, 0.9, 0.7], [-1.25, -0.35, 0.8, 0.55]];
  for (const [x, z, w, h] of lids) { const b = add(new THREE.BoxGeometry(w, h, 0.65), M.chest, cargo); b.position.set(x, 0.62 + h / 2, z); b.rotation.y = x; const r = add(new THREE.BoxGeometry(w * 0.12, h + 0.04, 0.69), M.iron, cargo); r.position.copy(b.position); r.rotation.y = x; }
  for (const [x, z] of [[1.35, 0.35], [-1.75, 0.45], [1.5, -0.4]]) { const b = add(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 12), M.chest, cargo); b.position.set(x, 1.02, z); for (const y of [-0.22, 0.22]) { const h = add(new THREE.CylinderGeometry(0.325, 0.325, 0.07, 12), M.iron, cargo); h.position.set(x, 1.02 + y, z); } }

  /* mast, yard, sail */
  const mh = o.mast, rig = new THREE.Group(); rig.position.set(o.mastX ?? 0.2, 0, 0); body.add(rig);
  const mast = add(new THREE.CylinderGeometry(0.1, 0.19, mh, 10), M.spar, rig); mast.position.y = mh / 2;
  const yard = new THREE.Group(); yard.position.y = mh - 0.7; yard.rotation.y = o.brace; rig.add(yard);
  const spar = add(new THREE.CylinderGeometry(0.1, 0.1, o.sailW + 0.7, 8), M.spar, yard); spar.rotation.z = Math.PI / 2;
  const sg2 = new THREE.PlaneGeometry(o.sailW, o.sailH, 26, 18); sg2.translate(0, -o.sailH / 2, 0.1);
  add(sg2, M.sail, yard);
  const top = V(0, mh - 0.15, 0), ropes = new THREE.Group(); rig.add(ropes);
  const off = o.mastX ?? 0.2;
  for (const [x, z] of [[7.4 - off, 0], [-7.4 - off, 0], [-1.7, 1.75], [-1.7, -1.75], [1.4, 1.75], [1.4, -1.75]]) add(rope(top, V(x, Math.abs(x) > 5 ? 3.6 : 1.6, z), 0.035), M.rope, ropes);
  if (o.pennant) { const p = add(new THREE.PlaneGeometry(1.5, 0.42, 10, 2), ink(PAL.madder, { sail: true, belly: 0.15 }), rig); p.position.set(0.8, mh + 0.15, 0); }

  /* breaches, revealed as the Hull goes */
  const holes = [];
  for (const [u, v, r] of [[0.28, 0.62, 0.46], [-0.42, 0.7, 0.4], [-0.08, 0.55, 0.55], [0.56, 0.66, 0.38], [-0.66, 0.66, 0.36], [0.1, 0.8, 0.4]]) for (const s of o.mine ? [] : [1, -1]) {
    const h = new THREE.Group(), sh = new THREE.Shape(); for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2, q = r * (i % 2 ? 1.15 : 0.62) * (1 + 0.25 * Math.sin(i * 5.1)); i ? sh.lineTo(Math.cos(a) * q * 1.5, Math.sin(a) * q) : sh.moveTo(q * 1.5, 0); }
    add(new THREE.ShapeGeometry(sh), M.wound, h); for (let i = 0; i < 3; i++) { const p = add(new THREE.BoxGeometry(r * 1.3, 0.09, 0.05), M.plank, h); p.position.set((i - 1) * r * 0.7, (i - 1) * 0.16, 0.05); p.rotation.z = 0.7 - i * 0.75; }
    h.position.copy(side(u, v, s, 0.24)); h.rotation.y = s > 0 ? 0 : Math.PI; h.visible = false; body.add(h); holes.push(h);
  }

  const ship = {
    group: g, body, M, crew, yard, rig, half: HALF, pull: 1, list: 0, sink: 0,
    anchors: { hull: V(o.mine ? -1.5 : 2.6, 0.9, o.mine ? 1.9 : 0), sail: V(off, mh * (o.mine ? 0.45 : 0.72), 0), weapons: V(o.mine ? 4.2 : 4.6, 2.2, o.mine ? 1.5 : 0), crew: V(o.mine ? -3.4 : -3.6, 1.9, 0), cargo: V(o.mine ? 0.2 : -0.6, 1.5, o.mine ? -0.4 : 0) },
    world(name) { return g.localToWorld((this.anchors[name] || name).clone()); },
    areaState(a, s) {
      const k = s === "sound" ? 0 : s === "damaged" ? 1 : 2;
      if (a === "sail") { M.sail.uniforms.uDamage.value = [0, 0.5, 0.95][k]; M.sail.uniforms.uSlack.value = [0, 0.25, 0.9][k]; yard.rotation.z = [0, 0.06, 0.42][k]; yard.position.y = mh - [0.7, 0.8, 2.1][k]; ropes.children.forEach((r, i) => (r.visible = i >= k * 2)); M.sail.uniforms.uChar.value = [0, 0.25, 0.5][k]; }
      if (a === "weapons") setShields([1, 0.55, 0.12][k]);
      if (a === "crew") { crew.userData.show([1, 0.6, 0.22][k]); oarKeep = [1, 0.7, 0.35][k]; }
      if (a === "cargo") { cargo.children.forEach((c, i) => (c.visible = k < 2 || i > 9)); M.chest.uniforms.uChar.value = [0, 0.45, 1][k]; }
    },
    hullState(f) { const n = Math.floor((1 - f) * 7.2) * 2; holes.forEach((h, i) => (h.visible = i < n)); this.list = (1 - f) * 0.09; this.sink = (1 - f) * 0.35; M.hull.uniforms.uChar.value = Math.max(0, 0.5 - f) * 0.7; },
    flash(v) { for (const k in M) M[k].uniforms.uFlash.value = v; crew.userData.mats.forEach((m) => (m.uniforms.uFlash.value = v)); },
    tick(t) { setOars(t, this.pull); crew.userData.update(t * (this.pull > 0.05 ? 1 : 0.4)); }
  };
  ship.tick(0);
  return ship;
}

export const LOOKS = {
  mine: { mine: true, hull: "#9a8057", trim: "#6d5539", shieldA: PAL.sea, shieldB: PAL.bone, sailA: PAL.bone, sailB: PAL.sea, sailPat: 4, sailW: 7.4, sailH: 4.4, mast: 10.6, brace: 0.36, mastX: 1.6, belly: 1.1, shortStern: true },
  wolf: { hull: "#8b7350", trim: "#54422c", shieldA: PAL.madder, shieldB: PAL.vellum, sailA: PAL.madder, sailB: PAL.vellum, sailPat: 3, sailW: 7.6, sailH: 5.0, mast: 9.4, brace: 0.2, head: "wolf", pennant: true }
};
