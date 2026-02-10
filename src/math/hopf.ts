import { Vector3 } from 'three'

/**
 * Compute a point on S³ in the Hopf fiber over the base point (θ, φ) on S².
 * θ ∈ [0, π] (polar angle), φ ∈ [0, 2π) (azimuthal angle), t ∈ [0, 2π) (fiber parameter).
 *
 * Returns [x₁, x₂, x₃, x₄] on S³.
 */
export function hopfFiber(
  theta: number,
  phi: number,
  t: number,
): [number, number, number, number] {
  const cosHalf = Math.cos(theta / 2)
  const sinHalf = Math.sin(theta / 2)
  return [
    cosHalf * Math.cos(t),
    cosHalf * Math.sin(t),
    sinHalf * Math.cos(t + phi),
    sinHalf * Math.sin(t + phi),
  ]
}

/**
 * Stereographic projection from S³ to R³.
 * Projects from the point (0,0,0,-1), i.e. divides by (1 + x₄).
 */
export function stereographicProject(
  x1: number,
  x2: number,
  x3: number,
  x4: number,
): Vector3 {
  const denom = 1 + x4
  // Guard against projection singularity (near south pole of S³)
  if (Math.abs(denom) < 1e-6) {
    const sign = denom >= 0 ? 1 : -1
    const safeDenom = sign * 1e-6
    return new Vector3(x1 / safeDenom, x2 / safeDenom, x3 / safeDenom)
  }
  return new Vector3(x1 / denom, x2 / denom, x3 / denom)
}

/**
 * Compute the projected fiber curve in R³ for the base point (θ, φ) on S².
 * Returns an array of Vector3 points sampling the fiber circle.
 */
export function computeFiberPoints(
  theta: number,
  phi: number,
  numPoints: number,
): Vector3[] {
  const points: Vector3[] = []
  for (let i = 0; i < numPoints; i++) {
    const t = (i / numPoints) * 2 * Math.PI
    const [x1, x2, x3, x4] = hopfFiber(theta, phi, t)
    points.push(stereographicProject(x1, x2, x3, x4))
  }
  return points
}

/**
 * Convert spherical coordinates (θ, φ) to a point on S² in Cartesian coordinates.
 */
export function basePointOnS2(theta: number, phi: number): Vector3 {
  return new Vector3(
    Math.sin(theta) * Math.cos(phi),
    Math.sin(theta) * Math.sin(phi),
    Math.cos(theta),
  )
}
