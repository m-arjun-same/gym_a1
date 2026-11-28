# A1 Fitness (gym_a1) — asset inventory

Updated 2026-11-28. **All photos are illustrative Pexels stock of Indian people training
in Indian gyms — NOT A1 Fitness's own photos** (A1's Instagram is login-walled; no verified
A1 photos were obtainable). Every photo slot was checked on a contact sheet before assignment.
No Western stock photos remain in the build. Videos are the previous Mixkit stock (no free
Indian gym video with a downloadable file could be obtained — Pexels video pages 403'd);
their posters are Indian photos now.

## Photos (Pexels, free stock — verified on disk as valid JPEGs, 2026-11-28)

| File | Pexels photo | What it shows | Source URL |
|---|---|---|---|
| hero-poster.jpg | 31783554 | Indian man doing a dumbbell shoulder press, smiling (w=1600) | https://images.pexels.com/photos/31783554/pexels-photo-31783554.jpeg |
| about-1.jpg | 23158705 | Indian man training with dumbbells at a rack | https://images.pexels.com/photos/23158705/pexels-photo-23158705.jpeg |
| about-2.jpg | 40371849 | Wide Indian gym interior, modern machines (w=1600) | https://images.pexels.com/photos/40371849/pexels-photo-40371849.jpeg |
| about-poster.jpg | 6514823 | Indian man training with battle ropes | https://images.pexels.com/photos/6514823/pexels-photo-6514823.jpeg |
| cta-bg.jpg | 40371847 | Indian gym interior, strength machines | https://images.pexels.com/photos/40371847/pexels-photo-40371847.jpeg |
| cta-photo.jpg | 40021606 | Indian woman deadlifting, orange top | https://images.pexels.com/photos/40021606/pexels-photo-40021606.jpeg |
| num-1.jpg | 39214331 | Indian man doing a barbell squat | https://images.pexels.com/photos/39214331/pexels-photo-39214331.jpeg |
| num-2.jpg | 12250460 | Row of treadmills in an Indian gym | https://images.pexels.com/photos/12250460/pexels-photo-12250460.jpeg |
| location.jpg | 40371850 | Indian gym interior, leg machines | https://images.pexels.com/photos/40371850/pexels-photo-40371850.jpeg |
| bonus-1.jpg | 13534122 | Indian woman powerlifting in a gym | https://images.pexels.com/photos/13534122/pexels-photo-13534122.jpeg |
| bonus-2.jpg | 14591523 | Indian man resting on a bench, towel, smiling | https://images.pexels.com/photos/14591523/pexels-photo-14591523.jpeg |
| bonus-3.jpg | 11661410 | Indian man with arms out in a gym, welcoming pose | https://images.pexels.com/photos/11661410/pexels-photo-11661410.jpeg |
| bonus-4.jpg | 40105324 | Indian woman training on a bench, orange top | https://images.pexels.com/photos/40105324/pexels-photo-40105324.jpeg |
| class-free-weights.jpg | 38537429 | Indian woman lifting dumbbells in a dim gym | https://images.pexels.com/photos/38537429/pexels-photo-38537429.jpeg |
| class-cable.jpg | 17559311 | Indian man in a yellow tank top doing cable rows | https://images.pexels.com/photos/17559311/pexels-photo-17559311.jpeg |
| class-squat-rack.jpg | 29259727 | Indian woman doing barbell squats at the rack | https://images.pexels.com/photos/29259727/pexels-photo-29259727.jpeg |
| class-machines.jpg | 30672398 | Indian man training on a strength machine | https://images.pexels.com/photos/30672398/pexels-photo-30672398.jpeg |
| class-treadmill.jpg | 6550860 | Indian woman training on a cross trainer (cardio) | https://images.pexels.com/photos/6550860/pexels-photo-6550860.jpeg |
| class-personal-training.jpg | 6551439 | Trainer coaching a woman on a rowing machine | https://images.pexels.com/photos/6551439/pexels-photo-6551439.jpeg |
| class-plans.jpg | 24244667 | Indian woman training with dumbbells, focused | https://images.pexels.com/photos/24244667/pexels-photo-24244667.jpeg |
| class-goals.jpg | 5221029 | Indian man doing calisthenics in a Chandigarh gym | https://images.pexels.com/photos/5221029/pexels-photo-5221029.jpeg |

All Pexels URLs were fetched with `?auto=compress&cs=tinysrgb&w=1200` (w=1600 for hero-poster
and about-2). Removed 2026-11-28: the 12 old Western class photos (TRX, fly-yoga, cycle,
mind body, stretching, body shape, yoga, pilates, dance mix, massage, swimming, bath) and
the old about/cta/num/location/bonus photos — deleted from the repo.

## Videos (Mixkit, free stock, no watermark — KEPT, no Indian replacement found)

| File | What it shows | Source URL |
|---|---|---|
| hero.mp4 (720p, 4.1 MB) | Athlete lifting weights in a crossfit gym | https://assets.mixkit.co/videos/40245/40245-720.mp4 |
| about.mp4 (720p, 1.7 MB) | Woman doing squats at the gym | https://assets.mixkit.co/videos/52116/52116-720.mp4 |

Posters for both videos are now Indian photos (hero-poster, about-poster above).

## Fonts (self-hosted, Google Fonts source files)

- `assets/fonts/oswald-var.woff2` — Oswald variable font (weight 500–700), Google Fonts
- `assets/fonts/barlow-400.woff2` — Barlow 400, Google Fonts
- `assets/fonts/barlow-500.woff2` — Barlow 500, Google Fonts
- `assets/fonts/barlow-600.woff2` — Barlow 600, Google Fonts
- Removed 2026-11-28: `antonio-var.woff2`, `inter-var.woff2` (deleted from the repo)

## Vendored libraries (all local, zero runtime CDN)

Copied from the reference mirror's own downloaded copies (`~/workspace/fit-and-you-mirror/js/` + `css/`):

- `assets/vendor/gsap.min.js` — GSAP 3.11.3
- `assets/vendor/ScrollTrigger.min.js` — GSAP 3.11.3
- `assets/vendor/SplitType.js` — SplitType 0.3.4 (UMD)
- `assets/vendor/swiper-bundle.min.js` — Swiper 9.4.1
- `assets/css/swiper-bundle.min.css` — Swiper 9.4.1

## Logo

No logo image invented. The "A1" mark is typographic (Oswald 700, orange) in the header/footer, plus an inline-SVG data-URI favicon.
