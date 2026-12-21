import DiagramFrame from './components/DiagramFrame';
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

const repos = [
  {
    id: 'terraform',
    kicker: 'Terraform',
    title: 'Infrastructure',
    repo: 'infrastructure',
    lead: 'Terraform source for the Proxmox infrastructure: the virtual machines and containers everything else runs on.',
    points: [
      'Reusable modules for a cloud-init virtual machine and for an LXC container, composed by one homelab environment that holds the desired state.',
      'Spans a multi-node Proxmox cluster, with per-VM placement and a per-node copy of the cloud-init template.',
      'Credentials and state stay local and out of git. Every change goes through a reviewed plan before it is applied, and the whole environment can be destroyed and recreated from code.',
    ],
  },
  {
    id: 'ansible',
    kicker: 'Ansible',
    title: 'Configuration',
    repo: 'configuration',
    lead: 'Ansible configuration for the hosts Terraform creates: it turns bare machines into working ones.',
    points: [
      'Playbooks for the Kubernetes control plane and workers, the external and internal Caddy edge hosts, node_exporter for Prometheus, and SSH key distribution.',
      'Shared task files keep the playbooks small and reusable. Workers join the cluster by being listed in the inventory and re-running the playbook.',
      'The edge playbooks only bootstrap the hosts. Caddy config and secrets are deployed by the edge repo pipeline, never committed here, and every run is previewed with check mode first.',
    ],
  },
  {
    id: 'platform',
    kicker: 'Kubernetes and GitOps',
    title: 'Platform',
    repo: 'platform',
    lead: 'The declarative source of truth for the Kubernetes platform, reconciled by Flux.',
    points: [
      'Cluster bootstrap, namespaces with default-deny network policies, and shared controllers for load balancing, ingress and CI runners.',
      'Shared services such as secrets management, Postgres, Airflow, an image registry and monitoring, plus reusable Helm charts.',
      'Cluster state is reconciled from git, so changes are reviewable and reversible. Applications are not deployed from here: each one ships from its own repo using the shared charts.',
    ],
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader current="/" />
      <main>
        <div className="grid">
          <section className="cell hero">
            <h1>A homelab built to disappear.</h1>
            <p>
              Hummingbird Labs is a self-hosted platform engineering lab run with production habits:
              infrastructure as code, GitOps delivery, observability and secure networking,
              documented in public. Extremely ephemeral by design: torn down and rebuilt from code at any time.
            </p>
            <nav className="jump" aria-label="The three repositories">
              {repos.map((r) => (
                <a key={r.id} href={`#${r.id}`}>
                  {r.title}
                </a>
              ))}
            </nav>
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
        <div className="repos">
          {repos.map((r) => (
            <section key={r.id} id={r.id} className="cell repo" aria-labelledby={`${r.id}-title`}>
              <div className="repo-head">
                <p className="kicker">{r.kicker}</p>
                <h2 id={`${r.id}-title`}>{r.title}</h2>
                <p className="lead">{r.lead}</p>
                <a href={`https://github.com/hummingbird-labs-dev/${r.repo}`}>
                  hummingbird-labs-dev/{r.repo} &rarr;
                </a>
              </div>
              <ul>
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <section className="showcase" aria-labelledby="arch-title">
          <div className="showcase-head">
            <h2 id="arch-title">Architecture</h2>
            <a href="/architecture">Open full screen &rarr;</a>
          </div>
          <DiagramFrame />
        </section>
      </main>
      <footer className="foot">
        <a href="https://github.com/hummingbird-labs-dev">github.com/hummingbird-labs-dev</a>
      </footer>
    </>
  );
}
