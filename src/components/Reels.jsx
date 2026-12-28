import { projects } from '../content.js'
import ProjectLinks from './ProjectLinks.jsx'

function Reel({ letters, rolling, index, pace }) {
  const offset = rolling ? (-100 * (letters.length - 1)) / letters.length : 0
  return (
    <div className="cell">
      <div
        className="strip"
        style={{
          height: `${letters.length * 100}%`,
          transform: `translateY(${offset}%)`,
          transition: rolling
            ? `transform ${pace.first + index * pace.step}ms cubic-bezier(.2,.7,.25,1)`
            : 'none',
        }}
      >
        {letters.map((letter, i) => (
          <span key={i}>{letter === ' ' ? '\u00a0' : letter}</span>
        ))}
      </div>
    </div>
  )
}

function Attention() {
  return (
    <div>
      <svg className="arcs" viewBox="0 0 400 46" preserveAspectRatio="none" aria-hidden="true">
        <path d="M62 44 C80 14 130 14 146 44" />
        <path d="M62 44 C90 2 180 2 204 44" />
        <path d="M62 44 C100 -3 240 -3 266 44" />
        <path d="M62 44 C110 -11 310 -11 340 44" />
      </svg>
      <p className="att">
        <span>Attention</span> <span>is</span> <span>all</span> <span>you</span> <span>need</span>
      </p>
      <p className="mut">
        <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener">
          The 2017 paper
        </a>{' '}
        that gave us the transformer
      </p>
    </div>
  )
}

function Screen({ phase, hit, touring }) {
  if (phase === 'idle') return <p>Twelve skills go in. Spin to see what comes out.</p>
  if (phase === 'spin') return <p className="mut">Weighing the inputs</p>
  if (hit === 'attention') return <Attention />
  const project = projects[hit]
  if (touring) {
    return (
      <p>
        <strong>{project.name}.</strong> {project.category}
      </p>
    )
  }
  return (
    <div>
      <p>
        <strong>{project.name}.</strong> {project.short}
      </p>
      <ProjectLinks project={project} />
    </div>
  )
}

export default function Reels({ state, onSpin }) {
  const { phase, hit, word, shifted, strips, rolling, pace, touring } = state
  const reels = strips ?? word.map((letter) => [letter])
  return (
    <div className="mach">
      <div className={shifted ? 'reels shifted' : 'reels'} aria-hidden="true">
        {reels.map((letters, i) => (
          <Reel key={i} index={i} letters={letters} rolling={rolling} pace={pace} />
        ))}
      </div>
      <div className="res" aria-live={touring ? 'off' : 'polite'}>
        <Screen phase={phase} hit={hit} touring={touring} />
      </div>
      <button type="button" className="spin" onClick={onSpin}>
        Spin
      </button>
    </div>
  )
}
