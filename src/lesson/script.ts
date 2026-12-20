// A beat is a camera keyframe, a scene state and one spoken caption.
// All times are absolute seconds. The next beat supplies the exclusive end.
export const cameras = {
  bench: 1,
  bit: 1.32,
  register: 1.16,
  sphere: 1.24,
  chip: 1,
  compare: 1,
  phase: 1.18,
  matrix: 1,
  bell: 1,
  arm: 1,
  section: 1,
  mesh: 1,
  sign: 1.18,
  fit: 1,
  overlay: 1,
  sweep: 1,
  end: 1,
}
export type Scene = keyof typeof cameras
export type Source =
  | 'bit'
  | 'gates'
  | 'born'
  | 'measure'
  | 'phase'
  | 'bell'
  | 'reference'
  | 'shape'
  | 'assemble'
  | 'solve'
  | 'condense'
  | 'read'
  | 'cost'
  | 'recover'
  | 'sample'
  | 'sweep'
type Line = [number, Scene, string, Source?]
function chapter(id: string, title: string, code: Source, question: string, lines: Line[]) {
  return {
    id,
    title,
    start: lines[0][0],
    question,
    beats: lines.map(([at, scene, text, source = code]) => ({
      id: id + '-' + at,
      chapter: id,
      at,
      scene,
      camera: cameras[scene],
      text,
      code: source,
      math: source,
      experiment: scene,
    })),
  }
}
export const chapters = [
  chapter(
    'puzzle',
    'The switch and the puzzle',
    'bit',
    'Can the same last move tell two coin tosses apart?',
    [
      [0, 'bench', 'This switch can be off or on. Flip it, and you know what the little window will say.'],
      [
        8,
        'compare',
        'Now watch two runs of this quantum experiment. Both look like a coin toss.',
        'measure',
      ],
      [14, 'compare', 'I’m going to give each one exactly the same final move.', 'measure'],
      [20, 'compare', 'Watch the first. Now predict the second.', 'measure'],
      [
        25,
        'compare',
        'One always lands on zero. The other always lands on one. What did the first count miss?',
        'measure',
      ],
      [
        34,
        'arm',
        'That hidden difference will help us design a little arm. Can it carry a sensor above this line?',
        'reference',
      ],
      [42, 'bench', 'Let’s start with the switch.'],
    ],
  ),
  chapter('bit', 'A bit has two values', 'bit', 'What comes back after two flips?', [
    [45, 'bit', 'Zero means off. One means on. That one little choice is a bit.'],
    [52, 'bit', 'Call off false and on true. These are the two Boolean values.'],
    [59, 'bit', 'What if we ask for the opposite? The operation called NOT flips the light.'],
    [66, 'bit', 'Do it twice and we’re back where we started. We can undo this move.'],
    [
      73,
      'register',
      'Give the first switch a friend. This little store, called a register, now holds two bits.',
    ],
    [
      80,
      'register',
      'Count the patterns. Zero zero, zero one, one zero, one one. Just one is stored at a time.',
    ],
    [90, 'register', 'Cover a switch set by a coin toss. We might be unsure, but it already has a value.'],
  ]),
  chapter('qubit', 'Meet a qubit', 'born', 'Where will the needle point after a readout?', [
    [100, 'sphere', 'Lift zero to the top and put one at the bottom. Keep those two possible answers.'],
    [108, 'sphere', 'We’re going to prepare a quantum bit, or qubit. Start at the top every time.'],
    [
      116,
      'sphere',
      'Turn this arrow sideways. Its direction describes the state, the recipe for predicting what a test will say.',
    ],
    [125, 'sphere', 'This map of one qubit is the Bloch sphere. Nothing is physically spinning inside it.'],
    [
      133,
      'sphere',
      'Which answer will we see? Measure once. The state jumps to the pole for the answer we got.',
      'measure',
    ],
    [
      142,
      'chip',
      'One way to build a qubit uses a cold superconducting circuit. We choose two of its energy levels.',
      'gates',
    ],
    [
      151,
      'chip',
      'A microwave pulse changes the state. A separate readout signal helps tell the two levels apart.',
      'measure',
    ],
  ]),
  chapter(
    'ket',
    'A ket and a superposition',
    'born',
    'How can a tilted arrow predict three zeros in four tries?',
    [
      [
        160,
        'sphere',
        'Put a bar and a pointed bracket around the zero. Read this as ket zero. It names a state.',
      ],
      [169, 'sphere', 'Write it as a column. One in the top slot, zero below. Ket one reverses the slots.'],
      [
        177,
        'sphere',
        'Together these two columns are a basis, our reference directions. We call this choice the Z basis.',
      ],
      [
        185,
        'sphere',
        'Ket psi names our state. Multiply the first column by alpha, the second by beta, and add.',
      ],
      [
        194,
        'sphere',
        'Those two weights are amplitudes. A coherent combination with both present is a superposition in this basis.',
      ],
      [
        203,
        'sphere',
        'How likely is zero? Square the length of alpha. This is the Born rule. Theta measures the turn from north.',
      ],
      [
        211,
        'sphere',
        'At sixty degrees, alpha is half the square root of three. Squaring gives three quarters.',
      ],
      [
        218,
        'sphere',
        'Beta squared supplies the last quarter. The probabilities total one. That’s normalization.',
      ],
    ],
  ),
  chapter('hidden', 'The missing information', 'measure', 'Do matching counts mean matching states?', [
    [
      225,
      'compare',
      'Try three recipes. First, let a hidden fair coin pick the starting pole for each copy.',
    ],
    [233, 'compare', 'Next, prepare a sideways arrow pointing right. Then try one pointing the other way.'],
    [
      242,
      'compare',
      'We call the two pure states plus and minus. Measure fresh copies from each recipe in Z.',
    ],
    [250, 'compare', 'The counts wander around half. They can’t tell the three recipes apart.'],
    [
      258,
      'compare',
      'The random mixture averages to the center. The other two arrows reach the surface. What keeps them distinct?',
      'born',
    ],
    [
      267,
      'phase',
      'Zoom in on the weights. A complex number is an arrow with a real and an imaginary coordinate.',
      'phase',
    ],
    [
      276,
      'phase',
      'Turn the second weight. Its angle relative to the first is the phase, called phi. The lengths stay put.',
      'phase',
    ],
    [
      285,
      'phase',
      'Half a turn changes a plus to a minus. Turning both together changes only the global phase, invisible to measurement.',
      'phase',
    ],
    [294, 'phase', 'To see a relative turn, we need the two arrows to meet.', 'phase'],
  ]),
  chapter('interference', 'Interference', 'phase', 'What does a final Hadamard reveal?', [
    [300, 'phase', 'Start from zero. The box marked H is a Hadamard gate. It splits the weight equally.'],
    [308, 'phase', 'The phase gate, P, turns just the second amplitude. Freeze before the last H.'],
    [315, 'phase', 'In Z we still expect half of each.'],
    [
      320,
      'phase',
      'Now let H bring two little arrows together for each answer. Follow the first path, then the second.',
    ],
    [328, 'phase', 'For zero we add. For one we reverse the second arrow and add. That’s subtraction.'],
    [
      337,
      'phase',
      'Measure each sum from tail to tip. Square that length. Together they give our two probabilities.',
    ],
    [
      345,
      'phase',
      'At zero phase the top arrows join perfectly. Constructive interference. Below, destructive interference cancels them.',
    ],
    [
      355,
      'phase',
      'Turn through a quarter circle. The sums are equally long. At half a turn the winning answer swaps.',
    ],
    [
      365,
      'phase',
      'There’s our puzzle. Plus lands on zero. Minus lands on one. The first count missed the relative sign.',
    ],
    [
      374,
      'phase',
      'Now measure in Z halfway through and discard the answer. This destroys the fixed phase relation, or coherence.',
    ],
    [382, 'phase', 'The two paths no longer combine. Half and half returns, whatever turn we choose.'],
  ]),
  chapter('matrix', 'From a gate to code', 'gates', 'Can the same gate undo itself?', [
    [
      390,
      'matrix',
      'A gate is a rule for changing the column. Lay out the Hadamard rule as a square table, a matrix.',
    ],
    [
      399,
      'matrix',
      'Multiply across the first row and down the column. Add the products. Do that again for the second row.',
    ],
    [
      408,
      'matrix',
      'Starting with zero, each row gives one divided by the square root of two. We made plus.',
    ],
    [
      416,
      'matrix',
      'Here’s the TypeScript doing that work. Each pair stores the real and imaginary parts of a number.',
    ],
    [
      425,
      'matrix',
      'Apply H again. The first sum makes one. The second cancels. Watch the arrow return north.',
    ],
    [
      433,
      'matrix',
      'Ideal gates are reversible. H undoes itself. An ordinary measurement generally can’t be undone.',
    ],
    [441, 'matrix', 'H before readout tests the X basis. Plus, a superposition in Z, is definite in X.'],
    [448, 'matrix', 'Each fresh try is a shot. A finite count can differ from the exact odds.', 'measure'],
  ]),
  chapter('pair', 'Two qubits', 'bell', 'Is matching in one basis enough to show entanglement?', [
    [
      455,
      'bell',
      'Add a second qubit. Read the first on the left. Four possible strings now need four amplitudes.',
    ],
    [
      463,
      'bell',
      'Apply H to the first. A controlled NOT flips the second only on the branch with first bit one.',
    ],
    [
      472,
      'bell',
      'We’ve made a Bell pair. Neither qubit has a pure arrow of its own. Their joint state is entangled.',
    ],
    [481, 'bell', 'In Z they match, just like two copies of one random bit. How could we tell them apart?'],
    [
      490,
      'bell',
      'Try X on both. The Bell pair still matches. The classical pair now gives all four strings equally.',
    ],
    [499, 'bell', 'Amplitudes double with each qubit. One full shot still gives just one string.'],
  ]),
  chapter('brief', 'The design brief', 'reference', 'Will five more layers be enough?', [
    [
      505,
      'arm',
      'Back to one qubit soon. First, meet the problem. Hold the printed arm still at the left.',
    ],
    [
      513,
      'arm',
      'The free span is a hundred millimeters long, twenty wide and five thick. We model only this solid rectangle.',
    ],
    [
      522,
      'arm',
      'Lower a steady force of two and a half newtons at its tip. Watch the gap from the unloaded outline.',
      'shape',
    ],
    [
      532,
      'arm',
      'The tip drops two millimeters. The drawing exaggerates the motion. The allowed drop is just one point two.',
    ],
    [
      542,
      'arm',
      'Print flat, building upward. Each layer adds a fifth of a millimeter. We have twenty five layers.',
      'sweep',
    ],
    [
      551,
      'arm',
      'Would five more do it? At six millimeters thick it looks promising. But how accurate is the print?',
      'sweep',
    ],
  ]),
  chapter(
    'thickness',
    'Why thickness matters',
    'reference',
    'Why is thickness more effective than width?',
    [
      [
        560,
        'section',
        'Look through a cut. The upper skin stretches in tension. The lower skin squeezes in compression.',
      ],
      [
        569,
        'section',
        'Between them is the neutral axis. Here bending stress is zero. Stress is force per area.',
      ],
      [
        578,
        'section',
        'A megapascal means one newton per square millimeter. The largest magnitude is three at the fixed end.',
      ],
      [
        587,
        'section',
        'Increasing width adds more material side by side. Our resistance to bending grows in direct proportion.',
      ],
      [
        596,
        'section',
        'Now thicken it instead. More material also sits farther from the middle. Thickness enters three times as a factor.',
      ],
      [
        606,
        'section',
        'We call this geometry factor I, the second moment of area. For stiffness, multiply by Young’s modulus E, here two thousand megapascals.',
      ],
      [
        616,
        'arm',
        'Keep the section fixed. Move the force toward the clamp. A shorter lever makes a smaller bend.',
        'shape',
      ],
      [
        626,
        'arm',
        'Follow the ruler. Halfway in, the very tip drops just five eighths of a millimeter.',
        'shape',
      ],
    ],
  ),
  chapter('fem', 'A part becomes equations', 'assemble', 'How do eighteen unknowns become two?', [
    [
      635,
      'mesh',
      'We use the Euler Bernoulli model for small bends. Divide the arm into eight short beams. This is the finite element method.',
    ],
    [
      644,
      'mesh',
      'Each junction has two values. Drop, called w, and slope, called theta, the change in drop per length. Nine junctions, eighteen numbers.',
    ],
    [
      654,
      'mesh',
      'One element connects four numbers. Its length is little L. Each row tells how moving the ends creates a force or a turning moment.',
    ],
    [
      664,
      'mesh',
      'Add neighboring contributions where they meet. The stiffness matrix K times the motion column u gives the loads f.',
    ],
    [
      674,
      'mesh',
      'Fix both root values to zero. Solve the sixteen remaining equations directly. The smooth line connects the solved nodes.',
      'solve',
    ],
    [
      684,
      'mesh',
      'Now take a second route. Eliminate fourteen interior values by solving smaller systems. That already costs classical work.',
      'condense',
    ],
    [
      693,
      'mesh',
      'Our two unknowns are how far the tip drops and how steeply it tilts. The qubit will help represent their ratio.',
      'condense',
    ],
    [
      703,
      'mesh',
      'We still have to recover the size in millimeters. Multiply slope by span to give both entries length units.',
      'condense',
    ],
  ]),
  chapter(
    'solver',
    'One qubit tries a solution',
    'read',
    'Can the counts distinguish a positive tilt from a negative one?',
    [
      [
        710,
        'fit',
        'A rotation around the Y axis sets our trial arrow. Its angle, gamma, picks a ratio between two real weights.',
      ],
      [
        720,
        'sign',
        'Try two over root thirteen and three over root thirteen. Then reverse just the second weight. Z sees identical squares.',
      ],
      [730, 'sign', 'Watch the two paths meet. Have you seen this move before?'],
      [
        737,
        'phase',
        'Equal paths. One sum wins, one disappears. Here’s our opening experiment again.',
        'phase',
      ],
      [
        744,
        'sign',
        'The same Hadamard! Zero gets twenty five chances in twenty six, or just one for the opposite sign. The negative tilt misses our force.',
      ],
      [
        754,
        'fit',
        'Subtract the one odds from the zero odds in each basis, using fresh copies. Those averages locate our arrow because both weights are real.',
      ],
      [
        764,
        'fit',
        'Multiply its direction by stiffness on a classical computer. How far does the resulting force miss the direction we need?',
        'cost',
      ],
      [
        773,
        'fit',
        'Try a hundred and twenty eight angles. Narrow the most promising interval using the golden ratio. Watch the best mismatch fall.',
        'cost',
      ],
      [
        784,
        'fit',
        'Scale the best direction to match the load. Two and three millimeters. Flip both signs and the scale flips too, leaving the shape unchanged.',
        'recover',
      ],
    ],
  ),
  chapter(
    'check',
    'Check the prediction',
    'recover',
    'Does the hybrid shape agree when we change the load?',
    [
      [
        795,
        'overlay',
        'Lay the reconstructed curve on the direct one. They coincide. This is a simulated variational quantum linear solver, or V Q L S.',
      ],
      [
        805,
        'overlay',
        'A conventional computer runs both the simulated circuit and the beam. The direct classical solve is the practical choice here.',
      ],
      [
        813,
        'overlay',
        'Change thickness alone. The size changes, but the ratio holds. Now put the original thickness back.',
      ],
      [
        823,
        'overlay',
        'Move the force halfway in. The ratio changes too. Both routes still find the same tip.',
      ],
      [
        832,
        'overlay',
        'What would counting cost? Sample just the final readout after the ideal fit. Each dot repeats it with a different seed.',
        'sample',
      ],
      [
        842,
        'overlay',
        'More shots usually tighten the cloud, though an individual estimate can get worse. Sensitive equations magnify small errors.',
        'sample',
      ],
      [
        852,
        'overlay',
        'Hardware needs repeated preparations and measurements. Noise adds error. Reducing the problem and rebuilding the answer still take work.',
        'sample',
      ],
      [
        862,
        'overlay',
        'We’ve demonstrated a small objective, with no evidence of speedup. Let’s choose a print.',
        'sample',
      ],
    ],
  ),
  chapter(
    'decision',
    'Make the design decision',
    'sweep',
    'Which is the lightest count that passes both thicknesses?',
    [
      [
        870,
        'sweep',
        'Restore the tip load. Feed melted filament in tracks, layer by layer. This process is called fused filament fabrication.',
      ],
      [
        879,
        'sweep',
        'Compare twenty through thirty five layers classically. More mass buys less drop. Twenty nine still misses the line.',
      ],
      [
        888,
        'sweep',
        'Thirty layers, six millimeters, fifteen grams. The predicted drop is about one point one six. That passes.',
      ],
      [
        897,
        'sweep',
        'But suppose we print a tenth of a millimeter thin. Now the drop is one point two two. Too far.',
      ],
      [
        906,
        'sweep',
        'One extra layer. Even at six point one millimeters we predict one point one zero. Thirty one passes both checks.',
      ],
      [
        915,
        'sweep',
        'That’s one scenario. Bead direction, layer bonding, infill, creep, temperature, material variation and fixture flex all matter.',
      ],
      [
        925,
        'sweep',
        'Print a test coupon the same way, in the same orientation. Measure its dimensions. Apply a known force and check the drop.',
      ],
    ],
  ),
  chapter('recap', 'What did the qubit do?', 'sweep', 'What must we check before trusting a print?', [
    [935, 'bit', 'A switch gives a definite answer.', 'bit'],
    [939, 'phase', 'Matching counts can hide a phase. Adding arrows reveals it.', 'phase'],
    [
      945,
      'sign',
      'The same gate recovered the relative sign for the tip. Classical work restored the scale.',
      'read',
    ],
    [952, 'end', 'Choose thirty one layers for this model. Before relying on the part, test the print.'],
  ]),
]
export const beats = chapters.flatMap((c) => c.beats)
export type Beat = (typeof beats)[number]
export const atTime = (t: number) => beats.findLast((b) => b.at <= t) ?? beats[0]
export const chapterAt = (t: number) => chapters.findLastIndex((c) => c.start <= t)
