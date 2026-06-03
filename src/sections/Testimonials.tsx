import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { quote: 'Grâce à Enaudit SARL, nous avons pu structurer notre fiscalité et sécuriser nos pratiques comptables. Leur professionnalisme et leur réactivité font toute la différence.', author: 'Marie K.', role: 'Directrice administrative, PME Abidjan' },
  { quote: "Un accompagnement sur mesure dans le cadre de notre audit annuel. L'équipe d'Enaudit a fait preuve d'une grande rigueur et d'une excellente compréhension de nos enjeux.", author: 'Jean T.', role: 'CFO, groupe industriel' },
  { quote: 'Nous collaborons avec Enaudit depuis plusieurs années. Leur expertise technique et leur indépendance sont des atouts majeurs pour nos financeurs.', author: 'Aicha D.', role: 'Coordinatrice programme, ONG internationale' },
  { quote: 'Le cabinet nous a accompagnés dans la mise en place de nos procédures de contrôle interne. Leur approche pragmatique a été déterminante.', author: 'Koffi B.', role: 'DG, startup technologique' },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const goTo = useCallback((index: number) => {
    if (index === active) return;
    const el = textRef.current;
    if (el) {
      gsap.to(el, { opacity: 0, y: 10, duration: 0.2, ease: 'power2.in', onComplete: () => {
        setActive(index);
        gsap.fromTo(el, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' });
      }});
    } else { setActive(index); }
  }, [active]);

  const next = useCallback(() => goTo((active + 1) % testimonials.length), [active, goTo]);
  const prev = useCallback(() => goTo((active - 1 + testimonials.length) % testimonials.length), [active, goTo]);

  useEffect(() => {
    const interval = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 7000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) {
      gsap.fromTo(section.querySelector('.test-content'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' });
      observer.unobserve(e.target);
    }}); }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const current = testimonials[active];

  return (
    <section id="testimonials" ref={sectionRef} className="section-padding bg-[#FAFAF8]">
      <div className="content-max-width test-content" style={{ opacity: 0 }}>
        <div className="flex items-center gap-4 mb-12">
          <div className="separator-line" />
          <span className="section-label">Témoignages</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <img src="./professional-1.jpg" alt="Professionnel Enaudit" className="w-full aspect-[3/4] object-cover" />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p ref={textRef} className="text-black font-times text-[22px] md:text-[26px] leading-[1.6] mb-10">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{current.author}</p>
                <p className="text-gray-medium font-roboto text-[13px] mt-0.5">{current.role}</p>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={prev} className="w-10 h-10 border flex items-center justify-center transition-all duration-300 bg-transparent cursor-pointer"
                  style={{ borderColor: 'rgba(51, 51, 153, 0.2)', color: '#333399' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#333399'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#333399'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#333399'; e.currentTarget.style.borderColor = 'rgba(51, 51, 153, 0.2)'; }}>
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-roboto text-[13px] tabular-nums w-12 text-center" style={{ color: '#333399' }}>
                  {active + 1} / {testimonials.length}
                </span>
                <button onClick={next} className="w-10 h-10 border flex items-center justify-center transition-all duration-300 bg-transparent cursor-pointer"
                  style={{ borderColor: 'rgba(51, 51, 153, 0.2)', color: '#333399' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#333399'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#333399'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#333399'; e.currentTarget.style.borderColor = 'rgba(51, 51, 153, 0.2)'; }}>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
