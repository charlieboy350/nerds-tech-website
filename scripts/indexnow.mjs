/**
 * Tells Bing (and through it ChatGPT search, Copilot and other engines that
 * use IndexNow) which pages are new or changed, so they are recrawled within
 * hours instead of weeks.
 *
 * Usage, after a deploy:  npm run indexnow
 * Optional: pass URLs to submit only those, e.g.
 *   npm run indexnow -- https://www.nerdstech.co/blog/some-post
 *
 * The key file lives at public/<KEY>.txt and must stay deployed.
 */
const HOST = "www.nerdstech.co";
const KEY = "bf173ec1ddc442c1717e9b0ca51618f3";

async function sitemapUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const urlList = process.argv.slice(2).length ? process.argv.slice(2) : await sitemapUrls();

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: submitted ${urlList.length} URLs, response ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) process.exit(1);
