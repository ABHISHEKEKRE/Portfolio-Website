import { useMemo } from 'react'
import { outputs, profile, projects, skills } from '../content.js'
import { activation, inputLabels, networkPaths, outputLabels } from '../network.js'
import useReels from '../useReels.js'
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
        <nav aria-label="Main">
          <a href="#work">Projects</a>
          <a href="#experience">Work experience</a>
          <a href="#about">Education and skills</a>
          <a href="#contact">Contact</a>
        </nav>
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
        <Net className="mob" viewBox="0 0 360 120" paths={nets.narrowIn} light={light} />
        <Reels state={state} onSpin={spin} />
        <Net className="mob" viewBox="0 0 360 120" paths={nets.narrowOut} light={light} />
        <div className="chips">
          {outputs.map((key, i) => (
            <button
              type="button"
              key={key}
              onClick={() => land(key)}
              style={{ opacity: labelOpacity(active.output(i)) }}
            >
              {projects[key].shortName ?? projects[key].name}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
