# demo-chat-app

A demo chat interface built with Next.js, Tailwind CSS v4 and the elhuzain
design tokens. It uses sample data: there is no server yet.

## Run it

```bash
npm install
npm run dev
```

- `/` is the chat screen
- `/components` shows every component

## Checks

```bash
npm run lint
npm run build
npx tsx scripts/check-contrast.ts
```

## Structure

- `app/globals.css`: design tokens (raw values mirrored in `lib/tokens.ts`)
- `components/`: single elements
- `components/list/`: elements that repeat a block for each item
- `components/container/`: elements that hold other elements
- `components/page/`: full pages
- `lib/`: types, sample data and the Markdown parser
