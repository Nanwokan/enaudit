import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useAppStore } from '@/store/useAppStore';

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const preloaderDone = useAppStore((s) => s.preloaderDone);
  const setPreloaderDone = useAppStore((s) => s.setPreloaderDone);

  useEffect(() => {
    if (preloaderDone) return;

    const container = containerRef.current;
    const counterEl = counterRef.current;
    const logoEl = logoRef.current;
    const barEl = barRef.current;
    if (!container || !counterEl || !logoEl || !barEl) return;

    const countObj = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(container, { opacity: 0, duration: 0.5, delay: 0.2,
          onComplete: () => { container.style.display = 'none'; setPreloaderDone(true); },
        });
      },
    });

    gsap.set(logoEl, { opacity: 0, scale: 0.9 });
    gsap.set(counterEl, { opacity: 0 });
    gsap.set(barEl, { scaleX: 0 });

    tl.to(counterEl, { opacity: 1, duration: 0.3 })
      .to(logoEl, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' }, '-=0.1')
      .to(barEl, { scaleX: 1, duration: 1.8, ease: 'power1.inOut' }, '<')
      .to(countObj, { val: 100, duration: 1.8, ease: 'power1.inOut', onUpdate: () => { counterEl.textContent = `${Math.round(countObj.val)}`; } }, '<')
      .to({}, { duration: 0.3 });

    return () => { tl.kill(); };
  }, [preloaderDone, setPreloaderDone]);

  if (preloaderDone) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center">
      <div ref={logoRef} className="flex items-center gap-4">
        <img src="./logo-officiel.png" alt="" className="h-[60px] md:h-[80px] w-auto" />
        <span className="font-bold text-[28px] md:text-[36px] tracking-[0.08em]" style={{ fontFamily: 'Arial, Helvetica, sans-serif', color: '#333399' }}>
          ENAUDIT
        </span>
      </div>
      <div className="mt-8 w-[140px] h-[2px] bg-gray-100 relative overflow-hidden">
        <div ref={barRef} className="absolute inset-y-0 left-0 origin-left" style={{ backgroundColor: '#0099FF', width: '100%' }} />
      </div>
      <p ref={counterRef} className="font-roboto text-[11px] tracking-[0.15em] uppercase mt-4" style={{ color: '#333399' }}>0</p>
    </div>
  );
}
