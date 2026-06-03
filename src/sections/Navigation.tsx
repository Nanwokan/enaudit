import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

interface NavigationProps {
  onNavigate: (id: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const preloaderDone = useAppStore((s) => s.preloaderDone);
  const scrollY = useAppStore((s) => s.scroll.y);

  useEffect(() => {
    setScrolled(scrollY > 60);
  }, [scrollY]);

  const navLinks = [
    { label: 'Accueil', id: 'hero' },
    { label: 'Expertise', id: 'services' },
    { label: 'Équipe', id: 'team' },
    { label: 'Contact', id: 'contact' },
  ];

  if (!preloaderDone) return null;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(51, 51, 153, 0.08)' : 'none',
      }}
    >
      <div className="content-max-width flex items-center justify-between h-[70px] px-6 lg:px-8">
        <button onClick={() => onNavigate('hero')} className="flex items-center">
          <img
            src="./logo-enaudit.svg"
            alt="Enaudit SARL"
            className="h-[32px]"
            style={{
              filter: scrolled ? 'none' : 'brightness(0) invert(1)',
              transition: 'filter 0.5s ease',
            }}
          />
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="nav-link-elegant font-roboto text-[13px] font-normal tracking-[0.04em] bg-transparent border-none cursor-pointer transition-colors duration-300"
              style={{ color: scrolled ? '#333399' : 'rgba(255,255,255,0.9)' }}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:block">
          <button
            onClick={() => onNavigate('contact')}
            className="font-roboto text-[12px] font-medium tracking-[0.08em] uppercase px-5 py-2.5 border cursor-pointer transition-all duration-300"
            style={{
              color: scrolled ? '#333399' : '#fff',
              borderColor: scrolled ? '#333399' : 'rgba(255,255,255,0.5)',
              backgroundColor: 'transparent',
            }}
          >
            Espace client
          </button>
        </div>

        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className="block w-[18px] h-[1.5px] transition-all duration-300"
            style={{ backgroundColor: scrolled ? '#333399' : '#fff', transform: mobileOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none' }} />
          <span className="block w-[18px] h-[1.5px] transition-all duration-300"
            style={{ backgroundColor: scrolled ? '#333399' : '#fff', opacity: mobileOpen ? 0 : 1 }} />
          <span className="block w-[18px] h-[1.5px] transition-all duration-300"
            style={{ backgroundColor: scrolled ? '#333399' : '#fff', transform: mobileOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none' }} />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6">
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => { onNavigate(link.id); setMobileOpen(false); }}
              className="block w-full text-left font-roboto text-[15px] font-normal py-3 border-b border-gray-100 bg-transparent border-t-0 border-l-0 border-r-0 cursor-pointer"
              style={{ color: '#333399' }}>
              {link.label}
            </button>
          ))}
          <button onClick={() => { onNavigate('contact'); setMobileOpen(false); }}
            className="mt-4 w-full font-roboto text-[12px] font-medium tracking-[0.08em] uppercase py-3 border-none cursor-pointer transition-all duration-300"
            style={{ backgroundColor: '#333399', color: '#fff' }}>
            Espace client
          </button>
        </div>
      )}
    </nav>
  );
}
