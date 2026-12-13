import { Link, useParams } from 'react-router-dom';
import { posts as allPosts, getPost } from '../lib/blog';
import { formatDate } from '../lib/date';
import ReadingBar from '../components/ReadingBar';

export default function BlogPost({ posts = allPosts }) {
  const { slug } = useParams();
  const post = getPost(slug, posts);
  if (!post) {
    return (
      <section className="section container narrow">
        <h1>Post not found</h1>
        <p>This post may have moved or been removed.</p>
        <Link className="btn btn-primary" to="/blog">Back to blog</Link>
      </section>
    );
  }
  return (
    <article className="section container narrow post">
      <ReadingBar />
      <Link className="text-link" to="/blog">← All posts</Link>
      <h1>{post.title}</h1>
      <p className="post-meta">
        {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
        {post.tags.length > 0 && <span> · {post.tags.join(', ')}</span>}
      </p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
