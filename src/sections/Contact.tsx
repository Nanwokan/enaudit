import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const infoEls = section.querySelectorAll('.info-animate');
    const formEls = formRef.current?.querySelectorAll('.form-animate');
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
    tl.fromTo(infoEls, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' });
    if (formEls) { tl.fromTo(formEls, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' }, '-=0.4'); }
    return () => { tl.kill(); };
  }, []);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 3000); };

  return (
    <section id="contact" ref={sectionRef} className="bg-white">
      <div className="relative w-full h-[300px] md:h-[400px]">
        <img src="./professional-2.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51, 51, 153, 0.7) 0%, rgba(0, 0, 0, 0.3) 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-8">
          <h2 className="text-white font-times text-[32px] md:text-[42px] font-normal leading-[1.2]">Contactez-nous</h2>
        </div>
      </div>

      <div className="section-padding">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="info-animate flex items-center gap-4 mb-6">
                <div className="separator-line" />
                <span className="section-label">Nos coordonnées</span>
              </div>
              <p className="info-animate font-roboto text-[15px] leading-[1.7] mb-10" style={{ color: '#333399' }}>
                Pour toute demande d&apos;information ou prise de rendez-vous, notre équipe vous répondra dans les plus brefs délais.
              </p>

              <div className="space-y-6">
                {[
                  { icon: MapPin, label: 'Adresse', value: "04 BP 2561 Abidjan 04\nAbidjan, Côte d'Ivoire" },
                  { icon: Phone, label: 'Téléphone', value: '+225 27 22 4 67070' },
                  { icon: Mail, label: 'E-mail', value: 'enauditsarl@gmail.com' },
                ].map((info) => {
                  const Icon = info.icon;
                  return (
                    <div key={info.label} className="info-animate flex items-start gap-4">
                      <Icon className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#0099FF' }} strokeWidth={1.5} />
                      <div>
                        <p className="font-roboto text-[13px] font-medium tracking-[0.03em] uppercase mb-1" style={{ color: '#333399' }}>{info.label}</p>
                        <p className="text-gray-medium font-roboto text-[15px] leading-[1.5] whitespace-pre-line">{info.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <form ref={formRef} onSubmit={handleSubmit} className="bg-[#FAFAF8] p-8 md:p-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Nom complet *" required className="form-animate bg-white px-4 py-3.5 border outline-none transition-colors duration-200 font-roboto text-[14px]" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                  <input type="email" placeholder="Email *" required className="form-animate bg-white px-4 py-3.5 border outline-none transition-colors duration-200 font-roboto text-[14px]" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="tel" placeholder="Téléphone" className="form-animate bg-white px-4 py-3.5 border outline-none transition-colors duration-200 font-roboto text-[14px]" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                  <select className="form-animate bg-white px-4 py-3.5 border outline-none transition-colors duration-200 font-roboto text-[14px]" style={{ borderColor: '#e5e5e5' }} defaultValue="" onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'}>
                    <option value="" disabled>Sujet</option>
                    <option value="audit">Audit financier</option>
                    <option value="comptable">Expertise comptable</option>
                    <option value="gestion">Conseil en gestion</option>
                    <option value="fiscal">Assistance fiscale</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <textarea placeholder="Votre message *" rows={5} required className="form-animate w-full bg-white px-4 py-3.5 border outline-none transition-colors duration-200 font-roboto text-[14px] resize-none mb-6" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                <button type="submit" className="form-animate group flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 border-none cursor-pointer transition-all duration-300" style={{ backgroundColor: '#333399' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}>
                  {submitted ? 'Message envoyé' : (<>Envoyer le message <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" /></>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
