import { Routes, Route } from 'react-router'
import SiteLayout from './components/SiteLayout'
import Home from './pages/Home'
import Guides from './pages/Guides'
import GuideDetail from './pages/GuideDetail'
import Faq from './pages/Faq'
import Sessions from './pages/Sessions'
import SessionDetail from './pages/SessionDetail'
import Program from './pages/Program'
import About from './pages/About'
import PhoneGuide from './pages/PhoneGuide'
import LinkToWindows from './pages/LinkToWindows'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<GuideDetail />} />
        <Route path="/walkthroughs" element={<Guides />} />
        <Route path="/walkthroughs/:slug" element={<GuideDetail />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/sessions" element={<Sessions />} />
        <Route path="/sessions/:id" element={<SessionDetail />} />
        <Route path="/program" element={<Program />} />
        <Route path="/about" element={<About />} />
        <Route path="/phone-guide" element={<PhoneGuide />} />
        <Route path="/link-to-windows" element={<LinkToWindows />} />
      </Route>
    </Routes>
  )
}
