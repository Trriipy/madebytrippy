
import React, { useState } from "react";
import { PersonalInfo, socials } from "../data";
import { asset } from "../utils";
import Icon from "./Icon";
import "../Styles/contact.css";

const Contact: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState("COPY");

  const professionalOrder = ["Email", "LinkedIn", "GitHub"];

  const professionalSocials = socials
    .filter((social) =>
      professionalOrder.includes(social.label)
    )
    .sort(
      (a, b) =>
        professionalOrder.indexOf(a.label) -
        professionalOrder.indexOf(b.label)
    );

  const casualSocials = socials.filter(
    (social) => !professionalOrder.includes(social.label)
  );

  const emailSocial = socials.find(
    (social) => social.url.startsWith("mailto:")
  );

  const emailAddress = emailSocial
    ? emailSocial.url.replace("mailto:", "").split("?")[0]
    : "";

  const copyEmail = async () => {
    if (!emailAddress) return;

    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("COPIED!");
    } catch {
      setCopyStatus("FAILED");
    }

    window.setTimeout(() => {
      setCopyStatus("COPY");
    }, 2000);
  };

  return (
    <section id="contact" className="art-contact">
      <div className="art-contact-inner">

        <div className="contact-topline">
          <span>05 / OPEN CHANNEL</span>
          <span>STATUS: AVAILABLE</span>
        </div>

        <div className="contact-layout">

          <div className="contact-copy">

            <h2>
              NEW
              <br />
              QUEST<span>?</span>
            </h2>

            <p className="contact-lead">
              Looking for another player on your team?
            </p>

            <p className="contact-description">
              {PersonalInfo.contactText}
            </p>

            <div className="contact-sticker">
              CURRENT OBJECTIVE:
              <br />
              GET HIRED.
            </div>

          </div>

          <div className="contact-right">

            <svg
              className="contact-pixel-dialogue"
              viewBox="0 0 100 85"
              aria-hidden="true"
              shapeRendering="crispEdges"
            >
              <path
                d="M10 0H90V10H100V60H90V70H40L20 85V70H10V60H0V10H10Z"
                fill="#09090D"
              />

              <rect
                x="20"
                y="30"
                width="12"
                height="12"
                fill="#B7FF45"
              />

              <rect
                x="44"
                y="30"
                width="12"
                height="12"
                fill="#B7FF45"
              />

              <rect
                x="68"
                y="30"
                width="12"
                height="12"
                fill="#B7FF45"
              />
            </svg>

            <div className="contact-links-panel">

              <div className="contact-panel-header">
                SELECT CONNECTION //
              </div>

              <div className="contact-professional">

                {professionalSocials.map((social) => (
                  <div
                    className="contact-link-row"
                    key={social.label}
                  >
                    <a
                      href={social.url}
                      target={
                        social.url.startsWith("mailto:")
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      <span className="contact-link-icon">
                        <Icon name={social.icon} size={20} />
                      </span>

                      <span>{social.label}</span>

                      <span className="contact-link-arrow">
                        ↗
                      </span>
                    </a>

                    {social.url.startsWith("mailto:") && (
                      <button
                        type="button"
                        className="contact-copy-email"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        title="Copy email address"
                        aria-live="polite"
                      >
                        {copyStatus}
                      </button>
                    )}
                  </div>
                ))}

                {PersonalInfo.cvUrl && (
                  <div className="contact-link-row">

                    <a
                      href={asset(PersonalInfo.cvUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      <span className="contact-link-icon">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M6 2h8l5 5v15H6z" />
                          <path d="M14 2v6h5" />
                          <path d="M9 12h7M9 16h7" />
                        </svg>
                      </span>

                      <span>Resume / CV</span>

                      <span className="contact-link-arrow">
                        ↗
                      </span>
                    </a>

                    <a
                      href={asset(PersonalInfo.cvUrl)}
                      download="Antara_Tripathi_CV.pdf"
                      className="contact-download-cv"
                      aria-label="Download resume as PDF"
                      title="Download CV"
                    >
                      <Icon name="download" size={17} />
                    </a>

                  </div>
                )}

              </div>

              {casualSocials.length > 0 && (
                <div className="contact-elsewhere">

                  <div className="contact-elsewhere-title">
                    ELSEWHERE ON THE INTERNET //
                  </div>

                  <div className="contact-casual-links">
                    {casualSocials.map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-casual-link"
                      >
                        <Icon
                          name={social.icon}
                          size={17}
                        />

                        <span>{social.label}</span>

                        <span className="contact-casual-arrow">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>

                </div>
              )}

            </div>

          </div>

        </div>

        <div className="contact-bottomline">
          <span>AWAITING NEW QUESTS! //</span>
          <span>■ ■ ■</span>
        </div>

      </div>
    </section>
  );
};

export default Contact;
