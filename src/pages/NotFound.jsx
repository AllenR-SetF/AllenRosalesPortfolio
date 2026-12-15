import { Link } from 'react-router-dom';
import usePageTitle from '../components/usePageTitle.js';

export default function NotFound() {
  usePageTitle('Not found');
  return (
    <section className="container section not-found">
      <p className="eyebrow">404</p>
      <h1>This page doesn't exist.</h1>
      <Link to="/" className="btn btn-primary">Back to projects</Link>
    </section>
  );
}
