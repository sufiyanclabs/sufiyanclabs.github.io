# Hosting: GitHub Pages (free)

The site is hosted free on GitHub Pages at
**https://sufiyanclabs.github.io/portfolio-website/** via the
`.github/workflows/pages.yml` workflow (deploys on every push to main).

One-time enablement (already done 2026-12-06):

    gh api -X POST repos/sufiyanclabs/portfolio-website/pages -f build_type=workflow

The custom domain andthishappenedshow.com is deliberately NOT attached here —
it is reserved for business use (And This Happened). The portfolio lives on the
github.io URL, which is also what the GitHub profile "website" field and the
profile README point to.
