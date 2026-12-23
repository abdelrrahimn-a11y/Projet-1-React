import SectionTitle from "./SectionTitle.jsx";

const points = ["Vite + React", "JSX & props", "CSS responsive", "Livraison GitHub"];

export default function Project() {
  return (
    <section className="project-section section-pad" id="projet">
      <div className="container project-grid">
        <div className="project-copy">
          <SectionTitle
            kicker="PROJET DU SPRINT 02"
            title="Une landing page en React."
            text="Mets en pratique les fondamentaux de React en construisant une vraie page web, structurée et responsive."
            light
          />
          <ul className="project-points">
            {points.map((point) => (
              <li key={point}><span className="check-icon">✓</span>{point}</li>
            ))}
          </ul>
        </div>

        <div className="code-window" aria-label="Exemple de code React">
          <div className="code-window-bar">
            <span>APP.JSX</span>
            <div className="window-dots"><i /><i /><i /></div>
          </div>
          <pre><code>
<span className="code-purple">function</span> <span className="code-yellow">App</span>() {"{"}
{"\n"}  <span className="code-purple">return</span> (
{"\n"}    &lt;<span className="code-blue">main</span>&gt;
{"\n"}      &lt;<span className="code-green">Hero</span> /&gt;
{"\n"}      &lt;<span className="code-green">Program</span> /&gt;
{"\n"}      &lt;<span className="code-green">Project</span> /&gt;
{"\n"}    &lt;/<span className="code-blue">main</span>&gt;
{"\n"}  );
{"\n"}{"}"}
          </code></pre>
          <div className="code-status"><span><i /> Build successful</span><span>React · JSX</span></div>
        </div>
      </div>
    </section>
  );
}