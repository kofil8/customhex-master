"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";

export function Hero() {
  const reduce = useReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [videoOpen]);

  const fade = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const marqueeItems = [
    <p key="t1" className="marquee-text">Quality Real Estate Property, Timely Delivery</p>,
    <img key="i1" src="/images/icon.png" alt="Brand logo" className="brand-logo" />,
    <p key="t2" className="marquee-text">Transforming Visions into Reality</p>,
    <img key="i2" src="/images/icon.png" alt="Brand logo" className="brand-logo" />,
    <p key="t3" className="marquee-text">Building a Better Tomorrow, Today</p>,
    <img key="i3" src="/images/icon.png" alt="Brand logo" className="brand-logo" />,
    <p key="t4" className="marquee-text">Your Trusted Partner in All Building</p>,
    <img key="i4" src="/images/icon.png" alt="Brand logo" className="brand-logo" />,
  ];

  return (
    <section className="hero-section">
      <div className="padding-global">
        <div className="w-layout-blockcontainer container large w-container">
          <div className="hero-wrapper">
            <div className="hero-top-wrap">
              <div className="hero-details-wrap">
                <div className="hero-content-wrap">
                  <motion.div {...fade(0.05)} className="hero-subtitle">
                    <div>#1 Digital Agency, UK</div>
                  </motion.div>

                  <motion.div {...fade(0.12)} className="hero-title-wrap">
                    <h1 className="hero-title">
                      Pioneering{" "}
                      <span className="inline-block-hero">Digital Excellence.</span>
                    </h1>
                  </motion.div>

                  <motion.div {...fade(0.2)} className="margin-bottom-66px">
                    <p>
                      We provides services related to online{" "}
                      <span className="text-span">Marketing, Development, Design,</span>{" "}
                      and other digital solutions for clients.
                    </p>
                  </motion.div>

                  <motion.div {...fade(0.28)} className="hero-button-wrap">
                    <Button href="/contact" variant="primary">
                      Start The Journey
                    </Button>
                    <div className="hero-growth-wrap">
                      <div className="growth-icon-wrap">
                        <img
                          src="/images/6823595f792c005f0383b2a1_Icon (4).svg"
                          alt="Growth Icon"
                          className="growth-icon"
                        />
                      </div>
                      <div className="growth-text-wrap">
                        <div className="growth-text-span">2X+</div>
                        <div>Success Rate</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.25 }}
                  className="hero-bg-wrap"
                >
                  <img
                    src="/images/6823595f792c005f0383b2a2_Line.svg"
                    alt="Hero BG 1"
                    className="hero-bg-1"
                  />
                </motion.div>
              </div>

              <div className="hero-image-wrapper">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: -60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-image-wrap"
                >
                  <motion.img
                    className="hero-image"
                    src="/images/68235b68bd1ec102605aa04d_Image.webp"
                    alt="Hero Image"
                    initial={reduce ? false : { scale: 1.25, filter: "blur(5px)" }}
                    animate={{ scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-video-wrap"
                >
                  <div className="background-video w-background-video w-background-video-atom">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      poster="/images/68285eaaf729d7cf363c0658_Webflow - Brave-poster-00001.jpg"
                      style={{
                        backgroundImage:
                          'url("/images/68285eaaf729d7cf363c0658_Webflow - Brave-poster-00001.jpg")',
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                    >
                      <source
                        src="/images/68285eaaf729d7cf363c0658_Webflow - Brave-transcode.mp4"
                        type="video/mp4"
                      />
                      <source
                        src="/images/68285eaaf729d7cf363c0658_Webflow - Brave-transcode.webm"
                        type="video/webm"
                      />
                    </video>
                    <button
                      type="button"
                      aria-label="Play agency showreel"
                      onClick={() => setVideoOpen(true)}
                      className="hero-video-lighbox w-inline-block"
                      style={{ background: "transparent", border: 0, padding: 0, cursor: "pointer" }}
                    >
                      <img
                        src="/images/6823595f792c005f0383b2b1_Video.svg"
                        alt="Video Icon"
                      />
                    </button>
                  </div>
                </motion.div>

                <motion.img
                  src="/images/6823595f792c005f0383b2a8_Union (1).svg"
                  alt="Hero BG Image"
                  className="hero-bg-image"
                  initial={reduce ? false : { opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="hero-bottom-wrap"
        >
          <Marquee
            className="hero-marquee-wrapper"
            trackClassName="hero-marquee-wrap"
            duration={42}
            items={marqueeItems}
          />
        </motion.div>
      </div>

      {videoOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Agency showreel video"
          onClick={() => setVideoOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            backgroundColor: "rgba(0,0,0,0.86)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <button
            type="button"
            aria-label="Close video"
            onClick={() => setVideoOpen(false)}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "#fff",
              color: "#1c1a1e",
              border: 0,
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ×
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "940px",
              aspectRatio: "16 / 9",
              background: "#000",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/xitkHZ8MWzE?autoplay=1"
              title="CustomHex showreel"
              width="100%"
              height="100%"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{ border: 0 }}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
