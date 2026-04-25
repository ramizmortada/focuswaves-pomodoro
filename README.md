# Focus Waves

Focus Waves is a minimalist focus timer with ambient YouTube sound support, short/long break cycles, and lightweight daily progress tracking stored locally in your browser.

## Features

- Focus / Short Break / Long Break timer flow
- Configurable durations and long-break interval
- Ambient sound playback with custom YouTube sound links
- Daily focus session counter (local storage)
- Responsive single-page UI

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Radix UI primitives

## Quick Start

```bash
npm install
npm run dev
```

App runs on [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run ESLint

## Project Notes

- State is persisted in browser local storage (`pomodoroState`).
- No backend or user accounts are required.
- Current `npm audit` output may show a moderate advisory tied to `next -> postcss` upstream dependency pinning.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT - see [LICENSE](./LICENSE).
