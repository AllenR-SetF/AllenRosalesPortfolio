import { Link, useParams } from 'react-router-dom';
import LinkButtons from '../components/LinkButtons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { getProject } from '../data/projects.js';
import NotFound from './NotFound.jsx';

function Media({ project }) {
  if (project.video) {
    return (
      <div className="media media-video">
        <iframe
          src={project.video}
          title={`${project.name} demo video`}
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }
  if (project.screenshots?.length) {
    return (
      <div className="media media-shots">
        {project.screenshots.map((s, i) => (
          <img
            key={s.src || s}
            src={`${import.meta.env.BASE_URL}${(s.src || s).replace(/^\//, '')}`}
            alt={s.alt || `${project.name} screenshot ${i + 1}`}
            loading="lazy"
          />
        ))}
      </div>
    );
  }
  return (
    <div className="media media-empty">
      <span className="media-index" aria-hidden="true">{project.index}</span>
      <p>Demo video and screenshots coming soon.</p>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageTitle(project?.name);
  if (!project) return <NotFound />;

  return (
    <article className="container detail">
      <Link to="/" className="back-link">
        <span aria-hidden="true">←</span> All projects
      </Link>
      <p className="eyebrow">
        {project.categories.join(' · ')} <span aria-hidden="true">—</span> {project.team}
      </p>
      <h1 className="detail-title">{project.name}</h1>

      <Media project={project} />

      <div className="detail-body">
        <div className="detail-main">
          <section>
            <h2>Summary</h2>
            <p>{project.summary}</p>
          </section>
          <section>
            <h2>My role</h2>
            <p className="role-line">
              <strong>{project.role}</strong>
              <span>{project.dates}</span>
            </p>
            <ul className="bullets">
              {project.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
          {project.results && (
            <section className="results">
              <p>{project.results}</p>
            </section>
          )}
        </div>
        <aside className="detail-side">
          <h2>Stack</h2>
          <ul className="chips chips-tags">
            {project.stack.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
          <p className="side-year">{project.year}</p>
          <LinkButtons links={project.links} />
        </aside>
      </div>
    </article>
  );
}
