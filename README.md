# nyt-games-qol

Quality-of-life helpers for NYT games, packaged as one Chromium extension.

## Connections

- Right-click a tile to mark one of its corners with a group color. Choosing the same color again removes the mark.
- Wrong guesses appear under the mistakes counter, with 1️⃣ before guesses that were one away.

## Wordle

- A typed letter gets a red border if earlier guesses showed it is not in the word.
- A typed letter gets a yellow border if earlier guesses showed it is not in that spot: it was yellow or gray there, or another letter is green there.
- Cmd+Backspace (macOS) or Ctrl+Backspace (Windows) deletes the whole typed word.

## Install

1. Clone this repository.
2. Open `chrome://extensions` and turn on Developer mode.
3. Click "Load unpacked" and select the repository folder.

## Test

`test/run.sh` runs each game's script on a fake board in headless Chrome and prints `PASS` or the failed checks for each game.

Based on the features of the NYT Connections+ extension. Not affiliated with The New York Times.
