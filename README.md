# CardIQ

Personal credit card strategy app for an Indian premium card stack — `index.html` plus a `data.js` file for the card data, installable as a PWA.

**Live:** https://romilshah94.github.io/CardIQ/

## Tabs
- **⚡ Spend** — best card per category with net return after forex/fees; live milestone-adjusted comparison for INR spend.
- **🔀 Routes** — interactive network graph of every transfer partner reachable from Axis EDGE Miles, HDFC RP, HSBC points and Amex MR, including 2–3 hop chains (Avios pool, Accor → airlines, Marriott → airlines). Tap a program to see every route ranked by ₹ value per bank point; tap a bank to see its best exits. Valuations are editable and saved on the device.
- **🎯 Goals** — milestones (DCB quarterly / fee waiver, Axis Atlas ₹3L / ₹7.5L / ₹15L, Amex Plat Travel, MRCC monthly bonuses) plus an annual spend and fee-waiver tracker for every card, with or without milestones. Progress is saved on the device. Fees and waiver terms flagged *unverified* come from third-party summaries and are editable in the app.
- **💳 Cards · 📊 Strategy · 📰 News · 🏅 Loyalty**
- **💬 Chat** — offline answer engine that works from the card, route and milestone data (no API calls).

## Install on iPhone
Open the live link in Safari → Share → **Add to Home Screen**. Runs full-screen and works offline.

## Updating data
Card terms live in `data.js`: `MS_DEFS`, `ANN_DEFS` (annual fees and waivers), `CATS`, `CARDS`, `TX_CUR` / `TX_PROG`, `NEWS`, `PROGRAMS`. The transfer edges (`TX_EDGES`) are built in code in `index.html`. Bump `DATA_ASOF` in `data.js` and `VERSION` in `sw.js` when you change them.

Data last verified: 21 Nov 2026. Ratios change without notice — confirm on the bank portal before transferring.
