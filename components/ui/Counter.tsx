"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";

type OdometerColumn = {
  digits: string[];
  direction: "up" | "down"; // "down": -90% -> 0%, "up": 0% -> -90%
};

type CounterProps = {
  value: string | number;
  suffix?: string;
  light?: boolean;
  className?: string;
};

function buildColumns(value: string): OdometerColumn[] {
  const chars = value.split("");
  return chars.map((ch, idx) => {
    const isUp = idx % 2 === 1;
    const pool = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
    if (isUp) {
      // Final digit at bottom (-90%)
      return {
        digits: [...pool, ch],
        direction: "up",
      };
    }
    // Final digit at top (0%)
    return {
      digits: [ch, ...pool],
      direction: "down",
    };
  });
}

export function Counter({ value, suffix = "", light = false, className = "" }: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const cols = buildColumns(String(value));
  const textClass = light ? "counter-text text-white" : "counter-text";
  const letterClass = light ? "counter-text-letter text-white" : "counter-text-letter";

  return (
    <div ref={ref} className={`counter-text-wrapper ${className}`} aria-label={`${value}${suffix}`}>
      {cols.map((col, idx) => {
        const startY = col.direction === "down" ? "-90%" : "0%";
        const endY = col.direction === "down" ? "0%" : "-90%";
        return (
          <div
            key={`${idx}-${col.digits.join("")}`}
            style={{
              display: "flex",
              flexDirection: "column",
              transform: `translate3d(0, ${inView ? endY : startY}, 0)`,
              transition: `transform 1.4s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.08}s`,
            }}
            aria-hidden="true"
          >
            {col.digits.map((digit, dIdx) => (
              <div key={dIdx} className={textClass}>
                {digit}
              </div>
            ))}
          </div>
        );
      })}
      {suffix ? (
        <div className={letterClass} aria-hidden="true">
          {suffix}
        </div>
      ) : null}
    </div>
  );
}
