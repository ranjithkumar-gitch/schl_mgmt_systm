import { InstagramIcon, Logo, WhatsAppIcon } from '../components/Icons.jsx'
import { defaultMessage, instagramLink, mapLink, navLinks, school, whatsappLink } from '../school.js'

const classes = ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`)]

const hasContact = school.address.length > 0 || [school.phone, school.email, school.whatsapp, school.instagram].some(Boolean)

export default function Contact() {
  // No server needed: the form opens WhatsApp with the message already written.
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const lines = [
      `Hello ${school.name}, I have an admission enquiry.`,
      `Parent: ${f.parent}`,
      `Class: ${f.grade}`,
      f.iit && 'Interested in the IIT-JEE programme',
      f.bus && 'Needs school bus',
      f.message && `Message: ${f.message}`,
    ]
    window.open(whatsappLink(lines.filter(Boolean).join('\n')), '_blank', 'noopener')
  }

  return (
    <section className="section dark contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>{hasContact ? 'Come and see the campus' : 'Contact us'}</h2>
          {!hasContact && <p className="lead">Our address, phone number, WhatsApp and Instagram will be added here soon.</p>}
          {school.address.length > 0 && <><address>
            <strong>{school.name}</strong>
            {school.address.map((l) => <span key={l}>{l}</span>)}
          </address>
          <p><a href={mapLink} target="_blank" rel="noreferrer">Open in Google Maps</a></p></>}
          <dl className="reach">
            {school.phone && <div><dt>Phone</dt><dd><a href={`tel:${school.phone.replace(/\s/g, '')}`}>{school.phone}</a></dd></div>}
            {school.email && <div><dt>Email</dt><dd><a href={`mailto:${school.email}`}>{school.email}</a></dd></div>}
            {school.officeHours && <div><dt>Office</dt><dd>{school.officeHours}</dd></div>}
          </dl>
          <div className="social">
            {school.whatsapp && <a href={whatsappLink(defaultMessage)} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp</a>}
            {school.instagram && <a href={instagramLink} target="_blank" rel="noreferrer"><InstagramIcon /> Instagram</a>}
          </div>
        </div>

        {school.whatsapp && <form onSubmit={submit}>
          <h3>Admission enquiry</h3>
          <label>Parent’s name<input name="parent" required autoComplete="name" /></label>
          <label>Class applying for
            <select name="grade" required defaultValue="">
              <option value="" disabled>Select a class</option>
              {classes.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="check"><input type="checkbox" name="iit" /> Interested in the IIT-JEE programme</label>
          <label className="check"><input type="checkbox" name="bus" /> Needs the school bus</label>
          <label>Anything else? (optional)<textarea name="message" rows="3" /></label>
          <button className="btn btn-gold">Send on WhatsApp</button>
        </form>}
      </div>
      <footer className="wrap">
        <span className="brand"><Logo />{school.name}</span>
        <nav aria-label="Footer">{navLinks.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <small>© {new Date().getFullYear()} {school.name}</small>
      </footer>
    </section>
  )
}
