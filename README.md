# Aimmers website (Next.js 14 + Tailwind + Framer Motion)

## Run it
```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What to edit first
- `lib/site.js`   phone, WhatsApp number, address, map, social links
- `lib/data.js`   courses, toppers, reviews, gallery, videos, results, info pages
- Photos: put files in `public/` and add `photo: "/file.jpg"` to a star, trending card or gallery item

## Demo dashboards
- Login: `/login`. Admin = `admin` / `admin123`. Students = `AIM001` / `pass1` ... `AIM008` / `pass8`
- Data is saved in the browser (localStorage), so it survives refresh. Admin > Students > "Reset demo data" restores the sample.
- Replace `components/dashboard/DemoProvider.js` with Supabase calls for the real build (tables: profiles, attendance, weekly_scores, homework_records, lectures).

## Theme
Black, lime (#D8F36A) and lavender (#B4A7F5) on a grey panel. Colours live in `tailwind.config.js` (ink, brand, sun, lav, mist).

## Maths and physics motion
- `PhysicsField`: floating symbols with drag, elastic bounce and pointer repulsion (hero)
- `WaveDivider`: two travelling sine waves added together
- `FormulaTicker`: scrolling formulas
- `Magnetic`: spring-pulled hero buttons
- `Physics.js`: atom (SVG orbits) and Newton's cradle (loader)
- Dashboards: spring-dropped bubbles, self-drawing curve, dot-matrix wave, bouncy bars

## Batches (admin and student dashboards)
Batches: Class 6, 7, 8, 9, 10, Class 11 Commerce, Class 12 Commerce, CA Foundation, CUET. Each has its own students, attendance, weekly scores and leaderboard, homework and lectures (demo data in `lib/seed.js`). Admin picks a batch at the top of every tab. A student sees only their own batch.

## Announcements and dark mode
- Admin > Announcements: post a notice for the **website** (bar at the top of every public page, optional link) or for the **student dashboard** (all batches or one batch). Switch a notice Live/Hidden or delete it.
- Demo note: notices are saved in the browser, so they show on the same computer. The real build stores them in Supabase so every visitor sees them.
- Dark/light switch in the header of the admin and student panels (remembered per browser). The public website has no dark mode.

## Gold medal video
Home page section `components/GoldMedal.js`. Video and poster are in `public/videos/` (gold-medal.mp4, gold-medal.jpg). Replace the files to change it.
