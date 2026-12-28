const LINKS = [
  ['site', 'Website'],
  ['code', 'Code'],
  ['extension', 'Chrome extension'],
]

export default function ProjectLinks({ project }) {
  return (
    <p className="links">
      {LINKS.map(
        ([key, label]) =>
          project[key] && (
            <a
              key={key}
              href={project[key]}
              target="_blank"
              rel="noopener"
              aria-label={`${project.name} ${label.toLowerCase()}`}
            >
              {label}
            </a>
          ),
      )}
    </p>
  )
}
