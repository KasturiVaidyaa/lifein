# Lifein Multispeciality Hospital — Website

Built with **React.js (JSX)**, **Vite**, **Tailwind CSS**, **React Router DOM**, and **Lucide React**.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Page Routes

- `/` — **Home Page** (PDF Pages 1, 2, 3 — includes inline expandable Page 4 Cashless Insurance & TPA Desk)
- `/insurance` — **Cashless Insurance & TPA Desk** (PDF Page 4 standalone view)
- `/about` — **About Us** (PDF Pages 5 & 6 — Directors, Expanding Photo Gallery Strip, Instagram Reels section, Medical Infrastructure, Patient Reviews)
- `/reels` — **About Us – Video Reels Style** (PDF Pages 7 & 8 standalone view)
- `/departments/:slug` — **Department Detail Pages** for all 10 medical departments

## Updating Media & Links Later

All hospital text, phone numbers, images, and Instagram Reel URLs are stored in one easy-to-edit file: **`src/data/siteData.js`**.

1. **Director Photos (Page 5):** Original high-quality portraits are saved in `public/images/directors/` (`director-founder.webp`, `director-managing-1.webp`, `director-managing-2.webp`) and mapped in `DIRECTORS` inside `src/data/siteData.js`.
2. **Hospital Highlights Reels:** All 6 official Instagram Reel entries (`id`, `instagramUrl`, `coverImage`, `title`) are centralized in `HOSPITAL_HIGHLIGHTS_REELS` inside `src/data/siteData.js`, rendered by the reusable `ReelCard` and `HospitalHighlights` components. Cover images are saved locally at `public/images/reel-1.jpg` through `reel-6.jpg`. To add, remove, or replace a Reel, edit `HOSPITAL_HIGHLIGHTS_REELS` (and replace the matching image in `public/images/`).
3. **Medical Infrastructure Photos (Pages 6 & 8):** Replace `public/images/infra-xray.jpg`, `infra-sonography.jpg`, `infra-icu.jpg`, `infra-emergency.jpg`, and `infra-dialysis.jpg`.
4. **Hospital Email:** Add the hospital's official email to `HOSPITAL_INFO.email` in `src/data/siteData.js` to display a clickable `mailto:` link in the footer.
