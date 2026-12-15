import { site } from '../data/site.js';

export default function Photo({ size = 'lg' }) {
  const initials = site.name.split(' ').map((w) => w[0]).join('');
  return (
    <div className={`photo photo-${size}`}>
      {site.photo ? (
        <img src={site.photo} alt={`Portrait of ${site.name}`} />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
}
