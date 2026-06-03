import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const elements = section.querySelectorAll('.about-animate');
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
    tl.fromTo(elements, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-white">
      <div className="content-max-width">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="about-animate flex items-center gap-4 mb-6">
              <div className="separator-line" />
              <span className="section-label">Le cabinet</span>
            </div>
            <h2 className="about-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)' }}>
              Une expertise forgée par vingt ans de terrain, au service de votre croissance.
            </h2>
            <p className="about-animate font-roboto text-[15px] leading-[1.8] mb-6" style={{ color: '#333399' }}>
              Experts-comptables, auditeurs, juristes, fiscalistes, gestionnaires : nous accompagnons les dirigeants d&apos;entreprise dans leur croissance avec rigueur et excellence.
            </p>
            <p className="about-animate text-gray-medium font-roboto text-[15px] leading-[1.8]">
              Notre mission est d&apos;apporter aux décideurs les outils d&apos;analyse et d&apos;aide à la décision nécessaires pour atteindre leurs objectifs de performance, tout en contribuant aux réformes économiques et fiscales par la formation et l&apos;expertise sectorielle.
            </p>
          </div>

          <div className="about-animate relative">
            <img src="./meeting.jpg" alt="Équipe Enaudit SARL en réunion" className="w-full aspect-[4/3] object-cover" />
            <div className="mt-4 flex items-center gap-3">
              <div className="w-8 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
              <span className="text-sm text-gray-medium">Enaudit SARL - Réunion d&apos;équipe</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
