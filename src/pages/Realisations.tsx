import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, Building2, GraduationCap, Truck, HeartPulse } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'Formations sur mesure pour entreprises privées et paraétatiques',
    client: "Côte d'Ivoire Lubrifiants, SIS, Conseil Café-Cacao, MACI, CNPS",
    sector: 'Privé et paraétatique',
    year: '2024',
    location: 'Abidjan, Bouaké, San Pedro',
    desc: 'Formations sur mesure et audits pour renforcer la capacité de gestion financière, de trésorerie et de contrôle des opérations.',
    detail: 'Diagnostic organisationnel, formation en trésorerie, recouvrement et comptabilité, mise en place de procédures et de tableaux de bord. Les clients ont amélioré leur suivi budgétaire, réduit les risques de fraude et renforcé leur autonomie dans la prise de décision financière.',
    icon: Building2,
    tags: ['Formation', 'Audit', 'Gestion'],
  },
  {
    id: 2,
    title: 'Formations inter-entreprises TPE - FDFP',
    client: 'Fonds de Développement de la Formation Professionnelle (FDFP)',
    sector: 'TPE et entrepreneuriat',
    year: '2024',
    location: 'Séguéla, Tabou, Man, Guiglo, Sinfra, Cocody',
    desc: 'Plus de 680 TPE formées dans 6 localités sur les fondamentaux de la gestion d’entreprise.',
    detail: 'Conception et animation des modules de formation en gestion d’entreprise, évaluation des bénéficiaires, suivi post-formation. Amélioration directe des pratiques de gestion, développement de stratégies commerciales et plus grande autonomie des dirigeants.',
    icon: GraduationCap,
    tags: ['FDFP', 'TPE', 'Management'],
  },
  {
    id: 3,
    title: 'Approvisionnement, achat et gestion des stocks',
    client: 'FDFP',
    sector: 'TPE en cours',
    year: '2024-2025',
    location: 'Duékoué, Guézon, Lokossou, Guéhiébly',
    desc: "Renforcement des capacités de 50 dirigeants de TPE dans la gestion courante et l'approvisionnement.",
    detail: 'Mise en oeuvre terrain, formation et suivi personnalisé, capitalisation des données de formation. Ce projet pilote vise à favoriser la formalisation et la pérennisation des petites activités économiques dans une zone en reconstruction.',
    icon: Truck,
    tags: ['FDFP', 'Gestion', 'Stocks'],
  },
  {
    id: 4,
    title: 'Financement basé sur la performance (FBP) - Santé',
    client: 'UCPS-BM / Ministère du Budget',
    sector: 'Santé publique',
    year: '2021-2025',
    location: '10 régions - 4 bureaux (Divo, Séguéla, Abengourou, Man)',
    desc: 'Vérification, contractualisation et coaching des prestataires de santé dans le cadre du FBP.',
    detail: "L'Agence de contractualisation et de vérification (ACV) ENAUDIT mène un ensemble d'activités de vérification des données, de coaching des prestataires et de gestion financière selon le manuel de procédures du FBP, dans 10 régions réparties en quatre bureaux régionaux.",
    icon: HeartPulse,
    tags: ['FBP', 'Santé', 'Vérification'],
  },
]

const clientRefs = [
  { name: "Côte d'Ivoire Lubrifiants", initials: 'CL', color: '#1a3a5c' },
  { name: 'Société Ivoirienne de Sécurité', initials: 'SIS', color: '#8b1a2b' },
  { name: 'Conseil Café-Cacao', initials: 'CCC', color: '#4a3520' },
  { name: 'Manutention Africaine', initials: 'MACI', color: '#2d5a3d' },
  { name: 'CNPS', initials: 'CN', color: '#0066b2' },
  { name: 'FDFP', initials: 'FD', color: '#4a1970' },
]

export default function Realisations() {
  const countRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = document.querySelectorAll('.real-animate')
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
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Références</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Nos réalisations</h1>
          </div>
        </div>
      </section>

      <section ref={countRef} className="py-20 md:py-24" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0">
            {[
              { num: '200+', label: 'Missions' },
              { num: '680+', label: 'TPE formées' },
              { num: '10', label: 'Régions santé' },
              { num: '15+', label: 'Années' },
            ].map((s, i) => (
              <div key={s.label} className="text-center lg:px-8 real-animate" style={{ borderRight: i < 3 ? '1px solid rgba(0,153,255,0.2)' : 'none' }}>
                <p className="text-white font-times text-[48px] md:text-[56px] font-normal leading-none mb-3">{s.num}</p>
                <p className="font-roboto text-[12px] font-medium tracking-[0.1em] uppercase" style={{ color: '#0099FF' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="real-animate flex items-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Projets marquants</span>
          </div>
          <h2 className="real-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-14" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Nos projets de <span style={{ color: '#333399' }}>référence</span>
          </h2>

          <div className="space-y-0">
            {projects.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={p.id} className="real-animate group py-8" style={{ borderBottom: '1px solid rgba(51,51,153,0.08)', borderTop: i === 0 ? '1px solid rgba(51,51,153,0.08)' : 'none' }}>
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="w-12 h-12 flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                      <Icon className="w-6 h-6" style={{ color: '#333399' }} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="font-times text-[20px] font-normal" style={{ color: '#333399' }}>{p.title}</h3>
                        <span className="font-roboto text-[11px] font-medium tracking-[0.05em] uppercase px-2.5 py-0.5" style={{ color: '#0099FF', backgroundColor: 'rgba(0,153,255,0.08)' }}>{p.sector}</span>
                      </div>
                      <p className="font-roboto text-[13px] mb-3" style={{ color: '#666' }}>{p.client} &middot; {p.location} &middot; {p.year}</p>
                      <p className="text-gray-medium font-roboto text-[14px] leading-[1.7] mb-4">{p.desc}</p>
                      <p className="text-gray-medium font-roboto text-[14px] leading-[1.7] mb-4 pl-4" style={{ borderLeft: '2px solid rgba(0,153,255,0.3)' }}>{p.detail}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span key={tag} className="font-roboto text-[11px] tracking-[0.03em] uppercase px-3 py-1 border" style={{ color: '#0099FF', borderColor: 'rgba(0,153,255,0.15)' }}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 hidden md:block" style={{ color: '#0099FF', opacity: 0.4 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#FAFAF8' }}>
        <div className="content-max-width">
          <div className="text-center mb-14">
            <div className="real-animate flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
              <span className="section-label">Références 2024</span>
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            </div>
            <h2 className="real-animate text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Ils nous accordent leur confiance
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {clientRefs.map((ref) => (
              <div key={ref.initials} className="real-animate flex flex-col items-center gap-3 p-6 bg-white border text-center hover:shadow-sm transition-all" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: ref.color }}>
                  <span className="font-roboto text-[16px] font-bold text-white">{ref.initials}</span>
                </div>
                <span className="font-roboto text-[12px] font-medium leading-[1.4]" style={{ color: '#333399' }}>{ref.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
