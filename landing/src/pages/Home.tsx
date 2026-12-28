import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I am a Customer Service Officer at NZ Post Retail, in a frontline retail financial services role that sits close to regulatory risk. I conduct customer due diligence and identity verification in accordance with AML/CFT obligations, manage personal information consistent with privacy principles, and escalate unusual transactions and identity discrepancies through prescribed reporting lines.",
  "Before this, I spent six years in helpdesk and customer success roles, engaged by Randstad on fixed term contracts for enterprise, SME and public sector clients across New Zealand and Australia. That work operated within established control frameworks for access management, incident escalation and record keeping, and gave me a practical understanding of how operational controls support governance and assurance.",
  "I am undertaking the Diploma in Law at Te Piringa Faculty of Law as a pathway to the Bachelor of Laws. I am seeking to develop a practice in regulatory risk, compliance and corporate governance, with particular interest in privacy, data protection and cyber security. I welcome enquiries regarding internships, summer clerkships and graduate opportunities.",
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
