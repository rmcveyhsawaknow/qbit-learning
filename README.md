# From Qubit to Part

Learn quantum computing for free with a 16-minute interactive film, seven simulations, examples from 32 industries and a virtual photon lab.

[**Welcome page**](https://rmcveyhsawaknow.github.io/qbit-learning/) · [Play the film](https://rmcveyhsawaknow.github.io/qbit-learning/learn/) · [Use cases](https://rmcveyhsawaknow.github.io/qbit-learning/learn/#track=use-case) · [Industry examples](https://rmcveyhsawaknow.github.io/qbit-learning/#industries) · [Photon lab](https://rmcveyhsawaknow.github.io/qbit-learning/learn/#t=730&view=lab) · [Download](https://rmcveyhsawaknow.github.io/qbit-learning/from-qubit-to-part.html)

How can two experiments look like coin tosses and then give opposite answers after the same final move? Start with a switch, learn how quantum interference works and use the idea to design a 3D-printed sensor arm.

Start with [a 36-second introduction](https://rmcveyhsawaknow.github.io/qbit-learning/learn/#track=foundation&lesson=basics) or [find your industry](https://rmcveyhsawaknow.github.io/qbit-learning/#industries). Select a lesson and press **Play**. In the [16-minute film](https://rmcveyhsawaknow.github.io/qbit-learning/learn/), stop at any chapter to predict an outcome and get feedback. In the photon lab you can assemble a virtual experiment, calibrate the instruments and run a job. Everything runs on your phone or computer. You need no account or quantum hardware.

## Pick a learning track

Use **Learning tracks** under the title or press **T**. The film pauses while you look around. Close the chooser to return to your previous scene.

- **Foundation** offers a short introduction to a qubit and the original 16-minute film.
- **Explore a use case** has seven narrated simulations. Schedule two jobs, estimate an expected loss, find the lowest energy of a two-site model, align a sensor, compare two photon sources, check a sensor arm or plan a print allowance.
- **Where will quantum fit in my industry?** covers 32 fields. Search for a field or a problem like “scanner” or “loan”. Each industry has its own narrated introduction and closing comparison around a shared experiment. The scenarios are teaching examples. They make no claims about a specific organization or hardware advantage.

Pick a lesson to start. Drag its input to pause and experiment, then press Play to return to the guided example. Open the transcript to jump between scenes. A quick check gives feedback and saves completion in this browser. Compatible lessons can send the current phase, layer count or load position to the photon lab.

To share a particular lesson, copy the address from the browser while it is open. A direct link such as `#track=industry&lesson=health` opens paused. Use `#track=all` to open the chooser. See [how to add an example](docs/tracks.md).

## Usage and feedback

Find **[Help](https://rmcveyhsawaknow.github.io/qbit-learning/#help)**, **Q&A** and **Stats** on the welcome page and its menu, below the film, in the Index, in learning tracks and in the photon lab. Opening these resources pauses playback. The in-app Q&A link fills in the lesson and timestamp or lab name for your issue.

[Public usage statistics](https://rmcveyhsawaknow.github.io/qbit-learning/#usage) count welcome page loads, lesson loads and clicks on the offline download automatically. Count API receives your IP address and browser headers. Choose **Opt out** on the page or in the app to stop future counting across both on this browser. You can still read the totals. Local and offline copies never contribute. [How it works](docs/site.md#public-statistics) covers privacy settings and limitations.

Have a question, suggestion or correction? Follow the [quick feedback guide](https://rmcveyhsawaknow.github.io/qbit-learning/#feedback), check [existing issues](https://github.com/rmcveyhsawaknow/qbit-learning/issues) and [open the feedback form](https://github.com/rmcveyhsawaknow/qbit-learning/issues/new?template=feedback.yml). A lesson name, timestamp and brief description help us follow along. GitHub issues are public. Remove private details before submitting.

## Collaborate and reuse

Contributions are welcome. Start with an issue or fork the project, make a focused change on a branch, run the [checks](#check-and-build) and open a pull request to `main`. Include what changed and how you checked it. For visual work, a phone screenshot helps. Ask `@rmcveyhsawaknow` to review your pull request. The [review policy](docs/maintenance.md) gives only the owner a bypass when merging through a pull request.

The original project files are available under the [MIT License](LICENSE). You can use, modify, share and sell copies while retaining the copyright and permission notices. Dependencies, fonts, icons and marks keep their own terms. See [third-party notices](public/THIRD-PARTY-NOTICES.txt), [site credits](docs/site.md#artwork-and-credits) and [narration credits](docs/audio.md).

## Single-file edition

For the downloadable edition, save `from-qubit-to-part.html` and open it in a modern browser. No network connection is needed. If your browser restricts local files, use the local server below. The archive also includes [the transcript and scene directions](docs/transcript.md) and [English WebVTT captions](docs/english.vtt).

To regenerate the HTML from source after installing dependencies, run `npm run standalone`. The result is in `offline/`. Run `npm run offline-test` to load that payload into an offline Chromium page and check playback, math and the result. The browser test supplies the document in memory so it works where file navigation is disabled.

## Run

If you just want to learn, [open the lesson](https://rmcveyhsawaknow.github.io/qbit-learning/learn/). To work with the source on your computer, install [Node.js 24](https://nodejs.org/en/download) with npm. [Download the ZIP](https://github.com/rmcveyhsawaknow/qbit-learning/archive/refs/heads/main.zip), unzip it and open a terminal in the folder that contains `package.json`.

Run these lines one at a time. The first downloads the tools. The second starts a local web server.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Visit [http://127.0.0.1:5173/](http://127.0.0.1:5173/) and press Play. Leave the terminal open while learning. Press **Ctrl+C** in the terminal when you want to stop.

The app works offline with the local server running. Choose **Calm female** (default), **Calm male**, **System voice** or **Captions only** beside the speaker or at the top of Learning tracks or the photon lab. One setting controls the film and every narrated lesson. The browser remembers your choice on this device when local storage is available. Press **M** in the film to mute or restore your last voice. Press **R** to hear the current beat again.

Both calm voices are bundled recordings. System voice uses a local English voice if available. Captions stay visible when speech is unavailable, at 4× and for system speech above 1.5×. See [audio production and Safari checks](docs/audio.md). Browser speech and fullscreen support vary. WebGL2 loss switches the diagrams to SVG and text until restoration.

- Space plays or pauses. Left and right seek ten seconds. Brackets change chapters. R repeats a beat. Press / for the transcript, ? for all shortcuts and Escape to close an inspector.
- Story, Math and Code keep the same time. Code extracts marked regions from the actual TypeScript using Vite raw imports. Explore freezes a separate copy of the experiment. Drag the model to orbit. Return to film discards the copy and resumes. A local resume offer is independent of a deep link.
- Try `/#t=320&concept=interference`, then `/#t=730&concept=interference`. In Index → Overlap choose Relative phase and Measurement. They meet at 05:20–05:45 and 12:10–12:35. Each interval includes its start and excludes its end.
- At 15:10 open Explore. Choose a point in the sweep, pin a baseline, change a dimension or force, enter your own measurement and export JSON. A blank entry means unmeasured. Relative measurement difference is (measured − predicted) / predicted when the prediction is nonzero.

## Holiday page

The [public welcome page](https://rmcveyhsawaknow.github.io/qbit-learning/) includes the walkthrough, practical examples, source instructions and a one-file download. Pull requests run checks without publishing. After a merge to `main`, [GitHub Actions](https://github.com/rmcveyhsawaknow/qbit-learning/actions/workflows/pages.yml) tests, publishes and verifies the site automatically. See the [release guide](docs/site.md) for local builds and retries.

## Check and build

```sh
npm run check
npm test
npm run build
npm run e2e
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock
```

Playwright rebuilds and starts a private preview on port 4173, then stops it. Leave that port free for tests. The preview ignores stale Vite lock records left by terminated test workers. Strict port selection prevents collisions with a running server. It uses `CHROMIUM_PATH`, system Chromium at `/usr/bin/chromium`, or Playwright's Chromium. If needed, install the latter once with `npx playwright install chromium`. The tests include a controlled-clock traversal, real-time transport, WebGL2 and context recovery, phone layouts and forced 2D fallback. A speech test double checks cancellation and timing separately from speech quality.

For an optional second browser check, install Playwright WebKit with its host dependencies (for example, `npx playwright install --with-deps webkit` on supported Linux systems). Start the dev server on port 5173, then run `node browser/webkit.mjs`. It uses an emulated iPhone viewport and touch controls. Run browser suites separately on limited CPU resources.

See [Validation notes](docs/validation.md) for the 972-case parameter sweep, reference equations and the independent sign check.

## Reproduce the engineering decision

Assume a homogeneous, solid rectangular polymer span with a perfect root clamp. Default length is 100 mm, width 20 mm, vertical thickness 5 mm, effective Young's modulus 2000 MPa (N/mm²), density 0.00125 g/mm³ and static downward load 2.5 N at the tip. Positive w is down, slope is dw/dx in radians and positive stress is tension on the top. The 1D small-deflection Euler–Bernoulli model excludes mass and stiffness of both attachments, self-weight and local contact, fastener and fillet effects.

The classical route assembles eight equal elements and solves the 16 free coordinates by Cholesky factorization. Hermite polynomials interpolate both displacement and slope. Visual magnification applies to deflection and clearance together. Stress always uses the physical dimensions and moment. Geometry warnings at w/L > 0.05 or L/h < 16 are screening heuristics.

The second route independently condenses the assembled system onto [tip drop, span × tip slope]. The circuit uses complex amplitudes with wire zero on the left. Each real trial direction comes through two fresh Ry circuits, one read directly in Z and one read through H. The two expectations determine a direction up to a global sign. A classical matrix product supplies the sine-squared alignment loss. The search uses 128 uniform trials, two initial interior evaluations and 55 golden-section updates, or 370 basis circuits. A scalar least-squares fit restores millimeters before classical back-substitution. Finite shots affect only a separate final readout. Zero force skips the fit.

This is a teaching adaptation of the VQLS objective. It uses a conventional computer and reconstructs a two-entry real vector. It has no demonstrated advantage over the direct solve. Classical reduction and reconstruction, state preparation, repeated measurements, conditioning and hardware noise all matter.

| Layers | Nominal h (mm) | Mass (g) | Nominal tip drop (mm) | At 0.10 mm thin (mm) |
| --- | ---: | ---: | ---: | ---: |
| 29 | 5.8 | 14.5 | 1.281315 | 1.349943 |
| 30 | 6.0 | 15.0 | 1.157407 | 1.217262 |
| 31 | 6.2 | 15.5 | 1.048975 | 1.101414 |

Print flat along build Z at 0.20 mm per layer. Ranking uses unrounded drops across 20–35 layers. Thirty passes the nominal 1.20 mm target. **Choose 31 layers** to pass the specified shortfall too. This scenario gives no reliability bound or load rating. Bead direction, interlayer bonding, infill, creep, temperature, material variability and fixture compliance can change the result. Print a same-process, same-orientation test coupon. Measure its dimensions, fixture it, apply a known load, measure the tip displacement and compare it to the model.

## Extend the film

- Add a chapter in `src/lesson/script.ts` with a stable ID, question, reference key and ordered absolute-second cues. A cue has a camera/scene name, caption and optional reference override. The next cue sets its exclusive end. Update the boundary test and total duration for any runtime change. Put deterministic keyframes in `src/lesson/state.ts`. The view uses one perspective camera, a shared renderer and projected labels.
- Add a concept in `src/lesson/manifest.ts` with ID, lane, aliases, definition, prerequisite IDs and individual half-open spans. Keep gaps separate. The index derives links, intersection lists and highlights from these data. For a new code topic add matching `// @show name` and `// @end` markers, a Source key, live values and a derivation in `src/view/inspector.ts`.
- `src/math` has no dependency on the renderer. Run unit and browser tests after changing the film. To regenerate the caption and stage-direction files run `npm run transcript`.

## Further reading

- IBM Quantum Learning, [single-qubit states and superposition](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-states), [quantum operations and interference](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-operations), [Bloch sphere visualization](https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.visualization.plot_bloch_multivector) and [running circuits with primitives](https://quantum.cloud.ibm.com/docs/en/guides/get-started-with-primitives).
- Bravo-Prieto et al., [Variational Quantum Linear Solver](https://arxiv.org/abs/1909.05820).
- TU Delft, [Euler–Bernoulli beam elements](https://teachbooks.tudelft.nl/computational-modelling/structural_linear/euler_bernouilli.html). NGSolve, [Static condensation](https://docu.ngsolve.org/latest/i-tutorials/unit-1.4-staticcond/staticcond.html). MIT OpenCourseWare, [Beam deflection](https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec20/).
- Fang et al., including NIST researchers Seppala and Migler, [Estimations of the effective Young’s modulus of specimens prepared by fused filament fabrication](https://doi.org/10.1016/j.addma.2021.101983). The lesson uses illustrative material inputs.
- Three.js, [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html).

## Chapter guide

Open **Guide** (G) to pause at the current chapter. Enable **Pause for a check after each chapter** and continue watching for guided playback. The default film continues without stopping. A Quick check shortcut appears during the last beat of each chapter. Each question has feedback, a linked Explore experiment, a replay and a skip. Review all checks to revisit one or reset progress. Answers and the pause preference stay in browser storage when available. Add a record under the same chapter ID in `src/lesson/guide.ts` when extending the lesson.

## Practical code

In **Code**, open the practical example above the live source. Change the use case, phase error, source type, load position, shot budget or thickness allowance. The example pauses the film and keeps its inputs separate. The displayed functions are extracted directly from `src/math/applications.ts`. The optical leakage limit (1%) and sampling comparison limit (0.05 mm) are classroom exercises. Real instruments require uncertainty estimates and calibration.

## Capstone

Open **Lab** (L) from the header, the end of the film, or a Code example. Assemble a simulated optical processor, calibrate it with three reference settings, then run a phase or sensor-arm job. Compare Z with X, reverse the tilt and check a printable design. The JSON report records the components, seed, settings, ideal and sampled results. The lab is an ideal one-qubit teaching instrument with specialist optical components. It does not control hardware. See [Photon lab instructions and reproducible examples](docs/photon-lab.md).

For a Codex environment with HTTP preview port 3000 enabled, run `npm ci`, then `npm run build`, then `python3 -m http.server 3000 --bind 0.0.0.0 --directory dist`. Follow the environment's authenticated preview link. Only the build directory is served. Rebuild and refresh after changing source.
