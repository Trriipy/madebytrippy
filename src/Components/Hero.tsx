
import React from "react";
import { PersonalInfo, socials } from "../data";
import { asset } from "../utils";
import Icon from "./Icon";
import "../Styles/hero.css";

const PixelStar = () => (
  <svg
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <path d="M7 0H9V5H11V7H16V9H11V11H9V16H7V11H5V9H0V7H5V5H7Z" />
  </svg>
);

const Hero: React.FC = () => {
  return (
    <section id="top" className="art-hero">

      <div className="art-hero-grid" />

      <div className="art-hero-inner">

        <div className="art-hero-topline">
          <span>INDEPENDENT PORTFOLIO / 2026</span>

          <span className="art-availability">
            <i />
            OPEN TO WORK
          </span>
        </div>

        <div className="art-hero-layout">

          <div className="art-hero-copy">

            <div className="art-hero-index">
              <span>01</span>
              <span> / INTRODUCTION</span>
            </div>

            <div className="art-hero-kicker">
              Hey, I'm
            </div>

            <h1 className="art-hero-name">
              ANTARA<span>.</span>
            </h1>

            <div className="art-hero-alias">
              <span>AKA</span>
              <strong>TRIPPY!</strong>
              <PixelStar />
            </div>

            <div className="art-hero-role">
              GAME DESIGN / ART & TECHNOLOGY
            </div>

            <p className="art-hero-description">
              {PersonalInfo.introduction}
            </p>

            <div className="art-hero-actions">

              <a href="#projects" className="art-button-primary">
                Explore my work
                <span>↗</span>
              </a>

{PersonalInfo.cvUrl && (
  <div className="art-resume-group">
    <a
      href={asset(PersonalInfo.cvUrl)}
      target="_blank"
      rel="noopener noreferrer"
      className="art-button-secondary"
    >
      Resume ↗
    </a>

    <a
      href={asset(PersonalInfo.cvUrl)}
      download="Antara_Tripathi_CV.pdf"
      className="art-resume-download"
      aria-label="Download resume as PDF"
      data-tooltip="DOWNLOAD CV"
    >
      <Icon name="download" size={19} />
    </a>
  </div>
)}

            </div>

            <div className="art-hero-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={
                    social.url.startsWith("mailto:")
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="art-social-icon"
                  aria-label={social.label}
                  data-tooltip={social.label}
                >
                  <Icon name={social.icon} size={21} />
                </a>
              ))}
            </div>

          </div>

          <div className="art-portrait-area">

            <div className="art-portrait-number">
              001
            </div>

            <div className="art-star art-star-one">
              <PixelStar />
            </div>

            <div className="art-star art-star-two">
              <PixelStar />
            </div>

            <div className="art-portrait-backplate" />

            <div className="art-portrait-frame">

              <img
                src={asset(PersonalInfo.image)}
                alt={PersonalInfo.name}
              />

              <span className="art-corner art-corner-tl" />
              <span className="art-corner art-corner-tr" />
              <span className="art-corner art-corner-bl" />
              <span className="art-corner art-corner-br" />

            </div>

            <div className="art-portrait-label">
              <span>PLAYER PROFILE</span>
              <strong>ANTARA TRIPATHI</strong>
              <small>ART & TECHNOLOGY / 2026</small>
            </div>

            <div className="art-portrait-sticker">
              <PixelStar />
              <span>STAY<br />CURIOUS.</span>
            </div>

          </div>

        </div>

        <div className="art-hero-bottomline">
          <span>SOGANG UNIVERSITY / SEOUL</span>
          <a href="#projects">SCROLL TO EXPLORE ↓</a>
        </div>

      </div>

      <div className="art-ticker" aria-hidden="true">
        <div className="art-ticker-track">
          {[0, 1, 2, 3].map((item) => (
            <span key={item}>
              GAME DESIGN ✳ WORLD-BUILDING ✳
              NARRATIVE DESIGN ✳ INTERACTIVE MEDIA ✳
              VISUAL DEVELOPMENT ✳
            </span>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Hero;
