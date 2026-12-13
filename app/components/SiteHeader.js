const links = [
  ['/', 'Home'],
  ['/architecture', 'Architecture'],
  ['https://github.com/hummingbird-labs-dev', 'GitHub'],
];

export default function SiteHeader({ current }) {
  return (
    <header className="bar">
      <a className="brand" href="/">
        <img src="/logo.png" alt="Hummingbird Labs origami hummingbird logo" width="38" height="40" />
        <span>Hummingbird Labs</span>
      </a>
      <nav aria-label="Primary">
        {links.map(([href, label]) => (
          <a key={href} href={href} aria-current={current === href ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
