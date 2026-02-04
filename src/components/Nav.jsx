import 'bootstrap/dist/css/bootstrap.min.css'
import React from 'react'
import '../styles/Nav.css'
import logoImage from '../assets/logos/averi-logo-nobg1.png' 

const Nav = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <img src={logoImage} alt="Portfolio Logo" className="nav-logo" />
        <ul className="nav-menu">
          <li className="nav-item"><a href="#home" className="nav-link-1">home</a></li>
          <li className="nav-item"><a href="#about" className="nav-link-2">projects</a></li>
          <li className="nav-item"><a href="#portfolio" className="nav-link-3">experience</a></li>
          <li className="nav-item"><a href="#contact" className="nav-link-4">contact</a></li>
        </ul>

      </div>
    </nav>
  )
}

export default Nav