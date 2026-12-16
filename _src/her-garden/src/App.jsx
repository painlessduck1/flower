import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { QUALITY_NAME as quality, MAX_DPR } from './quality'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { REEL, CODE, SCENE_H } from './night/tod'
import { CodeEditor } from './night/CodeEditor'
import { ReelOverlay } from './night/Reel'


export default function App() {
  // start at the tier's resolution, then let the frame rate nudge it down (or back up)
  const [dpr, setDpr] = useState(Math.min(window.devicePixelRatio || 1, MAX_DPR))
  const cap = Math.min(window.devicePixelRatio || 1, MAX_DPR)
  return (
    <>
      <div style={CODE ? { position: 'fixed', left: 0, top: 0, width: '100%', height: SCENE_H } : { position: 'fixed', inset: 0 }}>
      <Canvas
        frameloop={REEL ? 'never' : 'always'}
        shadows={quality !== 'low'}
        dpr={dpr}
        gl={{ preserveDrawingBuffer: new URLSearchParams(window.location.search).has('render'), antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: CODE ? 48 : 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
      >
        <PerformanceMonitor
          flipflops={4}
          onDecline={() => setDpr((d) => Math.max(0.6, +(d - 0.15).toFixed(2)))}
          onIncline={() => setDpr((d) => Math.min(cap, +(d + 0.1).toFixed(2)))}
          onFallback={() => setDpr(0.6)}
        />
        <Suspense fallback={null}>
          <World quality={quality} />
        </Suspense>
      </Canvas>
      </div>
      {CODE && <><style>{'html,body,#root{background:#000 !important}'}</style><CodeEditor /></>}
      {REEL ? <ReelOverlay /> : <Overlay />}
    </>
  )
}
