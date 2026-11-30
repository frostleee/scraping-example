import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { scrapeNews } from './scrape.js';

test('CLI prints the local articles as JSON', () => {
  const result = spawnSync(process.execPath, ['index.js'], {
    cwd: new URL('./', import.meta.url),
    encoding: 'utf8',
  });

  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), [
    { title: 'City park reopens after renovation', time: '09:30', author: 'Alex Rivera' },
    { title: 'Museum opens a new exhibition', time: '11:15', author: 'Sam Lee' },
  ]);
});

test('CLI fails with a message and no JSON if the input folder is missing', () => {
  const result = spawnSync(process.execPath, ['index.js', 'fixtures/missing'], {
    cwd: new URL('./', import.meta.url),
    encoding: 'utf8',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Could not parse news/);
  assert.equal(result.stdout, '');
});

test('an article without a byline is retained', async () => {
  const list = '<div class="scrollingVertBody"><a href="article.html"><dl><dt>10:00</dt><dd>Title</dd></dl></a></div>';
  const items = await scrapeNews(async (name) => name === 'index.html' ? list : '<article>No author</article>');
  assert.deepEqual(items, [{ title: 'Title', time: '10:00', author: null }]);
});

test('rejects a link outside the fixture folder before reading it', async () => {
  for (const href of ['../article.html', 'https://example.org/article.html']) {
    await assert.rejects(scrapeNews(async (name) => {
      assert.equal(name, 'index.html');
      return `<div class="scrollingVertBody"><a href="${href}">Title</a></div>`;
    }), /same folder/);
  }
});

test('fails clearly if the listing markup does not match', async () => {
  await assert.rejects(scrapeNews(async () => '<p>No links</p>'), /No news links/);
});
