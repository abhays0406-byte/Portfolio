import StarsBackground from './components/StarsBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function SectionDivider() {
  return (
    <div className="relative h-px max-w-4xl mx-auto overflow-visible">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-500/60" />
    </div>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-primary">
      <ScrollProgress />
      <StarsBackground />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Achievements />
          <SectionDivider />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
