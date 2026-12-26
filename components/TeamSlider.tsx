"use client";

import { useRef } from "react";
import { teamMembers } from "@/lib/site-data";

export function TeamSlider() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: number) => {
    trackRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <div className="team-slider w-slider" style={{ position: "relative" }}>
      <div
        ref={trackRef}
        style={{
          display: "flex",
          gap: "24px",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          paddingBottom: "12px",
          scrollbarWidth: "none",
        }}
      >
        {teamMembers.map((member) => (
          <div
            key={`${member.name}-${member.role}-${member.image}`}
            className="team-slide-item"
            style={{
              flex: "0 0 300px",
              scrollSnapAlign: "start",
              marginRight: 0,
            }}
          >
            <div className="team-member-image-wrap">
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                style={{
                  width: "100%",
                  aspectRatio: "13 / 15",
                  objectFit: "cover",
                  borderRadius: "15px",
                  display: "block",
                }}
              />
            </div>

            <div className="team-content-wrap">
              <div className="team-member-name-wrap">
                <div className="team-member-name">{member.name}</div>
                <div>{member.role}</div>
              </div>

              <div className="team-member-social-wrapper">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="team-member-social-item w-inline-block"
                >
                  <span className="team-social-icon">
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                      <path d="M3 5.5h2.2V14H3V5.5ZM4.1 3.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM13 8.7v5.3h-2.2V8.7c0-1.2-.4-2-1.5-2-1.1 0-1.7.7-2 1.4-.1.2-.1.5-.1.8v6.3H8.2V8.7h2.1v1.5c.3-.5.9-1 2-1 1.3 0 2.1.8 2.1 2.4v5.2H13V8.7Z" />
                    </svg>
                  </span>
                  <span className="team-social-text">LinkedIn</span>
                </a>

                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on Facebook`}
                  className="team-member-social-item w-inline-block"
                >
                  <span className="team-social-icon">
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                      <path d="M8 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm2.4 7.4h1.6V9h-1.6v-1a1.6 1.6 0 0 1 1.6-1.6h1V6.2a2.7 2.7 0 0 0-2.5-1.3c-2.4 0-4 1.4-4 4v1.8H4v2.4h1.6V12h2.2v-2.4h1.9l.3-1.9H8.2V9.4h2v-1.9Z" />
                    </svg>
                  </span>
                  <span className="team-social-text">Facebook</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "12px", marginTop: "24px", justifyContent: "flex-end" }}>
        <button
          type="button"
          aria-label="Previous team member"
          onClick={() => scroll(-1)}
          className="left-arrow team"
          style={{ position: "static", margin: 0, cursor: "pointer" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 14" fill="none" className="left-arrow-icon" aria-hidden="true">
            <path d="M11.002 13C10.002 10.5 5.00195 8 2.00195 7C5.00195 6 9.50195 4.5 11.002 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next team member"
          onClick={() => scroll(1)}
          className="right-arrow team"
          style={{ position: "static", margin: 0, cursor: "pointer" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 14" fill="none" className="right-arrow-icon" aria-hidden="true">
            <path d="M0.998047 13C1.99805 10.5 6.99805 8 9.99805 7C6.99805 6 2.49805 4.5 0.998047 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
