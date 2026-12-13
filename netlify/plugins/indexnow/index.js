// Tells Bing (and other IndexNow search engines) that the site changed,
// after each successful production build. Never fails the build.
import { readFile } from 'node:fs/promises';
import process from 'node:process';

const KEY = 'e87a1fb491eae6030ddeb84c1e9af2e9';
const HOST = 'drsantoshkumar.com';

export const onSuccess = async ({ constants }) => {
  if (process.env.CONTEXT !== 'production') return;
  try {
    const xml = await readFile(`${constants.PUBLISH_DIR}/sitemap.xml`, 'utf8');
    const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: sent ${urlList.length} URLs, status ${res.status}`);
  } catch (err) {
    console.log(`IndexNow: skipped (${err.message})`);
  }
};
