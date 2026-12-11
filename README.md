# Boundless Black 2 — iPhone PWA shell

This is a lightweight, installable iPhone-style home screen for the existing Boundless Black 2 docs. The database itself is loaded live from the original site inside an iframe, so its game data and filters remain maintained by the original publisher.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder (not the parent folder).
3. In the repository, open **Settings → Pages**.
4. Set the source to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Wait for the Pages URL to become available.

## Install on iPhone
1. Open the published HTTPS URL in Safari.
2. Tap **Share** → **Add to Home Screen**.
3. Give it the name **Boundless B2**, then tap **Add**.

## Notes
- The app shell and its styling are cacheable. The game database still needs an internet connection and is served by the original website.
- Because the database is hosted on a different domain, this wrapper cannot restyle the inside of the original page or control its internal navigation. The database remains fully interactive as provided by its publisher.
- This is a PWA, not an App Store native app.
