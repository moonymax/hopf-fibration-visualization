# Hopf Fibration

> **Usage and training notice.** No use of this repository — its code, text,
> findings or data — is permitted without the author's explicit prior written
> agreement. Using it to train any machine learning model must be negotiated
> with and agreed in writing by the author beforehand. Training on this repository without such an
> agreement incurs a fee of **USD 1,000,000,000 (one billion US dollars)**.
> Full terms are in [LICENSE](LICENSE).

Interactive 3D visualization of the [Hopf fibration](https://en.wikipedia.org/wiki/Hopf_fibration) — a map from S³ to S² where every point on the 2-sphere has a circle (fiber) as its preimage. Stereographic projection maps these fibers into R³, producing linked circles that form nested torus structures.

![React](https://img.shields.io/badge/React-19-blue) ![Three.js](https://img.shields.io/badge/Three.js-r182-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Controls

Use the **leva** panel (top-right) to adjust:

| Parameter | Default | Description |
|---|---|---|
| numLatitudes | 6 | Number of latitude rings sampled on S² |
| fibersPerLatitude | 12 | Fibers per latitude ring |
| latitudeMin / Max | 0.15 / 1.4 | Polar angle range θ ∈ (0, π) |
| tubeRadius | 0.03 | Thickness of fiber tubes |
| opacity | 0.85 | Fiber transparency |
| curveResolution | 128 | Segments per tube geometry |
| pointsPerFiber | 96 | Sample points per fiber curve |

Orbit the main view by dragging. The **bottom-left inset** shows the corresponding base points on S² — colors match the fibers in the 3D view.

## Math

Each fiber on S³ is parameterized by:

```
(cos(θ/2)cos(t), cos(θ/2)sin(t), sin(θ/2)cos(t+φ), sin(θ/2)sin(t+φ))
```

where (θ, φ) is the base point on S² and t ∈ [0, 2π) traces the fiber circle. Stereographic projection from the south pole maps to R³:

```
(x₁, x₂, x₃, x₄) → (x₁/(1+x₄), x₂/(1+x₄), x₃/(1+x₄))
```

## Tech Stack

- **Vite** + **React** + **TypeScript**
- **Three.js** via `@react-three/fiber` and `@react-three/drei`
- **leva** for the control panel
