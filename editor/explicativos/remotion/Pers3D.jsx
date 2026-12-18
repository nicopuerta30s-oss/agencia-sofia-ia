// Personajes 3D estilizados (tipo juguete/Pixar) con three.js: cabeza con volumen, ojos con párpados y brillo, cejas, boca que se abre con la voz,
// pelo/accesorios por estilo, suéter con textura, brazos que gesticulan, luz clave + contraluz + sombras suaves.
import React from 'react'
import { ThreeCanvas } from '@remotion/three'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

const lerp = (a, b, k) => a + (b - a) * k
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

// textura del suéter (rayas navideñas + copos) pintada en un canvas
const texturas = {}
const texRopa = (c) => {
  const k = JSON.stringify(c)
  if (texturas[k]) return texturas[k]
  const cv = document.createElement('canvas')
  cv.width = 512; cv.height = 256
  const g = cv.getContext('2d')
  g.fillStyle = c.color; g.fillRect(0, 0, 512, 256)
  // punto de tejido
  g.globalAlpha = 0.08; g.fillStyle = '#000'
  for (let x = 0; x < 512; x += 6) g.fillRect(x, 0, 2, 256)
  g.globalAlpha = 1
  if (c.franja) {
    const y0 = 88
    g.fillStyle = c.acento ?? '#fff'; g.fillRect(0, y0, 512, 34)
    g.fillStyle = c.franja
    for (let x = 0; x < 512; x += 26) { g.beginPath(); g.moveTo(x, y0 + 3); g.lineTo(x + 13, y0 + 18); g.lineTo(x + 26, y0 + 3); g.lineTo(x + 26, y0 + 10); g.lineTo(x + 13, y0 + 25); g.lineTo(x, y0 + 10); g.fill() }
    g.fillRect(0, y0 - 5, 512, 4); g.fillRect(0, y0 + 36, 512, 4)
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd(i) * 512, 130 + rnd(i, 2) * 110, 2 + rnd(i, 3) * 2.4, 0, 6.3); g.globalAlpha = 0.8; g.fill() }
    g.globalAlpha = 1
  }
  const tx = new THREE.CanvasTexture(cv)
  tx.colorSpace = THREE.SRGBColorSpace
  texturas[k] = tx
  return tx
}

const TORSO = (() => {
  const pts = []
  for (let i = 0; i <= 28; i++) {
    const y = -1.42 + (i / 28) * 1.54
    let r = 0.53 + 0.03 * Math.sin((y + 1) * 3)
    r *= Math.sqrt(Math.min(1, (y + 1.42) / 0.2))
    const k = Math.max(0, Math.min(1, (y + 0.22) / 0.34)); r *= 1 - k * k * (3 - 2 * k) * 0.62
    pts.push(new THREE.Vector2(Math.max(0.001, r), y))
  }
  return new THREE.LatheGeometry(pts, 40)
})()
const BROW = {
  neutro: [0, 0.0], molesto: [-0.42, -0.03], asombro: [0.1, 0.07], feliz: [0.1, 0.03], nervioso: [0.38, 0.0], triste: [0.4, 0.0], esperanza: [0.22, 0.02], ternura: [0.22, 0.02],
}
const CURVA = { neutro: 2, molesto: -10, asombro: 0, feliz: 16, nervioso: -4, triste: -12, esperanza: 8, ternura: 10 }

const M = (color, rough = 0.55, extra = {}) => <meshStandardMaterial color={color} roughness={rough} metalness={0} {...extra} />

function Pelo({ look }) {
  const c = look.pelo, e = look.estilo
  const items = []
  const casquete = (key, esc = [1.03, 1.09, 1.06], abre = 0.56, pos = [0, 0.03, -0.035]) => (
    <mesh key={key} position={pos} scale={esc} castShadow>
      <sphereGeometry args={[0.5, 40, 28, 0, Math.PI * 2, 0, Math.PI * abre]} />{M(c, 0.7)}
    </mesh>
  )
  if (e === 'corto') {
    items.push(casquete('c'))
    items.push(<mesh key="f1" position={[-0.12, 0.3, 0.33]} rotation={[0.55, 0, 0.35]} scale={[2.6, 1, 0.8]} castShadow><sphereGeometry args={[0.15, 24, 18]} />{M(c, 0.65)}</mesh>)
    items.push(<mesh key="f2" position={[0.2, 0.34, 0.3]} rotation={[0.5, 0, -0.2]} scale={[2.2, 1, 0.8]} castShadow><sphereGeometry args={[0.14, 24, 18]} />{M(c, 0.65)}</mesh>)
    items.push(<mesh key="tup" position={[0.04, 0.55, 0.12]} scale={[1.5, 0.9, 1.3]} castShadow><sphereGeometry args={[0.17, 24, 18]} />{M(c, 0.65)}</mesh>)
  } else if (e === 'largo') {
    items.push(casquete('c', [1.04, 1.1, 1.08], 0.58))
    items.push(<mesh key="b" position={[0, -0.35, -0.2]} scale={[1.12, 1.55, 0.62]} castShadow><sphereGeometry args={[0.5, 28, 28]} />{M(c, 0.7)}</mesh>)
    ;[-1, 1].forEach((s) => items.push(<mesh key={`m${s}`} position={[s * 0.47, -0.16, 0.05]} scale={[0.45, 1.5, 0.7]} castShadow><sphereGeometry args={[0.16, 16, 16]} />{M(c, 0.7)}</mesh>))
    items.push(<mesh key="fl" position={[-0.12, 0.32, 0.36]} rotation={[0.6, 0, 0.5]} scale={[2.2, 0.9, 0.9]} castShadow><sphereGeometry args={[0.15, 24, 18]} />{M(c, 0.65)}</mesh>)
  } else if (e === 'mono') {
    items.push(casquete('c'))
    items.push(<mesh key="b" position={[0, 0.62, -0.14]} castShadow><sphereGeometry args={[0.2, 24, 24]} />{M(c, 0.7)}</mesh>)
    items.push(<mesh key="ban" position={[0, 0.5, -0.1]} rotation={[0.5, 0, 0]}><torusGeometry args={[0.2, 0.03, 10, 24]} />{M(look.ropa ?? '#c33', 0.5)}</mesh>)
    items.push(<mesh key="fl" position={[0.12, 0.34, 0.36]} rotation={[0.6, 0, -0.5]} scale={[2.2, 0.9, 0.9]} castShadow><sphereGeometry args={[0.14, 16, 16]} />{M(c, 0.7)}</mesh>)
  } else if (e === 'rizado') {
    const N = 46
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 0.95, r = Math.sqrt(1 - y * y), th = i * 2.399963
      const x = Math.cos(th) * r, z = Math.sin(th) * r
      if ((z < -0.05 && y < 0.35) || (z > 0.45 && y < 0.5)) continue
      items.push(<mesh key={i} position={[x * 0.5, y * 0.56 + 0.04, z * 0.5 - 0.02]} castShadow><sphereGeometry args={[0.13 + rnd(i) * 0.03, 14, 14]} />{M(c, 0.85)}</mesh>)
    }
  } else if (e === 'calvo') {
    ;[-1, 1].forEach((s) => items.push(<mesh key={s} position={[s * 0.43, 0.04, -0.05]} scale={[0.5, 1.2, 0.9]} castShadow><sphereGeometry args={[0.15, 14, 14]} />{M(c, 0.8)}</mesh>))
    items.push(<mesh key="b" position={[0, 0.04, -0.4]} scale={[1.5, 0.8, 0.5]} castShadow><sphereGeometry args={[0.2, 14, 14]} />{M(c, 0.8)}</mesh>)
  }
  return <group>{items}</group>
}

function Cara({ look, boca, emo, t, mira, sd }) {
  const parp = ((t + sd) % 3.6) < 0.14
  const lid = parp ? 0 : emo === 'molesto' ? 0.58 : emo === 'asombro' ? 1.05 : emo === 'triste' ? 0.62 : emo === 'feliz' ? 0.8 : 0.86
  const [bz, by] = BROW[emo] ?? BROW.neutro
  const cur = CURVA[emo] ?? 0
  const abre = boca > 0.08 ? boca : emo === 'asombro' ? 0.35 : 0
  const jit = emo === 'nervioso' ? Math.sin(t * 17 + sd) * 0.012 : 0
  const piel = look.piel
  const arco = false
  return (
    <group>
      {/* ojos */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.175, 0.07, 0.435]}>
          <mesh scale={[1, 1.12, 0.62]}><sphereGeometry args={[0.095, 24, 24]} />{M('#fbfbf8', 0.25)}</mesh>
          {!arco && <>
            <mesh position={[mira * 0.03 + jit, 0, 0.045]} scale={[1, 1, 0.5]}><sphereGeometry args={[0.058, 24, 24]} />{M(look.ojos ?? '#4a2c1a', 0.2)}</mesh>
            <mesh position={[mira * 0.03 + jit, 0, 0.066]} scale={[1, 1, 0.4]}><sphereGeometry args={[0.03, 16, 16]} />{M('#0a0605', 0.1)}</mesh>
            <mesh position={[mira * 0.03 + jit + 0.022, 0.026, 0.078]}><sphereGeometry args={[0.014, 10, 10]} /><meshBasicMaterial color="#fff" /></mesh>
          </>}
          {/* párpado superior */}
          <mesh position={[0, 0.0, 0.01]} rotation={[arco ? -0.35 : -1.75 + lid * 1.2, 0, s * (emo === 'molesto' ? -0.28 : emo === 'triste' ? 0.22 : 0)]} scale={[1.07, 1.2, 0.75]}>
            <sphereGeometry args={[0.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />{M(piel, 0.6)}
          </mesh>
          {/* ceja */}
          <mesh position={[0, 0.17 + by, 0.03]} rotation={[0, 0, Math.PI / 2 - s * bz]} scale={[1, 1, 0.8]} castShadow>
            <capsuleGeometry args={[0.022, 0.13, 6, 12]} />{M(look.cejas ?? look.pelo, 0.8)}
          </mesh>
        </group>
      ))}
      {/* mejillas */}
      {(emo === 'feliz' || emo === 'esperanza' || emo === 'ternura') && [-1, 1].map((s) => <mesh key={s} position={[s * 0.3, -0.1, 0.4]} scale={[1, 0.65, 0.25]}><sphereGeometry args={[0.1, 16, 16]} /><meshBasicMaterial color="#ff7d8c" transparent opacity={0.3} /></mesh>)}
      {/* nariz */}
      <mesh position={[0, -0.04, 0.5]} scale={[1, 0.85, 0.9]} castShadow><sphereGeometry args={[0.065, 20, 20]} />{M(piel, 0.5)}</mesh>
      {/* boca */}
      <group position={[0, -0.235, 0.455]}>
        {abre > 0 ? <>
          <mesh scale={[0.115 + abre * 0.04 + (cur > 8 ? 0.02 : 0), 0.016 + abre * 0.1, 0.06]}><sphereGeometry args={[1, 24, 16]} />{M('#3a0d12', 0.9)}</mesh>
          {abre > 0.28 && <mesh position={[0, 0.012 + abre * 0.05, 0.04]} scale={[0.11 + abre * 0.03, 0.022, 0.02]}><boxGeometry args={[1, 1, 1]} />{M('#fff', 0.3)}</mesh>}
          <mesh position={[0, -0.01 - abre * 0.03, 0.02]} scale={[0.07 + abre * 0.02, 0.02 + abre * 0.03, 0.03]}><sphereGeometry args={[1, 16, 12]} />{M('#d9626f', 0.7)}</mesh>
        </> : <mesh rotation={[0, 0, cur >= 0 ? Math.PI : 0]} scale={[1, Math.max(0.25, Math.min(1, Math.abs(cur) / 14)), 1]} position={[0, cur >= 0 ? 0.04 : -0.05, 0]}>
          <torusGeometry args={[0.1, 0.0125, 8, 24, Math.PI]} />{M('#7a3a35', 0.6)}
        </mesh>}
      </group>
      {/* orejas */}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.49, -0.02, 0]} scale={[0.5, 1, 0.7]} castShadow><sphereGeometry args={[0.1, 16, 16]} />{M(piel, 0.6)}</mesh>)}
      {look.aretes && [-1, 1].map((s) => <mesh key={`a${s}`} position={[s * 0.5, -0.14, 0.02]}><sphereGeometry args={[0.032, 12, 12]} />{M('#f3c64a', 0.2, { metalness: 0.8 })}</mesh>)}
    </group>
  )
}

function Accesorios({ look }) {
  const out = []
  if (look.gafas) {
    ;[-1, 1].forEach((s) => out.push(<mesh key={`g${s}`} position={[s * 0.175, 0.07, 0.49]}><torusGeometry args={[0.115, 0.012, 10, 28]} />{M(look.gafas, 0.3, { metalness: 0.4 })}</mesh>))
    out.push(<mesh key="gb" position={[0, 0.075, 0.5]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.008, 0.08, 4, 8]} />{M(look.gafas, 0.3)}</mesh>)
  }
  if (look.barba) out.push(<mesh key="barba" position={[0, -0.02, 0.0]} scale={[1.02, 1.1, 1.06]} castShadow><sphereGeometry args={[0.505, 36, 20, 0, Math.PI * 2, Math.PI * 0.66, Math.PI * 0.34]} />{M(look.pelo, 0.9)}</mesh>)
  if (look.bigote) {
    ;[-1, 1].forEach((s) => out.push(<mesh key={`b${s}`} position={[s * 0.065, -0.15, 0.495]} rotation={[0, 0, s * 1.25]} scale={[1, 1, 0.9]} castShadow><capsuleGeometry args={[0.032, 0.12, 6, 10]} />{M(look.bigoteC ?? look.pelo, 0.85)}</mesh>))
  }
  if (look.gorro) {
    out.push(<group key="gorro" position={[0, 0.34, -0.03]} rotation={[-0.38, 0, 0.12]}>
      <mesh position={[0, 0.28, -0.04]} castShadow><coneGeometry args={[0.44, 0.78, 32]} />{M('#d4202c', 0.7)}</mesh>
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.46, 0.085, 16, 40]} />{M('#fffdf6', 0.9)}</mesh>
      <mesh position={[0.03, 0.66, -0.18]} castShadow><sphereGeometry args={[0.09, 16, 16]} />{M('#fffdf6', 0.9)}</mesh>
    </group>)
  }
  return <group>{out}</group>
}

function Brazo({ side, look, gesto, t, sd, tex }) {
  const w = Math.sin(t * 6.5 + sd + (side > 0 ? 1.7 : 0)) * 0.3 * gesto
  const w2 = Math.sin(t * 4.1 + sd * 2) * 0.12 * gesto
  const sup = lerp(0.16, 0.5 + w2, gesto), fore = lerp(-0.1, -1.35 + w, gesto)
  return (
    <group position={[side * 0.6, -0.28, 0]} rotation={[-gesto * 0.35, 0, side * sup]}>
      <mesh position={[0, -0.22, 0]} castShadow><capsuleGeometry args={[0.115, 0.3, 8, 16]} />{M(look.ropa, 0.92)}</mesh>
      <group position={[0, -0.46, 0]} rotation={[fore, 0, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow><capsuleGeometry args={[0.1, 0.26, 8, 16]} />{M(look.ropa, 0.92)}</mesh>
        <mesh position={[0, -0.37, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.1, 0.03, 10, 24]} />{M(look.acento ?? '#fff', 0.9)}</mesh>
        <mesh position={[0, -0.46, 0]} castShadow><sphereGeometry args={[0.105, 20, 20]} />{M(look.piel, 0.55)}</mesh>
      </group>
    </group>
  )
}

export function Pers3D({ look, sd = 1, x = 0, y = 0, z = 0, s = 1, rotY = 0, t, boca = 0, emo = 'neutro', gesto = 0, mira = 0, pulso = 0, extra = 0 }) {
  const hab = boca > 0 || gesto > 0.05
  const bob = Math.sin(t * 1.7 + sd) * 0.012 + extra * 0.004 + (hab ? Math.sin(t * 9 + sd) * 0.012 * gesto : 0)
  const tilt = Math.sin(t * 2.1 + sd) * 0.03 + (emo === 'triste' ? -0.1 : emo === 'esperanza' || emo === 'ternura' ? 0.07 : 0) + (hab ? Math.sin(t * 5 + sd) * 0.045 * gesto : 0)
  const nod = hab ? Math.sin(t * 7 + sd) * 0.03 * Math.min(1, boca + 0.2) : 0
  const tex = texRopa({ color: look.ropa, franja: look.franja, acento: look.acento })
  const esc = s * (1 + pulso)
  return (
    <group position={[x, y + bob, z]} scale={esc} rotation={[0, rotY, 0]}>
      {/* torso */}
      <mesh position={[0, 0, 0]} scale={[1.1, 1, 0.76]} geometry={TORSO} castShadow receiveShadow><meshStandardMaterial map={tex} color="#fff" roughness={0.92} /></mesh>
      {[-1, 1].map((sd2) => <mesh key={`h${sd2}`} position={[sd2 * 0.54, -0.2, 0]} castShadow><sphereGeometry args={[0.165, 20, 20]} />{M(look.ropa, 0.92)}</mesh>)}
      {look.chal && <mesh position={[0, -0.28, 0.02]} rotation={[0.1, 0, 0]} scale={[1.2, 0.5, 0.85]} castShadow><torusGeometry args={[0.46, 0.17, 16, 36]} />{M(look.chal, 0.95)}</mesh>}
      {look.collar && Array.from({ length: 11 }, (_, k) => { const a = (k / 10) * Math.PI; return <mesh key={k} position={[Math.cos(a) * 0.24 * -1, -0.3 - Math.sin(a) * 0.14, 0.36]}><sphereGeometry args={[0.032, 12, 12]} />{M('#f6efe6', 0.2)}</mesh> })}
      {look.corbata && <mesh position={[0, -0.42, 0.37]} scale={[1, 1.6, 0.4]}><boxGeometry args={[0.1, 0.3, 0.1]} />{M(look.corbata, 0.6)}</mesh>}
      {/* cuello */}
      <mesh position={[0, -0.12, 0]} castShadow><cylinderGeometry args={[0.16, 0.19, 0.22, 20]} />{M(look.piel, 0.6)}</mesh>
      <Brazo side={-1} look={look} gesto={gesto} t={t} sd={sd} tex={tex} />
      <Brazo side={1} look={look} gesto={gesto} t={t} sd={sd + 1.7} tex={tex} />
      {/* cabeza */}
      <group position={[0, 0.34, 0]} rotation={[nod, mira * 0.28, tilt]}>
        <mesh scale={[1, 1.1, 1.03]} castShadow receiveShadow><sphereGeometry args={[0.5, 48, 36]} />{M(look.piel, 0.52, { emissive: look.piel, emissiveIntensity: 0.09 })}</mesh>
        <Pelo look={look} />
        <Cara look={look} boca={boca} emo={emo} t={t} mira={mira} sd={sd} />
        <Accesorios look={look} />
      </group>
    </group>
  )
}

// cámara + luces + canvas
function Rig({ cam, luz }) {
  const { camera } = useThree()
  camera.position.set(cam.x, cam.y, cam.z)
  camera.lookAt(cam.lx ?? cam.x, cam.ly ?? cam.y, 0)
  camera.fov = cam.fov ?? 30
  camera.updateProjectionMatrix()
  const noche = luz?.noche
  return (
    <>
      <ambientLight intensity={noche ? 0.55 : 0.75} color={noche ? '#9fb0ff' : '#fff2e0'} />
      <hemisphereLight args={[noche ? '#8ea2ff' : '#fff6ea', noche ? '#2a1a30' : '#c9a98a', 0.55]} />
      <directionalLight position={[3.2, 4.5, 6]} intensity={noche ? 1.5 : 2.1} color={noche ? '#ffd9a8' : '#fff0dd'} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-bias={-0.0004} shadow-radius={5} />
      <directionalLight position={[-4, 3, -3]} intensity={noche ? 1.6 : 1.1} color={noche ? '#7fa0ff' : '#cfe3ff'} />
      <pointLight position={[-2.6, 0.5, 3]} intensity={noche ? 3.2 : 0.8} color="#ffb067" distance={9} />
      <pointLight position={[2.4, 1.2, 3]} intensity={noche ? 2.0 : 0.5} color="#ff5a6e" distance={8} />
    </>
  )
}

export const Lienzo3D = ({ width = 1080, height = 1920, cam, luz, children }) => (
  <ThreeCanvas width={width} height={height} camera={{ fov: cam.fov ?? 30, position: [cam.x, cam.y, cam.z], near: 0.1, far: 60 }} shadows gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05, outputColorSpace: THREE.SRGBColorSpace }} style={{ position: 'absolute', inset: 0 }}>
    <Rig cam={cam} luz={luz} />
    {children}
  </ThreeCanvas>
)
