# Edu Storyteller

An interactive multilingual storybook for children, supporting Ethiopian languages.

---

## Getting started

### Start the app (Vite)

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Start Storybook

```bash
npm run storybook
```

Then open [http://localhost:6006](http://localhost:6006) in your browser.

Storybook lets you view and test each component in isolation — pages, illustrations, and the story selector — without running the full app.

---

## Where to add a new story

Stories live as JSON files in:

```
src/components/Stories/stories/
```

Each file is one complete story — an ordered list of pages. The app picks up every `.json` file in that folder automatically; no code changes needed.

**Example file** — `src/components/Stories/stories/my-new-story.json`:

```json
[
  {
    "illustration": "roosters_plan",
    "title": "roosters_plan.title",
    "text": [
      "roosters_plan.text.0",
      "roosters_plan.text.1",
      "roosters_plan.text.2"
    ]
  },
  {
    "illustration": "the_lesson",
    "title": "the_lesson.title",
    "text": ["the_lesson.text.0", "the_lesson.text.1"],
    "choices": [
      { "text": "the_lesson.choices.0", "nextPage": 0 }
    ]
  }
]
```

Each page field:

| Field | What it does |
|---|---|
| `illustration` | Name of the SVG file (without `.svg`) from the Illustrations folder |
| `title` | Translation key for the page title |
| `text` | Array of translation keys, one per paragraph |
| `choices` | *(optional)* Buttons at the bottom — each needs `text` (key) and `nextPage` (page index to jump to) |

---

## Where to add a new language

**Step 1 — Register the language** in `src/config/constants.js`:

```js
export const LANGUAGES = [
    { code: "ti", label: "ትግርኛ (Tigrinya)", flag: "🇪🇹" },
    // add your language here:
    { code: "xx", label: "My Language", flag: "🏳️" },
];
```

**Step 2 — Add translations** in `src/config/translations.js`:

```js
export const translations = {
    ti: { /* ... existing ... */ },

    xx: {
        roosters_plan: {
            title: "... title in your language ...",
            text: [
                "... paragraph 1 ...",
                "... paragraph 2 ...",
                "... paragraph 3 ...",
            ],
        },
        // one block per story page key used in the story JSON files
    },
};
```

The translation keys mirror the story JSON structure. A key like `roosters_plan.text.0` maps to `translations[languageCode].roosters_plan.text[0]`.

---

## Where to add a new illustration

Illustrations are SVG files in:

```
src/components/Illustration/images/
```

Drop any `.svg` file there. The filename (without `.svg`) is what you use as the `illustration` field in a story page.

**Example:** adding `forest_path.svg` and using it:

```json
{
  "illustration": "forest_path",
  "title": "some_page.title",
  "text": ["some_page.text.0"]
}
```

Recommended SVG size: `viewBox="0 0 800 600"`. Story text is overlaid on top of the image by the app — do not add text inside the SVG itself.

---

## Project structure (quick reference)

```
src/
├── App.jsx                          # App entry — providers + story selector
├── components/
│   ├── Stories/
│   │   └── stories/                 # ← add story JSON files here
│   ├── Story/                       # Story player (handles page navigation)
│   ├── StoryPage/                   # Renders a single page
│   ├── Illustration/
│   │   └── images/                  # ← add SVG illustrations here
│   └── LanguageSwitch/              # Language picker in the top-right corner
└── config/
    ├── constants.js                 # ← add languages here (LANGUAGES array)
    └── translations.js              # ← add translations here
```
