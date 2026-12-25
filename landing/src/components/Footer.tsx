import { SITE } from "../content/site";

// Small monochrome icons: GitHub, LinkedIn, Substack and Buy me a coffee (footer only).
export default function Footer({ icons = true }: { icons?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        {icons ? (
          <ul className="site-footer__links">
            {SITE.contact.map((c) => (
              <li key={c.label}>
                <a className="site-footer__icon" href={c.href} target="_blank" rel="noopener" title={c.text}>
                  {c.icon ? <img src={c.icon} alt="" width={18} height={18} /> : null}
                  <span className="visually-hidden">{c.text} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}</p>
        <p className="site-footer__credit"><a href="https://hark.com" target="_blank" rel="noopener">Theme by Hark Labs<span className="visually-hidden"> (opens in a new tab)</span></a></p>
      </div>
    </footer>
  );
}
