import Link from "next/link";
import type { ReactNode } from "react";

type PageHeroProps = {
  title: ReactNode;
  label: string;
  pathHref?: string;
  pathName?: string;
  currentName?: string;
};

export function PageHero({
  title,
  label,
  pathHref = "/",
  pathName = "Home",
  currentName = label,
}: PageHeroProps) {
  return (
    <section className="inner-hero-section">
      <div className="padding-global">
        <div className="w-layout-blockcontainer container w-container">
          <div className="inner-hero-wrapper">
            <div className="inner-hero-title-wrap">
              <h1 className="inner-hero-title">{title}</h1>
            </div>
            <div className="inner-hero-subtitle">
              <Link href={pathHref} className="subtitle-link">
                {pathName}
              </Link>
              <div className="subtitle-dot" aria-hidden="true" />
              <div>{currentName}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="inner-horo-overlay" aria-hidden="true" />
    </section>
  );
}
