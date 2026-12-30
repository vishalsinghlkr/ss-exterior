import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container" style={{ minHeight: "65vh", paddingBlock: 90 }}>
      <p className="eyebrow">404 / A different direction</p>
      <h1 style={{ fontSize: "clamp(48px, 8vw, 90px)", marginTop: 24 }}>
        A space yet to be built.
      </h1>
      <p style={{ marginBlock: "25px 35px", color: "var(--muted)" }}>
        The page you’re looking for isn’t here. Explore our projects to find
        your next idea.
      </p>
      <a className="button button-dark" href="/#portfolio">
        Back to our work <ArrowUpRight size={17} />
      </a>
    </div>
  );
}
