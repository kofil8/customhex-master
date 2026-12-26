import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site-data";

export function ServicesPage() {
  return (
    <>
      <PageHero title="Services What We Offer" label="Services" />

      <section className="services-section">
        <div className="padding-global padding-130px">
          <div className="w-layout-blockcontainer container w-container">
            <div className="services-wrapper">
              <div className="services-tilte-wrap">
                <Reveal>
                  <div className="subtitle">Smart Solution</div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2>Scope of Work.</h2>
                </Reveal>
                <Reveal delay={0.14}>
                  <div style={{ marginTop: "14px" }}>
                    <p>
                      We provides a wide range of services aimed at helping{" "}
                      <span className="text-span">Businesses &amp; Organizations.</span>
                    </p>
                  </div>
                </Reveal>
              </div>

              <div className="services-cms-wrap">
                <div className="services-cl-wrap w-dyn-list">
                  <div role="list" className="services-list-wrap w-dyn-items">
                    {services.map((service, index) => (
                      <Reveal key={service.id} delay={index * 0.04}>
                        <div
                          id={service.id}
                          role="listitem"
                          className="services-list-item w-dyn-item"
                        >
                          <div className="services-item-wrap">
                            <div className="services-item">
                              <div className="services-title-wrap">
                                <img
                                  src={service.icon}
                                  alt="Services Icon"
                                  className="services-icon"
                                />
                                <Link
                                  href={`/services#${service.id}`}
                                  className="services-name-wrap w-inline-block"
                                >
                                  <div className="services-name">{service.name}</div>
                                </Link>
                              </div>

                              <div className="services-details-wrap">
                                <p>{service.description}</p>
                                <div className="services-tag-wrapper">
                                  <div className="services-tag-wrap">
                                    {service.tags.map((tag) => (
                                      <div key={tag} className="services-tag">
                                        + {tag}
                                      </div>
                                    ))}
                                  </div>
                                  <div className="services-button-wrap mobile-on">
                                    <Button href="/contact" variant="light" size="sm">
                                      View Details
                                    </Button>
                                  </div>
                                </div>
                              </div>

                              <div
                                className="services-button-wrap mobile-off"
                                style={{ justifySelf: "end" }}
                              >
                                <Button href="/contact" variant="light" size="sm">
                                  View Details
                                </Button>
                              </div>
                            </div>

                            <div className="services-absulate-wrap" aria-hidden="true">
                              <div className="services-span-icon-wrap">
                                <img src="/images/682359ac6872f67e0e96754f_Ellipse 572.svg" alt="" />
                                <img
                                  src="/images/682359ac6872f67e0e967565_Ellipse 573.svg"
                                  alt=""
                                  className="services-span-icon-02"
                                />
                              </div>
                            </div>

                            <div className="services-image-wrap">
                              <img
                                src={service.image}
                                alt={service.name}
                                className="services-image"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>

              <Reveal delay={0.1}>
                <div className="services-cta-wrap">
                  <div className="service-cta-text">
                    To Make Sure to Best Service Provide Our Clients.
                  </div>
                  <div className="button-wrap">
                    <Button href="/contact" variant="primary" rounded>
                      Start The Journey
                    </Button>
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
      </section>
    </>
  );
}
