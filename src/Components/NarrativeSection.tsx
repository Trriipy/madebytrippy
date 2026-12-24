
import React from "react";
import "../Styles/narrative.css";

const novels = [
  {
    id: "01",
    title: "Visual Novel 01",
    subtitle: "Ren'Py · Original title pending recovery",
    playUrl: "",
    caseStudyUrl: "",
  },
  {
    id: "02",
    title: "Visual Novel 02",
    subtitle: "Awaiting archival recovery",
    playUrl: "",
    caseStudyUrl: "",
  },
];

const NarrativeSection: React.FC = () => {
  return (
    <section
      id="narrative"
      className="narrative-section"
      aria-labelledby="narrative-heading"
    >
      <div className="narrative-inner">
        <div className="narrative-kicker">
          {"NARRATIVE DESIGN // INTERACTIVE FICTION"}
        </div>

        <h2 id="narrative-heading">
          CHOOSE YOUR STORY.
        </h2>

        <p className="narrative-intro">
          Exploring stories through interaction,
          character and player choice.
        </p>

        <div className="narrative-list">
          {novels.map((novel, index) => (
            <article
              key={novel.id}
              className={`narrative-card ${
                index === 1 ? "narrative-locked" : ""
              }`}
            >
              <div className="narrative-card-header">
                <div className="narrative-icon">
                  {index === 0 ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path d="M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Z" />
                      <path d="M12 6v15" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <rect
                        x="5"
                        y="10"
                        width="14"
                        height="11"
                        rx="1"
                      />
                      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                      <path d="M12 14v3" />
                    </svg>
                  )}
                </div>

                <div>
                  <h3>{novel.title}</h3>
                  <p>{novel.subtitle}</p>
                </div>

                <span className="narrative-number">
                  {`// ${novel.id}`}
                </span>
              </div>

              {index === 0 && (
                <>
                  <div className="narrative-actions">
                    {novel.playUrl ? (
                      <a
                        href={novel.playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="narrative-play"
                      >
                        ▶ PLAY NOVEL
                      </a>
                    ) : (
                      <button
                        className="narrative-play"
                        disabled
                        title="Playable build coming soon"
                      >
                        ▶ PLAY NOVEL
                      </button>
                    )}

                    {novel.caseStudyUrl ? (
                      <a
                        href={novel.caseStudyUrl}
                        className="narrative-breakdown"
                      >
                        DESIGN BREAKDOWN ↗
                      </a>
                    ) : (
                      <button
                        className="narrative-breakdown"
                        disabled
                        title="Design documentation coming soon"
                      >
                        DESIGN BREAKDOWN ↗
                      </button>
                    )}
                  </div>

                  <div className="narrative-status">
                    <span className="narrative-status-dot" />
                    {"STATUS // ARCHIVE RECOVERY IN PROGRESS"}
                  </div>
                </>
              )}
            </article>
          ))}
        </div>

        <div className="narrative-end">
          MORE STORIES TO BE UNLOCKED...
        </div>
      </div>
    </section>
  );
};

export default NarrativeSection;
