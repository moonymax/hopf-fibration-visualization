import { useMemo } from 'react'
import { Vector3 } from 'three'
import { computeFiberPoints } from '../math/hopf'
import { Fiber } from './Fiber'

interface FiberData {
  key: string
  theta: number
  phi: number
  color: string
  points: Vector3[]
}

interface HopfFibrationProps {
  numLatitudes: number
  fibersPerLatitude: number
  latitudeMin: number
  latitudeMax: number
  tubeRadius: number
  opacity: number
  curveResolution: number
  pointsPerFiber: number
}

export function HopfFibration({
  numLatitudes,
  fibersPerLatitude,
  latitudeMin,
  latitudeMax,
  tubeRadius,
  opacity,
  curveResolution,
  pointsPerFiber,
}: HopfFibrationProps) {
  const fibers = useMemo<FiberData[]>(() => {
    const result: FiberData[] = []
    for (let i = 0; i < numLatitudes; i++) {
      const theta =
        numLatitudes === 1
          ? (latitudeMin + latitudeMax) / 2
          : latitudeMin + (i / (numLatitudes - 1)) * (latitudeMax - latitudeMin)

      for (let j = 0; j < fibersPerLatitude; j++) {
        const phi = (j / fibersPerLatitude) * 2 * Math.PI
        const hue = (j / fibersPerLatitude) * 360
        const lightness = 45 + (i / Math.max(numLatitudes - 1, 1)) * 20
        const color = `hsl(${hue}, 80%, ${lightness}%)`
        const points = computeFiberPoints(theta, phi, pointsPerFiber)
        result.push({
          key: `${i}-${j}`,
          theta,
          phi,
          color,
          points,
        })
      }
    }
    return result
  }, [
    numLatitudes,
    fibersPerLatitude,
    latitudeMin,
    latitudeMax,
    pointsPerFiber,
  ])

  return (
    <group>
      {fibers.map((fiber) => (
        <Fiber
          key={fiber.key}
          points={fiber.points}
          color={fiber.color}
          tubeRadius={tubeRadius}
          opacity={opacity}
          curveResolution={curveResolution}
        />
      ))}
    </group>
  )
}
