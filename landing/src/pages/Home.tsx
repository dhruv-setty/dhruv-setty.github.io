import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { SITE } from "../content/site";

// Home as a link page (Dhruv, 2026-12-26): name, one line, then a stack of links. Same palette.
const ESSAY = { title: "Woolworths Group and AI-Enabled Attacks Across Australia", href: "/blog/woolworths-group-ai-attacks-australia/" };
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

export default function Home() {
  const [contact, setContact] = useState(false);
  return (
    <>
      <main id="main" className="lt">
        <section className="lt-head" aria-labelledby="hero-h">
          <h1 id="hero-h" className="lt-name">{SITE.name}</h1>
          <p className="lt-title">{SITE.positioning}</p>
          <p className="lt-affil">{SITE.affiliation}</p>
          <p className="lt-intro">{SITE.intro}</p>
        </section>

        <nav className="lt-links" aria-label="Links">
          <a className="lt-link" href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn{NEW_TAB}</a>
          {SITE.resume ? <a className="lt-link" href={SITE.resume} target="_blank" rel="noopener">CV{NEW_TAB}</a> : null}
          <Link className="lt-link" to={ESSAY.href}><span className="lt-link__kicker">Writing</span>{ESSAY.title}</Link>
          <button type="button" className="lt-link" aria-expanded={contact} aria-controls="contact" onClick={() => setContact((c) => !c)}>Contact</button>
          <div id="contact" className="lt-contact" hidden={!contact}>
            <p className="lt-contact__line">For internship, clerkship or research enquiries.</p>
            <ContactForm />
          </div>
          <a className="lt-link" href={SITE.coffee} target="_blank" rel="noopener">Buy me a coffee{NEW_TAB}</a>
        </nav>
      </main>
      <Footer />
    </>
  );
}
