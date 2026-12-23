/* The stage: your ship from over the shoulder, theirs broadside, and
 * everything that flies between them. It knows no rules; ui.js tells it what
 * happened and waits for the promise. */
import * as THREE from "../lib/three.module.js";
import { ink, seaMaterial, skyMaterial, Press, U, PAL, rgb, waveAt, NOISE } from "./ink.js";
import { buildShip, LOOKS, rope, tube } from "./ship.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RANGE = { close: { x: 9.3, z: -14.5 }, far: { x: 9.5, z: -44 } };
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const EASE = { io: (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2), out: (k) => 1 - Math.pow(1 - k, 3), in: (k) => k * k * k, lin: (k) => k };
const pick = (a) => a[(Math.random() * a.length) | 0], rnd = (a, b) => a + Math.random() * (b - a);

export class Stage {
  constructor(canvas) {
    THREE.ColorManagement.enabled = false;
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: false }));
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.setClearColor(0xe9dfc6, 1);
    this.canvas = canvas; this.press = new Press(r); this.speed = 1; this.calm = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(38, 16 / 9, 0.3, 1200);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(700, 40, 24), skyMaterial()); this.sky.renderOrder = -5;
    const sg = new THREE.PlaneGeometry(700, 420, 230, 210); sg.rotateX(-Math.PI / 2); sg.translate(0, 0, -150);
    this.sea = new THREE.Mesh(sg, seaMaterial()); this.scene.add(this.sky, this.sea);
    this.you = buildShip(LOOKS.mine); this.you.group.rotation.y = Math.PI / 2; this.scene.add(this.you.group);
    this.foe = buildShip(LOOKS.wolf); this.foe.group.rotation.y = Math.PI; this.scene.add(this.foe.group);
    this.foeAt = { x: RANGE.far.x, z: RANGE.far.z, yaw: 0, roll: 0, y: 0, pitch: 0 }; this.range = "far";
    this.youAt = { y: 0, roll: 0, z: 0 };
    this.view = { k: 0, drift: 0, menu: 1 }; this.shake = 0; this.hurt = 0; this.flashV = 0; this.fires = {};
    this.tweens = []; this.flying = []; this.t = 0; this.last = 0;
    this.parts(); this.makeAmmo(); this.resize(); addEventListener("resize", () => this.resize());
  }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, 2, 2200 / w) * (this.q ??= 1);
    this.r.setPixelRatio(1); this.r.setSize(Math.max(2, Math.round(w * d)), Math.max(2, Math.round(h * d)), false); this.press.size(Math.round(w * d), Math.round(h * d));
    U.uPx.value = Math.max(0.8, (h * d) / 900); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.w = w; this.h = h; this.dpr = d;
  }

  /* Print fewer dots when the graphics card cannot keep up. */
  pace(real) {
    if (real > 0.2) return (this.slow = 0);
    this.slow = (this.slow || 0) * 0.97 + (real > 0.024 ? 1 : 0) * 0.03;
    if (this.slow > 0.75 && this.q > 0.5) { this.q -= 0.15; this.slow = 0; this.resize(); }
  }

  /* ── time ── */
  tween(ms, fn, ease = "io") { return new Promise((ok) => { if (this.speed > 50) { fn(1); return ok(); } this.tweens.push({ t: 0, ms, fn, ease: EASE[ease], ok }); }); }
  wait(ms) { return this.tween(ms, () => {}); }
  run() { const loop = (n) => { this.raf = requestAnimationFrame(loop); this.frame(n); }; this.raf = requestAnimationFrame(loop); }
  frame(now) {
    const real = Math.min(1.5, (now - this.last) / 1000 || 0.016), dt = Math.min(0.05, real); this.last = now; this.t += dt; U.uTime.value = this.t; this.pace(real);
    /* tweens keep real time, so a slow machine drops frames and never drags a turn out */
    for (const w of this.tweens.slice()) { w.t += real * 1000 * this.speed; const k = clamp(w.t / w.ms, 0, 1); w.fn(w.ease(k), k); if (k >= 1) { this.tweens.splice(this.tweens.indexOf(w), 1); w.ok(); } }
    this.fly(real * Math.min(this.speed, 6)); this.step(dt * Math.min(this.speed, 3)); this.pose(dt); this.press.draw(this.scene, this.cam); this.onFrame && this.onFrame(dt);
  }

  pose(dt) {
    const t = this.t, f = this.foeAt, m = this.calm ? 0.35 : 1;
    const fy = waveAt(f.x, f.z, t), fg = this.foe.group;
    fg.position.set(f.x, fy * 0.75 + f.y - this.foe.sink, f.z); fg.rotation.set(Math.sin(t * 0.9) * 0.045 * m + f.roll + this.foe.list, Math.PI + f.yaw, Math.sin(t * 0.7 + 1) * 0.022 * m + f.pitch);
    const yy = waveAt(0, 0, t) * 0.5, yg = this.you.group; yg.position.set(0, yy * m + this.youAt.y - this.you.sink, this.youAt.z);
    yg.rotation.set(Math.sin(t * 0.75) * 0.028 * m + this.youAt.roll + this.you.list * 0.6, Math.PI / 2, Math.sin(t * 0.6) * 0.016 * m, "YXZ");
    this.foe.tick(t); this.you.tick(t * 0.9 + 1);
    const sh = this.sea.material.uniforms; sh.uShip.value[1].set(f.x, f.z, 8.0, 2.1); sh.uShip.value[0].set(0, this.youAt.z, 2.1, 7.6); sh.uFoam.value.set(1, clamp(1 + f.y * 0.3, 0, 1));
    this.view.k += ((this.range === "close" ? 1 : 0) - this.view.k) * Math.min(1, dt * 2.2 * Math.max(1, Math.min(this.speed, 4)));
    this.shake = Math.max(0, this.shake - dt * 2.6); this.hurt = Math.max(0, this.hurt - dt * 1.6);
    const k = EASE.io(clamp(this.view.k, 0, 1)), s = this.calm ? 0 : this.shake * this.shake * 0.45, mn = this.view.menu;
    const p = V(lerp(7.4, 7.6, k), lerp(8.6, 8.4, k) + yy * 0.6, lerp(23.5, 23.5, k)), a = V(lerp(3.0, 3.0, k), lerp(0.1, -0.2, k), lerp(-14, -14, k));
    p.lerp(V(-14 + Math.sin(t * 0.09) * 2.5, 4.4, -12), mn); a.lerp(V(9.5, 1.2, -48), mn);
    p.x += Math.sin(t * 0.33) * 0.12 * m + rnd(-s, s); p.y += rnd(-s, s);
    this.cam.position.copy(p); this.cam.lookAt(a); this.cam.rotateZ(Math.sin(t * 0.5) * 0.006 * m);
    this.cam.fov = lerp(38, 34, mn); this.cam.updateProjectionMatrix(); this.sky.position.set(p.x, 0, p.z);
    const pu = this.press.mat.uniforms; pu.uHurt.value = Math.min(1, this.hurt); pu.uT.value = this.calm ? 0 : Math.floor(t * 4) % 7;
    for (const key in this.fires) { const q = this.fires[key]; q.acc += dt * q.rate; while (q.acc > 1) { q.acc--; const w = q.ship.world(q.at.clone().add(V(rnd(-q.r, q.r), rnd(-0.3, 0.3), rnd(-0.4, 0.4)))); this.puff(w, "flame", 1); if (Math.random() < 0.35) this.puff(w.add(V(0, 0.8, 0)), "smoke", 1); } }
  }
  /* where a ship's area is on the page, in CSS pixels */
  at(who, name) { const p = this[who].world(name), d = p.distanceTo(this.cam.position); p.project(this.cam); return { x: (p.x * 0.5 + 0.5) * this.w, y: (-p.y * 0.5 + 0.5) * this.h, d, on: p.z < 1 }; }

  /* ── sparks, spray, splinters and smoke: all opaque, all inked ── */
  parts() {
    const N = (this.N = 900), g = new THREE.BufferGeometry(); this.P = Array.from({ length: N }, () => ({ life: 0 })); this.pi = 0;
    const attr = (n, k) => { const a = new THREE.BufferAttribute(new Float32Array(N * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.pA = { p: attr("position", 3), s: attr("aS", 4), c: attr("aC", 3) };
    const m = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: { ...U, uH: { value: 900 } },
      vertexShader: "in vec4 aS; in vec3 aC; out vec4 vS; out vec3 vC; out float vD; uniform float uH; void main(){ vS=aS; vC=aC; vec4 mv=modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; gl_PointSize=aS.x<=0.?0.:clamp(aS.x*uH*1.45/vD,1.,240.); }",
      fragmentShader: `layout(location=0) out vec4 oCol; layout(location=1) out vec4 oInfo; in vec4 vS; in vec3 vC; in float vD; uniform float uTime,uPx; ${NOISE}
        void main(){ vec2 q=gl_PointCoord*2.-1.; float a=vS.y,k=vS.z; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; float d; vec3 c=vC;
          if(k<.5){ d=length(q)-.86+.18*vn(q*3.+a*5.); float l=dot(normalize(vec3(q,.6)),vec3(-.5,.6,.5)); vec2 f=gl_FragCoord.xy/uPx; if(l<.25&&fract((f.x+f.y)*.16)<.55-l) c*=.25; }   /* smoke */
          else if(k<1.5) d=max(abs(q.x)-.92,abs(q.y)-.2-.12*q.x);                                              /* splinter */
          else if(k<2.5){ vec2 r=gl_PointCoord*2.-1.; r.y=-r.y; r.x+=sin(r.y*3.+uTime*9.+a)*.16*(r.y+1.)*.5; d=abs(r.x)-.62*(1.-smoothstep(-.75,1.,r.y))*smoothstep(-1.,-.5,r.y); if(d>-.22) c=vec3(.62,.17,.145); }  /* flame */
          else d=length(q*vec2(1.,.75))-.8;                                                                    /* drop */
          if(d>0.) discard; oCol=vec4(c,1.); oInfo=vec4(k*.2+.1,.5,.9,vD); }`
    });
    this.pts = new THREE.Points(g, m); this.pts.frustumCulled = false; this.scene.add(this.pts);
  }
  puff(p, kind, n = 1, o = {}) {
    const K = { smoke: { k: 0, s: [0.3, 0.6], v: [0.4, 1.0], up: 1.1, g: -0.25, life: [0.9, 1.7], c: ["#5b5a50", "#7b7a6b", "#98967f"], grow: 1.6 }, chip: { k: 1, s: [0.16, 0.42], v: [2, 6.5], up: 4.6, g: 11, life: [0.6, 1.2], c: [PAL.wood, PAL.vellum, PAL.woodDark], grow: 0, spin: 9 }, flame: { k: 2, s: [0.32, 0.75], v: [0.1, 0.5], up: 1.5, g: -1.2, life: [0.35, 0.75], c: [PAL.ochre, "#e2b25a"], grow: -0.7 }, spray: { k: 3, s: [0.12, 0.34], v: [1, 4], up: 6, g: 12, life: [0.5, 1.1], c: [PAL.bone, "#cfd6c4"], grow: 0 }, blood: { k: 3, s: [0.07, 0.16], v: [1, 3], up: 2.5, g: 9, life: [0.4, 0.7], c: [PAL.madder], grow: 0 } }[kind];
    for (let i = 0; i < n; i++) { const q = this.P[(this.pi = (this.pi + 1) % this.N)], a = Math.random() * 6.28, v = rnd(...K.v) * (o.v || 1); Object.assign(q, { K, x: p.x + rnd(-0.15, 0.15), y: p.y, z: p.z, vx: Math.cos(a) * v * 0.6, vz: Math.sin(a) * v * 0.4 + (o.toward || 0), vy: K.up * rnd(0.5, 1.1) * (o.v || 1), s: rnd(...K.s) * (o.s || 1), life: rnd(...K.life), max: 1, r: Math.random() * 6.28, c: rgb(pick(K.c)) }); q.max = q.life; }
  }
  step(dt) {
    const { p, s, c } = this.pA; this.pts.material.uniforms.uH.value = this.press.h;
    this.P.forEach((q, i) => { if (q.life <= 0) { s.setX(i, 0); return; } q.life -= dt; const K = q.K, k = 1 - Math.max(0, q.life) / q.max; q.vy -= K.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < -0.2 && K.g > 0) q.life = 0; if (K.spin) q.r += K.spin * dt; const z = q.s * (1 + K.grow * k) * (K.k === 0 ? 1 - Math.pow(k, 4) : K.k === 2 ? 1 - k * 0.5 : 1); p.setXYZ(i, q.x, q.y, q.z); s.setXYZW(i, q.life > 0 ? z : 0, q.r, K.k, k); c.setXYZ(i, q.c.x, q.c.y, q.c.z); });
    p.needsUpdate = s.needsUpdate = c.needsUpdate = true;
  }

  /* ── things that fly ── */
  makeAmmo() {
    const wood = ink(PAL.woodDark, { shade: 0.4 }), iron = ink(PAL.iron), bone = ink(PAL.bone), mad = ink(PAL.madder), stone = ink("#8f8b7e", { hd: V(1, 0.6, 0.2) });
    const mesh = (g, m) => new THREE.Mesh(g, m), cyl = (r, h, z = 0) => { const g = new THREE.CylinderGeometry(r, r, h, 6); g.rotateX(Math.PI / 2); g.translate(0, 0, z); return g; }, tip = (r, h, z) => { const g = new THREE.ConeGeometry(r, h, 6); g.rotateX(Math.PI / 2); g.translate(0, 0, z); return g; };
    const mk = { arrow: () => { const g = new THREE.Group(); g.add(mesh(cyl(0.035, 1.5), wood), mesh(tip(0.09, 0.26, 0.85), iron)); const f = mesh(new THREE.BoxGeometry(0.22, 0.02, 0.34), bone); f.position.z = -0.66; const f2 = f.clone(); f2.rotation.z = Math.PI / 2; g.add(f, f2); return g; },
      spear: () => { const g = new THREE.Group(); g.add(mesh(cyl(0.05, 2.9), wood), mesh(tip(0.13, 0.55, 1.7), iron)); return g; },
      stone: () => mesh(new THREE.DodecahedronGeometry(0.34, 0), stone),
      axe: () => { const g = new THREE.Group(); g.add(mesh(cyl(0.05, 1.3), wood)); const s = new THREE.Shape(); s.moveTo(0, -0.1); s.quadraticCurveTo(0.3, -0.12, 0.62, -0.42); s.quadraticCurveTo(0.76, 0, 0.62, 0.42); s.quadraticCurveTo(0.3, 0.14, 0, 0.12); const b = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }), iron); b.rotation.x = Math.PI / 2; b.position.set(0, 0.03, 0.5); g.add(b); return g; },
      flask: () => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.3, 12, 9), mad), n = mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.32, 8), wood); n.position.y = 0.34; g.add(b, n); return g; },
      harpoon: () => { const g = new THREE.Group(); const s = new THREE.Shape(); [[-0.05, -0.5], [-0.05, 0.1], [-0.34, -0.12], [0, 0.7], [0.34, -0.12], [0.05, 0.1], [0.05, -0.5]].forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p))); const b = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }), iron); b.rotation.x = Math.PI / 2; b.position.z = 1.9; g.add(mesh(cyl(0.075, 3.4), wood), b); return g; } };
    this.mk = mk;
  }
  /* kind, how many, from a ship's area to another ship's area. Resolves on first impact. */
  shoot(kind, n, from, to, area, o = {}) {
    const S = this[from], T = this[to], own = from === "you", src = own ? (o.src || V(3.4, 2.4, 0)) : V(o.close ? 0 : 1, 2.4, 0); let left = n;
    return new Promise((ok) => {
      if (this.speed > 50) return ok();
      for (let i = 0; i < n; i++) {
        const mesh = this.mk[kind](); mesh.visible = false; this.scene.add(mesh);
        const sp = o.spread ?? 1, a = src.clone().add(V(rnd(-2.6, 2.6) * sp, rnd(-0.2, 0.4), rnd(-0.9, 0.9) * sp)), b = (T.anchors[area] || area).clone().add(area === "sail" ? V(rnd(-2, 2), rnd(-1.6, 1.4), 0) : V(rnd(-2.2, 2.2) * sp, rnd(-0.5, 0.4), to === "foe" ? 0 : rnd(-0.8, 0.8)));
        this.flying.push({ mesh, S, T, a, b, t: -(i * (o.gap ?? 45)) / 1000, dur: (o.dur || 620) / 1000 * rnd(0.92, 1.08), arc: (o.arc ?? 4) * rnd(0.8, 1.2), kind, fire: o.fire, stick: kind !== "stone" && kind !== "flask", hit: () => { if (left === n) ok(); left--; }, spin: kind === "axe" ? 14 : kind === "stone" || kind === "flask" ? 7 : 0 });
      }
    });
  }
  fly(dt) {
    for (const f of this.flying.slice()) {
      f.t += dt; if (f.t < 0) continue; f.mesh.visible = true;
      if (f.stuck) { if (f.t > 4) { f.mesh.parent && f.mesh.parent.remove(f.mesh); this.flying.splice(this.flying.indexOf(f), 1); } continue; }
      const k = Math.min(1, f.t / f.dur), A = f.S.world(f.a), B = f.T.world(f.b), q = A.clone().lerp(B, k); q.y += Math.sin(k * Math.PI) * f.arc;
      const k2 = Math.min(1, k + 0.02), n = A.clone().lerp(B, k2); n.y += Math.sin(k2 * Math.PI) * f.arc; f.mesh.position.copy(q); if (k < 0.97) f.mesh.lookAt(n); if (f.spin) f.mesh.rotateX(f.t * f.spin);
      if (f.fire) { if (Math.random() < 0.8) this.puff(q, "flame", 1, { s: 0.7 }); }
      if (k >= 1) { f.hit(); if (f.stick) { f.stuck = true; f.t = 0; f.T.body.attach(f.mesh); } else { this.scene.remove(f.mesh); this.flying.splice(this.flying.indexOf(f), 1); } this.puff(q, "chip", 2, { s: 0.7 }); }
    }
  }

  /* ── what ui.js calls ── */
  reset() {
    this.tweens = []; this.flying.forEach((f) => f.mesh.parent && f.mesh.parent.remove(f.mesh)); this.flying = []; this.fires = {}; this.unline();
    if (this.white) { this.white.parent.remove(this.white); this.white = null; }
    for (const s of [this.you, this.foe]) { for (const a of ["sail", "weapons", "crew", "cargo"]) s.areaState(a, "sound"); s.hullState(1); s.pull = 1; s.flash(0); }
    Object.assign(this.foeAt, { ...RANGE.far, yaw: 0, roll: 0, y: 0, pitch: 0 }); Object.assign(this.youAt, { y: 0, roll: 0, z: 0 }); this.range = "far"; this.view.k = 0; this.hurt = this.shake = 0; this.press.mat.uniforms.uFade.value = 0;
  }
  menu(on) { const a = this.view.menu; return this.tween(on ? 900 : 1700, (k) => (this.view.menu = lerp(a, on ? 1 : 0, k))); }
  async move(to, hauled) {
    this.range = to; const a = { ...this.foeAt }, b = RANGE[to];
    await this.tween(hauled ? 850 : 1050, (k) => { this.foeAt.x = lerp(a.x, b.x, k); this.foeAt.z = lerp(a.z, b.z, k); this.foeAt.yaw = Math.sin(k * Math.PI) * (to === "close" ? 0.35 : -0.35); if (Math.random() < 0.5) this.puff(V(this.foeAt.x + rnd(-6, 6), 0.1, this.foeAt.z + 1.8), "spray", 1); }, hauled ? "in" : "io");
    if (hauled) { this.shake = 0.8; }
  }
  impact(who, area, n, o = {}) {
    const S = this[who], big = clamp(n / 14, 0.3, 1.5), w = S.world(area);
    if (who === "foe") w.z += 1.6;
    this.shake = Math.max(this.shake, (who === "you" ? 0.55 : 0.3) * big + 0.15); if (who === "you") this.hurt = Math.max(this.hurt, 0.35 + 0.5 * big);
    this.puff(w, "chip", Math.round(7 + 12 * big), { s: who === "you" ? 0.6 : 1 }); if (area === "hull") this.puff(w.clone().setY(0.2), "spray", Math.round(10 * big)); if (area === "crew") this.puff(w, "blood", 6);
    const at = who === "foe" ? this.foeAt : this.youAt, dir = who === "foe" ? -1 : 1; S.flash(0.85);
    this.tween(340, (k) => { S.flash(0.85 * (1 - k)); at.roll = Math.sin(k * Math.PI * 2) * 0.09 * big * dir * (1 - k); }, "out");
  }
  guardFx(who) { const S = this[who]; for (let i = 0; i < 9; i++) { const w = S.world(V(-4.5 + i * 1.1, 2.4, who === "foe" ? -1.9 : (i % 2 ? 1.7 : -1.7))); this.puff(w, "smoke", 1, { s: 0.35 }); } const at = who === "foe" ? this.foeAt : this.youAt; return this.tween(260, (k) => (at.y = Math.sin(k * Math.PI) * 0.12)); }
  fire(who, area, rate) { const key = who + area; if (!rate) delete this.fires[key]; else this.fires[key] = { ship: this[who], at: this[who].anchors[area].clone().add(V(0, area === "sail" ? -0.4 : 0.2, who === "foe" ? -0.3 : 0)), r: area === "sail" ? 2.4 : 1.1, rate, acc: 0 }; }
  async lunge(d = 3.2) { const z = this.youAt.z; await this.tween(240, (k) => (this.youAt.z = z - d * k), "in"); this.shake = 1; this.tween(520, (k) => (this.youAt.z = z - d * (1 - k)), "out"); }
  async foeLunge(d = 3) { const z = RANGE[this.range].z; await this.tween(260, (k) => (this.foeAt.z = z + d * k), "in"); this.shake = 0.9; this.tween(600, (k) => (this.foeAt.z = z + d * (1 - k)), "out"); }
  async harpoon() {
    const h = this.shoot("harpoon", 1, "you", "foe", "hull", { spread: 0, arc: 3, dur: 520, src: V(6.6, 2.6, 0) });
    this.line = { f: this.flying[this.flying.length - 1] }; const m = ink(PAL.vellum, { shade: 0.2 });
    this.line.tick = () => { const f = this.line && this.line.f; if (!f || !f.mesh.visible) return; const g = rope(this.you.world(V(7, 2.6, 0)), f.mesh.getWorldPosition(V(0, 0, 0)), 0.06, 0.7); if (!this.line.mesh) { this.line.mesh = new THREE.Mesh(g, m); this.line.mesh.frustumCulled = false; this.scene.add(this.line.mesh); } else { this.line.mesh.geometry.dispose(); this.line.mesh.geometry = g; } };
    const old = this.onFrame; if (!this.lineHook) { this.lineHook = true; this.onFrame = (dt) => { this.line && this.line.tick(); old && old(dt); }; }
    await h;
  }
  unline() { if (this.line && this.line.mesh) this.scene.remove(this.line.mesh); this.line = null; }

  async end(outcome) {
    const f = this.foeAt;
    if (outcome === "sunk") {
      this.fire("foe", "hull", 14); this.foe.pull = 0; let n = 0;
      await this.tween(4200, (k, l) => { f.pitch = -0.42 * EASE.io(clamp(l * 1.3, 0, 1)); f.roll = 0.35 * k; f.y = -8.6 * Math.pow(l, 2.2); if (++n % 3 === 0) this.puff(V(f.x + rnd(-7, 7), 0.1, f.z + rnd(0, 2)), "spray", 3); if (n % 9 === 0) this.puff(V(f.x + rnd(-4, 4), 1.6, f.z), "smoke", 1, { s: 1.6 }); }, "lin"); this.fires = {};
    } else if (outcome === "surrendered" || outcome === "stripped") {
      this.foe.pull = 0; const m = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 26), ink("#f4ecd8", { hd: V(1, 0.2, 0) })); m.geometry.rotateX(Math.PI / 2); this.foe.rig.add(m); this.white = m;   /* a white shield hoisted: peace */
      const y0 = this.foe.yard.position.y;
      await this.tween(1900, (k) => { m.position.set(0, 2.2 + 5.6 * k, -1.0); this.foe.yard.position.y = lerp(y0, 3.6, k); this.foe.M.sail.uniforms.uSlack.value = Math.max(this.foe.M.sail.uniforms.uSlack.value, k * 0.8); });
    } else if (outcome === "withdrew") {
      const z = f.z, x = f.x; this.range = "far"; await this.tween(3600, (k) => { f.z = z - 190 * k; f.x = x + 26 * k; f.yaw = -0.5 * Math.min(1, k * 3); }, "in");
    } else {
      this.you.pull = 0; let n = 0; await this.tween(3600, (k, l) => { this.youAt.roll = 0.32 * k; this.youAt.y = -5.2 * Math.pow(l, 1.7); if (++n % 2 === 0) this.puff(V(rnd(-3, 3), 0.2, rnd(-9, 4)), "spray", 3, { s: 0.7 }); this.hurt = 0.4; this.press.mat.uniforms.uFade.value = 0.62 * k; }, "lin");
    }
  }
}
export { V, RANGE };
