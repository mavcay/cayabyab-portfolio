import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/HeroSection.css'
import Greeting from './Greeting'
import About from './About'
import Skills from './Skills'

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="greeting-container">
        <Greeting />
      </div>
      <div className="about-container">
        <About />
      </div>
      <div className="skills-container">
        <Skills />
      </div>
    </section>
  )
}
