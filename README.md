# Tripoli's cracked buildings

An interactive map of the 135 cracked buildings listed by Tripoli Municipality, built with React and Vite.

## Run it in VS Code

You need [Node.js](https://nodejs.org) 22.12 or newer.

1. Open this folder in VS Code (**File > Open Folder**).
2. Open a terminal (**Terminal > New Terminal**) and run:

```bash
npm install
npm run dev
```

3. Open the address it prints, usually http://localhost:5173.

| Command           | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Starts the site and reloads it as you edit      |
| `npm run build`   | Creates the final site in `dist`                |
| `npm run preview` | Shows the final site from `dist` on your computer |

## Languages

The site is in English at `/en/` and in Arabic at `/ar/` (right to left). `/` opens `/en/`.
A link above the title switches language and keeps the reader's place.

- Page text sits next to its English original: `t('Close', 'إغلاق')` (see `src/i18n/index.js`).
- Neighbourhood names in Arabic are in `src/data/neighbourhoods.js` (`nameAr`, `mapNameAr`).
- The notes in Arabic are in `src/data/notes-ar.json`, keyed by the English note.
  `buildings.json` keeps the English notes, because the site reads them to find report numbers.
- `vercel.json` makes `/en/` and `/ar/` work on Vercel.

## Put it on Vercel

**With GitHub:** push this folder to a repository, then in Vercel choose **Add New > Project** and import it. Vercel recognises Vite, so keep the settings it suggests and press **Deploy**.

**Without GitHub:** run `npx vercel` in this folder and follow the questions. Run `npx vercel --prod` to publish the live version.

## Where things are

```
src/
  main.jsx                Starts React
  App.jsx                 Page structure and the state shared between sections

  data/
    buildings.json        The 135 records. Edit the data here
    buildings.js          Adds the fields worked out from the notes
    neighbourhoods.js     Names and map positions
    statuses.js           Names and colors of the eight statuses
    topics.js             What can be lit up on the map, with its headings

  components/
    Hero                  Headline, four key figures, link to the register
    MapSection            Map section, made of:
      MapHeading            title, text, "On the map / Side by side"
      TopicFilter           status, heritage and repair buttons
      MapStage              the area where the buildings move
        MapBuilding           one building
        MapLabels             neighbourhood and status labels
        BuildingTooltip       label shown on hover
    BuildingDialog        The file of one building
      BuildingDrawing       its large animated drawing
    BuildingIcon          The small building icons
    Register              Register page: filters and table
    Breadcrumb            Back button and path on the register page
    Sources               "Where this comes from"

  lib/
    layouts.js            Works out the position of every building
    notes.js              Reads report numbers and repair papers from the notes
    route.js              Page addresses (#register, #al-sweiqa...)
    motion.js             Checks if the reader prefers less animation

  hooks/
    useElementWidth.js    Follows the width of the map

  styles/
    global.css            Colors, base styles and shared classes
```

Each component has its styles in a `.css` file with the same name.

## How the map works

All 135 buildings stay on the page the whole time. When the view changes, `lib/layouts.js` gives each one a new position and CSS animates the move.

## Changing the data

Edit `src/data/buildings.json`. Counts on the buttons, labels and cards update by themselves. Some headings have their numbers written in the text, so check these too:

- `src/components/Hero.jsx` (main headline)
- `src/data/topics.js` (headings above the map)
- `src/components/Register.jsx` and `src/components/Sources.jsx` ("135")

`item` must stay a running number from 1, in the same order as the list.

## Source

Data from Gherbal Initiative's [Tripoli Cracked Buildings Registry](https://elgherbal.org/en/dashboards/1), read on 28 December 2026.
