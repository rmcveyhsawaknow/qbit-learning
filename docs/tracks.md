# Learning tracks

## What the learner sees

The original film remains the default. The track selector pauses it and lends the single WebGL canvas to a short lesson when it needs the switch, qubit or beam. SVG diagrams illustrate the other examples. Close the selector to restore the original workbench, including the camera and any open experiment. The short lessons support a transcript, a variable playback rate, step-by-step navigation, captions, live TypeScript, a prediction check and a practical comparison.

A topic contains five recorded cues. Each industry wraps a topic with two additional cues describing the decision and the evaluation criterion. The examples deliberately reuse a small set of experiments. For instance, a scanner, a pump and an accelerator can all be modeled as a single shared resource. They have different real-world constraints. A saved check means the learner answered that example correctly. It is local to the browser and is independent of the full film's chapter checks.

## Model checks

| Question | Simulated method | Classical comparison |
| --- | --- | --- |
| Can two jobs avoid a clash? | Prepare two equal superpositions. Apply a phase to 01 and 10, then rotate both qubits around X by π/4. | Check four strings. The ideal probability of separation is (1 + sin φ) / 2. At φ = π/2 only the two valid strings remain. |
| How much loss should we expect? | Prepare a one probability of p with a rotation by 2 arcsin √p. Sample fresh copies using a fixed seed. | Multiply the supplied probability by the cost. The exercise illustrates sampling only. It does not run amplitude estimation. |
| Which state has the lowest energy? | Use an angle θ to prepare real weights cos(θ/2) and sin(θ/2). Measure the Z and X contrasts using separate preparations. | The two-site Hamiltonian Z − X has minimum eigenvalue −√2. The trial energy cos θ − sin θ reaches it at 135°. |
| What can optics or a mechanical model tell us? | Run the same interference, source, beam and allowance functions used by the film. | Compare against exact probabilities, direct displacement or classical thickness checks. |

The two-job circuit illustrates the cost and mixing layers in Farhi, Goldstone and Gutmann, [A Quantum Approximate Optimization Algorithm](https://arxiv.org/abs/1411.4028). The two-site calculation illustrates the variational principle described in Peruzzo et al., [A variational eigenvalue solver on a photonic quantum processor](https://doi.org/10.1038/ncomms5213). Both are small teaching adaptations. No hardware or industrial data are used.

## Add an industry

1. Choose a stable ID and a matching experiment from `src/tracks/catalog.ts`. Write two short sentences in `src/tracks/script.json` under the new ID. The first sets out the problem. The second names the classical comparison and one missing constraint.
2. Add the matching sector entry with its name, example, topic and search terms. For expected loss, supply an illustrative probability in percent and cost. For scheduling, add a job label in `experiments.ts`.
3. Follow the [audio instructions](audio.md) to generate both recordings and their shared offsets. The player converts those recording offsets to a contiguous lesson timeline. Each cue starts at its left boundary.
4. Choose a Lucide icon in `scripts/industries.mjs` for the [holiday directory](site.md). The build uses the first recorded line as the description and links the card directly to the lesson. Update the documented sector count and coverage test. Run `npm test`, `npm run e2e`, `npm run site:build` and `npm run site:test`. Check the opening, both audio transitions, the live control and the last frame at phone width.

For a new experiment, add a typed lesson with five cue strings, a pure calculation with source markers, an animation and input mapping in `experiments.ts`, and a numerical reference test. The "Running TypeScript" disclosure uses the same source extractor as the full film.
