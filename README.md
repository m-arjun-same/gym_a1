# A1 Fitness — Fit & You rebuild (own code)

- **Reference:** https://fit-and-you.webflow.io/ (spec `~/workspace/fit-and-you-spec.md` + live probe addendum)
- **Theme:** A1 Fitness, ECIL Hyderabad — verified facts only (see `~/workspace/a1-fitness-theme.md`)
- **Build:** `index.html` + `assets/css/main.css` + `assets/js/main.js`; vendored GSAP 3.11.3, ScrollTrigger, SplitType 0.3.4, Swiper 9.4.1; self-hosted Antonio + Inter variable woff2; zero runtime CDN
- **Status:** built locally only — NOT pushed, no repo created (per task)

## Flags (buddy to confirm)

- **Class list** (TRX, fly-yoga, cycle, mind body, stretching, body shape, yoga, pilates, dance mix, massage, swimming, bath) is the reference's generic list — NOT verified as A1's actual classes.
- **All photos/videos are stock stand-ins**, NOT A1's own (A1 Instagram is login-walled). See `ASSETS.md`.
- **Bonus scatter translations** are the reference values at 1/10 scale — the full values would throw cards off-screen in this layout; rotations are exact.
- **About head** slides in from the left instead of the reference's +9.3em right move, so "BEST BENEFITS" never clips at the right edge (origin defect, not reproduced).
- **Marquee hover-pause** works (the origin's `pausd` typo bug is not reproduced).
- **Hero/about videos** are Mixkit stock clips, not A1 footage.
