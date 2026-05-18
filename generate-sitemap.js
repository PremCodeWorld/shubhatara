const { SitemapStream, streamToPromise } = require('sitemap');
const { createWriteStream } = require('fs');

const links = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.7 },
  { url: '/contact', changefreq: 'monthly', priority: 0.7 },
  { url: '/blog', changefreq: 'monthly', priority: 0.7 },
  { url: '/gallery', changefreq: 'monthly', priority: 0.7 },
  { url: '/facility', changefreq: 'monthly', priority: 0.7 },



];

async function generateSitemap() {
  const sitemap = new SitemapStream({ hostname: 'https://bikashkumarthakur.com.np' });

  const writeStream = createWriteStream('./public/sitemap.xml');

  sitemap.pipe(writeStream);

  links.forEach(link => sitemap.write(link));
  sitemap.end();

  await streamToPromise(sitemap);
}

generateSitemap();