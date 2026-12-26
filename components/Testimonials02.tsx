"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const slides = [
  {
    logo: "/images/6823595f792c005f0383b2cd_Logo.svg",
    text: "Outstanding Apps! They are very helpful & mindblowing to get services. Providing awesome care and creativity for customer satisfaction.",
    image: "/images/6826ab9e437f61387bb8bbc9_Image (1).webp",
    name: "Willium Jmaes",
    role: "Product Manger",
  },
  {
    logo: "/images/6823595f792c005f0383b2c9_Logo (4).svg",
    text: "Outstanding Apps! They are very helpful & mindblowing to get services. Providing awesome care and creativity for customer satisfaction.",
    image: "/images/682ae81164ac07fc1aa87666_Image (2).webp",
    name: "Robertson Hilton",
    role: "Project Manager (HR)",
  },
  {
    logo: "/images/6823595f792c005f0383b2cc_Logo (5).svg",
    text: "Outstanding Apps! They are very helpful & mindblowing to get services. Providing awesome care and creativity for customer satisfaction.",
    image: "/images/6826ab8dd479049d12250c58_Image.webp",
    name: "Robert Kcarery",
    role: "QA Engineer",
  },
];

export function Testimonials02() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const item = slides[index];

  return (
    <section className="testimonial-section-02">
      <div className="padding-global padding-110px">
        <div className="w-layout-blockcontainer container slider w-container">
          <div className="testimonial-wrapper-02">
            <Reveal>
              <div className="testimonial-tilte-wrap">
                <h2>They Loves Us</h2>
                <div className="testimonial-text-wrap">
                  <p>
                    We’re the greatest part on the digital platform &amp; to achieve
                    many awards.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="testimonial-main-wrap">
              <div className="testimonial-image-wrap">
                <img
                  src="/images/682aee76d2c57b83474364f7_Image (3).webp"
                  alt="Testimonial"
                  className="testimonial-image left"
                  loading="lazy"
                />
                <img
                  src="/images/682aee7b9ead6e45d8e5a1ce_Image (4).webp"
                  alt="Testimonial"
                  className="testimonial-image"
                  loading="lazy"
                />
                <img
                  src="/images/682aee7d126887eebd7d2e59_Image (5).webp"
                  alt="Testimonial"
                  className="testimonial-image left"
                  loading="lazy"
                />
              </div>

              <div
                className="testimonial-slider-wrap-02"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                <div className="testimonial-slider-02 w-slider" style={{ position: "relative" }}>
                  <div className="testimonial-musk-02 w-slider-mask">
                    <div className="testimonial-content-wrap">
                      <img src={item.logo} alt="Client Logo" />
                      <div className="testimonial-comment-wrap">
                        <p className="testimonial-comment-02">{item.text}</p>
                      </div>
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
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() => setIndex((c) => (c - 1 + slides.length) % slides.length)}
                    className="left-arrow w-slider-arrow-left"
                    style={{ left: "0px", top: "50%", transform: "translateY(-50%)", cursor: "pointer" }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 14" fill="none" className="left-arrow-icon" aria-hidden="true">
                      <path d="M11.002 13C10.002 10.5 5.00195 8 2.00195 7C5.00195 6 9.50195 4.5 11.002 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => setIndex((c) => (c + 1) % slides.length)}
                    className="right-arrow w-slider-arrow-right"
                    style={{ position: "absolute", right: "0px", top: "50%", transform: "translateY(-50%)", cursor: "pointer" }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 14" fill="none" className="right-arrow-icon" aria-hidden="true">
                      <path d="M0.998047 13C1.99805 10.5 6.99805 8 9.99805 7C6.99805 6 2.49805 4.5 0.998047 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>

                <div className="review-wrap">
                  <a href="https://clutch.co" target="_blank" rel="noreferrer" className="review-item w-inline-block">
                    <div className="clutch-item-wrap">
                      <div className="clutch-text">REVIEWED</div>
                      <img src="/images/682359ac6872f67e0e967583_Logo (6).svg" alt="Clutch Icon" className="clutch-icon" />
                    </div>
                    <div className="clutch-item-wrap">
                      <img src="/images/682359ac6872f67e0e967566_Star.svg" alt="Clutch Star" className="clutch-icon" />
                      <div className="clutch-text _02">50 REVIEWS</div>
                    </div>
                  </a>
                  <a href="https://business.google.com/reviews" target="_blank" rel="noreferrer" className="review-item w-inline-block">
                    <div className="clutch-item-wrap" style={{ justifyContent: "center" }}>
                      <img src="/images/682aeba979469e5dea25d682_Icon (14).svg" alt="Google Icon" className="clutch-icon" />
                    </div>
                    <div className="clutch-item-wrap">
                      <img src="/images/682aebb0999c8270fa740107_Star (1).svg" alt="Google Star" className="clutch-icon" />
                      <div className="clutch-text _02">
                        GOOGLE REVIEW <span className="clutch-text-span">(4.5)</span>
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="testimonial-image-wrap">
                <img
                  src="/images/682aee83631566afd53252d1_Image (6).webp"
                  alt="Testimonial"
                  className="testimonial-image"
                  loading="lazy"
                />
                <img
                  src="/images/682aeed0982a2088431476ea_Image (7).webp"
                  alt="Testimonial"
                  className="testimonial-image left"
                  loading="lazy"
                />
                <img
                  src="/images/682aee92a7b7b7e806325283_Image (8).webp"
                  alt="Testimonial"
                  className="testimonial-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
