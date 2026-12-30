"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Box, MoveUpRight } from "lucide-react";
import { whatsappUrl } from "@/config/portfolio";

const ArchitecturalModel = dynamic(
  () => import("@/components/3d/ArchitecturalModel"),
  {
    ssr: false,
    loading: () => (
      <div className="model-loading">
        <span className="loading-ring" />
        <p>Preparing your architectural view…</p>
      </div>
    ),
  },
);

export default function Studio() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className="section studio-section"
      id="studio"
      aria-labelledby="studio-title"
    >
      <div className="container">
        <div className="studio-layout">
          <div className="studio-copy">
            <p className="eyebrow">
              <span className="section-number">03</span> Design, in perspective
            </p>
            <h2 id="studio-title">
              A vision.
              <br />
              Every detail.
              <br />
              <em>Every angle.</em>
            </h2>
            <p className="studio-description">
              The depth of a balcony. The rhythm of a louver. The way light
              falls on timber. Explore how these details come together in an
              architectural concept.
            </p>
            <div className="studio-detail-list">
              <div>
                <span>01</span>
                <p>Explore the facade in 360°</p>
              </div>
              <div>
                <span>02</span>
                <p>Compare material palettes</p>
              </div>
              <div>
                <span>03</span>
                <p>See daylight become evening</p>
              </div>
            </div>
            <a
              className="text-link"
              href={whatsappUrl(
                "Hello SS Exterior, I would like to discuss an elevation design and materials for my building.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Imagine your own elevation <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="studio-model-column" ref={root}>
            <div className="studio-model-heading">
              <span>
                <Box size={15} /> The architectural study
              </span>
              <span>
                Interactive / 3D <MoveUpRight size={14} />
              </span>
            </div>
            <div className="studio-viewer">
              {ready ? (
                <ArchitecturalModel />
              ) : (
                <div className="studio-poster">
                  <Image
                    src="/images/refined/timber-villa.webp"
                    alt="Timber and stone facade reference for the interactive architectural study"
                    fill
                    sizes="(max-width: 960px) 100vw, 60vw"
                  />
                  <button
                    className="button button-gold"
                    onClick={() => setReady(true)}
                  >
                    <Box size={18} /> Explore in 3D
                  </button>
                </div>
              )}
            </div>
            <p className="studio-note">
              Illustrative architectural concept. Your final design is developed
              around your site, dimensions and selected materials.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
