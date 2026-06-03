import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clientTypes = [
  'Petites et moyennes entreprises',
  'Grandes entreprises',
  'Institutions étatiques',
  'Organisations internationales',
  'ONG',
  'Associations',
];

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const elements = section.querySelectorAll('.client-animate');
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
    tl.fromTo(elements, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="clients" ref={sectionRef} className="section-padding bg-white">
      <div className="content-max-width">
        <div className="text-center mb-14">
          <div className="client-animate flex items-center justify-center gap-4 mb-4">
            <div className="separator-line" />
            <span className="section-label">Notre clientèle</span>
            <div className="separator-line" />
          </div>
          <h2 className="client-animate text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)' }}>
            Ils nous accordent leur confiance
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px" style={{ backgroundColor: 'rgba(51, 51, 153, 0.08)' }}>
          {clientTypes.map((client) => (
            <div key={client} className="client-animate bg-white py-8 px-6 text-center transition-all duration-300 cursor-default hover:bg-[#FAFAF8]" style={{ opacity: 0 }}>
              <span className="font-roboto text-[15px] font-normal" style={{ color: '#333399' }}>{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
