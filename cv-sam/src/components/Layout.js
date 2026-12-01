import { contact } from '../data/cv';

export function Logo({ href = '#top' }) {
  return (
    <a href={href} className="logo">
      {/* 8-bit pixel heart */}
      <svg width="20" height="18" viewBox="0 0 9 8" shapeRendering="crispEdges" aria-hidden="true" className="logo__heart">
        <path fill="currentColor" d="M1 0h1v1h-1z M2 0h1v1h-1z M6 0h1v1h-1z M7 0h1v1h-1z M0 1h1v1h-1z M1 1h1v1h-1z M2 1h1v1h-1z M3 1h1v1h-1z M5 1h1v1h-1z M6 1h1v1h-1z M7 1h1v1h-1z M8 1h1v1h-1z M0 2h1v1h-1z M1 2h1v1h-1z M2 2h1v1h-1z M3 2h1v1h-1z M4 2h1v1h-1z M5 2h1v1h-1z M6 2h1v1h-1z M7 2h1v1h-1z M8 2h1v1h-1z M0 3h1v1h-1z M1 3h1v1h-1z M2 3h1v1h-1z M3 3h1v1h-1z M4 3h1v1h-1z M5 3h1v1h-1z M6 3h1v1h-1z M7 3h1v1h-1z M8 3h1v1h-1z M1 4h1v1h-1z M2 4h1v1h-1z M3 4h1v1h-1z M4 4h1v1h-1z M5 4h1v1h-1z M6 4h1v1h-1z M7 4h1v1h-1z M2 5h1v1h-1z M3 5h1v1h-1z M4 5h1v1h-1z M5 5h1v1h-1z M6 5h1v1h-1z M3 6h1v1h-1z M4 6h1v1h-1z M5 6h1v1h-1z M4 7h1v1h-1z" />
        <rect x="1" y="1" width="1" height="1" fill="#f0f1f0" opacity=".55" />
      </svg>
      sam siu
    </a>
  );
}

export function Header({ children }) {
  return <header className="topbar">{children}</header>;
}

export function BottomNav() {
  const links = [
    ['#top', 'Home'],
    ['#work', 'Work'],
    ['#about', 'About'],
    ['#cv', 'Résumé'],
    ['#contact', 'Contact'],
  ];
  return (
    <nav className="bottom-nav" aria-label="Main">
      <div className="bottom-nav__inner">
        {links.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </div>
    </nav>
  );
}

export function Pin({ children }) {
  return (
    <span className="pin">
      <span className="pin__dot"><span className="pin__ping" /></span>
      {children}
    </span>
  );
}

export function SmallFooter() {
  return (
    <footer className="small-footer">
      <span>© {new Date().getFullYear()} Sam Siu</span>
      <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
    </footer>
  );
}
