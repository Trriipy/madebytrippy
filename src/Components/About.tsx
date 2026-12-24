
import React from "react";
import { PersonalInfo } from "../data";
import { asset } from "../utils";
import "../Styles/about.css";

const About: React.FC = () => {
  const colors = [
    "#FF2E93",
    "#9747FF",
    "#B7FF45",
  ];

  return (
    <section id="about" className="art-about">

      <div className="art-about-inner">

        <div className="about-topline">
          <span>04 / BEHIND THE SCREEN</span>
          <span>PROFILE_001</span>
        </div>

        <div className="about-heading">

          <h2>
            A LITTLE
            <br />
            <em>ABOUT ME.</em>
          </h2>

          <svg
            viewBox="0 0 100 100"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M40 0H60V40H100V60H60V100H40V60H0V40H40Z" />
          </svg>

        </div>

        <div className="about-layout">

          <aside className="about-profile">

            <div className="about-profile-header">
              <span>PROFILE / AT_01</span>
              <span>[ + ]</span>
            </div>

            <div className="about-profile-image">
              <img
                src={asset(
                  PersonalInfo.aboutImage ||
                  PersonalInfo.image
                )}
                alt={PersonalInfo.name}
                loading="lazy"
              />

              <span className="about-image-label">
                CHARACTER INFO
              </span>
            </div>

            <div className="about-profile-content">

              <h3>{PersonalInfo.name}</h3>

              <span className="about-alias">
                AKA TRIPPY
              </span>

              <div className="about-profile-divider" />

              <div className="about-profile-field">
                <small>EDUCATION</small>
                <strong>Art & Technology</strong>
                <span>Sogang University, Seoul</span>
              </div>

              <div className="about-profile-field">
                <small>GRADUATION</small>
                <strong>Class of 2026</strong>
              </div>

              <div className="about-profile-status">
                <i />
                AVAILABLE FOR OPPORTUNITIES
              </div>

            </div>

          </aside>

          <div className="about-story">

            <div className="about-story-label">
              THE HUMAN BEHIND THE WORK //
            </div>

            <h3>
              A curious mind.
              <br />
              A creative one, too.
            </h3>

            <div className="about-biography">

              {PersonalInfo.bio.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

            </div>

            <div className="about-interest-panel">

              <span>PERSONAL INTERESTS //</span>

              <div className="about-interest-tags">
                {[
                  "Story-driven games",
                  "Open-world exploration",
                  "Survival horror",
                  "Indie games",
                  "Illustration",
                  "World-building",
                ].map((interest) => (
                  <span key={interest}>
                    {interest}
                  </span>
                ))}
              </div>

            </div>

            <div className="about-sticker">
              ALWAYS A WORK IN PROGRESS
              <span>✳</span>
            </div>

          </div>

        </div>

        <div className="about-toolkit">

          <div className="about-toolkit-heading">

            <div>
              <span>04.1 / CREATIVE INVENTORY</span>
              <h3>Creative toolkit<span>.</span></h3>
            </div>

            <div className="about-toolkit-decoration">
              [ + + + ]
            </div>

          </div>

          <div className="about-skills-grid">

            {PersonalInfo.skills.map((group, index) => (
              <article
                className="about-skill-card"
                key={group.title}
                style={
                  {
                    "--skill-accent":
                      colors[index % colors.length],
                  } as React.CSSProperties
                }
              >

                <div className="about-skill-number">
                  {String(index + 1).padStart(2, "0")}
                  <span> / SKILL SET</span>
                </div>

                <h4>{group.title}</h4>

                <ul>
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <span aria-hidden="true">▸</span>
                      {skill}
                    </li>
                  ))}
                </ul>

              </article>
            ))}

          </div>

        </div>

        <div className="about-bottomline">
          <span>PROFILE END //</span>
          <span>■ ■ ■</span>
        </div>

      </div>

    </section>
  );
};

export default About;
