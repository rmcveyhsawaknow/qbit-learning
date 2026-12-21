import * as T from 'three'
import { sphereModel, switchModel, armModel } from './objects'
import { armScenes, type Frame } from '../lesson/state'
import { clamp, ramp } from '../lesson/clock'
import { shape } from '../math/beam'

export type Layout = ReturnType<Stage['draw']>
const rad = Math.PI / 180,
  viewHeight = 6
export class Stage {
  private renderer?: T.WebGLRenderer
  private scene = new T.Scene()
  private camera = new T.PerspectiveCamera(25, 1, 0.1, 120)
  private sphere = sphereModel()
  private toggle = switchModel()
  private arm = armModel()
  private key = ''
  private lost = false
  yaw = 0
  pitch = 0
  scale = 1
  constructor(
    private canvas: HTMLCanvasElement,
    dirty: () => void,
  ) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true })
    if (gl) {
      this.renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault()
        this.lost = true
        dirty()
      })
      canvas.addEventListener('webglcontextrestored', () => {
        this.lost = false
        this.key = ''
        dirty()
      })
    }
    this.camera.position.z = (viewHeight * 0.5) / Math.tan(12.5 * rad)
    this.scene.add(
      this.sphere.root,
      this.toggle.root,
      this.arm.root,
      new T.HemisphereLight(0xe6efff, 0x7781ba, 1.7),
    )
    for (const [x, y, z, intensity, color] of [
      [-4, 7, 5, 2.45, 0xe4f4ff],
      [5, 2, -3, 3, 0x98baff],
      [0, -4, 2, 0.6, 0xd8ccff],
    ]) {
      const d = new T.DirectionalLight(color, intensity)
      d.position.set(x, y, z)
      this.scene.add(d)
    }
  }
  reset() {
    this.pitch = this.yaw = 0
    this.scale = 1
  }
  dispose() {
    const seen = new Set<T.Material>()
    this.scene.traverse((o) => {
      if (o instanceof T.Mesh || o instanceof T.Line || o instanceof T.Sprite) {
        o.geometry.dispose()
        if (!seen.has(o.material)) {
          o.material.map?.dispose()
          o.material.dispose()
          seen.add(o.material)
        }
      }
    })
    this.renderer?.dispose()
  }
  draw(f: Frame, t: number, reduced: boolean, compact: boolean, solo = false) {
    const canvas = this.canvas,
      w = canvas.clientWidth || 1,
      h = canvas.clientHeight || 1,
      aspect = w / h
    const small = aspect < 1.12
    const { i, q } = f,
      { beat, arm: p } = i,
      s = beat.scene
    const bench = s === 'bench',
      bit = s === 'bit' || s === 'register',
      arm = armScenes.includes(s)
    const main = bench || bit || s === 'arm'
    const double = s === 'fit' || s === 'overlay'
    const shownSphere = (!bit && !arm && !['chip', 'bell'].includes(s)) || s === 'fit' || s === 'overlay'
    const { root: ball } = this.sphere,
      { root: lever } = this.toggle,
      { root: part } = this.arm
    ball.visible = shownSphere
    lever.visible = bench || bit
    part.visible = arm
    const trip = bench && small && compact
    const x = bench ? 0.5 : double ? (small ? 0.19 : 0.237) : small ? 0.5 : 0.263
    const y = bench
      ? small
        ? trip
          ? 0.31
          : 0.32
        : 0.475
      : double
        ? small
          ? 0.141
          : 0.219
        : small
          ? 0.23
          : 0.47
    const r = bench
      ? small
        ? Math.min(trip ? 0.235 : 0.197, 0.3 * aspect)
        : Math.min(0.34, 0.14 * aspect)
      : double
        ? small
          ? 0.084
          : 0.16
        : small
          ? Math.min(0.158, 0.26 * aspect)
          : Math.min(0.32, 0.174 * aspect)
    const sx = bench ? (small ? 0.23 : 0.169) : small ? 0.5 : 0.27,
      sy = bench ? (small ? 0.783 : 0.493) : small ? 0.262 : 0.474
    const sr = bench
      ? small
        ? Math.min(0.11, 0.165 * aspect)
        : Math.min(0.229, 0.108 * aspect)
      : small
        ? Math.min(0.16, 0.27 * aspect)
        : Math.min(0.28, 0.153 * aspect)
    const widePart = main || (s === 'mesh' && t < 654)
    const ax = small ? 0.5 : widePart ? 0.51 : 0.285,
      ay = double ? (small ? 0.323 : 0.64) : small ? (widePart ? 0.3 : 0.235) : widePart ? 0.47 : 0.48
    const raw = small
      ? Math.min(0.675, (double ? 0.42 : 0.9) / aspect)
      : widePart
        ? Math.min(0.63, 1.7 / aspect)
        : Math.min(0.355, (double ? 0.87 : 1.04) / aspect)
    const span = Math.min(
      raw,
      (small ? 0.4 : 0.74) / ((0.26 + (Math.abs(f.beam.tip) * i.zoom) / p.L) * aspect),
    )
    const view = clamp((t - beat.at) / 1.35)
    const move = reduced ? 1 : view * view * (3 - 2 * view)
    const zoom =
      (s === 'phase' && beat.at === 320) || (s === 'sign' && beat.at === 730)
        ? 1 + (beat.camera - 1) * (move - 1)
        : 1
    const dial =
      bench && !reduced && i.bit === +(t >= 4 && t < 8) ? Math.max(ramp(t, 3.6, 4.32) * +(t < 8), 0) : i.bit
    const vec = q.vector
    const hasGL = !!this.renderer && !this.lost
    const key = [
      w,
      h,
      s,
      vec.join(),
      dial,
      zoom,
      arm ? JSON.stringify([p, i.zoom, i.probe, i.elements, i.wire, widePart, i.progress === 185]) : '',
      this.yaw,
      this.pitch,
      this.scale,
      trip,
      solo,
      hasGL,
    ].join('/')
    if (this.key !== key) {
      this.key = key
      const D = this.camera.position.z
      this.camera.aspect = aspect
      this.camera.updateProjectionMatrix()
      this.camera.updateMatrixWorld()
      this.camera.zoom = zoom
      this.camera.updateProjectionMatrix()
      if (this.renderer && hasGL) {
        const ratio = Math.min(window.devicePixelRatio, 1.7, Math.sqrt(3100000 / (w * h)))
        if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
          this.renderer.setPixelRatio(ratio)
          this.renderer.setSize(w, h, false)
        }
      }
      const pose = (obj: T.Group, cx: number, cy: number, scale: number, pitch: number, yaw: number) => {
        obj.position.set((cx - 0.5) * viewHeight * aspect, (0.5 - cy) * viewHeight, 0)
        obj.scale.setScalar(scale * viewHeight * this.scale)
        obj.rotation.set(
          pitch + this.pitch + Math.atan(obj.position.y / D),
          yaw + this.yaw - Math.atan(obj.position.x / D),
          0,
          'YXZ',
        )
      }
      if (shownSphere) {
        if (solo) pose(ball, 0.5, 0.5, Math.min(0.359, 0.34 * aspect), 0, 0)
        else pose(ball, x, y, r, 0, 0)
        this.sphere.update(vec)
      }
      if (lever.visible) {
        if (solo) pose(lever, 0.5, 0.48, Math.min(0.35, 0.29 * aspect), -0.59, -0.22)
        else pose(lever, sx, sy, sr, -0.59, -0.22)
        this.toggle.update(dial)
      }
      if (arm) {
        if (solo) pose(part, 0.52, 0.46, Math.min(0.76 * aspect, 1.45) / p.L, 0.36, -0.24)
        else pose(part, ax, ay, (span * aspect) / p.L, 0.29, -0.18)
        this.arm.update(f)
      }
      if (hasGL) this.renderer!.render(this.scene, this.camera)
      else this.scene.updateMatrixWorld()
    }
    const project = (obj: T.Object3D, X: number, Y: number, Z: number) => {
      const v = new T.Vector3(X, Y, Z).applyMatrix4(obj.matrixWorld).project(this.camera)
      return { x: (v.x + 1) * 0.5, y: (1 - v.y) * 0.5 }
    }
    const point = (x: number, y: number, z: number) => project(this.sphere.map, x, y, z)
    const locate = (x: number, y: number, z = p.b / 2) => project(this.arm.group, x, y, z)
    const curve = (u: number[]) =>
      Array.from({ length: 41 }, (_, j) => {
        const pos = (j * p.L) / 40,
          c = locate(pos, -i.zoom * shape(p, u, pos).w)
        return (j ? 'L' : 'M') + (c.x * w).toFixed(2) + ' ' + (c.y * h).toFixed(2)
      }).join(' ')
    return {
      w,
      h,
      aspect,
      hasGL,
      small,
      s,
      bench,
      arm,
      shownSphere,
      bit,
      trip,
      x,
      y,
      r,
      sx,
      sy,
      sr,
      span,
      ax,
      ay,
      widePart,
      vec,
      point,
      locate,
      curve,
    }
  }
}
