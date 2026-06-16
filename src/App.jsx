import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Work from './components/Work'
import About from './components/About'
import Services from './components/Services'
import Clients from './components/Clients'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MobileNav from './components/MobileNav'
import CursorGlow from './components/CursorGlow'
import LoadingScreen from './components/LoadingScreen'
import { useAnimatedFavicon } from './hooks/useAnimatedFavicon'

export default function App() {
  const [loading, setLoading] = useState(true)
  useAnimatedFavicon()

  return (
    <>
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      <div className={`main-content ${loading ? 'hidden' : 'visible'}`}>
        <Nav />
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Services />
        <Clients />
        <Blog />
        <Contact />
        <Footer />
        <MobileNav />
        <CursorGlow />
      </div>
    </>
  )
}
