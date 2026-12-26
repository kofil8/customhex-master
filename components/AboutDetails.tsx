import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site-data";

export function AboutDetails() {
  return (
    <>
      <PageHero
        label="About Us"
        title="About Us Who We Are"
        pathHref="/"
        pathName="Home"
        currentName="About Us"
      />

      <section className="about-details-section">
        <div className="padding-global padding-130px">
          <div className="w-layout-blockcontainer container w-container">
            <div className="about-details-wrapper">
              <div className="about-details-top-wrap">
                <Reveal>
                  <div className="about-details-title-wrap">
                    <img
                      src="/images/6821f70feb9c0a432ddf3d75_Vector 259.svg"
                      alt=""
                      className="about-details-span-icon"
                      aria-hidden="true"
                    />
                    <div>
                      <h2>
                        To Make Unique Depth,{" "}
                        <span className="text-span">Bold Implact.</span>
                      </h2>
                      <p style={{ marginTop: "20px" }}>
                        “We believe in bespoke strategies, designed specifically for
                        your business needs.”
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="about-details-text-wrap _02">
                    <p>
                      Our diverse background spans Design, Marketing, and Technology,
                      allowing us to offer full-spectrum digital services. From startups
                      to established enterprises, we tailor solutions to fit your unique
                      needs, no matter your industry or size.
                    </p>
                    <p style={{ marginTop: "20px" }}>
                      We work closely with our clients to understand their goals,
                      challenges, and opportunities, ensuring that every solution is
                      custom-fit to deliver measurable results. By combining cutting-edge
                      technology with creative innovation, we help businesses not only
                      keep up but get ahead.
                    </p>
                    <div style={{ marginTop: "32px" }}>
                      <Button href="/contact" variant="primary" rounded>
                        Start The Journey
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        <div className="about-counter-wrapper">
          <div className="w-layout-blockcontainer container w-container">
            <Reveal>
              <div className="about-counter-wrap-02">
                <div className="counter-item-wrap-02">
                  <div className="counter-item-02">
                    <Counter value="06" light />
                    <div className="counter-subtitle text-white">World-Wide Branches</div>
                  </div>
                  <img
                    src="/images/6821f70feb9c0a432ddf3d74_Shape (2).svg"
                    alt=""
                    className="counter-devider"
                    aria-hidden="true"
                  />
                  <div className="counter-item-02">
                    <Counter value="50" suffix="+" light />
                    <div className="counter-subtitle text-white">Professional Expert</div>
                  </div>
                  <img
                    src="/images/6821f70feb9c0a432ddf3d74_Shape (2).svg"
                    alt=""
                    className="counter-devider"
                    aria-hidden="true"
                  />
                  <div className="counter-item-02">
                    <Counter value="145" suffix="+" light />
                    <div className="counter-subtitle text-white">Completed Projects</div>
                  </div>
                  <img
                    src="/images/6821f70feb9c0a432ddf3d74_Shape (2).svg"
                    alt=""
                    className="counter-devider"
                    aria-hidden="true"
                  />
                  <div className="counter-item-02">
                    <Counter value="05" suffix="+" light />
                    <div className="counter-subtitle text-white">Year of Experience</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="about-details-bottom">
          <div className="padding-global padding-110px">
            <div className="w-layout-blockcontainer container w-container">
              <Reveal>
                <div className="about-details-title-wrapper">
                  <h2>Make A Innovative Solutions.</h2>
                  <p>Smart solution to build a outstanding performance easily.</p>
                </div>
              </Reveal>

              <div
                className="about-details-card-wrap"
                style={{ display: "grid" }}
              >
                {services.map((service, idx) => (
                  <Reveal key={service.id} delay={idx * 0.05}>
                    <Link
                      href="/services"
                      className="about-details-card-item w-inline-block"
                      style={{ height: "100%", borderRadius: "15px" }}
                    >
                      <div className="about-card-title">{service.name}</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
                        {service.tags.map((tag) => (
                          <div key={tag} className="about-card-text-wrap">
                            <img
                              src="/images/6829998b2e614eeb7f320a97_Icon.svg"
                              alt=""
                              aria-hidden="true"
                            />
                            <div>{tag}</div>
                          </div>
                        ))}
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.1}>
                <div className="about-details-cta-wrap">
                  <div className="about-cta-text white">
                    To Make Sure to Best Service Provide Our Clients.
                  </div>
                  <div className="button-wrap">
                    <Button href="/contact" variant="light">
                      Start The Journey
                    </Button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
