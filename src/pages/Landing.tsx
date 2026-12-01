import { Hero } from '../components/Hero'
import { Problem } from '../components/Problem'
import { Reveal } from '../components/Reveal'
import { Features } from '../components/Features'
import { SunDivider } from '../components/SunDivider'
import { Dawn } from '../components/Dawn'
import { Solution } from '../components/Solution'
import { Status } from '../components/Status'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { useDawn } from '../hooks/useDawn'
import { SHOW_CONTACT } from '../config'
import { DemoPill } from '../components/DemoPill'
import { ScrollProgress } from '../components/ScrollProgress'
import '../styles/progress.css'
import '../brand/brand.css'
import '../styles/trazo.css'

export function Landing() {
  const skyRef = useDawn<HTMLDivElement>()

  return (
    <main id="inicio">
      <ScrollProgress />
      <DemoPill />
      <Hero />
      {/* Noche -> amanecer mientras se recorre Problema + Reveal */}
      <div className="sky" ref={skyRef}>
        <Problem />
        <Reveal />
      </div>
      <SunDivider />
      <Features />
      <Dawn />
      <Solution />
      <Status />
      {SHOW_CONTACT && <Contact />}
      <Footer />
    </main>
  )
}
