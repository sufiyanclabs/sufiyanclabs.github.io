# portfolio-website

The personal portfolio site for Mohammad Khan — SRE / DevOps Engineer.
Plain HTML/CSS, no build step, no framework: it deploys as-is to
Cloudflare Pages and redeploys on every push.

![ci](https://github.com/sufiyanclabs/portfolio-website/actions/workflows/ci.yml/badge.svg)

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Cloudflare Pages, free tier — full steps in
[docs/deploy-cloudflare.md](docs/deploy-cloudflare.md), including the
custom domain (andthishappenedshow.com) and the status subdomain plan.

## Content rules
Everything on the page is verifiable from the linked GitHub repos and
the resume: real roles, real stack, real projects. No invented skills.
