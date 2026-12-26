import { ProjectCard } from "@/components/ProjectCard";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/lib/site-data";

export function PortfolioPage() {
  return (
    <>
      <PageHero title="Our Featured Projects" label="Portfolio" />

      <section className="project-main-section">
        <div className="padding-global padding-130px">
          <div className="w-layout-blockcontainer container w-container">
            <div className="project-cms-main-wrap">
              <div className="project-cl-wrap w-dyn-list">
                <div role="list" className="project-list w-dyn-items">
                  {projects.slice(0, 2).map((project, index) => (
                    <Reveal key={project.id} delay={index * 0.06}>
                      <div role="listitem" className="project-list-item w-dyn-item">
                        <ProjectCard project={project} isHome={false} />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              {projects[2] ? (
                <div className="project-cl-wrap w-dyn-list">
                  <div role="list" className="project-list w-dyn-items" style={{ gridTemplateColumns: "1fr" }}>
                    <Reveal delay={0.08}>
                      <div role="listitem" className="project-list-item w-dyn-item">
                        <ProjectCard project={projects[2]} isHome={false} />
                      </div>
                    </Reveal>
                  </div>
                </div>
              ) : null}

              <div className="project-cl-wrap w-dyn-list">
                <div role="list" className="project-list w-dyn-items">
                  {projects.slice(3).map((project, index) => (
                    <Reveal key={project.id} delay={index * 0.06}>
                      <div role="listitem" className="project-list-item w-dyn-item">
                        <ProjectCard project={project} isHome={false} />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
