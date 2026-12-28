# Orbit — My Universe 2027

[Open Orbit](https://orbit-vision-2027.vercel.app/)

An interactive vision board built with ChatGPT for the Handshake × OpenAI 2027 Vision Board Challenge. Five planets represent editable goals. Each daily log lights one of 365 stars.

Choose a planet to set a target and add a vision photo. Use **Log day** to record progress, reflections and milestone screenshots. **My board** collects photos, and the calendar highlights two birthdays each month.

## Run locally

From the repository root, run `python3 -m http.server 4173 --directory app` and open http://localhost:4173. The static site needs no API key or build step. Use `app` as the publishing directory.

Entries stay in local storage and photos in IndexedDB for the current browser and origin. Download a backup in Settings before clearing site data. Backups include personal images.

## Development

- Run `python3 bundle.py` to build the standalone Orbit.html and a source archive.
- To regenerate planet textures and the sky, install NumPy, SciPy and Pillow and run `python3 render.py`.
- With Node.js, npm and Chromium at /usr/bin/chromium, run `npm ci`, build the standalone file, then run `node labels.cjs`, `node birthday.cjs` and `node photo.cjs`. Run `node check.cjs` against the local server for the logging walkthrough.

Manrope and Lucide licenses are in app. Calendar portrait authors, original Wikimedia Commons files and licenses are listed in app/birthdays.js and in the calendar credits.
