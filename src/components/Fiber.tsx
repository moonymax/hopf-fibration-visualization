import { useMemo } from 'react'
import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three'

interface FiberProps {
  points: Vector3[]
  color: string
  tubeRadius: number
  opacity: number
  curveResolution: number
}

export function Fiber({
  points,
  color,
  tubeRadius,
  opacity,
  curveResolution,
}: FiberProps) {
  const geometry = useMemo(() => {
    const curve = new CatmullRomCurve3(points, true, 'centripetal')
    return new TubeGeometry(curve, curveResolution, tubeRadius, 8, true)
  }, [points, tubeRadius, curveResolution])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={color}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  )
}
