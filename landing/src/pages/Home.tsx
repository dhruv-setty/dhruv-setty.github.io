import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26; hospitality bio 2026-12-30): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I am a hospitality operations supervisor with more than five years in full service restaurant, cafe and eatery operations. I spent that time with Ahaar New Zealand Limited, a group operating Coffee Since Yesterday, Cilantro and Raffies Cafe & Eatery across Marlborough and Auckland, and formerly Hamilton. The business runs from wholesale production through to made-to-order service, catering and onsite kitchen operations.",
  "I started on the coffee bar as a senior barista, moved up to shift supervisor, and then took on the role of assistant cafe manager. Along the way I worked both sides of the pass, leading floor and kitchen teams on busy shifts and keeping service orders and covers moving.",
  "My strength is back of house. I prepare mise en place, plate \u00e0 la carte dishes on the line, and keep stations clean, stocked and ready for service. On the commercial side, I manage cost of goods sold against sales, run inventory management and stock control with FIFO rotation, and cost recipes and menu items so each plate holds its margin.",
  "Food safety and compliance sit at the centre of how I work. I work to the Food Control Plan and HACCP principles, and I hold the Licence Controller Qualification for host responsibility on licensed premises. I also hold the National Certificate in Seafood Processing, which covers knife skills, hygiene, sanitation and safe work practice with seafood.",
  "My interests are seafood, drinks and gastronomy. I am drawn to how good produce is handled from catch to plate, how coffee, wine and beverage programmes shape a guest's experience, and how kitchens balance quality with cost.",
  "I welcome enquiries about hospitality supervisor, assistant manager and back of house roles.",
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
