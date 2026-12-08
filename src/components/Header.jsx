import { useEffect, useState } from "react";
import { BrandMark } from "./BrandMark";

const links = [
  ["Benchmarks", "#benchmarks"],
  ["Method", "#method"],
  ["Software", "#software"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    if (open) {
      document.body.style.overflow = "hidden";
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
    } else {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className={open ? "site-header menu-open" : "site-header"}>
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="Practice Mode Labs home">
          <BrandMark size={24} />
          <span>Practice Mode Labs</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="button button-small header-cta" href="/stronghold-bench/">
          Stronghold Bench
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="menu-lines" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          <div className="shell mobile-menu-inner">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a className="button button-primary" href="/stronghold-bench/" onClick={() => setOpen(false)}>
              Stronghold Bench
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
