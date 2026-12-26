import { Reveal } from "@/components/ui/Reveal";

export function GallerySection() {
  return (
    <section className="gellary-section">
      <div className="padding-global padding-110px">
        <div className="w-layout-blockcontainer container slider w-container">
          <div className="gallery-wrapper">
            <Reveal>
              <div className="gallery-title-wrap">
                <img
                  src="/images/682ab9b3ac8c8f27568881ff_47be01de51b46c07834007c4d8463c4b5d8355da.gif"
                  alt="Gallery Gif Image"
                  className="gallery-gif-image"
                  loading="lazy"
                />
                <h2 className="gallery-title">
                  Collective of{" "}
                  <span className="gallery-title-span">Creative Thinkers.</span>
                </h2>
                <div className="gallery-text-wrap">
                  <p className="gallery-text">
                    We are a collective of creative thinkers, tech enthusiasts, and
                    strategic innovators. Our passion lies in helping businesses thrive
                    in the world.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="gallery-image-wrapper">
              <div className="gallery-image-wrap-01">
                <img
                  src="/images/682abcd71ea4f0f0fca4c269_Gallery Image 01.webp"
                  alt="Gallery Image 1"
                  className="gallery-image-01"
                  loading="lazy"
                />
                <img
                  src="/images/682abcde342cbd3edf04eb28_Gallery Image 02.webp"
                  alt="Gallery Image 2"
                  className="gallery-image-02"
                  loading="lazy"
                />
                <img
                  src="/images/682abce5722bcd806489be4d_Gallery Image 03.webp"
                  alt="Gallery Image 3"
                  className="gallery-image-03"
                  loading="lazy"
                />
                <img
                  src="/images/682abd0e342cbd3edf04fd89_Gallery Image 07.webp"
                  alt="Gallery Image 7"
                  className="gallery-image-07 mob-on"
                  loading="lazy"
                />
                <img
                  src="/images/682abd1580a6522ae2a10ddd_Gallery Image 08.webp"
                  alt="Gallery Image 8"
                  className="gallery-image-08 mob-on"
                  loading="lazy"
                />
              </div>

              <div className="gallery-image-wrap-02">
                <img
                  src="/images/682abcedc23b89be6d37b211_Gallery Image 04.webp"
                  alt="Gallery Image 4"
                  className="gallery-image-04"
                  loading="lazy"
                />
                <img
                  src="/images/682abcf5951455bc215d24a9_Gallery Image 05.webp"
                  alt="Gallery Image 5"
                  className="gallery-image-05"
                  loading="lazy"
                />
              </div>

              <div className="gallery-image-wrap-03">
                <img
                  src="/images/682abd0562b17387d3da74ab_Gallery Image 06.webp"
                  alt="Gallery Image 6"
                  className="gallery-image-06"
                  loading="lazy"
                />
                <img
                  src="/images/682abd0e342cbd3edf04fd89_Gallery Image 07.webp"
                  alt="Gallery Image 7"
                  className="gallery-image-07"
                  loading="lazy"
                />
                <img
                  src="/images/682abd1580a6522ae2a10ddd_Gallery Image 08.webp"
                  alt="Gallery Image 8"
                  className="gallery-image-08"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
