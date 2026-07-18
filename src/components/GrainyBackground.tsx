import { useId } from "react";

export default function GrainyBackground() {
  const noiseId = useId().replace(/:/g, "");

  return (
    <div className="h-screen pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={`grain-${noiseId}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      <div
        className="blob blob-bottom-left absolute -bottom-[20%] -left-[15%] h-[75vmin] w-[75vmin] rounded-full opacity-90"
        style={{
          background: "radial-gradient(circle at 35% 35%, #22d3ee 0%, #6366f1 45%, #a855f7 75%, transparent 100%)",
        }}
      />
      <div
        className="blob blob-top-right absolute -top-[15%] -right-[10%] h-[70vmin] w-[70vmin] rounded-full opacity-90"
        style={{
          background: "radial-gradient(circle at 60% 40%, #c084fc 0%, #818cf8 35%, #22d3ee 65%, transparent 100%)",
        }}
      />

      <div className="absolute inset-0 bg-black/20" />

      <div
        className="grain-overlay absolute inset-[-200%] h-[400%] w-[400%] opacity-[0.45] mix-blend-overlay"
        style={{ filter: `url(#grain-${noiseId})` }}
      />
    </div>
  );
}
