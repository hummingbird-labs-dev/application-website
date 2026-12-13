export const metadata = {
  title: 'Architecture | Hummingbird Labs',
  description: 'Homelab and Kubernetes cluster architecture diagram.',
};

export default function Architecture() {
  return (
    <main className="wide">
      <nav>
        <a href="/">&larr; Home</a>
      </nav>
      <h1>Architecture</h1>
      <p className="tagline">
        The homelab and Kubernetes cluster. <a href="/homelab-architecture.html">Open full screen</a>.
      </p>
      <iframe
        className="diagram"
        src="/homelab-architecture.html?embed=1"
        title="Hummingbird Labs homelab and Kubernetes architecture diagram"
        loading="lazy"
      />
    </main>
  );
}
