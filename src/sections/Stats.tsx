import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 12, suffix: '+', label: "Années d'expertise" },
  { value: 32, suffix: '+', label: 'Collaborateurs' },
  { value: 65, suffix: '+', label: 'Consultants' },
  { value: 4, suffix: '', label: 'Bureaux régionaux' },
];

function CountUp({ target, suffix, triggered }: { target: number; suffix: string; triggered: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    const obj = { val: 0 };
    gsap.to(obj, { val: target, duration: 2.2, ease: 'power2.out', onUpdate: () => setCount(Math.round(obj.val)) });
  }, [triggered, target]);
  return <span className="tabular-nums">{count}{suffix}</span>;
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) { setTriggered(true); observer.unobserve(e.target); } }); }, { threshold: 0.3 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" ref={sectionRef} className="py-20 md:py-28" style={{ backgroundColor: '#333399' }}>
      <div className="content-max-width px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center lg:px-8" style={{ borderRight: index < stats.length - 1 ? '1px solid rgba(0, 153, 255, 0.2)' : 'none' }}>
              <p className="text-white font-times text-[48px] md:text-[64px] font-normal tracking-[-0.02em] leading-none mb-3">
                <CountUp target={stat.value} suffix={stat.suffix} triggered={triggered} />
              </p>
              <p className="font-roboto text-[12px] font-medium tracking-[0.1em] uppercase" style={{ color: '#0099FF' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
