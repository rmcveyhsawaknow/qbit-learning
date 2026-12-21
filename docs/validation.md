# Validation notes

## Independent beam checks

The baseline fixes two root coordinates, assembles eight elements and solves the remaining 16 coordinates directly. The hybrid calculation assembles its own system and eliminates 14 interior coordinates. Neither calls the closed-form tip calculation to obtain a displacement.

The tests use the following independent references with s = a/L.

- Second moment of area I = bh³ / 12
- Drop at the free tip = Fa²(3L − a) / (6EI)
- Slope there = Fa² / (2EI)
- Root stress magnitude = 6Fa / (bh²)
- Scaled stiffness = (EI/L³) [[12, −6], [−6, 4]]
- Scaled load = F [3s² − 2s³, s³ − s²]ᵀ

With the specified 5 mm part the computed I is 208.333333 mm⁴, the mass is 12.5 g and the peak nominal bending stress is 3 MPa. The tip load gives 2 mm and 0.03 rad. Moving that load to the halfway point gives 0.625 mm and 0.0075 rad. The zero-force check gives zero drop and zero stress and skips the fit.

The grid test takes the Cartesian product of all entries below.

| Quantity | Tested values |
|---|---|
| Load fraction | 0.25, 0.50, 0.75, 1 |
| Span in mm | 90, 100, 120 |
| Width in mm | 16, 20, 25 |
| Thickness in mm | 4, 5, 7 |
| Effective modulus in MPa | 1500, 2000, 3000 |
| Force in N | 0.01, 2.5, 4 |

Across 972 cases, the largest absolute deviations from the closed forms over **both** tip coordinates (w and L times slope) were 8.90 × 10⁻¹² mm for the direct route and 8.84 × 10⁻¹² mm or less for the hybrid route. The maximum relative reduced residual was below 1.27 × 10⁻¹³. These figures measure numerical agreement in an idealized model. They do not measure the accuracy of printed parts.

Reproduce the sweep with `npm test -- tests/grid.test.ts --reporter=verbose --silent=false`. Exact floating-point values may vary slightly. The tests enforce an absolute error below 10⁻⁵ mm and relative residual below 10⁻⁶ for the hybrid fit.

## Sign experiment

The Hadamard maps [a,b] to [a+b,a−b]/√2. For the plus and minus states, changing only the sign leaves the original squared magnitudes at ½ and ½ but changes the final zero probability from 1 to 0. A discarded halfway measurement removes the cross term. A common phase never changes the probabilities.

For the signed tip example, [2,±3]/√13 has Z odds of 4/13 and 9/13. After H the zero probability is (2±3)²/26. The two signs give 25/26 and 1/26. In the scaled default stiffness matrix the second row is proportional to [−6,4]. Acting on [2,3] it gives zero as required by a force without an applied tip moment. Acting on [2,−3] it gives −24 before the common factor. This numerical example checks the result independently of the search.

The optimizer uses two genuine simulated settings per trial. The reported 370 basis circuits are 2 × (128 + 2 + 55). Exact expectations are available from this classical state-vector simulator. Finite sampling applies only to the final readout after the fit. At 512 shots per setting that takes 1024 fresh preparations per seed. No physical measurement or load validation was done.

## Browser checks

The original six Playwright scenarios in `browser/film.spec.ts` passed in Chromium with software WebGL2. A controlled clock reached all 113 cues after one Play gesture. Re-seeking reproduced the checked instrument, label, caption and canvas attributes at 02:15, 05:30, 12:20, 13:00, 14:03, 15:10 and 16:00. The automated frame comparisons use state and markup. Selected frames were also inspected visually. Normal wall-clock playback was spot-checked.

Coverage included history and a restored concept fragment, both overlap jumps, speed and keyboard controls, state restoration after Explore, sampling, comparison, JSON download, reduced motion, high contrast, phone size, WebGL context loss and recovery, and the 2D fallback. Run `node browser/navigation.mjs` with the dev server on port 5173 for the additional keyboard focus, transcript, sign, resume, fullscreen and restart checks.

The standalone edition was tested with the network offline by loading the generated HTML in memory. Managed Chromium blocked direct file navigation and had no local English speech voice. Speech dispatch, cancellation, late voice arrival and overrun handling were tested using a speech test double. No claim is made about audio quality, physical mobile devices or physical quantum hardware.

## Learning and lab checks

The extended suite checks the recorded track, the guide, four live examples, and complete lab jobs on desktop and phone layouts. It verifies feedback after a wrong part, calibration offset and correction, missing-basis diagnostics, two signed probabilities and a downloaded JSON report. The 12:20 cue deliberately returns to the first phase experiment. Code follows that cue and can also load the sensor-arm audit into the assembled lab.

The WebKit touch check uses the iPhone 13 profile at a reduced pixel ratio. It checks a cold tap, uninterrupted playback through a caption change, voice switching, an explicit seek and reuse of the selected voice in a lesson. Separate tests exercise delayed decoding, fallback captions, a server without byte ranges and persistence across reloads. It then answers a quick check, fits six modules, corrects the retarder, runs a 31-layer job and verifies the thin-case drop. This does not exercise the Safari app or the speakers on physical iPhone hardware.
