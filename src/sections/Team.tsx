import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  { name: 'Augustin EHUI', role: 'Associé gérant', image: './portrait-1.jpg' },
  { name: 'Boua Daniel Fabrice NIANZOU', role: 'Associé et formateur', image: './portrait-2.jpg' },
  { name: 'Somiah KOUADIO', role: 'Juriste chargée de la formation et des RH', image: './portrait-3.jpg' },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const elements = section.querySelectorAll('.team-animate');
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
    tl.fromTo(elements, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="team" ref={sectionRef} className="section-padding bg-white">
      <div className="content-max-width">
        <div className="team-animate flex items-center gap-4 mb-4">
          <div className="separator-line" />
          <span className="section-label">Notre équipe</span>
        </div>
        <div className="team-animate flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <h2 className="text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)' }}>
            Une équipe d&apos;experts à votre service
          </h2>
          <p className="font-roboto text-[14px] leading-[1.7] max-w-[360px]" style={{ color: '#333399' }}>
            Experts-comptables, auditeurs, juristes, fiscalistes et gestionnaires qualifiés.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
          {teamMembers.map((member) => (
            <div key={member.name} className="team-animate group" style={{ opacity: 0 }}>
              <div className="relative overflow-hidden mb-4">
                <img src={member.image} alt={member.name} className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <h3 className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{member.name}</h3>
              <p className="text-gray-medium font-roboto text-[13px] mt-0.5">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
