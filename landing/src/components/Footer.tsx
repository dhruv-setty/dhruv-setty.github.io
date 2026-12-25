import { SITE } from "../content/site";

// Professional footer: name and affiliation, LinkedIn and Buy me a coffee as text links, copyright line.
const FOOTER_LINKS = SITE.contact.filter((c) => c.label === "LinkedIn" || c.label === "Buy me a coffee");

export default function Footer(_props: { icons?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__row">
          <div className="site-footer__id">
            <p className="site-footer__name">{SITE.name}</p>
            <p className="site-footer__role">Law Student, University of Waikato</p>
          </div>
          <ul className="site-footer__links">
            {FOOTER_LINKS.map((c) => (
              <li key={c.label}>
                <a className="site-footer__link" href={c.href} target="_blank" rel="noopener">
                  {c.text}<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
