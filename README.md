# Aron Training

Public website for Aron Training, a personal training practice. New clients can enquire about a 1-hour trial session with a short WhatsApp message.

## Live site

https://codercyfl.github.io/aron-training/

Trial form: https://codercyfl.github.io/aron-training/trial.html

The homepage includes a Connect area (Instagram, WhatsApp, and phone), client transformations, programs, an about section, a competition-result section, a short explainer of how the trial works, and a compact FAQ. Enquiries are a short pre-filled WhatsApp message — there is no long intake form.

## Preview locally

This is a static site with no build step. From this folder:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080

## Collecting trial requests

Trial requests are sent through WhatsApp click-to-chat. The number and Instagram handle are set in `js/config.js`.

The trial page opens `https://wa.me/85298588552?text=...` with a short pre-filled enquiry (English, then a Chinese line). The visitor still needs to tap Send in WhatsApp. The site does not claim that a message was sent if WhatsApp did not open; a backup "Open WhatsApp to send" button stays on the page.

Do not send leads to an agent or placeholder email. `contactEmail` and `formEndpoint` in `js/config.js` are optional fallbacks and should stay empty unless a real inbox is added later.

## Contact

- WhatsApp: [+852 9858 8552](https://wa.me/85298588552)
- Phone: [+852 9858 8552](tel:+85298588552)
- Instagram: [@_aronfitness](https://www.instagram.com/_aronfitness/)

## Deploy

The site is served from the `main` branch root by GitHub Pages. Pushing to `main` updates https://codercyfl.github.io/aron-training/

A workflow in `.github/workflows/pages.yml` deploys the repository root to Pages.

## Photos

Photos of Aron are in `images/`: `aron-front.jpg`, `aron-back.jpg`, `aron-studio-jeans.jpg`, `aron-studio-action.jpg`, and the competition photo `aron-wnbf-macau-2026.jpg`. Client before-and-after photos are in `images/transformations/`.
