
import React, { useState } from "react";
import { ProjectCategory } from "../types";
import { projects } from "../projects";
import ProjectCard from "./ProjectCard";

const filters: {
  label: string;
  value: ProjectCategory | "All";
}[] = [
  { label: "All work", value: "All" },
  { label: "Games", value: ProjectCategory.GameDesign },
  { label: "VR / XR", value: ProjectCategory.ImmersiveMedia },
  { label: "UI/UX", value: ProjectCategory.UIUX },
  { label: "Animation", value: ProjectCategory.Animation },
  { label: "Experiments", value: ProjectCategory.CreativeCoding },
];

const ProjectsSection: React.FC = () => {
  const [filter, setFilter] =
    useState<ProjectCategory | "All">("All");

  const visible = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="projects" className="projects-shell">

      <div className="projects-topline">
        <span>02 / PROJECT LIBRARY</span>
        <span>INDEX_2026</span>
      </div>

      <div className="projects-heading">

        <div>
          <h2 className="projects-title">
            SELECTED
            <br />
            <em>WORK.</em>
          </h2>

          <p className="projects-lead">
            A collection of games, interactive experiences,
            visual work and creative experiments.
          </p>
        </div>

        <div className="projects-heading-art" aria-hidden="true">
          <svg
            viewBox="0 0 120 120"
            fill="currentColor"
            shapeRendering="crispEdges"
          >
            <path d="M50 0H70V35H85V50H120V70H85V85H70V120H50V85H35V70H0V50H35V35H50Z" />
          </svg>

          <span>+</span>
          <small>WORK / PLAY / CREATE</small>
        </div>

      </div>

      <div className="project-filter-bar">

        <div
          className="project-filters"
          aria-label="Filter projects"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {filter === f.value && (
                <span aria-hidden="true">▸ </span>
              )}
              {f.label}
            </button>
          ))}
        </div>

        <div
          className="project-result-count"
          aria-live="polite"
        >
          {String(visible.length).padStart(2, "0")}
          {" / "}
          {String(projects.length).padStart(2, "0")}
          {" ENTRIES"}
        </div>

      </div>

      <div
        className={`project-grid ${
          filter === "All" ? "project-grid-all" : ""
        }`}
      >
        {visible.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={projects.indexOf(p)}
          />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="project-empty">
          No projects in this category yet.
        </div>
      )}

      <div className="projects-bottomline">
        <span>END OF INDEX //</span>
        <span aria-hidden="true">■ ■ ■</span>
      </div>

    </section>
  );
};

export default ProjectsSection;
