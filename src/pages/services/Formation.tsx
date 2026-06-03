import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

const formations = [
  { n: 1, theme: 'Gestion des carrières et mobilité professionnelle : développer les compétences des salariés', duree: '5 jours', cible: 'DRH, responsables RH, managers' },
  { n: 2, theme: 'Analyse et clôture périodique des comptes', duree: '2 jours', cible: 'Comptables, responsables comptables, auditeurs' },
  { n: 3, theme: 'Contrôle de gestion et pilotage de la performance stratégique', duree: '4 jours', cible: 'Contrôleurs de gestion, DAF, managers' },
  { n: 4, theme: 'Le bon usage du courriel', duree: '1 jour', cible: 'Tous collaborateurs, assistants' },
  { n: 5, theme: "Améliorez le pilotage de vos équipes avec l'outil DISC", duree: '2 jours', cible: "Managers, chefs d'équipe, RH" },
  { n: 6, theme: 'Financements bancaires : bien les choisir et les négocier', duree: '1 jour', cible: "Chefs d'entreprise, DAF, trésoriers" },
  { n: 7, theme: 'Gestion électronique des documents et des archives', duree: '3 jours', cible: 'Archivistes, assistants de direction' },
  { n: 8, theme: 'Gestion, classement et archivage des courriers et documents professionnels', duree: '3 jours', cible: 'Assistants de direction, secrétaires' },
  { n: 9, theme: "La banque et l'environnement bancaire", duree: '2 jours', cible: 'Agents bancaires, chargés de clientèle' },
  { n: 10, theme: 'Le professionnalisme dans les relations de travail', duree: '1 jour', cible: 'Tous salariés, responsables RH' },
  { n: 11, theme: "Maîtrise de la fiscalité des entreprises en Côte d'Ivoire", duree: '2 jours', cible: 'Comptables, fiscalistes, DAF' },
  { n: 12, theme: 'Management des équipes : gestion du temps et des priorités', duree: '2 jours', cible: 'Managers, chefs de projet' },
  { n: 13, theme: "Structure des prix carburant-gaz GPL et gestion d'une station-service", duree: '2 jours', cible: 'Gérants de station, responsables réseau' },
  { n: 14, theme: 'Circuit de recouvrement des créances', duree: '3 jours', cible: 'Chargés de recouvrement, comptables clients' },
  { n: 15, theme: "Élaboration d'un budget de trésorerie", duree: '3 jours', cible: 'Trésoriers, comptables, DAF' },
  { n: 16, theme: "Gestion optimale des activités de l'assistant", duree: '3 jours', cible: 'Assistants de direction, secrétaires exécutifs' },
  { n: 17, theme: 'Gestion quotidienne et fondamentaux de trésorerie', duree: '3 jours', cible: 'Trésoriers, responsables financiers' },
  { n: 18, theme: "Initiation à la comptabilité générale et gestion financière d'une station-service", duree: '5 jours', cible: 'Nouveaux gestionnaires, assistants comptables' },
  { n: 19, theme: 'Planification et contrôle budgétaire', duree: '4 jours', cible: 'Contrôleurs de gestion, responsables budgétaires' },
  { n: 20, theme: 'Optimiser le recouvrement de ses créances', duree: '2 jours', cible: 'Agents de recouvrement, chefs comptables' },
  { n: 21, theme: "L'élaboration des structures de prix du carburant et du gaz", duree: '3 jours', cible: 'Gérants de station-service, responsables commerciaux' },
  { n: 22, theme: 'Améliorez vos compétences commerciales terrain', duree: '3 jours', cible: 'Commerciaux, agents de terrain, chefs de zone' },
  { n: 23, theme: 'Management des équipes : animer et motiver vos équipes', duree: '1 jour', cible: "Managers, chefs d'équipe" },
  { n: 24, theme: 'Les outils de management', duree: '2 jours', cible: 'Cadres en prise de poste, managers intermédiaires' },
  { n: 25, theme: 'Développer son efficacité personnelle et professionnelle', duree: '2 jours', cible: 'Tous salariés, jeunes cadres, assistants' },
  { n: 26, theme: 'Accueil et secrétariat', duree: '1 jour', cible: "Agents d'accueil, secrétaires, hôtesses" },
  { n: 27, theme: 'Ressources humaines', duree: '2 jours', cible: 'DRH, responsables RH, chargés du personnel' },
  { n: 28, theme: "Gestion des données dans le système d'information sanitaire de routine", duree: '3 jours', cible: 'Agents de santé, statisticiens de la santé' },
]

const references = [
  { name: "Côte d'Ivoire Lubrifiants", initials: 'CL', color: '#1a3a5c' },
  { name: 'Société Ivoirienne de Sécurité', initials: 'SIS', color: '#8b1a2b' },
  { name: 'Conseil Café-Cacao', initials: 'CCC', color: '#4a3520' },
  { name: 'Manutention Africaine', initials: 'MACI', color: '#2d5a3d' },
  { name: 'CNPS', initials: 'CN', color: '#0066b2' },
  { name: 'FDFP', initials: 'FD', color: '#4a1970' },
]

export default function Formation() {
  const [formOpen, setFormOpen] = useState(false)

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
          <img src={assetPath('professional-1.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Services</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Formation</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="svc-animate flex items-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Formation à la demande</span>
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Des solutions sur mesure pour vos <span style={{ color: '#333399' }}>équipes</span>
          </h2>
          <p className="svc-animate font-roboto text-[15px] leading-[1.8] mb-10 max-w-[700px]" style={{ color: '#333399' }}>
            Parce que chaque organisation est unique, vos besoins en formation doivent l'être aussi. Notre offre de formations à la demande vous permet de choisir des thématiques spécifiques, adaptées à votre secteur d'activité, au niveau de vos équipes et à vos enjeux du moment.
          </p>

          <div className="svc-animate grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {[
              'Formations 100% personnalisables',
              'Modalités flexibles (présentiel, distanciel, hybride)',
              'Supports adaptés à votre secteur',
              'Formateurs certifiés et expérimentés',
            ].map((av) => (
              <div key={av} className="flex items-start gap-3 p-4 border" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#0099FF' }} />
                <span className="font-roboto text-[14px] text-black">{av}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#FAFAF8' }}>
        <div className="content-max-width">
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-10" style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}>
            28 thèmes de formation à la demande
          </h2>

          <div className="svc-animate bg-white border overflow-hidden" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 font-roboto text-[11px] font-medium tracking-[0.08em] uppercase" style={{ color: '#0099FF', backgroundColor: 'rgba(0,153,255,0.04)', borderBottom: '1px solid rgba(51,51,153,0.08)' }}>
              <span className="col-span-1">N&deg;</span>
              <span className="col-span-6">Thème</span>
              <span className="col-span-2">Durée</span>
              <span className="col-span-3">Cible</span>
            </div>
            {formations.slice(0, 8).map((f) => (
              <div key={f.n} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 font-roboto text-[14px]" style={{ borderBottom: '1px solid rgba(51,51,153,0.06)' }}>
                <span className="md:col-span-1 font-medium" style={{ color: '#0099FF' }}>{f.n}</span>
                <span className="md:col-span-6 text-black leading-[1.5]">{f.theme}</span>
                <span className="md:col-span-2 text-gray-medium text-[13px]">{f.duree}</span>
                <span className="md:col-span-3 text-gray-medium text-[13px]">{f.cible}</span>
              </div>
            ))}
            <div className={`overflow-hidden transition-all duration-500 ${formOpen ? 'max-h-[2000px]' : 'max-h-0'}`}>
              {formations.slice(8).map((f) => (
                <div key={f.n} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-6 py-4 font-roboto text-[14px]" style={{ borderBottom: '1px solid rgba(51,51,153,0.06)' }}>
                  <span className="md:col-span-1 font-medium" style={{ color: '#0099FF' }}>{f.n}</span>
                  <span className="md:col-span-6 text-black leading-[1.5]">{f.theme}</span>
                  <span className="md:col-span-2 text-gray-medium text-[13px]">{f.duree}</span>
                  <span className="md:col-span-3 text-gray-medium text-[13px]">{f.cible}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setFormOpen(!formOpen)} className="w-full py-4 flex items-center justify-center gap-2 font-roboto text-[13px] font-medium tracking-[0.05em] uppercase bg-transparent border-none cursor-pointer transition-colors hover:bg-[rgba(0,153,255,0.04)]" style={{ color: '#333399', borderTop: '1px solid rgba(51,51,153,0.08)' }}>
              {formOpen ? (<>Voir moins <ChevronUp className="w-4 h-4" /></>) : (<>Voir les 20 autres thèmes <ChevronDown className="w-4 h-4" /></>)}
            </button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width text-center">
          <div className="svc-animate flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Nos références 2024</span>
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
          </div>
          <h2 className="svc-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-12" style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}>
            Ils nous font confiance
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {references.map((ref) => (
              <div key={ref.initials} className="svc-animate flex flex-col items-center gap-3 p-6 border hover:bg-[#FAFAF8] transition-all" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: ref.color }}>
                  <span className="font-roboto text-[16px] font-bold text-white">{ref.initials}</span>
                </div>
                <span className="font-roboto text-[12px] font-medium leading-[1.4]" style={{ color: '#333399' }}>{ref.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: '#333399' }}>
        <div className="content-max-width px-6 lg:px-8 text-center">
          <h2 className="svc-animate text-white font-times text-[24px] md:text-[32px] font-normal leading-[1.2] mb-6">
            Vous souhaitez organiser une formation ?
          </h2>
          <Link to="/contact" className="svc-animate inline-flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 no-underline transition-all duration-300" style={{ backgroundColor: '#0099FF' }}>
            Nous contacter <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
