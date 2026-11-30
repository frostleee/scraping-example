import { load } from 'cheerio';

export async function scrapeNews(readHtml) {
  const $ = load(await readHtml('index.html'));
  const links = $('.scrollingVertBody > a').toArray();
  if (!links.length) throw new Error('No news links found in index.html.');

  const articles = [];
  for (const link of links) {
    const href = $(link).attr('href') ?? '';
    if (!/^[\w-]+\.html$/.test(href)) {
      throw new Error('Article links must be HTML filenames in the same folder.');
    }

    const title = $(link).find('dd').text().trim();
    const time = $(link).find('dt').text().trim();
    if (!title || !time) throw new Error(`Missing title or time for ${href}.`);

    const article = load(await readHtml(href));
    const author = article('article > header > .fsSmall > address > a').first().text().trim();
    articles.push({ title, time, author: author || null });
  }
  return articles;
}
