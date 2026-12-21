// Connections: right-click color marks on tiles, and a list of wrong guesses under the mistakes counter.

const TILE = 'label[data-testid="card-label"]';
const MARKS = {
  yellow: { color: "#f9df6d", vertical: "top", horizontal: "left" },
  green: { color: "#a0d35a", vertical: "top", horizontal: "right" },
  blue: { color: "#b0c4ef", vertical: "bottom", horizontal: "left" },
  purple: { color: "#ba81c5", vertical: "bottom", horizontal: "right" },
};

function toggleMark(tile, name) {
  const existing = tile.querySelector(`[data-qol-mark="${name}"]`);
  if (existing) return existing.remove();
  const { color, vertical, horizontal } = MARKS[name];
  const mark = document.createElement("div");
  mark.dataset.qolMark = name;
  mark.style[vertical] = mark.style[horizontal] = "0";
  mark.style[`border-${vertical}`] = `36px solid ${color}`;
  mark.style[`border-${horizontal === "left" ? "right" : "left"}`] = "36px solid transparent";
  tile.style.position = "relative";
  tile.append(mark);
}

function closeMenu() {
  document.getElementById("qol-menu")?.remove();
}

document.addEventListener("contextmenu", (event) => {
  const tile = event.target.closest(TILE);
  if (!tile) return;
  event.preventDefault();
  closeMenu();
  const menu = document.createElement("div");
  menu.id = "qol-menu";
  menu.style.top = `${event.clientY}px`;
  menu.style.left = `${event.clientX}px`;
  const addItem = (text, onClick) => {
    const item = document.createElement("div");
    item.textContent = text;
    item.addEventListener("click", onClick);
    menu.append(item);
    return item;
  };
  for (const name in MARKS) {
    const item = addItem(`Mark ${name[0].toUpperCase()}${name.slice(1)}`, () => toggleMark(tile, name));
    item.className = "color";
    item.style.setProperty("--dot", MARKS[name].color);
  }
  addItem("Clear marks", () => tile.querySelectorAll("[data-qol-mark]").forEach((mark) => mark.remove())).className = "clear";
  document.body.append(menu);
});

// The menu items' own click listeners run before this one, so a click on an item still acts.
document.addEventListener("click", closeMenu);

function logGuess(words, oneAway) {
  let box = document.getElementById("qol-history");
  if (!box) {
    const mistakes = document.querySelector('[class*="Mistakes-module_mistakesWrapper"]');
    if (!mistakes) return console.warn("nyt-games-qol: mistakes counter not found, guess not shown");
    box = document.createElement("div");
    box.id = "qol-history";
    mistakes.after(box);
  }
  const line = document.createElement("div");
  line.textContent = (oneAway ? "1️⃣ " : "   ") + words.join(" ");
  box.append(line);
}

// Capture phase: read the selected tiles before the game's own click handler clears them.
document.addEventListener("click", (event) => {
  if (!event.target.closest('[data-testid="submit-btn"]')) return;
  const selected = document.querySelectorAll(`${TILE}[class*="Card-module_selected"]`);
  if (selected.length !== 4) return;
  const words = [...selected].map((tile) => tile.dataset.flipId.trim().toUpperCase());
  const tilesBefore = document.querySelectorAll(TILE).length;
  let oneAway = false;
  const watchToast = setInterval(() => {
    oneAway ||= /one away/i.test(document.querySelector('[data-testid="connection-toast"]')?.textContent ?? "");
  }, 200);
  // Wait for the board to settle: after a correct guess its four tiles leave the board.
  setTimeout(() => {
    clearInterval(watchToast);
    if (document.querySelectorAll(TILE).length === tilesBefore) logGuess(words, oneAway);
  }, 3200);
}, true);
