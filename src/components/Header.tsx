import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAppStore } from '@/store/useAppStore'
import { assetPath } from '@/lib/assets'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrollY = useAppStore((s) => s.scroll.y)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    setScrolled(scrollY > 60)
  }, [scrollY])

  const showScrolled = scrolled || !isHome

  const navLinks = [
    { label: 'Accueil', path: '/' },
    { label: 'Nous connaître', path: '/nous-connaitre' },
    { label: 'Nos réalisations', path: '/nos-realisations' },
    { label: 'Carrière', path: '/carriere' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
      style={{
        backgroundColor: showScrolled ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
        backdropFilter: showScrolled ? 'blur(16px)' : 'none',
        borderBottom: showScrolled ? '1px solid rgba(51, 51, 153, 0.08)' : 'none',
      }}
    >
      <div className="content-max-width flex items-center justify-between h-[70px] px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <img src={assetPath('logo-officiel.png')} alt="Logo Enaudit" className="h-[38px] w-auto" />
          <span
            className="font-bold text-[20px] tracking-[0.08em]"
            style={{
              fontFamily: 'Arial, Helvetica, sans-serif',
              color: showScrolled ? '#333399' : '#fff',
              transition: 'color 0.5s ease',
            }}
          >
            ENAUDIT
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="nav-link-elegant font-roboto text-[13px] font-normal tracking-[0.04em] no-underline transition-colors duration-300"
              style={{
                color: showScrolled
                  ? (location.pathname === link.path ? '#0099FF' : '#333399')
                  : 'rgba(255,255,255,0.9)',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span
            className="block w-[18px] h-[1.5px] transition-all duration-300"
            style={{
              backgroundColor: showScrolled ? '#333399' : '#fff',
              transform: mobileOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none',
            }}
          />
          <span
            className="block w-[18px] h-[1.5px] transition-all duration-300"
            style={{ backgroundColor: showScrolled ? '#333399' : '#fff', opacity: mobileOpen ? 0 : 1 }}
          />
          <span
            className="block w-[18px] h-[1.5px] transition-all duration-300"
            style={{
              backgroundColor: showScrolled ? '#333399' : '#fff',
              transform: mobileOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none',
            }}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="block py-3 border-b border-gray-100 font-roboto text-[15px] no-underline transition-colors"
              style={{ color: location.pathname === link.path ? '#0099FF' : '#333399' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
