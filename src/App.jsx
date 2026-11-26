import { useCallback, useEffect, useState } from 'react'
import { refreshScroll } from './lib/gsap'
import { SmoothScrollProvider } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'

import GrainOverlay from './components/GrainOverlay'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Navbar from './components/Navbar'

import Hero from './sections/Hero'
import Manifesto from './sections/Manifesto'
import Collection from './sections/Collection'
import Services from './sections/Services'
import Process from './sections/Process'
import Quality from './sections/Quality'
import Ethics from './sections/Ethics'
import Reach from './sections/Reach'
import Testimonials from './sections/Testimonials'
import Clients from './sections/Clients'
import ContactCTA from './sections/ContactCTA'
import Footer from './sections/Footer'

export default function App() {
  const reduced = useReducedMotion()
  // Reduced motion: no intro loader, hero is shown straight away
  const [showLoader, setShowLoader] = useState(() => !reduced)
  const [introDone, setIntroDone] = useState(() => reduced)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    // Recalculate scroll positions once fonts + images have settled
    document.fonts?.ready.then(refreshScroll)
    window.addEventListener('load', refreshScroll)
    return () => window.removeEventListener('load', refreshScroll)
  }, [])

  const onReveal = useCallback(() => setIntroDone(true), [])
  const onComplete = useCallback(() => {
    setShowLoader(false)
    refreshScroll()
  }, [])

  return (
    <SmoothScrollProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <GrainOverlay />
      <Cursor />
      {showLoader && <Loader onReveal={onReveal} onComplete={onComplete} />}

      <Navbar />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero introDone={introDone} />
        <Manifesto />
        <Collection />
        <Services />
        <Process />
        <Quality />
        <Ethics />
        <Reach />
        <Testimonials />
        <Clients />
        <ContactCTA />
      </main>

      <Footer />
    </SmoothScrollProvider>
  )
}
