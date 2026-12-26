import { useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalSkills from './components/TechnicalSkills'
import Services from './components/Services'
import Projects from './components/Projects'
import ContentCreator from './components/ContentCreator'
import Internships from './components/Internships'
import Leadership from './components/Leadership'
import Certificates from './components/Certificates'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Resume from './components/Resume'

function App() {
  const [showResume, setShowResume] = useState(false);

  return (
    <>
      <Preloader />
      <Navbar showResume={showResume} setShowResume={setShowResume} />
      
      {showResume ? (
        <Resume onClose={() => setShowResume(false)} />
      ) : (
        <>
          <Hero setShowResume={setShowResume} />
          <About />
          <TechnicalSkills />
          <Services />
          <Projects />
          <ContentCreator />
          <Internships />
          <Leadership />
          <Certificates />
          <SoftSkills />
          <Contact />
          <Footer />
        </>
      )}
    </>
  )
}

export default App
