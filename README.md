# Apollo 1.0 URL Builder

Build **Apollo.io People Search URLs** that carry their filters in the URL itself, the way Apollo's classic ("1.0") search links did.

## Why this exists

Apollo's **Filters 2.0** change moved most search filters out of the URL. Under that model a search link points at a filter set stored on Apollo's side, so the URL no longer describes the search. You cannot read the filters back out of the link, reconstruct the search from it, or hand it to anything that expects a self-contained URL. Every workflow that treated an Apollo search link as a portable definition of a list broke at that point.

This app rebuilds the missing piece. You pick the filters, it emits an explicit, deterministic `app.apollo.io/#/people` URL with every parameter spelled out, and the search is fully described by its link again.

Reach for it when you want to:

- Share or document a search as one link that states its own filters.
- Reproduce an identical list later, or compare two searches by diffing their URLs.
- Hand a self-contained search URL to a teammate or a downstream tool.
- Keep prospecting queries in version control as plain text.

> [!NOTE]
> Apollo's rollout has not been uniform. Some accounts still produce classic URLs with readable filters, so check your own account before assuming you need this.

> [!NOTE]
> This is an **unofficial, independent tool** and is **not affiliated with, endorsed by, or sponsored by Apollo.io**. "Apollo" is a trademark of its respective owner. This project only constructs URLs that point at Apollo's public web app. It does not call Apollo's API and it does not scrape any data.

Everything runs in your browser. There is **no backend, no account, and no data collection**. Saved presets and your industry dictionary live in your browser's `localStorage` only.

---

## Features

- **Deterministic URL building.** Filters are serialized in a fixed, canonical parameter order, so the same inputs always produce the same URL.
- **People filters.** Job titles, seniority levels, locations, company employee-size ranges, and industries.
- **Industry tag dictionary.** Maps human-readable industry names to Apollo tag IDs. Ships with common seed industries, and you can add, import, or export your own. New IDs can be pulled automatically from a single-industry Apollo URL you paste in.
- **Sorting and paging controls.** Set the sort field, direction, and page number.
- **Presets.** Save, load, and delete named filter sets (stored locally).
- **One-click output.** Copy the full URL, copy just the query string, or open the search in a new tab.
- **Validation.** Clear inline errors (for example, when an industry is missing its tag ID) before a URL is produced.

## Industry tag IDs

Apollo identifies industries by opaque tag IDs rather than by name, so any industry you filter on needs its ID before a URL can be built.

**The dictionary that ships here is a seed, not a complete set.** It covers common industries and stops there. Three ways to fill the gaps:

1. **Pull one from Apollo.** Run a single-industry search in Apollo, paste that URL into the app, and it extracts the ID for you. This always works and needs no outside source.
2. **Use a published list.** Apollo industry tag IDs are widely mirrored in public API listings and directories (RapidAPI hosts several that expose them), so a short search usually turns up the ID you need.
3. **Import in bulk.** The industry manager imports and exports the whole dictionary as JSON, which makes a list you assembled elsewhere a single paste.

If you build out a fuller dictionary, a pull request adding it to the seed set is welcome.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- [react-hook-form](https://react-hook-form.com/) + [Zod](https://zod.dev/) for form state and validation
- [Jest](https://jestjs.io/) + [Testing Library](https://testing-library.com/) for tests

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer
- npm (bundled with Node)

### Install and run

```bash
# clone the repo
git clone https://github.com/walutani1/apollo-url-builder.git
cd apollo-url-builder

# install dependencies
npm install

# start the dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Script          | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the development server             |
| `npm run build` | Create a production build                |
| `npm start`     | Run the production build                 |
| `npm run lint`  | Lint the codebase with ESLint            |
| `npm test`      | Run the Jest test suite                  |

## How to use

1. **Add filters** in the left panel: type job titles, choose seniority levels, pick locations and company size ranges, and select industries.
2. **Manage industries.** If an industry you select does not yet have a tag ID, paste a single-industry Apollo URL (or enter the ID manually) so the app can resolve it. See [Industry tag IDs](#industry-tag-ids) above.
3. **Watch the URL build live** in the right panel as you change filters, with validation messages if anything is incomplete.
4. **Save a preset** to reuse a filter set later, or load and delete existing ones.
5. **Copy the URL**, copy just the query string, or open it in a new tab to run the search in Apollo.

> Your presets and custom industries are stored only in your browser. Clearing site data will remove them.

## Project structure

```
src/
├── app/                 # Next.js app router (layout, page, styles)
├── components/
│   ├── filters/         # Filter inputs (titles, seniority, location, etc.)
│   ├── industry/        # Industry dictionary manager
│   ├── output/          # URL display, validation, action buttons
│   ├── presets/         # Preset save/load UI
│   ├── shared/          # Reusable multi-select / tag inputs
│   └── ui/              # shadcn/ui primitives
├── lib/                 # URL builder, encoding, presets, industry mapping
└── types/               # Shared TypeScript types
__tests__/               # Jest unit tests
```

## Testing

```bash
npm test
```

The suite covers URL building, parameter encoding, the industry mapping, and preset behavior.

## Deploy

This is a static-friendly Next.js app and deploys cleanly to any Node or static host. The simplest path is [Vercel](https://vercel.com/new): import the repo and accept the defaults. No environment variables are required.

## Contributing

Issues and pull requests are welcome. Please run `npm run lint` and `npm test` before opening a PR.

## License

[MIT](./LICENSE) © 2026 walutani1
