import { certifications, education, toolkit } from '../content.js'

export default function About() {
  return (
    <section id="about">
      <h2>Education and skills</h2>
      <div className="creds">
        <div className="card">
          <h3>Education</h3>
          <p className="big">{education.degree}</p>
          <p>{education.school}</p>
          <p>{education.details}</p>
        </div>
        <div className="card">
          <h3>Certifications</h3>
          <ul>
            {certifications.map(({ name, issuer, url }) => (
              <li key={name}>
                <p className="big">{name}</p>
                <p>
                  {issuer}
                  {url && (
                    <>
                      .{' '}
                      <a href={url} target="_blank" rel="noopener">
                        Verify on Credly
                      </a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card">
        <h3>Skills</h3>
        <dl>
          {toolkit.map(([area, tools]) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
