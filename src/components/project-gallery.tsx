"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const projectVisual: Record<string, string> = {
  "youngs-pest-control": "youngs-pest-control",
  "ai-voice-clinic": "ai-voice-clinic",
  "yazdan-properties": "yazdan-properties",
  meat4you: "meat4you",
  "rossum-pohoda": "rossum-pohoda",
  "b2b-flight-booking-platform": "b2b-flight-booking-platform",
  "ai-real-estate-brochure-generator": "ai-real-estate-brochure-generator",
  "ugc-video-generation-pipeline": "ugc-video-generation-pipeline",
};

const evidenceImages: Record<string, { src: string; alt: string }> = {
  "youngs-pest-control": {
    src: "/projects/evidence/youngs-dashboard.webp",
    alt: "Actual Youngs Pest Control AI dashboard",
  },
  "yazdan-properties": {
    src: "/projects/evidence/yazdan-inbound.webp",
    alt: "Actual Yazdan inbound WhatsApp AI workflow",
  },
  "ai-voice-clinic": {
    src: "/projects/evidence/clinic-client-management-redacted.webp",
    alt: "Redacted AI Voice Clinic management interface",
  },
};

type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: readonly string[];
  featured: boolean;
};

export function ProjectGallery({ projects }: { projects: readonly Project[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filters = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  const normalizedQuery = query.trim().toLowerCase();

  const visibleProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesCategory = category === "All" || project.category === category;
        const searchableText =
          `${project.title} ${project.summary} ${project.stack.join(" ")}`.toLowerCase();
        return matchesCategory && searchableText.includes(normalizedQuery);
      }),
    [projects, category, normalizedQuery],
  );

  return (
    <>
      <div className="portfolio-tools">
        <div className="portfolio-search">
          <label htmlFor="project-search">Search projects</label>
          <input
            id="project-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by project, platform or capability…"
          />
        </div>

        <div className="portfolio-filters" role="group" aria-label="Filter projects by discipline">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              onClick={() => setCategory(filter)}
              className={category === filter ? "filter-chip active" : "filter-chip"}
              aria-pressed={category === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <p className="portfolio-count" aria-live="polite">
          Showing {visibleProjects.length} of {projects.length} projects
        </p>
      </div>

      <div className="cards-3">
        {visibleProjects.map((project, index) => {
          const evidence = evidenceImages[project.slug];
          const visualSlug = projectVisual[project.slug];

          return (
            <Link
              href={`/projects/${project.slug}`}
              className="card project-card"
              key={project.slug}
            >
              <div className={`project-art project-art-${index % 8}`}>
                {evidence ? (
                  <>
                    <img className="project-evidence-thumb" src={evidence.src} alt={evidence.alt} loading="lazy" decoding="async" />
                    <span className="evidence-card-label">IMPLEMENTATION EVIDENCE</span>
                  </>
                ) : visualSlug ? (
                  <>
                    <img
                      src={`/projects/${visualSlug}.svg`}
                      alt={`Conceptual illustration for ${project.title}`}\n                      loading="lazy"\n                      decoding="async"
                    />
                    <span className="evidence-card-label">CONCEPTUAL ILLUSTRATION</span>
                  </>
                ) : (
                  <div className="project-art-placeholder">
                    <span>SPARKFORGE / CASE {String(index + 1).padStart(2, "0")}</span>
                    <small>PROJECT OVERVIEW</small>
                  </div>
                )}
              </div>

              <div className="project-info">
                <span className="number">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <span className="project-link">View project details ↗</span>
              </div>
            </Link>
          );
        })}
      </div>

      {visibleProjects.length === 0 && (
        <div className="empty-results">
          <h3>No matching projects</h3>
          <p>Try another keyword or clear the category filter.</p>
          <button
            className="btn btn-outline"
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
