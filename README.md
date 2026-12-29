<p align="center">
  <img alt="" src="src/app/icon.svg" width="56" />
</p>
<h1 align="center">TMDb</h1>
<p align="center">
  Look up movies and TV shows, watch their trailers and keep a watchlist in your browser.
</p>
<p align="center">
  <a href="https://geisiel.com"><b>Portfolio</b></a>
</p>

<p align="center">
  <img alt="Home page with a large movie image above a row of trending titles" src="docs/preview.jpg" width="720" />
</p>

## What you see

- **Home:** what is trending this week, plus the movies and TV shows trending today.
- **Search:** movies or series by name, with more results loading as you scroll.
- **Title page:** score, trailer, overview, cast, reviews and similar titles. Movies also show their Brazilian age rating.
- **Watchlist:** the titles you saved.

Titles and overviews come in English, Portuguese, Spanish, German or French. The menus are in English.

## How it works

Built with Next.js, React and Tailwind CSS. The server asks [TMDB](https://www.themoviedb.org) for the data and keeps each answer for an hour, so the API key never reaches the browser.

There are no accounts. The watchlist is saved in `localStorage`, so it stays in the browser where you made it and is lost if you clear the site's data.

## Running it

You need Node.js 22 or later and a free TMDB API key, which you can create in your [TMDB account settings](https://www.themoviedb.org/settings/api).

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and set `TMDB_API_KEY`.

3. Start the app:

   ```bash
   npm run dev
   ```

It opens at http://localhost:3000.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

[MIT](LICENSE)
