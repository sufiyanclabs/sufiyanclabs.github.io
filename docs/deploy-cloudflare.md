# Deploy on Cloudflare Pages (free)

## 1. Connect the repo
1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**
2. Authorize GitHub, pick **sufiyanclabs/portfolio-website**
3. Build settings: framework preset **None**, build command *(empty)*,
   output directory `/`
4. **Save and Deploy** — the site goes live at
   `https://portfolio-website.pages.dev` in about a minute.
   Every later `git push` redeploys automatically.

## 2. Custom domain (the root)
1. Pages project → **Custom domains → Set up a domain** →
   `andthishappenedshow.com`
2. Cloudflare creates the DNS record automatically (the domain is
   already on Cloudflare Registrar). Wait for the certificate —
   usually a few minutes.
3. The site is now live at https://andthishappenedshow.com — and the
   status-app's "Channel Domain" check turns green.

## 3. Status subdomain (separate step, when ready)
`status.andthishappenedshow.com` serves the dynamic status-app, which
Pages cannot host. Route it with a **Cloudflare Tunnel** to the machine
running the status-app container (the same pattern as the existing
Postiz tunnel):
- cloudflared route: `status.andthishappenedshow.com → http://localhost:8090`
- Decide the always-on host first (Mac or PC) — the status page is only
  up while that machine is.

## 4. Verify
- https://andthishappenedshow.com loads with the custom domain's cert
- status-app API shows "Channel Domain: UP"
