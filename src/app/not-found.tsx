import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="req-line-static">
        <span className="req-method">GET</span> <code>this page</code> <span className="nf-code">404</span>
      </p>
      <h1 className="case-title">Not found.</h1>
      <p className="case-tagline">This address doesn’t exist, or it moved when the site was rebuilt.</p>
      <Link className="btn btn-primary" href="/">Back to the home page</Link>
    </section>
  );
}
