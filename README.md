# Tran Dang Khoa — Engineering Portfolio

Static portfolio (HTML/CSS/JavaScript), ready for GitHub Pages.
This export includes the Skytrack project, X500 reference photo, updated FPT dates,
7+ years of experience, VF 7 and Limo Green images, and the dark theme.
No backend, database, package installation, build step or ChatGPT Sites dependency.

## 1. Run locally

```bash
python3 -m http.server 8080
```

Open http://localhost:8080.

## 2. Upload to GitHub

Create an EMPTY public repository named `trandangkhoa-cv` at https://github.com/new
under your personal account. GitHub Pages on GitHub Free requires a public repository.
The portfolio content and source will be publicly accessible. Review your content and
rights to use reference photographs before publishing.

From this directory:

```bash
git init -b main
git add .
git commit -m "Initial portfolio website"
git remote add origin https://github.com/trandangkhoadev/trandangkhoa-cv.git
git push -u origin main
```

Replace the owner/name if your GitHub username or repository name differs.
Authenticate using GitHub CLI, SSH or HTTPS credentials supported by GitHub.

## 3. Enable GitHub Pages

Repository → Settings → Pages.
Choose "Deploy from a branch", branch "main", folder "/ (root)", then Save.
Wait until GitHub reports a successful deployment. Default URL:
https://trandangkhoadev.github.io/trandangkhoa-cv/

## 4. Verify your custom domain

First use personal GitHub Settings → Pages → Add a domain → trandangkhoa.cv.
GitHub provides a TXT record unique to your account; add it at Ola.cv and verify.
Keep the verification TXT record in DNS. In repository Settings → Pages,
set Custom domain to trandangkhoa.cv and save.

## 5. Configure DNS at Ola.cv

Use the existing Ola.cv nameservers (or whichever DNS provider is authoritative).
Create the following records:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | @ | 185.199.108.153 | Auto |
| A | @ | 185.199.109.153 | Auto |
| A | @ | 185.199.110.153 | Auto |
| A | @ | 185.199.111.153 | Auto |
| CNAME | www | trandangkhoadev.github.io. | Auto |

Replace only conflicting web records for @ and www, including previous ChatGPT Sites
A records if configured. Keep existing unrelated email and verification records.
Do not use wildcard DNS records. If you already added ChatGPT Sites-specific
validation TXT records, those are unnecessary for GitHub Pages.
The CNAME target is the GitHub account's default Pages domain, not a repository URL.

## 6. HTTPS

After DNS propagation and GitHub's domain check, activate Enforce HTTPS in repository
Settings → Pages. Test https://trandangkhoa.cv and https://www.trandangkhoa.cv.

To check DNS locally:

```bash
dig +short A trandangkhoa.cv
dig +short CNAME www.trandangkhoa.cv
```

## 7. Future updates

Edit index.html, style.css or script.js, then commit and push to main. GitHub Pages
redeploys automatically. If GitHub added a CNAME file, git pull before editing.

## Official documentation

- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
