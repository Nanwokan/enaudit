import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './Header'
import Footer from './Footer'
import { useAppStore } from '@/store/useAppStore'

gsap.registerPlugin(ScrollTrigger)

export default function Layout() {
  const preloaderDone = useAppStore((s) => s.preloaderDone)
  const setScroll = useAppStore((s) => s.setScroll)
  const location = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  // Initialize Lenis
  useEffect(() => {
    if (!preloaderDone) return
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, wheelMultiplier: 1.0 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', (e: { scroll: number }) => setScroll({ y: e.scroll }))
    return () => { lenis.destroy() }
  }, [preloaderDone, setScroll])

  if (!preloaderDone) return null

  return (
    <div className="relative">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
