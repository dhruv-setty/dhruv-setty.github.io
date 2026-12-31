import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26; hospitality bio 2026-12-30): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I work in hospitality operations, with more than five years in restaurant and cafe service. I started as a senior barista and moved through shift supervisor to assistant cafe manager.",
  "All of that time has been with Ahaar, a group running Coffee Since Yesterday, Cilantro and Raffies Cafe & Eatery. As assistant cafe manager I helped run the venue day to day. I led the front and back of house teams through service, kept standards consistent and supported the manager on compliance and costs.",
  "As shift supervisor I was second in charge. I ran shifts on the floor and in the kitchen, worked the line during \u00e0 la carte service, and looked after prep, stock rotation and food cost. I have HACCP food safety training, a licensed premises qualification and a certificate in seafood processing.",
  "I am looking for a supervisor, assistant manager or back of house role, and I am open to relocating, including overseas. Longer term, I want to run a venue.",
  "My interests are menus built around seafood, wine pairing and concept venues. I care as much about how a venue runs as a business as I do about what goes on the plate.",
];

export default function Home() {
  const [contact, setContact] = useState(false);
  return (
    <>
      <main id="main" className="lt">
        <header className="lt-head">
          <img className="lt-photo" src={SITE.photo.src} srcSet={`${SITE.photo.src} 1x, /dhruv@2x.webp 2x`} alt={SITE.photo.alt} width={SITE.photo.width} height={SITE.photo.height} />
          <h1 className="lt-name">{SITE.name}</h1>
          <p className="lt-byline">{SITE.positioning}</p>
        </header>

        <section className="lt-about" aria-labelledby="about-h">
          <h2 id="about-h" className="lt-label">About</h2>
          {ABOUT.map((p, i) => <p key={i}>{p}</p>)}
        </section>

        <nav className="lt-about" aria-labelledby="links-h">
          <h2 id="links-h" className="lt-label">Links</h2>
          <ul className="lt-list">
            <li>
              <a className="lt-row" href={SITE.linkedin} target="_blank" rel="noopener">
                <span className="lt-row__name">LinkedIn</span><span className="lt-row__act">View profile</span>{NEW_TAB}
              </a>
            </li>
            {SITE.resume ? (
              <li>
                <a className="lt-row" href={SITE.resume} target="_blank" rel="noopener">
                  <span className="lt-row__name">Curriculum vitae</span><span className="lt-row__act">View PDF</span>{NEW_TAB}
                </a>
              </li>
            ) : null}
            <li>
              <button type="button" className="lt-row" aria-expanded={contact} aria-controls="contact" onClick={() => setContact((c) => !c)}>
                <span className="lt-row__name">Contact</span><span className="lt-row__act">{contact ? "Close" : "Send an enquiry"}</span>
              </button>
              <div id="contact" className="lt-contact" hidden={!contact}>
                <ContactForm />
              </div>
            </li>
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
