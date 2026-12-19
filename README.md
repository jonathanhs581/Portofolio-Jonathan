# Jonathan Haposan Simanjuntak

My portfolio as a junior full-stack developer. The [CS-HUB case study](app/work/cs-hub/page.tsx) shows how I assign incoming conversations to support agents. The interactive demo uses sample data and runs in the browser.

The site uses Next.js App Router, TypeScript and CSS. Fonts and images are served locally. No API keys or database are required.

## Local development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000) or [the CS-HUB case study](http://localhost:3000/work/cs-hub).

## Editing the site

| File | Content |
| --- | --- |
| `components/details.ts` | Contact details, location and GitHub links |
| `components/Hero.tsx` | Introduction |
| `components/Sections.tsx` | Projects, background, education and experience |
| `app/work/cs-hub/page.tsx` | CS-HUB case study |
| `components/AssignmentDemo.tsx` | Interactive assignment demo |
| `app/globals.css` | Typography, layout and colors |
| `public/jonathan.webp` and `public/landscape.webp` | Portrait and mountain illustration |

## Production

```sh
npm run check
npm run build
npm start
```

On Vercel, import the repository as a Next.js project and use the default build settings.

## Credits

- The inbox image comes from the [CS-HUB product preview](https://github.com/jonathanhs581/CS-HUB/blob/main/qa/browser-act/landing-desktop-full.png). The demo follows the project's [assignment logic](https://github.com/jonathanhs581/CS-HUB/blob/main/server/utils/autoAssign.ts).
- The portrait was generated from my reference photos. The mountain illustration was generated for this site.
- Instrument Sans and Newsreader are distributed under the SIL Open Font License. License files are included in `public/fonts`. Icons are from Phosphor Icons (MIT).
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) informed the layout and writing.
