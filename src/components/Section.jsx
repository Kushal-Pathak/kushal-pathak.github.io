export default function Section({ id, index, label, title, children }) {
  const titleId = `${id}-title`;

  return (
    <section className="section" id={id} aria-labelledby={titleId}>
      <div className="label">
        {String(index).padStart(2, "0")} / {label}
      </div>
      <div>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
