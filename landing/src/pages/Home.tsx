import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import { ABOUT, AREAS, EDUCATION, EXPERIENCE, PROJECTS, SITE, type Project } from "../content/site";
import { findPost, formatShortDate } from "../content/posts";

// Selected work on Home, in reading order. Technical work sits lower in a compact list.
const SELECTED = ["iiq-legacy-fs", "entra-sssd", "bau-lab"];

// Journal posts shown on Home, with a short note on the regulatory angle.
const WRITING: { slug: string; note: string }[] = [
  {
    slug: "from-intent-to-evidence",
    note: "How identity controls can leave proof behind, so a claim about access is backed by the system that holds it.",
  },
  {
    slug: "zero-trust-in-silicon-cobalt-200-neoverse-gdpr",
    note: "An opinion on GDPR Articles 25 and 32: hardware security features count as evidence only once they are checked on the platform.",
  },
];

// Technical write-ups that are not tied to a project card.
const TECH_POSTS: { slug: string; note: string }[] = [
  { slug: "hidden-states-behavioural-time-series", note: "Modelling driver behaviour with regimes, drift and a forward filter. Simulated data." },
];

const andList = (xs: readonly string[]) =>
  xs.length > 1 ? `${xs.slice(0, -1).join(", ").toLowerCase()} and ${xs[xs.length - 1]!.toLowerCase()}` : (xs[0] ?? "").toLowerCase();

function RepoLink({ p }: { p: Project }) {
  return (
    <a className="law-work__repo" href={p.href} target="_blank" rel="noopener">
      View repository on GitHub<span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export default function Home() {
  const selected = SELECTED.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const technical = PROJECTS.filter((p) => p.group === "technical");
  const writing = WRITING.map((w) => ({ ...w, post: findPost(w.slug) })).filter((w) => w.post);
  const techPosts = TECH_POSTS.map((w) => ({ ...w, post: findPost(w.slug) })).filter((w) => w.post);
  return (
    <>
      <main id="main" className="law">
        <a className="skip-link" href="#about">Skip to content</a>

        <section className="law-hero" aria-labelledby="hero-h">
          <h1 id="hero-h" className="law-hero__name">{SITE.name}</h1>
          <p className="law-hero__title">{SITE.positioning}</p>
          <p className="law-hero__affil">{SITE.affiliation}</p>
          <div className="law-hero__actions">
            <a className="law-btn" href="#contact">Get in touch</a>
            {SITE.resume ? (
              <a className="law-btn law-btn--ghost" href={SITE.resume} target="_blank" rel="noopener">CV</a>
            ) : null}
          </div>
        </section>

        <section id="purpose" className="law-section" aria-labelledby="purpose-h">
          <h2 id="purpose-h" className="law-section__title">Purpose</h2>
          <p className="law-purpose">{SITE.purpose}</p>
        </section>

        <section id="about" className="law-section" aria-labelledby="about-h">
          <h2 id="about-h" className="law-section__title">About</h2>
          <div className="law-prose">
            {ABOUT.split("\n\n").map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
          </div>
        </section>

        <section id="areas" className="law-section" aria-labelledby="areas-h">
          <h2 id="areas-h" className="law-section__title">Areas of interest</h2>
          <ul className="law-areas">
            {AREAS.map((a) => (
              <li key={a.title} className="law-area">
                <h3 className="law-area__title">{a.title}</h3>
                <p className="law-area__body">{a.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" className="law-section" aria-labelledby="education-h">
          <h2 id="education-h" className="law-section__title">Education</h2>
          <ul className="law-entries">
            {EDUCATION.map((e) => (
              <li key={e.place} className="law-entry">
                <div className="law-entry__head">
                  <h3 className="law-entry__title">{e.place}</h3>
                  <span className="law-entry__when">{e.when}</span>
                </div>
                <p className="law-entry__sub">{e.detail}</p>
                <p className="law-entry__where">{e.where}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="law-section" aria-labelledby="experience-h">
          <h2 id="experience-h" className="law-section__title">Experience</h2>
          <ul className="law-entries">
            {EXPERIENCE.map((e) => (
              <li key={e.role} className="law-entry">
                <div className="law-entry__head">
                  <h3 className="law-entry__title">{e.role}</h3>
                  {e.when ? <span className="law-entry__when">{e.when}</span> : null}
                </div>
                <p className="law-entry__sub">{e.org}</p>
                <p className="law-entry__body">{e.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="law-section" aria-labelledby="work-h">
          <h2 id="work-h" className="law-section__title">Selected work</h2>
          <ul className="law-work">
            {selected.map((p) => (
              <li key={p.slug} className="law-work__item">
                <p className="law-work__area">{p.label}</p>
                <h3 className="law-work__title">
                  <a href={p.href} target="_blank" rel="noopener">{p.name}<span className="visually-hidden"> (opens in a new tab)</span></a>
                </h3>
                <p className="law-work__body">{p.built}</p>
                {p.architecture?.length ? (
                  <p className="law-work__arch"><span className="law-work__label">Security architecture used:</span> {p.architecture.join(", ")}.</p>
                ) : null}
                <p className="law-work__label">Key concepts</p>
                <ul className="law-work__concepts">
                  {p.concepts.map((c) => <li key={c}>{c}</li>)}
                </ul>
                {p.why ? <p className="law-work__why">{p.why}</p> : null}
                <p className="law-work__links">
                  <RepoLink p={p} />
                  {p.writeup ? <Link className="law-work__repo" to={p.writeup}>Read the write-up</Link> : null}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="law-section" aria-labelledby="writing-h">
          <h2 id="writing-h" className="law-section__title">Writing</h2>
          <ul className="law-writing">
            {writing.map(({ slug, note, post }) => (
              <li key={slug} className="law-writing__item">
                <h3 className="law-writing__title"><Link to={`/blog/${slug}/`}>{post!.title}</Link></h3>
                <p className="law-writing__body">{note}</p>
                <p className="law-writing__meta"><time dateTime={post!.date}>{formatShortDate(post!.date)}</time></p>
              </li>
            ))}
          </ul>
          <p className="law-more"><Link to="/blog/">All journal entries</Link></p>
        </section>

        <section id="technical" className="law-section law-section--minor" aria-labelledby="technical-h">
          <h2 id="technical-h" className="law-section__title law-section__title--minor">Technical work</h2>
          <ul className="law-tech">
            {technical.map((p) => (
              <li key={p.slug}>
                <a href={p.href} target="_blank" rel="noopener">{p.name}<span className="visually-hidden"> (opens in a new tab)</span></a>
                <span className="law-tech__note">{p.label}. {p.built} Key concepts: {andList(p.concepts)}.{p.why ? ` ${p.why}` : ""}</span>
                {p.writeup ? <Link className="law-tech__extra" to={p.writeup}>Write-up</Link> : null}
              </li>
            ))}
            {techPosts.map(({ slug, note, post }) => (
              <li key={slug}>
                <Link to={`/blog/${slug}/`}>{post!.title.split(":")[0]}</Link>
                <span className="law-tech__note">{note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="law-section" aria-labelledby="contact-h">
          <h2 id="contact-h" className="law-section__title">Contact</h2>
          <p className="law-contact__line">For study, internship or research conversations, send a message here or reach me on LinkedIn.</p>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
