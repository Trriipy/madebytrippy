
import React from "react";
import { documents } from "../documents";
import { asset } from "../utils";
import "../Styles/documents.css";

const DocumentsSection: React.FC = () => {
  return (
    <section id="documents" className="documents-section">
      <div className="documents-container">

        <div className="documents-heading">
          <span className="documents-eyebrow">
            RESEARCH & DESIGN THINKING
          </span>

          <h2>Design Documentation & Analysis</h2>

          <p>
            Beyond playable experiences — exploring game
            mechanics, narrative structures, player experiences
            and creative concepts through design documentation
            and critical analysis.
          </p>
        </div>

        <div className="documents-grid">
          {documents.map((doc) => (
            <article className="document-card" key={doc.id}>

              {doc.cover && (
                <div className="document-cover">
                  <img
                    src={asset(doc.cover)}
                    alt={doc.title}
                  />
                </div>
              )}

              <div className="document-content">

                <div className="document-meta">
                  <span className="document-category">
                    {doc.category}
                  </span>

                  <span>
                    {doc.year}
                    {doc.pages ? ` · ${doc.pages} pages` : ""}
                  </span>
                </div>

                <h3>{doc.title}</h3>

                <h4>{doc.subtitle}</h4>

                <p>{doc.description}</p>

                {doc.context && (
                  <div className="document-context">
                    {doc.context}
                  </div>
                )}

                <div className="document-tags">
                  {doc.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="document-actions">
                  <a
                    href={asset(doc.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="document-primary"
                  >
                    Read Analysis ↗
                  </a>

                  <a
                    href={asset(doc.pdf)}
                    download
                    className="document-secondary"
                  >
                    Download PDF ↓
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default DocumentsSection;
