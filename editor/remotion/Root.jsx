import React from 'react'
import { Composition } from 'remotion'
import { Overlay } from './Overlay.jsx'

// Capa transparente de motion graphics (subtítulos + títulos) que luego se funde sobre el video original.
export const Root = () => (
  <Composition
    id="Overlay"
    component={Overlay}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ items: [], estilo: {}, ancho: 1080, alto: 1920, fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
)
