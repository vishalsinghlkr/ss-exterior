"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { projects, whatsappUrl } from "@/config/portfolio";
import type { Project } from "@/types/site";
import Dialog from "./Dialog";

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | Project["category"]>("all");
  const [active, setActive] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      projects.filter(
        (project) => filter === "all" || project.category === filter,
      ),
    [filter],
  );
  const activeIndex = filtered.findIndex((project) => project.id === active);
  const project = activeIndex >= 0 ? filtered[activeIndex] : null;
  function step(direction: number) {
    setActive(
      filtered[(activeIndex + direction + filtered.length) % filtered.length]
        .id,
    );
  }
  useEffect(() => {
    if (!active) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight")
        setActive(
          (current) =>
            filtered[
              (filtered.findIndex((item) => item.id === current) + 1) %
                filtered.length
            ].id,
        );
      if (event.key === "ArrowLeft")
        setActive(
          (current) =>
            filtered[
              (filtered.findIndex((item) => item.id === current) -
                1 +
                filtered.length) %
                filtered.length
            ].id,
        );
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [active, filtered]);
  return (
    <section
      className="section portfolio-section"
      id="portfolio"
      aria-labelledby="portfolio-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-number">01</span> Selected projects
            </p>
            <h2 id="portfolio-title">
              Spaces that speak
              <br />
              <em>for themselves.</em>
            </h2>
          </div>
          <div className="section-intro">
            <p>
              Thoughtful facades. Tactile finishes.
              <br />A few of the details that make a place distinctive.
            </p>
            <a className="text-link" href="#enquiry">
              Bring your vision to life <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="portfolio-toolbar">
          <span className="collection-label">The project collection</span>
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {(
              [
                ["all", "All projects"],
                ["exterior", "Exteriors"],
                ["interior", "Interiors"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                className={filter === value ? "is-active" : ""}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
                <span>
                  {String(
                    projects.filter(
                      (item) => value === "all" || item.category === value,
                    ).length,
                  ).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div
          className={`project-grid project-grid--${filtered.length}`}
          aria-live="polite"
        >
          {filtered.map((item) => (
            <article className="project-card" key={item.id}>
              <button
                className="project-image-button"
                onClick={() => setActive(item.id)}
                aria-label={`View ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"
                  className="project-image"
                />
                <span className="project-image-shade" />
                <span className="project-counter">
                  {String(projects.indexOf(item) + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
                <span className="project-open">
                  <Plus size={22} />
                  <span>Explore project</span>
                </span>
              </button>
              <div className="project-caption">
                <div>
                  <p className="project-category">
                    {item.category === "exterior"
                      ? "Exterior architecture"
                      : "Interior details"}
                  </p>
                  <h3>
                    <button onClick={() => setActive(item.id)}>
                      {item.title}
                    </button>
                  </h3>
                  <p className="project-discipline">{item.discipline}</p>
                </div>
                <button
                  className="project-arrow"
                  aria-label={`Explore ${item.title}`}
                  onClick={() => setActive(item.id)}
                >
                  <ArrowUpRight size={23} />
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="portfolio-bottom">
          <p>Every facade starts with a conversation.</p>
          <a
            className="text-link"
            href={whatsappUrl(
              "Hello SS Exterior, I would like to discuss a facade or interior project.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Let’s discuss yours <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
      {project && (
        <Dialog
          title={project.title}
          onClose={() => setActive(null)}
          className="project-dialog"
        >
          <div className="project-dialog-grid">
            <div className="project-dialog-photo">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 780px) 90vw, 55vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="project-dialog-details">
              <p className="eyebrow">
                {project.category === "exterior"
                  ? "Exterior architecture"
                  : "Interior design"}
              </p>
              <h3>{project.discipline}</h3>
              <p>{project.description}</p>
              <div className="material-tags">
                {project.materials.map((material) => (
                  <span key={material}>{material}</span>
                ))}
              </div>
              <p className="photo-note">
                Original client-supplied project photograph.
              </p>
              <a
                className="button button-gold"
                href={whatsappUrl(
                  `Hello SS Exterior, I am interested in a project inspired by "${project.title}". Could we discuss materials and a site visit?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss a similar project <ArrowUpRight size={17} />
              </a>
              <div className="project-paging">
                <button onClick={() => step(-1)} aria-label="Previous project">
                  <ArrowLeft size={19} />
                </button>
                <span>
                  {activeIndex + 1} / {filtered.length}
                </span>
                <button onClick={() => step(1)} aria-label="Next project">
                  <ArrowRight size={19} />
                </button>
              </div>
            </div>
          </div>
        </Dialog>
      )}
    </section>
  );
}
