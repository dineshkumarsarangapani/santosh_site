import { parseFrontMatter, buildPosts, getPost } from '../site/lib/blog';

describe('parseFrontMatter', () => {
  test('reads fields and arrays', () => {
    const raw = '---\ntitle: Hello: world\ndate: 2026-12-01\nsummary: Short\ntags: [pricing, health]\n---\n# Body';
    const { data, body } = parseFrontMatter(raw);
    expect(data).toEqual({ title: 'Hello: world', date: '2026-12-01', summary: 'Short', tags: ['pricing', 'health'] });
    expect(body.trim()).toBe('# Body');
  });
  test('no front matter', () => {
    const { data, body } = parseFrontMatter('Just text');
    expect(data).toEqual({});
    expect(body).toBe('Just text');
  });
});

describe('buildPosts', () => {
  const files = {
    '../content/blog/older.md': '---\ntitle: Older\ndate: 2026-11-01\n---\nA',
    '../content/blog/newer.md': '---\ntitle: Newer\ndate: 2026-12-01\n---\nB',
    '../content/blog/my-post.md': 'No front matter here',
    '../content/blog/secret.md': '---\ntitle: Secret\ndate: 2026-12-05\ndraft: true\n---\nC',
  };
  const posts = buildPosts(files);
  test('newest first, undated last, drafts excluded', () => {
    expect(posts.map((p) => p.slug)).toEqual(['newer', 'older', 'my-post']);
  });
  test('title falls back to slug', () => {
    expect(posts[2].title).toBe('my-post');
    expect(posts[2].date).toBeNull();
    expect(posts[2].tags).toEqual([]);
  });
  test('body rendered to html', () => {
    expect(posts[0].html).toContain('<p>B</p>');
  });
  test('getPost finds by slug and returns undefined when missing', () => {
    expect(getPost('newer', posts).title).toBe('Newer');
    expect(getPost('missing', posts)).toBeUndefined();
  });
});
