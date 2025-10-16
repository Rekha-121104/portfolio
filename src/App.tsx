import React from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen selection:bg-cyan-400/30 selection:text-cyan-100">
      <Navbar />
      <main className="container mx-auto container-max px-4 sm:px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

