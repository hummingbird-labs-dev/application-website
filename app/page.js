import SiteHeader from './components/SiteHeader';

const marks = {
  code: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="4,60 4,4 40,4" className="i-red" />
      <polygon points="60,4 60,60 24,60" className="i-blue" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="4,32 32,4 60,32 32,60" className="i-blue" />
      <polygon points="32,4 60,32 32,32" className="i-red" />
    </svg>
  ),
  observe: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="4,60 24,12 44,60" className="i-red" />
      <polygon points="24,60 44,24 60,60" className="i-blue" />
    </svg>
  ),
  secure: (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <polygon points="8,8 56,8 56,36 32,60 8,36" className="i-blue" />
      <polygon points="32,8 56,8 56,36 32,36" className="i-red" />
    </svg>
  ),
};

const pillars = [
  ['code', 'Infrastructure as code', 'Terraform and Ansible build every host from version control.'],
  ['git', 'GitOps delivery', 'Flux reconciles the cluster from git. Every change is reviewable and reversible.'],
  ['observe', 'Observability', 'Prometheus and Grafana make every service measurable.'],
  ['secure', 'Secure by default', 'Least privilege, secrets out of git, and a deliberately small edge.'],
];

export default function Home() {
  return (
    <>
      <SiteHeader current="/" />
      <main>
        <div className="grid">
          <section className="cell hero">
            <h1>A homelab run with production habits.</h1>
            <p>
              Hummingbird Labs is a self-hosted platform engineering lab: infrastructure as code,
              GitOps delivery, observability and secure networking, documented in public.
            </p>
          </section>
          <a className="cell cell-link feature" href="/architecture">
            <strong>See how it fits together</strong>
            <span>The homelab and Kubernetes cluster, end to end.</span>
            <span className="go" aria-hidden="true">&rarr;</span>
          </a>
          {pillars.map(([mark, title, text]) => (
            <article key={title} className="cell pillar">
              {marks[mark]}
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <section className="showcase" aria-labelledby="arch-title">
          <div className="showcase-head">
            <h2 id="arch-title">Architecture</h2>
            <a href="/architecture">Open full screen &rarr;</a>
          </div>
          <iframe
            className="diagram"
            src="/homelab-architecture.html?embed=1"
            title="Hummingbird Labs homelab architecture diagram"
            loading="lazy"
          />
        </section>
      </main>
      <footer className="foot">
        <a href="https://github.com/hummingbird-labs-dev">github.com/hummingbird-labs-dev</a>
      </footer>
    </>
  );
}
