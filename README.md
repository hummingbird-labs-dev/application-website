# site

Public Hummingbird Labs site: a one-page Next.js static export (`output: 'export'`) served by `nginx-unprivileged` on port 8080 (non-root, UID 10001).

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Container

```sh
docker build -t site .
docker run --rm -p 8080:8080 site   # health: /healthz
```

## Delivery

`.github/workflows/build.yml` runs on the in-cluster `arc-runner-set` runners (the registry is LAN-only):

- Pull requests: build only.
- Push to `main`: pushes `registry.lan.hummingbirdlabs.dev/site` tagged `1.0.<run_number>`, `sha-<commit>`, and `latest`.

Flux image automation in the `platform` repo detects the new semver tag and commits the bump, so there is no manual deploy step. See `platform/docs/deploy-an-app.md` for the full pattern and architecture page links.
