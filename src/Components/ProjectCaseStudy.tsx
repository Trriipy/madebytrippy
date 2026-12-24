
import React from "react";
import { Project, MediaItem, MediaType } from "../types";
import { asset } from "../utils";
import { projectVideoLinks } from "../projects";
import "../Styles/project-video.css";

const Gallery: React.FC<{
  items: MediaItem[];
}> = ({ items }) => (
  <div className="case-gallery">
    {items.map((m, i) => (
      <figure key={`${m.source}-${i}`}>
        {m.type === MediaType.YouTube ? (
          <iframe
            src={m.source}
            title={m.caption || `Project video ${i + 1}`}
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <img
            src={asset(m.source)}
            alt={
              m.alt ||
              m.caption ||
              `Project image ${i + 1}`
            }
            loading="lazy"
          />
        )}

        {m.caption && (
          <figcaption>{m.caption}</figcaption>
        )}
      </figure>
    ))}
  </div>
);

const TextSection: React.FC<{
  title: string;
  items?: string[];
}> = ({ title, items }) =>
  items?.length ? (
    <section className="case-block">
      <h2>{title}</h2>

      {items.map((item, i) => (
        <p key={i}>{item}</p>
      ))}
    </section>
  ) : null;

const ProjectCaseStudy: React.FC<{
  project: Project;
}> = ({ project: p }) => {
  const videoUrl = projectVideoLinks[p.id];

  const videoId = videoUrl
    ? videoUrl.match(
        /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/
      )?.[1]
    : undefined;

  return (
    <article className="case-shell">
      <a className="case-back" href="#projects">
        ← Back to projects
      </a>

      <div className="project-kicker">
        {p.category} / {p.kind}
      </div>

      <h1>{p.name}</h1>

      {p.subtitle && (
        <p className="case-subtitle">
          {p.subtitle}
        </p>
      )}

      <p className="projects-lead">
        {p.description}
      </p>

      {p.cover && (
        <img
          className="case-cover"
          src={asset(p.cover)}
          alt={`${p.name} cover`}
        />
      )}

      <dl className="case-meta">
        {[
          ["Type", p.kind],
          ["Status", p.status],
          ["Role", p.role],
          ["Year", p.year],
          ["Duration", p.duration],
          ["Team", p.teamSize],
          ["Tools", p.tools.join(" · ")],
          ["Platforms", p.platforms?.join(" · ")],
        ]
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>

      {videoId && (
        <section className="case-block case-video-section">
          <div className="case-video-kicker">
            {"MEDIA FILE // PROJECT DEMONSTRATION"}
          </div>

          <h2>Project Demonstration</h2>

          <div className="case-video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title={`${p.name} — Project Demonstration`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="case-video-footer">
            <span>{p.name}</span>

            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WATCH ON YOUTUBE ↗
            </a>
          </div>
        </section>
      )}

      <TextSection
        title="Overview"
        items={p.overview ? [p.overview] : undefined}
      />

      <TextSection
        title="Objective"
        items={p.objective ? [p.objective] : undefined}
      />

      <TextSection
        title="Concept"
        items={p.concept ? [p.concept] : undefined}
      />

      <TextSection
        title="My contributions"
        items={p.responsibilities}
      />

      <TextSection
        title="Core mechanics"
        items={p.mechanics}
      />

      {p.designProcess?.map((s, i) => (
        <section className="case-block" key={i}>
          <h2>{s.title}</h2>

          {s.content.map((t, j) => (
            <p key={j}>{t}</p>
          ))}

          {s.media && <Gallery items={s.media} />}
        </section>
      ))}

      {p.media.length > 0 ? (
        <section className="case-block">
          <h2>Project gallery</h2>
          <Gallery items={p.media} />
        </section>
      ) : (
        <p className="case-pending">
          {videoId
            ? "Additional project media and detailed design documentation are being prepared."
            : "Project media and detailed design documentation are being prepared."}
        </p>
      )}

      <TextSection
        title="Challenges"
        items={p.challenges}
      />

      <TextSection
        title="Outcomes"
        items={p.outcomes}
      />

      <TextSection
        title="Reflections"
        items={p.reflections}
      />

      {p.documents?.length ? (
        <section className="case-block">
          <h2>Documentation</h2>

          {p.documents.map((d) => (
            <p key={d.url}>
              <a
                href={asset(d.url)}
                target="_blank"
                rel="noreferrer"
              >
                {d.title} ↗
              </a>

              {d.description &&
                ` — ${d.description}`}
            </p>
          ))}
        </section>
      ) : null}

      {p.links?.map((l) => (
        <p key={l.url}>
          <a
            href={asset(l.url)}
            target="_blank"
            rel="noreferrer"
          >
            {l.label} ↗
          </a>
        </p>
      ))}

      <a className="case-back" href="#projects">
        ← All projects
      </a>
    </article>
  );
};

export default ProjectCaseStudy;
