'use client'

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import ScrollReveal from '../components/ScrollReveal'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#030712]">
      <div className="bg-mesh" />
      <ScrollProgress />
      <ScrollReveal />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  )
}
