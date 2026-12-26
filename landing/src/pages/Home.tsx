import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { ABOUT, AREAS, EDUCATION, EXPERIENCE, PROJECTS, QUALIFICATIONS, SITE, SKILLS, VOLUNTEERING, type Project } from "../content/site";
import { findPost } from "../content/posts";

// Home is short and law focused (Dhruv, 2026-12-25): a visitor should get the point in 30 seconds.
// Experience and Projects are folded; non-law work stays in its repos and posts but is not linked here.
const SELECTED = ["iiq-legacy-fs", "entra-sssd", "bau-lab"];

// Writing on Home (Dhruv, 2026-12-25): only pieces on data privacy, zero trust and the law, GDPR,
// or regulatory gaps from AI-enabled cyber attacks. Journal posts by slug, or an external link.
const WRITING: readonly ({ slug: string } | { title: string; href: string })[] = [
  { slug: "woolworths-group-ai-attacks-australia" },
];

const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;


function ProjectItem({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  const bodyId = `more-${p.slug}`;
  return (
    <li className="law-work__item">
      <p className="law-work__area">{p.label}</p>
      <h3 className="law-work__title">{p.name}</h3>
      <p className="law-work__body">{p.short ?? p.built}</p>
      <p className="law-work__links">
        <a href={p.href} target="_blank" rel="noopener">View on GitHub{NEW_TAB}</a>
        <button type="button" className="law-linkbtn" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen((o) => !o)}>
          {open ? "Show less" : "Learn more"}
        </button>
      </p>
      <div id={bodyId} className="law-work__more" hidden={!open}>
        <p className="law-work__body">{p.built}</p>
        {p.architecture?.length ? (
          <p className="law-work__arch"><span className="law-work__label">Systems used:</span> {p.architecture.join(", ")}.</p>
        ) : null}
        <p className="law-work__label">Key concepts</p>
        <ul className="law-work__concepts">
          {p.concepts.map((c) => <li key={c}>{c}</li>)}
        </ul>
        {p.why ? <p className="law-work__why">{p.why}</p> : null}
        {p.writeup ? <p className="law-work__links"><Link to={p.writeup}>Read the write-up</Link></p> : null}
      </div>
    </li>
  );
}

export default function Home() {
  const selected = SELECTED.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const writing = WRITING.flatMap((w) => {
    if ("href" in w) return [{ key: w.href, title: w.title, href: w.href, internal: false }];
    const post = findPost(w.slug);
    return post ? [{ key: w.slug, title: post.title, href: `/blog/${w.slug}/`, internal: true }] : [];
  });
  return (
    <>
      <main id="main" className="law">
        <a className="skip-link" href="#about">Skip to content</a>

        <section className="law-hero" aria-labelledby="hero-h">
          <h1 id="hero-h" className="law-hero__name">{SITE.name}</h1>
          <p className="law-hero__title">{SITE.positioning}</p>
          <p className="law-hero__affil">{SITE.affiliation}</p>
          <p className="law-hero__intro">{SITE.intro}</p>
          <div className="law-hero__actions">
            <a className="law-btn" href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn{NEW_TAB}</a>
            {SITE.resume ? (
              <a className="law-btn law-btn--ghost" href={SITE.resume} target="_blank" rel="noopener">CV{NEW_TAB}</a>
            ) : null}
            <a className="law-btn law-btn--ghost" href="#contact">Contact</a>
          </div>
        </section>

        <section id="about" className="law-section" aria-labelledby="about-h">
          <h2 id="about-h" className="law-section__title">About</h2>
          <div className="law-prose">
            {ABOUT.split("\n\n").map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
          </div>
        </section>

        <section id="areas" className="law-section" aria-labelledby="areas-h">
          <h2 id="areas-h" className="law-section__title">Areas of interest</h2>
          <ul className="law-list">
            {AREAS.map((a) => (
              <li key={a.title}><strong>{a.title}</strong> <span className="law-list__note">{a.body}</span></li>
            ))}
          </ul>
        </section>

        <section id="education" className="law-section" aria-labelledby="education-h">
          <h2 id="education-h" className="law-section__title">Education</h2>
          {EDUCATION.map((e) => (
            <div key={e.place} className="law-edu">
              <p className="law-edu__place"><strong>{e.place}</strong>, {e.faculty}</p>
              <ul className="law-edu__awards">
                {e.awards.map((a) => <li key={a}>{a}</li>)}
              </ul>
              <p className="law-edu__extra"><span className="law-edu__label">Activities:</span> {e.activities}</p>
            </div>
          ))}
        </section>

        <section id="experience" className="law-section" aria-labelledby="experience-h">
          <h2 id="experience-h" className="law-section__title">Experience</h2>
          <ul className="law-exp">
            {EXPERIENCE.map((e) => (
              <li key={e.role} className="law-exp__item">
                <p className="law-exp__head"><span><strong>{e.role}</strong>, {e.org}</span><span className="law-exp__dates">{e.dates}</span></p>
                <p className="law-exp__body">{e.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="volunteering" className="law-section" aria-labelledby="volunteering-h">
          <h2 id="volunteering-h" className="law-section__title">Volunteering</h2>
          <ul className="law-exp">
            {VOLUNTEERING.map((v) => (
              <li key={v.role} className="law-exp__item">
                <p className="law-exp__head"><span><strong>{v.role}</strong>, {v.org}</span><span className="law-exp__dates">{v.dates}</span></p>
                <p className="law-exp__body">{v.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="qualifications" className="law-section" aria-labelledby="qualifications-h">
          <h2 id="qualifications-h" className="law-section__title">Qualifications</h2>
          <ul className="law-exp">
            {QUALIFICATIONS.map((q) => (
              <li key={q.title} className="law-exp__item">
                <p className="law-exp__head"><span><strong>{q.title}</strong>, {q.issuer}</span><span className="law-exp__dates">{q.year}</span></p>
                <p className="law-exp__body">{q.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="law-section" aria-labelledby="skills-h">
          <h2 id="skills-h" className="law-section__title">Skills</h2>
          <ul className="law-list">
            {SKILLS.map((s) => (
              <li key={s.title}><strong>{s.title}</strong> <span className="law-list__note">{s.items}</span></li>
            ))}
          </ul>
        </section>

        <section id="projects" className="law-section" aria-labelledby="projects-h">
          <h2 id="projects-h" className="law-section__title">Projects</h2>
          <ul className="law-work">
            {selected.map((p) => <ProjectItem key={p.slug} p={p} />)}
          </ul>
        </section>

        {writing.length ? (
          <section id="writing" className="law-section" aria-labelledby="writing-h">
            <h2 id="writing-h" className="law-section__title">Writing</h2>
            <ul className="law-list law-list--links">
              {writing.map((w) => (
                <li key={w.key}>
                  {w.internal ? <Link to={w.href}>{w.title}</Link> : <a href={w.href} target="_blank" rel="noopener">{w.title}{NEW_TAB}</a>}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="contact" className="law-section" aria-labelledby="contact-h">
          <h2 id="contact-h" className="law-section__title">Contact</h2>
          <p className="law-contact__line">For internship, clerkship or research enquiries, please use the form below.</p>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
