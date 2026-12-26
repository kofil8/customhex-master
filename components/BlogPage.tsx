import { BlogCard } from "@/components/BlogCard";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/site-data";

export function BlogPage() {
  return (
    <>
      <PageHero title="Latest From Us" label="Blog" />

      <section className="blog-section">
        <div className="padding-global padding-130px">
          <div className="w-layout-blockcontainer container w-container">
            <div className="blog-wrapper">
              <div className="blog-cms-wrap">
                <div className="blog-cl-wrap w-dyn-list">
                  <div role="list" className="blog-list-wrap w-dyn-items">
                    {blogPosts.map((post, index) => (
                      <Reveal key={post.slug} delay={(index % 3) * 0.06}>
                        <div role="listitem" className="w-dyn-item">
                          <BlogCard post={post} />
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
