import { useState } from 'react'
import { projects, ranking } from '../content.js'
import ProjectLinks from './ProjectLinks.jsx'

const ROLES = [
  ['ml', 'Machine learning'],
  ['web', 'Full stack'],
]

function Results({ project }) {
  return (
    <div className="results">
      <h4>Test results</h4>
      <ul>
        {project.results.map(({ figure, text }) => (
          <li key={figure}>
            <b>{figure}</b> {text}
          </li>
        ))}
      </ul>
      <p>{project.resultsNote}</p>
    </div>
  )
}

export default function Projects() {
  const [role, setRole] = useState('ml')
  return (
    <main id="work">
      <div className="wh">
        <div>
          <h2>Projects</h2>
          <p className="lead">Where should your attention go?</p>
        </div>
        <div className="sw" role="group" aria-label="Rank projects for">
          {ROLES.map(([key, label]) => (
            <button type="button" key={key} aria-pressed={role === key} onClick={() => setRole(key)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="plist">
        {ranking[role].map((key, i) => {
          const project = projects[key]
          const { name, category, text, details, image } = project
          const lead = i === 0
          return (
            <article className="p" key={key}>
              <div className="t">
                <h3>{name}</h3>
                <p className="why">{category}</p>
                <p>{text}</p>
                {lead && details?.map((line) => <p key={line}>{line}</p>)}
                <ProjectLinks project={project} />
              </div>
              {image && <img {...image} loading="lazy" />}
              {lead && project.results && <Results project={project} />}
            </article>
          )
        })}
      </div>
    </main>
  )
}
