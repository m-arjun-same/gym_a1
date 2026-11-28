# A1 Fitness — Fit & You rebuild (own code)

- **Reference:** https://fit-and-you.webflow.io/ (spec `~/workspace/fit-and-you-spec.md` + live probe addendum)
- **Theme:** A1 Fitness, ECIL Hyderabad — verified facts only (see `~/workspace/a1-fitness-theme.md`)
- **Build:** `index.html` + `assets/css/main.css` + `assets/js/main.js`; vendored GSAP 3.11.3, ScrollTrigger, SplitType 0.3.4, Swiper 9.4.1; self-hosted Poppins 400/500/600/700/800 woff2; zero runtime CDN
- **Status:** live at https://m-arjun-same.github.io/gym_a1/ (repo m-arjun-same/gym_a1)
- **Mobile:** hamburger menu ≤768px, fully stacked 390px layout — see "Mobile" in the change log below

## Flags (buddy to confirm)

- **Class list** (Free Weights, Cable Training, Squat Rack Training, Machine Strength, Treadmill Cardio, Personal Training, Personalized Workout Plans, Weight Loss & Muscle Gain) is grounded in the gym's own Instagram posts (dumbbells, benches, cable machines, squat racks, treadmills, personal training / personalized plans) — NOT confirmed by the gym directly. No durations printed (none verified). Membership mapping (floor work = all plans; plans = 3 months+; trainer-led = 6 months+) follows the plan includes.
- **All photos are Indian-gym Pexels stock**, NOT A1's own (A1 Instagram is login-walled). See `ASSETS.md`. Videos are still Mixkit stock — no free Indian gym video with a downloadable file could be obtained.
- **Bonus scatter translations** are the reference values at 1/10 scale — the full values would throw cards off-screen in this layout; rotations are exact.
- **About head** slides in from the left instead of the reference's +9.3em right move, so "BEST BENEFITS" never clips at the right edge (origin defect, not reproduced).
- **Marquee hover-pause** works (the origin's `pausd` typo bug is not reproduced).
- **Hero** is a photo-only studio hero exact as buddy's SpaceAge reference — AI-generated 3D character of an Indian man in an armored red/white futuristic suit (portrait) + generated dumbbell thumbnail; headline "A1 FITNESS" with tagline "WHERE CHAMPIONS TRAIN." — no hero video. The about video is still a Mixkit stock clip, not A1 footage.
