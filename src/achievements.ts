export interface Achievement {
  id: string;
  name: string;
  description: string;
  symbol: string;
  secret?: boolean;
}

export const achievements: Achievement[] = [
  {
    id: "arrival",
    name: "A New Challenger",
    description: "Enter the portfolio.",
    symbol: "✦",
  },
  {
    id: "explorer",
    name: "The Explorer",
    description: "Spend some time exploring the project library.",
    symbol: "◇",
  },
  {
    id: "lore",
    name: "Lore Hunter",
    description: "Open a document from the design archive.",
    symbol: "▤",
  },
  {
    id: "curious",
    name: "Curious Human",
    description: "Talk to the raccoon.",
    symbol: "♥",
  },
  {
    id: "credits",
    name: "End Credits",
    description: "Reach the very end of the homepage.",
    symbol: "⚑",
  },
  {
    id: "trash-goblin",
    name: "Certified Trash Goblin",
    description: "Interact with the raccoon five times.",
    symbol: "★",
    secret: true,
  },
  { id: "finders", name: "Finders Keepers", description: "Recover your first missing object.", symbol: "◇" },
  { id: "shiny", name: "Shiny Object Syndrome", description: "Recover all five objects.", symbol: "✦" },
  { id: "hideout", name: "Trespassing Encouraged", description: "Enter Mr. Trinkets' hideout.", symbol: "⚑", secret: true },
  { id: "completionist", name: "Completionist", description: "Unlock every other achievement.", symbol: "★" },
];

export const unlockAchievement = (id: string) => {
  window.dispatchEvent(
    new CustomEvent("trippy-achievement", {
      detail: id,
    })
  );
};

let raccoonClicks = 0;

try {
  raccoonClicks =
    Number(localStorage.getItem("trippy-raccoon-clicks")) || 0;
} catch {
  raccoonClicks = 0;
}

export const registerRaccoonInteraction = () => {
  raccoonClicks += 1;

  try {
    localStorage.setItem(
      "trippy-raccoon-clicks",
      String(raccoonClicks)
    );
  } catch {
    // Continue tracking during this visit.
  }

  unlockAchievement("curious");

  if (raccoonClicks >= 5) {
    unlockAchievement("trash-goblin");
  }
};
