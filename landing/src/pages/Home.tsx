import { useState } from "react";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a single professional page (Dhruv, 2026-12-26): name, About, then links as a ruled list.
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

const ABOUT = [
  "I work in a frontline customer services role at NZ Post Retail, a position that sits close to regulatory risk. I carry out customer due diligence and identity verification under AML/CFT requirements, handle personal information in line with privacy obligations, and escalate unusual activity through the appropriate channels. The role has given me a working appreciation of how compliance controls operate at the point of service.",
  "Before this, I spent six years in helpdesk and customer success roles, engaged by Randstad on fixed term contracts for enterprise, SME and government clients across New Zealand and Australia. That work centred on access management, identity verification and incident escalation, and gave me a practical understanding of how operational controls support an organisation’s wider risk and governance framework.",
  "I am studying the Diploma in Law as a pathway to the Bachelor of Laws (LLB). My particular interest lies in regulatory risk, compliance and corporate governance, especially where these intersect with privacy and cyber security. I welcome enquiries regarding internships, summer clerkships and graduate opportunities in risk, compliance and regulatory practice, and in the governance of technology more broadly.",
];

export default function Home() {
  const [contact, setContact] = useState(false);
  return (
    <>
      <main id="main" className="lt">
        <header className="lt-head">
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
