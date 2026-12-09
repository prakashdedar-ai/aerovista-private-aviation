import { useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Plane, ShieldCheck, Sparkles, X } from 'lucide-react'
import SectionHeading from './components/SectionHeading'

const filmBase = 'https://systra.tools/templates/private-charter'
const fleet = [
  { name: 'Light Jet', range: 'Up to 2,000 km', seats: '4–6 guests', detail: 'A nimble choice for short regional journeys and smaller groups.', image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Midsize Jet', range: 'Up to 4,000 km', seats: '6–8 guests', detail: 'More room to work, relax and travel comfortably between cities.', image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Heavy Jet', range: 'Up to 7,000 km', seats: '10–14 guests', detail: 'Long-range capability with generous cabin space for longer trips.', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=85' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', from: '', to: '', date: '', guests: '2', message: '' })

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const subject = encodeURIComponent(`Private charter enquiry — ${form.from || 'Origin'} to ${form.to || 'Destination'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nFrom: ${form.from}\nTo: ${form.to}\nDate: ${form.date}\nGuests: ${form.guests}\nNotes: ${form.message}`,
    )
    window.location.href = `mailto:hello@aerovista.example?subject=${subject}&body=${body}`
    setSent(true)
  }

  const closeMenu = () => setMenuOpen(false)
  return <>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Aerovista home"><span className="brand-mark"><Plane size={18} /></span><span>AEROVISTA<small>PRIVATE AVIATION</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#experience" onClick={closeMenu}>Experience</a><a href="#fleet" onClick={closeMenu}>Our fleet</a><a href="#journey" onClick={closeMenu}>The journey</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="#enquire" onClick={closeMenu}>Plan a journey <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <video className="hero-video" autoPlay muted loop playsInline poster={`${filmBase}/film-first.webp`}>
          <source src={`${filmBase}/film.mp4`} type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">A more considered way to fly</span>
          <h1>Distance changes <em>everything.</em></h1>
          <p>Private aviation, thoughtfully arranged around the way you want to travel.</p>
          <div className="hero-actions"><a className="button button-light" href="#enquire">Arrange your flight <ArrowUpRight size={17} /></a><a className="text-link" href="#experience">Discover AEROVISTA <ArrowDown size={15} /></a></div>
        </div>
        <div className="hero-bottom"><span>01 / 04 — PRIVATE CHARTER</span><span>MADE FOR THE WAY AHEAD</span></div>
      </section>

      <section className="intro section-pad" id="experience">
        <div className="intro-aside"><span className="eyebrow">The AEROVISTA difference</span><span className="vertical-line" /></div>
        <div className="intro-copy"><h2>Time is the one luxury<br />you can never <em>replace.</em></h2><p>From the first conversation to arrival, every detail is considered. We help you explore charter options that fit your schedule, your group and the journey ahead.</p><a className="under-link" href="#journey">A more personal journey <ArrowRight size={16} /></a></div>
        <div className="intro-photo"><img src="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=85" alt="Private aircraft on an airport runway at golden hour" loading="lazy" /><span>01 — A different perspective</span></div>
      </section>

      <section className="fleet-section section-pad" id="fleet">
        <div className="fleet-top"><SectionHeading eyebrow="A fleet for every distance" title="Your journey. Your aircraft." copy="Explore a selection of aircraft categories. Specific aircraft and availability depend on your route and travel date." /><a className="under-link desktop-link" href="#enquire">Find the right aircraft <ArrowRight size={16} /></a></div>
        <div className="fleet-grid">{fleet.map((jet, index) => <article className="fleet-card" key={jet.name}><div className="fleet-image"><img src={jet.image} alt={`${jet.name} private aircraft`} loading="lazy" /><span>0{index + 1}</span></div><div className="fleet-info"><div className="fleet-title"><h3>{jet.name}</h3><ArrowUpRight size={18} /></div><p>{jet.detail}</p><div className="fleet-meta"><span>{jet.range}</span><span>{jet.seats}</span></div></div></article>)}</div>
        <a className="under-link mobile-link" href="#enquire">Find the right aircraft <ArrowRight size={16} /></a>
      </section>

      <section className="quote-band" id="journey"><div className="quote-image" /><div className="quote-content"><span className="eyebrow">Beyond the destination</span><h2>Arrive with more<br />than just <em>time.</em></h2><p>A quieter cabin. A schedule shaped around you. A little more room for what matters.</p><a className="button button-outline" href="#enquire">Start a conversation <ArrowUpRight size={17} /></a></div></section>

      <section className="values section-pad"><SectionHeading eyebrow="The details matter" title="Considered at every altitude." copy="A good journey is made up of a hundred thoughtful decisions. We bring them together, one detail at a time." /><div className="value-grid"><div><ShieldCheck /><h3>Careful coordination</h3><p>Clear communication and attentive planning from enquiry through arrival.</p></div><div><Sparkles /><h3>Personal by design</h3><p>Options shaped around your route, timing, group and preferences.</p></div><div><Plane /><h3>Choice with clarity</h3><p>Understand aircraft categories and journey considerations before you decide.</p></div></div></section>

      <section className="enquire-section" id="enquire"><div className="enquire-left"><span className="eyebrow">Your next journey starts here</span><h2>Let's make<br /><em>distance</em> feel different.</h2><p>Tell us a little about your plans. Our team can follow up to discuss suitable charter options.</p><div className="contact-note"><span>GENERAL ENQUIRIES</span><a href="mailto:hello@aerovista.example">hello@aerovista.example</a><small>Replace this demo email with your real business email before publishing.</small></div></div>
        <form className="enquiry-form" onSubmit={submitInquiry}><div className="form-heading"><h3>Plan your journey</h3><span>ENQUIRY FORM</span></div><div className="form-grid"><label>Full name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Phone number<input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91" /></label><label>Travel date<input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></label><label>Departure city<input required value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} placeholder="From" /></label><label>Arrival city<input required value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} placeholder="To" /></label><label>Number of guests<select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}>{['1','2','3','4','5','6','7','8','9','10','11','12','13','14'].map(n => <option key={n} value={n}>{n}</option>)}</select><ChevronDown className="select-icon" size={15} /></label><label className="full-field">Anything else we should know?<textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Share any details about your journey..." /></label></div><button className="button button-dark submit-button" type="submit">Send enquiry <ArrowUpRight size={17} /></button>{sent && <p className="form-success"><Check size={16} /> Your email app should open with the enquiry details. This demo does not store submissions.</p>}<p className="form-disclaimer">Submitting this form opens your email application. No information is stored on this website.</p></form>
      </section>
    </main>

    <footer className="footer" id="contact"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Plane size={18} /></span><span>AEROVISTA<small>PRIVATE AVIATION</small></span></a><p>Distance changes everything.<br />Make the journey count.</p><a className="footer-mail" href="mailto:hello@aerovista.example">hello@aerovista.example <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AEROVISTA. DEMO WEBSITE.</span><span>PRIVATE AVIATION, THOUGHTFULLY ARRANGED.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </>
}
