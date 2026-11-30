# Scraping Example

A small Node.js and Cheerio demo that extracts news titles, times, and authors from HTML and prints them as JSON. The bundled pages are fictional; the demo does not make network requests.

## Quick start

Use Node.js 22 or newer.

```sh
npm ci
npm start
npm test
```

Example record:

```json
{
  "title": "City park reopens after renovation",
  "time": "09:30",
  "author": "Alex Rivera"
}
```

## How it works

1. Read `fixtures/index.html` and extract each news item's title, time, and link.
2. Read the corresponding local article and extract its byline. A missing byline is returned as `null`.
3. Print the records as a JSON array in listing order.

To try your own HTML with the same structure, put an `index.html` and its linked article files in one folder and run `npm start -- ./path-to-folder`. See [`fixtures/`](fixtures/) for the expected markup and [`scrape.js`](scrape.js) for the selectors. Links must be simple local filenames such as `city-park.html`.

The original 2020 example used Puppeteer to visit a live news site. This version keeps the listing-to-article workflow but runs against local HTML, without a browser, proxy, or third-party site.

## Try it as an exercise

Change an article's author in a fixture and compare the output of `npm start`.
Then remove the byline and see why the parser returns `null`. To practice writing
selectors, add another field to a fixture, extract it in `scrape.js`, and update
the expected output in `scrape.test.js`.

## License

This is an educational example released under the [MIT License](LICENSE).
The license also permits reuse outside educational settings.
