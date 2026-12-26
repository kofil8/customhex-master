import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/lib/site-data";

type ProjectCardProps = {
  project: Project;
  isHome?: boolean;
};

export function ProjectCard({ project, isHome = true }: ProjectCardProps) {
  return (
    <div className={`project-item${isHome ? " home" : ""}`}>
      <div className="project-image-wrap">
        <img
          src={project.image}
          alt={project.name}
          className="project-image"
          loading="lazy"
        />
        <div className="project-button-area">
          <div className="plus-icon-wrap">
            <img
              src="/images/6824a78f3847032428b1f528_Icon (7).svg"
              alt="Plus Icon"
              className="plus-icon"
            />
          </div>
          <Button href="/portfolio" variant="secondary" rounded ariaLabel={`View ${project.name} details`}>
            View Details
          </Button>
        </div>
      </div>
      <div className="project-image-overlay" aria-hidden="true" />
      <div className={`project-item-details${isHome ? " home" : ""}`}>
        <Link href="/portfolio" className="project-name">
          {project.name}
        </Link>
        <div className="project-text">
          {project.text.split(" ").slice(0, 3).join(" ")}{" "}
          <span className="text-span for-dark">
            {project.text.split(" ").slice(3).join(" ")}
          </span>
        </div>
        <Link href="/portfolio" className="project-tag">
          {project.tag}
        </Link>
      </div>
    </div>
  );
}
