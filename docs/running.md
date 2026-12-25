# Running Lexi

Companion to the [README](../README.en.md). [Português](como-rodar.md)

**On iOS, or to run the code, use Expo Go.** Requirements: [Node.js](https://nodejs.org/) 22.13 or newer and the **Expo Go** app (SDK 58) on an Android or iOS device.

**1. Install the project:**

```bash
git clone https://github.com/EnzoFelyx/lexi-mobile-challenge.git
cd lexi-mobile-challenge
npm install
```

**2. To test the login, create a `.env` file at the root with this content:**

```bash
EXPO_PUBLIC_SUPABASE_URL=https://fyefcdlvxjvepapyqyvr.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_DJVAHqPRbgFKmGVm9mMZUQ_LAXW1eT5
```

This key is public by design: it identifies the project, and RLS ensures that each user can only access their own data. Create an account with any email, since there is no confirmation. Without the `.env`, the app works normally, but only as a guest.

**3. Start the app:**

```bash
npx expo start
```

Scan the QR code with the camera (iOS) or with Expo Go (Android). The phone and the computer must be on the same network; otherwise use `npx expo start --tunnel`.

The first launch needs internet to download the word list, which only happens once.

## Using your own Supabase

The project above is on the free plan, which can be paused for inactivity. If that happens, login is unavailable and the rest of the app keeps working. To use your own project:

1. Create a project on [Supabase](https://supabase.com/) and run the file in [`supabase/migrations/`](../supabase/migrations/) in the SQL Editor.
2. Under **Authentication**, turn off email confirmation.
3. Copy `.env.example` to `.env` and fill in the project URL and publishable key (**Connect** button on the dashboard). Never use the `secret` or `service_role` key.
4. Restart with `npx expo start -c`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Starts the dev server (Expo Go) |
| `npm run lint` | ESLint + Prettier |
| `npm run typecheck` | TypeScript type checking |
| `npm test` | Unit and component tests |
| `npm run format` | Formats the code with Prettier |
| `npm run db:generate` | Generates the local database migrations from the schema |
