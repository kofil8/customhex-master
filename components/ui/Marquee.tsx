import type { ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
  trackClassName?: string;
  duration?: number;
};

export function Marquee({
  items,
  className = "hero-marquee-wrapper",
  trackClassName = "hero-marquee-wrap",
  duration = 38,
}: MarqueeProps) {
  return (
    <div className={className} style={{ overflow: "hidden", width: "100%" }}>
      <div
        className="marquee-track"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className={trackClassName} style={{ paddingRight: "inherit" }}>
          {items}
        </div>
        <div className={trackClassName} aria-hidden="true" style={{ paddingRight: "inherit" }}>
          {items}
        </div>
      </div>
    </div>
  );
}
