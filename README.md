# Edwin Anajemba

Personal site of Edwin Anajemba, full-stack software engineer. I build products end to end, and I have a formal degree in mathematics with research in numerical computation.

**Live:** https://anajembaedwin.github.io

## What is on the site

- **Home**: products I helped build, what you can hire me for, an equation you can play with, work history and a contact form
- **About**: how I work, and education
- **Products and code**: products of my own, and code you can search and filter
- **Games**: Tiny Wars, Daily Bug Hunt and Deploy Rush
- English, French, Portuguese and Spanish

## Built with

React (Create React App) and React Router. It is hosted on GitHub Pages.

## Run it on your computer

```
npm install
npm start
```

Open http://localhost:3000.

## Check it

```
npm test
```

The tests open the pages, use the forms and filters, and make sure every language has every line.

## Put it live

1. Copy `.env.example` to `.env.local` and fill in the keys. Without the Web3Forms key, the contact form opens the visitor's email app instead of sending the message itself. Without the Supabase keys, visits are not counted.
2. Run:

```
npm run deploy
```

This builds the site and publishes the `build` folder to the `gh-pages` branch. The live site updates a minute or two later.

## Where to change things

- **Wording**: `src/i18n/`, one file per language. Change a line in all four.
- **Companies and links**: `src/data/work.js`
- **Work history**: `src/data/jobs.js`. Keep it the same as LinkedIn.
- **Own products**: `src/data/products.js`. Each one needs a logo in `public/logos/<slug>.webp` and a pattern in `src/site/rings.js`. Change its `status` when it moves on.
- **Edwin's logo**: `public/logo.svg`. The browser icons (`favicon.ico` and the `.png` files in `public/`) are the same logo.
- **Code projects**: `src/data/repos.js`
- **Logos**: `public/logos/`. To add one to a job, put the file there and write its name in `jobs.js`.
- **Colours**: the top of `src/index.css`
- **The brass pattern**: `src/site/rings.js`

## Licence

MIT. See `LICENSE`. The site started from the open-source Reactfolio template by Tharindu N. Madhusanka, and that copyright notice is kept as the licence requires.

## Contact

anajembaedwin@gmail.com · [LinkedIn](https://linkedin.com/in/anajembaedwin) · [GitHub](https://github.com/anajembaedwin)
