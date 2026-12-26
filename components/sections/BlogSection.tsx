import { Button } from "@/components/ui/Button";
import { BlogCard } from "@/components/BlogCard";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/site-data";

export function BlogSection() {
  return (
    <section className="blog-section">
      <div className="padding-global padding-130px">
        <div className="w-layout-blockcontainer container w-container">
          <div className="blog-wrapper">
            <div className="blog-tilte-wrap">
              <Reveal>
                <h2>Latest Article.</h2>
              </Reveal>
              <div className="testimonial-text-wrap">
                <Reveal delay={0.08}>
                  <p>
                    We provides a wide range of services aimed at helping{" "}
                    <span className="text-span">Businesses &amp; Organizations.</span>
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="blog-cms-wrap">
              <div className="blog-cl-wrap w-dyn-list">
                <div role="list" className="blog-list-wrap w-dyn-items">
                  {blogPosts.slice(0, 3).map((post, index) => (
                    <Reveal key={post.slug} delay={index * 0.08}>
                      <div role="listitem" className="w-dyn-item">
                        <BlogCard post={post} />
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="button-wrap">
                <Button href="/blog" variant="primary" rounded>
                  View all Blog
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
