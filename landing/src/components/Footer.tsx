import { SITE } from "../content/site";

// Plain text links only: GitHub, LinkedIn, Substack and Buy me a coffee.
export default function Footer({ icons = true }: { icons?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        {icons ? (
          <ul className="site-footer__links">
            {SITE.contact.map((c) => (
              <li key={c.label}><a href={c.href} target="_blank" rel="noopener">{c.text}<span className="visually-hidden"> (opens in a new tab)</span></a></li>
            ))}
          </ul>
        ) : null}
        <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}</p>
        <p className="site-footer__credit"><a href="https://hark.com" target="_blank" rel="noopener">Theme by Hark Labs<span className="visually-hidden"> (opens in a new tab)</span></a></p>
      </div>
    </footer>
  );
}
