import React from 'react'
import { Composition } from 'remotion'
import { Explicativo } from './Explicativo.jsx'
import { Pro } from './Pro.jsx'
import { Cinetico } from './Cinetico.jsx'
import { Producto } from './Producto.jsx'
import { Mercado } from './Mercado.jsx'
import { Bauhaus } from './Bauhaus.jsx'
import { Panel } from './Panel.jsx'
import { Perfume } from './Perfume.jsx'
import { Estudio } from './Estudio.jsx'
import { Balanza } from './Balanza.jsx'
import { Mano_ } from './Mano.jsx'
import { Oscuro } from './Oscuro.jsx'
import { Mezcla } from './Mezcla.jsx'
import { Ahorro } from './Ahorro.jsx'
import { Sistema_ } from './Sistema.jsx'
import { Hoja } from './Hoja.jsx'
import { Cartas } from './Cartas.jsx'
import { Plano } from './Plano.jsx'
import { Velvet } from './Velvet.jsx'
import { Cara } from './Cara.jsx'
import { Cuadro } from './Cuadro.jsx'
import { Linkedin } from './Linkedin.jsx'
import { Linkedin2 } from './Linkedin2.jsx'
import { Fundadores } from './Fundadores.jsx'
import { Alerta } from './Alerta.jsx'
import { Sofia } from './Sofia.jsx'
import { Suave } from './Suave.jsx'
import { Regalos } from './Regalos.jsx'
import { Hawas } from './Hawas.jsx'
import { Fatiga } from './Fatiga.jsx'
import { Yara } from './Yara.jsx'
import { Yaramp } from './Yaramp.jsx'
import { FatigaMati } from './FatigaMati.jsx'
import { Dialogo } from './Dialogo.jsx'
import { Dialogo2 } from './Dialogo2.jsx'
import { Prueba3D } from './Prueba3D.jsx'
import { Historia } from './Historia.jsx'
import { Humo } from './Humo.jsx'
import { Humo2 } from './Humo2.jsx'
import { Razones, RazonesV } from './Razones.jsx'
import { Pauta1 } from './Pauta1.jsx'
import { Pauta2 } from './Pauta2.jsx'
import { Pauta3 } from './Pauta3.jsx'
import { Pauta4 } from './Pauta4.jsx'
import { Pauta5 } from './Pauta5.jsx'
import { Pauta6 } from './Pauta6.jsx'
import { Pauta7 } from './Pauta7.jsx'
import { Pauta8 } from './Pauta8.jsx'
import { Pauta9 } from './Pauta9.jsx'
import { Pauta10 } from './Pauta10.jsx'
import { Pauta11 } from './Pauta11.jsx'
import { Pauta12 } from './Pauta12.jsx'
import { Pauta14 } from './Pauta14.jsx'
import { Pauta15 } from './Pauta15.jsx'
import { Pauta16 } from './Pauta16.jsx'
import { Pauta17 } from './Pauta17.jsx'
import { Pauta18 } from './Pauta18.jsx'
import { Pauta19 } from './Pauta19.jsx'
import { Pauta20 } from './Pauta20.jsx'
import { Pauta21 } from './Pauta21.jsx'
import { Reunion } from './Reunion.jsx'
import { ClipRef } from './ClipRef.jsx'
import { Reunion60 } from './Reunion60.jsx'
import { Pauta13 } from './Pauta13.jsx'
import { Nom1, Nom2, Nom3, Nom4, Nom5 } from './Nomina.jsx'
import { Top3 } from './Top3.jsx'
import { Tomas } from './Tomas.jsx'
import { Dependencia } from './Dependencia.jsx'
import { Permisos } from './Permisos.jsx'
import { Libertad } from './Libertad.jsx'
import { ComboV } from './Combo.jsx'

export const Root = () => (
  <>
  <Composition
    id="Explicativo"
    component={Explicativo}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pro"
    component={Pro}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', transiciones: [], escenas: 'mcp', paleta: null, ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Cinetico"
    component={Cinetico}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Producto"
    component={Producto}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Mercado"
    component={Mercado}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Bauhaus"
    component={Bauhaus}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Panel"
    component={Panel}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Perfume"
    component={Perfume}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Estudio"
    component={Estudio}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Balanza"
    component={Balanza}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Mano"
    component={Mano_}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Oscuro"
    component={Oscuro}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Mezcla"
    component={Mezcla}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Ahorro"
    component={Ahorro}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Sistema"
    component={Sistema_}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Hoja"
    component={Hoja}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Cartas"
    component={Cartas}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Plano"
    component={Plano}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Velvet"
    component={Velvet}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Cara"
    component={Cara}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Suave"
    component={Suave}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Sofia"
    component={Sofia}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: "", usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Alerta"
    component={Alerta}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Fundadores"
    component={Fundadores}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Linkedin2"
    component={Linkedin2}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Linkedin"
    component={Linkedin}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Cuadro"
    component={Cuadro}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Regalos"
    component={Regalos}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Hawas"
    component={Hawas}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Fatiga"
    component={Fatiga}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Yara"
    component={Yara}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Yaramp"
    component={Yaramp}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="FatigaMati"
    component={FatigaMati}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Dialogo"
    component={Dialogo}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ lineas: [{ quien: 'carlos', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'carlos', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'laura', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'laura', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'laura', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'carlos', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }], fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: 1080, height: 1920, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Historia"
    component={Historia}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ hist: 'emp', lineas: [{ quien: 'mateo', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {}, escena: 0 }], fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: 1080, height: 1920, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition id="Prueba3D" component={Prueba3D} width={1080} height={1920} fps={30} durationInFrames={60} defaultProps={{ modo: 'wide' }} />
  <Composition
    id="Dialogo2"
    component={Dialogo2}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ lineas: [{ quien: 'carlos', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'carlos', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'laura', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'laura', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'laura', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'carlos', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }, { quien: 'nico', texto: '', ini: 0, fin: 1, palabras: [], env: [0], emo: {} }], fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: 1080, height: 1920, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Humo"
    component={Humo}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Humo2"
    component={Humo2}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta8"
    component={Pauta8}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta9"
    component={Pauta9}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta10"
    component={Pauta10}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta11"
    component={Pauta11}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta12"
    component={Pauta12}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta14"
    component={Pauta14}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta15"
    component={Pauta15}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta16"
    component={Pauta16}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta17"
    component={Pauta17}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta18"
    component={Pauta18}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta19"
    component={Pauta19}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta20"
    component={Pauta20}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta21"
    component={Pauta21}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Reunion60"
    component={Reunion60}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ cortes: [{ n: 'H', ini: 0, fin: 1, dur: 1, out: 0 }], frases: [{ palabras: [{ w: 'x', k: false, t0: 0, t1: 1 }], corte: 0 }], cobertura: [], total: 1, fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: 1080, height: 1920, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="ClipRef"
    component={ClipRef}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ titulo: ['', ''], ini: 0, palabras: [{ w: 'x', k: false, t0: 0, t1: 1 }], blur: [], fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: 1080, height: 1920, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Reunion"
    component={Reunion}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ cortes: [{ n: 'H', ini: 0, fin: 1, dur: 1, out: 0 }], frases: [{ palabras: [{ w: 'x', k: false, t0: 0, t1: 1 }], corte: 0 }], cobertura: [], total: 1, fps: 30, frames: 30 }}
    calculateMetadata={({ props }) => ({ width: 1080, height: 1920, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta13"
    component={Pauta13}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Nom1"
    component={Nom1}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Nom2"
    component={Nom2}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Nom3"
    component={Nom3}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Nom4"
    component={Nom4}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Nom5"
    component={Nom5}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta7"
    component={Pauta7}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta6"
    component={Pauta6}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta5"
    component={Pauta5}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta4"
    component={Pauta4}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta3"
    component={Pauta3}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta2"
    component={Pauta2}
    width={1080}
    height={1350}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1350 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Pauta1"
    component={Pauta1}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1920, alto: 1080 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Razones"
    component={Razones}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="RazonesV"
    component={RazonesV}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Top3"
    component={Top3}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Tomas"
    component={Tomas}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ capas: false, frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Dependencia"
    component={Dependencia}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ capas: false, frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Permisos"
    component={Permisos}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={30}
    defaultProps={{ capas: false, frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Libertad"
    component={Libertad}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={30}
    defaultProps={{ capas: false, frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  <Composition
    id="Combo"
    component={ComboV}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={30}
    defaultProps={{ frases: [], grupos: [], fps: 30, frames: 30, marca: '', usuario: null, transiciones: [], ancho: 1080, alto: 1920 }}
    calculateMetadata={({ props }) => ({ width: props.ancho, height: props.alto, fps: props.fps, durationInFrames: props.frames })}
  />
  </>
)
