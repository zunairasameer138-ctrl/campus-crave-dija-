# SCOPE - Campus Café

> Update this file whenever the scope changes. Write the date and the reason.

## 1. Goal
Deploy a **small, working** cafe website/app (Expo Router, runs on phone and web)
that fulfils **Assignment 1 (CSI-513)** and follows the Campus Café landing page theme.
**Finishing and deploying beats adding features.**

## 2. In scope (we build this)

Source: the landing-page animation (full-screen burger hero) and the 7-point feature list. Style: "food poster" - dark cinematic hero, then a cream page with thick black borders.

| # | Feature | Where it lives | Assignment link |
|---|---|---|---|
| 1 | Landing page: burger assembling layer by layer, Campus Café logo, nav (Home, Menu, About, Contact), headline "Your Campus Cravings, Sorted!", Explore Menu button, Featured item | `Hero.js`, `Logo.js`, `NavBar.js`, `FeaturedItem.js` | - |
| 2 | Food menu: 5 cards, item count, "No items found", categories (+ search) | `index.js`, `CategoryFilter.js`, `SearchBar.js` | Q1 |
| 3 | Menu cards: name, price (Rs.), details, Add to Order, "No details yet" | `MenuCard.js` | Q2 |
| 4 | Order management: tap card adds, auto total, item count, Clear Order | `index.js` (`handleAdd`, `handleClear`) | Q3 |
| 5 | Order summary: lines, quantity + / -, total bill, empty-cart message | `OrderSummary.js` | Q3 |
| 6a | Favourites saved on the device | `utils/storage.js` | Part B (b) |
| 6b | Cart saved on the device before ordering | `utils/storage.js` | Part B (c) |
| 7a | Favourites and cart work offline (they live on the phone) | `utils/storage.js` | Part B (b), (c) |
| 7b | Internet connection status strip | `ConnectionBanner.js` | Part B |
| 8 | Extras kept from version 1: Surprise Me!, About, Contact (hours, location, social links), responsive layout | `SurpriseModal.js`, `about.js`, `contact.js` | - |

Also in scope: Part B answers (`docs/PART_B_ANSWERS.md`), GitHub commits, deployment.

## 3. Out of scope (deferred on purpose - scope creep control)

| Item | Why we skip it | When we could add it |
|---|---|---|
| Confirmed orders stored in a **cloud database** (feature 6) | Needs a backend + a Place Order flow. Not in the assignment code; Part B explains the design | Version 2 |
| **Login sessions** (feature 6) | Needs an auth backend | Version 2 |
| **Sync pending information when internet returns** (feature 7) | Nothing needs syncing until orders go to a cloud database | Version 2, together with cloud orders |
| Separate Food Details popup | The card already shows image, name, price and details | After deployment |
| Payments | Not part of the assignment | Never for this project |
| Extra libraries (state managers, UI kits, animation libraries) | Plain React state is enough | Never for this project |

## 4. Rules to protect the scope
1. A new idea goes into the table above (as *deferred*), not into the code.
2. Nothing new is built until the assignment checklist (section 5) is fully done and deployed.
3. Keep every file small and single-purpose. If a file passes ~200 lines, split it.
4. No new package without a written reason in `DOCUMENTATION.md`.

## 5. Definition of done (check before submitting)
- [ ] Q1: cafe name, 5 items in a FlatList, "5 items on the menu", "No items found" when empty (tested once)
- [ ] Q2: `components/MenuCard.js`, border + padding, "Rs. 120", "No details yet" on some items
- [ ] Q3: tap adds item, "Items: N" and "Total: Rs. N" update, Clear Order works (`handleClear`)
- [ ] All button functions start with `handle`; styles use `StyleSheet.create`
- [ ] Part B table + Q5 answers printed
- [ ] Repo on GitHub with one commit per question
- [ ] Screenshots: Q1 (list + empty), Q2, Q3 (after taps + after Clear Order), GitHub files + commits
- [ ] Website deployed and the link opened once on a phone

## 6. Scope change log
| Date | Change | Reason |
|---|---|---|
| 2026-12-04 | First version of the scope | Project start |
| 2026-12-06 | Landing page redesigned (dark theme from the burger animation). Added Featured item, Contact page, connection status, saved cart. Cloud orders, login and sync stay deferred | New landing page + new feature list from the student |
| 2026-12-06 (v1.2) | New visual style only: full-screen hero (the video fills the whole hero, same 16:9 shape), cream poster-style page with thick borders and hard shadows. No new features | Student did not like the v1.1 style |
