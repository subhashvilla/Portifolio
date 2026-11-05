# Subhash Portfolio

A simple, responsive starting point for Subhash Villa's personal portfolio. It is
built with React, JavaScript, and Vite, with plain CSS for styling.

## Getting started

Make sure Node.js and npm are installed, then run these commands from the project
root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite to view the site. To create and preview a
production build, run:

```bash
npm run build
npm run preview
```

## Project structure

```text
public/            Static files served as-is (including images and favicon)
src/
  assets/           Files imported by JavaScript or CSS
  components/       Reusable interface pieces
  sections/         Larger page sections
  data/             Content kept separate from presentation
  hooks/            Reusable React hooks
  styles/           Global styles
  App.jsx           Main page layout
  main.jsx          React application entry point
```

The welcome message lives in `src/components/Welcome.jsx`; the page layout is in
`src/App.jsx`, and shared styles are in `src/styles/global.css`.
