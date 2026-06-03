import { Link } from 'react-router-dom'
import { assetPath } from '@/lib/assets'

export default function Footer() {
  const navLinks = [
    { label: 'Accueil', path: '/' },
    { label: 'Nous connaître', path: '/nous-connaitre' },
    { label: 'Nos réalisations', path: '/nos-realisations' },
    { label: 'Carrière', path: '/carriere' },
    { label: 'Contact', path: '/contact' },
  ]

  const services = [
    'Audit financier',
    'Expertise comptable',
    'Conseil en gestion',
    'Assistance fiscale',
    'Diligences spécifiques',
    'Formation',
  ]

  return (
    <footer className="pt-16 pb-8 px-6 lg:px-8" style={{ backgroundColor: '#333399' }}>
      <div className="content-max-width">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-4">
            <Link to="/">
              <div className="flex items-center gap-3 mb-5">
                <img src={assetPath('logo-officiel.png')} alt="Logo Enaudit" className="h-[40px] w-auto bg-white rounded px-1 py-0.5" />
                <span className="font-bold text-[18px] tracking-[0.08em] text-white" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
                  ENAUDIT
                </span>
              </div>
            </Link>
            <p className="font-roboto text-[14px] leading-[1.7] mb-6 max-w-[280px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Cabinet d&apos;audit, de conseil et d&apos;expertise comptable. Votre partenaire de confiance depuis 2010.
            </p>
            <p className="font-roboto text-[13px]" style={{ color: 'rgba(255,255,255,0.5)' }}>04 BP 2561 Abidjan 04</p>
            <p className="font-roboto text-[13px]" style={{ color: 'rgba(255,255,255,0.5)' }}>+225 27 22 4 67070</p>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-white font-roboto text-[13px] font-medium mb-5 tracking-[0.05em] uppercase">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="font-roboto text-[14px] no-underline transition-colors duration-200 hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-roboto text-[13px] font-medium mb-5 tracking-[0.05em] uppercase">Nos services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="font-roboto text-[14px]" style={{ color: 'rgba(255,255,255,0.5)' }}>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-roboto text-[13px] font-medium mb-5 tracking-[0.05em] uppercase">Contact</h4>
            <p className="font-roboto text-[14px] leading-[1.7] mb-5" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Abidjan, Côte d&apos;Ivoire
              <br />
              enauditsarl@gmail.com
              <br />
              +225 27 22 4 67070
            </p>
            <Link to="/contact" className="font-roboto text-[13px] font-medium tracking-[0.05em] uppercase no-underline transition-colors duration-300 hover:text-white" style={{ color: '#0099FF' }}>
              Nous contacter &rarr;
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(0, 153, 255, 0.2)' }}>
          <p className="font-roboto text-[12px]" style={{ color: 'rgba(255,255,255,0.35)' }}>&copy; 2025 Enaudit SARL. Tous droits réservés.</p>
          <div className="flex gap-6">
            <span className="font-roboto text-[12px] transition-colors cursor-pointer hover:text-white" style={{ color: 'rgba(255,255,255,0.35)' }}>Mentions légales</span>
            <span className="font-roboto text-[12px] transition-colors cursor-pointer hover:text-white" style={{ color: 'rgba(255,255,255,0.35)' }}>Politique de confidentialité</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
