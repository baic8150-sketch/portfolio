import CursorGlow from './components/CursorGlow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Strengths from './components/Strengths'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Strengths />
        <Contact />
      </main>
    </>
  )
}
