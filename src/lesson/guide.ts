import { chapters } from './script'

type Check = {
  goal: string
  at: number
  task: string
  question: string
  answers: [string, string][]
  correct: number
}
export const checks: Record<string, Check> = {
  puzzle: {
    goal: 'Spot the difference between the two runs.',
    at: 26,
    task: 'Switch between pure and minus. Watch which output wins after the final move.',
    question: 'Both first counts looked like a coin toss. What happened after the same last move?',
    answers: [
      ['Both were still random.', 'That was the first count. Look again at the two final meters.'],
      [
        'They landed on opposite answers.',
        'Exactly. Matching counts can hide a difference in how the two runs were prepared.',
      ],
      ['Both landed on zero.', 'The first did. Check the second run at 00:26.'],
    ],
    correct: 1,
  },
  bit: {
    goal: 'Predict how a stored bit changes.',
    at: 52,
    task: 'Read the light. Press Flip switch twice, one flip at a time.',
    question: 'Start with the light on. What do two NOT operations leave behind?',
    answers: [
      ['On', 'Each NOT reverses the value. One becomes zero and then one again.'],
      ['Off', 'That is the result after just one flip.'],
      ['A random value', 'No coin toss occurs. Each operation has a definite output.'],
    ],
    correct: 0,
  },
  qubit: {
    goal: 'Separate preparing a state from reading it.',
    at: 125,
    task: 'Measure once. Then measure again on that state without touching the controls.',
    question: 'You read 1. What will the next identical measurement give on that same ideal qubit?',
    answers: [
      [
        'Either answer, like a fresh coin toss',
        'A fresh copy would need another preparation. The first readout changed this state.',
      ],
      ['Always 0', 'The readout put the arrow at the pole for the answer you saw.'],
      [
        'Always 1',
        'The first result put this qubit at the 1 pole. A second read in that basis repeats it.',
      ],
    ],
    correct: 2,
  },
  ket: {
    goal: 'Turn an amplitude into a chance.',
    at: 215,
    task: 'Set the polar angle to 60°. Repeat preparation for 256 shots and compare counts with the exact odds.',
    question: 'The length of the zero amplitude is √3 / 2. What is the chance of zero?',
    answers: [
      ['About 87%', 'That is the length itself. The Born rule squares it.'],
      ['75%', 'Square the numerator and denominator to get 3/4. Counts can vary around that value.'],
      ['25%', 'That is the remaining chance for the other outcome.'],
    ],
    correct: 1,
  },
  hidden: {
    goal: 'Find what a Z count leaves out.',
    at: 279,
    task: 'Try 0 and π on the phase dial. Compare the Z probabilities and arrow directions.',
    question: 'Which turn changes plus into minus without changing the Z odds?',
    answers: [
      [
        'Turn only the second amplitude by half a turn.',
        'That changes the relative phase. Both lengths, and therefore both Z odds, stay fixed.',
      ],
      ['Turn both amplitudes together.', 'A common turn changes only the global phase.'],
      ['Shorten the second amplitude.', 'Changing its length changes the Z probability.'],
    ],
    correct: 0,
  },
  interference: {
    goal: 'Predict which output cancels.',
    at: 350,
    task: 'Choose π, then toggle Ignore halfway Z. Compare the two outputs.',
    question: 'With a half turn and no intermediate measurement, what does the last H do?',
    answers: [
      [
        'Restores a 50/50 split.',
        'Try the ignored readout for that split. Coherent paths still interfere here.',
      ],
      ['Sends everything to 0.', 'At zero phase the arrows for 0 line up. At π they point opposite ways.'],
      [
        'Sends everything to 1.',
        'The two contributions to 0 cancel. Their difference at 1 has unit length.',
      ],
    ],
    correct: 2,
  },
  matrix: {
    goal: 'Trace two reversible moves through code.',
    at: 410,
    task: 'Start on plus. Press H once and compare its output with the first input of the film circuit.',
    question: 'The input is ket zero. Apply H twice in a row. Where is the arrow?',
    answers: [
      ['At the equator', 'The first H takes it there. Now apply the second.'],
      ['Back at the north pole', 'H squares to the identity. Its second application restores the input.'],
      ['At the south pole', 'A bit flip would do that. The second H cancels the 1 amplitude.'],
    ],
    correct: 1,
  },
  pair: {
    goal: 'Choose a test for two kinds of correlation.',
    at: 494,
    task: 'In the X basis switch between pure and mixed. Watch the 01 and 10 bars.',
    question: 'Which test separates this Bell pair from the mixture of 00 and 11?',
    answers: [
      ['Read both in Z.', 'Both recipes give only matching strings there.'],
      ['Read just the left qubit.', 'Each local state is equally random in both examples.'],
      ['Read both in X.', 'Only the mixture produces mismatches here. The Bell pair still matches.'],
    ],
    correct: 2,
  },
  brief: {
    goal: 'Identify the clearance constraint.',
    at: 535,
    task: 'Pin the 5 mm arm. Increase thickness to 6 mm. Compare the predicted tip drop with the target.',
    question: 'Does the original 5 mm arm pass at 2.50 N?',
    answers: [
      ['No, it drops 0.80 mm too far.', 'Its 2.00 mm drop exceeds the allowed 1.20 mm by 0.80 mm.'],
      [
        'Yes, because the part is 5 mm thick.',
        'The constraint is on motion at the tip, not the part dimension.',
      ],
      [
        'Only if the drawing is at true scale.',
        'The display magnification never changes the physical result.',
      ],
    ],
    correct: 0,
  },
  thickness: {
    goal: 'Compare two ways to stiffen the span.',
    at: 572,
    task: 'Pin the baseline. Add 20% to width, reset, then add 20% to thickness. Compare the drops.',
    question: 'Which increase cuts the drop more at fixed load?',
    answers: [
      ['20% more width', 'Width enters the bending stiffness only once.'],
      ['20% more thickness', 'Thickness is cubed. The 1.2 factor becomes 1.728 in stiffness.'],
      ['They are equal.', 'Equal mass increases put material at different distances from the middle.'],
    ],
    correct: 1,
  },
  fem: {
    goal: 'Follow two unknowns from the mesh to the tip.',
    at: 655,
    task: 'Step along the mesh. Use Math to follow the root constraints and the two retained coordinates.',
    question: 'Nine nodes have two values each. After clamping the root, how many free values remain?',
    answers: [
      [
        '16',
        'The root fixes two of eighteen. Classical elimination then reduces sixteen to two tip quantities.',
      ],
      ['18', 'Count the two fixed root values separately.'],
      ['2', 'That comes later, after eliminating fourteen internal values.'],
    ],
    correct: 0,
  },
  solver: {
    goal: 'Recover a sign that the direct counts hide.',
    at: 745,
    task: 'Flip relative sign. Toggle Read Z and Read X to see which basis notices the change.',
    question: 'How can we tell [2, 3] and [2, −3] apart after normalization?',
    answers: [
      ['Take more Z shots.', 'The Z probabilities are identical even with perfect statistics.'],
      ['Reverse both signs together.', 'A common sign is global and leaves the two distributions alone.'],
      [
        'Apply H on fresh copies before reading.',
        'The sum at 0 changes from 5 to −1 before normalization. Squaring gives 25/26 versus 1/26.',
      ],
    ],
    correct: 2,
  },
  check: {
    goal: 'Separate solver precision from sampling scatter.',
    at: 844,
    task: 'Choose 64 shots, try a new seed, then compare with 4096 shots per basis.',
    question: 'Will every larger shot batch give a smaller residual?',
    answers: [
      ['Yes, always.', 'Random fluctuations survive in finite samples. Compare two seeds.'],
      [
        'No, the typical scatter decreases.',
        'More shots usually help, but one batch can still give a worse direction than another.',
      ],
      ['The residual must be zero.', 'That confuses exact probabilities with counts from repeated shots.'],
    ],
    correct: 1,
  },
  decision: {
    goal: 'Allow for a thin print before choosing a layer count.',
    at: 910,
    task: 'Compare the 30 and 31 layer points in Layer sweep. Check the case 0.10 mm below nominal.',
    question: 'Which is the lightest design that passes both modeled cases?',
    answers: [
      ['29 layers', 'The nominal drop already exceeds 1.20 mm.'],
      ['30 layers', 'The nominal design passes, but at 5.9 mm the drop is about 1.217 mm.'],
      ['31 layers', 'At 6.1 mm actual thickness the predicted drop is 1.101 mm. Nominal mass is 15.5 g.'],
    ],
    correct: 2,
  },
  recap: {
    goal: 'Decide how to verify the engineering result.',
    at: 954,
    task: 'Try a different modulus. See how uncertain material properties affect the prediction.',
    question: 'What is the next practical check before trusting the printed arm?',
    answers: [
      [
        'Measure a matching print under a known load.',
        'Use the same process and orientation. Measure dimensions and tip drop, then compare with the model.',
      ],
      [
        'Run more quantum shots.',
        'Shot statistics cannot tell us the actual stiffness or fixture compliance.',
      ],
      [
        'Treat 31 layers as a load rating.',
        'A single thickness scenario cannot establish a safe load rating.',
      ],
    ],
    correct: 0,
  },
}
const key = 'qubit-part.guide.v1'
export class Guide {
  auto = false
  answers: Record<string, number> = {}
  constructor() {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '{}')
      this.auto = saved.auto === true
      for (const { id } of chapters) {
        const n = saved.answers?.[id]
        if (Number.isInteger(n) && checks[id].answers[n]) this.answers[id] = n
      }
    } catch {}
  }
  get total() {
    return chapters.filter(({ id }) => this.answers[id] === checks[id].correct).length
  }
  save() {
    try {
      localStorage.setItem(key, JSON.stringify({ auto: this.auto, answers: this.answers }))
    } catch {}
  }
}
