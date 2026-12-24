import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { unlockAchievement } from "../achievements";
import TrinketsPortrait from "./TrinketsPortrait";

import "../Styles/stash.css";

const items = [
  {
    id: "key",
    name: "The Stolen Key",
    rarity: "UNCOMMON",
    color: "#B7FF45",
    lore: "Its original owner would probably like it back.",
    hint: "Every adventure begins somewhere.",
    spot: ".art-hero-bottomline",
    reply: "Oh! That's mine. Don't ask where I got it.",
  },
  {
    id: "gem",
    name: "Glitched Crystal",
    rarity: "RARE",
    color: "#9747FF",
    lore: "A fragment of an unfinished world. Occasionally defies the laws of physics.",
    hint: "Among worlds that are still being built.",
    spot: ".projects-topline",
    reply: "Careful. Reality is optional around that thing.",
  },
  {
    id: "potion",
    name: "Questionable Potion",
    rarity: "UNCOMMON",
    color: "#FF2E93",
    lore: "Do not drink. Do not sniff. Do not ask.",
    hint: "Knowledge is a dangerous thing.",
    spot: ".documents-heading",
    reply: "That's definitely not evidence.",
  },
  {
    id: "heart",
    name: "Heart Fragment",
    rarity: "RARE",
    color: "#FF2E93",
    lore: "Evidence that even a trash goblin has feelings. He denies everything.",
    hint: "Find the human behind the screen.",
    spot: ".about-interest-panel",
    reply: "I have no emotional attachment to that. Obviously.",
  },
  {
    id: "moon",
    name: "Pocket Moon",
    rarity: "LEGENDARY",
    color: "#B7FF45",
    lore: "An entire celestial body, conveniently pocket-sized. Acquisition method classified.",
    hint: "Where conversations begin and adventures end.",
    spot: ".contact-bottomline",
    reply: "The sky didn't need it anyway.",
  },
];

type Item = typeof items[number];

const KEY = "trippy-stash-v1";

function read(): string[] {
  try {
    const saved = JSON.parse(
      localStorage.getItem(KEY) || "[]"
    );

    return Array.isArray(saved)
      ? items
          .filter(item => saved.includes(item.id))
          .map(item => item.id)
      : [];
  } catch {
    return [];
  }
}

function Sprite({ item }: { item: Item }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke={item.color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {item.id === "key" ? (
        <>
          <circle cx="8" cy="8" r="5" />
          <path d="m12 12 9 9m-5-5 3-3m-1 5 3-3" />
        </>
      ) : item.id === "gem" ? (
        <>
          <path d="M3 8 7 3h10l4 5-9 13zM3 8h18M7 3l5 18 5-18" />
        </>
      ) : item.id === "potion" ? (
        <>
          <path d="M9 3h6M10 3v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3M7 16h10" />
          <circle cx="12" cy="18" r=".5" />
        </>
      ) : item.id === "heart" ? (
        <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
      ) : (
        <path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z M17 2v6m-3-3h6" />
      )}
    </svg>
  );
}

export function useStash() {
  const [found, setFound] = useState(read);

  const [notice, setNotice] = useState<Item | null>(null);

  const [met, setMet] = useState(() => {
    try {
      return localStorage.getItem("trippy-stash-met") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const click = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest(".footer-mascot")
      ) {
        setMet(true);

        try {
          localStorage.setItem("trippy-stash-met", "1");
        } catch {}
      }
    };

    document.addEventListener("click", click, true);

    return () =>
      document.removeEventListener("click", click, true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(found));
    } catch {}

    const timer = window.setTimeout(() => {
      if (found.length) {
        unlockAchievement("finders");
      }

      if (found.length === items.length) {
        unlockAchievement("shiny");
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [found]);

  useEffect(() => {
    if (!notice) return;

    const timer = window.setTimeout(
      () => setNotice(null),
      4500
    );

    return () => window.clearTimeout(timer);
  }, [notice]);

  const collect = (item: Item) => {
    if (found.includes(item.id)) return;

    setFound(previous =>
      previous.includes(item.id)
        ? previous
        : [...previous, item.id]
    );

    setNotice(item);
  };

  return {
    found,
    notice,
    collect,
    met,
    clearNotice: () => setNotice(null),
  };
}

type Stash = ReturnType<typeof useStash>;

export function StashObjects({ stash }: { stash: Stash }) {
  const [hosts, setHosts] =
    useState<(Element | null)[]>([]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        setHosts(
          items.map(item =>
            document.querySelector(item.spot)
          )
        );
      });
    };

    update();

    window.addEventListener("hashchange", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <>
      {items.map((item, index) =>
        hosts[index] && !stash.found.includes(item.id)
          ? createPortal(
              <button
                type="button"
                className="stash-object"
                aria-label={`Collect ${item.name}`}
                title="Something shiny..."
                onClick={() => stash.collect(item)}
              >
                <Sprite item={item} />
              </button>,
              hosts[index]!,
              item.id
            )
          : null
      )}

      {stash.notice && (
        <div className="stash-notice" role="status">
          <Sprite item={stash.notice} />

          <div>
            <small>ITEM ACQUIRED +1</small>
            <strong>{stash.notice.name}</strong>
            <p>MR. TRINKETS: {stash.notice.reply}</p>
          </div>

          <button
            type="button"
            aria-label="Dismiss item notification"
            onClick={stash.clearNotice}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}

export function StashPanel({
  tab,
  stash,
}: {
  tab: string;
  stash: Stash;
}) {
  const [selected, setSelected] = useState(0);

  const item = items[selected];

  const complete = stash.found.length === items.length;

  let visited = false;

  try {
    const saved = JSON.parse(
      localStorage.getItem("trippy-achievements-v2") || "[]"
    );

    visited =
      Array.isArray(saved) && saved.includes("hideout");
  } catch {
    visited = false;
  }

  /* ========================================
     NPC PROFILE
     ======================================== */

  if (tab === "NPC") {
    return (
      <div className="stash-panel trinkets-profile">

        <small>NPC_DATABASE // ENTRY_001</small>

        <TrinketsPortrait
          collected={stash.found.length}
          visited={visited}
        />

        <h2>Mr. Trinkets<span>.</span></h2>

        <div className="trinkets-title">
          THE RESIDENT TRASH GOBLIN
        </div>

        <p className="trinkets-identity">
          Self-appointed creative director
          <br />
          He/Him · Chaotic Neutral
        </p>

        <div className="trinkets-stats">
          {[
            { name: "Curiosity", value: 100 },
            { name: "Mischief", value: 95 },
            { name: "Stealth", value: 80 },
            { name: "Self-control", value: 12 },
            {
              name: "Respect for private property",
              value: 2,
            },
          ].map(stat => (
            <div
              className="trinkets-stat-row"
              key={stat.name}
            >
              <span className="trinkets-stat-name">
                {stat.name}
              </span>

              <div
                className="trinkets-stat-track"
                role="progressbar"
                aria-label={stat.name}
                aria-valuenow={stat.value}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="trinkets-stat-fill"
                  style={{
                    width: `${stat.value}%`,
                    background:
                      stat.value > 50
                        ? "#B7FF45"
                        : "#FF2E93",
                  }}
                />
              </div>

              <span className="trinkets-stat-value">
                {stat.value}/100
              </span>
            </div>
          ))}
        </div>

        <div className="trinkets-backstory">
          <p>
            Nobody knows when he moved into the portfolio.
            He doesn't pay rent, refuses to leave, and
            claims intellectual ownership of everything shiny.
          </p>
        </div>

      </div>
    );
  }

  /* ========================================
     QUEST PANEL
     ======================================== */

  if (tab === "Quests") {
    return (
      <div className="stash-panel">

        <small>SIDE QUEST_001</small>

        <h2>The Missing Stash.</h2>

        <strong>DEFINITELY NOT STOLEN.</strong>

        <p>
          {complete
            ? "You found everything?! Fine. You can come inside."
            : stash.met || stash.found.length
            ? "I've misplaced five extremely valuable objects. They are legally mine. Probably. Help me find them?"
            : "A suspicious raccoon seems to be hiding something. Talk to him or find a shiny object."}
        </p>

        <small>{stash.found.length}/5 RECOVERED</small>

        <button
          type="button"
          className="stash-action"
          disabled={!complete}
          onClick={() => {
            if (!complete) return;

            unlockAchievement("hideout");
            window.location.hash = "#/hideout";
          }}
        >
          {complete
            ? visited
              ? "Return to Mr. Trinkets' Hideout ↗"
              : "Enter Mr. Trinkets' Hideout ↗"
            : "Hideout locked"}
        </button>

        {complete && (
          <div className="stash-detail">
            <small>SECRET AREA UNLOCKED</small>

            <p>
              A private collection of treasures,
              creative experiments and suspicious
              activities awaits.
            </p>
          </div>
        )}

      </div>
    );
  }

  /* ========================================
     INVENTORY
     ======================================== */

  return (
    <div className="stash-panel">

      <h2>Inventory.</h2>

      <small>
        STASH RECOVERED // {stash.found.length}/5
      </small>

      <div className="stash-grid">
        {items.map((entry, index) => (
          <button
            type="button"
            key={entry.id}
            aria-label={
              stash.found.includes(entry.id)
                ? entry.name
                : `Undiscovered object ${index + 1}`
            }
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {stash.found.includes(entry.id)
              ? <Sprite item={entry} />
              : "?"}
          </button>
        ))}
      </div>

      <div className="stash-detail">
        {stash.found.includes(item.id) ? (
          <>
            <h3>{item.name}</h3>

            <small style={{ color: item.color }}>
              {item.rarity}
            </small>

            <p>{item.lore}</p>
          </>
        ) : (
          <>
            <strong>UNDISCOVERED OBJECT</strong>

            <p>Hint: {item.hint}</p>
          </>
        )}
      </div>

    </div>
  );
}