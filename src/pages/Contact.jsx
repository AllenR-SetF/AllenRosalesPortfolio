import ProfileBand from '../components/ProfileBand.jsx';
import usePageTitle from '../components/usePageTitle.js';
import { site } from '../data/site.js';

export default function Contact() {
  usePageTitle('Contact');
  const githubHandle = site.github.replace(/^https?:\/\/(www\.)?/, '');
  return (
    <>
      <ProfileBand>
        <p className="profile-tagline">
          The quickest way to reach me is email.
        </p>
      </ProfileBand>

      <section className="container section contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <dl className="contact-list">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd><a href={site.github} target="_blank" rel="noopener">{githubHandle}</a></dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
        <div className="btn-row">
          <a className="btn btn-primary" href={`mailto:${site.email}`}>Send an email</a>
          <a className="btn btn-outline" href={site.resume} download>Download resume</a>
        </div>
      </section>
    </>
  );
}
