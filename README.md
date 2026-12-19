# Black Star Generator — Website

Standalone static site for GitHub Pages. No build step.

Black Star Generator and one-stack sodium hybrid battery. Inventor: Jawanza Charles.
Owned by Black Diamond Savings LLC and Superconductor 3D LLC. Peaceful civilian use only.
Contact: superconductor3dllc@gmail.com · Cash App $jawanzaycharles

Status: designed and testable next, not yet demonstrated.

## Publish on GitHub Pages

1. Owner signs in to GitHub (create free account if needed): `gh auth login`
2. Create the repo and push:
   ```
   gh repo create black-star --public --source=. --push
   ```
3. Enable Pages: repo Settings → Pages → Source: Deploy from branch `main`, folder `/ (root)`.
   Or: `gh api repos/{owner}/black-star/pages -X POST -f 'source[branch]=main' -f 'source[path]=/'`
4. Site goes live at `https://{owner}.github.io/black-star/`

## Update later

Edit files, then:
```
git add -A && git commit -m "Update site" && git push
```

## Pending

- GoFundMe links ($25k / $50k / $100k goals) — replace "link pending" plates in index.html Support section once fundraisers publish.
- Production film (21:44) — poster shown; add hosted film link/embed in Production section when uploaded.
- Custom domain optional later (Settings → Pages → Custom domain).
