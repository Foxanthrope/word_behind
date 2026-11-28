# Word Behind

**A party word game made for the BUSY Bar's two displays.**
One player sits on the front side and cannot see the word. Everyone on the back side can, and makes them guess it without saying it. Only the BUSY Bar can do this: one device, two displays, two points of view.

![Word Behind on a BUSY Bar: the front shows the timer and the score, the back shows the word PENGUIN to the team](docs/hero.png)

[BUSY Apps catalog](https://apps.busy.app/) · Category: Games · Five languages · License: MIT

---

## Screenshots

| Moment | Front display (the guesser) | Back display (the team) |
| --- | --- | --- |
| Menu | ![Front: theme Animals, English, 60 seconds](docs/front-menu.png) | ![Back: Word Behind, how to play](docs/back-menu.png) |
| Countdown | ![Front: get ready](docs/front-ready.png) | ![Back: get ready, don't say the word](docs/back-ready.png) |
| Round | ![Front: time left and score, never the word](docs/front-play.png) | ![Back: the word PENGUIN in big letters](docs/back-play.png) |
| Time's up | ![Front: score 4, new record](docs/front-end.png) | ![Back: every word, found or skipped](docs/back-end.png) |

## How to play

1. **Pick a theme** with the wheel: Animals, Food, Objects, Jobs, Places, Sports & hobbies, Characters, Actions to mime, or Mix. **OK** switches the language.
2. **The guesser sits at the front.** The front only shows the time, the score and the buttons. The word never appears there.
3. **Press Start.** After a 3-second countdown, the word appears big on the back.
4. **The team makes them guess**: describe it, mime it, hum it, but never say it.
5. **Start** when the guesser finds it, **OK** to skip. The back flashes *CORRECT!* or *PASS* and the next word comes up.
6. **Time's up**: the back lists every word, found (+) or skipped (-), and the front shows the score and your record for that theme.

## Five languages

Every word and every line of the game exists in **English, French, Spanish, German and Italian**: 8 themes of 60 words, 480 in all, the same words in every language. Choose the language in the settings, or switch with **OK** in the menu for a quick game. Perfect for language classes, international teams or a game night with friends abroad.

The bar's fonts have no accents, so words are written without them (German uses ae, oe and ue, the way Germans do when typing without umlauts).

## Controls

| When | Wheel | Start | OK | Back |
| --- | --- | --- | --- | --- |
| Menu | Pick the theme | Play | Switch the language | Quit |
| During a round | | Found | Skip | End the round |
| After a round | Scroll the word list | Play again | Back to the menu | Back to the menu |

## Settings

- **Language of the words**: English, Francais, Espanol, Deutsch or Italiano. A new choice here shows up within 30 seconds, without restarting the app.
- **Round length**: 30 seconds, 1 minute, 1 minute 30 or 2 minutes.

## Good to know

- **Works offline.** All words are inside the app: no account, no network, nothing to set up.
- **No repeats in a round.** Words are shuffled; you see the whole theme before any word comes back.
- **Records per theme and language** are kept on the bar.

## Add your own words

All words live in `src/words.ts`, one line per word in the order English|French|Spanish|German|Italian:

```text
penguin|pingouin|pinguino|Pinguin|pinguino
```

## Build from source

The easiest way is the **BUSY Bar Emulator**: choose *Open existing*, pick this folder, then press **Run**.

With the command line (Node.js 24):

```bash
npm install
npm run typecheck    # check the code
npm run build        # build the app
npm run app:install  # install it on a BUSY Bar connected by USB
```

Project layout:

```text
src/main.ts            the game: menu, countdown, rounds, both displays, records
src/words.ts           the 8 themes and the game's texts, in 5 languages
src/appmeta/           manifest, settings form and icons
```

## License

[MIT](LICENSE)
