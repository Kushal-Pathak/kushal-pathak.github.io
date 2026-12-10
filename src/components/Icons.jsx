export function TechIcon({ name }) {
  switch (name) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 9V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4" />
          <path d="M12 9H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3M12 15h7a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3" />
          <circle cx="11" cy="6" r="1" fill="currentColor" stroke="none" />
          <circle cx="13" cy="18" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11" ry="4.5" />
          <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 16V8l8 10V8" />
        </svg>
      );
    case "typescript":
      return (
        <span className="glyph" aria-hidden="true">
          TS
        </span>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2 21 7v10l-9 5-9-5V7z" />
          <path d="M8 9v6m0-3 4 3V9m3 0h3v3h-3v3h3" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2c-1 4-7 7-7 12a7 7 0 0 0 14 0c0-5-6-8-7-12Zm0 11v9" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
        </svg>
      );
    default:
      return null;
  }
}

export function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6Z" />
    </svg>
  );
}
