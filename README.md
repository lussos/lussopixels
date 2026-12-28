# lussopixels.com

The personal site of Lyudmil Dimitrov (Lusso). Angular 22 and Tailwind CSS 4, prerendered to static files and hosted on GitHub Pages.

## Run it

Needs Node 24 (see `.nvmrc`) or 22.22.3 and later.

```bash
npm ci
npm start          # http://localhost:4200
npm test
npm run lint
npm run build      # output in dist/lussopixels/browser
```

## Where things are

| What                   | Where                        |
| ---------------------- | ---------------------------- |
| All page text          | `src/app/content/profile.ts` |
| Colours and animation  | `src/styles.css`             |
| Home page layout       | `src/app/pages/home/`        |
| Shared UI pieces       | `src/app/ui/`                |
| Build and deploy steps | `.github/workflows/`         |

Components use semantic tokens only (`bg-surface`, `text-muted`, `border-subtle`, `text-accent`). Each token holds its light and dark value in `src/styles.css`, and the theme follows the visitor's system setting.

## Publishing

Every push to `main` builds and deploys. Pull requests run the checks and the build without deploying.

### Turn on GitHub Pages (once)

In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Do this before the first merge to `main`, or re-run the workflow afterwards from the **Actions** tab.

### Connect lussopixels.com (when the content is ready)

This replaces the current site at that address, including its `/portfolio/` pages. Copy anything you want to keep first.

1. Optional but recommended: [verify the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) in your GitHub account settings.
2. In **Settings → Pages**, enter `lussopixels.com` as the custom domain and save. Do this before changing DNS.
3. At your DNS provider, replace the current records for the domain with:

   | Type  | Name  | Value                 |
   | ----- | ----- | --------------------- |
   | A     | `@`   | `185.199.108.153`     |
   | A     | `@`   | `185.199.109.153`     |
   | A     | `@`   | `185.199.110.153`     |
   | A     | `@`   | `185.199.111.153`     |
   | AAAA  | `@`   | `2606:50c0:8000::153` |
   | AAAA  | `@`   | `2606:50c0:8001::153` |
   | AAAA  | `@`   | `2606:50c0:8002::153` |
   | AAAA  | `@`   | `2606:50c0:8003::153` |
   | CNAME | `www` | `lussos.github.io`    |

   Leave mail records (MX, TXT) as they are.

4. Run the deploy workflow again from the **Actions** tab, so the build picks up the new base path.
5. When the certificate is ready (up to 24 hours), tick **Enforce HTTPS**.

No `CNAME` file is needed: GitHub ignores it when a workflow publishes the site.

The records come from [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
