import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { FileSearch, Briefcase, GraduationCap, ClipboardList, HeartPulse, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    num: '01',
    icon: FileSearch,
    title: 'Audit',
    desc: "Audit contractuel et audit du patrimoine. Nous vous accompagnons pour optimiser la performance de votre organisation, sécuriser votre croissance et prendre de bonnes décisions dans l'organisation de votre patrimoine.",
    subs: ['Audit contractuel', 'Audit du patrimoine'],
    link: '/services/audit',
  },
  {
    num: '02',
    icon: Briefcase,
    title: 'Conseils',
    desc: "Plan stratégique, organisation et management. Étude et évaluation de votre plan stratégique de développement, accompagnement en organisation et management.",
    subs: ['Plan stratégique', 'Organisation', 'Management'],
    link: '/services/conseils',
  },
  {
    num: '03',
    icon: GraduationCap,
    title: 'Formation',
    desc: 'Formations à la demande sur mesure pour vos équipes. 28 thèmes de formation personnalisés, animés par des experts métiers certifiés, pour garantir un retour sur investissement rapide et concret.',
    subs: ['28 thèmes', 'Présentiel et distanciel', 'Experts certifiés'],
    link: '/services/formation',
  },
  {
    num: '04',
    icon: ClipboardList,
    title: 'Gestion et évaluation de projets',
    desc: 'Études de faisabilité, gestion, suivi et évaluation ex ante, à mi-parcours et ex post. Accompagnement sur vos projets de développement sur financement de bailleurs nationaux et internationaux.',
    subs: ['Faisabilité', 'Passation de marché', 'Suivi-évaluation'],
    link: '/services/gestion-projets',
  },
  {
    num: '05',
    icon: HeartPulse,
    title: 'Santé',
    desc: 'Évaluation de la qualité des soins, formation, suivi-évaluation. Expertise en financement basé sur la performance (FBP), vérification communautaire et renforcement des compétences du personnel de santé.',
    subs: ['Évaluation qualité', 'FBP', 'Formation santé'],
    link: '/services/sante',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const elements = section.querySelectorAll('.service-animate')
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } })
    tl.fromTo(elements, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
    return () => { tl.kill() }
  }, [])

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-white">
      <div className="content-max-width">
        <div className="service-animate flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="separator-line" />
              <span className="section-label">Nos services</span>
            </div>
            <h2 className="text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)' }}>
              Cinq métiers au service de votre <span style={{ color: '#333399' }}>performance</span>
            </h2>
          </div>
          <p className="text-gray-medium font-roboto text-[14px] leading-[1.7] max-w-[380px]">
            Une gamme complète de services pour accompagner votre entreprise à chaque étape de son développement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: 'rgba(51, 51, 153, 0.1)' }}>
          {services.slice(0, 3).map((svc) => {
            const Icon = svc.icon
            return (
              <Link key={svc.num} to={svc.link} className="service-animate group bg-white p-8 md:p-10 hover:bg-[#FAFAF8] transition-all duration-500 no-underline block" style={{ opacity: 0 }}>
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <span className="font-roboto text-[48px] font-light leading-none" style={{ color: '#333399', opacity: 0.15 }}>{svc.num}</span>
                </div>
                <h3 className="font-times text-[22px] font-normal mb-3" style={{ color: '#333399' }}>{svc.title}</h3>
                <p className="text-gray-medium font-roboto text-[14px] leading-[1.7] mb-5">{svc.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {svc.subs.map((sub) => (
                    <span key={sub} className="font-roboto text-[11px] tracking-[0.05em] uppercase px-3 py-1 border" style={{ color: '#0099FF', borderColor: 'rgba(0,153,255,0.15)' }}>{sub}</span>
                  ))}
                </div>
                <span className="font-roboto text-[12px] font-medium tracking-[0.05em] uppercase opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2" style={{ color: '#0099FF' }}>
                  Voir le détail <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            )
          })}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px mt-px" style={{ backgroundColor: 'rgba(51, 51, 153, 0.1)' }}>
          {services.slice(3).map((svc) => {
            const Icon = svc.icon
            return (
              <Link key={svc.num} to={svc.link} className="service-animate group bg-white p-8 md:p-10 hover:bg-[#FAFAF8] transition-all duration-500 no-underline block" style={{ opacity: 0 }}>
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <span className="font-roboto text-[48px] font-light leading-none" style={{ color: '#333399', opacity: 0.15 }}>{svc.num}</span>
                </div>
                <h3 className="font-times text-[22px] font-normal mb-3" style={{ color: '#333399' }}>{svc.title}</h3>
                <p className="text-gray-medium font-roboto text-[14px] leading-[1.7] mb-5">{svc.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {svc.subs.map((sub) => (
                    <span key={sub} className="font-roboto text-[11px] tracking-[0.05em] uppercase px-3 py-1 border" style={{ color: '#0099FF', borderColor: 'rgba(0,153,255,0.15)' }}>{sub}</span>
                  ))}
                </div>
                <span className="font-roboto text-[12px] font-medium tracking-[0.05em] uppercase opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2" style={{ color: '#0099FF' }}>
                  Voir le détail <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
