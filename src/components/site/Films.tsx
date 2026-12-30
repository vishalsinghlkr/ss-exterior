"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { films } from "@/config/portfolio";
import type { Film } from "@/types/site";
import Dialog from "./Dialog";

function FilmDialog({ film, close }: { film: Film; close: () => void }) {
  return (
    <Dialog title={film.subtitle} onClose={close} className="film-dialog">
      <video
        controls
        autoPlay
        playsInline
        preload="metadata"
        poster={film.poster}
        className="film-player"
        aria-label={film.title}
      >
        <source src={film.src} type="video/mp4" />
        Your browser does not support this video.{" "}
        <a href={film.src}>Open the film</a>.
      </video>
      <div className="film-dialog-footer">
        <p>{film.title}</p>
        <a
          href={film.src}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Open film <ArrowUpRight size={16} />
        </a>
      </div>
    </Dialog>
  );
}

export function HeroFilmButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="hero-film-button"
        onClick={() => setOpen(true)}
        aria-label="Play the SS Exterior brand film"
      >
        <Play size={18} fill="currentColor" />
        <span>
          Watch the film<small>00:58 / The SS Exterior story</small>
        </span>
      </button>
      {open && <FilmDialog film={films[0]} close={() => setOpen(false)} />}
    </>
  );
}

export default function Films() {
  const [active, setActive] = useState<Film | null>(null);
  return (
    <section
      className="section films-section"
      id="films"
      aria-labelledby="films-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-number">04</span> In motion
            </p>
            <h2 id="films-title">
              The details.
              <br />
              <em>A little closer.</em>
            </h2>
          </div>
          <div className="section-intro">
            <p>
              Meet our materials, explore the finishes and see the SS Exterior
              story unfold.
            </p>
          </div>
        </div>
        <div className="film-grid">
          {films.map((film, index) => (
            <article className="film-card" key={film.id}>
              <button
                onClick={() => setActive(film)}
                className="film-cover"
                aria-label={`Play ${film.subtitle}`}
              >
                <Image
                  src={film.cover}
                  alt={film.title}
                  fill
                  sizes="(max-width: 780px) 100vw, 50vw"
                />
                <span className="film-shade" />
                <span className="film-card-label">
                  SS Exterior / Studio film 0{index + 1}
                </span>
                <span className="film-play">
                  <Play size={25} fill="currentColor" />
                </span>
                <span className="film-time">{film.duration}</span>
              </button>
              <div className="film-caption">
                <div>
                  <p>{film.subtitle}</p>
                  <h3>
                    <button onClick={() => setActive(film)}>
                      {film.title}
                    </button>
                  </h3>
                </div>
                <button
                  className="project-arrow"
                  aria-label={`Watch ${film.subtitle}`}
                  onClick={() => setActive(film)}
                >
                  <ArrowUpRight size={24} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && <FilmDialog film={active} close={() => setActive(null)} />}
    </section>
  );
}
