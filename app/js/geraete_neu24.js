// Equipment for ju-jitsu. The practice knife of soft plastic: middle of the grip at the origin, blade to +y, edge to +z; metres
export default (T, stoff, d) => ({
  n24_messer: () => { const g = new T.Group(), blau = stoff({ color: '#2f6db5', roughness: .55 }), schwarz = stoff({ color: '#22282b', roughness: .8 });
    const h = new T.Mesh(new T.CylinderGeometry(.0125, .0135, .115, 18), schwarz); h.scale.z = 1.25; g.add(h); const p = new T.Mesh(new T.BoxGeometry(.012, .008, .052), schwarz); p.position.y = .061; g.add(p);
    const s = new T.Shape(); s.moveTo(-.013, .064); s.lineTo(.015, .064); s.lineTo(.016, .165); s.quadraticCurveTo(.012, .200, -.010, .216); s.lineTo(-.013, .19); s.closePath(); const k = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .003, bevelEnabled: true, bevelThickness: .001, bevelSize: .001, bevelSegments: 2 }), blau); k.position.x = -.0015; k.rotation.y = -Math.PI / 2; g.add(k); return g; },
});
