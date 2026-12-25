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

## Quality

- **Over 400 tests**, unit and component. The repositories use real SQL, on an in-memory SQLite.
- **CI on every push:** lint, types, and tests.
- **Data access:** the database rules (RLS) were tested on the server with two users, and all 28 checks passed.
- **Accessibility:** a test checks the WCAG AA contrast of every color pair, the system font scales, and the app respects "Reduce motion".
- **Devices:** checked on an iPhone with iOS 26, a current Android emulator, and a physical Android 12 device.

## How to run

**On Android, the fastest way is the APK:** download [`lexi-v1.0.0.apk`](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/download/v1.0.0/lexi-v1.0.0.apk) from the [v1.0.0 release](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/tag/v1.0.0) and install it. Login is already configured; Android may ask for permission to install an app from outside the store.

**On iOS, or to run the code,** use Expo Go (SDK 58) and [Node.js](https://nodejs.org/) 22.13 or newer:

```bash
git clone https://github.com/EnzoFelyx/lexi-mobile-challenge.git
cd lexi-mobile-challenge
npm install
npx expo start
```

Scan the QR code with the phone on the same network. The first launch needs internet, to download the word list. With no setup, the app runs as a guest; to test the login, follow the `.env` step in [docs/running.md](docs/running.md).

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

The project context is in [CLAUDE.md](CLAUDE.md), the code rules in [REGRAS.md](REGRAS.md), the challenge description in [CHALLENGE.md](CHALLENGE.md), and the history in [CHANGELOG.md](CHANGELOG.md) (mostly in Portuguese).

## Known limits

- **Free Dictionary API:** it limits requests per IP. When the limit is reached, the app shows its own message and does not retry by itself. The audio server can also be down; in that case, the device voice takes over.
- **Logging out with no connection:** the app tries to send the data for up to 3 seconds. If it cannot, the data stays on the device, hidden from everyone, and is sent on that account's next login.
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
