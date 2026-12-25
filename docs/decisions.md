# Lexi decisions

The detail behind the [README](../README.en.md): design, interaction, and the reason for each choice.

[Português](decisoes.md) · **English**

## Design

The screens started from this [Figma file](https://www.figma.com/design/2SH7Dc3Qpr9ZjIw0iv8GGv/Untitled?node-id=0-1) (light and dark versions, loading and error states, and a component showcase), and the interface follows the challenge wireframe. Where the app differs from the Figma on purpose, the reason is recorded in [`CLAUDE.md`](../CLAUDE.md).

The Figma layout was adapted while the app screens were being built, for a better user experience. Where they differ, the app is the reference.

## Navigation and interaction

Small changes to make moving through words and using the app faster and more predictable. People who study vocabulary go through many words in a row, so the Figma buttons stay as the main (and accessible) path, and a few shortcuts sit on top of them:

- **Previous/Next in every tab.** The word detail walks the list of the tab it was opened from: Word list, History or Favorites. History and Favorites keep the order the user saw while the detail is open, so opening a word (which moves it to the top of the history) or unfavoriting it does not make "Next" skip words.
- **Clear the history** from the History tab, always after a confirmation.
- **Double tap to favorite**, like a social media post. A double tap anywhere on the word card or its meanings toggles the favorite, just like the heart on the toolbar. Saving shows a heart in the middle of the screen; removing only updates the toolbar heart. Buttons inside the detail (play, "Show more") keep their own taps, and screen reader users keep the toolbar heart.
- **Swipe sideways to change words.** On the detail, a horizontal swipe goes to the next word (left) or the previous one (right), in the same list as Previous/Next. It triggers with a short swipe and does not move the screen; diagonal drags are ignored, so scrolling the meanings and closing the sheet work as before.

## Process and decisions

The challenge asks for the investigation process and the decisions to be documented. This repository was created from the [Coodesh challenge template](https://github.com/coodesh/mobile-challenge-20240202); the original description is kept in [`CHALLENGE.md`](../CHALLENGE.md), with the [wireframe](../img/wireframe.png). The process lives in versioned files (in Portuguese):

- [`CLAUDE.md`](../CLAUDE.md): project context, challenge requirements, every decision with its date and reason, design tokens, stack and architecture.
- [`REGRAS.md`](../REGRAS.md): code rules (layers, DI, centralized theme, safe async calls, no duplication).
- [`todo.md`](../todo.md): roadmap split into stages, each with its "done when" criteria.
- [`CHANGELOG.md`](../CHANGELOG.md): what changed in each stage, with the commit hashes.

The main decisions:

- **Common words first, in a random but stable order.** In alphabetical order the list would start with "a", "aa", "aaa"…, and the dwyl file is full of rare words missing from the API. Like the wireframe (hello, today, great…), the list opens with Ogden's Basic English, then the most frequent English words, then the rest. Each word gets a random sort key inside its group when the list is stored, so the order varies but stays the same between sessions.
- **Words without a result stay in the list.** The API's 404 is not always final: "every" once returned 404 from a CDN cache. So the card is only dimmed, the stored answer lasts 7 days, and the screen offers Retry and Next.
- **Login as the first screen, but optional.** The first screen is the login, which presents the account feature, with the option to continue as a guest in one tap: no use case requires an account. The choice is saved, and the app goes straight to the list on later openings.
- **Email and password instead of "username and password".** The email plays the role of the username, and it is what Supabase Auth offers. There is no social login, because the challenge does not ask for it and the login redirect differs between Expo Go and the compiled app. There is no email confirmation either, so the evaluator can create an account and log in right away.
- **Local-first with sync.** Favorites and history always go through SQLite. On login, the guest data is merged into the account: favorites by union and, in the history, the latest visit of each word wins. Each change enters a local queue and is sent when there is a connection, so the app stays usable offline.
- **When logging out,** the person stays in the app as a guest, and the account data leaves the device once it has been sent. It comes back on the next login, and someone else on the same phone cannot see it.
- **Runs on Expo Go.** No custom native code, so the evaluator can test on iOS without a paid Apple account. On Android, there is also an APK.
- **English interface by default, with a Portuguese option.** The challenge wireframe mixes languages (tabs and "Meanings" in English, "Voltar/Próximo" in Portuguese). Since every definition, example and part of speech from the Free Dictionary API is in English, the default is English, for consistency; "Previous/Next" keep the wireframe's function. Settings can switch the app's own texts to Portuguese; the API content stays in English.
- **Full-screen detail below Android 13.** The native sheet did not open on a real Android 12 device, so below Android 13 the detail opens as a modal.
- **Accessibility.** WCAG AA contrast is checked by a test on every color pair, and the light secondary text was slightly darkened from the Figma value to pass on the tab rail. The system font scales up to 200% (130% in the header, tabs and detail toolbar), and the app respects "Reduce motion".

## Other limits

- **Fast scrollbar:** it only covers the words already loaded; dragging to the end loads the next page as normal scrolling does.
- **iOS 26:** the detail sheet grows a little when touched. This is system behavior, with no option to turn it off.
- **Splash:** Expo Go shows its own loading screen; the Lexi splash only appears in the compiled app.

## Folders

```text
src/
  app/        # Expo Router routes (thin: they only compose screens)
  features/   # words, favorites, history, auth, sync, settings → domain / data / hooks / components
  core/       # theme, injection container, database and Supabase clients
  shared/     # reusable components, hooks, and utils
  i18n/       # all UI strings, in English and Portuguese
  constants/  # named values (page size, sheet height…)
```
