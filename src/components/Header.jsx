import { navItems } from "../content";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="top" id="top">
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="#top">
          Kushal Pathak<span>.</span>
        </a>

        <div className="links">
          {navItems.map(({ id, label }) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>

        <ThemeToggle />
      </nav>
    </header>
  );
}
