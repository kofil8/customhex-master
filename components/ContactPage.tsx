import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { contacts } from "@/lib/site-data";

const cardVariants = ["_01", "_02", "_03"];

export function ContactPage() {
  return (
    <>
      <PageHero title="Let’s Contact us" label="Contact" />

      <section className="contact-section">
        <div className="padding-global padding-130px">
          <div className="w-layout-blockcontainer container w-container">
            <div className="contact-wrapper">
              <div className="contact-item-wrapper">
                {contacts.map((contact, index) => (
                  <Reveal key={contact.city} delay={index * 0.06}>
                    <div className={`contact-item-wrap ${cardVariants[index] ?? "_01"}`}>
                      <div className="location-name-wrap" style={{ marginBottom: "30px" }}>
                        <div className="location-name" style={{ marginBottom: "8px" }}>
                          {contact.city}
                        </div>
                        <div>{contact.address}</div>
                      </div>

                      <div className="contact-item with-margin">
                        <div className="contact-icon-wrap">
                          <img
                            src="/images/682224787bf4bbc8e346b889_Icon.svg"
                            alt="Contact Icon"
                            className="contact-icon"
                          />
                        </div>
                        <div className="contact-text-wrap">
                          <div>Send Us Mail</div>
                          <a href={`mailto:${contact.email}`} className="contact-text">
                            {contact.email}
                          </a>
                        </div>
                      </div>

                      <div className="contact-item">
                        <div className="contact-icon-wrap">
                          <img
                            src="/images/682224787bf4bbc8e346b88d_Icon (3).svg"
                            alt="Contact Icon"
                            className="contact-icon"
                          />
                        </div>
                        <div className="contact-text-wrap">
                          <div>Call 24/7 Hours</div>
                          <a
                            href={`tel:${contact.phone.replace(/\s/g, "")}`}
                            className="contact-text"
                          >
                            {contact.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.1} className="w-full" >
                <div className="contact-form-wrap" style={{ marginInline: "auto" }}>
                  <div className="contact-title-wrap">
                    <h2 className="contact-title">Collaborate with Us!</h2>
                    <p className="contact-detail-text">
                      We’re excited to hear from you! Whether you have a question about
                      our services, want to discuss a new project.
                    </p>
                  </div>
                  <div className="contact-line" />
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
