import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { shape, stress } from '../math/beam'
import type { Frame } from '../lesson/state'

const V = T.Vector3
const mat = (color: number, metalness = 0.35, roughness = 0.35) =>
  new T.MeshStandardMaterial({ color, metalness, roughness })
const flat = (color: number) => new T.MeshBasicMaterial({ color })
function mesh<G extends T.BufferGeometry, M extends T.Material>(
  parent: T.Object3D,
  g: G,
  m: M,
  x = 0,
  y = 0,
  z = 0,
) {
  const obj = new T.Mesh(g, m)
  obj.position.set(x, y, z)
  parent.add(obj)
  return obj
}
function box(
  parent: T.Object3D,
  w: number,
  h: number,
  d: number,
  r: number,
  m: T.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 3, r), m, x, y, z)
}
function stroke(parent: T.Object3D, points: T.Vector3[], color: number, opacity = 1, dash = false) {
  const params = { color, transparent: true, opacity, depthWrite: false }
  const line = new T.Line(
    new T.BufferGeometry().setFromPoints(points),
    dash
      ? new T.LineDashedMaterial({ ...params, dashSize: 0.05, gapSize: 0.038 })
      : new T.LineBasicMaterial(params),
  )
  line.computeLineDistances()
  parent.add(line)
  return line
}
// Reuse the GPU lineDistance buffer when endpoints move.
function updateDashes(line: T.Line) {
  const pos = line.geometry.getAttribute('position')
  const dist = line.geometry.getAttribute('lineDistance')
  let length = 0
  for (let j = 1; j < pos.count; j++) {
    length += Math.hypot(
      pos.getX(j) - pos.getX(j - 1),
      pos.getY(j) - pos.getY(j - 1),
      pos.getZ(j) - pos.getZ(j - 1),
    )
    dist.setX(j, length)
  }
  dist.needsUpdate = true
}
function glow(parent: T.Object3D, color: number, size: number) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const ctx = c.getContext('2d')!,
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, '#ffffffff')
  g.addColorStop(0.27, '#ffffff77')
  g.addColorStop(1, '#ffffff00')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const m = new T.SpriteMaterial({
    map: new T.CanvasTexture(c),
    color,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  const s = new T.Sprite(m)
  s.scale.setScalar(size)
  parent.add(s)
  return s
}
export function sphereModel() {
  const root = new T.Group(),
    map = new T.Group()
  root.add(map)
  map.rotation.order = 'XYZ'
  map.rotation.set(0.245, -0.43, 0)
  const shell = mesh(
    root,
    new T.SphereGeometry(1, 96, 64),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
   varying vec3 n; varying vec3 v;
   void main(){n=normalMatrix*normal; vec4 pos=modelViewMatrix*vec4(position,1.);v=-pos.xyz;gl_Position=projectionMatrix*pos;}`,
      fragmentShader: `
   varying vec3 n; varying vec3 v;
   void main(){
    vec3 N=normalize(n);
    float rim=1.-abs(dot(N,normalize(v)));
    float top=max(dot(N,normalize(vec3(-.5,.85,.08))),0.);
    vec3 col=mix(vec3(.11,.20,.59),vec3(.28,.18,.65),.5-N.y*.5);
    col+=vec3(.28,.55,1.)*pow(top,8.)+vec3(.5,.65,1.)*pow(rim,3.);
    gl_FragColor=vec4(col,.11+.55*pow(rim,1.7)+.19*top);
   }`,
    }),
  )
  shell.renderOrder = -2
  // Front and back fragments use the local unit normal and actual view ray.
  const grid = (lines: T.Vector3[], main: boolean) => {
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying float facing; varying vec3 p;
   void main(){vec4 pos=modelViewMatrix*vec4(position,1.);
   p=position; facing=dot(normalize(normalMatrix*position),normalize(-pos.xyz));
   gl_Position=projectionMatrix*pos;}`,
      fragmentShader: `varying float facing; varying vec3 p;
   void main(){
    bool back=facing<0.;
    if(back && fract((p.x+1.43*p.y+1.21*p.z)*9.)>.57) discard;
    gl_FragColor=vec4(${main ? 'vec3(.80,.86,1.)' : 'vec3(.46,.62,1.)'},back?${main ? '.55' : '.17'}:${main ? '.88' : '.39'});
   }`,
    })
    map.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lines), material))
  }
  const major: T.Vector3[] = [],
    minor: T.Vector3[] = []
  function arc(fn: (a: number) => T.Vector3, main: boolean) {
    for (let j = 0; j < 160; j++)
      (main ? major : minor).push(fn((j * Math.PI) / 80), fn(((j + 1) * Math.PI) / 80))
  }
  for (let k = -8; k <= 8; k++) {
    const h = (k * Math.PI) / 18
    arc((a) => new V(Math.cos(a) * Math.cos(h), Math.sin(h), Math.sin(a) * Math.cos(h)), k === 0)
  }
  for (let k = 0; k < 18; k++) {
    const a = (k * Math.PI) / 18
    arc((h) => new V(Math.cos(a) * Math.cos(h), Math.sin(h), Math.sin(a) * Math.cos(h)), k % 9 === 0)
  }
  grid(minor, false)
  grid(major, true)
  for (const end of [new V(1.17, 0, 0), new V(0, 1.13, 0), new V(0, 0, -1.22)]) {
    stroke(map, [end.clone().negate(), end], 0xadbded, 0.73)
    const marker = mesh(map, new T.ConeGeometry(0.019, 0.065, 12), flat(0xcad6ff))
    marker.position.copy(end)
    marker.quaternion.setFromUnitVectors(new V(0, 1, 0), end.clone().normalize())
  }
  for (const y of [-1, 1]) {
    mesh(map, new T.SphereGeometry(0.026), flat(0xe3edff), 0, y)
    glow(map, 0x859eff, 0.22).position.y = y
  }
  const arrow = new T.Group()
  map.add(arrow)
  const coral = flat(0xff705f)
  mesh(arrow, new T.CylinderGeometry(0.018, 0.018, 0.86, 24), coral, 0, 0.43)
  mesh(arrow, new T.ConeGeometry(0.065, 0.19, 32), coral, 0, 0.91)
  glow(arrow, 0xff3926, 0.29).position.y = 0.92
  mesh(map, new T.SphereGeometry(0.036), flat(0xff9984))
  const guide = stroke(map, [new V(), new V(), new V()], 0xff998c, 0.8, true)
  const dir = new V(),
    up = new V(0, 1, 0)
  return {
    root,
    map,
    update(v: number[]) {
      // (X,Y,Z) -> (x,-z,y) in logical basis order: X right, Y away, Z up.
      dir.set(v[0], v[2], -v[1])
      arrow.visible = dir.length() > 0.01
      guide.visible = arrow.visible && Math.abs(dir.y) > 0.02
      if (arrow.visible) arrow.quaternion.setFromUnitVectors(up, dir.normalize())
      const attr = guide.geometry.attributes.position
      attr.setXYZ(0, dir.x, dir.y, dir.z)
      attr.setXYZ(1, dir.x, 0, dir.z)
      attr.setXYZ(2, 0, 0, 0)
      attr.needsUpdate = true
      updateDashes(guide)
    },
  }
}
export function switchModel() {
  const root = new T.Group(),
    base = new T.Group()
  root.add(base)
  const steel = mat(0x566480, 0.56, 0.29),
    rim = mat(0x9faac0, 0.55),
    slate = mat(0x30394d, 0.4, 0.36),
    black = mat(0x070b16, 0.12)
  // Top plate lies in the local X/Y plane, facing +Z.
  box(base, 2.06, 1.13, 0.36, 0.17, black, 0, 0, -0.07)
  box(base, 2.05, 1.12, 0.26, 0.135, steel, 0, 0, 0.058)
  box(base, 2, 1.08, 0.25, 0.125, slate, 0, 0, 0.084)

  function disk(parent: T.Group, r: number, h: number, z: number, m: T.Material, x = 0, y = 0) {
    const o = mesh(parent, new T.CylinderGeometry(r, r, h, 80), m, x, y, z)
    o.rotation.x = Math.PI / 2
    return o
  }
  function track(w: number, h: number, z: number, m: T.Material) {
    const outline = new T.Shape(),
      r = h / 2,
      a = (w - h) / 2
    outline.absarc(a, 0, r, -Math.PI / 2, Math.PI / 2, false)
    outline.absarc(-a, 0, r, Math.PI / 2, 1.5 * Math.PI, false)
    outline.closePath()
    mesh(
      base,
      new T.ExtrudeGeometry(outline, { depth: 0.022, bevelEnabled: false, curveSegments: 32 }),
      m,
      0,
      0,
      z - 0.011,
    )
  }
  track(1.47, 0.785, 0.224, rim)
  track(1.45, 0.766, 0.243, black)
  track(1.37, 0.67, 0.265, mat(0x101628))
  for (const x of [-0.85, 0.85])
    for (const y of [-0.39, 0.39]) {
      disk(base, 0.052, 0.02, 0.213, black, x, y)
      disk(base, 0.039, 0.022, 0.218, steel, x, y)
      box(base, 0.058, 0.011, 0.007, 0.003, black, x, y, 0.23).rotation.z = 0.68
    }
  const on = flat(0xc2afff),
    off = mat(0x818da9, 0.15)
  const labels = [-1, 1].map((side, i) => {
    const x = side * 0.864
    if (!i) return [mesh(base, new T.TorusGeometry(0.078, 0.019, 12, 36), on, x, 0, 0.221)]
    return [
      box(base, 0.035, 0.196, 0.018, 0.007, off, x, 0, 0.22),
      box(base, 0.071, 0.032, 0.018, 0.006, off, x - 0.021, 0.075, 0.22),
    ]
  })
  const puck = new T.Group()
  base.add(puck)
  disk(puck, 0.335, 0.08, 0.309, black)
  disk(puck, 0.308, 0.19, 0.41, steel)
  const ribGeo = new T.BoxGeometry(0.009, 0.017, 0.14)
  for (let j = 0; j < 96; j++) {
    const a = (j * Math.PI) / 48
    mesh(puck, ribGeo, rim, 0.305 * Math.cos(a), 0.305 * Math.sin(a), 0.415).rotation.z = a
  }
  disk(puck, 0.31, 0.034, 0.51, rim)
  disk(puck, 0.295, 0.029, 0.534, mat(0x9daac8, 0.24))
  disk(puck, 0.278, 0.008, 0.55, mat(0x657493, 0.28))
  mesh(puck, new T.TorusGeometry(0.26, 0.012, 10, 64), flat(0xb099ff), 0, 0, 0.559)
  box(puck, 0.032, 0.251, 0.017, 0.007, flat(0xf1e6ff), 0, 0, 0.562)
  glow(puck, 0x7041ff, 0.58).position.z = 0.566
  const light = box(base, 0.18, 0.032, 0.018, 0.009, on, 0, -0.457, 0.216)
  return {
    root,
    update(n: number) {
      puck.position.x = (n - 0.5) * 0.69
      labels.forEach((list, i) => list.forEach((m) => (m.material = i === Math.round(n) ? on : off)))
      light.material = n > 0.5 ? flatOn : on
    },
  }
}
const flatOn = flat(0x76f6d5)
const blue = new T.Color(0x599bfe),
  red = new T.Color(0xff7968),
  neutral = new T.Color(0xabbada)
export function armModel() {
  const root = new T.Group(),
    group = new T.Group()
  root.add(group)
  const dark = mat(0x263047),
    steel = mat(0x6b7a92),
    silver = mat(0xb0bbd0)
  const clamp = new T.Group()
  group.add(clamp)
  box(clamp, 8, 30, 32, 1, dark, -11, -3)
  for (const y of [-1, 1]) {
    box(clamp, 14, 8, 31, 0.9, steel, -7, 7 * y)
    box(clamp, 11, 1.6, 27, 0.25, silver, -5.5, 3.6 * y)
    for (const z of [-11, 11]) mesh(clamp, new T.CylinderGeometry(2, 2, 2, 6), silver, -7, 11 * y, z)
  }
  const sensor = new T.Group()
  group.add(sensor)
  box(sensor, 7, 3, 10, 0.6, dark)
  box(sensor, 4, 0.7, 6, 0.26, silver, 0, 1.5)
  const force = new T.Group()
  group.add(force)
  const warm = flat(0xff816d)
  mesh(force, new T.CylinderGeometry(0.65, 0.65, 14), warm, 0, 11)
  mesh(force, new T.ConeGeometry(2.35, 5, 24), warm, 0, 2.5).rotation.x = Math.PI
  const segments = 64,
    rows = 8
  // Perimeter vertices per station, split across the neutral axis.
  const ring = [
    [1, 1],
    ...Array.from({ length: rows }, (_, j) => [1 - ((j + 1) * 2) / rows, 1]),
    [-1, -1],
    ...Array.from({ length: rows - 1 }, (_, j) => [-1 + ((j + 1) * 2) / rows, -1]),
    [1, -1],
  ]
  const size = ring.length
  const body = new T.BufferGeometry(),
    idx: number[] = []
  for (let k = 0; k < segments; k++)
    for (let j = 0; j < size; j++) {
      const a = k * size + j,
        b = k * size + ((j + 1) % size)
      idx.push(a, b, a + size, b, b + size, a + size)
    }
  for (let j = 1; j < size - 1; j++) {
    const a = segments * size
    idx.push(0, j + 1, j, a, a + j, a + j + 1)
  }
  const pos = new T.BufferAttribute(new Float32Array((segments + 1) * size * 3), 3),
    color = pos.clone()
  body.setIndex(idx)
  body.setAttribute('position', pos)
  body.setAttribute('color', color)
  const material = new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true, flatShading: true })
  mesh(group, body, material)
  const outline = new T.LineSegments(
    new T.EdgesGeometry(new T.BoxGeometry(1, 1, 1)),
    new T.LineDashedMaterial({
      color: 0xdbe0ff,
      dashSize: 0.021,
      gapSize: 0.017,
      transparent: true,
      opacity: 0.58,
    }),
  )
  outline.computeLineDistances()
  group.add(outline)
  const guide = stroke(group, [new V(), new V()], 0xffc574, 1, true)
  Object.assign(guide.material, { dashSize: 1.6, gapSize: 1 })
  const joints = Array.from({ length: 9 }, () =>
    stroke(
      group,
      Array.from({ length: 5 }, () => new V()),
      0x10152b,
      1,
    ),
  )
  const nodes = Array.from({ length: 9 }, () =>
    mesh(group, new T.SphereGeometry(0.92, 16, 10), flat(0xe9edff)),
  )
  const overlay = stroke(
    group,
    Array.from({ length: segments + 1 }, () => new V()),
    0x65ffdf,
    1,
    true,
  )
  Object.assign(overlay.material, { dashSize: 1.7, gapSize: 0.8 })
  const probe = mesh(group, new T.SphereGeometry(1.12), flat(0xffce82))
  const c = new T.Color()
  let prev = ''
  function update(f: Frame) {
    const { arm: p, beat, zoom, probe: x0, elements, wire } = f.i
    const key = [JSON.stringify(p), beat.scene, zoom, x0, elements, wire, f.i.progress === 185].join(',')
    if (key === prev) return
    prev = key
    const { u, fit, ref } = f.beam
    const { h, b, L } = p
    group.position.x = -L * 0.45
    clamp.scale.set(1, h / 5, b / 20)
    sensor.position.set(p.s * L, -u[p.s * 16] * zoom + h / 2 + 1.5, 0)
    force.position.copy(sensor.position)
    force.position.y += 4
    force.visible = p.F > 0
    force.scale.y = 0.6 + (0.4 * p.F) / 2.5
    outline.scale.set(L, h, b)
    outline.position.x = L / 2
    outline.visible = wire
    const guidePos = guide.geometry.attributes.position
    for (let j = 0; j < 2; j++) guidePos.setXYZ(j, L - 27 + 37 * j, -p.target * zoom, b / 2 + 0.7)
    guidePos.needsUpdate = true
    updateDashes(guide)
    guide.frustumCulled = false
    const stressView = ['section', 'arm', 'mesh', 'overlay'].includes(beat.scene)
    const showHybrid = beat.scene === 'overlay' || (beat.scene === 'fit' && f.i.progress === 185)
    overlay.visible = !!fit && showHybrid
    for (let k = 0; k <= segments; k++) {
      const x = (L * k) / segments,
        { w, slope } = shape(p, u, x),
        ang = Math.atan(zoom * slope)
      const cos = Math.cos(ang),
        sin = Math.sin(ang)
      if (overlay.visible)
        overlay.geometry.attributes.position.setXYZ(k, x, -shape(p, fit!.u, x).w * zoom, b / 2 + 0.3)
      for (let j = 0; j < size; j++) {
        const [y, z] = ring[j],
          a = (h * y) / 2,
          index = k * size + j
        pos.setXYZ(index, x + sin * a, -zoom * w + cos * a, (z * b) / 2)
        const sigma = stress(p, x, a)
        if (stressView)
          c.copy(neutral).lerp(sigma > 0 ? red : blue, ref.peak ? Math.abs(sigma) / ref.peak : 0)
        else c.set(0x9995f6)
        if (beat.scene === 'mesh' && k >= 16 && k <= 24) c.lerp(red, 0.5)
        color.setXYZ(index, c.r, c.g, c.b)
      }
      if (k % 8 === 0) {
        const node = nodes[k / 8],
          line = joints[k / 8]
        node.visible = line.visible = elements
        node.position.set(x, -w * zoom, b / 2 + 0.2)
        const points = line.geometry.attributes.position
        ;[0, 8, 9, 17, 0].forEach((j, m) =>
          points.setXYZ(m, pos.getX(k * size + j), pos.getY(k * size + j), pos.getZ(k * size + j)),
        )
        points.needsUpdate = true
        line.frustumCulled = false
      }
    }
    pos.needsUpdate = color.needsUpdate = true
    body.computeBoundingSphere()
    overlay.geometry.attributes.position.needsUpdate = true
    updateDashes(overlay)
    overlay.frustumCulled = false
    probe.position.set(x0 * L, -zoom * shape(p, u, x0 * L).w, b / 2 + 0.6)
    probe.visible = x0 !== 1
  }
  return { root, group, update }
}
