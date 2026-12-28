import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <div className="pg">
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Contact />
    </div>
  )
}
