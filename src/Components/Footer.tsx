
import React, { useRef, useState } from "react";

import "../Styles/footer.css";

const PixelRaccoon = () => (
  <svg
    viewBox="0 0 70 45"
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <path
      d="M5 0H15V7H30V0H40V27H35V35H10V27H5Z"
      fill="#91869E"
    />

    <path
      d="M5 12H18V17H27V12H40V25H27V20H18V25H5Z"
      fill="#30243D"
    />

    <rect x="11" y="15" width="5" height="5" fill="#B7FF45" />
    <rect x="29" y="15" width="5" height="5" fill="#B7FF45" />
    <rect x="19" y="27" width="7" height="4" fill="#09090D" />

    <path
      d="M40 25H50V18H60V10H65V30H55V38H40Z"
      fill="#91869E"
    />

    <path
      d="M45 25H50V38H45Z M60 10H65V25H60Z"
      fill="#30243D"
    />

    <rect
      x="10"
      y="33"
      width="25"
      height="4"
      fill="#FF2E93"
    />
  </svg>
);

const dialogue = [
  "Oh. Hello, human.",
  "You again?",
  "I don't work here. I just live here.",
  "Don't you have somewhere to be?",
  "Fine. You're one of us now.",
  "Have you checked out the projects yet?",
  "No, you cannot have my shiny things.",
  "I'm technically the creative director.",
  "Please stop poking the wildlife.",
  "I demand compensation in snacks.",
  "404: Patience not found.",
  "You're still here? Respect.",
];

const Footer: React.FC = () => {
  const clicks = useRef(0);

  const [message, setMessage] =
    useState<string | null>(null);

  const interactWithRaccoon = () => {
  clicks.current += 1;

  const index =
    (clicks.current - 1) % dialogue.length;

  setMessage(dialogue[index]);
};

  return (
    <footer className="art-footer">

      <div className="art-footer-inner">

        <div className="footer-main">

          <div>

            <a href="#top" className="footer-wordmark">
              TRIPPY<span>_</span>
            </a>

            <p>
              Fueled by curiosity, bad sleep, and good games.
            </p>

          </div>

          <a href="#top" className="footer-back-top">
            BACK TO TOP ↑
          </a>

        </div>

        <div className="footer-mascot-area">

          {message && (
            <div
              className="footer-mascot-message"
              role="status"
            >
              {message}

              <button
                type="button"
                className="mascot-close"
                aria-label="Close dialogue"
                onClick={() => setMessage(null)}
              >
                ×
              </button>
            </div>
          )}

          <button
            type="button"
            className="footer-mascot"
            aria-label="Talk to the raccoon"
            onClick={interactWithRaccoon}
          >
            <PixelRaccoon />
          </button>

          <span>THANKS FOR EXPLORING!</span>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} ANTARA TRIPATHI
          </span>

          <span>END OF TRANSMISSION.</span>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
