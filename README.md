# demo-chat-app

A Slack-like chat app, built as a portfolio project to practise real-time
messaging and presence. It's a demo, not a production app: there are no
accounts, and all messages are public.

**Stack:** Next.js 16, React 19, Tailwind CSS v4, and Supabase (Postgres and
Realtime).

## Status

You can chat live between tabs and devices, with channels and messages stored in
Supabase, and see who else is online or away.

- [x] Design tokens, with light and dark themes
- [x] Chat interface: channels, members, Markdown messages with preview, and
      `@mention` autocomplete
- [x] Join screen: pick a name and an icon
- [x] Database schema, access rules and seed data
- [x] Supabase layer: reading, sending and live updates
- [x] Load channels and messages, and receive new ones live
- [x] Send messages, with a retry when sending fails
- [x] Presence: online and away
- [ ] Typing indicators
- [ ] Unread and mention indicators from real data
- [ ] Threads
- [ ] Create, edit and delete channels
- [ ] Nightly reset to the seed data

## Setup

You need Node.js 20.9 or later, and a free [Supabase](https://supabase.com)
project.

1. **Install the dependencies**

   ```bash
   npm install
   ```

2. **Create the database.** In the Supabase dashboard, open the SQL editor and
   run these files in order:

   1. `supabase/migrations/20261221000000_chat_schema.sql`
   2. `supabase/seed.sql`

   The seed **deletes all channels and messages** before adding the demo
   content.

3. **Add the environment variables**

   ```bash
   cp .env.example .env.local
   ```

   | Variable | Where to find it |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://<project-id>.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Settings > API Keys > Publishable key |

   Both are sent to the browser, so never use a secret or `service_role` key.

4. **Start the app**

   ```bash
   npm run dev
   ```

   Open <http://localhost:3000>. To chat as a second user, open another tab:
   each tab joins separately.

## Pages

| Path | Shows |
|---|---|
| `/` | The join screen, then the chat |
| `/components` | Every component, with examples |

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npx tsx scripts/check-contrast.ts` | Checks the text contrast of the colour tokens |

## Project structure

```
app/                 Routes, and the design tokens in globals.css
components/          Single elements, such as a button or a message
  list/              Elements that repeat a block for each item
  container/         Elements that hold other elements
  page/              Full pages
hooks/               React hooks: chat state, unsent messages, session, current time
lib/                 Types, session, Markdown parser, sample data for
                     /components, raw tokens
  supabase/          The only code that talks to Supabase
scripts/             Development checks
supabase/            Database migrations and seed data
```

The colour, type and spacing values are in both `app/globals.css` and
`lib/tokens.ts`. Change them together.

## How it works

### Users

Users aren't stored. A name, an icon and a random ID are kept in the tab's
`sessionStorage`, so they survive a reload but not closing the tab. Each message
saves a copy of its sender's name and icon.

Names are 2 to 20 letters, numbers or underscores in any script, with no spaces.
A name can't be used by two people online at once. With no accounts, this is a
courtesy and not security: anyone calling the API directly can use any name.

### Database

| Table | Columns |
|---|---|
| `channel` | `id`, `name`, `topic`, `created_at` |
| `message` | `id`, `channel_id`, `parent_id`, `content`, `user_name`, `user_icon`, `mentions`, `created_at` |

- Messages can be read and sent, but not edited or deleted.
- A message with a `parent_id` is a thread reply. Threads are one level deep.
- Anyone can create, edit or delete a channel, except `#general`. Deleting a
  channel deletes its messages.

The database enforces these rules with grants, row level security, constraints
and a trigger.

### Supabase layer

Import from `@/lib/supabase`. It has no React code, and failed requests throw.

| Function | Does |
|---|---|
| `getChannels()` | Loads all channels |
| `getMessages()` | Loads the newest 1,000 messages, oldest first |
| `createMessage(message)` | Saves a message. Safe to retry with the same `id` |
| `connectToPresence(onChange)` | Reports who is connected. Returns functions to share or hide this tab, and to disconnect |
| `subscribeToChat(listeners)` | Listens for new messages and channel changes. Returns a function that stops it |

Events sent while disconnected are lost, so load the data again each time
`onLiveChange(true)` is called.

### Chat state

`useChat()` in `hooks/use-chat.ts` runs once, when the app opens. It subscribes and
loads everything, then loads again each time the subscription goes live, so
messages sent while it was connecting or disconnected aren't missed. Messages are
merged by `id`, so one that arrives twice is shown once. A failed load is retried
every 5 seconds.

A sent message appears at once as "Sending…". `hooks/use-outbox.ts` holds it until
the database confirms it, or marks it "Not sent" after an error or 10 seconds.
Trying again reuses the same `id`, so a message is never saved twice. Unsent
messages are lost on reload.

### Presence

`usePresence()` in `hooks/use-presence.ts` runs once, when the app opens. All tabs
share one Supabase Realtime channel, so the member list shows everyone connected,
whichever chat channel they're viewing. The join screen uses the same list to
reject names in use.

| State | Meaning |
|---|---|
| Online | Connected, and used in the last 5 minutes |
| Away | Connected, but with no mouse, keyboard or touch input in that tab for 5 minutes |
| Offline | Not connected, so not in the list |

Leaving or closing the tab removes someone at once. After a lost connection, it
takes until the server notices. Presence isn't stored in the database.
