import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { REEL, CODE, SCENE_H } from './night/tod'
import { CodeEditor } from './night/CodeEditor'
import { ReelOverlay } from './night/Reel'

// ?q=low | medium | high (default high). Lower it on laptops with integrated graphics.
const quality = new URLSearchParams(window.location.search).get('q') || 'high'

function FirstSceneFrame({ onReady, visitorName }) {
  const notified = useRef(false)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => { mounted.current = false }
  }, [])

  useFrame(() => {
    if (notified.current) return
    notified.current = true

    // Wait for the first render and the greeting's font before revealing the canvas.
    Promise.allSettled([
      document.fonts.ready,
      document.fonts.load('italic 500 32px "Cormorant Garamond"', visitorName || 'Welcome'),
    ]).then(() => {
      requestAnimationFrame(() => { if (mounted.current) onReady(true) })
    })
  })
  return null
}

function GardenWelcome({ name }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 4800)
    return () => window.clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="garden-welcome" role="status">
      <span className="garden-welcome-label">{name ? 'Welcome,' : 'Welcome'}</span>
      {name && <span className="garden-welcome-name">{name}</span>}
    </div>
  )
}

export default function App({ visitorName, playing, onReady }) {
  return (
    <div inert={playing ? undefined : ''} aria-hidden={playing ? undefined : true}>
      <div style={CODE ? { position: 'fixed', left: 0, top: 0, width: '100%', height: SCENE_H } : { position: 'fixed', inset: 0 }}>
        <Canvas
          frameloop={REEL ? 'never' : playing ? 'always' : 'demand'}
          shadows
          dpr={[1, quality === 'low' ? 1.25 : 1.75]}
          gl={{ preserveDrawingBuffer: REEL, antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
          camera={{ fov: CODE ? 48 : 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
        >
          <Suspense fallback={null}>
            <World quality={quality} playing={playing} />
            {!playing && <FirstSceneFrame onReady={onReady} visitorName={visitorName} />}
          </Suspense>
        </Canvas>
      </div>
      {CODE && <><style>{'html,body,#root{background:#000 !important}'}</style><CodeEditor /></>}
      {REEL ? <ReelOverlay visitorName={visitorName} /> : <Overlay />}
      {!REEL && playing && visitorName !== null && <GardenWelcome name={visitorName} />}
    </div>
  )
}
