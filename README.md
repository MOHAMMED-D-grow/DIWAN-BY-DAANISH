# DIWAN BY DAANISH — *A Curse in 1575: The Leal Effect*

> *“Thus began the Confessions of Sir D. Everhart and the Tale of Princess Celestine Thornrose.”*  
> **Written by Daanish** · *“Every verse leaves a trace of the soul.”*

An interactive 1575 literary manuscript and gothic poetry application built with React, TypeScript, Tailwind CSS, and Motion.

---

## 1. Local Setup & Development

### Prerequisites
- Node.js 18+ and npm

### Install Dependencies
```bash
npm install
```

### Start the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### Build for Production
```bash
npm run build
```
The static production bundle is output to the `dist/` directory.

---

## 2. How to Replace Sample Poems With Your Own Writing

All poetry and chapter definitions live in a single, cleanly structured file:
**`src/data/poems.ts`**

### Adding or Editing a Poem
Open `src/data/poems.ts` and locate the `POEMS` array. Each poem follows this structure:

```ts
{
  id: 'your-unique-poem-slug',        // Used in shareable URLs: #/poem/your-unique-poem-slug
  folio: 'Folio I · Recto',           // Displayed in the upper corner of the left page
  title: 'Your Poem Title',
  chapterId: 'the-beginning',         // One of: 'the-beginning' | 'the-beloved' | 'the-ruins' | 'the-unspoken' | 'the-eternal' | 'the-letters'
  date: 'Autumn, Anno 1575',          // Optional date or composition note
  description: 'A short note or context displayed on the left manuscript page.',
  tags: ['Longing', 'Midnight'],      // Optional thematic tags for search & filtering
  isSample: false,                    // Set to false (or omit) for your own original poems
  content: `First line of stanza one,
Second line of stanza one,

First line of stanza two,
Second line of stanza two.`,
}
```
- **Line breaks & stanza spacing**: Anything inside the backticks (`` `...` ``) preserves exact line breaks and blank lines between stanzas automatically.
- **Reorganising or deleting poems**: Reorder objects in the `POEMS` array to change page order, or delete sample objects you no longer need.

---

## 3. Customising Character Introductions, Unsent Letters & The Poet’s Chamber

- **Character Introductions (`src/data/characters.ts`)**: Edit `CHARACTERS` to update the introductions or replace the portraits for **Sir D. Everhart** and **Princess Celestine Thornrose**. To use your own portrait images, place them in `public/` (e.g., `public/everhart.jpg` and `public/celestine.jpg`) and set `portraitUrl: './everhart.jpg'` in `src/data/characters.ts`.
- **The Unsent Letters (`src/data/letters.ts`)**: Edit `UNSENT_LETTERS` to add or replace prose letters, recipient inscriptions, wax seal initials (`sealInitials`), and wax colors (`'crimson' | 'bronze' | 'obsidian'`).
- **The Poet’s Chamber (`src/data/poet.ts`)**: Edit `POET_PROFILE` to replace the biography paragraphs (`biographyParagraphs`), writing philosophy, and author portrait (`portraitUrl`). Place your portrait image in `public/portrait.jpg` and set `portraitUrl: './portrait.jpg'`.

---

## 4. Deploying to GitHub Pages or Static Hosting

This project uses relative asset paths (`base: './'` in `vite.config.ts`) and URL hash routing (`#/poem/<id>`, `#/chapters`, `#/poems`, `#/bookmarks`, `#/letters`, `#/poet`), so direct links to individual poems work on GitHub Pages, Netlify, Vercel, or any static host without server-side rewrite rules.

### GitHub Pages Deployment Steps
1. Run `npm run build` to generate the `dist/` folder.
2. Push the `dist/` directory to your `gh-pages` branch (or configure a GitHub Actions workflow to deploy `./dist` to GitHub Pages).
