import { useMemo } from 'react'
import { basePointOnS2 } from '../math/hopf'
import { OrbitControls } from '@react-three/drei'

interface BasePoint {
  key: string
  position: [number, number, number]
  color: string
}

interface BaseSphereProps {
  numLatitudes: number
  fibersPerLatitude: number
  latitudeMin: number
  latitudeMax: number
}

export function BaseSphere({
  numLatitudes,
  fibersPerLatitude,
  latitudeMin,
  latitudeMax,
}: BaseSphereProps) {
  const points = useMemo<BasePoint[]>(() => {
    const result: BasePoint[] = []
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
        const pos = basePointOnS2(theta, phi)
        result.push({
          key: `${i}-${j}`,
          position: [pos.x, pos.y, pos.z],
          color,
        })
      }
    }
    return result
  }, [numLatitudes, fibersPerLatitude, latitudeMin, latitudeMax])

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={1} />
      <mesh>
        <sphereGeometry args={[0.95, 32, 32]} />
        <meshStandardMaterial
          color="#4488ff"
          transparent
          opacity={0.15}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.96, 24, 24]} />
        <meshStandardMaterial
          color="#4488ff"
          transparent
          opacity={0.08}
          wireframe
        />
      </mesh>
      {points.map((pt) => (
        <mesh key={pt.key} position={pt.position}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={pt.color} />
        </mesh>
      ))}
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  )
}
