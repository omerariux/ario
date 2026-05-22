import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-header__brand" href="/">
        UX Training Series
      </Link>
      <nav className="site-nav" aria-label="Program navigation">
        <Link className="button button--secondary" href="/ux-101">
          UX 101
        </Link>
        <Link className="button button--secondary" href="/ux-201">
          UX 201
        </Link>
      </nav>
    </header>
  );
}
