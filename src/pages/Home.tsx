import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import { assetPath } from '@/lib/assets'
import About from '@/sections/About'
import Services from '@/sections/Services'
import Stats from '@/sections/Stats'
import Team from '@/sections/Team'
import Testimonials from '@/sections/Testimonials'
import Clients from '@/sections/Clients'
import TransactionSlider from '@/sections/TransactionSlider'

export default function Home() {
  const heroTitle = useRef<HTMLHeadingElement>(null)
  const heroSubtitle = useRef<HTMLParagraphElement>(null)
  const heroCta = useRef<HTMLDivElement>(null)
  const accentBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo(heroTitle.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' })
      .fromTo(heroSubtitle.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo(heroCta.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo(accentBarRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    return () => { tl.kill() }
  }, [])

  return (
    <>
      <section className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={assetPath('hero-building.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.35) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)' }} />
        </div>
        <div className="absolute bottom-0 left-0 z-[2] w-full md:w-[55%] lg:w-[48%]">
          <div ref={accentBarRef} className="w-full h-1 origin-left" style={{ backgroundColor: '#0099FF' }} />
          <div className="bg-white/95 backdrop-blur-sm p-8 md:p-12 lg:p-20">
            <h1 ref={heroTitle} className="text-black font-times font-normal leading-[1.15] tracking-tight mb-6" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              Notre expertise pour vous aider à améliorer vos résultats.
            </h1>
            <p ref={heroSubtitle} className="font-roboto text-[15px] leading-[1.7] mb-8 max-w-[440px]" style={{ color: '#333399' }}>
              Nos équipes de spécialistes du conseil financier présentes sur le terrain apportent une vision unique à travers des services de premier plan.
            </p>
            <div ref={heroCta} className="flex items-center gap-6">
              <Link to="/nous-connaitre" className="group flex items-center gap-3 font-roboto text-[13px] font-medium tracking-[0.05em] uppercase no-underline transition-all" style={{ color: '#333399' }}>
                En savoir plus <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 z-[3] hidden md:flex flex-col items-center gap-3">
          <span className="font-roboto text-[10px] tracking-[0.2em] uppercase" style={{ writingMode: 'vertical-lr', color: '#0099FF', transform: 'rotate(180deg)' }}>
            DÉFILER
          </span>
          <div className="w-px h-16" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
        </div>
      </section>

      <About />
      <Services />
      <Stats />
      <Team />
      <Testimonials />
      <Clients />
      <TransactionSlider />

      <section id="contact" className="bg-white">
        <div className="relative w-full h-[300px] md:h-[400px]">
          <img src={assetPath('professional-2.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-8">
            <h2 className="text-white font-times text-[32px] md:text-[42px] font-normal leading-[1.2]">Contactez-nous</h2>
          </div>
        </div>
        <div className="section-padding">
          <div className="content-max-width">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="separator-line" />
                  <span className="section-label">Nos coordonnées</span>
                </div>
                <h2 className="text-black font-times font-normal leading-[1.2] tracking-tight mb-6" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
                  Parlons de votre <span style={{ color: '#333399' }}>projet</span>
                </h2>
                <p className="font-roboto text-[15px] leading-[1.7] mb-10" style={{ color: '#333399' }}>
                  Pour toute demande d&apos;information ou prise de rendez-vous, notre équipe vous répondra dans les plus brefs délais.
                </p>
                <div className="space-y-5">
                  {[
                    { icon: 'map', label: 'Adresse', value: '04 BP 2561 Abidjan 04\nAbidjan, Côte d\'Ivoire' },
                    { icon: 'phone', label: 'Téléphone', value: '+225 27 22 4 67070' },
                    { icon: 'mail', label: 'E-mail', value: 'enauditsarl@gmail.com' },
                  ].map((info) => (
                    <div key={info.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-xs" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                        <span style={{ color: '#0099FF', fontSize: '14px' }}>&#9679;</span>
                      </div>
                      <div>
                        <p className="font-roboto text-[13px] font-medium tracking-[0.03em] uppercase mb-0.5" style={{ color: '#333399' }}>{info.label}</p>
                        <p className="text-gray-medium font-roboto text-[15px] leading-[1.5] whitespace-pre-line">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-3 font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-6 py-3.5 no-underline transition-all text-white"
                    style={{ backgroundColor: '#333399' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}
                  >
                    Page de contact complète <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <form
                  className="bg-[#FAFAF8] rounded-2xl p-8 md:p-10 shadow-card border"
                  style={{ borderColor: 'rgba(51,51,153,0.06)' }}
                  onSubmit={(e) => {
                    e.preventDefault()
                    alert('Message envoyé ! Nous vous contacterons bientôt.')
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="Nom complet *" required className="bg-white rounded-lg px-4 py-3.5 border outline-none transition-colors font-roboto text-[15px] placeholder:text-gray-medium/60" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                    <input type="email" placeholder="Adresse email *" required className="bg-white rounded-lg px-4 py-3.5 border outline-none transition-colors font-roboto text-[15px] placeholder:text-gray-medium/60" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <input type="tel" placeholder="Téléphone" className="bg-white rounded-lg px-4 py-3.5 border outline-none transition-colors font-roboto text-[15px] placeholder:text-gray-medium/60" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                    <select className="bg-white rounded-lg px-4 py-3.5 border outline-none transition-colors font-roboto text-[15px]" style={{ borderColor: '#e5e5e5' }} defaultValue="" onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'}>
                      <option value="" disabled>Sujet de votre demande</option>
                      <option value="audit">Audit financier</option>
                      <option value="comptable">Expertise comptable</option>
                      <option value="gestion">Conseil en gestion</option>
                      <option value="fiscal">Assistance fiscale</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  <textarea placeholder="Message *" rows={5} required className="w-full bg-white rounded-lg px-4 py-3.5 border outline-none transition-colors font-roboto text-[15px] placeholder:text-gray-medium/60 resize-none mb-6" style={{ borderColor: '#e5e5e5' }} onFocus={(e) => e.currentTarget.style.borderColor = '#0099FF'} onBlur={(e) => e.currentTarget.style.borderColor = '#e5e5e5'} />
                  <button type="submit" className="w-full font-roboto text-[14px] font-medium tracking-[0.05em] py-4 rounded-lg text-white border-none cursor-pointer transition-all duration-300" style={{ backgroundColor: '#333399' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}>
                    Envoyer le message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
