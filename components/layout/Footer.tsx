import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { footerLinks } from "@/lib/site-data";

const socialLinks = [
  {
    label: "facebook",
    href: "https://www.facebook.com",
    path: "M7.81526 12.2483V7.46735H9.42818L9.66793 5.59543H7.81526V4.4031C7.81526 3.86293 7.96576 3.4931 8.74101 3.4931H9.72334V1.82418C9.24538 1.77296 8.76495 1.74823 8.28426 1.7501C6.85859 1.7501 5.87976 2.62043 5.87976 4.21818V5.59193H4.27734V7.46385H5.88326V12.2483H7.81526Z",
  },
  {
    label: "twitter",
    href: "https://www.twitter.com",
    path: "M11.025 0.65625H13.1722L8.48225 6.0305L14 13.3438H9.68012L6.2965 8.9075L2.42462 13.3438H0.2765L5.29287 7.595L0 0.65625H4.43013L7.48825 4.71012L11.025 0.65625ZM10.2725 12.0557H11.4625L3.78262 1.87687H2.50688L10.2725 12.0557Z",
  },
  {
    label: "linkedin",
    href: "https://www.linkedin.com",
    path: "M2.90719 4.1972C3.61209 4.1972 4.18353 3.62576 4.18353 2.92086C4.18353 2.21597 3.61209 1.64453 2.90719 1.64453C2.20229 1.64453 1.63086 2.21597 1.63086 2.92086C1.63086 3.62576 2.20229 4.1972 2.90719 4.1972ZM5.38752 5.16523V12.2463H7.5861V8.74457C7.5861 7.82057 7.75994 6.92573 8.9056 6.92573C10.0355 6.92573 10.0495 7.98215 10.0495 8.8029V12.2469H12.2493V8.36365C12.2493 6.45615 11.8386 4.99023 9.60911 4.99023C8.53869 4.99023 7.82119 5.57765 7.52777 6.13357H7.49802V5.16523H5.38752ZM1.80469 5.16523H4.00677V12.2463H1.80469V5.16523Z",
  },
  {
    label: "instagram",
    href: "https://www.instagram.com",
    path: "M12.2191 4.84492C12.2132 4.40312 12.1305 3.96571 11.9747 3.55226C11.8396 3.20351 11.6332 2.88679 11.3687 2.62233C11.1043 2.35786 10.7875 2.15147 10.4388 2.01634C10.0307 1.86313 9.59948 1.78029 9.16362 1.77134C8.60246 1.74626 8.42454 1.73926 7.00004 1.73926C5.57554 1.73926 5.39296 1.73926 4.83587 1.77134C4.40022 1.78036 3.96924 1.8632 3.56129 2.01634C3.21249 2.15138 2.89572 2.35773 2.63124 2.62221C2.36677 2.88669 2.16041 3.20346 2.02537 3.55226C1.87186 3.96008 1.7892 4.39116 1.78096 4.82684C1.75587 5.38859 1.74829 5.56651 1.74829 6.99101C1.74829 8.41551 1.74829 8.59751 1.78096 9.15517C1.78971 9.59151 1.87196 10.022 2.02537 10.4309C2.16064 10.7796 2.36715 11.0963 2.63171 11.3606C2.89628 11.625 3.21308 11.8313 3.56187 11.9663C3.96871 12.1256 4.39976 12.2144 4.83646 12.2288C5.39821 12.2538 5.57612 12.2614 7.00062 12.2614C8.42512 12.2614 8.60771 12.2614 9.16479 12.2288C9.60063 12.2202 10.0318 12.1375 10.44 11.9843C10.7886 11.8491 11.1053 11.6426 11.3697 11.3782C11.6341 11.1137 11.8406 10.7971 11.9759 10.4484C12.1293 10.0401 12.2115 9.60959 12.2203 9.17267C12.2454 8.61151 12.253 8.43359 12.253 7.00851C12.2518 5.58401 12.2518 5.40317 12.2191 4.84492ZM6.99654 9.68484C5.50671 9.68484 4.29979 8.47792 4.29979 6.98809C4.29979 5.49826 5.50671 4.29134 6.99654 4.29134C7.71176 4.29134 8.39769 4.57546 8.90343 5.0812C9.40917 5.58694 9.69329 6.27287 9.69329 6.98809C9.69329 7.70331 9.40917 8.38924 8.90343 8.89498C8.39769 9.40072 7.71176 9.68484 6.99654 9.68484ZM9.80062 4.82042C9.71802 4.8205 9.63622 4.80429 9.55989 4.77271C9.48356 4.74114 9.41421 4.69482 9.3558 4.63641C9.29739 4.57801 9.25108 4.50865 9.2195 4.43233C9.18793 4.356 9.17171 4.27419 9.17179 4.19159C9.17179 4.10905 9.18805 4.02732 9.21964 3.95106C9.25122 3.8748 9.29752 3.80551 9.35589 3.74714C9.41425 3.68878 9.48354 3.64248 9.5598 3.61089C9.63606 3.57931 9.71779 3.56305 9.80033 3.56305C9.88287 3.56305 9.96461 3.57931 10.0409 3.61089C10.1171 3.64248 10.1864 3.68878 10.2448 3.74714C10.3031 3.80551 10.3494 3.84335 10.4041 3.90717",
  },
];

export function Footer() {
  const marqueeItems = [0, 1, 2, 3].flatMap((i) => [
    <Link key={`c-${i}`} href="/contact" className="marquee-item w-inline-block">
      <div>Contact</div>
      <img
        src="/images/6822272378324f67f1e2a30d_Vector 2.svg"
        alt="Marquee Icon"
        className="marquee-item-icon"
      />
    </Link>,
    <img
      key={`s-${i}`}
      src="/images/6822272378324f67f1e2a30b_Vector.svg"
      alt="Marquee Icon"
      className="marquee-icon"
    />,
  ]);

  return (
    <footer className="footer">
      <section className="footer-marquee-area">
        <Marquee
          className="footer-marquee-wrapper"
          trackClassName="footer-marquee-wrap"
          duration={30}
          items={marqueeItems}
        />
      </section>

      <section className="footer-section">
        <div className="padding-global">
          <div className="container">
            <div className="footer-top-wrap">
              <div className="footer-logo-wrapper">
                <Link href="/" aria-label="CustomHex home" className="footer-logo-wrap w-inline-block">
                  <img src="/logo-light.png" alt="Footer Logo" className="footer-logo" style={{ width: "180px", height: "auto" }} />
                </Link>
                <div>
                  We believe in bespoke strategies, designed specifically for your business needs
                </div>
              </div>

              <div className="footer-contact-wrap">
                <div className="footer-email-area">
                  <div className="footer-title">
                    We are Global Digital Brand{" "}
                    <span className="footer-title-span">Tech Agency.</span>
                  </div>
                  <div className="footer-email-wrap">
                    <div className="email-icon-wrap">
                      <img src="/images/681c10dc2c2ebc339fd649aa_Icon.svg" alt="Email Icon" className="email-icon" />
                    </div>
                    <div className="email-text-wrap">
                      <div>Send Us Mail</div>
                      <a href="mailto:info@example.com" className="email-text">
                        info@example.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="footer-button-wrap">
                  <Button href="/contact" variant="tertiary">
                    Let’s Talk
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-main-wrapper">
          <div className="padding-global">
            <div className="container">
              <div className="footer-main-wrap">
                <div className="footer-address-wrap">
                  <div className="address-item">
                    <div className="widget-title">New York</div>
                    <div className="address-text">
                      123 Business St., Suite 456, City, State, ZIP Code,Country
                    </div>
                  </div>
                  <div className="address-item">
                    <div className="widget-title">Australia</div>
                    <div className="address-text">
                      123 Business St., Suite 456, City, State, ZIP Code,Country
                    </div>
                  </div>
                </div>

                <div className="footer-widget-wrapper">
                  <div className="footer-widget-wrap">
                    <div className="widget-title">Company</div>
                    <div className="widget-text-wrap">
                      {footerLinks.company.map((link) => (
                        <Link key={link.label} href={link.href} className="widget-text">
                          {link.label}
                        </Link>
                      ))}
                      <div className="career">
                        <a href="#" className="widget-text">
                          Careers
                        </a>
                        <a href="#" className="hiring">
                          Hiring
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="footer-widget-wrap">
                    <div className="widget-title">Services</div>
                    <div className="widget-text-wrap">
                      {footerLinks.services.map((link) => (
                        <Link key={link.label} href={link.href} className="widget-text">
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="footer-widget-wrap">
                    <div className="widget-title">Newsletter</div>
                    <NewsletterForm variant="footer" />
                    <div style={{ marginTop: "8px" }}>
                      <div className="widget-title" style={{ marginBottom: "14px", fontSize: "18px" }}>
                        Let’s Connect
                      </div>
                      <div className="social-icon-wrapper">
                        {socialLinks.map((social) => (
                          <a
                            key={social.label}
                            aria-label={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="social-icon-wrap w-inline-block"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 14 14" fill="none" className="social-icon">
                              <path d={social.path} fill="currentColor" />
                            </svg>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="copywrite-wrapper">
          <div className="padding-global">
            <div className="container">
              <div className="copywrite-wrap">
                <div className="copywrite-text">
                  © All rights reserved.{" "}
                  <a
                    href="https://www.customhex.com"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link-text"
                  >
                    CustomHex
                  </a>
                </div>
                <div className="copywrite-text">Engr. Kofil</div>
                <div className="copywrite-item-wrap">
                  <a href="#" className="footer-link-text">
                    Guide Line
                  </a>
                  <a href="#" className="footer-link-text">
                    Privacy Policy
                  </a>
                  <a href="#" className="footer-link-text">
                    Licenses
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
