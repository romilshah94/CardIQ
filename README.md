# CardIQ

Personal credit card strategy app for an Indian premium card stack — `index.html` plus a `data.js` file for the card data, installable as a PWA.

**Live:** https://romilshah94.github.io/CardIQ/

## Tabs
- **⚡ Spend** — best card per category with net return after forex/fees; live milestone-adjusted comparison for INR spend.
- **🔀 Routes** — interactive network graph of every transfer partner reachable from HDFC RP, HSBC points and Amex MR, including 2–3 hop chains (Avios pool, Accor → airlines, Marriott → airlines). Tap a program to see every route ranked by ₹ value per bank point; tap a bank to see its best exits. Valuations are editable and saved on the device.
- **🎯 Goals** — milestones (DCB quarterly / fee waiver, Amex Plat Travel, MRCC monthly bonuses) plus an annual spend and fee-waiver tracker for every card, with or without milestones. Progress is saved on the device. Fees and waiver terms flagged *unverified* come from third-party summaries and are editable in the app.
- **💳 Cards · 📊 Strategy · 📰 News · 🏅 Loyalty**
- **💬 Chat** — offline answer engine that works from the card, route and milestone data (no API calls).

## Install on iPhone
Open the live link in Safari → Share → **Add to Home Screen**. Runs full-screen and works offline.

## Updating data
Card terms live in `data.js`: `MS_DEFS`, `ANN_DEFS` (annual fees and waivers), `CATS`, `CARDS`, `TX_CUR` / `TX_PROG`, `NEWS`, `PROGRAMS`. The transfer edges (`TX_EDGES`) are built in code in `index.html`. Bump `DATA_ASOF` in `data.js` and `VERSION` in `sw.js` when you change them.

Data last verified: 19 Dec 2026. Axis Atlas was removed from every category, route, milestone and fee tracker on 19 Dec 2026 (card closing Jan 2027); Miles & More, Ethiopian, IndiGo, Orchid and Postcard dropped off the map because Atlas was their only route. Ratios change without notice — confirm on the bank portal before transferring.

## Gmail sync and backup (Goals tab)
Gmail sync is read-only (`gmail.readonly`), runs entirely in the browser, and needs your own Google OAuth client ID (entered once, stored on device). The first scan reads back about a year; later scans fetch only new alerts. DCB, Amex Plat Travel and MRCC spend feed their milestones and fee-waiver trackers; unmapped cards can be assigned from the transaction sheet. Applying overwrites a milestone's spend with the Gmail total for its card year.

Goals also has a "Coming up" deadline list and a Backup card (JSON export/import of on-device state). Loyalty PINs/passwords are not stored..
