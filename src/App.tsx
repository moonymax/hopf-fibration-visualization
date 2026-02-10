import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Leva, useControls } from 'leva'
import { HopfFibration } from './components/HopfFibration'
import { BaseSphere } from './components/BaseSphere'
import './App.css'

export default function App() {
  const controls = useControls({
    numLatitudes: { value: 6, min: 1, max: 20, step: 1 },
    fibersPerLatitude: { value: 12, min: 3, max: 36, step: 1 },
    latitudeMin: { value: 0.15, min: 0.01, max: 1.5, step: 0.01 },
    latitudeMax: { value: 1.4, min: 0.1, max: Math.PI - 0.01, step: 0.01 },
    tubeRadius: { value: 0.03, min: 0.005, max: 0.15, step: 0.005 },
    opacity: { value: 0.85, min: 0.1, max: 1, step: 0.05 },
    curveResolution: { value: 128, min: 32, max: 256, step: 16 },
    pointsPerFiber: { value: 96, min: 32, max: 256, step: 16 },
  })

  return (
    <>
      <Leva collapsed={false} />
      <div className="main-canvas">
        <Canvas camera={{ position: [4, 3, 4], fov: 50 }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -5, -10]} intensity={0.3} />
          <HopfFibration {...controls} />
          <OrbitControls />
        </Canvas>
      </div>
      <div className="inset-canvas">
        <Canvas camera={{ position: [2.5, 2, 2.5], fov: 40 }}>
          <BaseSphere
            numLatitudes={controls.numLatitudes}
            fibersPerLatitude={controls.fibersPerLatitude}
            latitudeMin={controls.latitudeMin}
            latitudeMax={controls.latitudeMax}
          />
        </Canvas>
      </div>
    </>
  )
}
