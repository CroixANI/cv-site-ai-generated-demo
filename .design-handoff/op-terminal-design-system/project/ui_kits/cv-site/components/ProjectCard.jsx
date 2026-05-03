// ProjectCard.jsx — bordered project tile with chips
export default function ProjectCard({ title, org, description, tech = [] }) {
  return (
    <article className="project-card">
      <header>
        <h3>{title}</h3>
        <span className="org">[ {org} ]</span>
      </header>
      <p>{description}</p>
      <ul className="chips" role="list">
        {tech.map(t => <li key={t} className="chip">#{t}</li>)}
      </ul>
    </article>
  );
}
