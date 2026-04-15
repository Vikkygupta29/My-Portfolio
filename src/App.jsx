import React from 'react'
import Navbar from './components/layouts/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import { projects } from './data/projects'
import Contact from './components/sections/Contact'
const App = () => {
  return (
    <div className='min-h-screen bg-black'>
      <Navbar/>

      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Projects projects={projects}/>
        <Contact/>
      </main>
    </div>
  )
}

export default App