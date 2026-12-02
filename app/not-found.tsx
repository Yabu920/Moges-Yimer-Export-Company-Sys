import { SiteShell } from "./site-shell";

export default function NotFound() {
  return <SiteShell language="en" path="/404" switchPath="/">
    <section className="shell section not-found">
      <h1>Page unavailable</h1>
      <p lang="am">የፈለጉት ገጽ አልተገኘም።</p>
      <div className="inline-actions">
        <a className="button button-dark" href="/">Return Home</a>
        <a className="button button-light" href="/am" lang="am">ወደ መነሻ ገጽ</a>
      </div>
    </section>
  </SiteShell>;
}
