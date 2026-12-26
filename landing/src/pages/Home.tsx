import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I am a law student at Te Piringa Faculty of Law, University of Waikato, studying the Diploma in Law as a pathway to the Bachelor of Laws (LLB). My principal interest lies in the regulation of technology, and in particular in privacy, cyber security, and the obligations that organisations owe to the individuals whose information they hold.",
  "Before commencing my legal studies, I spent six years in helpdesk and customer success roles, engaged by Randstad on fixed-term contracts for enterprise, SME and government clients across New Zealand and Australia. That work gave me a practical understanding of how access is granted, how identity is verified, and how incidents are escalated within large organisations. I currently work in customer services at NZ Post Retail, where I apply identity verification, AML/CFT and Privacy Act 2020 requirements in daily practice.",
  "I welcome enquiries regarding internships, summer clerkships and research assistance.",
];

export default function Home() {
  const [contact, setContact] = useState(false);
  return (
    <>
      <main id="main" className="lt">
        <header className="lt-head">
          <h1 className="lt-name">{SITE.name}</h1>
          <p className="lt-title">{SITE.positioning}</p>
          <p className="lt-affil">{SITE.affiliation}</p>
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
                  <span className="lt-row__name">Curriculum vitae</span><span className="lt-row__act">Download PDF</span>{NEW_TAB}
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
