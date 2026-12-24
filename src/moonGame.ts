
export const ingredients = [
  {
    id: "moon",
    name: "Moon Dust",
    symbol: "\u263E",
    color: "#B7FF45",
    description: "Acquisition classified.",
  },
  {
    id: "mushroom",
    name: "Suspicious Mushroom",
    symbol: "\u2663",
    color: "#FF2E93",
    description: "Probably not edible.",
  },
  {
    id: "crystal",
    name: "Glitched Crystal",
    symbol: "\u25C7",
    color: "#9747FF",
    description: "Reality is optional.",
  },
  {
    id: "heart",
    name: "Heart Fragment",
    symbol: "\u2665",
    color: "#FF799E",
    description: "Contains unwanted emotions.",
  },
  {
    id: "trash",
    name: "Mystery Scraps",
    symbol: "\u2605",
    color: "#E9B94C",
    description: "Found behind a restaurant.",
  },
];

export interface Recipe {
  id: string;
  ingredients: string[];
  name: string;
  description: string;
  effects: string[];
  color: string;
  dialogue: string;
  rarity: string;
}

const rarities = [
  "",
  "COMMON",
  "UNCOMMON",
  "RARE",
  "LEGENDARY",
  "FORBIDDEN",
];

export function recipeKey(ids: string[]) {
  return [...ids].sort().join("+");
}

function recipe(
  ids: string,
  name: string,
  description: string,
  effects: string,
  color: string,
  dialogue: string
): Recipe {
  const list = ids.split(" ");

  return {
    id: recipeKey(list),
    ingredients: list,
    name,
    description,
    effects: effects.split(" "),
    color,
    dialogue,
    rarity: rarities[list.length],
  };
}

export const recipes: Recipe[] = [
  // COMMON — SINGLE INGREDIENTS

  recipe(
    "moon",
    "Lunar Essence",
    "A mild infusion of suspicious celestial energy.",
    "glow",
    "#B7FF45",
    "I can see in the dark. And through your excuses."
  ),

  recipe(
    "mushroom",
    "Fungal Infestation",
    "A small mushroom has established permanent residence.",
    "mushroom",
    "#FF2E93",
    "I did not consent to becoming a garden."
  ),

  recipe(
    "crystal",
    "Minor System Error",
    "The subject briefly loses compatibility with reality.",
    "glitch",
    "#9747FF",
    "Have you tried turning me off and on again?"
  ),

  recipe(
    "heart",
    "Unexpected Feelings",
    "An unfortunate increase in emotional awareness.",
    "blush",
    "#FF799E",
    "I feel things. Disgusting."
  ),

  recipe(
    "trash",
    "A Questionable Lunch",
    "A nutritionally ambiguous but satisfying meal.",
    "snack",
    "#E9B94C",
    "Compliments to the dumpster."
  ),

  // UNCOMMON — TWO INGREDIENTS

  recipe(
    "moon mushroom",
    "Gravity? Never Heard of It",
    "The subject becomes temporarily incompatible with the floor.",
    "float",
    "#B7FF45",
    "I have ascended beyond the limitations of rent."
  ),

  recipe(
    "moon crystal",
    "Cosmic Malfunction",
    "Celestial energy interferes with local reality.",
    "glitch glow",
    "#9747FF",
    "I appear to be experiencing a software issue."
  ),

  recipe(
    "moon heart",
    "Lunar Lullaby",
    "A surprisingly effective supernatural sleeping aid.",
    "sleep",
    "#9C9AFF",
    "Five more minutes. Cancel my meetings."
  ),

  recipe(
    "moon trash",
    "The Forbidden Snack",
    "A snack containing a questionable amount of radiation.",
    "glow snack",
    "#E9B94C",
    "Finally. Food with nutritional radiation."
  ),

  recipe(
    "mushroom crystal",
    "Pocket Raccoon",
    "Reduces physical size but not administrative authority.",
    "tiny",
    "#9747FF",
    "My physical size does not reflect my authority."
  ),

  recipe(
    "mushroom heart",
    "Unsolicited Affection",
    "Temporarily disables emotional repression.",
    "love",
    "#FF2E93",
    "I love you. Delete that from the record."
  ),

  recipe(
    "mushroom trash",
    "The Potato Incident",
    "The subject has become agriculturally significant.",
    "potato",
    "#C79A69",
    "This is not my final form."
  ),

  recipe(
    "crystal heart",
    "Emotional Overload",
    "Excessive feelings cause a catastrophic system error.",
    "angry glitch",
    "#FF2E93",
    "WHO AUTHORISED THESE FEELINGS?"
  ),

  recipe(
    "crystal trash",
    "Trash Goblin Supreme",
    "Grants an entirely self-appointed royal title.",
    "crown",
    "#E9B94C",
    "At last. Recognition of my rightful status."
  ),

  recipe(
    "heart trash",
    "A Ghost of Bad Decisions",
    "The consequences of poor life choices become visible.",
    "ghost",
    "#C8C0D0",
    "Boo. Now give me your belongings."
  ),

  // RARE — THREE INGREDIENTS

  recipe(
    "moon mushroom crystal",
    "Interdimensional Fungus",
    "A floating fungal organism with unstable dimensions.",
    "float mushroom glitch",
    "#9747FF",
    "I am simultaneously here and in a salad."
  ),

  recipe(
    "moon mushroom heart",
    "Hopeless Moonmantic",
    "Excessive romance combined with questionable levitation.",
    "float love moon",
    "#FF799E",
    "The moon is beautiful tonight. Wait. That's mine."
  ),

  recipe(
    "moon mushroom trash",
    "Cosmic Compost",
    "A potato with an alarming amount of celestial energy.",
    "potato glow moon",
    "#B7FF45",
    "One small step for man. One giant potato."
  ),

  recipe(
    "moon crystal heart",
    "Astral Heartbreak",
    "The subject becomes emotionally and physically transparent.",
    "ghost love float",
    "#9C9AFF",
    "Even in another dimension, feelings are inconvenient."
  ),

  recipe(
    "moon crystal trash",
    "The Moon Tax",
    "Establishes a suspicious celestial monarchy.",
    "crown moon glow",
    "#E9B94C",
    "All moonlight is now subject to taxation."
  ),

  recipe(
    "moon heart trash",
    "Midnight Munchies",
    "Combines extreme sleepiness with an appetite for snacks.",
    "sleep snack",
    "#9C9AFF",
    "Wake me when the leftovers arrive."
  ),

  recipe(
    "mushroom crystal heart",
    "Sentient Software",
    "A corrupted organism develops emotional intelligence.",
    "glitch love mushroom",
    "#FF2E93",
    "ERROR 404: Emotional stability not found."
  ),

  recipe(
    "mushroom crystal trash",
    "The Fungal Monarch",
    "A mushroom-based royal administration.",
    "mushroom crown",
    "#9747FF",
    "I hereby declare this kingdom a protected compost heap."
  ),

  recipe(
    "mushroom heart trash",
    "Weaponised Affection",
    "Aggressive affection. Approach with snacks.",
    "angry love",
    "#FF2E93",
    "YOU ARE APPRECIATED. THIS IS NOT A REQUEST."
  ),

  recipe(
    "crystal heart trash",
    "The Golden Dumpster",
    "The subject becomes an extremely valuable nuisance.",
    "gold glow crown",
    "#E9B94C",
    "I am now a luxury item."
  ),

  // LEGENDARY — FOUR INGREDIENTS

  recipe(
    "moon mushroom crystal heart",
    "The Astral Deity",
    "A celestial being with questionable qualifications.",
    "float glow moon love crown",
    "#D4B1FF",
    "I accept offerings. Preferably snacks."
  ),

  recipe(
    "moon mushroom crystal trash",
    "The Illegal Eclipse",
    "Local reality enters an unauthorised darkness.",
    "eclipse glitch float",
    "#9747FF",
    "The sun has been temporarily repossessed."
  ),

  recipe(
    "moon mushroom heart trash",
    "Love Beyond the Grave",
    "An affectionate spirit refuses to move out.",
    "ghost love moon float",
    "#FF799E",
    "I will haunt you. Respectfully."
  ),

  recipe(
    "moon crystal heart trash",
    "His Royal Moonness",
    "An excessively radiant celestial monarch.",
    "gold crown glow moon float",
    "#E9B94C",
    "Please address me by my full government title."
  ),

  recipe(
    "mushroom crystal heart trash",
    "The Final Brain Cell",
    "A chaotic organism operating on minimal processing power.",
    "mushroom glitch angry crown",
    "#FF2E93",
    "There is a thought in here somewhere."
  ),

  // FORBIDDEN — ALL FIVE INGREDIENTS

  recipe(
    "moon mushroom crystal heart trash",
    "The Incident",
    "Reality has filed a formal complaint. The subject has transcended all known scientific classifications.",
    "ascend float glow crown moon glitch love",
    "#E9B94C",
    "I can see everything. Every timeline. Every unpaid invoice."
  ),
];

export function findRecipe(ids: string[]) {
  return recipes.find(
    item => item.id === recipeKey(ids)
  );
}

const STORAGE_KEY = "trippy-alchemy-v1";

export function loadDiscoveries(): string[] {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return Array.from(
      new Set<string>(
        saved.filter(
          (id: unknown): id is string =>
            typeof id === "string" &&
            recipes.some(item => item.id === id)
        )
      )
    );
  } catch {
    return [];
  }
}

export function saveDiscoveries(ids: string[]) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(ids)
    );
  } catch {
    // The game remains playable without storage.
  }
}

export const labRewards = [
  {
    id: "first",
    name: "Questionable Qualifications",
    description: "Discover your first recipe.",
    symbol: "\u2697",
    requirement: 1,
  },
  {
    id: "ten",
    name: "Unlicensed Alchemist",
    description: "Discover ten different recipes.",
    symbol: "\u25C7",
    requirement: 10,
  },
  {
    id: "forbidden",
    name: "Reality Violation",
    description: "Discover The Incident.",
    symbol: "\u263E",
    requirement: 0,
  },
  {
    id: "complete",
    name: "Certified Mad Scientist",
    description: "Discover all 31 recipes.",
    symbol: "\u2605",
    requirement: 31,
  },
];

export function hasReward(
  rewardId: string,
  discoveries: string[]
) {
  if (rewardId === "forbidden") {
    const forbidden = recipes.find(
      item => item.ingredients.length === 5
    );

    return Boolean(
      forbidden &&
      discoveries.includes(forbidden.id)
    );
  }

  const reward = labRewards.find(
    item => item.id === rewardId
  );

  return Boolean(
    reward &&
    discoveries.length >= reward.requirement
  );
}
