const pillars = [
  ['Infrastructure as code', 'Terraform and Ansible build every host from version control.'],
  ['GitOps delivery', 'Flux reconciles the cluster from git. Every change is reviewable and reversible.'],
  ['Observability', 'Prometheus and Grafana make every service measurable.'],
  ['Secure by default', 'Least privilege, secrets out of git, and a deliberately small edge.'],
];

export default function Home() {
  return (
    <main>
      <header>
        <img
          className="logo"
          src="/logo.png"
          alt="Hummingbird Labs origami hummingbird logo"
          width="96"
          height="102"
        />
        <h1>Hummingbird Labs</h1>
        <p className="tagline">
          A self-hosted platform engineering lab: a homelab operated with
          production habits.
        </p>
      </header>
      <section>
        {pillars.map(([title, text]) => (
          <article key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <nav>
        <a href="/architecture">View the architecture diagram &rarr;</a>
      </nav>
      <footer>
        <a href="https://github.com/hummingbird-labs-dev">github.com/hummingbird-labs-dev</a>
      </footer>
    </main>
  );
}
