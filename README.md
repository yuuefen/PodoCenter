# ПодоЦентр — landing page

Static responsive landing page for a podiatry centre in Rostov-on-Don. No build step is required.

## Run locally
Open `index.html` in a browser or use any static file server.

## Publish with GitHub Pages
1. Push the contents of this folder to the root of a GitHub repository.
2. In repository Settings → Pages, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then Save.

## Before publishing
- Replace the demo phone number and add the real clinic address.
- Connect the lead form to the clinic CRM or form endpoint. The current form validates input locally but does not transmit personal data.
- Add the approved privacy policy and consent text (152-ФЗ).
- Replace review placeholders with genuine patient reviews published with consent.
- Confirm prices, duration, qualifications, equipment claims and home-visit details.
- Add real staff photos and verified credentials.
- Configure Yandex Metrica, call tracking, UTM handling and conversion goals.
- Review medical claims and structured data with the clinic's responsible specialist.

## Structure
- `index.html` — page content and SEO metadata
- `styles.css` — responsive visual system
- `script.js` — menu, FAQ-friendly details, pricing explanation and form interactions
- `assets/` — JPEG photo and SVG brand mark


## Фотографии
Все фотографии сайта находятся отдельно в `assets/images/` и сохранены в JPEG: `hero-treatment.jpg`, `podologist-care.jpg`, `clinic-interior.jpg`, `medical-equipment.jpg`, `treatment-chair.jpg`, `clinic-details.jpg`. Для замены достаточно загрузить JPEG с тем же именем в эту папку.
