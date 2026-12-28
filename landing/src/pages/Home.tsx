import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I am a law student at the University of Waikato, with a focus on regulatory law and technology.",
  "My interest lies in how the law governs technology, in particular privacy and data protection under the Privacy Act 2020 and the GDPR, cyber security and access control obligations, digital identity, and the accountability of AI systems.",
  "Before studying law, I spent six years in IT helpdesk and customer success roles, engaged through Randstad for enterprise and government clients. I have also built identity and access management labs covering access reviews, segregation of duties and the production of audit evidence. That work showed me how organisations demonstrate compliance in practice, and it informs the perspective I bring to my legal studies.",
  "I currently work as a Customer Service Officer at NZ Post, where identity verification, accurate record keeping and appropriate escalation form part of daily practice.",
  "I welcome enquiries regarding legal internships, clerkships and compliance roles at the intersection of law and technology.",
];

export default function Home() {
  const [contact, setContact] = useState(false);
  return (
    <>
      <main id="main" className="lt">
        <header className="lt-head">
          <img className="lt-photo" src={SITE.photo.src} srcSet={`${SITE.photo.src} 1x, /dhruv@2x.webp 2x`} alt={SITE.photo.alt} width={SITE.photo.width} height={SITE.photo.height} />
          <h1 className="lt-name">{SITE.name}</h1>
          <p className="lt-byline">Law Student, Te Piringa Faculty of Law, University of Waikato</p>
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
