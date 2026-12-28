import { profile } from '../content.js'

export default function Contact() {
  return (
    <footer id="contact">
      <h2>You have my attention.</h2>
      <p>{profile.location}</p>
      <a className="mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="ln2">
        <a href={profile.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noopener">
          GitHub
        </a>
        {profile.resume && (
          <a href={profile.resume} target="_blank" rel="noopener">
            Resume (PDF)
          </a>
        )}
      </div>
    </footer>
  )
}
