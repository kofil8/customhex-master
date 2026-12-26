import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export function FaqPage() {
  return (
    <>
      <PageHero title="Common Questions Answered" label="FAQ's" />

      <section className="faq-section">
        <div className="padding-global padding-130px">
          <div className="w-layout-blockcontainer container w-container">
            <div className="faq-wrapper">
              <Reveal>
                <h2>Ask &amp; Questions</h2>
              </Reveal>
              <Reveal delay={0.08} className="w-full">
                <FaqAccordion />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
