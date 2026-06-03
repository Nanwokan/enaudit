import { useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, X, Calendar, MapPin, Tag, FileText } from 'lucide-react'
import useScrollLock from '@/hooks/useScrollLock'

gsap.registerPlugin(ScrollTrigger)

interface Transaction {
  id: number
  title: string
  client: string
  initials: string
  bgColor: string
  sector: string
  date: string
  value: string
  desc: string
  detail: string
  tags: string[]
  location: string
  duration: string
}

const transactions: Transaction[] = [
  {
    id: 1, title: 'Audit financier annuel', client: 'SOTRA Industrie', initials: 'SO', bgColor: '#1e3a5f',
    sector: 'Industrie', date: 'Mars 2024', value: '2.5M EUR',
    desc: "Mission d'audit légal et contractuel des états financiers annuels, revue des procédures de contrôle interne.",
    detail: "Enaudit SARL a été mandaté pour conduire l'audit légal des états financiers annuels de cette PME industrielle. Notre mission comprenait l'examen des comptes selon les normes SYSCOHADA révisées, la revue des procédures de contrôle interne et la certification des comptes. Nous avons également accompagné le client dans la préparation de la liasse fiscale et le dépôt des déclarations.",
    tags: ['Audit légal', 'OHADA'], location: 'Abidjan', duration: '3 mois',
  },
  {
    id: 2, title: 'Due diligence acquisition', client: 'SIFCA Group', initials: 'SF', bgColor: '#2d5a3d',
    sector: 'Agro-industrie', date: 'Juin 2024', value: '15M EUR',
    desc: "Audit financier approfondi dans le cadre d'une opération de fusion-acquisition portant sur un groupe de 3 entités.",
    detail: "Dans le cadre d'une opération de fusion-acquisition stratégique, nous avons réalisé une due diligence financière complète portant sur trois entités du groupe. Notre mission incluait l'analyse historique des comptes, l'évaluation des actifs et passifs, l'identification des risques potentiels et la rédaction d'un rapport détaillé pour les parties prenantes. L'opération s'est conclue avec succès.",
    tags: ['Due diligence', 'Fusion'], location: 'Abidjan et Bouaké', duration: '5 mois',
  },
  {
    id: 3, title: 'Assistance fiscale', client: 'CARE International', initials: 'CI', bgColor: '#8b4513',
    sector: 'Humanitaire', date: 'Nov. 2023', value: '850K EUR',
    desc: "Accompagnement dans le cadre d'un contrôle fiscal, rédaction des réponses et négociation des redressements.",
    detail: "Nous avons accompagné cette ONG internationale lors d'un contrôle fiscal approfondi portant sur trois exercices. Notre équipe a préparé les réponses aux questions des inspecteurs, analysé les redressements proposés et négocié une réduction significative des pénalités. La maîtrise du cadre fiscal ivoirien et des exemptions applicables aux ONG a été déterminante.",
    tags: ['Fiscal', 'Contentieux'], location: 'Abidjan', duration: '8 mois',
  },
  {
    id: 4, title: 'Mise en place SI comptable', client: 'Oze Technologies', initials: 'OZ', bgColor: '#4a1970',
    sector: 'Technologie', date: 'Août 2023', value: '120K EUR',
    desc: "Conception et mise en place d'un système comptable adapté aux besoins spécifiques du client.",
    detail: "Cette startup en forte croissance avait besoin d'un système comptable adapté à son activité digitale. Nous avons conçu et déployé une solution intégrée comprenant le plan comptable adapté, les procédures de saisie, les tableaux de bord de gestion et la formation de l'équipe comptable interne. Un suivi mensuel a été assuré pendant 6 mois post-déploiement.",
    tags: ['Conseil', 'SI'], location: 'Abidjan', duration: '4 mois',
  },
  {
    id: 5, title: 'Audit de projet', client: 'Banque Mondiale', initials: 'BM', bgColor: '#0066b2',
    sector: 'Développement', date: 'Fév. 2023', value: '5M EUR',
    desc: "Vérification de l'utilisation des fonds alloués à un programme de développement sur 18 mois dans 4 régions.",
    detail: "Mission d'audit financier d'un programme de développement financé par un bailleur international. Nous avons vérifié l'utilisation des fonds sur 18 mois d'activité dans quatre régions de Côte d'Ivoire. Le travail comprenait le contrôle des dépenses, la vérification des achats, l'audit des subventions locales et la rédaction d'un rapport de certification pour le financeur.",
    tags: ['Audit projet', 'ONG'], location: "4 régions de Côte d'Ivoire", duration: '18 mois',
  },
  {
    id: 6, title: 'Expertise comptable', client: 'Koffi et Associés', initials: 'KA', bgColor: '#8b1a2b',
    sector: 'Services', date: 'Jan. 2024', value: '45K EUR / an',
    desc: 'Tenue comptable mensuelle, établissement des déclarations fiscales et accompagnement au bilan annuel.',
    detail: "Mission d'expertise comptable en cours depuis 2022 pour ce cabinet d'avocats d'affaires. Notre prestation comprend la tenue comptable mensuelle, l'établissement des déclarations fiscales (TVA, IR, IS), la préparation du bilan annuel, le conseil en gestion et l'assistance lors du commissariat aux comptes. Une relation de confiance établie sur le long terme.",
    tags: ['Comptabilité', 'Fiscalité'], location: 'Abidjan', duration: 'Récurrent',
  },
]

export default function TransactionSlider() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const modalContentRef = useRef<HTMLDivElement>(null)

  useScrollLock(!!selectedTx)

  const updateScrollState = () => {
    const el = scrollContainerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    el.addEventListener('scroll', updateScrollState)
    updateScrollState()
    return () => el.removeEventListener('scroll', updateScrollState)
  }, [])

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollContainerRef.current
    if (!el) return
    const cardWidth = 380
    el.scrollBy({ left: dir === 'left' ? -cardWidth : cardWidth, behavior: 'smooth' })
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const elements = section.querySelectorAll('.tx-animate')
    elements.forEach((el) => {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      })
    })
  }, [])

  useEffect(() => {
    if (selectedTx && modalRef.current && modalContentRef.current) {
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      gsap.fromTo(modalContentRef.current, { y: 40, scale: 0.95, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 })
    }
  }, [selectedTx])

  const closeModal = () => {
    if (modalRef.current && modalContentRef.current) {
      gsap.to(modalContentRef.current, { y: 20, scale: 0.98, opacity: 0, duration: 0.25, ease: 'power2.in' })
      gsap.to(modalRef.current, { opacity: 0, duration: 0.25, delay: 0.1, onComplete: () => setSelectedTx(null) })
    } else {
      setSelectedTx(null)
    }
  }

  return (
    <>
      <section id="transactions" ref={sectionRef} className="section-padding bg-white overflow-hidden">
        <div className="content-max-width">
          <div className="tx-animate flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="separator-line" />
                <span className="section-label">Catalogue</span>
              </div>
              <h2 className="text-black font-times font-normal leading-[1.2] tracking-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)' }}>
                Transactions <span style={{ color: '#333399' }}>réalisées</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => scroll('left')} className="w-10 h-10 border flex items-center justify-center transition-all duration-300 bg-transparent cursor-pointer" style={{ borderColor: canScrollLeft ? 'rgba(51,51,153,0.3)' : 'rgba(51,51,153,0.1)', color: canScrollLeft ? '#333399' : '#ccc' }}>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={() => scroll('right')} className="w-10 h-10 border flex items-center justify-center transition-all duration-300 bg-transparent cursor-pointer" style={{ borderColor: canScrollRight ? 'rgba(51,51,153,0.3)' : 'rgba(51,51,153,0.1)', color: canScrollRight ? '#333399' : '#ccc' }}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div ref={scrollContainerRef} className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
            {transactions.map((tx) => (
              <div
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="tx-animate group flex-shrink-0 w-[340px] md:w-[380px] bg-[#FAFAF8] p-7 snap-start cursor-pointer hover:bg-white hover:shadow-lg transition-all duration-500 border"
                style={{ borderColor: 'rgba(51,51,153,0.06)' }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: tx.bgColor }}
                  >
                    <span className="font-roboto text-[14px] font-bold text-white tracking-[0.02em]">
                      {tx.initials}
                    </span>
                  </div>
                  <span className="font-roboto text-[11px] font-medium tracking-[0.05em] uppercase px-2.5 py-1" style={{ color: '#0099FF', backgroundColor: 'rgba(0,153,255,0.08)' }}>
                    {tx.sector}
                  </span>
                </div>

                <h3 className="font-times text-[18px] font-normal mb-1" style={{ color: '#333399' }}>
                  {tx.title}
                </h3>
                <p className="text-gray-medium font-roboto text-[12px] mb-4">{tx.client}</p>
                <p className="text-gray-medium font-roboto text-[14px] leading-[1.7] mb-5">{tx.desc}</p>

                <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(51,51,153,0.08)' }}>
                  <div className="flex items-center gap-4">
                    <span className="font-roboto text-[12px]" style={{ color: '#999' }}>{tx.date}</span>
                    <span className="font-roboto text-[13px] font-medium" style={{ color: '#333399' }}>{tx.value}</span>
                  </div>
                  <span className="font-roboto text-[11px] tracking-[0.05em] uppercase opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#0099FF' }}>Voir le détail &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedTx && (
        <div ref={modalRef} className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8" style={{ backgroundColor: 'rgba(51,51,153,0.6)', backdropFilter: 'blur(8px)' }} onClick={closeModal}>
          <div ref={modalContentRef} className="modal-scrollable bg-white w-full max-w-[700px] max-h-[90vh] overflow-y-auto relative overscroll-contain" onClick={(e) => e.stopPropagation()}>
            <div className="w-full h-1" style={{ backgroundColor: '#0099FF' }} />
            <button onClick={closeModal} className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border bg-white cursor-pointer transition-all hover:bg-[#333399] hover:text-white hover:border-[#333399]" style={{ borderColor: 'rgba(51,51,153,0.15)', color: '#333399', zIndex: 10 }}>
              <X className="w-4 h-4" />
            </button>

            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ backgroundColor: selectedTx.bgColor }}>
                  <span className="font-roboto text-[18px] font-bold text-white">{selectedTx.initials}</span>
                </div>
                <div>
                  <span className="inline-block font-roboto text-[11px] font-medium tracking-[0.1em] uppercase px-3 py-1 mb-1" style={{ color: '#0099FF', backgroundColor: 'rgba(0,153,255,0.08)' }}>{selectedTx.sector}</span>
                  <p className="font-roboto text-[14px]" style={{ color: '#333399' }}>{selectedTx.client}</p>
                </div>
              </div>

              <h2 className="text-black font-times text-[28px] md:text-[36px] font-normal leading-[1.2] tracking-tight mb-4">
                {selectedTx.title}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 pb-8" style={{ borderBottom: '1px solid rgba(51,51,153,0.08)' }}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-3.5 h-3.5" style={{ color: '#0099FF' }} />
                    <span className="font-roboto text-[11px] tracking-[0.05em] uppercase" style={{ color: '#999' }}>Date</span>
                  </div>
                  <p className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{selectedTx.date}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Tag className="w-3.5 h-3.5" style={{ color: '#0099FF' }} />
                    <span className="font-roboto text-[11px] tracking-[0.05em] uppercase" style={{ color: '#999' }}>Montant</span>
                  </div>
                  <p className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{selectedTx.value}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-3.5 h-3.5" style={{ color: '#0099FF' }} />
                    <span className="font-roboto text-[11px] tracking-[0.05em] uppercase" style={{ color: '#999' }}>Lieu</span>
                  </div>
                  <p className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{selectedTx.location}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-3.5 h-3.5" style={{ color: '#0099FF' }} />
                    <span className="font-roboto text-[11px] tracking-[0.05em] uppercase" style={{ color: '#999' }}>Durée</span>
                  </div>
                  <p className="font-roboto text-[15px] font-medium" style={{ color: '#333399' }}>{selectedTx.duration}</p>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-times text-[18px] font-normal mb-4" style={{ color: '#333399' }}>Description de la mission</h3>
                <p className="font-roboto text-[15px] leading-[1.8] text-gray-medium">{selectedTx.detail}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedTx.tags.map((tag) => (
                  <span key={tag} className="font-roboto text-[11px] tracking-[0.05em] uppercase px-3 py-1.5 border" style={{ color: '#0099FF', borderColor: 'rgba(0,153,255,0.2)' }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
