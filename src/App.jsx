import './styles/App.css'
import Nav from './components/Nav.jsx'
import HeroSection from './pages/Home/HeroSection.jsx'
import ProjectsSection from './pages/Projects/ProjectsSection.jsx'
import ExperienceSection from './pages/Experience/ExperienceSection.jsx'
import ContactSection from './pages/Contact/ContactSection.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="app">
      <header className="header">
        <Nav />
      </header>

      <main className="main-content">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
