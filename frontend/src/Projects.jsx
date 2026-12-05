import { useList } from "./api";

export default function Projects() {
  const [projects, status] = useList("projects");

  return (
    <section id="projects">
      <h2>Projects</h2>
      {status && <p>{status}</p>}
      <div className="grid">
        {projects.map((p) => (
          <article key={p.id} className="card">
            {p.image && <img src={p.image} alt={p.title} />}
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tech_stack.split(",").map((t) => <li key={t}>{t.trim()}</li>)}
            </ul>
            <p className="links">
              {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer">Code</a>}
              {p.live_url && <a href={p.live_url} target="_blank" rel="noreferrer">Live demo</a>}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
