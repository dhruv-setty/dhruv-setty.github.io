import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26; hospitality bio 2026-12-30): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "Hospitality operations, run well. I bring more than five years of restaurant and cafe experience, from the coffee machine to the pass, with a steady hand on both service and the numbers behind it.",
  "I built that experience with Ahaar, the group behind Coffee Since Yesterday, Cilantro and Raffies Cafe & Eatery, rising from senior barista to shift supervisor and then assistant cafe manager. Along the way I have led front and back of house teams through busy services, worked the line on \u00e0 la carte, and kept prep, stock and food cost under control.",
  "I run service to HACCP food safety standards and hold a licensed premises qualification and a certificate in seafood processing.",
  "What I offer an operator is simple: consistent product, a team that knows what good looks like, and costs kept in check.",
  "My focus is seafood, wine pairing and concept venues. The places with a clear idea that guests remember and come back for.",
  "I am open to supervisor, assistant manager and back of house roles, and happy to relocate, in New Zealand or overseas. If you have a venue that fits, get in touch.",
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
