"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { materials, whatsappUrl } from "@/config/portfolio";

export default function Materials() {
  const [active, setActive] = useState(0);
  const material = materials[active];
  return (
    <section
      className="section materials-section"
      id="materials"
      aria-labelledby="materials-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-number">02</span> Our expertise
            </p>
            <h2 id="materials-title">
              Good design begins
              <br />
              with <em>better materials.</em>
            </h2>
          </div>
          <div className="section-intro">
            <p>
              From a single feature wall to a complete elevation, we help bring
              the right materials, textures and details together.
            </p>
          </div>
        </div>
        <div className="materials-layout">
          <div className="material-list">
            {materials.map((item, index) => (
              <div
                className={`material-item${active === index ? " is-active" : ""}`}
                key={item.id}
              >
                <h3>
                  <button
                    onClick={() => setActive(index)}
                    aria-expanded={active === index}
                    aria-controls={`material-${item.id}`}
                  >
                    <span className="material-number">{item.number}</span>
                    <span>{item.title}</span>
                    {active === index ? (
                      <Minus size={21} />
                    ) : (
                      <Plus size={21} />
                    )}
                  </button>
                </h3>
                <div
                  id={`material-${item.id}`}
                  hidden={active !== index}
                  className="material-description"
                >
                  <h4>{item.subtitle}</h4>
                  <p>{item.description}</p>
                  <a
                    href={whatsappUrl(
                      `Hello SS Exterior, please share your ${item.title} options and help me choose materials for my project.`,
                    )}
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Explore finishes & samples <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="material-visual" aria-live="polite">
            <div className="material-photo">
              <Image
                key={material.id}
                src={material.image}
                alt={`${material.title} detail from the SS Exterior project collection`}
                fill
                sizes="(max-width: 780px) 100vw, 48vw"
              />
              <span className="material-photo-label">
                Material in context <span>{material.number} / 06</span>
              </span>
            </div>
            <div className="material-specs">
              <div>
                <span>Applications</span>
                <p>{material.applications}</p>
              </div>
              <div>
                <span>Explore finishes</span>
                <p>{material.finishes}</p>
              </div>
            </div>
          </div>
        </div>
        <p className="material-footnote">
          Product grades, technical specifications and warranties are confirmed
          with your selected material and project requirements.
        </p>
      </div>
    </section>
  );
}
