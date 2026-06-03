import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight, FileSearch, Shield, TrendingUp, BarChart3 } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const missionsAudit = [
  { icon: FileSearch, title: 'Audit légal', desc: 'Examen des comptes selon les normes SYSCOHADA révisées, certification des états financiers et préparation de la liasse fiscale.' },
  { icon: Shield, title: 'Audit contractuel', desc: "Nous vous accompagnons pour optimiser la performance de votre organisation et sécuriser votre croissance à travers un audit approfondi de vos contrats et engagements." },
  { icon: TrendingUp, title: 'Audit du patrimoine', desc: "Nous vous accompagnons à prendre de bonnes décisions dans l'organisation de votre patrimoine personnel et professionnel." },
  { icon: BarChart3, title: 'Due diligence', desc: "Audit financier complet dans le cadre de fusions, acquisitions ou cessions d'entreprises, avec analyse des risques et rédaction de rapports détaillés." },
]

export default function Audit() {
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
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Audit</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="svc-animate flex items-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Audit contractuel et audit du patrimoine</span>
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Des audits rigoureux pour sécuriser votre <span style={{ color: '#333399' }}>croissance</span>
          </h2>
          <p className="svc-animate font-roboto text-[15px] leading-[1.8] mb-12 max-w-[700px]" style={{ color: '#333399' }}>
            Notre équipe d'auditeurs qualifiés intervient auprès des entreprises de tous secteurs pour garantir la fiabilité de leurs états financiers, optimiser leurs performances et sécuriser leur développement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missionsAudit.map((m) => {
              const Icon = m.icon
              return (
                <div key={m.title} className="svc-animate group p-8 border hover:bg-[#FAFAF8] transition-all duration-500" style={{ borderColor: 'rgba(51,51,153,0.1)' }}>
                  <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-times text-[20px] font-normal mb-3" style={{ color: '#333399' }}>{m.title}</h3>
                  <p className="text-gray-medium font-roboto text-[14px] leading-[1.7]">{m.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8 text-center">
          <h2 className="svc-animate text-white font-times text-[24px] md:text-[32px] font-normal leading-[1.2] mb-6">
            Besoin d'un audit pour votre organisation ?
          </h2>
          <Link to="/contact" className="svc-animate inline-flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 no-underline transition-all duration-300" style={{ backgroundColor: '#0099FF' }}>
            Nous contacter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
