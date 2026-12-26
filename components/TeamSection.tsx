import { TeamSlider } from "@/components/TeamSlider";
import { Reveal } from "@/components/ui/Reveal";

export function TeamSection() {
  return (
    <section className="team-section">
      <div className="padding-global padding-130px">
        <div className="w-layout-blockcontainer container slider w-container">
          <div className="team-title-wrapper">
            <div className="team-title-wrap">
              <Reveal>
                <h2>Our Dynamic Team</h2>
              </Reveal>
              <div className="team-text-wrap">
                <Reveal delay={0.08}>
                  <p>Smart solution to build a outstanding performance easily.</p>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.12}>
              <div className="team-span-wrap">
                <div style={{ fontSize: "28px", fontWeight: 700, color: "#1c1a1e" }}>
                  100%
                </div>
                <div>Time Efficiency &amp; Scalability.</div>
              </div>
            </Reveal>
          </div>

          <TeamSlider />
        </div>
      </div>
    </section>
  );
}
