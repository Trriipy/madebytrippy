
import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ingredients,
  recipes,
  Recipe,
  findRecipe,
  loadDiscoveries,
  saveDiscoveries,
  labRewards,
  hasReward,
} from "../moonGame";

import "../Styles/moon-game.css";

type Phase = "ready" | "brewing" | "result";

const rarityColors: Record<string, string> = {
  COMMON: "#AAA2B4",
  UNCOMMON: "#B7FF45",
  RARE: "#9747FF",
  LEGENDARY: "#FF2E93",
  FORBIDDEN: "#E9B94C",
};

function IngredientIcon({ id }: { id: string }) {
  const color =
    ingredients.find(item => item.id === id)?.color ||
    "#9747FF";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        cx="32"
        cy="55"
        rx="22"
        ry="4"
        fill="#09090D"
      />

      {id === "moon" && (
        <>
          <path
            d="M27 7A23 23 0 1 0 54 39A20 20 0 0 1 27 7Z"
            fill={color}
          />
          <path
            d="M47 5V19M40 12H54"
            stroke={color}
            strokeWidth="3"
          />
        </>
      )}

      {id === "mushroom" && (
        <>
          <path
            d="M26 29L22 53H42L38 29Z"
            fill="#C8C0D0"
            stroke="#91869E"
            strokeWidth="2"
          />
          <path
            d="M6 31Q6 7 32 7Q58 7 58 31Q32 42 6 31Z"
            fill={color}
            stroke="#FF799E"
            strokeWidth="2"
          />
          <circle cx="22" cy="19" r="5" fill="#F5F0F7"/>
          <circle cx="40" cy="15" r="4" fill="#F5F0F7"/>
          <circle cx="44" cy="29" r="3" fill="#F5F0F7"/>
        </>
      )}

      {id === "crystal" && (
        <>
          <path
            d="M32 4L54 24L32 58L10 24Z"
            fill={color}
            stroke="#D4B1FF"
            strokeWidth="2"
          />
          <path
            d="M32 4V58L10 24Z"
            fill="#D4B1FF"
          />
          <path
            d="M10 24H54M32 4L22 24L32 58"
            stroke="#F5F0F7"
            strokeOpacity=".6"
          />
        </>
      )}

      {id === "heart" && (
        <>
          <path
            d="M32 54L10 32C-7 9 20 1 32 18C44 1 71 9 54 32Z"
            fill={color}
            stroke="#FFB4D0"
            strokeWidth="2"
          />
          <path
            d="M34 16L26 31L38 34L31 48"
            stroke="#493052"
            strokeWidth="3"
          />
        </>
      )}

      {id === "trash" && (
        <>
          <path
            d="M12 30L24 16L43 20L51 35L42 52L20 49Z"
            fill="#8C6C58"
            stroke="#E9B94C"
            strokeWidth="2"
          />
          <path
            d="M16 31H44M20 40H40M30 22V48"
            stroke="#E9B94C"
            strokeWidth="3"
          />
          <path
            d="M46 9V23M39 16H53"
            stroke={color}
            strokeWidth="3"
          />
        </>
      )}
    </svg>
  );
}

function Raccoon({
  result,
}: {
  result: Recipe | null;
}) {
  const effects = result?.effects || [];

  const has = (effect: string) =>
    effects.includes(effect);

  const color = result?.color || "#9747FF";

  const fur = has("gold")
    ? "#E9B94C"
    : "#91869E";

  return (
    <g
      transform="translate(348 214)"
      className="lab-raccoon-position"
    >
      {has("eclipse") && (
        <g className="lab-eclipse">
          <circle
            cx="0"
            cy="-25"
            r="65"
            fill="#09090D"
            stroke="#9747FF"
            strokeWidth="4"
          />
        </g>
      )}

      {has("glow") && (
        <g className="lab-aura">
          <circle
            cy="-20"
            r="67"
            fill={color}
            opacity=".12"
          />
          <circle
            cy="-20"
            r="56"
            fill="none"
            stroke={color}
            strokeDasharray="4 8"
            strokeWidth="2"
          />
        </g>
      )}

      <g
        className={[
          "lab-character",
          has("float") ? "lab-float" : "",
          has("ascend") ? "lab-ascend" : "",
          has("angry") ? "lab-angry" : "",
        ].join(" ")}
      >
        <g
          transform={
            has("tiny")
              ? "translate(0 13) scale(.5)"
              : has("sleep")
              ? "translate(0 5) scale(1 .65)"
              : "scale(1)"
          }
          opacity={has("ghost") ? 0.4 : 1}
        >
          {has("potato") ? (
            <g>
              <ellipse
                cx="0"
                cy="-18"
                rx="38"
                ry="30"
                fill="#C79A69"
                stroke="#8C6C58"
                strokeWidth="3"
              />

              <circle cx="-13" cy="-24" r="4" fill="#09090D"/>
              <circle cx="13" cy="-24" r="4" fill="#09090D"/>

              <path
                d="M-7 -7H7"
                stroke="#493052"
                strokeWidth="3"
              />

              <circle cx="-23" cy="-8" r="3" fill="#8C6C58"/>
              <circle cx="22" cy="-33" r="4" fill="#8C6C58"/>
            </g>
          ) : (
            <g
              transform="translate(-42 -64) scale(1.65)"
              shapeRendering="crispEdges"
            >
              <g className="lab-tail">
                <path
                  d="M35 29H44V20H50V12H56V35H48V42H35Z"
                  fill={fur}
                />

                <path
                  d="M44 29H50V42H44Z M50 12H56V26H50Z"
                  fill="#30243D"
                />
              </g>

              <path
                d="M10 27H36V41H30V45H23V41H15V45H8V34H10Z"
                fill={fur}
              />

              <rect
                x="17"
                y="30"
                width="13"
                height="12"
                fill="#C8C0D0"
              />

              <path
                d="M2 0H12V6H26V0H36V27H30V34H8V27H2Z"
                fill={fur}
              />

              <path
                d="M5 3H10V9H5Z M28 3H33V9H28Z"
                fill="#493052"
              />

              <path
                d="M2 12H15V17H23V12H36V24H23V20H15V24H2Z"
                fill="#30243D"
              />

              <g className="lab-eyes">
                <rect
                  x="9"
                  y="15"
                  width="5"
                  height={has("sleep") ? 1 : 5}
                  fill={has("ascend") ? "#F5F0F7" : "#B7FF45"}
                />

                <rect
                  x="25"
                  y="15"
                  width="5"
                  height={has("sleep") ? 1 : 5}
                  fill={has("ascend") ? "#F5F0F7" : "#B7FF45"}
                />
              </g>

              <rect
                x="16"
                y="25"
                width="6"
                height="4"
                fill="#09090D"
              />

              <rect
                x="8"
                y="33"
                width="22"
                height="4"
                fill="#FF2E93"
              />

              {has("blush") && (
                <g fill="#FF799E">
                  <rect x="5" y="25" width="6" height="3"/>
                  <rect x="27" y="25" width="6" height="3"/>
                </g>
              )}

              {has("angry") && (
                <path
                  d="M7 11L16 15M23 15L32 11"
                  stroke="#FF2E93"
                  strokeWidth="2"
                />
              )}

              {has("mushroom") && (
                <g>
                  <rect
                    x="16"
                    y="-9"
                    width="7"
                    height="12"
                    fill="#C8C0D0"
                  />

                  <path
                    d="M4 -8Q4 -22 19 -22Q34 -22 34 -8Z"
                    fill="#FF2E93"
                  />

                  <rect x="12" y="-17" width="4" height="4" fill="#F5F0F7"/>
                  <rect x="24" y="-13" width="4" height="4" fill="#F5F0F7"/>
                </g>
              )}

              {has("crown") && (
                <g
                  transform={
                    has("mushroom")
                      ? "translate(0 -22)"
                      : "translate(0 0)"
                  }
                >
                  <path
                    d="M5 -3L3 -16L13 -9L19 -20L25 -9L35 -16L33 -3Z"
                    fill="#E9B94C"
                  />

                  <rect
                    x="16"
                    y="-10"
                    width="6"
                    height="6"
                    fill="#FF2E93"
                  />
                </g>
              )}

              {has("glitch") && (
                <g className="lab-glitch">
                  <path
                    d="M-5 5H20V9H-5ZM22 21H43V25H22Z"
                    fill="#FF2E93"
                    opacity=".8"
                  />

                  <path
                    d="M-2 28H16V31H-2Z"
                    fill="#B7FF45"
                  />
                </g>
              )}
            </g>
          )}
        </g>

        {has("love") && (
          <g className="lab-hearts" fill="#FF2E93">
            <path d="M-53 -60l-9 -9q-6 -12 9 -5q15 -7 9 5Z"/>
            <path d="M48 -75l-9 -9q-6 -12 9 -5q15 -7 9 5Z"/>
            <path d="M8 -108l-7 -7q-5 -9 7 -4q12 -5 7 4Z"/>
          </g>
        )}

        {has("moon") && (
          <g className="lab-orbit">
            <path
              d="M55 -60A15 15 0 1 0 72 -40A12 12 0 0 1 55 -60Z"
              fill="#E9B94C"
            />
          </g>
        )}

        {has("sleep") && (
          <text
            x="33"
            y="-58"
            fill="#D4B1FF"
            fontSize="20"
            className="lab-hearts"
          >
            Zzz...
          </text>
        )}

        {has("snack") && (
          <g>
            <rect
              x="-12"
              y="-12"
              width="22"
              height="15"
              rx="3"
              fill="#C79A69"
              stroke="#E9B94C"
              strokeWidth="2"
            />

            <circle cx="-5" cy="-7" r="2" fill="#493052"/>
            <circle cx="4" cy="-3" r="2" fill="#493052"/>
          </g>
        )}

        {has("ghost") && (
          <text
            y="-90"
            textAnchor="middle"
            fill="#C8C0D0"
            fontSize="17"
          >
            BOO.
          </text>
        )}
      </g>
    </g>
  );
}

function Laboratory({
  selected,
  result,
  brewing,
}: {
  selected: string[];
  result: Recipe | null;
  brewing: boolean;
}) {
  const color =
    result?.color ||
    ingredients.find(
      item => item.id === selected[selected.length - 1]
    )?.color ||
    "#493052";

  return (
    <div
      className={[
        "lab-scene",
        brewing ? "is-brewing" : "",
        result?.effects.includes("ascend")
          ? "is-forbidden"
          : "",
      ].join(" ")}
    >
      <svg
        viewBox="0 0 500 300"
        role="img"
        aria-label={
          result
            ? `Mr. Trinkets transformed by ${result.name}`
            : "Mr. Trinkets waiting beside an alchemy cauldron"
        }
      >
        <rect width="500" height="300" fill="#191321"/>

        <rect width="500" height="240" fill="#211B2B"/>

        {[50, 120, 190, 260, 330, 400, 470].map(x => (
          <path
            key={x}
            d={`M${x} 0V240`}
            stroke="#30243D"
          />
        ))}

        {/* Window */}

        <rect
          x="330"
          y="15"
          width="130"
          height="100"
          fill="#101016"
          stroke="#493052"
          strokeWidth="6"
        />

        <path
          d="M395 15V115M330 65H460"
          stroke="#493052"
          strokeWidth="4"
        />

        <path
          d="M370 28A20 20 0 1 0 394 53A17 17 0 0 1 370 28Z"
          fill="#D4B1FF"
        />

        {[350, 410, 440].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${30 + i * 12}h6m-3 -3v6`}
            stroke="#91869E"
          />
        ))}

        {/* Ingredient shelves */}

        <path
          d="M20 65H195V74H20Z M20 125H195V134H20Z"
          fill="#493052"
        />

        {[
          [30, 23, "#9747FF"],
          [70, 30, "#B7FF45"],
          [110, 18, "#FF2E93"],
          [151, 31, "#E9B94C"],
          [38, 88, "#FF799E"],
          [90, 82, "#9747FF"],
          [142, 91, "#B7FF45"],
        ].map(([x, y, c], i) => (
          <g
            key={i}
            transform={`translate(${x} ${y})`}
          >
            <path
              d="M8 0H20V10L27 19V34H1V19L8 10Z"
              fill={String(c)}
              fillOpacity=".5"
              stroke={String(c)}
              strokeWidth="2"
            />

            <rect
              x="6"
              y="-4"
              width="16"
              height="5"
              fill="#91869E"
            />

            <path
              d="M5 22H23"
              stroke="#F5F0F7"
              opacity=".5"
            />
          </g>
        ))}

        {/* Warning sign */}

        <rect
          x="215"
          y="22"
          width="90"
          height="57"
          fill="#191321"
          stroke="#E9B94C"
        />

        <text
          x="260"
          y="43"
          fill="#E9B94C"
          fontSize="14"
          textAnchor="middle"
        >
          WARNING
        </text>

        <text
          x="260"
          y="61"
          fill="#91869E"
          fontSize="10"
          textAnchor="middle"
        >
          NO REFUNDS.
        </text>

        {/* Floor */}

        <rect
          y="240"
          width="500"
          height="60"
          fill="#101016"
        />

        <path
          d="M0 240H500M0 270H500"
          stroke="#493052"
          strokeWidth="2"
        />

        <ellipse
          cx="150"
          cy="252"
          rx="87"
          ry="10"
          fill="#09090D"
        />

        <ellipse
          cx="348"
          cy="252"
          rx="65"
          ry="9"
          fill="#09090D"
        />

        {/* Cauldron */}

        <g className="lab-cauldron">
          <path
            d="M78 175Q64 235 108 245H192Q236 235 222 175Z"
            fill="#30243D"
            stroke="#91869E"
            strokeWidth="4"
          />

          <path
            d="M90 237L82 253M210 237L218 253"
            stroke="#91869E"
            strokeWidth="8"
          />

          <ellipse
            cx="150"
            cy="175"
            rx="76"
            ry="18"
            fill="#09090D"
            stroke="#91869E"
            strokeWidth="4"
          />

          <ellipse
            cx="150"
            cy="175"
            rx="64"
            ry="12"
            fill={color}
            opacity=".85"
          />

          <path
            d="M101 204Q110 224 130 228"
            stroke="#6C507E"
            strokeWidth="5"
            fill="none"
          />

          {selected.map((id, i) => (
            <circle
              key={id}
              cx={106 + i * 22}
              cy={168 - (i % 2) * 7}
              r="5"
              fill={
                ingredients.find(item => item.id === id)?.color
              }
            />
          ))}

          {(brewing || result) &&
            Array.from({ length: 7 }, (_, i) => (
              <circle
                key={i}
                className={`lab-bubble bubble-${i}`}
                cx={100 + i * 17}
                cy={162 - (i % 3) * 12}
                r={4 + (i % 3) * 2}
                fill={color}
                opacity=".7"
              />
            ))}

          {(brewing || result) && (
            <g className="lab-steam">
              <path
                d="M120 145Q90 120 125 100Q145 85 120 60"
                stroke={color}
                strokeWidth="5"
                fill="none"
                opacity=".4"
              />

              <path
                d="M170 145Q200 120 165 100Q145 85 175 60"
                stroke={color}
                strokeWidth="5"
                fill="none"
                opacity=".4"
              />
            </g>
          )}
        </g>

        <Raccoon result={result}/>

        {/* Forbidden experiment particles */}

        {result?.effects.includes("ascend") &&
          Array.from({ length: 18 }, (_, i) => (
            <g
              key={i}
              className="lab-cosmic-particle"
              style={{
                animationDelay: `${i * 0.13}s`,
              }}
            >
              <path
                d={`M${25 + (i * 71) % 450} ${30 + (i * 37) % 210}h10m-5 -5v10`}
                stroke={
                  ["#E9B94C", "#FF2E93", "#9747FF", "#B7FF45"][i % 4]
                }
                strokeWidth="2"
              />
            </g>
          ))}

        <text
          x="250"
          y="288"
          fill="#91869E"
          fontSize="13"
          textAnchor="middle"
          fontFamily="VT323, monospace"
        >
          {brewing
            ? "EXPERIMENT IN PROGRESS..."
            : result
            ? "EXPERIMENT COMPLETE // SUBJECT MOSTLY INTACT"
            : "LABORATORY_001 // NO SAFETY INSPECTIONS"}
        </text>
      </svg>
    </div>
  );
}

const MoonGame: React.FC = () => {
  const [selected, setSelected] =
    useState<string[]>([]);

  const [discoveries, setDiscoveries] =
    useState(loadDiscoveries);

  const [result, setResult] =
    useState<Recipe | null>(null);

  const [phase, setPhase] =
    useState<Phase>("ready");

  const [fresh, setFresh] = useState(false);

  const [journalOpen, setJournalOpen] =
    useState(false);

  const [rewardsOpen, setRewardsOpen] =
    useState(false);

  const [filter, setFilter] =
    useState("All");

  const [dialogue, setDialogue] = useState(
    "I have conducted extensive research. By which I mean absolutely none."
  );

  const timer = useRef<number | null>(null);

  const busy = useRef(false);

  useEffect(() => {
    saveDiscoveries(discoveries);
  }, [discoveries]);

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const toggleIngredient = (id: string) => {
    if (phase !== "ready") return;

    setSelected(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const brew = () => {
    if (
      selected.length === 0 ||
      phase !== "ready" ||
      busy.current
    ) return;

    const recipe = findRecipe(selected);

    if (!recipe) return;

    busy.current = true;

    setPhase("brewing");

    setDialogue(
      selected.length === 5
        ? "Wait. ALL of them? That seems legally inadvisable."
        : "For science. And absolutely no other reason."
    );

    timer.current = window.setTimeout(() => {
      setFresh(!discoveries.includes(recipe.id));

      setDiscoveries(previous =>
        previous.includes(recipe.id)
          ? previous
          : [...previous, recipe.id]
      );

      setResult(recipe);
      setPhase("result");
      setDialogue(recipe.dialogue);

      busy.current = false;
      timer.current = null;
    }, selected.length === 5 ? 2400 : 1400);
  };

  const reset = () => {
    if (phase === "brewing") return;

    setSelected([]);
    setResult(null);
    setFresh(false);
    setPhase("ready");

    setDialogue(
      "Another experiment? My lawyer has advised against this."
    );
  };

  const replay = (recipe: Recipe) => {
    if (
      phase === "brewing" ||
      !discoveries.includes(recipe.id)
    ) return;

    setSelected([...recipe.ingredients]);
    setResult(recipe);
    setFresh(false);
    setPhase("result");
    setDialogue(recipe.dialogue);
  };

  const visibleRecipes = recipes.filter(
    recipe =>
      filter === "All" ||
      recipe.rarity === filter
  );

  const earnedRewards = labRewards.filter(
    reward => hasReward(reward.id, discoveries)
  );

  const asset = (path: string) =>
    `${process.env.PUBLIC_URL || ""}/${path.replace(
      /^\/+/,
      ""
    )}`;

  return (
    <div className="alchemy-game">
      <header className="lab-header">
        <span>TRINKETS LABS // EST. QUESTIONABLE</span>
        <span>EXPERIMENT_002</span>
      </header>

      <div className="lab-title">
        <small>UNLICENSED ALCHEMY //</small>
        <h2>Questionable Concoctions.</h2>
        <p>UNSUPERVISED RACCOON. UNLIMITED CONSEQUENCES.</p>
      </div>

      <div className="lab-intro">
        <p>
          Welcome to Mr. Trinkets' laboratory.
          Combine mysterious ingredients and observe
          the consequences. No qualifications required.
        </p>

        <p>
          Select any combination of one to five ingredients.
          Every combination produces a unique discovery.
        </p>
      </div>

      <div className="lab-stats">
        <div>
          <small>DISCOVERIES</small>
          <strong>{discoveries.length}/31</strong>
        </div>

        <div>
          <small>LAB REWARDS</small>
          <strong>{earnedRewards.length}/4</strong>
        </div>

        <div>
          <small>SAFETY INSPECTIONS</small>
          <strong>0</strong>
        </div>
      </div>

      <Laboratory
        selected={selected}
        result={result}
        brewing={phase === "brewing"}
      />

      <div className="lab-dialogue" aria-live="polite">
        <img
          src={asset("/trinkets-icon.svg")}
          alt="Mr. Trinkets"
        />

        <div>
          <small>MR. TRINKETS // LEAD SCIENTIST</small>
          <p>{dialogue}</p>
        </div>
      </div>

      <div className="lab-section-heading">
        <span>INGREDIENT COLLECTION //</span>
        <span>{selected.length}/5 SELECTED</span>
      </div>

      <div className="lab-ingredients">
        {ingredients.map(ingredient => {
          const active = selected.includes(ingredient.id);

          return (
            <button
              type="button"
              key={ingredient.id}
              className={`lab-ingredient ${
                active ? "is-selected" : ""
              }`}
              style={{
                "--ingredient-color": ingredient.color,
              } as React.CSSProperties}
              aria-pressed={active}
              disabled={phase !== "ready"}
              onClick={() =>
                toggleIngredient(ingredient.id)
              }
            >
              <IngredientIcon id={ingredient.id}/>

              <strong>{ingredient.name}</strong>

              <small>{ingredient.description}</small>

              <span className="lab-ingredient-state">
                {active ? "ADDED" : "ADD"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lab-mixture">
        <small>CURRENT MIXTURE //</small>

        <div className="lab-mixture-slots">
          {Array.from({ length: 5 }, (_, i) => {
            const ingredient = ingredients.find(
              item => item.id === selected[i]
            );

            return (
              <div
                key={i}
                className={`lab-slot ${
                  ingredient ? "is-filled" : ""
                }`}
                style={{
                  borderColor: ingredient?.color,
                }}
              >
                {ingredient ? (
                  <IngredientIcon id={ingredient.id}/>
                ) : (
                  <span>+</span>
                )}
              </div>
            );
          })}
        </div>

        {selected.length === 5 && (
          <p className="lab-warning">
            WARNING: This combination has not been
            approved by any known scientific authority.
          </p>
        )}
      </div>

      {phase === "ready" && (
        <div className="lab-actions">
          <button
            type="button"
            className="lab-primary"
            disabled={selected.length === 0}
            onClick={brew}
          >
            Brew questionable potion
          </button>

          <button
            type="button"
            className="lab-secondary"
            disabled={selected.length === 0}
            onClick={() => setSelected([])}
          >
            Empty cauldron
          </button>
        </div>
      )}

      {phase === "brewing" && (
        <div className="lab-brewing-status" role="status">
          <span>BREWING // PLEASE STAND BACK</span>
          <div className="lab-brewing-track">
            <div
              style={{
                animationDuration:
                  selected.length === 5
                    ? "2.4s"
                    : "1.4s",
              }}
            />
          </div>
        </div>
      )}

      {phase === "result" && result && (
        <section
          className={`lab-result ${
            result.rarity === "FORBIDDEN"
              ? "lab-forbidden-result"
              : ""
          }`}
          style={{
            "--result-color": result.color,
          } as React.CSSProperties}
          aria-live="polite"
        >
          <small>
            {fresh
              ? "NEW RECIPE DISCOVERED //"
              : "KNOWN RECIPE //"}
          </small>

          <div className="lab-result-rarity">
            {result.rarity}
          </div>

          <h3>{result.name}</h3>

          <p>{result.description}</p>

          <div className="lab-effect-tags">
            {result.effects.map(effect => (
              <span key={effect}>{effect}</span>
            ))}
          </div>

          {result.rarity === "FORBIDDEN" && (
            <p className="lab-warning">
              REALITY INTEGRITY: QUESTIONABLE.
              INCIDENT REPORT FILED.
            </p>
          )}

          <button
            type="button"
            className="lab-primary"
            onClick={reset}
          >
            Brew something else
          </button>
        </section>
      )}

      {/* Recipe journal */}

      <section className="lab-journal">
        <button
          type="button"
          className="lab-panel-toggle"
          aria-expanded={journalOpen}
          onClick={() =>
            setJournalOpen(previous => !previous)
          }
        >
          <div>
            <strong>The Alchemy Journal</strong>
            <small>
              {discoveries.length}/31 recipes discovered
            </small>
          </div>

          <span>{journalOpen ? "-" : "+"}</span>
        </button>

        <div
          className="lab-progress"
          role="progressbar"
          aria-label="Recipes discovered"
          aria-valuemin={0}
          aria-valuemax={31}
          aria-valuenow={discoveries.length}
        >
          <div
            style={{
              width: `${discoveries.length / 31 * 100}%`,
            }}
          />
        </div>

        {journalOpen && (
          <div className="lab-journal-content">
            <p>
              Every successful experiment is recorded here.
              Select Replay to revisit a discovered reaction.
            </p>

            <div className="lab-filters">
              {[
                "All",
                "COMMON",
                "UNCOMMON",
                "RARE",
                "LEGENDARY",
                "FORBIDDEN",
              ].map(item => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={filter === item}
                  className={
                    filter === item ? "is-active" : ""
                  }
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="lab-recipe-list">
              {visibleRecipes.map(recipe => {
                const discovered =
                  discoveries.includes(recipe.id);

                const number =
                  recipes.indexOf(recipe) + 1;

                return (
                  <article
                    key={recipe.id}
                    className={`lab-recipe ${
                      discovered ? "is-discovered" : ""
                    }`}
                    style={{
                      "--recipe-color":
                        rarityColors[recipe.rarity],
                    } as React.CSSProperties}
                  >
                    <div className="lab-recipe-icon">
                      {discovered ? "\u2697" : "?"}
                    </div>

                    <div className="lab-recipe-info">
                      <small>
                        RECIPE_{String(number).padStart(3, "0")}
                        {" // "}
                        {recipe.rarity}
                      </small>

                      <strong>
                        {discovered
                          ? recipe.name
                          : "Undiscovered concoction"}
                      </strong>

                      {discovered ? (
                        <>
                          <p>{recipe.description}</p>

                          <div className="lab-recipe-formula">
                            {recipe.ingredients.map(id => (
                              <span
                                key={id}
                                title={
                                  ingredients.find(
                                    item => item.id === id
                                  )?.name
                                }
                              >
                                <IngredientIcon id={id}/>
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            className="lab-secondary"
                            disabled={phase === "brewing"}
                            onClick={() => replay(recipe)}
                          >
                            Replay reaction
                          </button>
                        </>
                      ) : (
                        <p>
                          Requires {recipe.ingredients.length}
                          {" ingredient"}
                          {recipe.ingredients.length !== 1
                            ? "s"
                            : ""}.
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Laboratory rewards */}

      <section className="lab-rewards">
        <button
          type="button"
          className="lab-panel-toggle"
          aria-expanded={rewardsOpen}
          onClick={() =>
            setRewardsOpen(previous => !previous)
          }
        >
          <div>
            <strong>Scientific Credentials</strong>
            <small>
              {earnedRewards.length}/4 acquired
            </small>
          </div>

          <span>{rewardsOpen ? "-" : "+"}</span>
        </button>

        {rewardsOpen && (
          <div className="lab-reward-list">
            {labRewards.map(reward => {
              const earned =
                hasReward(reward.id, discoveries);

              return (
                <div
                  key={reward.id}
                  className={`lab-reward ${
                    earned ? "is-earned" : ""
                  }`}
                >
                  <span>
                    {earned ? reward.symbol : "?"}
                  </span>

                  <div>
                    <strong>
                      {earned ? reward.name : "???"}
                    </strong>

                    <p>
                      {earned
                        ? reward.description
                        : "Undiscovered laboratory credential."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {discoveries.length === 31 && (
        <div className="lab-completion">
          <span>{"\u2605"}</span>
          <h3>Certified Mad Scientist.</h3>
          <p>
            Thirty-one experiments.
            Zero ethical approvals.
          </p>
          <p>
            Mr. Trinkets is impressed.
            And mildly concerned.
          </p>
        </div>
      )}

      <footer className="lab-footer">
        <span>DISCOVERIES SAVED ON THIS DEVICE</span>
        <span>ALCHEMY_BUILD_1.0</span>
      </footer>
    </div>
  );
};

export default MoonGame;
