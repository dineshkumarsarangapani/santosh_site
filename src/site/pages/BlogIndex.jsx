import { Link } from 'react-router-dom';
import { posts as allPosts } from '../lib/blog';
import { formatDate } from '../lib/date';
import Eyes from '../components/Eyes';

export default function BlogIndex({ posts = allPosts }) {
  return (
    <section className="section container narrow">
      <p className="kicker">Writing</p>
      <h1 className="with-eyes">Notes and articles <Eyes /></h1>
      <p className="muted">On health insurance, pricing, claims and fraud.</p>
      {posts.length === 0 ? (
        <p className="empty">First posts coming soon</p>
      ) : (
        <ul className="post-list">
          {posts.map((p) => (
            <li key={p.slug} data-look>
              {p.date && <time dateTime={p.date}>{formatDate(p.date)}</time>}
              <h2><Link to={`/blog/${p.slug}`}>{p.title}</Link></h2>
              {p.summary && <p>{p.summary}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
