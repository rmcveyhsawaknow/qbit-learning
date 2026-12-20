# Photon lab

Open **Lab** or press **L**. The film pauses and keeps the current time. The lab keeps its bench while you visit other panels. Reset starts a fresh bench. Refreshing the page also clears the bench, so export a report if you want to keep the result.

![Assembled optical table with two detector ports and six fitted modules](photon-lab.png)

## Build a one-qubit processor

This exercise models a catalog optical bench for a single photon. The plate angles represent ideal transformations. The drawing separates the two output paths for clarity. The hardware categories below are illustrative. This is a simulator, with no control link to real hardware.

| Station | Component class | Job |
| --- | --- | --- |
| Source | Heralded single-photon module, 810 nm signal, horizontal input polarization | Mark a trial with a timing signal |
| Prepare | Rotatable half-wave plate for 810 nm | Prepare a chosen real amplitude ratio from horizontal |
| Phase | Variable optical retarder with controller | Give the vertical component a relative phase |
| Read basis | 810 nm half-wave plate on a flip mount | Bypass for Z or insert at 22.5° for X |
| Route | Polarizing beam splitter | Map horizontal and vertical to detector ports 0 and 1 |
| Count | Two silicon single-photon counting modules, time tagger and computer | Register events coincident with the herald and process results |

Breadboards, mounts, optics and controllers are commercial lab supplies. A heralded source and timing electronics require specialist equipment. The simulation assumes ideal, lossless accepted trials. A real instrument would require optical safety supervision, compatible wavelengths and bandwidths, alignment, detector characterization, and checks for multiphoton events and accidental coincidences. The two-qubit example in Code needs a source of photon pairs and a second analyzer.

## Calibrate

With a horizontal input the first plate at angle α produces the column [cos(2α), sin(2α)]. A setting of 22.5° thus produces plus. The same plate orientation used for readout implements H up to a common phase. The retarder is aligned to horizontal and vertical.

For the H → P → H sequence, the probability at port 0 is (1 + cos(φ + δ)) / 2. Here φ is the requested phase and δ the remaining instrument offset. The example starts with a simulated +30° bias. Measure port 0 at 0°, 90° and 180° using independent 512-shot preparations per setting. With measured fractions p0, p90 and p180, use atan2(1 − 2 p90, p0 − p180) to estimate δ. Apply the suggested trim and repeat. The 1% criterion at the two dark ports is a teaching threshold for this discrete exercise.

## Program two jobs

1. **Interference**. Choose both readouts, 512 shots and phase 0°. Run again at 180° with the same seed. The two Z distributions agree. The X outcome reverses. Remove X and explain which information is lost.
2. **Sensor arm**. Use a 100 mm load position and 25 layers to reproduce the 5 mm example. The fitted angle γ sets the first plate to γ/4. This matches the first column of Ry(γ) for a horizontal input. Reverse the tilt and compare the X count and residual. Change the position to 50 mm and inspect the new fitted direction. Only real trial states are reconstructed from the two contrasts.
3. **Choose a print**. Restore the 100 mm position and fitted tilt. Compare 30 and 31 layers at a shortfall of 0.10 mm. Predict which one keeps the tip within 1.20 mm. The report checks the decision using unrounded classical results. No finite sample can qualify a real print for service.

## Reproduce a report

Export JSON for the component list, calibration shots, job settings, seed, exact odds, both requested count batches, and arm results where applicable. For a programmatic replay, use the library functions in this project.

```ts
import { stations } from '../src/lab/bench'
import { runJob, type Report } from '../src/lab/job'

function replay(record: Report) {
  const kit = stations.map((s, i) =>
    s.options.findIndex(part => part === record.components[i].part)
  )
  return runJob(kit, record.calibration.trim, record.job)
}
```

The optimizer uses exact probabilities for 370 basis circuits. Only the final readout is sampled. The direct reference solution, condensation, scale recovery, layer ranking and the optical simulator all run on a conventional computer. For this small arm the direct calculation is the practical option.
