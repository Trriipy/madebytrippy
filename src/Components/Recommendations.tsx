
import React from "react";
import "../Styles/recommendations.css";

const recommendations = [
  {
    id: "01",
    name: "",
    designation: "",
    institution: "",
    excerpt: "",
    pdfUrl: "",
  },
  {
    id: "02",
    name: "",
    designation: "",
    institution: "",
    excerpt: "",
    pdfUrl: "",
  },
];

const Recommendations: React.FC = () => {
  return (
    <section
      id="recommendations"
      className="recommendations-section"
      aria-labelledby="recommendations-heading"
    >
      <div className="recommendations-inner">
        <div className="recommendations-kicker">
          {"REFERENCES // EXTERNAL VALIDATION"}
        </div>

        <h2 id="recommendations-heading">
          KIND WORDS.
        </h2>

        <p className="recommendations-intro">
          Recommendations from educators and
          professionals who have supported my
          academic and creative journey.
        </p>

        <div className="recommendations-grid">
          {recommendations.map((letter) => (
            <article
              className="recommendation-card"
              key={letter.id}
            >
              <div className="recommendation-top">
                <div className="recommendation-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M6 2h9l5 5v15H6z" />
                    <path d="M14 2v6h6" />
                    <path d="M9 12h8M9 16h8" />
                  </svg>
                </div>

                <span className="recommendation-number">
                  {`// ${letter.id}`}
                </span>
              </div>

              <h3>Letter of Recommendation</h3>

              {letter.name && (
                <p className="recommendation-name">
                  {letter.name}
                </p>
              )}

              {letter.designation && (
                <p className="recommendation-meta">
                  {letter.designation}
                </p>
              )}

              {letter.institution && (
                <p className="recommendation-meta">
                  {letter.institution}
                </p>
              )}

              {letter.excerpt && (
                <blockquote>
                  {letter.excerpt}
                </blockquote>
              )}

              <div className="recommendation-bottom">
                {letter.pdfUrl ? (
                  <a
                    href={letter.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    VIEW LETTER ↗
                  </a>
                ) : (
                  <span className="recommendation-pending">
                    AVAILABLE UPON REQUEST
                  </span>
                )}

                <span className="recommendation-format">
                  PDF
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="recommendations-end">
          REFERENCES AVAILABLE UPON REQUEST.
        </div>
      </div>
    </section>
  );
};

export default Recommendations;
