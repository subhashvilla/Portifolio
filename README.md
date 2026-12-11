# Subhash Villa — Portfolio

A responsive single-page portfolio built with React, Vite, and CSS. Project case
studies, technical stacks, and links are maintained in `src/data/portfolio.js`.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with
`npm run preview`.

## Personal assets and project links

- Add the portrait image at `public/profile.png`. A monogram fallback is shown
  when the image is unavailable.
- Add the résumé PDF at `public/resume.pdf` for the hero download link.
- Update each project’s `githubUrl` and `liveUrl` in
  `src/data/portfolio.js` as project-specific links become available.
- The contact form opens a prefilled email in the visitor’s default mail app;
  it does not submit to a server.
