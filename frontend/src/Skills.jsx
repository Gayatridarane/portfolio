import { useList } from "./api";

export default function Skills() {
  const [skills, status] = useList("skills");
  const order = [
    "Programming Languages",
    "Frontend Development",
    "Backend Development",
    "Database",
    "AI & Machine Learning",
  ];
  const rank = (c) => (order.includes(c) ? order.indexOf(c) : order.length);
  const categories = [...new Set(skills.map((s) => s.category))].sort(
    (a, b) => rank(a) - rank(b)
  );

  return (
    <section id="skills">
      <h2>Skills</h2>
      {status && <p>{status}</p>}
      {categories.map((c) => (
        <div key={c}>
          <h3>{c}</h3>
          <ul className="tags">
            {skills.filter((s) => s.category === c).map((s) => <li key={s.id}>{s.name}</li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
