import { jobs, responsibilities } from '../content.js'

function TimeSaved({ title, before, after }) {
  return (
    <figure className="cmp">
      <figcaption>{title}</figcaption>
      <div>
        <i style={{ width: '100%' }} />
        <b>{before} hours before</b>
      </div>
      <div>
        <i className="hot" style={{ width: `${(after / before) * 100}%` }} />
        <b>{after} hours after</b>
      </div>
    </figure>
  )
}

function Job({ job }) {
  return (
    <article className="job">
      <div>
        <h3>{job.company}</h3>
        <p className="post">{job.title}</p>
        <p className="mut">{job.dates}</p>
      </div>
      <div>
        <ul>
          {job.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {job.timeSaved && <TimeSaved {...job.timeSaved} />}
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience">
      <h2>Work experience</h2>
      {jobs.map((job) => (
        <Job key={job.company + job.title} job={job} />
      ))}
      <h2 className="second">Position of responsibility</h2>
      {responsibilities.map((job) => (
        <Job key={job.company + job.title} job={job} />
      ))}
    </section>
  )
}
