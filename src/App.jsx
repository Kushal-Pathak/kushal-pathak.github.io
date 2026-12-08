import profileImage from "./assets/images/profile.png";
import ArrowLink from "./components/ArrowLink";
import Header from "./components/Header";
import { TechIcon } from "./components/Icons";
import Section from "./components/Section";
import {
  contactLinks,
  education,
  experience,
  links,
  projects,
  technologies,
  toolkit,
} from "./content";
import "./App.css";

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Header />

      <main className="wrap" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">Software engineer / Nepal</p>
          <h1 id="hero-title">
            Full-stack Engineer
            <br />
            <span>&amp;</span> AI Practitioner.
          </h1>
          <p className="intro">
            I design and build software that solves real problems.
            <br />
            Interested in backend systems, data science and applied AI.
          </p>

          <ul className="tech" aria-label="Selected technologies">
            {technologies.map(({ name, icon }) => (
              <li key={name}>
                <TechIcon name={icon} />
                {name}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <ArrowLink href="#work">View selected work</ArrowLink>
            <ArrowLink href={links.resume} subtle>
              Resume
            </ArrowLink>
            <ArrowLink href={links.github} subtle>
              GitHub
            </ArrowLink>
          </div>
        </section>

        <Section
          id="experience"
          index={1}
          label="Experience"
          title="Professional work."
        >
          <div className="entries">
            {experience.map(({ organization, role, description }) => (
              <article className="entry" key={organization}>
                <h3>{organization}</h3>
                <div className="meta">{role}</div>
                {description && <p>{description}</p>}
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="work"
          index={2}
          label="Selected work"
          title="Things I've built."
        >
          <div className="projects">
            {projects.map(({ title, description, tags, href }, i) => (
              <a
                className="project"
                href={href}
                target="_blank"
                rel="noreferrer"
                key={href}
              >
                <span className="project-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="tags">{tags.join(" / ")}</div>
                  <span className="sr-only"> (opens in a new tab)</span>
                </div>
                <span className="go" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>

          <div className="more-link">
            <ArrowLink href={links.repositories}>All repositories</ArrowLink>
          </div>
        </Section>

        <Section id="stack" index={3} label="Technology" title="My toolkit.">
          <ul className="stack">
            {toolkit.map(({ title, items }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{items}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="about" index={4} label="About" title="Always learning.">
          <div className="about-intro">
            <img
              className="portrait"
              src={profileImage}
              alt="Portrait of Kushal Pathak"
              width="88"
              height="88"
              loading="lazy"
              decoding="async"
            />
            <p>
              I'm Kushal Pathak, a software engineer interested in
              understanding how systems work and translating ideas into useful
              software. My interests span full-stack engineering, backend
              architecture, data science and applied AI.
            </p>
          </div>

          <div className="entries education">
            {education.map(({ degree, meta }) => (
              <article className="entry" key={degree}>
                <h3>{degree}</h3>
                <div className="meta">{meta}</div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" index={5} label="Contact" title="Let's connect.">
          <p>
            Interested in software engineering, meaningful projects and
            conversations about technology.
          </p>
          <div className="contact-links">
            {contactLinks.map(({ label, href }) => (
              <ArrowLink key={label} href={href}>
                {label}
              </ArrowLink>
            ))}
          </div>
        </Section>
      </main>

      <footer className="footer wrap">
        <span>© {CURRENT_YEAR} Kushal Pathak</span>
        <a href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}

export default App;
