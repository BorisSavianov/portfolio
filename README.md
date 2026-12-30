# Portfolio

**[boris-savyanov.vercel.app](https://boris-savyanov.vercel.app)**

My portfolio, in English and Bulgarian. While you read it, it writes down what you'll do next, seals the guess with a time, and opens it at the end. Then it tells you how it knew.

![The home page: my name, a list of projects with OmniLab highlighted, and a black panel holding a sealed guess](docs/home.webp)

## How the predictions work

- **Resting writes a seal.** Stop on a project for 120 ms and the site writes it down. Move away and that seal is crossed out. Only a seal at least 150 ms older than your click counts. The rule is in [`src/mind/rest.ts`](src/mind/rest.ts).
- **Phones and keyboards count too.** On a phone, it's the poster you stop on. With a keyboard, it's the project in focus.
- **It can't cheat.** A guess is never changed after the fact, and every miss is shown.
- **The layout helps it.** The site says exactly how at the end, under "How I knew".
- **Nothing leaves your browser.** The guesses live in the page's memory and are gone when you reload. The only thing counted is page views, without cookies.

`npm run simulate` runs the same rule against invented visitors. It checks the rule. It doesn't measure real accuracy.

## What's in it

| Folder | What it holds |
|---|---|
| `src/mind` | The predictions, the side panel, the ending and the sounds |
| `src/exhibits` | One thing to play with for each project: a throw, a valley of smog, a chess problem, two tanks |
| `src/scene` | The 3D objects, drawn with Three.js |
| `src/content` | All the text, in both languages |
| `src/app` | Pages, share images, the PDF CV, the sitemap and the 404 |
| `scripts` | Tools that draw the still images and icons, build the fonts and test the rule |

## A few decisions

- **Three.js waits.** A still image stands in until you first move, tap or scroll, so the first page loads about 128 KB of script.
- **It works without the show.** Every page is readable with JavaScript off, with reduced motion and by keyboard.
- **The CV is one source.** The web page and the PDF come from the same text, and the build fails if the PDF grows past one page.

Built with Next.js, React, TypeScript, Tailwind CSS and Three.js, and hosted on Vercel.

## Run it

Needs Node.js 24.

```bash
npm install
npm run dev
```

It opens at `http://localhost:3000`. Set `CONTACT_ADDRESS` in `.env.local` to show an email address in the contact section and the PDF.

| Command | What it does |
|---|---|
| `npm run build` | Builds the site |
| `npm run lint` | Checks the code |
| `npm run simulate` | Tests the prediction rule on invented visitors |

## Credits

- **Type:** [Sofia Sans](https://github.com/lettersoup/Sofia-Sans), under the [SIL Open Font License](assets/fonts/OFL.txt).
- **Valley terrain:** elevation data from Mapzen. Produced using Copernicus data and information funded by the European Union (EU-DEM layers). SRTM data courtesy of the U.S. Geological Survey.
