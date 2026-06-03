import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Target, TrendingUp, Globe } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const missions = [
  {
    icon: Target,
    title: 'Accompagner les entreprises',
    desc: "Proposer des services de qualité pour accompagner les dirigeants de toute entreprise dans leur développement.",
  },
  {
    icon: TrendingUp,
    title: "Aide à la décision",
    desc: "Fournir les éléments d'aide à la décision permettant aux responsables d'atteindre leurs objectifs de performance.",
  },
  {
    icon: Globe,
    title: 'Contribution aux réformes',
    desc: "Apporter une contribution positive aux différentes réformes économiques et fiscales à travers des études sectorielles et la formation.",
  },
]

const values = [
  { title: 'Rigueur', desc: 'Méthodologies éprouvées et attention méticuleuse aux détails.' },
  { title: "Travail d'équipe", desc: 'Collaboration et partage des connaissances pour des solutions intégrées.' },
  { title: 'Harmonie', desc: 'Équilibre entre les besoins de nos clients, de nos collaborateurs et de la société.' },
  { title: "Respect de l'autre", desc: 'Écoute active, empathie et considération dans toutes nos interactions.' },
]

const teamMembers = [
  { name: 'Augustin EHUI', role: 'Associé gérant', image: assetPath('portrait-1.jpg') },
  { name: 'Boua Daniel Fabrice NIANZOU', role: 'Associé et formateur', image: assetPath('portrait-2.jpg') },
  { name: 'Georges KANGA', role: 'Logisticien', image: assetPath('portrait-4.jpg') },
  { name: 'Dr Hubert BARHANYWANWA', role: 'Coordonnateur national du projet Santé', image: assetPath('portrait-5.jpg') },
  { name: 'Somiah KOUADIO', role: 'Juriste chargée de la formation et des RH', image: assetPath('portrait-3.jpg') },
  { name: 'MARTIAL CHOHO', role: 'Assistant suivi-évaluation', image: assetPath('portrait-6.jpg') },
  { name: 'Triphène BEHI', role: 'Secrétaire comptable', image: assetPath('portrait-2.jpg') },
  { name: 'Dr Gildas KOPOIN', role: 'Coordonnateur du bureau de Séguéla', image: assetPath('portrait-4.jpg') },
  { name: 'Dr Serge MY', role: 'Coordonnateur du bureau de Man', image: assetPath('portrait-5.jpg') },
  { name: "Dr Stéphane KOFFI", role: "Coordonnateur du bureau d'Abengourou", image: assetPath('portrait-3.jpg') },
  { name: "Dr N'GORAN Marc Alain", role: 'Coordonnateur du bureau de Divo', image: assetPath('portrait-6.jpg') },
]

const references = [
  { name: "Côte d'Ivoire Lubrifiants", initials: 'CL', color: '#1a3a5c' },
  { name: 'Société Ivoirienne de Sécurité', initials: 'SIS', color: '#8b1a2b' },
  { name: 'Conseil Café-Cacao', initials: 'CCC', color: '#4a3520' },
  { name: 'Manutention Africaine', initials: 'MACI', color: '#2d5a3d' },
  { name: 'CNPS', initials: 'CN', color: '#0066b2' },
  { name: 'FDFP', initials: 'FD', color: '#4a1970' },
]

export default function About() {
  useEffect(() => {
    const elements = document.querySelectorAll('.about-animate')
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
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Enaudit SARL</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Nous connaître</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="about-animate flex items-center gap-4 mb-6">
                <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
                <span className="section-label">Le cabinet</span>
              </div>
              <h2 className="about-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
                Nés de l'expérience, guidés par l'excellence
              </h2>
              <p className="about-animate font-roboto text-[15px] leading-[1.8] mb-6" style={{ color: '#333399' }}>
                Fondé en 2014 par deux professionnels ivoiriens forts de vingt ans d'expérience, ENAUDIT accompagne les entreprises dans leur développement à travers la formation, l'audit, la comptabilité, le conseil et la gestion.
              </p>
              <p className="about-animate text-gray-medium font-roboto text-[15px] leading-[1.8]">
                Dans un contexte où les métiers évoluent rapidement - trésorerie, audit interne, contrôle de gestion - ENAUDIT s'est donné pour mission de former et d'accompagner les entreprises afin qu'elles tirent pleinement profit de la croissance économique africaine. Partenaire de l'Association Française des Trésoriers d'Entreprises, le cabinet organise régulièrement des formations à Abidjan avec des experts internationaux.
              </p>
            </div>
            <div className="about-animate">
              <img src={assetPath('professional-1.jpg')} alt="Équipe Enaudit" className="w-full aspect-[3/4] object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#FAFAF8' }}>
        <div className="content-max-width">
          <div className="about-animate flex items-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Notre histoire</span>
          </div>
          <h2 className="about-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-12" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Plus de 10 ans d'expertise au service des entreprises ivoiriennes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { year: '2014', title: 'Création', desc: "Fondation du cabinet ENAUDIT par deux professionnels ivoiriens, forts d'une vingtaine d'années d'expérience en cabinet d'audit et dans la distribution des hydrocarbures." },
              { year: '2015', title: 'Expansion', desc: 'Développement des domaines de compétence : formation, audit, comptabilité, gestion, suivi-évaluation de projets, conseil et gestion du patrimoine.' },
              { year: '2025', title: 'Excellence', desc: "Partenaire de l'Association Française des Trésoriers d'Entreprises, le cabinet rayonne à travers plusieurs bureaux régionaux et des formations animées par des experts internationaux." },
            ].map((item) => (
              <div key={item.year} className="about-animate">
                <span className="font-times text-[48px] font-normal leading-none" style={{ color: '#333399', opacity: 0.2 }}>{item.year}</span>
                <h3 className="font-times text-[20px] font-normal mt-3 mb-2" style={{ color: '#333399' }}>{item.title}</h3>
                <p className="text-gray-medium font-roboto text-[14px] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="about-animate flex items-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Nos missions</span>
          </div>
          <h2 className="about-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-12" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Trois missions fondamentales
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {missions.map((m) => {
              const Icon = m.icon
              return (
                <div key={m.title} className="about-animate group p-8 border hover:bg-[#FAFAF8] transition-all duration-500" style={{ borderColor: 'rgba(51,51,153,0.1)' }}>
                  <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: 'rgba(51,51,153,0.06)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#333399' }} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-times text-[18px] font-normal mb-3" style={{ color: '#333399' }}>{m.title}</h3>
                  <p className="text-gray-medium font-roboto text-[14px] leading-[1.7]">{m.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width">
          <div className="about-animate flex items-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
            <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Nos valeurs</span>
          </div>
          <h2 className="about-animate text-white font-times font-normal leading-[1.2] tracking-tight mb-12" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Les principes qui guident notre action
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ backgroundColor: 'rgba(0,153,255,0.15)' }}>
            {values.map((v, i) => (
              <div key={v.title} className="about-animate p-8" style={{ backgroundColor: '#333399' }}>
                <span className="font-roboto text-[14px] font-medium" style={{ color: '#0099FF' }}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-white font-times text-[20px] font-normal mt-2 mb-3">{v.title}</h3>
                <p className="font-roboto text-[14px] leading-[1.6]" style={{ color: 'rgba(255,255,255,0.6)' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="about-animate flex items-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Notre équipe</span>
          </div>
          <div className="about-animate flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <h2 className="text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Une équipe d'experts à votre service
            </h2>
            <p className="font-roboto text-[14px] leading-[1.7] max-w-[360px]" style={{ color: '#333399' }}>
              Experts-comptables, auditeurs, juristes, fiscalistes et gestionnaires qualifiés.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {teamMembers.map((m) => (
              <div key={m.name} className="about-animate group">
                <div className="relative overflow-hidden mb-4">
                  <img src={m.image} alt={m.name} className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{m.name}</h3>
                <p className="text-gray-medium font-roboto text-[13px] mt-0.5">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="text-center mb-14">
            <div className="about-animate flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
              <span className="section-label">Nos références formation 2024</span>
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            </div>
            <h2 className="about-animate text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
              Ils nous font confiance
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {references.map((ref) => (
              <div key={ref.initials} className="about-animate flex flex-col items-center gap-3 p-6 border text-center hover:bg-[#FAFAF8] transition-all" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: ref.color }}>
                  <span className="font-roboto text-[16px] font-bold text-white">{ref.initials}</span>
                </div>
                <span className="font-roboto text-[13px] font-medium" style={{ color: '#333399' }}>{ref.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
