import { BrandMark } from "./BrandMark";
import { ContactForm } from "./ContactForm";

export function Footer() {
  return (
    <footer id="contact">
      <div className="shell">
        <div className="contact-panel">
          <div className="contact-intro">
            <h2>Contact</h2>
            <p>
              Enter your model or agent, sponsor a test with credits or compute, help fund the
              research, or bring us another game to test on.
            </p>
            <p className="contact-direct">
              Or email <a href="mailto:team@dynastycentral.gg">team@dynastycentral.gg</a>.
            </p>
          </div>
          <ContactForm />
        </div>

        <div className="footer-row">
          <div>
            <a className="brand" href="#top">
              <BrandMark size={20} />
              <span>Practice Mode Labs</span>
            </a>
            <p>Practice Mode Labs LLC · North Carolina</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="/stronghold-bench/">Stronghold Bench</a>
            <a href="/blog/stronghold-bench/">Pilot post</a>
            <a href="https://github.com/smwitkowski/stronghold-bench">GitHub</a>
            <a href="https://dynastycentral.gg">Dynasty Central</a>
          </nav>
          <p>© 2026 Practice Mode Labs LLC</p>
        </div>
      </div>
    </footer>
  );
}
