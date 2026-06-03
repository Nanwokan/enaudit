import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, Search, Handshake, Wallet, ClipboardCheck } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const activities = [
  { icon: Search, title: 'Études de faisabilité', desc: 'Analyse préalable de vos projets de développement pour évaluer leur viabilité technique, financière et économique avant lancement.' },
  { icon: Handshake, title: 'Assistance technique', desc: 'Accompagnement sur le terrain pour la mise en oeuvre de vos projets, coordination des équipes et suivi des indicateurs de performance.' },
  { icon: Wallet, title: 'Gestion financière', desc: 'Pilotage des budgets, suivi des dépenses, contrôle de la trésorerie et reporting financier pour garantir la bonne utilisation des ressources.' },
  { icon: ClipboardCheck, title: 'Passation de marché', desc: "Appui dans la préparation des dossiers d'appel d'offres, l'évaluation des soumissionnaires et l'attribution des marchés publics." },
  { icon: ClipboardList, title: 'Suivi et évaluation', desc: "Évaluation ex ante, à mi-parcours et ex post de vos projets. Mesure des résultats, analyse des écarts et recommandations d'amélioration." },
]

export default function GestionProjets() {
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
          <img src={assetPath('hero-building.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Services</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Gestion et évaluation de projets</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="svc-animate flex items-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Accompagnement projet</span>
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Nous vous accompagnons tout au long de vos <span style={{ color: '#333399' }}>projets</span>
          </h2>
          <p className="svc-animate font-roboto text-[15px] leading-[1.8] mb-12 max-w-[700px]" style={{ color: '#333399' }}>
            Enaudit SARL accompagne vos projets de développement économique financés par des bailleurs de fonds nationaux et internationaux, de la conception à l'évaluation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities.map((a) => {
              const Icon = a.icon
              return (
                <div key={a.title} className="svc-animate group p-8 border hover:bg-[#FAFAF8] transition-all duration-500" style={{ borderColor: 'rgba(51,51,153,0.1)' }}>
                  <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-times text-[20px] font-normal mb-3" style={{ color: '#333399' }}>{a.title}</h3>
                  <p className="text-gray-medium font-roboto text-[14px] leading-[1.7]">{a.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8 text-center">
          <h2 className="svc-animate text-white font-times text-[24px] md:text-[32px] font-normal leading-[1.2] mb-6">
            Vous avez un projet à développer ?
          </h2>
          <Link to="/contact" className="svc-animate inline-flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 no-underline transition-all duration-300" style={{ backgroundColor: '#0099FF' }}>
            Nous contacter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
