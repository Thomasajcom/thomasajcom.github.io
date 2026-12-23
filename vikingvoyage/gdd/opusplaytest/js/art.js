/* Card illustrations, printed from the same models and the same ink as the
 * battle. Each one is a small set, a camera and nothing else. */
import * as THREE from "../lib/three.module.js";
import { ink, PAL, seaMaterial, skyMaterial, Press, U } from "./ink.js";
import { buildShip, LOOKS, people, tube, rope } from "./ship.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function printArt(renderer, stage, w = 672, h = 378) {
  const press = new Press(renderer); press.size(w, h); press.mat.uniforms.uVig.value = 0.5;
  const out = new THREE.WebGLRenderTarget(w, h), cam = new THREE.PerspectiveCamera(34, w / h, 0.1, 1200);
  const base = new THREE.Scene(), sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), skyMaterial()), sg = new THREE.PlaneGeometry(260, 260, 130, 130); sg.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(sg, seaMaterial()); sky.renderOrder = -5; base.add(sky, sea);
  const wolf = buildShip(LOOKS.wolf), mine = buildShip({ ...LOOKS.mine, shortStern: false, brace: 0.3 }); base.add(wolf.group, mine.group);
  const wood = ink(PAL.woodDark, { shade: 0.5 }), oak = ink("#a58a62", { hd: V(0.3, 1, 0.2) }), iron = ink("#77736a"), bone = ink(PAL.bone), mad = ink(PAL.madder, { shade: 0.4 }), och = ink("#e0ac55", { shade: 0 }), sh = ink(PAL.sea, { pat: 2, col2: PAL.bone });
  const buf = new Uint8Array(w * h * 4), cv = document.createElement("canvas"); cv.width = w; cv.height = h; const cx = cv.getContext("2d"), px = U.uPx.value, tm = U.uTime.value; U.uPx.value = 0.95; U.uTime.value = 3.4;
  let tmp;
  const put = (m, p, r = [0, 0, 0], s = 1) => { m.position.copy(p); m.rotation.set(...r); m.scale.setScalar(s); tmp.add(m); return m; };
  const fly = (k, p, to, s = 1, roll = 0) => { const m = stage.mk[k](); m.position.copy(p); m.lookAt(to); m.rotateZ(roll); m.scale.setScalar(s); tmp.add(m); return m; };
  const flame = (p, s = 1) => { const mk = (q, m, z) => { const g = new THREE.Shape(); g.moveTo(0, -0.5 * q); g.bezierCurveTo(0.62 * q, -0.45 * q, 0.42 * q, 0.2 * q, 0.1 * q, 0.95 * q); g.bezierCurveTo(0.06 * q, 0.45 * q, -0.2 * q, 0.42 * q, -0.26 * q, 0.62 * q); g.bezierCurveTo(-0.55 * q, 0.1 * q, -0.55 * q, -0.42 * q, 0, -0.5 * q); const x = new THREE.Mesh(new THREE.ShapeGeometry(g, 10), m); x.position.z = z; return x; }; const g = new THREE.Group(); g.add(mk(1, mad, 0), mk(0.58, och, 0.12)); g.children[1].position.y = -0.16; g.position.copy(p); g.scale.setScalar(s); g.userData.face = 1; tmp.add(g); };
  const box = (a, b, c, m) => new THREE.Mesh(new THREE.BoxGeometry(a, b, c), m), cyl = (a, b, c, m, n = 14) => new THREE.Mesh(new THREE.CylinderGeometry(a, b, c, n), m);
  const shield = (p, s = 1, ry = 0, rz = 0) => { const g = new THREE.Group(), d = cyl(0.95, 0.95, 0.14, sh, 30), b = new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 10), iron); d.geometry.rotateX(Math.PI / 2); b.position.z = 0.1; g.add(d, b); g.rotation.set(0, ry, rz); g.position.copy(p); g.scale.setScalar(s); tmp.add(g); return g; };
  const show = (o = {}) => { wolf.group.visible = !!o.wolf; mine.group.visible = !!o.mine; if (o.wolf) { wolf.group.position.set(...o.wolf); wolf.group.rotation.set(0, o.wr ?? Math.PI, 0); } if (o.mine) { mine.group.position.set(...o.mine); mine.group.rotation.set(0, o.mr ?? 0, 0); } sea.visible = o.sea !== false;
    const f = sea.material.uniforms; f.uShip.value[1].set(o.wolf ? o.wolf[0] : 900, o.wolf ? o.wolf[2] : 0, 8, 2.1); f.uShip.value[0].set(o.mine ? o.mine[0] : 900, o.mine ? o.mine[2] : 0, Math.abs(Math.cos(o.mr || 0)) * 6 + 2, Math.abs(Math.sin(o.mr || 0)) * 6 + 2); };
  const shot = (p, a, fov = 34) => { cam.position.copy(p); cam.lookAt(a); cam.fov = fov; };

  const SETS = {
    axes() { show({ wolf: [0, 0, 0] }); fly("axe", V(-1.5, 3.1, 4.6), V(0, 5.4, 0), 1.25, 0.5); fly("axe", V(0.6, 2.7, 5.2), V(-1.6, 6.5, 1), 1.35, -0.3); fly("axe", V(2.3, 3.5, 4.2), V(2, 1, -1), 1.15, 0.2); shot(V(0.4, 2.5, 9.2), V(0.4, 2.3, 0)); },
    ram() { show({ wolf: [0, 0, 0], wr: Math.PI, mine: [-4.4, 0.1, 9.4], mr: Math.PI * 0.36 }); for (let i = 0; i < 9; i++) put(box(0.9, 0.1, 0.16, oak), V(-0.6 + Math.sin(i * 2.1) * 1.8, 2.3 + Math.cos(i * 1.3) * 1.4, 2.4 + (i % 3) * 0.4), [i, i * 2, i * 0.7]); shot(V(8.6, 3.6, 11.5), V(-1.0, 2.0, 2.4), 36); },
    spears() { show({ wolf: [2, 0, -10] }); [[-3.2, 2.4, 3], [-1.7, 3.5, 2], [-0.2, 2.5, 1], [-2.6, 4.2, -1]].forEach((p) => fly("spear", V(...p), V(p[0] + 5, p[1] + 0.2, p[2] - 6), 1.25)); shot(V(-1.6, 2.6, 10), V(0.2, 2.8, -2)); },
    stones() { show({ wolf: [1.5, 0, -8] }); [[-1.8, 3.4, 3.4, 1.9], [0.4, 2.3, 4.4, 1.5], [1.9, 3.9, 2, 1.7], [-0.4, 4.4, 1, 1.2]].forEach(([x, y, z, s], i) => put(stage.mk.stone(), V(x, y, z), [i, i * 2, i], s)); shot(V(0, 2.4, 10.5), V(0.2, 3, -1)); },
    fire() { show({ wolf: [-0.4, 0, 0] }); [[-2.6, 5.6], [0.7, 7.2], [2.0, 5.2]].forEach(([x, y]) => { fly("arrow", V(x - 1, y - 0.1, 3), V(x + 4, y + 0.6, -3), 1.5); flame(V(x + 0.35, y + 0.55, 3.2), 0.72); }); flame(V(-0.6, 5.0, 1.6), 1.1); flame(V(1.7, 6.7, 1.6), 0.9); shot(V(0, 4.8, 12), V(0.2, 5.6, 0), 32); },
    archers() { show({ wolf: [0, 0, 0] }); tmp.add(people([{ x: -1.8, y: 1.1, z: 0.8, s: 1.35, cloak: PAL.ink }, { x: 0.2, y: 1.1, z: 0.8, s: 1.35, cloak: PAL.madder }, { x: 2.2, y: 1.1, z: 0.8, s: 1.35, cloak: PAL.deep }])); [[-1.3, 1.6], [0.5, 2.3], [0.9, 1.4], [2.8, 1.8]].forEach(([x, y]) => fly("arrow", V(x - 0.25, y + 0.35, 2.6), V(x + 1, y - 1, -0.6), 0.95)); shot(V(-0.8, 2.6, 8), V(0.2, 2.1, 0), 34); },
    seam() { show({ wolf: [0, 0, 0] }); fly("arrow", V(-1.35, 1.0, 3.9), V(1.6, 0.4, 0.4), 1.7); fly("arrow", V(0.5, 1.35, 3.5), V(3, 0.5, 0), 1.6); shot(V(-1.6, 1.5, 7.2), V(0.4, 0.9, 1.4), 34); },
    loose() { show({ mine: [-5.5, 0, -9], mr: Math.PI * 0.8 }); [[2.2, 3.4, 4], [3.4, 2.5, 3], [0.6, 4.2, 2], [2.8, 4.6, 1]].forEach((p) => fly("arrow", V(...p), V(p[0] + 7, p[1] - 0.4, p[2] + 1), 1.5)); shot(V(0.4, 2.6, 12), V(-0.6, 3.1, -4), 36); },
    hold() { show({ sea: false }); hold(); [[-1.4, 1.9, 0.5, 1.3], [0.2, 2.3, 0.3, 1.8], [1.7, 1.7, 0.7, 1.2], [-0.5, 1.2, 1.4, 0.8]].forEach(([x, y, z, s]) => flame(V(x, y, z), s)); shot(V(0.2, 2.2, 6.6), V(0.1, 1.2, 0), 34); },
    slip() { show({ mine: [-5.8, 0, -1], mr: 0.35 }); [[1.6, 0.8, 2.6], [2.9, 0.7, 1], [0.7, 0.8, 4], [3.8, 0.8, 3.2]].forEach((p) => fly("spear", V(p[0], p[1], p[2]), V(p[0] + 0.7, p[1] - 3, p[2] - 0.4), 0.95)); shot(V(2.6, 4.2, 12.5), V(-0.4, 1.3, 0), 36); },
    wall() { show({}); for (let i = 0; i < 6; i++) shield(V(-3.3 + i * 1.32, 1.55, 2 + (i % 2) * 0.16), 0.98, 0, i * 0.5); tmp.add(people([0, 1, 2, 3, 4].map((i) => ({ x: -2.6 + i * 1.32, y: 1.15, z: 1.3, s: 1.3, cloak: PAL.woodDark })))); [[-1.4, 2.0], [1.5, 1.6]].forEach(([x, y]) => fly("arrow", V(x, y + 0.2, 3), V(x + 0.3, y - 0.1, 1), 1)); shot(V(0, 1.9, 8), V(0, 1.85, 0), 32); },
    patch() { show({ wolf: [0, 0, 0] }); put(box(1.9, 0.42, 0.1, bone), V(0.2, 1.2, 2.12), [0.05, 0, 0.16]); put(box(1.6, 0.4, 0.1, oak), V(0.35, 0.78, 2.08), [0.05, 0, -0.12]); for (const [x, y] of [[-0.55, 1.08], [0.95, 1.33], [-0.3, 0.86], [1.0, 0.68]]) put(cyl(0.06, 0.06, 0.08, iron), V(x, y, 2.2), [1.57, 0, 0]); const h = new THREE.Group(); h.add(put(box(0.36, 0.36, 0.72, iron), V(0, 0.75, 0))); h.add(cyl(0.07, 0.08, 1.7, oak)); put(h, V(1.55, 1.75, 2.9), [0.2, -0.7, 0.9], 1); shot(V(0.5, 1.5, 6), V(0.55, 1.2, 1.4), 34); },
    back() { show({ mine: [0, 0, -3.2], mr: 0 }); shot(V(-4.2, 5.4, 5.4), V(0.8, 0.0, -0.6), 40); },
    horn() { show({}); const pts = [V(-2.7, 0.5, 0), V(-1.6, 0.15, 0.1), V(-0.3, 0.35, 0.1), V(0.9, 1.15, 0), V(1.6, 2.4, 0)], c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, 60, 1, 14, false), p = g.attributes.position, t = V(0, 0, 0); for (let i = 0; i <= 60; i++) { const q = c.getPointAt(i / 60), r = 0.09 + 0.55 * Math.pow(i / 60, 1.35); for (let k = 0; k <= 14; k++) { const j = i * 15 + k; t.fromBufferAttribute(p, j).sub(q).multiplyScalar(r).add(q); p.setXYZ(j, t.x, t.y, t.z); } } g.computeVertexNormals(); const G = new THREE.Group(); G.add(new THREE.Mesh(g, ink("#d9c79a", { hd: V(1, 0.6, 0), double: true }))); for (const [k, r] of [[0.99, 0.68], [0.62, 0.42], [0.12, 0.17]]) { const q = c.getPointAt(k), b = new THREE.Mesh(new THREE.TorusGeometry(r, 0.075, 8, 26), ink(PAL.madder)); b.position.copy(q); b.lookAt(q.clone().add(c.getTangentAt(k))); G.add(b); } G.add(new THREE.Mesh(rope(c.getPointAt(0.13), c.getPointAt(0.6), 0.05, 1.0), wood)); put(G, V(0.4, 1.7, 0), [0, 0.35, 0]); shot(V(0, 2.2, 8.2), V(0.1, 2.55, 0), 32); },
    mock() { show({ wolf: [6.5, 0, -26], mine: [0, 0, 0], mr: 0 }); tmp.add(people([{ x: -1.9, y: 1.25, z: 1.0, s: 1.3, cloak: PAL.madder }, { x: 0, y: 1.25, z: 1.0, s: 1.45, cloak: PAL.deep }, { x: 1.8, y: 1.25, z: 1.0, s: 1.3, cloak: PAL.woodDark }])); fly("axe", V(-1.25, 3.3, 1.4), V(-1.0, 6, 1), 1.0, 1.4); fly("axe", V(0.75, 3.7, 1.4), V(1.1, 6, 1), 1.05, -1.4); fly("spear", V(2.5, 2.9, 1.4), V(2.75, 6, 1.2), 0.9); shot(V(-1.2, 3.3, 9.4), V(0.4, 2.7, 0), 34); },
    beat() { show({}); shield(V(-0.75, 2.2, 1.2), 1.6, 0.15, 0.4); shield(V(1.9, 1.9, 0), 1.3, -0.2, 1.2); fly("axe", V(0.4, 2.9, 3.1), V(-0.7, 3.2, 2.4), 1.5, 0.3); shot(V(0, 2.2, 7.6), V(0.3, 2.2, 0), 32); },
    rally() { show({ mine: [0, 0, 0], mr: Math.PI / 2 }); shot(V(0.35, 4.6, 8.6), V(0, 0.9, -1.5), 40); },
    trim() { show({ sea: false }); hold(); shot(V(0.2, 2.2, 6.6), V(0.1, 1.2, 0), 34); }
  };
  function hold() {
    put(box(12, 0.2, 7, ink(PAL.wood, { pat: 5, huv: 1.2 })), V(0, 0, 0)); for (let i = 0; i < 6; i++) put(box(12, 0.52, 0.2, ink(i % 2 ? "#7d6546" : "#8a7150", { hd: V(0, 1, 0) })), V(0, 0.4 + i * 0.55, -2.4 - i * 0.05));
    for (const [x, z, a, b, r] of [[-1.7, 0.4, 1.5, 0.95, 0.15], [0.35, 0, 1.7, 1.15, -0.08], [-0.5, 1.2, 1.0, 0.6, 0.4]]) { const g = new THREE.Group(), m = box(a, b, 0.95, oak); g.add(m); for (const k of [-0.32, 0.32]) { const s = box(0.13, b + 0.05, 1.0, iron); s.position.x = k * a; g.add(s); } const lid = cyl(0.5, 0.5, a, oak, 18); lid.rotation.z = Math.PI / 2; lid.scale.x = 0.55; lid.position.y = b / 2; g.add(lid); put(g, V(x, 0.12 + b / 2, z), [0, r, 0]); }
    for (const [x, z, s] of [[2.1, 0.1, 1.2], [2.6, 1.1, 0.9], [-2.9, -0.4, 1.15]]) { const g = new THREE.Group(); g.add(cyl(0.5, 0.5, 1.25, oak, 18)); for (const y of [-0.4, 0, 0.4]) { const h = cyl(0.53, 0.53, 0.1, iron, 18); h.position.y = y; g.add(h); } put(g, V(x, 0.12 + 0.62 * s, z), [0, x, 0], s); }
    const coil = new THREE.Group(); for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 8, 24), ink("#cdbb90")); t.rotation.x = Math.PI / 2; t.position.y = i * 0.15; coil.add(t); } put(coil, V(1.05, 0.2, 1.7), [0, 0, 0], 1.1);
  }
  const res = {};
  for (const id in SETS) {
    tmp = new THREE.Group(); base.add(tmp); SETS[id](); cam.updateProjectionMatrix(); sky.position.copy(cam.position).setY(0);
    tmp.children.forEach((c) => c.userData.face && c.quaternion.copy(cam.quaternion));
    press.draw(base, cam, out, 1.9); renderer.readRenderTargetPixels(out, 0, 0, w, h, buf);
    const im = cx.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(buf.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); cx.putImageData(im, 0, 0);
    res[id] = cv.toDataURL("image/jpeg", 0.86); base.remove(tmp);
  }
  renderer.setRenderTarget(null); press.rt.dispose(); out.dispose(); U.uPx.value = px; U.uTime.value = tm; return res;
}
