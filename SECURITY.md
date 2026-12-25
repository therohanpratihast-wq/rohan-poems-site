# Security notes

This repository is a static GitHub Pages site. It does not need a login, database, or public write endpoint for its current features.

## Current safeguards
- A restrictive Content Security Policy is included as a meta policy on every HTML page. It permits only same-origin scripts, local images, and the Google Fonts hosts used by the design.
- User-generated guestbook submissions are not accepted or published from the browser. The guestbook is a moderated placeholder until a trusted backend with spam protection and server-side validation is configured.
- Favourites are stored only in each visitor's own browser using localStorage. They are not uploaded.
- Poetry cards are generated locally in the visitor's browser; no poem text is sent to a third party.
- JavaScript uses DOM text APIs for dynamic content rather than inserting visitor-controlled HTML.

## GitHub account and deployment checklist
1. Keep GitHub two-factor authentication enabled on the repository owner's account.
2. In repository Settings → Pages, use HTTPS and enable **Enforce HTTPS** when available.
3. Keep the repository's default branch protected against unreviewed direct changes where the account plan/settings allow it.
4. Review repository collaborators and GitHub Actions workflows periodically; remove access that is no longer needed.
5. Never commit access tokens, passwords, private keys, or API secrets to this public repository.
6. Review dependency and GitHub security alerts if dependencies are introduced later.

## Platform limitations
GitHub Pages does not provide arbitrary custom HTTP response headers from repository files. The meta CSP is a browser-side defence-in-depth measure, not a replacement for server-delivered security headers. It also cannot make a static site immune to compromise. Enforce HTTPS in Pages settings and protect the GitHub account/repository.
