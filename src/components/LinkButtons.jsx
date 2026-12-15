export default function LinkButtons({ links }) {
  if (!links.length) return null;
  return (
    <div className="btn-row">
      {links.map((l, i) => (
        <a
          key={l.label}
          className={`btn ${i === 0 ? 'btn-primary' : 'btn-outline'}`}
          href={l.url}
          target="_blank"
          rel="noopener"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
