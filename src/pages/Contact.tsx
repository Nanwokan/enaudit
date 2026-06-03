import { useState, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.contact-animate')
    elements.forEach((el) => {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      })
    })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const contactInfo = [
    { icon: MapPin, label: 'Adresse', value: "04 BP 2561 Abidjan 04\nAbidjan, Côte d'Ivoire" },
    { icon: Phone, label: 'Téléphone', value: '+225 27 22 4 67070' },
    { icon: Mail, label: 'E-mail', value: 'enauditsarl@gmail.com' },
    { icon: Clock, label: 'Horaires', value: 'Lundi - Vendredi\n08h00 - 17h00' },
  ]

  return (
    <>
      <section className="relative w-full pt-[70px]">
        <div className="relative w-full h-[350px] md:h-[450px]">
          <img src={assetPath('professional-2.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Contact</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Nous contacter</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <div className="contact-animate flex items-center gap-4 mb-6">
                <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
                <span className="section-label">Nos coordonnées</span>
              </div>
              <h2 className="contact-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
                Prenez contact avec notre équipe
              </h2>
              <p className="contact-animate font-roboto text-[15px] leading-[1.7] mb-10" style={{ color: '#333399' }}>
                Pour toute demande d'information ou prise de rendez-vous, notre équipe vous répondra dans les plus brefs délais.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const Icon = info.icon
                  return (
                    <div key={info.label} className="contact-animate flex items-start gap-4">
                      <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                        <Icon className="w-4 h-4" style={{ color: '#333399' }} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="font-roboto text-[13px] font-medium tracking-[0.03em] uppercase mb-1" style={{ color: '#333399' }}>{info.label}</p>
                        <p className="text-gray-medium font-roboto text-[15px] leading-[1.5] whitespace-pre-line">{info.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="contact-animate mt-10 aspect-[16/9] w-full flex items-center justify-center border" style={{ backgroundColor: '#FAFAF8', borderColor: 'rgba(51,51,153,0.1)' }}>
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-2" style={{ color: '#333399', opacity: 0.3 }} />
                  <p className="font-roboto text-[13px]" style={{ color: '#999' }}>Abidjan, Côte d'Ivoire</p>
                  <p className="font-roboto text-[12px]" style={{ color: '#bbb' }}>04 BP 2561 Abidjan 04</p>
                </div>
              </div>
            </div>

            <div className="contact-animate">
              <form onSubmit={handleSubmit} className="bg-[#FAFAF8] p-8 md:p-10">
                <h3 className="font-times text-[20px] font-normal mb-6" style={{ color: '#333399' }}>Envoyez-nous un message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Nom complet *" required className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                  <input type="email" placeholder="Email *" required className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="tel" placeholder="Téléphone" className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                  <select className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px] text-gray-500" defaultValue="">
                    <option value="" disabled>Sujet</option>
                    <option value="audit">Audit financier</option>
                    <option value="comptable">Expertise comptable</option>
                    <option value="gestion">Conseil en gestion</option>
                    <option value="fiscal">Assistance fiscale</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <textarea placeholder="Votre message *" rows={6} required className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px] resize-none mb-6" />
                <button type="submit" className="w-full group flex items-center justify-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase py-4 border-none cursor-pointer transition-all duration-300" style={{ backgroundColor: '#333399' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}>
                  {submitted ? 'Message envoyé avec succès' : (<>Envoyer le message <Send className="w-4 h-4" /></>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8 text-center">
          <h2 className="contact-animate text-white font-times text-[24px] md:text-[32px] font-normal leading-[1.2] mb-4">
            Vous préférez nous appeler ?
          </h2>
          <p className="contact-animate font-roboto text-[28px] md:text-[36px] font-light" style={{ color: '#0099FF' }}>
            +225 27 22 4 67070
          </p>
        </div>
      </section>
    </>
  )
}
