"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/site-data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % testimonials.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section className="testimonial-section">
      <div className="padding-global padding-110px">
        <div className="w-layout-blockcontainer container w-container">
          <div className="testimonial-wrapper">
            <div className="testimonial-top-wrap">
              <div className="testimonial-tilte-wrap">
                <Reveal>
                  <div className="testimonial-subtitle">Customer Feedback</div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2>They Loves Us.</h2>
                </Reveal>
                <div className="testimonial-text-wrap">
                  <Reveal delay={0.14}>
                    <p>
                      We provides a wide range of services aimed at helping{" "}
                      <span className="text-span">Businesses &amp; Organizations.</span>
                    </p>
                  </Reveal>
                </div>
              </div>

              <Reveal delay={0.18}>
                <a
                  href="https://clutch.co"
                  target="_blank"
                  rel="noreferrer"
                  className="clutch-wrap w-inline-block"
                >
                  <div className="clutch-item-wrap">
                    <div className="clutch-text">REVIEWED</div>
                    <img
                      src="/images/682359ac6872f67e0e967583_Logo (6).svg"
                      alt="Clutch Icon"
                      className="clutch-icon"
                    />
                  </div>
                  <div className="clutch-item-wrap">
                    <img
                      src="/images/682359ac6872f67e0e967566_Star.svg"
                      alt="Clutch Star"
                      className="clutch-icon"
                    />
                    <div className="clutch-text _02">50 REVIEWS</div>
                  </div>
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div
                className="testimonial-slider-wrap"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                <div className="testimonial-slider w-slider">
                  <div className="testimonial-musk w-slider-mask">
                    <div
                      className="testimonial-slider-track"
                      style={{
                        transform: `translate3d(-${index * 100}%, 0, 0)`,
                      }}
                    >
                      {testimonials.map((item, i) => (
                        <div key={`${item.name}-${i}`} className="testimonial-slide-item w-slide">
                          <div className="testimonial-aouthor-wrapper">
                            <div className="testimonial-aouthor-warap">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="testimonial-aoutor-image"
                                style={{ borderRadius: "50%", objectFit: "cover" }}
                              />
                              <div className="testimonial-aouthor-text-wrap">
                                <div className="testimonial-aouthor-name">{item.name}</div>
                                <div>{item.role}</div>
                              </div>
                            </div>
                            <img
                              src="/images/682359ac6872f67e0e96756b_Icon (13).svg"
                              alt="Quote Icon"
                              className="quote-icon"
                            />
                          </div>
                          <div className="testimonial-comment-wrap">
                            <div className="testimonial-text">{item.quote}</div>
                            <p className="testimonial-comment">{item.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="slide-nav w-slider-nav w-slider-nav-invert w-round">
                    {testimonials.map((item, itemIndex) => (
                      <button
                        key={`${item.name}-dot-${itemIndex}`}
                        type="button"
                        aria-label={`Show testimonial ${itemIndex + 1}`}
                        onClick={() => setIndex(itemIndex)}
                        className={`w-slider-dot${itemIndex === index ? " w-active" : ""}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <img
        src="/images/682359ac6872f67e0e96755a_Shape (1).svg"
        alt="BG Shape"
        className="bg-shape"
        aria-hidden="true"
      />
      <div className="testimonial-section-overlay" aria-hidden="true" />
    </section>
  );
}
