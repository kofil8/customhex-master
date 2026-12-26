import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { homeProjects } from "@/lib/site-data";

export function Projects() {
  return (
    <section className="project-section">
      <div className="padding-global padding-110px">
        <div className="w-layout-blockcontainer container w-container">
          <div className="project-wrapper">
            <div className="project-tilte-wrapper">
              <div className="project-tilte-wrap">
                <Reveal>
                  <h2 className="project-tilte">Latest Work</h2>
                </Reveal>
                <div className="project-text-wrap">
                  <Reveal delay={0.08}>
                    <p className="p-for-dark" style={{ color: "#a0a0a0" }}>
                      We have completed more than about{" "}
                      <span className="text-span for-dark">Topnotch 250+ Product</span>{" "}
                      in marketplace.
                    </p>
                  </Reveal>
                </div>
              </div>
              <Reveal delay={0.12}>
                <div className="project-subtilte-wrap">
                  <div className="subtitle project">Selected Projects</div>
                  <div>(2012-2024)*</div>
                </div>
              </Reveal>
            </div>

            <div className="project-cms-wrap">
              <div className="project-cl-wrap w-dyn-list">
                <div role="list" className="project-list w-dyn-items">
                  {homeProjects.slice(0, 2).map((project, index) => (
                    <Reveal key={project.id} delay={index * 0.08}>
                      <div role="listitem" className="project-list-item w-dyn-item">
                        <ProjectCard project={project} isHome />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              {homeProjects[2] ? (
                <div className="project-cl-wrap w-dyn-list">
                  <div role="list" className="project-list w-dyn-items" style={{ gridTemplateColumns: "1fr" }}>
                    <Reveal delay={0.14}>
                      <div role="listitem" className="project-list-item w-dyn-item">
                        <ProjectCard project={homeProjects[2]} isHome={false} />
                      </div>
                    </Reveal>
                  </div>
                </div>
              ) : null}
            </div>

            <Reveal delay={0.1}>
              <div className="project-button-wrap">
                <Button href="/portfolio" variant="tertiary" rounded>
                  View All Work
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
