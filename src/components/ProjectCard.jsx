import { Link } from 'react-router-dom';

const tones = ['mauve', 'taupe', 'ash'];

export default function ProjectCard({ project, position }) {
  const tone = tones[position % tones.length];
  return (
    <article className={`card card-${tone}`}>
      <div className="card-top">
        <span className="card-index">{project.index}</span>
        <span className="card-year">{project.year}</span>
      </div>
      <h3 className="card-title">
        <Link to={`/projects/${project.slug}`} className="card-link">
          {project.name}
        </Link>
      </h3>
      <p className="card-stack">{project.stack.join(' · ')}</p>
      {project.links.length > 0 && (
        <ul className="card-links">
          {project.links.map((l) => (
            <li key={l.label}>
              <a href={l.url} target="_blank" rel="noopener">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
