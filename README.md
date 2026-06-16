# Apollo 1.0 URL Builder

A small, fully client-side web app for building **Apollo.io People Search URLs** with explicit, deterministic query parameters. Pick your filters — job titles, seniority, locations, industries, company size — and the app generates a ready-to-use `app.apollo.io/#/people` URL you can copy or open directly.

Everything runs in your browser. There is **no backend, no account, and no data collection** — saved presets and your industry dictionary live in your browser's `localStorage` only.

> [!NOTE]
> This is an **unofficial, independent tool** and is **not affiliated with, endorsed by, or sponsored by Apollo.io**. "Apollo" is a trademark of its respective owner. This project only constructs URLs that point at Apollo's public web app; it does not call Apollo's API or scrape any data.

---

## Features

- **Deterministic URL building** — filters are serialized in a fixed, canonical parameter order so the same inputs always produce the same URL.
- **People filters** — job titles, seniority levels, locations, company employee-size ranges, and industries.
- **Industry tag dictionary** — maps human-readable industry names to Apollo tag IDs. Ships with common seed industries, and you can add, import, or export your own. New IDs can be pulled automatically from a single-industry Apollo URL you paste in.
- **Sorting & paging controls** — set the sort field, direction, and page number.
- **Presets** — save, load, and delete named filter sets (stored locally).
- **One-click output** — copy the full URL, copy just the query string, or open the search in a new tab.
- **Validation** — clear inline errors (e.g. when an industry is missing its tag ID) before a URL is produced.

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

### Install & run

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

1. **Add filters** in the left panel — type job titles, choose seniority levels, pick locations and company size ranges, and select industries.
2. **Manage industries** — if an industry you select doesn't yet have a tag ID, paste a single-industry Apollo URL (or enter the ID manually) so the app can resolve it. You can export/import your whole industry dictionary as JSON.
3. **Watch the URL build live** in the right panel as you change filters, with validation messages if anything is incomplete.
4. **Save a preset** to reuse a filter set later, or **load/delete** existing ones.
5. **Copy the URL**, copy just the query string, or **open it in a new tab** to run the search in Apollo.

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

This is a static-friendly Next.js app and deploys cleanly to any Node or static host. The simplest path is [Vercel](https://vercel.com/new): import the repo and accept the defaults — no environment variables are required.

## Contributing

Issues and pull requests are welcome. Please run `npm run lint` and `npm test` before opening a PR.

## License

[MIT](./LICENSE) © 2026 walutani1
