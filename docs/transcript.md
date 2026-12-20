# From Qubit to Part

English transcript and stage directions · 16 minutes

## 00:00 · The switch and the puzzle

Can the same last move tell two coin tosses apart?

*Frame the switch, Bloch sphere and signed wave sums.*

**00:00** This switch can be off or on. Flip it, and you know what the little window will say.

*Reveal independent batches in order. Keep exact odds beside the shot counts.*

**00:08** Now watch two runs of this quantum experiment. Both look like a coin toss.

**00:14** I’m going to give each one exactly the same final move.

**00:20** Watch the first. Now predict the second.

**00:25** One always lands on zero. The other always lands on one. What did the first count miss?

*Frame the free span, point load, dashed unloaded outline, limit and displacement ruler.*

**00:34** That hidden difference will help us design a little arm. Can it carry a sensor above this line?

*Frame the switch, Bloch sphere and signed wave sums.*

**00:42** Let’s start with the switch.

## 00:45 · A bit has two values

What comes back after two flips?

*Set the switch and update its lamp and Boolean readout.*

**00:45** Zero means off. One means on. That one little choice is a bit.

**00:52** Call off false and on true. These are the two Boolean values.

**00:59** What if we ask for the opposite? The operation called NOT flips the light.

**01:06** Do it twice and we’re back where we started. We can undo this move.

*Highlight the definite two-bit pattern in the register.*

**01:13** Give the first switch a friend. This little store, called a register, now holds two bits.

**01:20** Count the patterns. Zero zero, zero one, one zero, one one. Just one is stored at a time.

**01:30** Cover a switch set by a coin toss. We might be unsure, but it already has a value.

## 01:40 · Meet a qubit

Where will the needle point after a readout?

*Project the state and poles. Follow the preparation and Z probabilities.*

**01:40** Lift zero to the top and put one at the bottom. Keep those two possible answers.

**01:48** We’re going to prepare a quantum bit, or qubit. Start at the top every time.

**01:56** Turn this arrow sideways. Its direction describes the state, the recipe for predicting what a test will say.

**02:05** This map of one qubit is the Bloch sphere. Nothing is physically spinning inside it.

**02:13** Which answer will we see? Measure once. The state jumps to the pole for the answer we got.

*Cut to the two-level circuit schematic, control pulse and readout.*

**02:22** One way to build a qubit uses a cold superconducting circuit. We choose two of its energy levels.

**02:31** A microwave pulse changes the state. A separate readout signal helps tell the two levels apart.

## 02:40 · A ket and a superposition

How can a tilted arrow predict three zeros in four tries?

*Project the state and poles. Follow the preparation and Z probabilities.*

**02:40** Put a bar and a pointed bracket around the zero. Read this as ket zero. It names a state.

**02:49** Write it as a column. One in the top slot, zero below. Ket one reverses the slots.

**02:57** Together these two columns are a basis, our reference directions. We call this choice the Z basis.

**03:05** Ket psi names our state. Multiply the first column by alpha, the second by beta, and add.

**03:14** Those two weights are amplitudes. A coherent combination with both present is a superposition in this basis.

**03:23** How likely is zero? Square the length of alpha. This is the Born rule. Theta measures the turn from north.

**03:31** At sixty degrees, alpha is half the square root of three. Squaring gives three quarters.

**03:38** Beta squared supplies the last quarter. The probabilities total one. That’s normalization.

## 03:45 · The missing information

Do matching counts mean matching states?

*Reveal independent batches in order. Keep exact odds beside the shot counts.*

**03:45** Try three recipes. First, let a hidden fair coin pick the starting pole for each copy.

**03:53** Next, prepare a sideways arrow pointing right. Then try one pointing the other way.

**04:02** We call the two pure states plus and minus. Measure fresh copies from each recipe in Z.

**04:10** The counts wander around half. They can’t tell the three recipes apart.

**04:18** The random mixture averages to the center. The other two arrows reach the surface. What keeps them distinct?

*Trace both contributions, the signed sum and the squared length for each output.*

**04:27** Zoom in on the weights. A complex number is an arrow with a real and an imaginary coordinate.

**04:36** Turn the second weight. Its angle relative to the first is the phase, called phi. The lengths stay put.

**04:45** Half a turn changes a plus to a minus. Turning both together changes only the global phase, invisible to measurement.

**04:54** To see a relative turn, we need the two arrows to meet.

## 05:00 · Interference

What does a final Hadamard reveal?

*Trace both contributions, the signed sum and the squared length for each output.*

**05:00** Start from zero. The box marked H is a Hadamard gate. It splits the weight equally.

**05:08** The phase gate, P, turns just the second amplitude. Freeze before the last H.

**05:15** In Z we still expect half of each.

**05:20** Now let H bring two little arrows together for each answer. Follow the first path, then the second.

**05:28** For zero we add. For one we reverse the second arrow and add. That’s subtraction.

**05:37** Measure each sum from tail to tip. Square that length. Together they give our two probabilities.

**05:45** At zero phase the top arrows join perfectly. Constructive interference. Below, destructive interference cancels them.

**05:55** Turn through a quarter circle. The sums are equally long. At half a turn the winning answer swaps.

**06:05** There’s our puzzle. Plus lands on zero. Minus lands on one. The first count missed the relative sign.

**06:14** Now measure in Z halfway through and discard the answer. This destroys the fixed phase relation, or coherence.

**06:22** The two paths no longer combine. Half and half returns, whatever turn we choose.

## 06:30 · From a gate to code

Can the same gate undo itself?

*Link the gate rail to the state column and the executed matrix operation.*

**06:30** A gate is a rule for changing the column. Lay out the Hadamard rule as a square table, a matrix.

**06:39** Multiply across the first row and down the column. Add the products. Do that again for the second row.

**06:48** Starting with zero, each row gives one divided by the square root of two. We made plus.

**06:56** Here’s the TypeScript doing that work. Each pair stores the real and imaginary parts of a number.

**07:05** Apply H again. The first sum makes one. The second cancels. Watch the arrow return north.

**07:13** Ideal gates are reversible. H undoes itself. An ordinary measurement generally can’t be undone.

**07:21** H before readout tests the X basis. Plus, a superposition in Z, is definite in X.

**07:28** Each fresh try is a shot. A finite count can differ from the exact odds.

## 07:35 · Two qubits

Is matching in one basis enough to show entanglement?

*Show the joint circuit and compare the two preparations in the selected basis.*

**07:35** Add a second qubit. Read the first on the left. Four possible strings now need four amplitudes.

**07:43** Apply H to the first. A controlled NOT flips the second only on the branch with first bit one.

**07:52** We’ve made a Bell pair. Neither qubit has a pure arrow of its own. Their joint state is entangled.

**08:01** In Z they match, just like two copies of one random bit. How could we tell them apart?

**08:10** Try X on both. The Bell pair still matches. The classical pair now gives all four strings equally.

**08:19** Amplitudes double with each qubit. One full shot still gives just one string.

## 08:25 · The design brief

Will five more layers be enough?

*Frame the free span, point load, dashed unloaded outline, limit and displacement ruler.*

**08:25** Back to one qubit soon. First, meet the problem. Hold the printed arm still at the left.

**08:33** The free span is a hundred millimeters long, twenty wide and five thick. We model only this solid rectangle.

**08:42** Lower a steady force of two and a half newtons at its tip. Watch the gap from the unloaded outline.

**08:52** The tip drops two millimeters. The drawing exaggerates the motion. The allowed drop is just one point two.

**09:02** Print flat, building upward. Each layer adds a fifth of a millimeter. We have twenty five layers.

**09:11** Would five more do it? At six millimeters thick it looks promising. But how accurate is the print?

## 09:20 · Why thickness matters

Why is thickness more effective than width?

*Show signed stress about the neutral axis and the current geometric resistance.*

**09:20** Look through a cut. The upper skin stretches in tension. The lower skin squeezes in compression.

**09:29** Between them is the neutral axis. Here bending stress is zero. Stress is force per area.

**09:38** A megapascal means one newton per square millimeter. The largest magnitude is three at the fixed end.

**09:47** Increasing width adds more material side by side. Our resistance to bending grows in direct proportion.

**09:56** Now thicken it instead. More material also sits farther from the middle. Thickness enters three times as a factor.

**10:06** We call this geometry factor I, the second moment of area. For stiffness, multiply by Young’s modulus E, here two thousand megapascals.

*Frame the free span, point load, dashed unloaded outline, limit and displacement ruler.*

**10:16** Keep the section fixed. Move the force toward the clamp. A shorter lever makes a smaller bend.

**10:26** Follow the ruler. Halfway in, the very tip drops just five eighths of a millimeter.

## 10:35 · A part becomes equations

How do eighteen unknowns become two?

*Mark the eight elements, assembly blocks and retained tip pair.*

**10:35** We use the Euler Bernoulli model for small bends. Divide the arm into eight short beams. This is the finite element method.

**10:44** Each junction has two values. Drop, called w, and slope, called theta, the change in drop per length. Nine junctions, eighteen numbers.

**10:54** One element connects four numbers. Its length is little L. Each row tells how moving the ends creates a force or a turning moment.

**11:04** Add neighboring contributions where they meet. The stiffness matrix K times the motion column u gives the loads f.

**11:14** Fix both root values to zero. Solve the sixteen remaining equations directly. The smooth line connects the solved nodes.

**11:24** Now take a second route. Eliminate fourteen interior values by solving smaller systems. That already costs classical work.

**11:33** Our two unknowns are how far the tip drops and how steeply it tilts. The qubit will help represent their ratio.

**11:43** We still have to recover the size in millimeters. Multiply slope by span to give both entries length units.

## 11:50 · One qubit tries a solution

Can the counts distinguish a positive tilt from a negative one?

*Follow trial directions, measured expectations and alignment cost.*

**11:50** A rotation around the Y axis sets our trial arrow. Its angle, gamma, picks a ratio between two real weights.

*Match the earlier H close-up. Keep the signed ratio and zero probability in view.*

**12:00** Try two over root thirteen and three over root thirteen. Then reverse just the second weight. Z sees identical squares.

**12:10** Watch the two paths meet. Have you seen this move before?

*Trace both contributions, the signed sum and the squared length for each output.*

**12:17** Equal paths. One sum wins, one disappears. Here’s our opening experiment again.

*Match the earlier H close-up. Keep the signed ratio and zero probability in view.*

**12:24** The same Hadamard! Zero gets twenty five chances in twenty six, or just one for the opposite sign. The negative tilt misses our force.

*Follow trial directions, measured expectations and alignment cost.*

**12:34** Subtract the one odds from the zero odds in each basis, using fresh copies. Those averages locate our arrow because both weights are real.

**12:44** Multiply its direction by stiffness on a classical computer. How far does the resulting force miss the direction we need?

**12:53** Try a hundred and twenty eight angles. Narrow the most promising interval using the golden ratio. Watch the best mismatch fall.

**13:04** Scale the best direction to match the load. Two and three millimeters. Flip both signs and the scale flips too, leaving the shape unchanged.

## 13:15 · Check the prediction

Does the hybrid shape agree when we change the load?

*Compare the reconstructed and direct curves. Separate final shot errors.*

**13:15** Lay the reconstructed curve on the direct one. They coincide. This is a simulated variational quantum linear solver, or V Q L S.

**13:25** A conventional computer runs both the simulated circuit and the beam. The direct classical solve is the practical choice here.

**13:33** Change thickness alone. The size changes, but the ratio holds. Now put the original thickness back.

**13:43** Move the force halfway in. The ratio changes too. Both routes still find the same tip.

**13:52** What would counting cost? Sample just the final readout after the ideal fit. Each dot repeats it with a different seed.

**14:02** More shots usually tighten the cloud, though an individual estimate can get worse. Sensitive equations magnify small errors.

**14:12** Hardware needs repeated preparations and measurements. Noise adds error. Reducing the problem and rebuilding the answer still take work.

**14:22** We’ve demonstrated a small objective, with no evidence of speedup. Let’s choose a print.

## 14:30 · Make the design decision

Which is the lightest count that passes both thicknesses?

*Highlight the selected layer count on the classical mass versus drop chart.*

**14:30** Restore the tip load. Feed melted filament in tracks, layer by layer. This process is called fused filament fabrication.

**14:39** Compare twenty through thirty five layers classically. More mass buys less drop. Twenty nine still misses the line.

**14:48** Thirty layers, six millimeters, fifteen grams. The predicted drop is about one point one six. That passes.

**14:57** But suppose we print a tenth of a millimeter thin. Now the drop is one point two two. Too far.

**15:06** One extra layer. Even at six point one millimeters we predict one point one zero. Thirty one passes both checks.

**15:15** That’s one scenario. Bead direction, layer bonding, infill, creep, temperature, material variation and fixture flex all matter.

**15:25** Print a test coupon the same way, in the same orientation. Measure its dimensions. Apply a known force and check the drop.

## 15:35 · What did the qubit do?

What must we check before trusting a print?

*Set the switch and update its lamp and Boolean readout.*

**15:35** A switch gives a definite answer.

*Trace both contributions, the signed sum and the squared length for each output.*

**15:39** Matching counts can hide a phase. Adding arrows reveals it.

*Match the earlier H close-up. Keep the signed ratio and zero probability in view.*

**15:45** The same gate recovered the relative sign for the tip. Classical work restored the scale.

*Hold on the lightest design passing both checks and the verification reminder.*

**15:52** Choose thirty one layers for this model. Before relying on the part, test the print.
