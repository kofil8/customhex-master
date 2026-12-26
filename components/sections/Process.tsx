import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section className="prosess-section">
      <div className="prosess-wrapper">
        <div className="prosess-left-wrap">
          <div className="prosess-title-wrap">
            <Reveal>
              <div className="subtitle for-dark">Working Step</div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="process-title">Solution of Process.</h2>
            </Reveal>
          </div>

          <div className="prosess-item-wrap">
            <Reveal delay={0.08}>
              <div className="process-item">
                <img
                  src="/images/68a75dd56e15d0dfa8ee89e9_process-bg-1.webp"
                  alt="Process BG Image"
                  className="process-bg-image"
                  loading="lazy"
                />
                <div className="process-content-wrap">
                  <div className="step-wrap">
                    <div className="step-text">Step</div>
                    <div>01</div>
                  </div>
                  <div className="prosess-text _01">Initial Consultation</div>
                </div>
              </div>
            </Reveal>

            <div className="prosess-wrap">
              <img
                src="/images/682359ac6872f67e0e967554_Vector 163.svg"
                alt="Prosess BG"
                className="prosess-bg"
              />
            </div>

            <Reveal delay={0.16}>
              <div className="process-item minus">
                <img
                  src="/images/68a75dd5bfdac434096ac62c_process-bg-2.webp"
                  alt="Process BG Image"
                  className="process-bg-image"
                  loading="lazy"
                />
                <div className="process-content-wrap">
                  <div className="step-wrap _02">
                    <div className="step-text">Step</div>
                    <div>02</div>
                  </div>
                  <div className="prosess-text _02">Strategy Development</div>
                </div>
              </div>
            </Reveal>

            <div className="prosess-wrap">
              <img
                src="/images/682359ac6872f67e0e967554_Vector 163.svg"
                alt="Prosess BG"
                className="prosess-bg"
              />
            </div>

            <Reveal delay={0.24}>
              <div className="process-item minus">
                <img
                  src="/images/68a75dd54ba1d8760f27ff73_process-bg-3.webp"
                  alt="Process BG Image"
                  className="process-bg-image"
                  loading="lazy"
                />
                <div className="process-content-wrap">
                  <div className="step-wrap _03">
                    <div className="step-text">Step</div>
                    <div>03</div>
                  </div>
                  <div className="prosess-text _03">Execution &amp; Launch</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="prosess-right-wrap">
          <Reveal delay={0.15}>
            <div className="prosess-comment-wrap">
              <div className="margin-bottom-48px">
                <img
                  src="/images/682359ac6872f67e0e967559_Vector 164.svg"
                  alt="Prosess Arrow"
                  className="prosess-arrow-image"
                />
                <p className="prosess-comment-text">
                  We specializes in providing a range of services aimed at helping
                  companies establish and enhance their presence in the digital world.
                </p>
              </div>
              <div className="prosess-aouthor-wrap">
                <div className="prosess-aouthor-name">Mr. David Milar</div>
                <div>CEO &amp; Founder</div>
              </div>
            </div>
          </Reveal>
          <img
            src="/images/682359ac6872f67e0e967557_Comma.svg"
            alt="Prosess Span Image"
            className="prosess-span-image"
            aria-hidden="true"
          />
          <img
            src="/images/682359ac6872f67e0e967558_M.svg"
            alt="Prosess Span Image"
            className="prosess-span-image-02"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
