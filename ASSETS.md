# A1 Fitness (gym_a1) — asset inventory

Updated 2026-11-28. **All photos are illustrative Pexels stock of Indian people training
in Indian gyms — NOT A1 Fitness's own photos** (A1's Instagram is login-walled; no verified
A1 photos were obtainable). Every photo slot was checked on a contact sheet before assignment.
No Western stock photos remain in the build. The hero is photo-only (no hero video):
two AI-GENERATED images made from buddy's SpaceAge reference (exact rebuild 2026-11-28),
checked visually before assignment. The about video is still the previous Mixkit stock (an Indian gym video
WAS found and downloaded for the full-bleed hero plan — Pexels 32115659, Gaurav Kumar
deadlifts — but the hero was rebuilt as a still studio hero per buddy's reference
image, so the video file was deleted, not shipped).

## Photos — hero (AI-generated from the SpaceAge reference, 2026-11-28)

| File | What it shows | Source |
|---|---|---|
| hero-athlete-exact.webp | 3D CGI character: Indian man in an armored red/white futuristic suit (shoulder pads, knee armor), dark studio, red rim light, facing left, full body (1120×2240, 1:2) | Generated from buddy's reference image; master in ~/workspace/gym_a1-hero-assets/ |
| hero-thumb-exact.webp | Indian man training with dumbbells, dark moody gym (1600×1600) | Generated from buddy's reference image; master in ~/workspace/gym_a1-hero-assets/ |

Previous hero images (Pexels 31849597 man in mint tank, 6456021 man with dumbbells) were
deleted 2026-11-28 when the hero was rebuilt exact as the reference.

## Photos (Pexels, free stock — verified on disk as valid JPEGs, 2026-11-28)

| File | Pexels photo | What it shows | Source URL |
|---|---|---|---|
| hero-athlete-exact.webp | generated | 3D character, Indian man in armored red/white futuristic suit, dark studio (1120×2240) | generated from SpaceAge reference |
| hero-thumb-exact.webp | generated | Indian man training with dumbbells, dark gym (1600×1600) | generated from SpaceAge reference |
| about-1.jpg | 23158705 | Indian man training with dumbbells at a rack | https://images.pexels.com/photos/23158705/pexels-photo-23158705.jpeg |
| about-2.jpg | 5929232 | Indian man standing with a barbell on his shoulders, head mid-frame (w=1600) | https://images.pexels.com/photos/5929232/pexels-photo-5929232.jpeg |
| about-poster.jpg | 6514823 | Indian man training with battle ropes | https://images.pexels.com/photos/6514823/pexels-photo-6514823.jpeg |
| num-1.jpg | 39214331 | Indian man doing a barbell squat | https://images.pexels.com/photos/39214331/pexels-photo-39214331.jpeg |
| num-2.jpg | 12250460 | Row of treadmills in an Indian gym | https://images.pexels.com/photos/12250460/pexels-photo-12250460.jpeg |
| location.jpg | 40371850 | Indian gym interior, leg machines | https://images.pexels.com/photos/40371850/pexels-photo-40371850.jpeg |
| bonus-1.jpg | 13534122 | Indian woman powerlifting in a gym | https://images.pexels.com/photos/13534122/pexels-photo-13534122.jpeg |
| bonus-2.jpg | 30165878 | Indian man sitting on a bench resting between sets, face in profile, head mid-frame (w=1200) | https://images.pexels.com/photos/30165878/pexels-photo-30165878.jpeg |
| bonus-3.jpg | 11661410 | Indian man with arms out in a gym, welcoming pose | https://images.pexels.com/photos/11661410/pexels-photo-11661410.jpeg |
| bonus-4.jpg | 40105324 | Indian woman training on a bench, orange top | https://images.pexels.com/photos/40105324/pexels-photo-40105324.jpeg |
| class-free-weights.jpg | 38537429 | Indian woman lifting dumbbells in a dim gym | https://images.pexels.com/photos/38537429/pexels-photo-38537429.jpeg |
| class-cable.jpg | 17559311 | Indian man in a yellow tank top doing cable rows | https://images.pexels.com/photos/17559311/pexels-photo-17559311.jpeg |
| class-squat-rack.jpg | 13106607 | Indian man doing a barbell squat, front view, head + body | https://images.pexels.com/photos/13106607/pexels-photo-13106607.jpeg |
| class-machines.jpg | 30672398 | Indian man training on a strength machine | https://images.pexels.com/photos/30672398/pexels-photo-30672398.jpeg |
| class-treadmill.jpg | 6550860 | Indian woman training on a cross trainer (cardio) | https://images.pexels.com/photos/6550860/pexels-photo-6550860.jpeg |
| class-personal-training.jpg | 6551439 | Trainer coaching a woman on a rowing machine | https://images.pexels.com/photos/6551439/pexels-photo-6551439.jpeg |
| class-plans.jpg | 32085164 | Indian man standing with dumbbells, front view, head + body | https://images.pexels.com/photos/32085164/pexels-photo-32085164.jpeg |
| class-goals.jpg | 5221029 | Indian man doing calisthenics in a Chandigarh gym | https://images.pexels.com/photos/5221029/pexels-photo-5221029.jpeg |

All Pexels URLs were fetched with `?auto=compress&cs=tinysrgb&w=1200` (w=1600 for hero-poster
and about-2). Removed 2026-11-28: the 12 old Western class photos (TRX, fly-yoga, cycle,
mind body, stretching, body shape, yoga, pilates, dance mix, massage, swimming, bath) and
the old about/num/location/bonus photos — deleted from the repo.
Polish swap 2026-11-28 (probe 13:19–13:21 IST): 5 photos replaced in place, same filenames —
about-2 (40371849, empty interior → 5929236, man with barbell), bonus-2
(14591523, portrait whose head the card frame cropped out → 3838705, landscape rest shot),
class-squat-rack (29259727, rear view + another gym's logo → 13106607, front squat),
class-plans (24244667, near-duplicate of the free-weights woman-with-dumbbells →
32085164, man with dumbbells). All 5 replacements visually checked on a contact sheet
before swapping. No photo file is used by two slots.

Fix round 2, 2026-11-28 (probe 13:27–13:30 IST): the headless crops were the FRAME
cropping the photo, not (only) the wrong file — `object-fit: cover` in a mismatched
frame cut heads off. Verified with PIL cover-crop simulation of every slot (frame
ratio + object-position + head-survives, all 9 sims visually checked): about-2
5929236 (man lunging, head at top edge of the 2.0:1 frame) → 5929232 (same man
standing with barbell, head 29–45% down, object-position center 30%); bonus-2
3838705 (Western man, head at the top edge) → 30165878 (Indian man on a bench,
face in profile, object-position center 15%). Squat-rack 13106607 KEPT — it was
already a front-facing squat with face visible; the thumb crop was the fault,
fixed with object-position (sticky center 10%, thumb center 15%). Global thumb rule center 12%,
personal-training thumb center top, bonus-card imgs center 15%, about-video
center 20%. Alt texts re-audited against the actual photos (18 imgs): fixed
bonus-2, about-2, and class-goals ("Man doing calisthenics training between
treadmills"); squat-rack alt was already correct. Removed: 5929236, 3838705.

## Videos (Mixkit, free stock, no watermark — KEPT, no Indian replacement found)

| File | What it shows | Source URL |
|---|---|---|
| about.mp4 (720p, 1.7 MB) | Woman doing squats at the gym | https://assets.mixkit.co/videos/52116/52116-720.mp4 |

Poster for the about video is an Indian photo (about-poster above). Removed
2026-11-28: hero.mp4 (Mixkit) + hero-poster.jpg (Pexels 31783554) — the hero is
photo-only now; the downloaded Pexels deadlift video (32115659) was also deleted,
unused after the studio-hero change of direction.

## Fonts (self-hosted, Google Fonts source files)

- `assets/fonts/poppins-400.woff2` — Poppins 400, Google Fonts
- `assets/fonts/poppins-500.woff2` — Poppins 500, Google Fonts
- `assets/fonts/poppins-600.woff2` — Poppins 600, Google Fonts
- `assets/fonts/poppins-700.woff2` — Poppins 700, Google Fonts
- `assets/fonts/poppins-800.woff2` — Poppins 800, Google Fonts
- Removed 2026-11-28: `antonio-var.woff2`, `inter-var.woff2`, `oswald-var.woff2`, `barlow-400.woff2`, `barlow-500.woff2`, `barlow-600.woff2` (deleted from the repo)

## Vendored libraries (all local, zero runtime CDN)

Copied from the reference mirror's own downloaded copies (`~/workspace/fit-and-you-mirror/js/` + `css/`):

- `assets/vendor/gsap.min.js` — GSAP 3.11.3
- `assets/vendor/ScrollTrigger.min.js` — GSAP 3.11.3
- `assets/vendor/SplitType.js` — SplitType 0.3.4 (UMD)
- `assets/vendor/swiper-bundle.min.js` — Swiper 9.4.1
- `assets/css/swiper-bundle.min.css` — Swiper 9.4.1

## Logo

No logo image invented. The "A1" mark is typographic (Poppins 700, orange) in the header, plus an inline-SVG data-URI favicon.
