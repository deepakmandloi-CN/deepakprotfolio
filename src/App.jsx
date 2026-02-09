import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import ResearchLab from './components/sections/ResearchLab'
import TechArchitecture from './components/sections/TechArchitecture'
import Contact from './components/sections/Contact'
import './styles/components.css'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ResearchLab />
        <TechArchitecture />
        <Contact />
      </main>
    </div>
  )
}

export default App
