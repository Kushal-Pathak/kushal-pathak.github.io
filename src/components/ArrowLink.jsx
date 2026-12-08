const OPENS_NEW_TAB = /^https?:\/\/|\.pdf$/;

export default function ArrowLink({ href, subtle = false, children }) {
  const external = OPENS_NEW_TAB.test(href);

  return (
    <a
      className={subtle ? "arrow subtle" : "arrow"}
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      <span
        className={external ? "arrow-icon is-external" : "arrow-icon"}
        aria-hidden="true"
      >
        {external ? "↗" : "→"}
      </span>
    </a>
  );
}
