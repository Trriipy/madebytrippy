
import React from "react";
import { PersonalInfo, socials } from "../data";
import { asset } from "../utils";
import "../Styles/contact.css";

const Contact: React.FC = () => {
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
              LET'S
              <br />
              TALK<span>.</span>
            </h2>

            <p className="contact-lead">
              Have a project, an opportunity,
              or just something interesting to share?
            </p>

            <p className="contact-description">
              {PersonalInfo.contactText}
            </p>

            <div className="contact-sticker">
              GOOD THINGS START
              <br />
              WITH A CONVERSATION.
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

              {socials.map((social, index) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >

                  <span className="contact-link-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{social.label}</span>

                  <span className="contact-link-arrow">
                    ↗
                  </span>

                </a>
              ))}

              {PersonalInfo.cvUrl && (
                <a
                  href={asset(PersonalInfo.cvUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link-number">
                    {String(socials.length + 1).padStart(2, "0")}
                  </span>

                  <span>Resume / CV</span>

                  <span className="contact-link-arrow">
                    ↗
                  </span>
                </a>
              )}

            </div>

          </div>

        </div>

        <div className="contact-bottomline">
          <span>TRANSMISSION OPEN //</span>
          <span>■ ■ ■</span>
        </div>

      </div>

    </section>
  );
};

export default Contact;
