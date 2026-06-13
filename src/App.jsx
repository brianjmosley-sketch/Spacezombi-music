import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Music from './components/Music'
import Gallery from './components/Gallery'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="bg-space-black min-h-screen font-body text-white overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Music />
      <Gallery />
      <Contact />
    </div>
  )
}
