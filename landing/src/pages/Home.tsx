import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26; hospitality bio 2026-12-30): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I am a hospitality operations professional with over five years' experience in full service restaurant and cafe operations, progressing from senior barista to shift supervisor and assistant cafe manager.",
  "My experience is with Ahaar New Zealand Limited, a multi-venue group operating Coffee Since Yesterday, Cilantro and Raffies Cafe & Eatery across Marlborough and Auckland, and formerly Hamilton. As Assistant Cafe Manager, I supported the day-to-day running of the venue, leading front and back of house teams through service, upholding standards and supporting the manager on compliance and cost control.",
  "Before that, as Shift Supervisor and second in charge, I ran shifts across the floor and kitchen, worked the line on \u00e0 la carte service and managed mise en place, FIFO stock rotation and COGS. I work to a Food Control Plan and HACCP principles, and hold the Licence Controller Qualification (LCQ) and the National Certificate in Seafood Processing.",
  "I am now looking for a supervisor, assistant manager or back of house leadership role with a venue or group that values consistent product, strong service and sound business operations. My aim is to grow into venue management, with increasing responsibility for operational performance, cost control and team leadership.",
  "My professional interests sit across cuisine, concept venues and business operations. I am drawn to seafood-led and produce-driven menus, considered beverage programmes, and concept venues where food, drinks, service and space work together as one clear offer. On the business side, I am interested in how strong systems, costing and menu engineering turn a good concept into a profitable and sustainable venue.",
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
