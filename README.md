# Masters Cut

> A private, offline-first coach for a 7-week cut, built for athletes over 40: train hard, recover smart, keep the muscle.

**[▶ Live demo](https://sinanc-builds.github.io/masters-cut/)** – runs in the browser, installable as an app; all data stays on your device.

![Masters Cut screens](docs/overview.png)

## Why
After 40, a cut fails less on motivation than on recovery: too much volume, too little sleep, weight dropping too fast and muscle going with it. Most apps count calories and stop there, and they send your data to the cloud. Masters Cut plans the day, reads how you feel, and adjusts – on your device only.

## What it does
- **Daily cockpit** – day of the 49-day program, training or rest day, readiness score, weight trend and eating window
- **Daily check** – weight, waist, body fat, energy, hunger, sleep, motivation and training performance in under two minutes
- **Training** – a structured plan with sets, reps and RPE, rest timer and progression suggestions (e.g. +2.5 kg once every set reaches the top of the rep range)
- **Nutrition** – quick logging with a food list, protein and water targets
- **Progress** – streak, sessions, weekly volume, body measurements over time
- **Coach** – recommendations with guardrails: less volume when readiness is low, recovery focus after poor sleep, a warning when weight drops too fast; no medical claims
- **Backup** – export and import as a file, validated, with confirmation before anything is replaced

## Design principles
- **Recovery first** – readiness drives the day, not the other way round
- **Private by design** – no account, no backend, no tracking; data stays on the device
- **Robust data** – versioned data model with migration of older versions, so updates never lose history
- **Tested before release** – every release runs through the manual QA checklist in [TESTING.md](TESTING.md)

## Tech
Vanilla JavaScript, HTML and CSS · Progressive Web App with service worker · browser local storage · no dependencies

## Getting started
Serve the folder with any static web server (for example `python3 -m http.server`), open it in the browser and install it from the browser menu. It also runs from a static host.

The interface is in German.

## Status
In daily personal use.

## Licence
MIT
