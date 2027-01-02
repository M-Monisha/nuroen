export interface Vec3 {
  x: number
  y: number
  z: number
}

interface Pt2 {
  x: number
  y: number
  z: number
  scale: number
}

export interface DustParticle {
  x: number
  y: number
  size: number
  alpha: number
  phase: number
  driftX: number
  driftY: number
}

export interface ShellTwist {
  yaw: number
  pitch: number
  roll: number
  spreadY: number
  scale: number
  alpha: number
}

export interface TimelineState {
  p: number
  pitchDeg: number
  yawDeg: number
  rollDeg: number
  centerXFrac: number
  centerYFrac: number
  logoScale: number
  solidMix: number
  wireMix: number
  extrudeDepth: number
  separateY: number
  hornTightness: number
  orbRadius: number
  glowIntensity: number
  fanExpand: number
  innerRingsAlpha: number
  outerTickAlpha: number
  orbitAlpha: number
  orbitSpinPhase: number
  axisTiltDeg: number
  axisAlpha: number
  shellTwists: ShellTwist[]
  activeStage: number // 0..4
  leaderAlpha: number
  leaderSquare: boolean
  leaderAnchorStage: number // smoothly interpolated 0..4
}

export const clamp = (v: number, lo = 0, hi = 1): number =>
  Math.min(hi, Math.max(lo, v))

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3)

/** Deterministic seeded ambient star/dust particles matching reference backdrop */
export function createDustParticles(count = 72): DustParticle[] {
  const out: DustParticle[] = []
  let seed = 1337
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let i = 0; i < count; i++) {
    out.push({
      x: rand(),
      y: rand(),
      size: rand() < 0.8 ? 0.65 + rand() * 0.65 : 1.3 + rand() * 0.9,
      alpha: 0.08 + rand() * 0.24,
      phase: rand() * Math.PI * 2,
      driftX: (rand() - 0.5) * 0.018,
      driftY: (rand() - 0.5) * 0.018,
    })
  }
  return out
}

interface Keyframe {
  p: number
  pitch: number
  yaw: number
  roll: number
  cx: number
  cy: number
  scale: number
  solid: number
  separateY: number
  fanExpand: number
  orbitAlpha: number
  tickAlpha: number
}

// Homepage section choreography (always positioned left alongside stages, never centered hero intro/outro):
// Starts on crisp solid Nuroen logo -> spins through Stages 01..05 3D configurations -> folds back to solid logo in place.
const KEYFRAMES: Keyframe[] = [
  // Stage 01: Starts directly on the left with recognizable front-facing solid 3D Nuroen logo
  { p: 0.000, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 0.88, solid: 1.0, separateY: 0.00, fanExpand: 0.0, orbitAlpha: 0.32, tickAlpha: 0.45 },
  // Quick Y-axis spin dissolving solid logo into crisp CAD wireframe
  { p: 0.055, pitch: 4, yaw: 44, roll: 0, cx: 0.355, cy: 0.455, scale: 0.86, solid: 0.0, separateY: 0.00, fanExpand: 0.0, orbitAlpha: 0.20, tickAlpha: 0.72 },
  { p: 0.105, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 0.86, solid: 0.0, separateY: 0.00, fanExpand: 0.0, orbitAlpha: 0.16, tickAlpha: 0.80 },
  { p: 0.155, pitch: 0, yaw: 24, roll: 0, cx: 0.355, cy: 0.455, scale: 0.87, solid: 0.0, separateY: 0.00, fanExpand: 0.0, orbitAlpha: 0.22, tickAlpha: 0.82 },
  { p: 0.200, pitch: 3, yaw: 78, roll: 0, cx: 0.355, cy: 0.455, scale: 0.88, solid: 0.0, separateY: 0.00, fanExpand: 0.06, orbitAlpha: 0.34, tickAlpha: 0.62 },

  // Stage 02: Design the solution — 2nd shell + tilted 3D orbiting ellipses
  { p: 0.245, pitch: -8, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 0.98, solid: 0.0, separateY: 0.00, fanExpand: 0.26, orbitAlpha: 0.80, tickAlpha: 0.45 },
  { p: 0.300, pitch: 0, yaw: 0, roll: -8, cx: 0.355, cy: 0.455, scale: 1.00, solid: 0.0, separateY: 0.00, fanExpand: 0.30, orbitAlpha: 0.86, tickAlpha: 0.45 },
  { p: 0.355, pitch: 0, yaw: -18, roll: -12, cx: 0.355, cy: 0.455, scale: 1.02, solid: 0.0, separateY: 0.00, fanExpand: 0.38, orbitAlpha: 0.78, tickAlpha: 0.48 },

  // Stage 03: Build and integrate — 3rd nested shell + dual central ellipses
  { p: 0.405, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 1.08, solid: 0.0, separateY: 0.00, fanExpand: 0.54, orbitAlpha: 0.88, tickAlpha: 0.52 },
  { p: 0.465, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 1.10, solid: 0.0, separateY: 0.00, fanExpand: 0.58, orbitAlpha: 0.92, tickAlpha: 0.54 },
  { p: 0.515, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 1.12, solid: 0.0, separateY: 0.00, fanExpand: 0.60, orbitAlpha: 0.88, tickAlpha: 0.56 },

  // Stage 04: Govern and validate — dramatic 3D multi-axis tumble
  { p: 0.560, pitch: 18, yaw: 82, roll: -18, cx: 0.355, cy: 0.455, scale: 1.12, solid: 0.0, separateY: 0.04, fanExpand: 0.64, orbitAlpha: 0.96, tickAlpha: 0.46 },
  { p: 0.600, pitch: 66, yaw: 18, roll: -12, cx: 0.355, cy: 0.455, scale: 1.12, solid: 0.0, separateY: 0.05, fanExpand: 0.66, orbitAlpha: 1.00, tickAlpha: 0.42 },
  { p: 0.640, pitch: -24, yaw: -30, roll: 30, cx: 0.355, cy: 0.455, scale: 1.14, solid: 0.0, separateY: 0.03, fanExpand: 0.68, orbitAlpha: 0.96, tickAlpha: 0.48 },
  { p: 0.680, pitch: 14, yaw: 72, roll: -12, cx: 0.355, cy: 0.455, scale: 1.16, solid: 0.0, separateY: 0.04, fanExpand: 0.72, orbitAlpha: 0.88, tickAlpha: 0.54 },

  // Stage 05: Deploy and measure outcomes — full concentric glass expansion on the left
  { p: 0.735, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 1.24, solid: 0.0, separateY: 0.00, fanExpand: 0.96, orbitAlpha: 0.60, tickAlpha: 0.86 },
  { p: 0.790, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 1.28, solid: 0.0, separateY: 0.00, fanExpand: 1.00, orbitAlpha: 0.50, tickAlpha: 0.90 },
  { p: 0.845, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 1.28, solid: 0.0, separateY: 0.00, fanExpand: 1.00, orbitAlpha: 0.44, tickAlpha: 0.88 },

  // Return in place directly to the gleaming solid Nuroen logo (never moves to center, no extra wordmark scene)
  { p: 0.905, pitch: 6, yaw: -52, roll: 0, cx: 0.355, cy: 0.455, scale: 0.98, solid: 0.35, separateY: 0.02, fanExpand: 0.25, orbitAlpha: 0.36, tickAlpha: 0.35 },
  { p: 0.960, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 0.90, solid: 1.0, separateY: 0.00, fanExpand: 0.0, orbitAlpha: 0.32, tickAlpha: 0.22 },
  { p: 1.000, pitch: 0, yaw: 0, roll: 0, cx: 0.355, cy: 0.455, scale: 0.90, solid: 1.0, separateY: 0.00, fanExpand: 0.0, orbitAlpha: 0.30, tickAlpha: 0.18 },
]

function sampleKeyframes(p: number) {
  const clamped = clamp(p)
  let a = KEYFRAMES[0]
  let b = KEYFRAMES[KEYFRAMES.length - 1]
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (clamped >= KEYFRAMES[i].p && clamped <= KEYFRAMES[i + 1].p) {
      a = KEYFRAMES[i]
      b = KEYFRAMES[i + 1]
      break
    }
  }
  const span = Math.max(0.0001, b.p - a.p)
  const t = easeInOutCubic(clamp((clamped - a.p) / span))
  return {
    pitch: lerp(a.pitch, b.pitch, t),
    yaw: lerp(a.yaw, b.yaw, t),
    roll: lerp(a.roll, b.roll, t),
    cx: lerp(a.cx, b.cx, t),
    cy: lerp(a.cy, b.cy, t),
    scale: lerp(a.scale, b.scale, t),
    solid: lerp(a.solid, b.solid, t),
    separateY: lerp(a.separateY, b.separateY, t),
    fanExpand: lerp(a.fanExpand, b.fanExpand, t),
    orbitAlpha: lerp(a.orbitAlpha, b.orbitAlpha, t),
    tickAlpha: lerp(a.tickAlpha, b.tickAlpha, t),
  }
}

export function sampleTimeline(p: number): TimelineState {
  const k = sampleKeyframes(p)

  // Active stage index strictly synced across all 5 steps
  let activeStage = 0
  if (p < 0.215) activeStage = 0
  else if (p < 0.375) activeStage = 1
  else if (p < 0.530) activeStage = 2
  else if (p < 0.700) activeStage = 3
  else activeStage = 4

  // Smoothly interpolate leader anchor Y across rows
  let leaderAnchorStage = 0
  if (p < 0.215) leaderAnchorStage = 0
  else if (p < 0.245) leaderAnchorStage = lerp(0, 1, smoothstep(0.215, 0.245, p))
  else if (p < 0.375) leaderAnchorStage = 1
  else if (p < 0.405) leaderAnchorStage = lerp(1, 2, smoothstep(0.375, 0.405, p))
  else if (p < 0.530) leaderAnchorStage = 2
  else if (p < 0.560) leaderAnchorStage = lerp(2, 3, smoothstep(0.530, 0.560, p))
  else if (p < 0.700) leaderAnchorStage = 3
  else if (p < 0.735) leaderAnchorStage = lerp(3, 4, smoothstep(0.700, 0.735, p))
  else leaderAnchorStage = 4

  // Gentle inward concentric twist while returning back to solid logo in place (0.855 -> 0.94)
  const twistAmt = smoothstep(0.845, 0.895, p) * (1 - smoothstep(0.915, 0.955, p))
  const shellRadiiScales = [0.24, 0.38, 0.52, 0.66, 0.79]
  const shellTwists: ShellTwist[] = shellRadiiScales.map((sc, i) => {
    const dir = i % 2 === 0 ? 1 : -1
    const baseVis = clamp((k.fanExpand - i * 0.14) / 0.26)
    const collapseFade = 1 - smoothstep(0.905, 0.955, p)
    return {
      yaw: dir * twistAmt * (16 + i * 9),
      pitch: dir * twistAmt * (6 + i * 4),
      roll: dir * twistAmt * (22 - i * 3.5),
      spreadY: twistAmt * (i - 2) * 0.024,
      scale: sc,
      alpha: baseVis * collapseFade,
    }
  })

  const wireMix = 1 - k.solid
  const leaderAlpha = 0.85
  const leaderSquare = activeStage === 3
  const orbRadius = lerp(0.072, 0.191, easeOutCubic(k.solid))
  const spinMag = Math.min(1, (Math.abs(k.yaw) + Math.abs(k.pitch) * 0.5) / 55)
  const extrudeDepth = lerp(0.068, 0.135, Math.max(k.solid * 0.75, spinMag))
  const axisTiltDeg = lerp(-1.2, 3.8, Math.sin(p * Math.PI * 4.5) * 0.5 + 0.5) * (k.yaw >= 0 ? 1 : -1)

  return {
    p,
    pitchDeg: k.pitch,
    yawDeg: k.yaw,
    rollDeg: k.roll,
    centerXFrac: k.cx,
    centerYFrac: k.cy,
    logoScale: k.scale,
    solidMix: k.solid,
    wireMix,
    extrudeDepth,
    separateY: k.separateY,
    hornTightness: lerp(1.0, 0.52, k.fanExpand),
    orbRadius,
    glowIntensity: lerp(0.58, 1.0, wireMix * (0.65 + k.fanExpand * 0.35)),
    fanExpand: k.fanExpand,
    innerRingsAlpha: clamp(k.fanExpand * 1.15) * (1 - k.solid),
    outerTickAlpha: k.tickAlpha,
    orbitAlpha: k.orbitAlpha,
    orbitSpinPhase: p * Math.PI * 8.0,
    axisTiltDeg,
    axisAlpha: lerp(0.24, 0.42, wireMix),
    shellTwists,
    activeStage,
    leaderAlpha,
    leaderSquare,
    leaderAnchorStage,
  }
}

// ---------- 3D Math Helpers ----------

interface RotMatrix {
  m00: number; m01: number; m02: number
  m10: number; m11: number; m12: number
  m20: number; m21: number; m22: number
}

function makeEulerMatrix(pitchDeg: number, yawDeg: number, rollDeg: number): RotMatrix {
  const rx = (pitchDeg * Math.PI) / 180
  const ry = (yawDeg * Math.PI) / 180
  const rz = (rollDeg * Math.PI) / 180
  const cx = Math.cos(rx), sx = Math.sin(rx)
  const cy = Math.cos(ry), sy = Math.sin(ry)
  const cz = Math.cos(rz), sz = Math.sin(rz)

  return {
    m00: cz * cy - sz * sx * sy,
    m01: -sz * cx,
    m02: cz * sy + sz * sx * cy,
    m10: sz * cy + cz * sx * sy,
    m11: cz * cx,
    m12: sz * sy - cz * sx * cy,
    m20: -cx * sy,
    m21: sx,
    m22: cx * cy,
  }
}

function transformPt(v: Vec3, m: RotMatrix, offY = 0): Vec3 {
  const py = v.y + offY
  return {
    x: m.m00 * v.x + m.m01 * py + m.m02 * v.z,
    y: m.m10 * v.x + m.m11 * py + m.m12 * v.z,
    z: m.m20 * v.x + m.m21 * py + m.m22 * v.z,
  }
}

function projectPt(v: Vec3, cx: number, cy: number, radiusPx: number, camDist = 4.6): Pt2 {
  const persp = camDist / Math.max(0.8, camDist - v.z)
  return {
    x: cx + v.x * radiusPx * persp,
    y: cy + v.y * radiusPx * persp,
    z: v.z,
    scale: persp,
  }
}

// ---------- Exact Nuroen Symbol 2D Contours (derived from public/img/symbol_white.png) ----------

const GAP_OUT_RAD = (12.6 * Math.PI) / 180
const R_IN_RATIO = 0.817
const GAP_IN_RAD = (15.4 * Math.PI) / 180

function quadPoint(p0x: number, p0y: number, cpx: number, cpy: number, p1x: number, p1y: number, t: number) {
  const u = 1 - t
  return {
    x: u * u * p0x + 2 * u * t * cpx + t * t * p1x,
    y: u * u * p0y + 2 * u * t * cpy + t * t * p1y,
  }
}

function buildOuterLoop(side: 1 | -1, scale = 1.0, hornTightness = 1.0): Array<{ x: number; y: number }> {
  const r = scale
  const pts: Array<{ x: number; y: number }> = []
  const arcSegs = 34
  const hornSegs = 12
  const aStart = GAP_OUT_RAD
  const aEnd = Math.PI - GAP_OUT_RAD

  for (let i = 0; i <= arcSegs; i++) {
    const a = aStart + ((aEnd - aStart) * i) / arcSegs
    pts.push({ x: r * Math.cos(a), y: -side * r * Math.sin(a) })
  }

  const lx = -r * Math.cos(GAP_OUT_RAD)
  const ly = -side * r * Math.sin(GAP_OUT_RAD)
  const pinchOuterY = -side * r * (0.020 * hornTightness)
  for (let i = 1; i <= hornSegs; i++) {
    const t = i / hornSegs
    pts.push(quadPoint(lx, ly, lx * 0.54, pinchOuterY - side * r * 0.048 * hornTightness, 0, pinchOuterY, t))
  }

  const rx = r * Math.cos(GAP_OUT_RAD)
  const ry = -side * r * Math.sin(GAP_OUT_RAD)
  for (let i = 1; i < hornSegs; i++) {
    const t = i / hornSegs
    pts.push(quadPoint(0, pinchOuterY, rx * 0.54, pinchOuterY - side * r * 0.048 * hornTightness, rx, ry, t))
  }

  return pts
}

function buildInnerHoleLoop(side: 1 | -1, scale = 1.0, hornTightness = 1.0): Array<{ x: number; y: number }> {
  const rIn = scale * R_IN_RATIO
  const pts: Array<{ x: number; y: number }> = []
  const arcSegs = 30
  const hornSegs = 12
  const aStart = GAP_IN_RAD
  const aEnd = Math.PI - GAP_IN_RAD

  for (let i = 0; i <= arcSegs; i++) {
    const a = aStart + ((aEnd - aStart) * i) / arcSegs
    pts.push({ x: rIn * Math.cos(a), y: -side * rIn * Math.sin(a) })
  }

  const lx = -rIn * Math.cos(GAP_IN_RAD)
  const ly = -side * rIn * Math.sin(GAP_IN_RAD)
  const pinchInnerY = -side * scale * (0.070 + 0.016 * (1 - hornTightness))
  for (let i = 1; i <= hornSegs; i++) {
    const t = i / hornSegs
    pts.push(quadPoint(lx, ly, lx * 0.54, pinchInnerY - side * scale * 0.056 * hornTightness, 0, pinchInnerY, t))
  }

  const rx = rIn * Math.cos(GAP_IN_RAD)
  const ry = -side * rIn * Math.sin(GAP_IN_RAD)
  for (let i = 1; i < hornSegs; i++) {
    const t = i / hornSegs
    pts.push(quadPoint(0, pinchInnerY, rx * 0.54, pinchInnerY - side * scale * 0.056 * hornTightness, rx, ry, t))
  }

  return pts
}

function tracePoly(ctx: CanvasRenderingContext2D, pts: Pt2[]) {
  if (pts.length === 0) return
  ctx.moveTo(pts[0].x, pts[0].y)
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
  ctx.closePath()
}

function renderExtrudedHalf(
  ctx: CanvasRenderingContext2D,
  side: 1 | -1,
  mat: RotMatrix,
  cx: number,
  cy: number,
  radiusPx: number,
  depth: number,
  separateY: number,
  hornTightness: number,
  solidMix: number,
  edgeAlpha = 0.96,
  fillBoost = 1.0,
) {
  const outer2D = buildOuterLoop(side, 1.0, hornTightness)
  const inner2D = buildInnerHoleLoop(side, 1.0, hornTightness)
  const offY = -side * separateY
  const halfZ = depth * 0.5

  const transformLoop = (loop: Array<{ x: number; y: number }>, z: number): Pt2[] =>
    loop.map(p => projectPt(transformPt({ x: p.x, y: p.y, z }, mat, offY), cx, cy, radiusPx))

  const outerF = transformLoop(outer2D, halfZ)
  const outerB = transformLoop(outer2D, -halfZ)
  const innerF = transformLoop(inner2D, halfZ)
  const innerB = transformLoop(inner2D, -halfZ)

  const frontZ = outerF.reduce((s, p) => s + p.z, 0) / outerF.length
  const backZ = outerB.reduce((s, p) => s + p.z, 0) / outerB.length
  const facingFront = frontZ >= backZ

  const drawFace = (oPts: Pt2[], iPts: Pt2[], isFrontFace: boolean) => {
    ctx.beginPath()
    tracePoly(ctx, oPts)
    tracePoly(ctx, iPts)

    if (solidMix > 0.02) {
      const shade = isFrontFace ? 255 : 210
      ctx.fillStyle = `rgba(${shade},${shade},${shade},${(solidMix * (isFrontFace ? 0.98 : 0.72)).toFixed(3)})`
      ctx.fill('evenodd')
    }
    if (solidMix < 0.98) {
      const wireFill = (1 - solidMix) * (isFrontFace ? 0.14 : 0.07) * fillBoost
      ctx.fillStyle = `rgba(218,226,236,${wireFill.toFixed(3)})`
      ctx.fill('evenodd')
    }

    const rimA = edgeAlpha * (isFrontFace ? 1.0 : 0.42 + solidMix * 0.25)
    ctx.lineJoin = 'round'
    ctx.lineWidth = isFrontFace ? lerp(1.55, 0.9, solidMix) : 0.85
    if (isFrontFace && solidMix < 0.92) {
      ctx.shadowColor = 'rgba(255,255,255,0.52)'
      ctx.shadowBlur = 7 * (1 - solidMix)
    } else {
      ctx.shadowBlur = 0
    }
    ctx.strokeStyle = `rgba(255,255,255,${rimA.toFixed(3)})`
    ctx.beginPath()
    tracePoly(ctx, oPts)
    ctx.stroke()
    ctx.beginPath()
    tracePoly(ctx, iPts)
    ctx.stroke()
    ctx.shadowBlur = 0
  }

  const drawSideWalls = (fPts: Pt2[], bPts: Pt2[]) => {
    if (depth < 0.008) return
    const quads: Array<{ i: number; z: number; shade: number }> = []
    const lightDir = { x: 0.42, y: -0.58, z: 0.70 }
    const n = fPts.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const avgZ = (fPts[i].z + fPts[j].z + bPts[i].z + bPts[j].z) * 0.25
      const tx = fPts[j].x - fPts[i].x
      const ty = fPts[j].y - fPts[i].y
      const len = Math.hypot(tx, ty) || 1
      const nx = -ty / len
      const ny = tx / len
      const ndl = Math.abs(nx * lightDir.x + ny * lightDir.y + 0.35 * lightDir.z)
      quads.push({ i, z: avgZ, shade: clamp(0.28 + ndl * 0.72) })
    }
    quads.sort((a, b) => a.z - b.z)

    for (const q of quads) {
      const i = q.i
      const j = (i + 1) % n
      ctx.beginPath()
      ctx.moveTo(fPts[i].x, fPts[i].y)
      ctx.lineTo(fPts[j].x, fPts[j].y)
      ctx.lineTo(bPts[j].x, bPts[j].y)
      ctx.lineTo(bPts[i].x, bPts[i].y)
      ctx.closePath()
      if (solidMix > 0.05) {
        const lum = Math.round(lerp(92, 198, q.shade))
        ctx.fillStyle = `rgba(${lum},${lum + 2},${lum + 6},${(solidMix * 0.92).toFixed(3)})`
        ctx.fill()
      }
      if (solidMix < 0.95) {
        ctx.fillStyle = `rgba(210,220,235,${((1 - solidMix) * 0.065 * q.shade).toFixed(3)})`
        ctx.fill()
      }
    }

    const cornerIndices = [0, Math.floor(n * 0.56), Math.floor(n * 0.78)]
    ctx.strokeStyle = `rgba(255,255,255,${lerp(0.32, 0.22, solidMix).toFixed(3)})`
    ctx.lineWidth = 0.75
    for (const ci of cornerIndices) {
      const idx = ci % n
      ctx.beginPath()
      ctx.moveTo(fPts[idx].x, fPts[idx].y)
      ctx.lineTo(bPts[idx].x, bPts[idx].y)
      ctx.stroke()
    }
  }

  if (facingFront) {
    drawFace(outerB, innerB, false)
    drawSideWalls(outerF, outerB)
    drawSideWalls(innerF, innerB)
    drawFace(outerF, innerF, true)
  } else {
    drawFace(outerF, innerF, true)
    drawSideWalls(outerF, outerB)
    drawSideWalls(innerF, innerB)
    drawFace(outerB, innerB, false)
  }
}

function renderConcentricShell(
  ctx: CanvasRenderingContext2D,
  side: 1 | -1,
  mat: RotMatrix,
  cx: number,
  cy: number,
  radiusPx: number,
  scale: number,
  spreadY: number,
  hornTightness: number,
  alpha: number,
  fillAlpha: number,
  strokeWidth = 1.0,
) {
  if (alpha < 0.01) return
  const loop = buildOuterLoop(side, scale, hornTightness)
  const offY = -side * spreadY
  const pts = loop.map(p => projectPt(transformPt({ x: p.x, y: p.y, z: 0 }, mat, offY), cx, cy, radiusPx))

  ctx.beginPath()
  tracePoly(ctx, pts)
  ctx.fillStyle = `rgba(218,228,240,${(fillAlpha * alpha).toFixed(3)})`
  ctx.fill()
  ctx.strokeStyle = `rgba(255,255,255,${(alpha * 0.86).toFixed(3)})`
  ctx.lineWidth = strokeWidth
  ctx.stroke()
}

function drawOrbitEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radiusPx: number,
  rxRatio: number,
  ryRatio: number,
  pitchDeg: number,
  yawDeg: number,
  rollDeg: number,
  alpha: number,
  phase: number,
  dotCount = 1,
) {
  if (alpha < 0.015) return
  const mat = makeEulerMatrix(pitchDeg, yawDeg, rollDeg)
  const segs = 72
  ctx.beginPath()
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2
    const v = transformPt({ x: Math.cos(a) * rxRatio, y: Math.sin(a) * ryRatio, z: 0 }, mat)
    const pt = projectPt(v, cx, cy, radiusPx)
    if (i === 0) ctx.moveTo(pt.x, pt.y)
    else ctx.lineTo(pt.x, pt.y)
  }
  ctx.strokeStyle = `rgba(255,255,255,${(alpha * 0.24).toFixed(3)})`
  ctx.lineWidth = 0.85
  ctx.stroke()

  for (let d = 0; d < dotCount; d++) {
    const a = phase + (d / dotCount) * Math.PI * 2
    const v = transformPt({ x: Math.cos(a) * rxRatio, y: Math.sin(a) * ryRatio, z: 0 }, mat)
    const pt = projectPt(v, cx, cy, radiusPx)
    const depthFade = clamp(0.45 + (pt.z + 1) * 0.35)
    ctx.beginPath()
    ctx.arc(pt.x, pt.y, 1.9 + pt.scale * 0.8, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255,255,255,${(alpha * depthFade * 0.92).toFixed(3)})`
    ctx.shadowColor = 'rgba(255,255,255,0.65)'
    ctx.shadowBlur = 6
    ctx.fill()
    ctx.shadowBlur = 0
  }
}

function drawTickRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  alpha: number,
  spinRad = 0,
) {
  if (alpha < 0.02) return
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(spinRad)

  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.strokeStyle = `rgba(255,255,255,${(alpha * 0.14).toFixed(3)})`
  ctx.lineWidth = 0.75
  ctx.stroke()

  const count = 48
  ctx.strokeStyle = `rgba(255,255,255,${(alpha * 0.36).toFixed(3)})`
  ctx.lineWidth = 0.8
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    const major = i % 6 === 0
    const inner = r + 2
    const outer = r + (major ? 9 : 4.5)
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner)
    ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer)
    ctx.stroke()
  }

  const dotR = r + 13
  for (const ang of [-Math.PI / 2, Math.PI / 2]) {
    ctx.beginPath()
    ctx.arc(Math.cos(ang) * dotR, Math.sin(ang) * dotR, 2.3, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255,255,255,${(alpha * 0.88).toFixed(3)})`
    ctx.shadowColor = 'rgba(255,255,255,0.65)'
    ctx.shadowBlur = 7
    ctx.fill()
    ctx.shadowBlur = 0
  }
  ctx.restore()
}

export function renderFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: TimelineState,
  particles: DustParticle[],
  stageAnchorY: number,
  stageListLeftX: number,
  isMobile = false,
): void {
  ctx.clearRect(0, 0, width, height)

  const bgCx = isMobile ? width * 0.5 : width * state.centerXFrac
  const bgCy = isMobile ? height * 0.5 : height * state.centerYFrac
  if (!isMobile) {
    const bgGrad = ctx.createRadialGradient(bgCx, bgCy, 10, bgCx, bgCy, Math.max(width, height) * 0.72)
    bgGrad.addColorStop(0, '#141414')
    bgGrad.addColorStop(0.45, '#090909')
    bgGrad.addColorStop(1, '#040404')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, width, height)
  } else {
    // Seamless ambient vignette so no rectangular box border shows on mobile
    const bgGrad = ctx.createRadialGradient(bgCx, bgCy, 8, bgCx, bgCy, Math.max(width, height) * 0.52)
    bgGrad.addColorStop(0, 'rgba(255,255,255,0.055)')
    bgGrad.addColorStop(0.55, 'rgba(255,255,255,0.015)')
    bgGrad.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = bgGrad
    ctx.fillRect(0, 0, width, height)
  }

  for (const d of particles) {
    const px = ((d.x + d.driftX * state.p * 4) % 1 + 1) % 1 * width
    const py = ((d.y + d.driftY * state.p * 4) % 1 + 1) % 1 * height
    const twinkle = 0.65 + 0.35 * Math.sin(state.p * 18 + d.phase)
    ctx.beginPath()
    ctx.arc(px, py, d.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255,255,255,${(d.alpha * twinkle).toFixed(3)})`
    ctx.fill()
  }

  const cx = isMobile ? width * 0.5 : width * state.centerXFrac
  const cy = isMobile ? height * 0.5 : height * state.centerYFrac
  const baseRadius = isMobile
    ? Math.min(width * 0.24, height * 0.34)
    : Math.min(width * 0.130, height * 0.205)
  const radiusPx = baseRadius * state.logoScale

  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate((state.axisTiltDeg * Math.PI) / 180)
  const span = Math.max(width, height) * 1.4
  ctx.strokeStyle = `rgba(255,255,255,${(state.axisAlpha * 0.22).toFixed(3)})`
  ctx.lineWidth = 0.75
  ctx.beginPath()
  ctx.moveTo(-span, 0)
  ctx.lineTo(span, 0)
  ctx.moveTo(0, -span)
  ctx.lineTo(0, span)
  ctx.stroke()
  ctx.restore()

  const haloR = radiusPx * lerp(1.05, 0.85, state.solidMix) * 1.45
  const haloGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, haloR)
  haloGrad.addColorStop(0, `rgba(255,255,255,${(0.24 * state.glowIntensity).toFixed(3)})`)
  haloGrad.addColorStop(0.26, `rgba(255,255,255,${(0.08 * state.glowIntensity).toFixed(3)})`)
  haloGrad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = haloGrad
  ctx.beginPath()
  ctx.arc(cx, cy, haloR, 0, Math.PI * 2)
  ctx.fill()

  drawOrbitEllipse(
    ctx, cx, cy, radiusPx,
    1.18, 0.36,
    14 + state.pitchDeg * 0.25,
    state.yawDeg * 0.35,
    -6 + state.rollDeg * 0.25,
    state.orbitAlpha,
    state.orbitSpinPhase,
    state.activeStage === 1 || state.activeStage === 3 ? 2 : 1,
  )
  drawOrbitEllipse(
    ctx, cx, cy, radiusPx,
    0.42, 1.08,
    state.pitchDeg * 0.35,
    22 + state.yawDeg * 0.45,
    state.rollDeg * 0.35,
    state.orbitAlpha * 0.82,
    -state.orbitSpinPhase * 0.72 + 1.4,
    state.activeStage >= 2 && state.activeStage <= 3 ? 2 : 1,
  )
  if (state.activeStage === 3) {
    drawOrbitEllipse(
      ctx, cx, cy, radiusPx,
      1.32, 0.56,
      -34 + state.pitchDeg * 0.3,
      state.yawDeg * 0.6,
      26 + state.rollDeg * 0.3,
      state.orbitAlpha * 0.75,
      state.orbitSpinPhase * 1.1 + 0.8,
      2,
    )
  }

  drawTickRing(
    ctx,
    cx,
    cy,
    radiusPx * (1.06 + (state.fanExpand > 0.7 ? 0.03 : 0)),
    state.outerTickAlpha,
    (state.rollDeg * Math.PI) / 180 * 0.15,
  )

  if (state.innerRingsAlpha > 0.015) {
    const fills = [0.052, 0.064, 0.078, 0.094, 0.112]
    for (let i = state.shellTwists.length - 1; i >= 0; i--) {
      const st = state.shellTwists[i]
      if (st.alpha < 0.015) continue
      const shellMat = makeEulerMatrix(
        state.pitchDeg + st.pitch,
        state.yawDeg + st.yaw,
        state.rollDeg + st.roll,
      )
      renderConcentricShell(
        ctx, 1, shellMat, cx, cy, radiusPx,
        st.scale, state.separateY + st.spreadY, state.hornTightness,
        st.alpha * state.innerRingsAlpha, fills[i], i === 4 ? 1.05 : 0.82,
      )
      renderConcentricShell(
        ctx, -1, shellMat, cx, cy, radiusPx,
        st.scale, state.separateY + st.spreadY, state.hornTightness,
        st.alpha * state.innerRingsAlpha, fills[i], i === 4 ? 1.05 : 0.82,
      )
    }
  }

  const mainMat = makeEulerMatrix(state.pitchDeg, state.yawDeg, state.rollDeg)
  const fillBoost = 0.8 + state.fanExpand * 0.75
  renderExtrudedHalf(
    ctx, -1, mainMat, cx, cy, radiusPx, state.extrudeDepth,
    state.separateY, state.hornTightness, state.solidMix, 0.96, fillBoost,
  )
  renderExtrudedHalf(
    ctx, 1, mainMat, cx, cy, radiusPx, state.extrudeDepth,
    state.separateY, state.hornTightness, state.solidMix, 0.96, fillBoost,
  )

  const orbPx = Math.max(4.5, radiusPx * state.orbRadius)
  const coreGlowR = orbPx * lerp(3.4, 1.9, state.solidMix)
  const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreGlowR)
  cg.addColorStop(0, `rgba(255,255,255,${lerp(0.95, 0.45, state.solidMix).toFixed(3)})`)
  cg.addColorStop(0.32, `rgba(255,255,255,${lerp(0.32, 0.14, state.solidMix).toFixed(3)})`)
  cg.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = cg
  ctx.beginPath()
  ctx.arc(cx, cy, coreGlowR, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.arc(cx, cy, orbPx, 0, Math.PI * 2)
  ctx.fillStyle = '#FFFFFF'
  ctx.fill()

  const anchorX = cx + radiusPx * 1.11
  const anchorY = cy

  if (!isMobile && state.leaderAlpha > 0.02 && stageListLeftX > anchorX + 20) {
    const endX = stageListLeftX - 18
    const endY = stageAnchorY
    ctx.save()
    ctx.globalAlpha = state.leaderAlpha
    ctx.beginPath()
    ctx.moveTo(anchorX, anchorY)
    ctx.lineTo(endX, endY)
    ctx.strokeStyle = 'rgba(255,255,255,0.44)'
    ctx.lineWidth = 0.9
    ctx.stroke()

    ctx.fillStyle = '#FFFFFF'
    ctx.shadowColor = 'rgba(255,255,255,0.75)'
    ctx.shadowBlur = 7
    if (state.leaderSquare) {
      ctx.fillRect(anchorX - 3.6, anchorY - 3.6, 7.2, 7.2)
    } else {
      ctx.beginPath()
      ctx.arc(anchorX, anchorY, 3.2, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.shadowBlur = 0
    ctx.restore()
  }
}
