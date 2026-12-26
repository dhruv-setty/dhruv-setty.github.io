import { SITE } from "../content/site";

// Footer: copyright line only (Dhruv, 2026-12-26).
export default function Footer(_props: { icons?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__copy">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
