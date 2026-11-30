import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scrapeNews } from './scrape.js';

const directory = process.argv[2] ?? fileURLToPath(new URL('./fixtures/', import.meta.url));
const readHtml = (name) => readFile(join(directory, name), 'utf8');

try {
  console.log(JSON.stringify(await scrapeNews(readHtml), null, 2));
} catch (error) {
  console.error(`Could not parse news: ${error.message}`);
  process.exitCode = 1;
}
