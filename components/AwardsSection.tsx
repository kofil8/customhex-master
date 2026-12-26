"use client";

import { useState } from "react";
import { awards } from "@/lib/site-data";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

export function AwardsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const brandIcons = [0, 1, 2, 3, 4, 5].map((i) => (
    <img
      key={`brand-${i}`}
      src="/images/icon.png"
      alt="Brand logo"
      className="brand-logo"
      loading="lazy"
    />
  ));

  return (
    <section className="award-section">
      <div className="padding-global padding-110px">
        <div className="w-layout-blockcontainer container slider w-container">
          <div className="award-wrapper">
            <Reveal>
              <div className="award-title-wrap">
                <h2>Our Achievements</h2>
                <div className="award-text-wrap">
                  <p>
                    We’re the greatest part on the digital platform &amp; to achieve
                    many awards.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="award-wrap">
              <div className="award-sticky-wrap">
                <div className="award-extra-image-weap">
                  <img
                    src={awards[activeIndex]?.image ?? awards[0].image}
                    alt={awards[activeIndex]?.name ?? "Award Image"}
                    className="award-extra-image"
                    style={{
                      width: "100%",
                      borderRadius: "15px",
                      objectFit: "cover",
                      transition: "opacity 0.25s ease",
                    }}
                  />
                </div>
              </div>

              <div className="award-item-wrap">
                {awards.map((award, index) => (
                  <div
                    key={award.name}
                    className="award-item"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    tabIndex={0}
                  >
                    <div
                      className="award-content-wrap"
                      style={
                        activeIndex === index
                          ? { backgroundColor: "#f8f8f8" }
                          : undefined
                      }
                    >
                      <div className="award-name">{award.name}</div>
                      <div className="award-plartform">{award.platform}</div>
                      <div className="award-year">{award.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-bottom-wrap">
              <div className="hero-client-item-wrap">
                <div className="hero-client-item">
                  <div>
                    Our Globally{" "}
                    <span className="client-item-span" style={{ color: "#1c1a1e", fontWeight: 700 }}>
                      20K+
                    </span>{" "}
                    Clients.
                  </div>
                </div>
                <div className="hero-client-item">
                  <div>
                    Our Happy Clients{" "}
                    <span className="client-item-span" style={{ color: "#1c1a1e", fontWeight: 700 }}>
                      90%+
                    </span>
                  </div>
                </div>
              </div>

              <Marquee
                className="hero-marquee-wrapper"
                trackClassName="hero-marquee-wrap"
                duration={32}
                items={brandIcons}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
