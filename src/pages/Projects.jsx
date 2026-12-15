import { useSearchParams } from 'react-router-dom';
import ProfileBand from '../components/ProfileBand.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { projects } from '../data/projects.js';
import { site, categories } from '../data/site.js';

export default function Projects() {
  usePageTitle();
  const [params, setParams] = useSearchParams();
  const active = categories.includes(params.get('filter')) ? params.get('filter') : 'All';

  const available = categories.filter(
    (c) => c === 'All' || projects.some((p) => p.categories.includes(c))
  );
  const shown = active === 'All' ? projects : projects.filter((p) => p.categories.includes(active));

  const choose = (c) => {
    setParams(c === 'All' ? {} : { filter: c }, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <ProfileBand>
        <p className="profile-tagline">{site.tagline}</p>
        <ul className="chips" aria-label="Key skills">
          {site.headlineSkills.map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>
      </ProfileBand>

      <section className="container section" aria-labelledby="projects-heading">
        <div className="section-head">
          <h2 id="projects-heading">Projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {available.map((c) => (
              <button
                key={c}
                className="pill"
                aria-pressed={c === active}
                onClick={() => choose(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </p>
        <div className="grid">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} project={p} position={i} />
          ))}
        </div>
      </section>
    </>
  );
}
