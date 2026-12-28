import { useEffect, useRef, useState } from 'react'

const LINKS = [
  ['#work', 'Projects'],
  ['#experience', 'Work experience'],
  ['#about', 'Education and skills'],
  ['#contact', 'Contact'],
]

/** A row of links on wide screens. On phones the links open from a three-line button. */
export default function Menu() {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (event) => {
      if (!menu.current.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <nav aria-label="Main" className={open ? 'open' : undefined} ref={menu}>
      <button
        type="button"
        className="burger"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu-links"
        onClick={() => setOpen(!open)}
        ref={button}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </button>
      <div className="menu-links" id="menu-links">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
