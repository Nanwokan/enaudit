import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const cols = footer.querySelectorAll('.footer-col');
    const tl = gsap.timeline({ scrollTrigger: { trigger: footer, start: 'top 90%', once: true } });
    tl.fromTo(cols, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  const navLinks = [
    { label: 'Accueil', id: 'hero' },
    { label: 'Expertise', id: 'services' },
    { label: 'Équipe', id: 'team' },
    { label: 'Contact', id: 'contact' },
  ];

  const services = [
    'Audit financier', 'Expertise comptable', 'Conseil en gestion',
    'Assistance fiscale', 'Diligences spécifiques', 'Formation professionnelle',
  ];

  return (
    <footer ref={footerRef} className="pt-16 pb-8 px-6 lg:px-8" style={{ backgroundColor: '#333399' }}>
      <div className="content-max-width">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          <div className="footer-col lg:col-span-4" style={{ opacity: 0 }}>
            <img src="./logo-enaudit.svg" alt="Enaudit SARL" className="h-[32px] mb-5" style={{ filter: 'brightness(0) invert(1)' }} />
            <p className="font-roboto text-[14px] leading-[1.7] mb-6 max-w-[280px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Cabinet d&apos;audit, de conseil et d&apos;expertise comptable. Votre partenaire de confiance depuis 2010.
            </p>
            <p className="font-roboto text-[13px]" style={{ color: 'rgba(255,255,255,0.5)' }}>04 BP 2561 Abidjan 04</p>
            <p className="font-roboto text-[13px]" style={{ color: 'rgba(255,255,255,0.5)' }}>+225 27 22 4 67070</p>
          </div>

          <div className="footer-col lg:col-span-2 lg:col-start-6" style={{ opacity: 0 }}>
            <h4 className="text-white font-roboto text-[13px] font-medium mb-5 tracking-[0.05em] uppercase">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button onClick={() => onNavigate(link.id)} className="font-roboto text-[14px] bg-transparent border-none cursor-pointer p-0 transition-colors duration-200 hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col lg:col-span-3" style={{ opacity: 0 }}>
            <h4 className="text-white font-roboto text-[13px] font-medium mb-5 tracking-[0.05em] uppercase">Nos services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}><span className="font-roboto text-[14px]" style={{ color: 'rgba(255,255,255,0.5)' }}>{s}</span></li>
              ))}
            </ul>
          </div>

          <div className="footer-col lg:col-span-3" style={{ opacity: 0 }}>
            <h4 className="text-white font-roboto text-[13px] font-medium mb-5 tracking-[0.05em] uppercase">Espace client</h4>
            <p className="font-roboto text-[14px] leading-[1.7] mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Accédez à votre espace sécurisé pour consulter vos documents.
            </p>
            <button onClick={() => onNavigate('contact')} className="font-roboto text-[13px] font-medium tracking-[0.05em] uppercase bg-transparent border-none cursor-pointer transition-colors duration-300 hover:text-white" style={{ color: '#0099FF' }}>
              Connexion &rarr;
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(0, 153, 255, 0.2)' }}>
          <p className="font-roboto text-[12px]" style={{ color: 'rgba(255,255,255,0.35)' }}>&copy; 2025 Enaudit SARL. Tous droits réservés.</p>
          <div className="flex gap-6">
            <span className="font-roboto text-[12px] transition-colors cursor-pointer hover:text-white" style={{ color: 'rgba(255,255,255,0.35)' }}>Mentions légales</span>
            <span className="font-roboto text-[12px] transition-colors cursor-pointer hover:text-white" style={{ color: 'rgba(255,255,255,0.35)' }}>Politique de confidentialité</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
