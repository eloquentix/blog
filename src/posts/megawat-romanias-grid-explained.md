---
title: "Megawat: Romania's Grid, Explained by One Man Who Got Tired of Guessing"
date: 2026-12-04
author: "Eloquentix"
description: "Andrei Oprisan works inside a Virtual Power Plant. He built a free Romanian site that shows the national grid, the market and your own house on one page, with no account and no data leaving your browser."
keywords: ["Romania electricity", "energy market", "PZU", "day-ahead prices", "Virtual Power Plant", "smart meter", "prosumer", "grid data", "Eurostat"]
---

Every Romanian household has a version of this problem. The electricity bill arrives with seven lines of components, and nobody in the house can say which hour of yesterday was the expensive one.

Andrei Oprisan spends his days inside a Virtual Power Plant, the kind that dispatches batteries, wind parks and EV chargers into European energy markets. He knows what a megawatt costs at 18:00 on a cold Friday. Most people don't. So he built a site that tells them.

**[Megawat](https://apps.eloquentix.com/megawatul)** puts the national grid, the market and your own house on one page. No account. Your data stays in your browser.

## What it shows right now

At 17:44 on Friday, 4 December, the opening screen read:

- **7,033 MW** produced in Romania
- **8,994 MW** consumed
- **−1,961 MW** balance, imported from the neighbours

The production bar breaks that down by source: hydrocarbons 1,987 MW (28%), hydro 1,681 MW (24%), nuclear 1,334 MW (19%), wind 1,141 MW (16%), coal 687 MW (9%), biomass 72 MW. Solar showed −13 MW, which is what solar does in December after dark.

Below that sits ten years of Eurostat history (`nrg_bal_peh`). Romanian generation peaked at 66.3 TWh in 2015 and fell to 51.4 TWh in 2025. That chart explains the import figure above it better than any op-ed.

## The tabs

The site has seven tabs, and each one answers a question.

- **Producție**: what does the system produce now, and how does that compare with the past?
- **Acasă** ("Home"): what is worth doing right now? Your estimated price per kWh, the day-ahead price, the renewable share and a daily plan.
- **Plan**: an appliance scheduler. Tell it "boiler, 2 kW, 2 hours, any time tomorrow" and it picks the window using day-ahead (PZU) prices and your actual tariff.
- **Casa mea** ("My house"): a prosumer diagnostic. Drop in the smart-meter CSV from e-distribuție, Delgaz or DEER, add your tariff and PV system, and get a decision in lei.
- **Rețea** ("Grid"): the national system, the market, the neighbours and the next 72 hours.
- **Laborator**: experimental models.
- **Date**: sources, an event log of grid anomalies, alerts and export.

## The ground rules

The interesting part isn't the charts. It's what the site refuses to do.

- **Your meter data never leaves the browser.** The CSV is processed client-side. There is no upload.
- **Notifications without an account.** The server keeps only the push endpoint and the alerts you chose: negative prices tomorrow, the cheap window opening, high imports.
- **Old data says it's old.** When the last grid reading is 34 minutes stale, an orange banner says so before you read a single number.
- **Try before you trust.** A "demo house" button loads a fictitious household so you can run the whole flow first. One click deletes it.

The stale-data banner is the most Andrei thing on the site. In VPP work, a stale reading is a reading that dispatches a battery wrong. He has spent enough mornings tracing telemetry gaps to put the warning above the headline number.

## The laboratory

The Laborator tab is where the models live. Each one shows its maturity label before it shows a result.

- **Zile analoge** ("Analogue days"): compares today with similar historical days.
- **Rampa de seară** ("Evening ramp"): how hard it will be to replace solar output as the sun sets.
- **Valoarea apei** ("Water value"): the price at which hydro is worth releasing stored water.
- **Prețul capturat** ("Captured price"): what each technology actually earns against the average price.
- **Răspunsul de carbon** ("Carbon response"): what a change in your consumption would do to emissions. Marked experimental.
- **Risc operațional** ("Operational risk"): import, reserve and price signals combined into one indicative score.

A model that says how much it can be trusted before it answers is rarer than it should be. Most dashboards show a forecast and a measurement in the same font.

## What it doesn't do

- It doesn't sell you anything. There is no supplier-switch button and no affiliate link.
- It won't pretend to know your price. Until you enter your tariff, the home screen says "Tarif neconfigurat" ("Tariff not configured") and leaves the field blank.
- If there aren't enough published prices for the interval you asked about, the planner says so instead of guessing.
- It's in Romanian, because the people with Romanian electricity bills are.

## Why this matters to us

At Eloquentix we build software that moves real megawatts for E.ON: bids, baselines, setpoints, the whole chain from market to battery. Megawat is the same knowledge pointed the other way, at the person paying the bill. It shows the grid the way a trader sees it, explained the way a neighbour would explain it.

Andrei built it. We're mostly just proud that the stale-data banner made it in.

## Try it

Open [Megawat](https://apps.eloquentix.com/megawatul), press "Încarcă o casă demonstrativă" ("Load a demo house"), then pick tomorrow's cheapest two hours for your boiler.

Building something on top of a grid, a market or a meter? Email [info@eloquentix.com](mailto:info@eloquentix.com) and tell us what you're sitting on.
