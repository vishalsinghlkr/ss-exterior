"use client";

import { useEffect } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("SS Exterior page error:", error);
  }, [error]);
  return (
    <div className="container" style={{ minHeight: "65vh", paddingBlock: 90 }}>
      <p className="eyebrow">A moment, please</p>
      <h1 style={{ fontSize: "clamp(45px, 7vw, 85px)", marginTop: 24 }}>
        Let’s try that again.
      </h1>
      <p
        style={{
          color: "var(--muted)",
          marginBlock: "25px 35px",
          lineHeight: 1.8,
        }}
      >
        The page couldn’t finish loading. You can try again or speak with our
        studio directly.
      </p>
      <div style={{ display: "flex", gap: 25, flexWrap: "wrap" }}>
        <button className="button button-dark" onClick={reset}>
          <RotateCcw size={16} /> Reload the view
        </button>
        <a className="button button-gold" href="tel:+917905080922">
          Call the studio <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}
