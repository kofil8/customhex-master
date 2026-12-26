"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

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

function MegaMenuContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="drop-down-wrapper">
      <div className="nav-menu-column-one">
        <div style={{ marginBottom: "20px" }}>
          <div className="menu-name">Menu Pages</div>
        </div>
        <div className="menu-wrapper">
          <div className="menu-left-area">
            <Link href="/" className="menu-text" onClick={onNavigate}>Home</Link>
            <Link href="/about-us" className="menu-text" onClick={onNavigate}>About Us</Link>
            <Link href="/services" className="menu-text" onClick={onNavigate}>Services</Link>
            <Link href="/portfolio" className="menu-text" onClick={onNavigate}>Portfolio</Link>
            <Link href="/blog" className="menu-text" onClick={onNavigate}>Blog</Link>
            <Link href="/haq" className="menu-text" onClick={onNavigate}>Faq</Link>
            <Link href="/contact" className="menu-text" onClick={onNavigate}>Contact</Link>
          </div>
        </div>
      </div>
      <div className="nav-menu-column-one">
        <div style={{ marginBottom: "20px" }}>
          <div className="menu-name">CMS Pages</div>
        </div>
        <div className="menu-wrapper">
          <div className="menu-left-area">
            <Link href="/services" className="menu-text" onClick={onNavigate}>Service Details</Link>
            <Link href="/portfolio" className="menu-text" onClick={onNavigate}>Portfolio Details</Link>
            <Link href="/blog" className="menu-text" onClick={onNavigate}>Blog Details</Link>
          </div>
        </div>
      </div>
      <div className="nav-menu-column-one">
        <div style={{ marginBottom: "20px" }}>
          <div className="menu-name">Utility Page</div>
        </div>
        <div className="menu-wrapper">
          <div className="menu-left-area">
            <Link href="/" className="menu-text" onClick={onNavigate}>Style Guide</Link>
            <Link href="/" className="menu-text" onClick={onNavigate}>Changelog</Link>
            <Link href="/" className="menu-text" onClick={onNavigate}>License</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSidebarOpen(false);
    setMobileMenuOpen(false);
    setDesktopDropdownOpen(false);
    setMobileDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
        setMobileMenuOpen(false);
        setDesktopDropdownOpen(false);
        setMobileDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (sidebarOpen || mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen, mobileMenuOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const handleMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDesktopDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setDesktopDropdownOpen(false), 120);
  };

  return (
    <header className="navbar">
      <div className={`navigation${isHome ? "" : " is-inner"}`}>
        <div className="padding-global">
          <div className="w-layout-blockcontainer container large w-container">
            <div className="nav-wrapper">
              <Link href="/" aria-label="CustomHex home" className="site-logo w-inline-block">
                <img
                  src={isHome ? "/logo-dark.png" : "/logo-light.png"}
                  alt="Logo"
                  className="logo"
                  style={{ display: "block" }}
                />
              </Link>

              {/* Desktop Menu (>991px) */}
              <div className="nav-menu tab-off">
                <Link
                  href="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  className={`nav-link${isActive("/") ? " w--current" : ""}`}
                >
                  Home
                </Link>
                <Link
                  href="/about-us"
                  aria-current={isActive("/about-us") ? "page" : undefined}
                  className={`nav-link${isActive("/about-us") ? " w--current" : ""}`}
                >
                  About Us
                </Link>

                <div
                  className="nav-dropdown w-dropdown"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={desktopDropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setDesktopDropdownOpen((v) => !v)}
                    className="dropdown-toggle w-dropdown-toggle"
                    style={{ background: "transparent", cursor: "pointer" }}
                  >
                    <div className="dropdown-text">Pages</div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 7 6" fill="none" className="dropdown-icon" aria-hidden="true">
                      <path
                        d="M2.7 4.93333L0.2 1.6C-0.294427 0.940764 0.175955 0 1 0H6C6.82405 0 7.29443 0.940764 6.8 1.6L4.3 4.93333C3.9 5.46667 3.1 5.46667 2.7 4.93333Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                  <nav
                    className={`dropdown-list open w-dropdown-list${desktopDropdownOpen ? " is-open" : ""}`}
                    style={{ top: "100%", left: "50%", transform: "translateX(-50%)", zIndex: 1050 }}
                  >
                    <MegaMenuContent onNavigate={() => setDesktopDropdownOpen(false)} />
                  </nav>
                </div>

                <Link
                  href="/portfolio"
                  aria-current={isActive("/portfolio") ? "page" : undefined}
                  className={`nav-link${isActive("/portfolio") ? " w--current" : ""}`}
                >
                  Portfolio
                </Link>
                <Link
                  href="/contact"
                  aria-current={isActive("/contact") ? "page" : undefined}
                  className={`nav-link${isActive("/contact") ? " w--current" : ""}`}
                >
                  Contact
                </Link>
              </div>

              {/* Right action buttons */}
              <div className="nav-button-wrapper">
                <button
                  type="button"
                  aria-label="Open sidebar"
                  onClick={() => setSidebarOpen(true)}
                  className="sidebar-button"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 16 16" fill="none" className="sidebar-icon" aria-hidden="true">
                    <path d="M1 1h5v5H1zm9 0h5v5h-5zM1 10h5v5H1zm9 0h5v5h-5z" fill="currentColor" />
                  </svg>
                </button>
                <div className="nav-button-wrap tab-off">
                  <Button href="/contact" variant="secondary">
                    Let’s Talk
                  </Button>
                </div>
                <button
                  type="button"
                  aria-label="Open menu"
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen(true)}
                  className="menu-button"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 16 16" fill="none" className="menu-icon" aria-hidden="true">
                    <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop overlay */}
      {(sidebarOpen || mobileMenuOpen) ? (
        <div
          onClick={() => {
            setSidebarOpen(false);
            setMobileMenuOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.45)",
            zIndex: 1090,
          }}
          aria-hidden="true"
        />
      ) : null}

      {/* Desktop + Mobile Right Sidebar Drawer */}
      <div
        className={`nav-sidebar${sidebarOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Agency information sidebar"
      >
        <div className="sidebar-top-wrap">
          <Link href="/" className="nav-logo-wrap w-inline-block" onClick={() => setSidebarOpen(false)}>
            <img src="/icon.png" alt="Nav Logo Icon" className="nav-logo-icon" />
          </Link>
          <button
            type="button"
            aria-label="Close sidebar"
            className="nav-close-wrap"
            onClick={() => setSidebarOpen(false)}
            style={{ background: "#fff" }}
          >
            <img src="/images/682224787bf4bbc8e346b88c_Icon (2).svg" alt="Nav Close Icon" className="nav-close-icon" />
          </button>
        </div>

        <div className="sidebar-conten-wrapper">
          <div className="sidebar-conten-wrap">
            <div className="sidebar-title">We are Global Digital Brand Tech Agency.</div>
            <div className="sidebar-address-wrap">
              <div className="sidebar-address-title">New York</div>
              <div className="sidebar-address-text">
                123 Business St, Suite 456, City, State, ZIP Code 3456, Country.
              </div>
            </div>
            <div className="sidebar-contact-wrap">
              <div className="sidebar-contact-item">
                <div className="contact-icon-wrap sidebar">
                  <img src="/images/682224787bf4bbc8e346b889_Icon.svg" alt="Contact Icon" className="contact-icon" />
                </div>
                <div className="contact-text-wrap">
                  <div>Send Us Mail</div>
                  <a href="mailto:info@example.com" className="contact-text">info@example.com</a>
                </div>
              </div>
              <div className="sidebar-contact-item">
                <div className="contact-icon-wrap sidebar">
                  <img src="/images/682224787bf4bbc8e346b88d_Icon (3).svg" alt="Contact Icon" className="contact-icon" />
                </div>
                <div className="contact-text-wrap">
                  <div>Call 24/7 Hours</div>
                  <a href="tel:+997636844563" className="contact-text">+99-763 684 4563</a>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-subscribe-area">
            <div>
              <div className="subscribe-title">Subscribe Newsletter</div>
              <NewsletterForm variant="sidebar" />
            </div>
            <div className="social-icon-wrapper">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  aria-label={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-wrap white w-inline-block"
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

      {/* Tablet & Mobile Navigation Drawer (<=991px) */}
      <div
        className={`nav-menu tab-on${mobileMenuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="nav-top-wrap">
          <Link href="/" className="nav-logo-wrap w-inline-block" onClick={() => setMobileMenuOpen(false)}>
            <img src="/icon.png" alt="Nav Logo Icon" className="nav-logo-icon" />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            className="nav-close-wrap"
            onClick={() => setMobileMenuOpen(false)}
            style={{ background: "#fff" }}
          >
            <img src="/images/682224787bf4bbc8e346b88c_Icon (2).svg" alt="Nav Close Icon" className="nav-close-icon" />
          </button>
        </div>

        <Link
          href="/"
          className={`nav-link${isActive("/") ? " w--current" : ""}`}
          onClick={() => setMobileMenuOpen(false)}
        >
          Home
        </Link>
        <Link
          href="/about-us"
          className={`nav-link${isActive("/about-us") ? " w--current" : ""}`}
          onClick={() => setMobileMenuOpen(false)}
        >
          About Us
        </Link>

        <div className="nav-dropdown w-dropdown">
          <button
            type="button"
            aria-expanded={mobileDropdownOpen}
            onClick={() => setMobileDropdownOpen((v) => !v)}
            className="dropdown-toggle w-dropdown-toggle"
            style={{ background: "transparent", cursor: "pointer", width: "100%", justifyContent: "space-between" }}
          >
            <div className="dropdown-text">Pages</div>
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 7 6" fill="none" className="dropdown-icon" aria-hidden="true">
              <path
                d="M2.7 4.93333L0.2 1.6C-0.294427 0.940764 0.175955 0 1 0H6C6.82405 0 7.29443 0.940764 6.8 1.6L4.3 4.93333C3.9 5.46667 3.1 5.46667 2.7 4.93333Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <nav className={`dropdown-list open w-dropdown-list${mobileDropdownOpen ? " is-open w--open" : ""}`} style={{ position: "static" }}>
            <MegaMenuContent onNavigate={() => setMobileMenuOpen(false)} />
          </nav>
        </div>

        <Link
          href="/portfolio"
          className={`nav-link${isActive("/portfolio") ? " w--current" : ""}`}
          onClick={() => setMobileMenuOpen(false)}
        >
          Portfolio
        </Link>
        <Link
          href="/contact"
          className={`nav-link${isActive("/contact") ? " w--current" : ""}`}
          onClick={() => setMobileMenuOpen(false)}
        >
          Contact
        </Link>

        <div className="nav-button-wrap tab-on" style={{ marginTop: "20px" }}>
          <Button href="/contact" variant="secondary">
            Let’s Talk
          </Button>
        </div>
      </div>
    </header>
  );
}
