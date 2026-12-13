# How to publish a blog post

1. On github.com, open this repository and go to the folder `src/content/blog`.
2. Click **Add file → Create new file**.
3. Name the file with short words joined by hyphens, ending in `.md`.
   The name becomes the web address. Example: `pricing-pmi-in-the-uk.md` → `drsantoshkumar.com/blog/pricing-pmi-in-the-uk`
4. Paste this at the top and fill it in:

   ```
   ---
   title: Pricing PMI in the UK
   date: 2026-12-20
   summary: One or two sentences shown on the blog list.
   tags: [pricing, health insurance]
   ---
   ```

5. Write the post underneath. Formatting:
   - `## Heading` for a heading
   - `**bold**` for bold, `*italic*` for italic
   - `- item` for a bullet list
   - `[link text](https://example.com)` for a link
6. Click **Commit changes**. Netlify rebuilds the site and the post is live in about a minute.

**To hide a post** without deleting it, add `draft: true` under the date line.

**To edit or delete a post**, open its file in `src/content/blog` and use the pencil (edit) or the bin (delete) icon.

Dates must be written as `YYYY-MM-DD`. Posts show newest first.
