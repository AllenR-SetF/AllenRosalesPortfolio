import { Link } from 'react-router-dom';
import ProfileBand from '../components/ProfileBand.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { site } from '../data/site.js';

export default function About() {
  usePageTitle('About');
  return (
    <>
      <ProfileBand>
        {site.bio.map((p) => (
          <p key={p} className="profile-tagline">{p}</p>
        ))}
      </ProfileBand>

      <div className="container section about">
        <section aria-labelledby="edu-heading">
          <h2 id="edu-heading">Education</h2>
          {site.education.map((e) => (
            <div key={e.school} className="entry">
              <h3>{e.school}</h3>
              <p>{e.credential}</p>
              <p className="entry-dates">{e.dates}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills</h2>
          <dl className="skill-rows">
            {site.skills.map((row) => (
              <div key={row.group} className="skill-row">
                <dt>{row.group}</dt>
                <dd>
                  <ul className="chips">
                    {row.items.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="vol-heading">
          <h2 id="vol-heading">Volunteer</h2>
          {site.volunteer.map((v) => (
            <div key={v.org} className="entry">
              <h3>
                {v.org}, {v.role}
              </h3>
              <p>{v.detail}</p>
              <p className="entry-dates">{v.dates}</p>
              {v.project && (
                <Link to={`/projects/${v.project}`} className="text-link">
                  See the project <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
