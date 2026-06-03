import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight, Target, Users, LineChart } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const conseilAreas = [
  { icon: Target, title: 'Plan stratégique', desc: 'Étude et évaluation de votre plan stratégique de développement. Nous vous aidons à définir une vision claire, des objectifs atteignables et une feuille de route opérationnelle pour assurer la croissance durable de votre entreprise.' },
  { icon: Users, title: 'Organisation', desc: 'Optimisation de votre structure organisationnelle, définition des rôles et responsabilités, mise en place de processus efficaces et amélioration de la communication interne pour une performance accrue.' },
  { icon: LineChart, title: 'Management', desc: "Accompagnement de vos équipes de direction et de management dans la prise de décision, le pilotage de la performance, l'animation et la motivation des collaborateurs." },
]

export default function Conseils() {
  useEffect(() => {
    const elements = document.querySelectorAll('.svc-animate')
    elements.forEach((el) => {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      })
    })
  }, [])

  return (
    <>
      <section className="relative w-full pt-[70px]">
        <div className="relative w-full h-[350px] md:h-[450px]">
          <img src={assetPath('meeting.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Services</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Conseils</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="svc-animate flex items-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Plan stratégique, organisation et management</span>
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Des conseils personnalisés pour piloter votre <span style={{ color: '#333399' }}>réussite</span>
          </h2>
          <p className="svc-animate font-roboto text-[15px] leading-[1.8] mb-12 max-w-[700px]" style={{ color: '#333399' }}>
            Notre équipe de conseillers vous accompagne dans l'élaboration de vos stratégies de développement, l'optimisation de votre organisation et le renforcement de vos capacités de management.
          </p>

          <div className="space-y-0">
            {conseilAreas.map((c, i) => {
              const Icon = c.icon
              return (
                <div key={c.title} className="svc-animate group py-8 flex flex-col md:flex-row md:items-start gap-6" style={{ borderBottom: '1px solid rgba(51,51,153,0.08)', borderTop: i === 0 ? '1px solid rgba(51,51,153,0.08)' : 'none' }}>
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-6 h-6" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-times text-[22px] font-normal mb-3" style={{ color: '#333399' }}>{c.title}</h3>
                    <p className="text-gray-medium font-roboto text-[15px] leading-[1.8]">{c.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8 text-center">
          <h2 className="svc-animate text-white font-times text-[24px] md:text-[32px] font-normal leading-[1.2] mb-6">
            Vous souhaitez un accompagnement en conseil ?
          </h2>
          <Link to="/contact" className="svc-animate inline-flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 no-underline transition-all duration-300" style={{ backgroundColor: '#0099FF' }}>
            Nous contacter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
