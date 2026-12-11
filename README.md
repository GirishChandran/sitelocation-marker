# Route Surveyor

A phone-friendly web app for marking site locations while driving a route.

**Open it:** https://girishchandran.github.io/sitelocation-marker/ (works on mobile; tap *Add to Home Screen* to use it like an app)

## What it does
- **LEFT / RIGHT buttons** capture your exact GPS position (with accuracy in metres) and give each site a permanent serial no. like `Pr/Site_SC_20261211_00001`.
- **Live map** (OpenStreetMap) shows you and every saved site; tap a pin to open it.
- **Auto lookup** of the nearest named road and nearest bus stop (with distance) — tap *Retry* if it fails.
- **Site details**: location/site name, type, products/shutters (with product IDs and WhatsApp photo note), contacts, remarks; re-sync to your current exact location.
- **Search**
  - type anything (site name, road, contact, product, note…) to filter saved sites instantly;
  - press **Find place** to search a place/area name, then pick a result to see saved sites around it, nearest first;
  - **Near me** lists saved sites within 1 km of where you stand.
- **Save / export**
  - *Sheet (CSV)* — opens in Excel / Google Sheets;
  - *JSON file* — full backup, re-load it with *Import JSON* (merges, no duplicates);
  - *Share file* — send CSV + JSON via WhatsApp, email, Drive…;
  - *Sync to Google Sheet* — pushes every site straight into a Google Sheet (setup below).

Data is stored on the phone (browser local storage). Export or sync regularly — clearing browser data deletes it.

## Google Sheets sync (optional, one-time setup)
1. Create a Google Sheet → **Extensions → Apps Script**, paste the contents of [`apps-script.gs`](apps-script.gs), save.
2. **Deploy → New deployment → Web app**, *Execute as: Me*, *Who has access: Anyone*, Deploy, and authorise.
3. Copy the URL ending in `/exec`, open the app → *Save / export → Settings*, paste it.
4. Tap **Sync to Google Sheet**. Rows are matched by serial no., so re-syncing updates rather than duplicates.

## Files
- `index.html` – the app (single file)
- `sw.js`, `manifest.webmanifest`, `icon.svg` – offline shell + home-screen install
- `apps-script.gs` – Google Sheet receiver
- `legacy/` – the original versions
