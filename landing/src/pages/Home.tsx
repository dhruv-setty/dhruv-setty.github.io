import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26; hospitality bio 2026-12-30): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "Hospitality operations supervisor with over five years' experience across full service restaurant, cafe and eatery operations. My background is with Ahaar New Zealand Limited, operator of Coffee Since Yesterday, Cilantro and Raffies Cafe & Eatery, with sites in Marlborough and Auckland, and formerly Hamilton. The group's operations span wholesale production, made-to-order service, catering and onsite kitchen operations.",
  "I progressed from senior barista to shift supervisor and assistant cafe manager, gaining hands-on experience across front and back of house. I have led floor and kitchen teams through high volume service, managing ticket flow, covers and service standards.",
  "My core strength is back of house operations, including mise en place, \u00e0 la carte production on the line and station readiness for service. On the commercial side, I manage cost of goods sold (COGS) against revenue, inventory control, FIFO stock rotation, and recipe and menu costing to protect gross profit.",
  "Compliance underpins how I operate. I work to a Food Control Plan under the Food Act 2014 and to HACCP principles, and hold the Licence Controller Qualification (LCQ) for host responsibility on licensed premises. I also hold the National Certificate in Seafood Processing, covering knife skills, hygiene, sanitation and the safe handling of seafood product.",
  "My professional interests are seafood, beverage and gastronomy: provenance and handling from catch to plate, coffee and beverage programmes, and menu development that balances quality with food cost.",
  "Open to hospitality supervisor, assistant manager and back of house opportunities.",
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
