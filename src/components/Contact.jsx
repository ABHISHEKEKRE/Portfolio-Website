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
        <a href={profile.linkedin}>LinkedIn</a>
        <a href={profile.github}>GitHub</a>
        {profile.resume && <a href={profile.resume}>Resume (PDF)</a>}
      </div>
    </footer>
  )
}
