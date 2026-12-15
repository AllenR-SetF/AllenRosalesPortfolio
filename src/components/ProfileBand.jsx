import Photo from './Photo.jsx';
import { site } from '../data/site.js';

export default function ProfileBand({ children, heading = 'h1' }) {
  const H = heading;
  return (
    <section className="profile-band">
      <div className="container profile-inner">
        <Photo />
        <div className="profile-text">
          <H className="profile-name">{site.name}</H>
          <p className="profile-meta">
            {site.title} · {site.location}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
