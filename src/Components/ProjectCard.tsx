
import React from "react";
import { Project, MediaType } from "../types";
import { asset } from "../utils";

const ProjectCard: React.FC<{
  project: Project;
  index: number;
}> = ({ project, index }) => {

  const cover =
    project.cover ||
    project.media.find(
      (m) => m.type === MediaType.Image
    )?.source;

  const number = String(index + 1).padStart(2, "0");

  const accents = [
    "#FF2E93",
    "#9747FF",
    "#B7FF45",
  ];

  const accent = accents[index % accents.length];

  return (
    <a
      className={`project-card ${
        project.featured ? "project-card-featured" : ""
      }`}
      href={`#/project/${project.id}`}
      style={
        {
          "--project-accent": accent,
        } as React.CSSProperties
      }
    >

      <div className="project-cover">

        <div className="project-placeholder">

          <div className="project-placeholder-pattern" />

          <div className="project-placeholder-top">
            <span>PROJECT_FILE_{number}</span>
            <span>[ + ]</span>
          </div>

          <div className="project-placeholder-art">

            <svg
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="15"
                y="15"
                width="70"
                height="70"
                stroke="currentColor"
                strokeWidth="1"
                transform="rotate(45 50 50)"
              />

              <rect
                x="25"
                y="25"
                width="50"
                height="50"
                stroke="currentColor"
                strokeWidth="2"
              />

              <path
                d="M45 10H55V35H65V45H90V55H65V65H55V90H45V65H35V55H10V45H35V35H45Z"
                fill="currentColor"
              />

              <rect
                x="45"
                y="45"
                width="10"
                height="10"
                fill="#09090D"
              />
            </svg>

          </div>

          <div className="project-placeholder-bottom">
            <small>PREVIEW PENDING</small>
            <strong>{number}</strong>
          </div>

        </div>

        {cover && (
          <img
            src={asset(cover)}
            alt={`${project.name} preview`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}

        <div className="project-file-label">
          {number}
          {" / "}
          {project.featured ? "FEATURED" : "PROJECT"}
        </div>

        <span className="project-cover-corner" />

      </div>

      <div className="project-copy">

        <div className="project-card-meta">

          <span className="project-kicker">
            {project.category}
          </span>

          {project.status && (
            <span className="project-status">
              {project.status}
            </span>
          )}

        </div>

        <h3>{project.name}</h3>

        {project.subtitle && (
          <div className="project-card-subtitle">
            {project.subtitle}
          </div>
        )}

        <p>{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-action">
          <span>VIEW CASE STUDY</span>
          <span
            className="project-action-arrow"
            aria-hidden="true"
          >
            ↗
          </span>
        </div>

      </div>

    </a>
  );
};

export default ProjectCard;
