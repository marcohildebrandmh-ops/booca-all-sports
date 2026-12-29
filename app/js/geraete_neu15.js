// Equipment of further moves in water and action sports. x = his left, y up, z forward; metres; the clip gives place and turn
import * as S from 'three/tsl';
export default (T, stoff, d) => {
  const stahl = () => stoff({ color: '#b9c1c5', roughness: .32, metalness: .85 }), dunkel = () => stoff({ color: '#3a4247', roughness: .7 });
  const stab = (g, a, b, r, m) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), q = new T.Mesh(new T.CylinderGeometry(r, r, A.distanceTo(B), 24), m); q.position.copy(A).add(B).multiplyScalar(.5); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
  const platte = (g, b, h, l, x, y, z, m) => { const q = new T.Mesh(new T.BoxGeometry(b, h, l), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; g.add(q); };
  const mesh = (g, geo, m) => { const q = new T.Mesh(geo, m); g.add(q); return q; };
  return {
    // low bar for jumps: h height of its upper side, b width
    n15_stange: k => { const g = new T.Group(), r = .014; stab(g, [-k.b / 2, k.h - r, 0], [k.b / 2, k.h - r, 0], r, stoff({ color: '#e8c34a', roughness: .5 })); for (const s of [-1, 1]) { platte(g, .06, .02, .30, s * k.b / 2, .01, 0, dunkel()); platte(g, .03, k.h - .02, .03, s * k.b / 2, k.h / 2, 0, dunkel()); } return g; },
    // round rail, begins at the place and runs to +z: h height of its upper side, l length, 5 cm thick
    n15_rohr: k => { const g = new T.Group(), r = .025, m = stahl(); stab(g, [0, k.h - r, 0], [0, k.h - r, k.l], r, m); for (const z of [.25, k.l / 2, k.l - .25]) { stab(g, [0, 0, z], [0, k.h - r, z], .02, dunkel()); platte(g, .36, .012, .10, 0, .006, z, dunkel()); } return g; },
    // bed of the trampoline with a long hollow for a lying body: k0.lang half its length
    n15_sprungtuch: k0 => { const g = new T.Group(), q = new T.PlaneGeometry(2.14, 4.28, 60, 120).rotateX(-Math.PI / 2), m = new T.MeshStandardNodeMaterial({ side: T.DoubleSide, transparent: true }), p = S.positionLocal, ab = S.float(1.155).sub(S.modelWorldMatrix.element(3).y), rx = p.x.div(1.07), rz = p.z.div(2.14), e = S.max(S.float(0), S.float(1).sub(rx.mul(rx))).mul(S.max(S.float(0), S.float(1).sub(rz.mul(rz)))), k = p.x.abs().sub(.10).max(0).pow(2).add(p.z.abs().sub(k0.lang).max(0).pow(2)).sqrt().sub(.10).max(0).mul(-1.55).exp().mul(S.smoothstep(0, .55, e)); m.positionNode = p.add(S.vec3(0, ab.mul(S.float(1).sub(k)), 0)); const li = S.max(S.smoothstep(.020, .014, p.x.abs().sub(.54).abs()).mul(S.step(p.z.abs(), 1.08)), S.smoothstep(.020, .014, p.z.abs().sub(1.06).abs()).mul(S.step(p.x.abs(), .56)), S.smoothstep(.016, .010, p.x.abs()).mul(S.step(p.z.abs(), .35)), S.smoothstep(.016, .010, p.z.abs()).mul(S.step(p.x.abs(), .35))); m.colorNode = S.mix(S.color('#eef0ee'), S.color('#c9402f'), li); m.roughnessNode = S.float(.9); m.opacityNode = S.float(.93); mesh(g, q, m).frustumCulled = false; return g; }
  };
};
