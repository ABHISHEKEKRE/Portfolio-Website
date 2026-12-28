import { useMemo } from 'react'
import { outputs, profile, projects, skills } from '../content.js'
import {
  PHONE_IN,
  PHONE_OUT,
  activation,
  inputLabels,
  networkPaths,
  outputLabels,
  phoneInputLabels,
} from '../network.js'
import useReels from '../useReels.js'
import Menu from './Menu.jsx'
import Reels from './Reels.jsx'

const IDLE_LIGHT = 0.55
const SPIN_LIGHT = 0.75
const ATTENTION_LIGHT = 0.5
const DIMMED_LABEL = 0.62

function Net({ className, viewBox, paths, light }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      <path className="e" d={paths.edges} />
      <path className="le" d={paths.lit} style={{ opacity: light }} />
      <path className="n" d={paths.nodes} />
      <path className="ln" d={paths.litNodes} />
    </svg>
  )
}

export default function Hero() {
  const { state, spin, land } = useReels()
  const { phase, hit, tick } = state
  const { active, nets } = useMemo(() => {
    const active = activation({ phase, hit, tick })
    return { active, nets: networkPaths(active.node) }
  }, [phase, hit, tick])

  const light = { idle: IDLE_LIGHT, spin: SPIN_LIGHT, done: hit === 'attention' ? ATTENTION_LIGHT : 1 }[phase]
  const labelOpacity = (on) => (on || phase === 'idle' ? 1 : DIMMED_LABEL)

  return (
    <header id="top">
      <div className="bar">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <Menu />
      </div>
      <div className="stage" style={{ '--ar': '1280 / 480' }}>
        <Net className="net" viewBox="0 0 1280 480" paths={nets.wide} light={light} />
        <div className="labs">
          {skills.map((name, i) => (
            <span
              className="lab"
              key={name}
              style={{ ...inputLabels[i], opacity: labelOpacity(active.input(i)) }}
            >
              {name}
            </span>
          ))}
          {outputs.map((key, i) => (
            <button
              type="button"
              className="lab out"
              key={key}
              onClick={() => land(key)}
              style={{ ...outputLabels[i], opacity: labelOpacity(active.output(i)) }}
            >
              {projects[key].shortName ?? projects[key].name}
            </button>
          ))}
        </div>
        <div className="mob phone-in">
          <Net viewBox={`0 0 ${PHONE_IN.width} ${PHONE_IN.height}`} paths={nets.narrowIn} light={light} />
          {skills.map((name, i) => (
            <span key={name} style={{ ...phoneInputLabels[i], opacity: labelOpacity(active.input(i)) }}>
              {name}
            </span>
          ))}
        </div>
        <Reels state={state} onSpin={spin} />
        <div className="mob phone-out">
          <Net viewBox={`0 0 ${PHONE_OUT.width} ${PHONE_OUT.height}`} paths={nets.narrowOut} light={light} />
        </div>
        <div className="chips">
          {outputs.map((key, i) => (
            <button
              type="button"
              key={key}
              onClick={() => land(key)}
              style={{ opacity: labelOpacity(active.output(i)) }}
            >
              {projects[key].phoneName ?? projects[key].name}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
