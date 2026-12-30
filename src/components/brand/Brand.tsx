import Image from "next/image";

export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand${compact ? " brand--compact" : ""}`}>
      <Image
        src="/brand/ss-monogram.svg"
        width={43}
        height={53}
        alt=""
        className="brand-mark"
      />
      <span className="brand-type">
        <span className="brand-name">
          SS EXTERIOR<span className="brand-dot">.</span>
        </span>
        <span className="brand-tagline">Facades & architectural design</span>
      </span>
    </span>
  );
}
