# application-website

Public Hummingbird Labs site: a one-page Next.js static export (`output: 'export'`) served by `nginx-unprivileged` on port 8080 (non-root, UID 10001).

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Container

```sh
docker build -t application-website .
docker run --rm -p 8080:8080 application-website   # health: /healthz
```

## Delivery

`.github/workflows/build.yml` runs on the in-cluster `arc-runner-set` runners (the registry and cluster API are LAN-only):

- Pull requests: build only.
- Push to `main`: pushes `registry.lan.hummingbirdlabs.dev/application-website` tagged `1.0.<run_number>`, `sha-<commit>`, and `latest`, then deploys the `sha-` tag with `helm upgrade --install --take-ownership --atomic` of the shared `nextjs` chart (pinned version from `oci://registry.lan.hummingbirdlabs.dev/charts`, values in `.github/values.yaml`). It deploys into the shared Flux-owned `applications` namespace (release `application-website`, resources named `site`); the chart creates the Infisical sync (`SITE_HOSTNAME` from `/applications/site` into `site-secret`); the Ingress host is read from that Secret, so the very first deploy creates the Secret and the next run creates the Ingress.

Flux is not involved in app deploys. See `platform/docs/deploy-an-app.md` for the pattern and the runner permissions.
