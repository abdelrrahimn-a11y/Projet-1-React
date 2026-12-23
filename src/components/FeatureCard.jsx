export default function FeatureCard({ number, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card-top">
        <span className="feature-number">{number}</span>
        <span className="feature-symbol" aria-hidden="true">↗</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}