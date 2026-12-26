import Link from "next/link";
import type { BlogPost } from "@/lib/site-data";

type BlogCardProps = {
  post: BlogPost;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="blog-item">
      <div className="blog-image-wrap">
        <img src={post.image} alt={post.title} className="blog-image" loading="lazy" />
        <Link
          aria-label={`Read ${post.title}`}
          href={`/blog/${post.slug}`}
          className="blog-icon-wrap w-inline-block"
        >
          <img
            src="/images/681ed589fdee88e95a9d94dd_Vector 2.svg"
            alt="Blog Icon"
            className="blog-icon"
          />
        </Link>
      </div>
      <div className="blog-details-wrap">
        <Link href="/blog" className="blog-category">
          {post.category}
        </Link>
        <div className="line-15px" aria-hidden="true" />
        <div>{post.date}</div>
      </div>
      <Link href={`/blog/${post.slug}`} className="blog-name-wrap w-inline-block">
        <h3 className="blog-name">{post.title}</h3>
      </Link>
    </div>
  );
}
