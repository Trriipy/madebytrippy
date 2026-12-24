import React, { useEffect, useState } from "react";

interface Props {
  collected: number;
  visited: boolean;
}

type Behaviour = "idle" | "sniff" | "hug" | "sleep";
type Reaction = "awake" | "annoyed";

const TrinketsPortrait: React.FC<Props> = ({
  collected,
  visited,
}) => {
  const [reaction, setReaction] =
    useState<Reaction | null>(null);

  const [replay, setReplay] =
    useState<Behaviour | null>(null);

  const [replayVersion, setReplayVersion] = useState(0);

  const naturalMode: Behaviour = visited
    ? "sleep"
    : collected >= 5
    ? "hug"
    : collected > 0
    ? "sniff"
    : "idle";

  const baseMode = replay || naturalMode;
  const mode = reaction || baseMode;

  useEffect(() => {
    if (!reaction) return;

    const timer = window.setTimeout(() => {
      setReaction(null);
    }, reaction === "annoyed" ? 3500 : 2500);

    return () => window.clearTimeout(timer);
  }, [reaction]);

  useEffect(() => {
    if (!replay || reaction) return;

    const timer = window.setTimeout(() => {
      setReplay(null);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [replay, replayVersion, reaction]);

  useEffect(() => {
    setReplay(null);
    setReaction(null);
  }, [collected, visited]);

  const captions = {
    idle: "SCANNING FOR SHINY OBJECTS",
    sniff: "SHINY OBJECT DETECTED",
    hug: "PRECIOUS BELONGINGS RECOVERED",
    sleep: "GUARDING THE HOARD",
    awake: "PERSONAL SPACE DISTURBED",
    annoyed: "PERSONAL SPACE VIOLATION",
  };

  const interact = () => {
    setReaction(previous =>
      previous === "awake" || previous === "annoyed"
        ? "annoyed"
        : "awake"
    );
  };

  const behaviours: {
    id: Behaviour;
    name: string;
    symbol: string;
    unlocked: boolean;
  }[] = [
    {
      id: "idle",
      name: "On the lookout",
      symbol: "◉",
      unlocked: true,
    },
    {
      id: "sniff",
      name: "Shiny obsession",
      symbol: "◇",
      unlocked: collected > 0,
    },
    {
      id: "hug",
      name: "My precious",
      symbol: "♥",
      unlocked: collected >= 5,
    },
    {
      id: "sleep",
      name: "Do not disturb",
      symbol: "☾",
      unlocked: visited,
    },
  ];

  const discovered = behaviours.filter(
    behaviour => behaviour.unlocked
  ).length;

  const hasHoard =
    baseMode === "hug" || baseMode === "sleep";

  return (
    <div className="trinkets-portrait">

      <div className="trinkets-portrait-header">
        <span>
          {replay ? "ARCHIVED NPC FEED //" : "LIVE NPC FEED //"}
        </span>

        <span>
          {replay ? "● REPLAY" : "● ONLINE"}
        </span>
      </div>

      <button
        type="button"
        className={`trinkets-scene mode-${mode}`}
        onClick={interact}
        aria-label="Interact with Mr. Trinkets"
      >
        <svg
          viewBox="0 0 240 140"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Ground shadow */}

          <ellipse
            cx="120"
            cy="118"
            rx="75"
            ry="7"
            fill="#09090D"
          />

          {/* Tail */}

          <g className="trinkets-tail">
            <path
              d="M75 85H45V70H25V45H15V80H25V100H75Z"
              fill="#91869E"
            />

            <path
              d="M15 45H25V65H15Z
                 M25 80H45V95H25Z
                 M55 85H65V100H55Z"
              fill="#30243D"
            />
          </g>

          {/* Body */}

          <g className="trinkets-body">
            <path
              d="M65 65H125V110H115V118H95V110H75V118H55V85H65Z"
              fill="#91869E"
            />

            <path
              d="M85 80H115V110H85Z"
              fill="#C8C0D0"
            />
          </g>

          {/* Head */}

          <g className="trinkets-head">

            <path
              d="M95 25H112V38H145V25H162V70H153V88H108V80H95Z"
              fill="#91869E"
            />

            {/* Ears */}

            <path
              d="M100 30H107V40H100Z
                 M150 30H157V40H150Z"
              fill="#493052"
            />

            {/* Raccoon mask */}

            <path
              d="M95 48H118V55H140V48H162V68H140V62H118V68H95Z"
              fill="#30243D"
            />

            {/* Eyes */}

            <g className="trinkets-eyes">
              <rect
                x="112"
                y="53"
                width="7"
                height={mode === "awake" ? 2 : 7}
                fill="#B7FF45"
              />

              <rect
                x="146"
                y="53"
                width="7"
                height="7"
                fill="#B7FF45"
              />
            </g>

            {/* Angry eyebrows */}

            {mode === "annoyed" && (
              <path
                d="M108 48L122 53
                   M142 53L156 48"
                stroke="#FF2E93"
                strokeWidth="3"
              />
            )}

            {/* Snout */}

            <path
              d="M145 70H169V80H145Z"
              fill="#C8C0D0"
            />

            <rect
              x="164"
              y="69"
              width="9"
              height="7"
              fill="#09090D"
            />

            {/* Pink collar */}

            <rect
              x="110"
              y="87"
              width="43"
              height="5"
              fill="#FF2E93"
            />

          </g>

          {/* Paw */}

          <path
            d="M115 100H142V110H115Z"
            fill="#91869E"
          />

          {/* Shiny crystal */}

          {baseMode !== "idle" && (
            <g
              className="trinkets-crystal"
              transform={
                baseMode === "hug" && reaction
                  ? "translate(-48 5)"
                  : undefined
              }
            >
              <path
                d="M178 92L188 80L198 92L188 110Z"
                fill="#9747FF"
              />

              <path
                d="M178 92L188 80V102Z"
                fill="#D4B1FF"
              />

              <path
                d="M188 102L198 92L188 110Z"
                fill="#5827A0"
              />
            </g>
          )}

          {/* Looking around */}

          {mode === "idle" && (
            <g className="trinkets-float">
              <text
                x="183"
                y="45"
                fontSize="22"
                fill="#B7FF45"
                fontFamily="VT323, monospace"
              >
                ?
              </text>
            </g>
          )}

          {/* Sniffing */}

          {mode === "sniff" && (
            <g className="trinkets-sniff">
              <path
                d="M179 73H184 M181 68H188"
                stroke="#AAA2B4"
                strokeWidth="2"
              />

              <text
                x="175"
                y="58"
                fontSize="11"
                fill="#B7FF45"
                fontFamily="VT323, monospace"
              >
                sniff...
              </text>
            </g>
          )}

          {/* Recovered stash */}

          {hasHoard && (
            <g>

              {/* Gold coin */}

              <rect
                x="155"
                y="103"
                width="12"
                height="12"
                fill="#FFD166"
              />

              <rect
                x="158"
                y="106"
                width="6"
                height="6"
                fill="#B88A32"
              />

              {/* Heart fragment */}

              <path
                d="M170 110H174V106H178V110H182V114H178V118H174V114H170Z"
                fill="#FF2E93"
              />

              {/* Extra crystal */}

              <path
                d="M198 105L207 96L216 105L207 116Z"
                fill="#B7FF45"
              />

            </g>
          )}

          {/* Hugging the stash */}

          {mode === "hug" && (
            <g className="trinkets-float">

              <text
                x="180"
                y="52"
                fontSize="22"
                fill="#FF2E93"
              >
                ♥
              </text>

              <text
                x="170"
                y="68"
                fontSize="12"
                fill="#B7FF45"
                fontFamily="VT323, monospace"
              >
                MINE.
              </text>

            </g>
          )}

          {/* Sleeping */}

          {mode === "sleep" && (
            <g className="trinkets-float">
              <text
                x="175"
                y="38"
                fontSize="22"
                fill="#9747FF"
                fontFamily="VT323, monospace"
              >
                Zzz...
              </text>
            </g>
          )}

          {/* One tap — half awake */}

          {mode === "awake" && (
            <g className="trinkets-float">

              <text
                x="175"
                y="40"
                fontSize="18"
                fill="#B7FF45"
                fontFamily="VT323, monospace"
              >
                hm...?
              </text>

              <text
                x="175"
                y="57"
                fontSize="9"
                fill="#91869E"
                fontFamily="VT323, monospace"
              >
                {baseMode === "sleep"
                  ? "five more mins."
                  : "what now?"}
              </text>

            </g>
          )}

          {/* Two taps — annoyed */}

          {mode === "annoyed" && (
            <g className="trinkets-float">

              <text
                x="178"
                y="40"
                fontSize="20"
                fill="#FF2E93"
                fontFamily="VT323, monospace"
              >
                !!
              </text>

              <text
                x="174"
                y="57"
                fontSize="11"
                fill="#FF2E93"
                fontFamily="VT323, monospace"
              >
                RUDE.
              </text>

            </g>
          )}

        </svg>
      </button>

      <div
        className="trinkets-animation-caption"
        aria-live="polite"
      >
        {mode === "awake" && baseMode === "sleep"
          ? "DISTURBED HIS BEAUTY SLEEP"
          : captions[mode]}
      </div>

      <div className="trinkets-tap-hint">
        Psst... try poking him.
      </div>

      {/* Behaviour archive */}

      <div className="trinkets-behaviour-archive">

        <div className="trinkets-archive-header">

          <span>BEHAVIOUR ARCHIVE //</span>

          <span>
            {String(discovered).padStart(2, "0")}/04
          </span>

        </div>

        <div className="trinkets-behaviour-grid">

          {behaviours.map(behaviour => (
            <button
              type="button"
              key={behaviour.id}
              disabled={!behaviour.unlocked}
              aria-pressed={baseMode === behaviour.id}
              className={
                behaviour.unlocked
                  ? "behaviour-unlocked"
                  : "behaviour-locked"
              }
              onClick={() => {
                setReaction(null);
                setReplay(behaviour.id);
                setReplayVersion(previous => previous + 1);
              }}
            >

              <span aria-hidden="true">
                {behaviour.unlocked
                  ? behaviour.symbol
                  : "?"}
              </span>

              {behaviour.unlocked
                ? behaviour.name
                : "Undiscovered"}

            </button>
          ))}

        </div>

        <p className="trinkets-archive-note">
          {replay
            ? "Replaying a discovered behaviour..."
            : discovered === 4
            ? "All behaviours discovered. Replay them anytime."
            : "Discover behaviours as you explore."}
        </p>

        {replay && (
          <button
            type="button"
            className="trinkets-return-live"
            onClick={() => {
              setReplay(null);
              setReaction(null);
            }}
          >
            ↩ RETURN TO LIVE FEED
          </button>
        )}

      </div>

    </div>
  );
};

export default TrinketsPortrait;