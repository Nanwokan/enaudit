import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  { title: 'Rigueur', description: 'Méthodologies éprouvées et attention méticuleuse aux détails.' },
  { title: 'Intégrité', description: "Indépendance d'esprit et transparence dans toutes nos relations." },
  { title: 'Excellence', description: 'Les compétences les plus adaptées et les meilleures pratiques.' },
  { title: 'Confidentialité', description: 'Protection des informations au coeur de notre démarche éthique.' },
];

export default function VisionValues() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const elements = section.querySelectorAll('.vv-animate');
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
    tl.fromTo(elements, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="values" ref={sectionRef} className="section-padding" style={{ backgroundColor: '#333399' }}>
      <div className="content-max-width">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <div className="vv-animate flex items-center gap-4 mb-6">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Notre vision</span>
            </div>
            <h2 className="vv-animate text-white font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)' }}>
              Contribuer activement à la création de cabinets ouverts à l&apos;international
            </h2>
            <p className="vv-animate text-white font-times text-[17px] leading-[1.7] italic" style={{ opacity: 0.7 }}>
              &ldquo;À travers le renforcement des capacités des professionnels de la comptabilité et du conseil, nous formons les leaders de demain.&rdquo;
            </p>
          </div>

          <div className="vv-animate">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Nos valeurs</span>
            </div>
            <div className="space-y-0">
              {values.map((value, i) => (
                <div key={value.title} className="group py-6" style={{ borderBottom: '1px solid rgba(0, 153, 255, 0.15)', borderTop: i === 0 ? '1px solid rgba(0, 153, 255, 0.15)' : 'none' }}>
                  <div className="flex items-start gap-6">
                    <span className="font-roboto text-[14px] font-medium mt-1" style={{ color: '#0099FF' }}>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-white font-times text-[18px] font-normal mb-1">{value.title}</h3>
                      <p className="font-roboto text-[14px] leading-[1.6]" style={{ color: 'rgba(255,255,255,0.6)' }}>{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
