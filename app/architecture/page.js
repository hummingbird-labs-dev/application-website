import SiteHeader from '../components/SiteHeader';

export const metadata = {
  title: 'Architecture | Hummingbird Labs',
  description: 'Homelab and Kubernetes cluster architecture diagram.',
};

export default function Architecture() {
  return (
    <>
      <SiteHeader current="/architecture" />
      <main>
        <div className="intro">
          <h1>Architecture</h1>
          <p>
            The homelab and Kubernetes cluster.{' '}
            <a href="/homelab-architecture.html">Open full screen</a>
          </p>
        </div>
        <iframe
          className="diagram"
          src="/homelab-architecture.html?embed=1"
          title="Hummingbird Labs homelab and Kubernetes architecture diagram"
          loading="lazy"
        />
      </main>
    </>
  );
}
