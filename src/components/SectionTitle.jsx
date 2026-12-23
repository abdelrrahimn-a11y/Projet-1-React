export default function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      <p className="eyebrow"><span className="eyebrow-dot" />{kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  );
}