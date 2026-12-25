# Lexi

An English dictionary for Android and iOS with 370,000 words, audio pronunciation, and favorites that work offline.

[Português](README.md) · **English**

**[Try the app in the browser](https://enzofelyx-dev.vercel.app/demos/lexi)** · [Download the APK](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/tag/v1.0.0) · [Video](https://youtu.be/3GnNPClID0k) · [Case study](https://enzofelyx-dev.vercel.app/apps/lexi)

[![CI](https://github.com/EnzoFelyx/lexi-mobile-challenge/actions/workflows/ci.yml/badge.svg)](https://github.com/EnzoFelyx/lexi-mobile-challenge/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

> This is a challenge by [Coodesh](https://coodesh.com/)

| List with infinite scroll | Meanings and pronunciation |
|:---:|:---:|
| <img src="img/word-list.gif" width="260" alt="Word list in a grid, with infinite scroll"> | <img src="img/word-detail.gif" width="260" alt="Word detail with phonetics, audio, and meanings"> |

> **Status:** v1 delivered, with every required and bonus item of the challenge. The browser version is a demo: it opens in English, with no account and with around 9,000 of the most common words.

## What it does

- **370,000 words:** a grid with infinite scroll, from the most common to the rarest.
- **Word detail:** meanings, phonetics, and audio. Without an mp3, the device voice reads the word.
- **Works offline:** a word you already looked up opens instantly, even offline and after closing the app.
- **Favorites and history:** kept on the device and, when you log in, synced with your account.
- **Optional account:** you can use everything as a guest.
- **Shortcuts:** double tap to favorite, and swipe to change words.
- **Your way:** light and dark themes, in English or Portuguese.

| History | Favorites | Settings | Dark theme |
|:---:|:---:|:---:|:---:|
| <img src="img/history.png" width="180" alt="Words already seen"> | <img src="img/favorites.png" width="180" alt="Favorite words"> | <img src="img/settings.png" width="180" alt="Account, theme, and language settings"> | <img src="img/word-detail-dark.png" width="180" alt="Word detail in the dark theme"> |

## Technical decisions

### On the device first, then in the account

Favorites and history always go through SQLite. Each change enters a local queue and is sent to Supabase when there is a connection. On login, the guest's data is added to the account's.

**The trade-off:** it is more work than saving straight to the server. In return, no tap waits for the network, and the whole app keeps working offline.

### Common words first

In alphabetical order, the list would open with "a", "aa", "aaa". It starts with basic vocabulary, continues with the most frequent words, and ends with the rest. Inside each group, the order is random but doesn't change between sessions.

**The trade-off:** the order is drawn once, when the list is stored on the device, so scrolling doesn't get shuffled on every launch.

### A word without a result stays in the list

The API's 404 isn't always final: "every" once returned a 404 because of a cache. The card is only dimmed, the answer lasts 7 days, and the screen offers a retry.

**The trade-off:** hiding the word would make the list cleaner, but it would also hide words that exist.

### Login on the first screen, with a way out

The login comes first, because accounts are a bonus item of the challenge, and next to it there is an option to continue as a guest. The choice is saved.

**The trade-off:** no use case requires an account, so locking the app behind a sign-up would be an obstacle for no reason.

The other decisions, the design, and the process the challenge asked for are in [docs/decisions.md](docs/decisions.md).

## Quality

- **Over 400 tests**, unit and component. The repositories use real SQL, on an in-memory SQLite.
- **CI on every push:** lint, types, and tests.
- **Data access:** the database rules (RLS) were tested on the server with two users, and all 28 checks passed.
- **Accessibility:** a test checks the WCAG AA contrast of every color pair, the system font scales, and the app respects "Reduce motion".
- **Devices:** checked on an iPhone with iOS 26, a current Android emulator, and a physical Android 12 device.

## How to run

**On Android, the fastest way is the APK:** download [`lexi-v1.0.0.apk`](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/download/v1.0.0/lexi-v1.0.0.apk) from the [v1.0.0 release](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/tag/v1.0.0) and install it. Login is already configured; Android may ask for permission to install an app from outside the store.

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

<details>
<summary><b>Using your own Supabase</b></summary>

The project above is on the free plan, which can be paused for inactivity. If that happens, login is unavailable and the rest of the app keeps working. To use your own project:

1. Create a project on [Supabase](https://supabase.com/) and run the file in [`supabase/migrations/`](supabase/migrations/) in the SQL Editor.
2. Under **Authentication**, turn off email confirmation.
3. Copy `.env.example` to `.env` and fill in the project URL and publishable key (**Connect** button on the dashboard). Never use the `secret` or `service_role` key.
4. Restart with `npx expo start -c`.

</details>

### Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Starts the dev server (Expo Go) |
| `npm run lint` | ESLint + Prettier |
| `npm run typecheck` | TypeScript type checking |
| `npm test` | Unit and component tests |
| `npm run format` | Formats the code with Prettier |
| `npm run db:generate` | Generates the local database migrations from the schema |

## Stack and structure

| Technology | Role in the project |
|---|---|
| React Native, Expo, and TypeScript (`strict`) | App foundation |
| Expo Router | Top tabs, and the detail in a native sheet |
| expo-sqlite, Drizzle ORM, and Zod | Local database and validation of what is read |
| TanStack Query | Cache of the API responses |
| Supabase and Zustand | Account, sync, and session |
| tsyringe | Dependency injection |
| NativeWind | Styling with the Figma tokens, light and dark |
| FlashList | Long list in a grid |
| expo-audio and expo-speech | Pronunciation from an mp3 or the device voice |
| Jest and Testing Library | Tests |

Folders by feature, with layers inside each one. The UI only knows the `domain` interfaces; the injection container picks the implementation.

```text
src/
  app/        # Expo Router routes (thin: they only compose screens)
  features/   # words, favorites, history, auth, sync, settings → domain / data / hooks / components
  core/       # theme, injection container, database and Supabase clients
  shared/     # reusable components, hooks, and utils
  i18n/       # all UI strings, in English and Portuguese
  constants/  # named values (page size, sheet height…)
```

The project context is in [CLAUDE.md](CLAUDE.md), the code rules in [REGRAS.md](REGRAS.md), the challenge description in [CHALLENGE.md](CHALLENGE.md), and the history in [CHANGELOG.md](CHANGELOG.md) (mostly in Portuguese).

## Known limits

- **Free Dictionary API:** it limits requests per IP. When the limit is reached, the app shows its own message and does not retry by itself. The audio server can also be down; in that case, the device voice takes over.
- **Logging out with no connection:** the app tries to send the data for up to 3 seconds. If it cannot, the data stays on the device, hidden from everyone, and is sent on that account's next login.
- **Fast scrollbar:** it only covers the words already loaded; dragging to the end loads the next page as normal scrolling does.
- **iOS 26:** the detail sheet grows a little when touched. This is system behavior, with no option to turn it off.
- **Splash:** Expo Go shows its own loading screen; the Lexi splash only appears in the compiled app.
- **Touch target:** the minimum is 44pt, as in the Figma, below the 48dp recommended on Android.
- **No end-to-end tests:** the challenge deadline went to unit and component tests.

## Next steps

These are long-term goals: this is a demo project, and this is where I would take it.

- **Voice conversation tutor:** AI talks with you using your favorite words and corrects your pronunciation. The goal is to run it on the device, with no internet.
- **The world as a dictionary:** point the camera at an object or a sign and see the English word over the image, with its pronunciation.
- **A map of your vocabulary:** each word you learn becomes a point linked to others by meaning, on a map that grows with you and suggests the next one.

## Credits

- Word list: [dwyl/english-words](https://github.com/dwyl/english-words) (`words_dictionary.json`).
- Common words at the top of the list: [Ogden's Basic English](https://simple.wikipedia.org/wiki/Wikipedia:BASIC_English_alphabetical_wordlist) (public domain) and [google-10000-english](https://github.com/first20hours/google-10000-english) (educational use), built by `scripts/build-common-words.mjs`.
- Definitions, phonetics and audio: [Free Dictionary API](https://dictionaryapi.dev/).
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter), under the SIL Open Font License 1.1.
- Icons: [Lucide](https://lucide.dev/).

## License

[MIT](LICENSE) © Enzo Felix

## Author

**Enzo Felix**, software engineer focused on AI

[Portfolio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
