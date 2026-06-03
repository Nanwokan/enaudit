import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Clock, Send, X, Briefcase, GraduationCap, Award, ChevronRight, Paperclip } from 'lucide-react'
import useScrollLock from '../hooks/useScrollLock'
import { assetPath } from '@/lib/assets'

gsap.registerPlugin(ScrollTrigger)

interface JobOffer {
  id: number
  title: string
  type: string
  location: string
  desc: string
  detail: string
  requirements: string[]
  missions: string[]
  profile: string
}

const offres: JobOffer[] = [
  {
    id: 1,
    title: 'Auditeur senior',
    type: 'CDI',
    location: 'Abidjan',
    desc: "Nous recherchons un auditeur senior pour conduire des missions d'audit légal et contractuel auprès de nos clients PME et grandes entreprises.",
    detail: "Vous serez en charge de la conduite d'audits légaux et contractuels auprès d'une clientèle diversifiée (PME, grandes entreprises, ONG). Vous participerez à la revue des procédures de contrôle interne, à la certification des comptes et à l'accompagnement des clients dans la préparation de la liasse fiscale.",
    requirements: ["3 à 5 ans d'expérience en audit", 'Formation comptable (DEC, DSCG)', 'Autonomie et rigueur', 'Maîtrise des normes SYSCOHADA'],
    missions: ["Conduite d'audits légaux et contractuels", 'Revue des procédures de contrôle interne', 'Certification des états financiers', 'Accompagnement clients fiscal'],
    profile: "Vous êtes diplômé d'une formation comptable (DEC, DSCG ou équivalent) avec 3 à 5 ans d'expérience en cabinet d'audit. Vous faites preuve d'autonomie, de rigueur et avez le sens du relationnel.",
  },
  {
    id: 2,
    title: 'Expert-comptable',
    type: 'CDI',
    location: 'Abidjan',
    desc: 'Enaudit SARL recrute un expert-comptable pour gérer un portefeuille clients en tenue comptable, états financiers et déclarations fiscales.',
    detail: "Vous gérerez un portefeuille clients en tenue comptable mensuelle, établissement des états financiers, déclarations fiscales et accompagnement au bilan annuel. Vous serez le référent technique pour vos clients.",
    requirements: ["Titre d'expert-comptable ou équivalent", "5 ans d'expérience ou plus", 'Maîtrise des normes OHADA', 'Gestion de portefeuille clients'],
    missions: ['Tenue comptable mensuelle', 'Établissement des états financiers', 'Déclarations fiscales (TVA, IR, IS)', 'Accompagnement au bilan annuel'],
    profile: "Expert-comptable diplômé avec au moins 5 ans d'expérience en cabinet. Vous avez une solide maîtrise des normes OHADA et appréciez le conseil auprès des clients.",
  },
  {
    id: 3,
    title: 'Consultant en gestion',
    type: 'CDI',
    location: 'Abidjan',
    desc: 'Nous cherchons un consultant en gestion pour accompagner nos clients dans la mise en place de business plans et de procédures internes.',
    detail: "Vous accompagnerez nos clients dans leurs projets de développement : business plans, mise en place de procédures internes, élaboration de budgets et organisation de la structure. Vous participerez également aux missions de formation.",
    requirements: ['Expérience en conseil en gestion', 'Bon relationnel', 'Maîtrise des outils de gestion', "Esprit d'analyse"],
    missions: ['Montage de business plans', 'Mise en place de procédures internes', 'Élaboration de budgets', 'Animation de formations'],
    profile: "Vous avez une première expérience en conseil en gestion ou en organisation. Vous avez un bon relationnel et maîtrisez les outils de gestion modernes.",
  },
  {
    id: 4,
    title: 'Stagiaire en audit',
    type: 'Stage',
    location: 'Abidjan',
    desc: "Opportunité de stage pour étudiant en comptabilité souhaitant découvrir le métier d'auditeur au sein d'un cabinet dynamique.",
    detail: "Vous participerez activement aux missions d'audit sous la supervision d'un auditeur senior. Vous assisterez dans la préparation des dossiers, la revue des pièces comptables et la rédaction des rapports.",
    requirements: ['Niveau Bac+3 minimum', "Curiosité et envie d'apprendre", 'Disponibilité 6 mois', 'En cours de formation comptable'],
    missions: ["Participation aux missions d'audit", 'Préparation des dossiers clients', 'Revue des pièces comptables', "Rédaction des rapports d'audit"],
    profile: "Étudiant en comptabilité (Bac+3 minimum) avec une grande curiosité pour le métier d'auditeur. Disponible pour un stage de 6 mois.",
  },
]

export default function Carriere() {
  const [submitted, setSubmitted] = useState(false)
  const [spontSubmitted, setSpontSubmitted] = useState(false)
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null)
  const [applyJob, setApplyJob] = useState<JobOffer | null>(null)

  const modalRef = useRef<HTMLDivElement>(null)
  const modalContentRef = useRef<HTMLDivElement>(null)
  const applyModalRef = useRef<HTMLDivElement>(null)
  const applyModalContentRef = useRef<HTMLDivElement>(null)

  useScrollLock(!!selectedJob || !!applyJob)

  useEffect(() => {
    const elements = document.querySelectorAll('.car-animate')
    elements.forEach((el) => {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      })
    })
  }, [])

  useEffect(() => {
    if (selectedJob && modalRef.current && modalContentRef.current) {
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      gsap.fromTo(modalContentRef.current, { y: 40, scale: 0.95, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 })
    }
  }, [selectedJob])

  useEffect(() => {
    if (applyJob && applyModalRef.current && applyModalContentRef.current) {
      gsap.fromTo(applyModalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      gsap.fromTo(applyModalContentRef.current, { y: 40, scale: 0.95, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 })
    }
  }, [applyJob])

  const closeModal = () => {
    if (modalRef.current && modalContentRef.current) {
      gsap.to(modalContentRef.current, { y: 20, scale: 0.98, opacity: 0, duration: 0.25, ease: 'power2.in' })
      gsap.to(modalRef.current, { opacity: 0, duration: 0.25, delay: 0.1, onComplete: () => setSelectedJob(null) })
    } else {
      setSelectedJob(null)
    }
  }

  const closeApplyModal = () => {
    if (applyModalRef.current && applyModalContentRef.current) {
      gsap.to(applyModalContentRef.current, { y: 20, scale: 0.98, opacity: 0, duration: 0.25, ease: 'power2.in' })
      gsap.to(applyModalRef.current, { opacity: 0, duration: 0.25, delay: 0.1, onComplete: () => setApplyJob(null) })
    } else {
      setApplyJob(null)
    }
  }

  const openApply = (job: JobOffer) => {
    setSelectedJob(null)
    setTimeout(() => setApplyJob(job), 350)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      closeApplyModal()
    }, 2000)
  }

  const handleSpontSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSpontSubmitted(true)
    setTimeout(() => setSpontSubmitted(false), 3000)
  }

  return (
    <>
      <section className="relative w-full pt-[70px]">
        <div className="relative w-full h-[350px] md:h-[450px]">
          <img src={assetPath('professional-2.jpg')} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(51,51,153,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
          <div className="absolute bottom-0 left-0 right-0 content-max-width px-6 lg:px-8 pb-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-px" style={{ backgroundColor: '#0099FF' }} />
              <span className="font-roboto text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: '#0099FF' }}>Rejoignez-nous</span>
            </div>
            <h1 className="text-white font-times text-[36px] md:text-[48px] font-normal leading-[1.15]">Carrière</h1>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <div className="car-animate flex items-center gap-4 mb-6">
                <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
                <span className="section-label">Pourquoi nous rejoindre</span>
              </div>
              <h2 className="car-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
                Développez votre expertise au sein d'une équipe passionnée
              </h2>
              <p className="car-animate font-roboto text-[15px] leading-[1.8] mb-6" style={{ color: '#333399' }}>
                Chez Enaudit SARL, nous croyons que la réussite de notre cabinet repose sur la qualité de nos collaborateurs. Nous offrons un environnement de travail stimulant où chacun peut développer son potentiel.
              </p>
              <p className="car-animate text-gray-medium font-roboto text-[15px] leading-[1.8]">
                Formation continue, missions variées auprès de clients de tous secteurs, et une culture basée sur l'excellence et l'entraide.
              </p>
            </div>
            <div className="car-animate grid grid-cols-1 gap-4">
              {[
                { title: 'Formation continue', desc: 'Programmes de formation réguliers pour perfectionner vos compétences.' },
                { title: 'Missions variées', desc: 'Intervention auprès de PME, grandes entreprises, ONG et institutions.' },
                { title: 'Évolution de carrière', desc: "Plan de carrière personnalisé avec des perspectives d'évolution claires." },
              ].map((item) => (
                <div key={item.title} className="p-6 border" style={{ borderColor: 'rgba(51,51,153,0.1)' }}>
                  <h3 className="font-times text-[18px] font-normal mb-2" style={{ color: '#333399' }}>{item.title}</h3>
                  <p className="text-gray-medium font-roboto text-[14px] leading-[1.6]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#FAFAF8' }}>
        <div className="content-max-width">
          <div className="car-animate flex items-center gap-4 mb-4">
            <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
            <span className="section-label">Offres d'emploi</span>
          </div>
          <h2 className="car-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-12" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
            Postes disponibles
          </h2>

          <div className="space-y-4">
            {offres.map((job) => (
              <div key={job.id} className="car-animate bg-white p-6 md:p-8 border hover:shadow-md transition-all duration-300" style={{ borderColor: 'rgba(51,51,153,0.08)' }}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="font-times text-[20px] font-normal" style={{ color: '#333399' }}>{job.title}</h3>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1.5 font-roboto text-[12px]" style={{ color: '#0099FF' }}>
                        <Clock className="w-3 h-3" /> {job.type}
                      </span>
                      <span className="flex items-center gap-1.5 font-roboto text-[12px] text-gray-medium">
                        <MapPin className="w-3 h-3" /> {job.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedJob(job)}
                      className="font-roboto text-[12px] font-medium tracking-[0.05em] uppercase px-5 py-2.5 border bg-transparent cursor-pointer transition-all hover:bg-[#FAFAF8]"
                      style={{ color: '#333399', borderColor: 'rgba(51,51,153,0.2)' }}
                    >
                      Voir le détail
                    </button>
                    <button
                      onClick={() => setApplyJob(job)}
                      className="group font-roboto text-[12px] font-medium tracking-[0.05em] uppercase px-5 py-2.5 border-none cursor-pointer transition-all text-white flex items-center gap-2"
                      style={{ backgroundColor: '#333399' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}
                    >
                      Postuler <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-medium font-roboto text-[14px] leading-[1.7]">{job.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {job.requirements.map((r) => (
                    <span key={r} className="font-roboto text-[11px] px-3 py-1" style={{ color: '#333399', backgroundColor: 'rgba(51,51,153,0.06)' }}>{r}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <div className="car-animate flex items-center gap-4 mb-6">
                <div className="w-12 h-px" style={{ backgroundColor: '#0099FF', opacity: 0.5 }} />
                <span className="section-label">Candidature spontanée</span>
              </div>
              <h2 className="car-animate text-black font-times font-normal leading-[1.2] tracking-tight mb-8" style={{ fontSize: 'clamp(24px, 3vw, 36px)' }}>
                Envoyez-nous votre candidature
              </h2>
              <p className="car-animate font-roboto text-[15px] leading-[1.8] mb-8" style={{ color: '#333399' }}>
                Vous ne trouvez pas le poste qui vous correspond ? Envoyez-nous une candidature spontanée et nous étudierons votre profil avec attention.
              </p>
              <div className="car-animate space-y-4">
                {[
                  { icon: Briefcase, text: 'CV à jour et lettre de motivation' },
                  { icon: GraduationCap, text: 'Réponse sous 2 semaines' },
                  { icon: Award, text: 'Envoyez à : enauditsarl@gmail.com' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.text} className="flex items-start gap-3">
                      <Icon className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#0099FF' }} />
                      <p className="text-gray-medium font-roboto text-[14px]">{item.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="car-animate">
              <form onSubmit={handleSpontSubmit} className="bg-[#FAFAF8] p-8 md:p-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Nom complet *" required className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                  <input type="email" placeholder="Email *" required className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="tel" placeholder="Téléphone" className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                  <input type="text" placeholder="Poste souhaité" className="bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                </div>
                <textarea placeholder="Message / Présentation *" rows={5} required className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px] resize-none mb-6" />
                <button type="submit" className="group flex items-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase px-8 py-4 border-none cursor-pointer transition-all duration-300" style={{ backgroundColor: '#333399' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}>
                  {spontSubmitted ? 'Candidature envoyée !' : (<>Envoyer ma candidature <Send className="w-4 h-4" /></>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {selectedJob && (
        <div ref={modalRef} className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8" style={{ backgroundColor: 'rgba(51,51,153,0.6)', backdropFilter: 'blur(8px)' }} onClick={closeModal}>
          <div ref={modalContentRef} className="modal-scrollable bg-white w-full max-w-[700px] max-h-[90vh] overflow-y-auto relative overscroll-contain" onClick={(e) => e.stopPropagation()}>
            <div className="w-full h-1" style={{ backgroundColor: '#0099FF' }} />
            <button onClick={closeModal} className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border bg-white cursor-pointer transition-all hover:bg-[#333399] hover:text-white hover:border-[#333399]" style={{ borderColor: 'rgba(51,51,153,0.15)', color: '#333399', zIndex: 10 }}>
              <X className="w-4 h-4" />
            </button>

            <div className="p-8 md:p-12">
              <span className="inline-block font-roboto text-[11px] font-medium tracking-[0.1em] uppercase px-3 py-1 mb-4" style={{ color: '#0099FF', backgroundColor: 'rgba(0,153,255,0.08)' }}>{selectedJob.type}</span>
              <h2 className="text-black font-times text-[28px] md:text-[32px] font-normal leading-[1.2] tracking-tight mb-2">{selectedJob.title}</h2>
              <p className="font-roboto text-[14px] mb-6" style={{ color: '#333399' }}>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {selectedJob.location}</span>
              </p>

              <div className="mb-8">
                <h3 className="font-times text-[18px] font-normal mb-3" style={{ color: '#333399' }}>Description du poste</h3>
                <p className="font-roboto text-[15px] leading-[1.8] text-gray-medium">{selectedJob.detail}</p>
              </div>

              <div className="mb-8">
                <h3 className="font-times text-[18px] font-normal mb-3" style={{ color: '#333399' }}>Vos missions</h3>
                <ul className="space-y-2">
                  {selectedJob.missions.map((m) => (
                    <li key={m} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#0099FF' }} />
                      <span className="font-roboto text-[14px] text-gray-medium">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="font-times text-[18px] font-normal mb-3" style={{ color: '#333399' }}>Profil recherché</h3>
                <p className="font-roboto text-[15px] leading-[1.8] text-gray-medium">{selectedJob.profile}</p>
              </div>

              <div className="mb-8">
                <h3 className="font-times text-[18px] font-normal mb-3" style={{ color: '#333399' }}>Prérequis</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.requirements.map((r) => (
                    <span key={r} className="font-roboto text-[11px] tracking-[0.03em] uppercase px-3 py-1.5 border" style={{ color: '#0099FF', borderColor: 'rgba(0,153,255,0.15)' }}>{r}</span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => openApply(selectedJob)}
                className="w-full group flex items-center justify-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase py-4 border-none cursor-pointer transition-all duration-300"
                style={{ backgroundColor: '#333399' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}
              >
                Postuler à ce poste <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {applyJob && (
        <div ref={applyModalRef} className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8" style={{ backgroundColor: 'rgba(51,51,153,0.6)', backdropFilter: 'blur(8px)' }} onClick={closeApplyModal}>
          <div ref={applyModalContentRef} className="modal-scrollable bg-white w-full max-w-[600px] max-h-[90vh] overflow-y-auto relative overscroll-contain" onClick={(e) => e.stopPropagation()}>
            <div className="w-full h-1" style={{ backgroundColor: '#0099FF' }} />
            <button onClick={closeApplyModal} className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border bg-white cursor-pointer transition-all hover:bg-[#333399] hover:text-white hover:border-[#333399]" style={{ borderColor: 'rgba(51,51,153,0.15)', color: '#333399', zIndex: 10 }}>
              <X className="w-4 h-4" />
            </button>

            <div className="p-8 md:p-10">
              <div className="mb-8 pb-6" style={{ borderBottom: '1px solid rgba(51,51,153,0.08)' }}>
                <span className="font-roboto text-[11px] tracking-[0.05em] uppercase" style={{ color: '#0099FF' }}>Postuler</span>
                <h2 className="text-black font-times text-[24px] md:text-[28px] font-normal leading-[1.2] tracking-tight mt-2 mb-2">
                  {applyJob.title}
                </h2>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 font-roboto text-[12px]" style={{ color: '#0099FF' }}>
                    <Clock className="w-3 h-3" /> {applyJob.type}
                  </span>
                  <span className="flex items-center gap-1.5 font-roboto text-[12px] text-gray-medium">
                    <MapPin className="w-3 h-3" /> {applyJob.location}
                  </span>
                </div>
              </div>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'rgba(0,153,255,0.1)' }}>
                    <Send className="w-6 h-6" style={{ color: '#0099FF' }} />
                  </div>
                  <h3 className="font-times text-[22px] mb-2" style={{ color: '#333399' }}>Candidature envoyée !</h3>
                  <p className="text-gray-medium font-roboto text-[14px]">Nous avons bien reçu votre candidature pour le poste de <strong style={{ color: '#333399' }}>{applyJob.title}</strong>. Notre équipe l'examinera avec attention et vous contactera sous peu.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>Poste</label>
                    <input
                      type="text"
                      value={applyJob.title}
                      readOnly
                      className="w-full bg-[#FAFAF8] px-4 py-3.5 border font-roboto text-[14px] cursor-not-allowed"
                      style={{ borderColor: 'rgba(51,51,153,0.1)', color: '#333399', fontWeight: 500 }}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>Nom complet *</label>
                      <input type="text" placeholder="Votre nom" required className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                    </div>
                    <div>
                      <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>Email *</label>
                      <input type="email" placeholder="votre@email.com" required className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>Téléphone</label>
                      <input type="tel" placeholder="+225 XX XX XX XX" className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                    </div>
                    <div>
                      <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>LinkedIn / Portfolio</label>
                      <input type="url" placeholder="linkedin.com/in/..." className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px]" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>Message / Lettre de motivation *</label>
                    <textarea placeholder="Présentez-vous et expliquez pourquoi vous êtes le candidat idéal..." rows={5} required className="w-full bg-white px-4 py-3.5 border border-gray-200 focus:border-[#0099FF] outline-none transition-colors font-roboto text-[14px] resize-none" />
                  </div>

                  <div className="mb-6">
                    <label className="font-roboto text-[11px] tracking-[0.05em] uppercase mb-1.5 block" style={{ color: '#999' }}>CV (PDF)</label>
                    <label className="flex items-center gap-3 w-full bg-white px-4 py-3.5 border border-gray-200 border-dashed cursor-pointer hover:border-[#0099FF] transition-colors">
                      <Paperclip className="w-4 h-4" style={{ color: '#0099FF' }} />
                      <span className="font-roboto text-[14px]" style={{ color: '#999' }}>Joindre votre CV (optionnel)</span>
                      <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full group flex items-center justify-center gap-3 text-white font-roboto text-[13px] font-medium tracking-[0.05em] uppercase py-4 border-none cursor-pointer transition-all duration-300"
                    style={{ backgroundColor: '#333399' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0099FF'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#333399'}
                  >
                    Envoyer ma candidature <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
