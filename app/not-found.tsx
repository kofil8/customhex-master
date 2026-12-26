import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <section className="not-found__card" aria-labelledby="not-found-title">
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 id="not-found-title">Page not found</h1>
        <p>The page you are looking for may have been moved or no longer exists.</p>
        <Link className="not-found__link" href="/">
          Back to homepage
        </Link>
      </section>
    </main>
  );
}
