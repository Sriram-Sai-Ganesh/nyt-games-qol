// Wordle: outline typed letters that earlier guesses already ruled out, and delete the typed word with Cmd/Ctrl+Backspace.
// Red: the letter is not in the word. Yellow: the letter is not in this spot.

const ROW = '[class*="Row-module_row"]';
const TILE = '[data-testid="tile"]';

function outlineRuledOutLetters() {
  const rows = [...document.querySelectorAll(ROW)].map((row) => [...row.querySelectorAll(TILE)]);
  const notInSpot = [0, 1, 2, 3, 4].map(() => new Set());
  const greenInSpot = [];
  const inWord = new Set();
  const gray = new Set();
  for (const row of rows) {
    row.forEach((tile, spot) => {
      const letter = tile.textContent.toLowerCase();
      const state = tile.dataset.state;
      if (state === "correct") greenInSpot[spot] = letter;
      if (state === "present" || state === "absent") notInSpot[spot].add(letter);
      if (state === "correct" || state === "present") inWord.add(letter);
      if (state === "absent") gray.add(letter);
    });
  }
  for (const row of rows) {
    row.forEach((tile, spot) => {
      const letter = tile.textContent.toLowerCase();
      const typed = tile.dataset.state === "tbd";
      // A gray letter that is also yellow or green elsewhere only rules out a repeat, not the letter.
      const notInWord = typed && gray.has(letter) && !inWord.has(letter);
      const wrongSpot = typed && (notInSpot[spot].has(letter) || (greenInSpot[spot] && greenInSpot[spot] !== letter));
      tile.dataset.qolRuledOut = notInWord ? "word" : wrongSpot ? "spot" : "";
    });
  }
}

// Only watch letters and tile states, so setting data-qol-ruled-out does not retrigger this.
new MutationObserver(outlineRuledOutLetters).observe(document.body, {
  subtree: true,
  childList: true,
  characterData: true,
  attributeFilter: ["data-state"],
});

// Cmd+Backspace (macOS) or Ctrl+Backspace (Windows) deletes the typed word; the game ignores these keys itself.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Backspace" || !(event.metaKey || event.ctrlKey)) return;
  const backspace = document.querySelector('button[data-key="←"]');
  // Five presses clear a full row; presses on an empty row do nothing.
  for (let i = 0; i < 5; i++) backspace?.click();
});
