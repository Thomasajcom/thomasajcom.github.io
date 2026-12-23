/* A carved d20. It tumbles, then turns the rolled face to you. */
import * as THREE from "../lib/three.module.js";

export class Die {
  constructor(canvas) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })); r.setPixelRatio(Math.min(2, devicePixelRatio || 1) * 1.5); r.setSize(150, 150, false); r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20); this.cam.position.z = 5.1;
    const g = new THREE.IcosahedronGeometry(1.2, 0), p = g.attributes.position, uv = new Float32Array(p.count * 2), nums = [20, 8, 14, 2, 17, 5, 11, 19, 3, 13, 7, 16, 1, 10, 18, 4, 12, 6, 15, 9];
    const S = 1000, cv = document.createElement("canvas"); cv.width = cv.height = S; const c = cv.getContext("2d"), cell = S / 5; this.face = {};
    const paint = (mad) => { for (let i = 0; i < 20; i++) { const x = (i % 5) * cell, y = Math.floor(i / 5) * cell; c.save(); c.beginPath(); c.rect(x, y, cell, cell); c.clip(); c.fillStyle = mad ? "#9e2b25" : "#e9dfc6"; c.fillRect(x, y, cell, cell); c.strokeStyle = "rgba(20,16,12,.28)"; c.lineWidth = 2; for (let k = -6; k < 26; k++) { c.beginPath(); c.moveTo(x + k * 11, y + cell); c.lineTo(x + k * 11 + 46 + Math.sin(k * 3 + i) * 16, y + cell * 0.62); c.stroke(); } c.fillStyle = mad ? "#f3ead4" : "#14100c"; c.font = "700 62px 'IM Fell English SC', Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle"; const n = nums[i]; c.fillText(n, x + cell / 2, y + cell * 0.6); if (n === 6 || n === 9) c.fillRect(x + cell / 2 - 16, y + cell * 0.6 + 30, 32, 5); c.restore(); } };
    const tex = () => { const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; return t; };
    for (let i = 0; i < 20; i++) {
      const v = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i * 3 + k)), n = v[0].clone().add(v[1]).add(v[2]).normalize(), mid = v[0].clone().add(v[1]).add(v[2]).divideScalar(3), up = v[0].clone().sub(mid).normalize(), right = up.clone().cross(n);
      const x = (i % 5) / 5, y = 1 - Math.floor(i / 5) / 5; v.forEach((q, k) => { const d = q.clone().sub(mid), L = 1.32; uv[(i * 3 + k) * 2] = x + (0.5 + d.dot(right) / L / 2) / 5; uv[(i * 3 + k) * 2 + 1] = y - (0.6 - d.dot(up) / L / 2) / 5; });
      const m = new THREE.Matrix4().makeBasis(right, up, n); this.face[nums[i]] = new THREE.Quaternion().setFromRotationMatrix(m).invert();
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals();
    const mat = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: "varying vec2 v; varying vec3 n; void main(){ v=uv; n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform sampler2D t; varying vec2 v; varying vec3 n; void main(){ float l=dot(normalize(n),normalize(vec3(-.4,.7,.75))); vec3 c=texture2D(t,v).rgb; c*=l>.72?1.:l>.35?.8:.52; gl_FragColor=vec4(c,1.); }" });
    this.mesh = new THREE.Mesh(g, mat); const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x14100c })); const hull = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x14100c, side: THREE.BackSide })); hull.scale.setScalar(1.05); this.grp = new THREE.Group(); this.grp.add(this.mesh, e, hull); this.scene.add(this.grp);
    const go = () => { paint(false); this.bone = tex(); this.bone.needsUpdate = true; const cp = document.createElement("canvas"); cp.width = cp.height = S; cp.getContext("2d").drawImage(cv, 0, 0); this.bone.image = cp; paint(true); this.mad = tex(); mat.uniforms.t.value = this.bone; };
    go(); document.fonts && document.fonts.ready.then(go); this.mat = mat;
  }
  roll(n, ms, luck) {
    this.mat.uniforms.t.value = luck ? this.mad : this.bone;
    const end = this.face[n], ax = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() * 0.4).normalize(), spin = 11 + Math.random() * 4, q = new THREE.Quaternion(), t0 = performance.now();
    return new Promise((ok) => { const f = () => { const k = Math.min(1, (performance.now() - t0) / ms), e = 1 - Math.pow(1 - k, 3); q.setFromAxisAngle(ax, (1 - e) * spin); this.grp.quaternion.copy(end).premultiply(q); this.grp.position.y = Math.abs(Math.sin(e * Math.PI * 2.5)) * 0.42 * (1 - e); this.grp.scale.setScalar(0.86 + 0.14 * e); this.r.render(this.scene, this.cam); if (k < 1) requestAnimationFrame(f); else ok(); }; f(); });
  }
}
