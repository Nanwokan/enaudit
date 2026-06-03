import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight, Stethoscope, BarChart3, BookOpen, Users } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const expertises = [
  { icon: Stethoscope, title: 'Évaluation de la qualité des soins', desc: "Audit des données quantitatives et certification des données issues des évaluations de la qualité des soins et des services fournis par les ETSA (établissements de santé). Conduite d'enquêtes de satisfaction client." },
  { icon: BarChart3, title: 'Management et suivi-évaluation', desc: "Management et suivi-évaluation des activités de santé. Recherche opérationnelle, capitalisation et documentation des bonnes pratiques dans le système de santé ivoirien." },
  { icon: BookOpen, title: 'Formation', desc: 'Renforcement des compétences en FBP de base, vérification communautaire, gestion financière, gestion des risques, gestion des tableaux de bord de matériels roulants, leadership, communication interpersonnelle et outils de gestion.' },
  { icon: Users, title: 'Financement basé sur la performance', desc: "Mise en oeuvre du FBP dans les districts sanitaires pilotes. Vérification des données, coaching des prestataires et gestion financière en référence au manuel de procédures du FBP." },
]

export default function Sante() {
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
          <img src={assetPath('professional-2.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Services</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Santé</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="svc-animate flex items-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Évaluation qualité, formation, suivi</span>
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Expertise dédiée au système de <span style={{ color: '#333399' }}>santé</span>
          </h2>
          <p className="svc-animate font-roboto text-[15px] leading-[1.8] mb-12 max-w-[700px]" style={{ color: '#333399' }}>
            L'amélioration de la qualité des soins et des services de santé offerts à la population demeure une préoccupation majeure du Ministère de la Santé. Le cabinet ENAUDIT dispose d'experts dont les compétences sont avérées dans ce domaine.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {expertises.map((e) => {
              const Icon = e.icon
              return (
                <div key={e.title} className="svc-animate group p-8 border hover:bg-[#FAFAF8] transition-all duration-500" style={{ borderColor: 'rgba(51,51,153,0.1)' }}>
                  <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-times text-[20px] font-normal mb-3" style={{ color: '#333399' }}>{e.title}</h3>
                  <p className="text-gray-medium font-roboto text-[14px] leading-[1.7]">{e.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#FAFAF8' }}>
        <div className="content-max-width">
          <div className="svc-animate flex items-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Expérience acquise</span>
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}>
            Notre expérience en financement basé sur la performance
          </h2>
          <div className="svc-animate bg-white p-8 md:p-10 border" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
            <p className="font-roboto text-[15px] leading-[1.8] text-gray-medium mb-6">
              Le financement basé sur la performance (FBP) a été identifié comme une stratégie efficace pour parvenir à la couverture sanitaire universelle. Il est mis en oeuvre depuis 2016 dans 21 districts sanitaires pilotes.
            </p>
            <p className="font-roboto text-[15px] leading-[1.8] text-gray-medium mb-6">
              Depuis janvier 2021, l'Agence de contractualisation et de vérification (ACV) ENAUDIT a mené un ensemble d'activités après avoir signé un contrat avec l'UCPS-BM et le Ministère du Budget et du Portefeuille de l'État. Ces activités ont été menées dans <strong style={{ color: '#333399' }}>10 régions réparties en quatre bureaux régionaux</strong> : Divo, Séguéla, Abengourou et Man.
            </p>
            <p className="font-roboto text-[15px] leading-[1.8] text-gray-medium">
              L'ACV a pour mission d'assurer la contractualisation, la vérification des données et le coaching des prestataires, ainsi que la gestion financière en se référant au manuel de procédures du FBP.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8 text-center">
          <h2 className="svc-animate text-white font-times text-[24px] md:text-[32px] font-normal leading-[1.2] mb-6">
            Vous souhaitez améliorer votre système de santé ?
          </h2>
          <Link to="/contact" className="svc-animate inline-flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 no-underline transition-all duration-300" style={{ backgroundColor: '#0099FF' }}>
            Nous contacter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
