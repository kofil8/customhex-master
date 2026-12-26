import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

const counters = [
  { value: "06", suffix: "", label: "World-Wide Branches" },
  { value: "50", suffix: "+", label: "Professional Expert" },
  { value: "145", suffix: "+", label: "Completed Projects" },
  { value: "05", suffix: "+", label: "Year of Experience" },
];

export function About() {
  return (
    <section className="about-section">
      <div className="padding-global padding-130px">
        <div className="w-layout-blockcontainer container w-container">
          <div className="about-wrapper">
            <div className="about-top-wrap">
              <div className="about-title-wrap">
                <Reveal>
                  <div className="subtitle">About CustomHex</div>
                </Reveal>
                <Reveal delay={0.08}>
                  <div style={{ marginBottom: "12px" }}>
                    <h2>Make Brands in the Digital World.</h2>
                  </div>
                </Reveal>
                <Reveal delay={0.14}>
                  <div className="about-text-wrap">
                    <p>
                      We provides a wide range of services aimed at helping{" "}
                      <span className="text-span">Businesses, Organizations,</span>{" "}
                      &amp; individuals thrive in the digital space.
                    </p>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.18}>
                <div className="achievment-wrap">
                  <div className="achievment-icon-wrap">
                    <img
                      src="/images/682359ac6872f67e0e967541_Icon (5).svg"
                      alt="Achievment Icon"
                      className="achievment-icon-01"
                    />
                    <img
                      src="/images/682359ac6872f67e0e967542_Vector 9.svg"
                      alt="Achievment Icon"
                      className="achievment-icon-02"
                    />
                  </div>
                  <div className="achievment-text-wrap">
                    <div>Achievment</div>
                    <p className="about-text">
                      A Modern &amp; Creative
                      <span className="text-span">“Digital </span>Excellence
                      <span className="text-span"> Awards”</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="about-bottom-wrap" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px", marginBottom: "60px" }}>
              <div
                className="about-counter-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "24px",
                  alignItems: "stretch",
                }}
              >
                <Reveal>
                  <div className="about-counter-wrap" style={{ height: "100%" }}>
                    <img
                      src="/images/682359ac6872f67e0e96754e_Icon (6).svg"
                      alt="Counter Arrow"
                      className="counter-arrow"
                    />
                    <div className="counter-item-wrap">
                      <div className="counter-item">
                        <Counter value={counters[0].value} suffix={counters[0].suffix} />
                        <div className="counter-subtitle">{counters[0].label}</div>
                      </div>
                      <img
                        src="/images/682359ac6872f67e0e967582_Vector 258.svg"
                        alt="Divider"
                        className="counter-devider"
                      />
                      <div className="counter-item">
                        <Counter value={counters[1].value} suffix={counters[1].suffix} />
                        <div className="counter-subtitle">{counters[1].label}</div>
                      </div>
                      <div className="counter-item">
                        <Counter value={counters[2].value} suffix={counters[2].suffix} />
                        <div className="counter-subtitle">{counters[2].label}</div>
                      </div>
                      <img
                        src="/images/682359ac6872f67e0e967582_Vector 258.svg"
                        alt="Divider"
                        className="counter-devider"
                      />
                      <div className="counter-item">
                        <Counter value={counters[3].value} suffix={counters[3].suffix} />
                        <div className="counter-subtitle">{counters[3].label}</div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="about-image-wrap" style={{ height: "100%", minHeight: "280px" }}>
                    <img
                      alt="About Image"
                      src="/images/6826ab3cc386511f6d9cc388_About Image.webp"
                      className="about-image"
                    />
                    <div className="about-image-overlay">
                      <div className="about-image-text-wrap">
                        <div>Keep Reading</div>
                        <Button href="/about-us" variant="ghost">
                          About CustomHex
                        </Button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.15}>
              <div className="about-cta-wrap">
                <div className="about-cta-text">
                  To Make Sure to Best Service Provide Our Clients.
                </div>
                <div className="button-wrap">
                  <Button href="/contact" variant="secondary" rounded>
                    Start The Journey
                  </Button>
                </div>
              </div>
            </Reveal>

            <img
              src="/images/682359ac6872f67e0e967543_Vector 156.svg"
              alt="About BG"
              className="about-bg"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
