import Link from "next/link";
export default function NotFound(){return <main className="not-found"><p className="eyebrow">404</p><h1>Page not found</h1><p>The page is unavailable or has not been published.</p><Link href="/en" className="btn">Back to homepage</Link></main>}
