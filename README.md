# portfolio-website

The personal portfolio site for Mohammad Khan — SRE / DevOps Engineer.
Plain HTML/CSS, no build step, no framework: it deploys as-is to
GitHub Pages (free) and redeploys on every push.

![ci](https://github.com/sufiyanclabs/portfolio-website/actions/workflows/ci.yml/badge.svg)

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
GitHub Pages, free — the `pages.yml` workflow deploys on every push to main.
Live at https://sufiyanclabs.github.io/portfolio-website/ — see
[docs/deploy-github-pages.md](docs/deploy-github-pages.md).
The domain andthishappenedshow.com is reserved for business use and is
intentionally not attached to this site.

## Content rules
Everything on the page is verifiable from the linked GitHub repos and
the resume: real roles, real stack, real projects. No invented skills.
