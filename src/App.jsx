import { useEffect } from 'react'
import { ScrollTrigger } from './gsap.js'
import Nav from './components/Nav.jsx'
import { WhatsAppIcon } from './components/Icons.jsx'
import Hero from './sections/Hero.jsx'
import Academics from './sections/Academics.jsx'
import Iit from './sections/Iit.jsx'
import Labs from './sections/Labs.jsx'
import Playground from './sections/Playground.jsx'
import Events from './sections/Events.jsx'
import Culture from './sections/Culture.jsx'
import Transport from './sections/Transport.jsx'
import Contact from './sections/Contact.jsx'
import { defaultMessage, whatsappLink } from './school.js'

export default function App() {
  // Text reflows once the web font arrives, so measure scroll positions again.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <a className="skip" href="#academics">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Academics />
        <Iit />
        <Labs />
        <Playground />
        <Events />
        <Culture />
        <Transport />
        <Contact />
      </main>
      <a className="wa-float" href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  )
}
