import { useEffect, useRef, useState } from "react";
import { navItems } from "../content";
import ThemeToggle from "./ThemeToggle";

// Must match the mobile breakpoint in App.css (max-width: 700px).
const DESKTOP_QUERY = "(min-width: 701px)";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const linksRef = useRef(null);

  // While the mobile menu is open: keep focus inside it, close on Escape,
  // and close automatically if the viewport grows to the desktop layout.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const background = document.querySelectorAll("main, footer, .skip");
    background.forEach((element) => {
      element.inert = true;
    });
    linksRef.current?.querySelector("a")?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleViewportChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleViewportChange);

    return () => {
      background.forEach((element) => {
        element.inert = false;
      });
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleViewportChange);
    };
  }, [menuOpen]);

  return (
    <header className="top" id="top">
      <nav
        className={menuOpen ? "nav wrap is-open" : "nav wrap"}
        aria-label="Main navigation"
      >
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          Kushal Pathak<span>.</span>
        </a>

        <div className="links" id="site-menu" ref={linksRef}>
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </div>

        <ThemeToggle />

        <button
          type="button"
          className="menu-toggle"
          ref={menuButtonRef}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
