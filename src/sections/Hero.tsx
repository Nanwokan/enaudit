import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (id: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);
  const accentBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    tl.fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' })
      .fromTo(subtitleRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo(accentBarRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .fromTo(scrollLineRef.current, { opacity: 0 }, { opacity: 1, duration: 1 }, '-=0.3');
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="hero" className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="./hero-building.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.3) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)' }} />
      </div>

      <div className="absolute bottom-0 left-0 z-[2] w-full md:w-[55%] lg:w-[48%]">
        <div ref={accentBarRef} className="w-full h-1 origin-left" style={{ backgroundColor: '#0099FF' }} />
        <div className="bg-white/95 backdrop-blur-sm p-8 md:p-12 lg:p-16">
          <h1 ref={titleRef} className="text-black font-times font-normal leading-[1.15] tracking-tight mb-6" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            L&apos;un des cabinets d&apos;audit et d&apos;expertise comptable de référence en Côte d&apos;Ivoire
          </h1>
          <p ref={subtitleRef} className="font-roboto text-[15px] leading-[1.7] mb-8 max-w-[440px]" style={{ color: '#333399' }}>
            Nos équipes de spécialistes du conseil financier présentes sur le terrain apportent une vision unique à travers des services de premier plan.
          </p>
          <div ref={ctaRef} className="flex items-center gap-6">
            <button onClick={() => onNavigate('services')} className="group flex items-center gap-3 font-roboto text-[13px] font-medium tracking-[0.05em] uppercase bg-transparent border-none cursor-pointer transition-all duration-300" style={{ color: '#333399' }}>
              En savoir plus
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      <div ref={scrollLineRef} className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 z-[3] hidden md:flex flex-col items-center gap-3">
        <span className="font-roboto text-[10px] tracking-[0.2em] uppercase" style={{ writingMode: 'vertical-lr', color: '#0099FF', transform: 'rotate(180deg)' }}>
          DÉFILER
        </span>
        <div className="w-px h-16" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
      </div>
    </section>
  );
}
