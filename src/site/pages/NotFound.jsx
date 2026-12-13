import { Link } from 'react-router-dom';
import Eyes from '../components/Eyes';

export default function NotFound() {
  return (
    <section className="section container narrow lost">
      <Eyes className="eyes-big" />
      <h1>Page not found</h1>
      <p>We looked everywhere. This page has wandered off.</p>
      <Link className="btn btn-primary" to="/">Back to home</Link>
    </section>
  );
}
