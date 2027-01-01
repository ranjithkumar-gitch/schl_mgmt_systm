import { useEffect } from 'react'
import { ScrollTrigger } from './gsap.js'
import Nav from './components/Nav.jsx'
import { WhatsAppIcon } from './components/Icons.jsx'
import Hero from './sections/Hero.jsx'
import Academics from './sections/Academics.jsx'
import Iit from './sections/Iit.jsx'
import CampusLife from './sections/CampusLife.jsx'
import Labs from './sections/Labs.jsx'
import Playground from './sections/Playground.jsx'
import Events from './sections/Events.jsx'
import Culture from './sections/Culture.jsx'
import Transport from './sections/Transport.jsx'
import Contact from './sections/Contact.jsx'
import { allConfirmed, confirmed, defaultMessage, school, whatsappLink } from './school.js'

// Topics that already have their own full section
const shown = [
  confirmed.academics && 'Academics',
  confirmed.labs && 'Labs',
  confirmed.playground && 'Playground',
  confirmed.culture && 'Cultural activities',
  confirmed.transport && 'Bus transport',
].filter(Boolean)

export default function App() {
  // Text reflows once the web font arrives, so measure scroll positions again.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <a className="skip" href="#iit">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        {confirmed.academics && <Academics />}
        <Iit />
        {!allConfirmed && <CampusLife hide={shown} />}
        {confirmed.labs && <Labs />}
        {confirmed.playground && <Playground />}
        <Events />
        {confirmed.culture && <Culture />}
        {confirmed.transport && <Transport />}
        <Contact />
      </main>
      {school.whatsapp && (
        <a className="wa-float" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
          <WhatsAppIcon />
        </a>
      )}
    </>
  )
}
