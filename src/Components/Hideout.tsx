import React, { useEffect, useState } from "react";
import {
  creativeArchive,
  classifiedDocuments,
  recoveredTreasures,
  CreativeStatus,
} from "../hideout";

import { unlockAchievement } from "../achievements";
import TrinketsPortrait from "./TrinketsPortrait";
import MoonGame from "./MoonGame";
import "../Styles/hideout.css";

type Area =
  | "hoard"
  | "archive"
  | "arcade"
  | "documents"
  | "trinkets";

const areas: {
  id: Area;
  name: string;
  x: number;
  y: number;
  dialogue: string;
}[] = [
  {
    id: "hoard",
    name: "The Hoard",
    x: 18,
    y: 40,
    dialogue: "Everything here was acquired legally. Next question.",
  },
  {
    id: "archive",
    name: "Creative Archive",
    x: 78,
    y: 25,
    dialogue: "Trippy keeps leaving things here. I charge storage fees.",
  },
  {
    id: "arcade",
    name: "The Arcade",
    x: 79,
    y: 62,
    dialogue: "It's not evidence. It's entertainment.",
  },
  {
    id: "documents",
    name: "Classified Files",
    x: 18,
    y: 79,
    dialogue: "Those documents are classified for extremely valid reasons.",
  },
  {
    id: "trinkets",
    name: "Mr. Trinkets",
    x: 48,
    y: 81,
    dialogue: "Make yourself comfortable. Actually, don't.",
  },
];

const statusColors: Record<CreativeStatus, string> = {
  "Freshly made": "#B7FF45",
  "Still cooking": "#9747FF",
  "It lives!": "#FF2E93",
  "The graveyard": "#91869E",
};

const raccoonReplies = [
  "You may admire my belongings from a respectful distance.",
  "Do you have snacks?",
  "I am currently supervising creative development.",
  "The moon? Never heard of it.",
  "I don't appreciate this level of surveillance.",
  "Fine. You can stay a little longer.",
  "Please don't tell the landlord.",
];

export function canEnterHideout(): boolean {
  try {
    const saved = JSON.parse(
      localStorage.getItem("trippy-stash-v1") || "[]"
    );

    return (
      Array.isArray(saved) &&
      ["key", "gem", "potion", "heart", "moon"].every(
        id => saved.includes(id)
      )
    );
  } catch {
    return false;
  }
}

const Hideout: React.FC = () => {
  const [area, setArea] = useState<Area | null>(null);

  const [dialogue, setDialogue] = useState(
    "Welcome to my legally acquired residence. Don't touch anything."
  );

  const [filter, setFilter] =
    useState<CreativeStatus | "All">("All");

  const [replyIndex, setReplyIndex] = useState(0);

  const allowed = canEnterHideout();

  useEffect(() => {
    if (allowed) {
      unlockAchievement("hideout");
    }
  }, [allowed]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousTitle = document.title;

    document.body.style.overflow = "hidden";
    document.title = "Mr. Trinkets' Hideout | TRIPPY_";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (area) {
          setArea(null);
        } else {
          window.location.hash = "#top";
        }
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [area]);

  const inspect = (id: Area) => {
    const selected = areas.find(item => item.id === id);

    setArea(id);

    if (selected) {
      setDialogue(selected.dialogue);
    }
  };

  const talk = () => {
    setDialogue(
      raccoonReplies[replyIndex % raccoonReplies.length]
    );

    setReplyIndex(previous => previous + 1);
  };

  const visiblePieces = creativeArchive.filter(
    piece => filter === "All" || piece.status === filter
  );

  const asset = (path: string) =>
    `${process.env.PUBLIC_URL || ""}/${path.replace(/^\/+/, "")}`;

  if (!allowed) {
    return (
      <div className="hideout-screen">
        <div className="hideout-locked">
          <span className="hideout-eyebrow">
            ACCESS DENIED //
          </span>

          <div className="hideout-lock-symbol">⚿</div>

          <h1>Wrong door, human.</h1>

          <p>
            Mr. Trinkets doesn't remember inviting you.
            Recover his five missing belongings to gain access.
          </p>

          <a className="hideout-button" href="#top">
            ← Return to portfolio
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="hideout-screen">

      <header className="hideout-header">
        <a className="hideout-brand" href="#top">
          TRIPPY_
        </a>

        <span>SECRET_AREA // 001</span>

        <a className="hideout-exit" href="#top">
          ← Leave hideout
        </a>
      </header>

      <div className="hideout-container">

        <div className="hideout-introduction">
          <div>
            <span className="hideout-eyebrow">
              LOCATION DISCOVERED //
            </span>

            <h1>
              Mr. Trinkets'
              <br />
              <em>Hideout.</em>
            </h1>

            <p className="hideout-subtitle">
              PRIVATE PROPERTY. ALLEGEDLY.
            </p>
          </div>

          <div className="hideout-status">
            <span className="hideout-status-dot" />
            PERPETUALLY IN PROGRESS
          </div>
        </div>

        <div className="hideout-note">
          <span>A NOTE FROM ANTARA //</span>

          <p>
            Welcome to my little creative playground away
            from the main portfolio. This is where I keep
            sketches, experiments, finished pieces,
            unfinished ideas and random things I make
            simply because I feel like making them.
          </p>

          <p>
            Nothing here needs to be particularly serious
            or polished. Some things may never be finished.
            Others might become something bigger. I'll keep
            adding to this space as I go.
          </p>
        </div>

        <div className="hideout-room-header">
          <span>ENVIRONMENT // INTERACTIVE</span>
          <span>SELECT AN OBJECT TO INSPECT</span>
        </div>

        <div className="hideout-room">

          <svg
            viewBox="0 0 1000 620"
            className="hideout-room-art"
            aria-hidden="true"
          >

            {/* Room architecture */}

            <rect
              width="1000"
              height="620"
              fill="#100D17"
            />

            <path
              d="M70 45H930V435H70Z"
              fill="#211B2B"
              stroke="#493052"
              strokeWidth="3"
            />

            <path
              d="M0 0L70 45V435L0 620Z"
              fill="#17121F"
            />

            <path
              d="M1000 0L930 45V435L1000 620Z"
              fill="#17121F"
            />

            <path
              d="M70 435H930L1000 620H0Z"
              fill="#30243D"
            />

            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={`M${70 + i * 78} 435L${-130 + i * 115} 620`}
                stroke="#493052"
                strokeWidth="2"
              />
            ))}

            {[470, 515, 565].map(y => (
              <path
                key={y}
                d={`M0 ${y}H1000`}
                stroke="#493052"
                strokeWidth="2"
              />
            ))}

            {/* Ceiling lamp */}

            <path
              d="M500 0V75"
              stroke="#91869E"
              strokeWidth="5"
            />

            <path
              d="M470 75H530L550 112H450Z"
              fill="#B7FF45"
            />

            <ellipse
              cx="500"
              cy="117"
              rx="38"
              ry="5"
              fill="#E6FFB5"
            />

            {/* Window and missing moon */}

            <rect
              x="395"
              y="145"
              width="205"
              height="205"
              rx="100"
              fill="#09090D"
              stroke="#6C507E"
              strokeWidth="8"
            />

            <circle
              cx="530"
              cy="205"
              r="36"
              fill="none"
              stroke="#9747FF"
              strokeDasharray="5 7"
              strokeWidth="2"
            />

            {[
              [425, 205],
              [455, 180],
              [470, 265],
              [555, 280],
              [570, 235],
              [440, 300],
            ].map(([x, y], i) => (
              <path
                key={i}
                d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`}
                stroke="#D4B1FF"
                strokeWidth="2"
              />
            ))}

            <path
              d="M497 145V350M395 248H600"
              stroke="#6C507E"
              strokeWidth="7"
            />

            {/* Treasure shelves */}

            <rect
              x="80"
              y="120"
              width="245"
              height="300"
              fill="#30243D"
              stroke="#6C507E"
              strokeWidth="6"
            />

            <path
              d="M80 210H325M80 310H325"
              stroke="#6C507E"
              strokeWidth="10"
            />

            {/* Books */}

            {[100, 121, 142, 163, 184].map((x, i) => (
              <rect
                key={x}
                x={x}
                y={150 + (i % 2) * 10}
                width="17"
                height={55 - (i % 2) * 10}
                fill={
                  ["#9747FF", "#FF2E93", "#B7FF45"][i % 3]
                }
              />
            ))}

            {/* Crystal */}

            <g className="hideout-floating-crystal">
              <path
                d="M260 143L280 170L260 202L240 170Z"
                fill="#9747FF"
              />

              <path
                d="M260 143V185L240 170Z"
                fill="#D4B1FF"
              />
            </g>

            {/* Potion */}

            <path
              d="M130 235H150V258L172 295H108L130 258Z"
              fill="#FF2E93"
              stroke="#F5B4D6"
              strokeWidth="3"
            />

            <rect
              x="126"
              y="229"
              width="28"
              height="9"
              fill="#91869E"
            />

            {/* Pocket moon */}

            <g className="hideout-floating-moon">
              <path
                d="M251 234A32 32 0 1 0 280 290A27 27 0 0 1 251 234Z"
                fill="#B7FF45"
              />
            </g>

            {/* Storage boxes */}

            <rect
              x="102"
              y="337"
              width="90"
              height="67"
              fill="#493052"
              stroke="#91869E"
              strokeWidth="2"
            />

            <rect
              x="205"
              y="350"
              width="100"
              height="54"
              fill="#493052"
              stroke="#91869E"
              strokeWidth="2"
            />

            <path
              d="M130 351H162M235 364H275"
              stroke="#B7FF45"
              strokeWidth="4"
            />

            {/* Creative pinboard */}

            <rect
              x="650"
              y="100"
              width="260"
              height="190"
              fill="#59445E"
              stroke="#9747FF"
              strokeWidth="6"
            />

            <g transform="rotate(-9 705 170)">
              <rect
                x="671"
                y="125"
                width="70"
                height="92"
                fill="#E3D5D0"
              />

              <path
                d="M680 191L703 146L730 191Z"
                fill="none"
                stroke="#493052"
                strokeWidth="3"
              />

              <circle
                cx="705"
                cy="132"
                r="4"
                fill="#FF2E93"
              />
            </g>

            <g transform="rotate(8 805 165)">
              <rect
                x="770"
                y="120"
                width="80"
                height="100"
                fill="#D4C5BA"
              />

              <path
                d="M782 144H835M782 158H828M782 172H835M782 186H815"
                stroke="#493052"
                strokeWidth="3"
              />

              <circle
                cx="810"
                cy="127"
                r="4"
                fill="#B7FF45"
              />
            </g>

            <g transform="rotate(-5 845 235)">
              <rect
                x="812"
                y="209"
                width="70"
                height="55"
                fill="#9747FF"
              />

              <path
                d="M830 245L845 222L863 245Z"
                fill="#211B2B"
              />
            </g>

            {/* Arcade desk */}

            <rect
              x="654"
              y="415"
              width="267"
              height="17"
              fill="#9747FF"
            />

            <path
              d="M675 432V525M900 432V525"
              stroke="#493052"
              strokeWidth="13"
            />

            <rect
              x="713"
              y="312"
              width="155"
              height="95"
              rx="5"
              fill="#493052"
              stroke="#91869E"
              strokeWidth="4"
            />

            <rect
              x="725"
              y="324"
              width="131"
              height="66"
              fill="#09090D"
            />

            <text
              x="790"
              y="352"
              fill="#B7FF45"
              fontSize="16"
              textAnchor="middle"
              fontFamily="VT323, monospace"
            >
              MOON_HEIST
            </text>

            <text
              x="790"
              y="375"
              fill="#9747FF"
              fontSize="14"
              textAnchor="middle"
              fontFamily="VT323, monospace"
              className="hideout-blink"
            >
              INSERT CHAOS
            </text>

            <rect
              x="778"
              y="407"
              width="25"
              height="8"
              fill="#91869E"
            />

            {/* Classified chest */}

            <rect
              x="90"
              y="460"
              width="190"
              height="100"
              rx="4"
              fill="#493052"
              stroke="#91869E"
              strokeWidth="4"
            />

            <path
              d="M90 490H280"
              stroke="#91869E"
              strokeWidth="4"
            />

            <rect
              x="172"
              y="480"
              width="25"
              height="28"
              fill="#B7FF45"
            />

            <text
              x="185"
              y="540"
              fontSize="15"
              textAnchor="middle"
              fill="#D4B1FF"
              fontFamily="VT323, monospace"
            >
              DO NOT OPEN
            </text>

            {/* Raccoon rug */}

            <ellipse
              cx="490"
              cy="526"
              rx="167"
              ry="59"
              fill="#493052"
            />

            <ellipse
              cx="490"
              cy="526"
              rx="145"
              ry="45"
              fill="#211B2B"
              stroke="#9747FF"
              strokeWidth="3"
            />

            {/* Mr. Trinkets */}

            <g
              transform="translate(397 439) scale(2.4)"
              shapeRendering="crispEdges"
            >
              <g className="hideout-raccoon-tail">
                <path
                  d="M40 25H50V18H60V10H65V30H55V38H40Z"
                  fill="#91869E"
                />

                <path
                  d="M45 25H50V38H45Z M60 10H65V25H60Z"
                  fill="#30243D"
                />
              </g>

              <path
                d="M5 0H15V7H30V0H40V27H35V35H10V27H5Z"
                fill="#91869E"
              />

              <path
                d="M5 12H18V17H27V12H40V25H27V20H18V25H5Z"
                fill="#30243D"
              />

              <rect
                x="11"
                y="15"
                width="5"
                height="5"
                fill="#B7FF45"
              />

              <rect
                x="29"
                y="15"
                width="5"
                height="5"
                fill="#B7FF45"
              />

              <rect
                x="19"
                y="27"
                width="7"
                height="4"
                fill="#09090D"
              />

              <rect
                x="10"
                y="33"
                width="25"
                height="4"
                fill="#FF2E93"
              />
            </g>

          </svg>

          {/* Interactive hotspots */}

          {areas.map(item => (
            <button
              key={item.id}
              type="button"
              className={`hideout-hotspot ${
                area === item.id ? "is-selected" : ""
              }`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
              }}
              aria-label={`Inspect ${item.name}`}
              onClick={() => inspect(item.id)}
            >
              <span className="hideout-hotspot-marker">+</span>
              <span className="hideout-hotspot-label">
                {item.name}
              </span>
            </button>
          ))}

        </div>

        <div
          className="hideout-dialogue"
          aria-live="polite"
        >
          <div className="hideout-dialogue-avatar">
            <img
              src={asset("/trinkets-icon.svg")}
              alt="Mr. Trinkets"
            />
          </div>

          <div>
            <span>MR. TRINKETS //</span>
            <p>{dialogue}</p>
          </div>

          <button type="button" onClick={talk}>
            Talk ↗
          </button>
        </div>

        <div className="hideout-area-navigation">
          {areas.map(item => (
            <button
              type="button"
              key={item.id}
              aria-pressed={area === item.id}
              onClick={() => inspect(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>

        {area && (
          <section
            className="hideout-inspection"
            aria-label="Object inspection"
          >
            <div className="hideout-inspection-header">
              <span>OBJECT_INSPECTION //</span>

              <button
                type="button"
                onClick={() => setArea(null)}
                aria-label="Close inspection"
              >
                ×
              </button>
            </div>

            {/* The Hoard */}

            {area === "hoard" && (
              <>
                <h2>The Hoard.</h2>

                <p>
                  Five extremely valuable objects.
                  Ownership remains disputed.
                </p>

                <div className="hideout-treasure-grid">
                  {recoveredTreasures.map(treasure => (
                    <article
                      key={treasure.name}
                      className="hideout-treasure"
                    >
                      <div
                        className="hideout-treasure-symbol"
                        style={{ color: treasure.color }}
                      >
                        {treasure.symbol}
                      </div>

                      <small style={{ color: treasure.color }}>
                        {treasure.rarity}
                      </small>

                      <h3>{treasure.name}</h3>

                      <p>{treasure.description}</p>
                    </article>
                  ))}
                </div>
              </>
            )}

            {/* Creative Archive */}

            {area === "archive" && (
              <>
                <h2>The Creative Archive.</h2>

                <p>
                  A living collection of personal work,
                  experiments and things that exist
                  just because they can.
                </p>

                <div className="hideout-filters">
                  {(
                    [
                      "All",
                      "Freshly made",
                      "Still cooking",
                      "It lives!",
                      "The graveyard",
                    ] as const
                  ).map(status => (
                    <button
                      key={status}
                      type="button"
                      aria-pressed={filter === status}
                      onClick={() => setFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="hideout-archive-grid">
                  {visiblePieces.map(piece => (
                    <article
                      key={piece.id}
                      className="hideout-creative-card"
                    >
                      {piece.image ? (
                        <img
                          src={asset(piece.image)}
                          alt={piece.title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="hideout-creative-placeholder">
                          <span>✳</span>
                          <small>CREATIVE EXPERIMENT</small>
                        </div>
                      )}

                      <div className="hideout-creative-content">
                        <small
                          style={{
                            color: statusColors[piece.status],
                          }}
                        >
                          {piece.status.toUpperCase()}
                        </small>

                        <h3>{piece.title}</h3>

                        <span className="hideout-medium">
                          {piece.medium}
                          {piece.date ? ` / ${piece.date}` : ""}
                        </span>

                        <p>{piece.description}</p>

                        {piece.link && (
                          <a
                            href={piece.link}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Explore ↗
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                {visiblePieces.length === 0 && (
                  <div className="hideout-empty">
                    Nothing here yet. Creativity operates
                    on its own schedule.
                  </div>
                )}

                <p className="hideout-footnote">
                  This archive will grow whenever inspiration
                  strikes. No release schedule. No deadlines.
                </p>
              </>
            )}

            {/* Arcade */}

            {area === "arcade" && (
              <MoonGame />
            )}

{/* Classified Files */}

            {area === "documents" && (
              <>
                <h2>Classified Files.</h2>

                <p>
                  Unauthorized reading is strictly encouraged.
                </p>

                <div className="hideout-files">
                  {classifiedDocuments.map(file => (
                    <details key={file.id}>
                      <summary>
                        <small>FILE_{file.id}</small>
                        <strong>{file.title}</strong>
                      </summary>

                      <div>
                        <span>{file.classification}</span>
                        <p>{file.content}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </>
            )}

            {/* Mr. Trinkets' Corner */}

            {area === "trinkets" && (
              <>
                <h2>The Creative Director.</h2>

                <p>
                  Currently unavailable for professional
                  responsibilities.
                </p>

                <div className="stash-panel hideout-npc">
                  <TrinketsPortrait
                    collected={5}
                    visited={true}
                  />
                </div>

                <button
                  type="button"
                  className="hideout-button"
                  onClick={talk}
                >
                  Bother Mr. Trinkets
                </button>
              </>
            )}

          </section>
        )}

        <footer className="hideout-footer">
          <span>
            NO RACCOONS WERE EMPLOYED RESPONSIBLY
            IN THE MAKING OF THIS WEBSITE.
          </span>

          <a href="#top">Return to the real world ↗</a>
        </footer>

      </div>
    </div>
  );
};

export default Hideout;