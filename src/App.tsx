import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Realisations from '@/pages/Realisations'
import Carriere from '@/pages/Carriere'
import Contact from '@/pages/Contact'
import Audit from '@/pages/services/Audit'
import Conseils from '@/pages/services/Conseils'
import Formation from '@/pages/services/Formation'
import GestionProjets from '@/pages/services/GestionProjets'
import Sante from '@/pages/services/Sante'
import Preloader from '@/sections/Preloader'

export default function App() {
  return (
    <>
      <Preloader />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/nous-connaitre" element={<About />} />
          <Route path="/nos-realisations" element={<Realisations />} />
          <Route path="/carriere" element={<Carriere />} />
          <Route path="/contact" element={<Contact />} />
          {/* Service detail pages */}
          <Route path="/services/audit" element={<Audit />} />
          <Route path="/services/conseils" element={<Conseils />} />
          <Route path="/services/formation" element={<Formation />} />
          <Route path="/services/gestion-projets" element={<GestionProjets />} />
          <Route path="/services/sante" element={<Sante />} />
        </Route>
      </Routes>
    </>
  )
}
