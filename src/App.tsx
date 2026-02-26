import Hero from './components/Hero'
import TheBook from './components/TheBook'
import Biography from './components/Biography'
import Footer from './components/Footer'
import { useEffect } from 'react'
import Lenis from 'lenis'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative bg-black min-h-screen text-foreground font-sans">
      <div className="noise-overlay"></div>

      <main className="relative z-10">
        <Hero />
        <TheBook />
        <Biography />
      </main>

      <Footer />
    </div>
  )
}

export default App
