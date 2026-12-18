import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import { Lienzo3D, Pers3D } from './Pers3D.jsx'

const MATEO = { piel: '#d9a47a', pelo: '#1e1410', estilo: 'corto', ropa: '#b3202c', franja: '#ffffff', acento: '#1e5b3a', ojos: '#3a2314' }
const CAMILA = { piel: '#f0c19a', pelo: '#5a3320', estilo: 'largo', ropa: '#1f6b45', franja: '#ffffff', acento: '#c0283c', ojos: '#3d2a1c', gorro: true, aretes: true }
const MAMA = { piel: '#e0ad86', pelo: '#9a9ca2', estilo: 'rizado', ropa: '#7b2d4a', collar: true, aretes: true, ojos: '#3a2314' }
const JAIRO = { piel: '#d49b73', pelo: '#6b6f75', estilo: 'calvo', ropa: '#244d3a', bigote: true, gorro: true, corbata: '#c0283c', ojos: '#3a2314' }

export const Prueba3D = ({ modo = 'wide' }) => {
  const t = useCurrentFrame() / 30
  const boca = Math.max(0, Math.sin(t * 14)) * 0.8
  const k = Math.min(1, t / 2)
  const cam = modo === 'wide' ? { x: 0, y: -0.55, z: 11.5, fov: 30 } : { x: 0.2 - 0.5 * k, y: 0.5, z: 5.2 - 0.9 * k, lx: -0.9 + 0.2 * k, ly: 0.45, fov: 30 }
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#e9cfae, #d6a97b 70%, #c79a68)' }}>
      <div style={{ position: 'absolute', left: 60, top: 260, width: 280, height: 360, borderRadius: 18, background: 'linear-gradient(#ffb36b, #ff7f5c 60%, #6a4a8c)', border: '10px solid #fff', boxShadow: '0 12px 30px rgba(0,0,0,.25)' }} />
      <div style={{ position: 'absolute', right: 70, top: 240, fontSize: 280, filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.3))' }}>🎄</div>
      <Lienzo3D cam={cam} luz={{ noche: false }}>
        <mesh position={[0, 0, -1.2]} receiveShadow><planeGeometry args={[30, 30]} /><shadowMaterial opacity={0.28} /></mesh>
        <Pers3D look={MATEO} sd={1} x={-0.9} y={0.1} t={t} boca={boca} emo="feliz" gesto={0.8} mira={0.4} rotY={0.25} />
        <Pers3D look={CAMILA} sd={2} x={0.9} y={0.1} t={t} boca={0} emo="asombro" gesto={0} mira={-0.4} rotY={-0.25} />
        {modo === 'wide' && <>
          <Pers3D look={MAMA} sd={3} x={-0.75} y={-1.75} t={t} boca={0} emo="ternura" rotY={0.2} />
          <Pers3D look={JAIRO} sd={4} x={0.75} y={-1.75} t={t} boca={boca * 0.6} emo="molesto" rotY={-0.2} />
        </>}
      </Lienzo3D>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1480, bottom: 0, background: 'linear-gradient(#8a2335, #5e1624)', boxShadow: '0 -14px 30px rgba(0,0,0,.3)' }} />
    </AbsoluteFill>
  )
}
