import{A as e,C as t,D as n,E as r,O as i,S as a,T as o,_ as s,a as c,b as l,c as u,d,f,g as p,h as m,i as h,k as g,l as _,m as ee,n as v,o as y,p as b,r as te,s as ne,t as re,u as ie,v as ae,w as oe,x as se,y as x}from"./three-BhoTaoPx.js";import{t as ce}from"./katex-C3YbuKB9.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var S=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),le=(e,t,n)=>S((e-t)/(n-t));function C(e){let t=S(Math.floor(e),0,960);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}var ue=class{end;constructor(e=960){this.end=e}t=0;rate=1;playing=!1;start=0;offset=0;seek(e,t=performance.now()){this.t=this.offset=S(e,0,this.end),this.start=t}tick(e=performance.now()){return this.playing&&(this.t=S(this.offset+(e-this.start)*.001*this.rate,0,this.end),this.t>=this.end&&(this.playing=!1)),this.t}play(e=performance.now()){this.seek(this.t===this.end?0:this.t,e),this.playing=!0}pause(e=performance.now()){this.tick(e),this.playing=!1}setRate(e,t=performance.now()){this.seek(this.tick(t),t),this.rate=e}},de={bench:1,bit:1.32,register:1.16,sphere:1.24,chip:1,compare:1,phase:1.18,matrix:1,bell:1,arm:1,section:1,mesh:1,sign:1.18,fit:1,overlay:1,sweep:1,end:1};function et(e,t,n,r,i){return{id:e,title:t,start:i[0][0],question:r,beats:i.map(([t,r,i,a=n])=>({id:e+`-`+t,chapter:e,at:t,scene:r,camera:de[r],text:i,code:a,math:a,experiment:r}))}}var w=[et(`puzzle`,`The switch and the puzzle`,`bit`,`Can the same last move tell two coin tosses apart?`,[[0,`bench`,`This switch can be off or on. Flip it, and you know what the little window will say.`],[8,`compare`,`Now watch two runs of this quantum experiment. Both look like a coin toss.`,`measure`],[14,`compare`,`I’m going to give each one exactly the same final move.`,`measure`],[20,`compare`,`Watch the first. Now predict the second.`,`measure`],[25,`compare`,`One always lands on zero. The other always lands on one. What did the first count miss?`,`measure`],[34,`arm`,`That hidden difference will help us design a little arm. Can it carry a sensor above this line?`,`reference`],[42,`bench`,`Let’s start with the switch.`]]),et(`bit`,`A bit has two values`,`bit`,`What comes back after two flips?`,[[45,`bit`,`Zero means off. One means on. That one little choice is a bit.`],[52,`bit`,`Call off false and on true. These are the two Boolean values.`],[59,`bit`,`What if we ask for the opposite? The operation called NOT flips the light.`],[66,`bit`,`Do it twice and we’re back where we started. We can undo this move.`],[73,`register`,`Give the first switch a friend. This little store, called a register, now holds two bits.`],[80,`register`,`Count the patterns. Zero zero, zero one, one zero, one one. Just one is stored at a time.`],[90,`register`,`Cover a switch set by a coin toss. We might be unsure, but it already has a value.`]]),et(`qubit`,`Meet a qubit`,`born`,`Where will the needle point after a readout?`,[[100,`sphere`,`Lift zero to the top and put one at the bottom. Keep those two possible answers.`],[108,`sphere`,`We’re going to prepare a quantum bit, or qubit. Start at the top every time.`],[116,`sphere`,`Turn this arrow sideways. Its direction describes the state, the recipe for predicting what a test will say.`],[125,`sphere`,`This map of one qubit is the Bloch sphere. Nothing is physically spinning inside it.`],[133,`sphere`,`Which answer will we see? Measure once. The state jumps to the pole for the answer we got.`,`measure`],[142,`chip`,`One way to build a qubit uses a cold superconducting circuit. We choose two of its energy levels.`,`gates`],[151,`chip`,`A microwave pulse changes the state. A separate readout signal helps tell the two levels apart.`,`measure`]]),et(`ket`,`A ket and a superposition`,`born`,`How can a tilted arrow predict three zeros in four tries?`,[[160,`sphere`,`Put a bar and a pointed bracket around the zero. Read this as ket zero. It names a state.`],[169,`sphere`,`Write it as a column. One in the top slot, zero below. Ket one reverses the slots.`],[177,`sphere`,`Together these two columns are a basis, our reference directions. We call this choice the Z basis.`],[185,`sphere`,`Ket psi names our state. Multiply the first column by alpha, the second by beta, and add.`],[194,`sphere`,`Those two weights are amplitudes. A coherent combination with both present is a superposition in this basis.`],[203,`sphere`,`How likely is zero? Square the length of alpha. This is the Born rule. Theta measures the turn from north.`],[211,`sphere`,`At sixty degrees, alpha is half the square root of three. Squaring gives three quarters.`],[218,`sphere`,`Beta squared supplies the last quarter. The probabilities total one. That’s normalization.`]]),et(`hidden`,`The missing information`,`measure`,`Do matching counts mean matching states?`,[[225,`compare`,`Try three recipes. First, let a hidden fair coin pick the starting pole for each copy.`],[233,`compare`,`Next, prepare a sideways arrow pointing right. Then try one pointing the other way.`],[242,`compare`,`We call the two pure states plus and minus. Measure fresh copies from each recipe in Z.`],[250,`compare`,`The counts wander around half. They can’t tell the three recipes apart.`],[258,`compare`,`The random mixture averages to the center. The other two arrows reach the surface. What keeps them distinct?`,`born`],[267,`phase`,`Zoom in on the weights. A complex number is an arrow with a real and an imaginary coordinate.`,`phase`],[276,`phase`,`Turn the second weight. Its angle relative to the first is the phase, called phi. The lengths stay put.`,`phase`],[285,`phase`,`Half a turn changes a plus to a minus. Turning both together changes only the global phase, invisible to measurement.`,`phase`],[294,`phase`,`To see a relative turn, we need the two arrows to meet.`,`phase`]]),et(`interference`,`Interference`,`phase`,`What does a final Hadamard reveal?`,[[300,`phase`,`Start from zero. The box marked H is a Hadamard gate. It splits the weight equally.`],[308,`phase`,`The phase gate, P, turns just the second amplitude. Freeze before the last H.`],[315,`phase`,`In Z we still expect half of each.`],[320,`phase`,`Now let H bring two little arrows together for each answer. Follow the first path, then the second.`],[328,`phase`,`For zero we add. For one we reverse the second arrow and add. That’s subtraction.`],[337,`phase`,`Measure each sum from tail to tip. Square that length. Together they give our two probabilities.`],[345,`phase`,`At zero phase the top arrows join perfectly. Constructive interference. Below, destructive interference cancels them.`],[355,`phase`,`Turn through a quarter circle. The sums are equally long. At half a turn the winning answer swaps.`],[365,`phase`,`There’s our puzzle. Plus lands on zero. Minus lands on one. The first count missed the relative sign.`],[374,`phase`,`Now measure in Z halfway through and discard the answer. This destroys the fixed phase relation, or coherence.`],[382,`phase`,`The two paths no longer combine. Half and half returns, whatever turn we choose.`]]),et(`matrix`,`From a gate to code`,`gates`,`Can the same gate undo itself?`,[[390,`matrix`,`A gate is a rule for changing the column. Lay out the Hadamard rule as a square table, a matrix.`],[399,`matrix`,`Multiply across the first row and down the column. Add the products. Do that again for the second row.`],[408,`matrix`,`Starting with zero, each row gives one divided by the square root of two. We made plus.`],[416,`matrix`,`Here’s the TypeScript doing that work. Each pair stores the real and imaginary parts of a number.`],[425,`matrix`,`Apply H again. The first sum makes one. The second cancels. Watch the arrow return north.`],[433,`matrix`,`Ideal gates are reversible. H undoes itself. An ordinary measurement generally can’t be undone.`],[441,`matrix`,`H before readout tests the X basis. Plus, a superposition in Z, is definite in X.`],[448,`matrix`,`Each fresh try is a shot. A finite count can differ from the exact odds.`,`measure`]]),et(`pair`,`Two qubits`,`bell`,`Is matching in one basis enough to show entanglement?`,[[455,`bell`,`Add a second qubit. Read the first on the left. Four possible strings now need four amplitudes.`],[463,`bell`,`Apply H to the first. A controlled NOT flips the second only on the branch with first bit one.`],[472,`bell`,`We’ve made a Bell pair. Neither qubit has a pure arrow of its own. Their joint state is entangled.`],[481,`bell`,`In Z they match, just like two copies of one random bit. How could we tell them apart?`],[490,`bell`,`Try X on both. The Bell pair still matches. The classical pair now gives all four strings equally.`],[499,`bell`,`Amplitudes double with each qubit. One full shot still gives just one string.`]]),et(`brief`,`The design brief`,`reference`,`Will five more layers be enough?`,[[505,`arm`,`Back to one qubit soon. First, meet the problem. Hold the printed arm still at the left.`],[513,`arm`,`The free span is a hundred millimeters long, twenty wide and five thick. We model only this solid rectangle.`],[522,`arm`,`Lower a steady force of two and a half newtons at its tip. Watch the gap from the unloaded outline.`,`shape`],[532,`arm`,`The tip drops two millimeters. The drawing exaggerates the motion. The allowed drop is just one point two.`],[542,`arm`,`Print flat, building upward. Each layer adds a fifth of a millimeter. We have twenty five layers.`,`sweep`],[551,`arm`,`Would five more do it? At six millimeters thick it looks promising. But how accurate is the print?`,`sweep`]]),et(`thickness`,`Why thickness matters`,`reference`,`Why is thickness more effective than width?`,[[560,`section`,`Look through a cut. The upper skin stretches in tension. The lower skin squeezes in compression.`],[569,`section`,`Between them is the neutral axis. Here bending stress is zero. Stress is force per area.`],[578,`section`,`A megapascal means one newton per square millimeter. The largest magnitude is three at the fixed end.`],[587,`section`,`Increasing width adds more material side by side. Our resistance to bending grows in direct proportion.`],[596,`section`,`Now thicken it instead. More material also sits farther from the middle. Thickness enters three times as a factor.`],[606,`section`,`We call this geometry factor I, the second moment of area. For stiffness, multiply by Young’s modulus E, here two thousand megapascals.`],[616,`arm`,`Keep the section fixed. Move the force toward the clamp. A shorter lever makes a smaller bend.`,`shape`],[626,`arm`,`Follow the ruler. Halfway in, the very tip drops just five eighths of a millimeter.`,`shape`]]),et(`fem`,`A part becomes equations`,`assemble`,`How do eighteen unknowns become two?`,[[635,`mesh`,`We use the Euler Bernoulli model for small bends. Divide the arm into eight short beams. This is the finite element method.`],[644,`mesh`,`Each junction has two values. Drop, called w, and slope, called theta, the change in drop per length. Nine junctions, eighteen numbers.`],[654,`mesh`,`One element connects four numbers. Its length is little L. Each row tells how moving the ends creates a force or a turning moment.`],[664,`mesh`,`Add neighboring contributions where they meet. The stiffness matrix K times the motion column u gives the loads f.`],[674,`mesh`,`Fix both root values to zero. Solve the sixteen remaining equations directly. The smooth line connects the solved nodes.`,`solve`],[684,`mesh`,`Now take a second route. Eliminate fourteen interior values by solving smaller systems. That already costs classical work.`,`condense`],[693,`mesh`,`Our two unknowns are how far the tip drops and how steeply it tilts. The qubit will help represent their ratio.`,`condense`],[703,`mesh`,`We still have to recover the size in millimeters. Multiply slope by span to give both entries length units.`,`condense`]]),et(`solver`,`One qubit tries a solution`,`read`,`Can the counts distinguish a positive tilt from a negative one?`,[[710,`fit`,`A rotation around the Y axis sets our trial arrow. Its angle, gamma, picks a ratio between two real weights.`],[720,`sign`,`Try two over root thirteen and three over root thirteen. Then reverse just the second weight. Z sees identical squares.`],[730,`sign`,`Watch the two paths meet. Have you seen this move before?`],[737,`phase`,`Equal paths. One sum wins, one disappears. Here’s our opening experiment again.`,`phase`],[744,`sign`,`The same Hadamard! Zero gets twenty five chances in twenty six, or just one for the opposite sign. The negative tilt misses our force.`],[754,`fit`,`Subtract the one odds from the zero odds in each basis, using fresh copies. Those averages locate our arrow because both weights are real.`],[764,`fit`,`Multiply its direction by stiffness on a classical computer. How far does the resulting force miss the direction we need?`,`cost`],[773,`fit`,`Try a hundred and twenty eight angles. Narrow the most promising interval using the golden ratio. Watch the best mismatch fall.`,`cost`],[784,`fit`,`Scale the best direction to match the load. Two and three millimeters. Flip both signs and the scale flips too, leaving the shape unchanged.`,`recover`]]),et(`check`,`Check the prediction`,`recover`,`Does the hybrid shape agree when we change the load?`,[[795,`overlay`,`Lay the reconstructed curve on the direct one. They coincide. This is a simulated variational quantum linear solver, or V Q L S.`],[805,`overlay`,`A conventional computer runs both the simulated circuit and the beam. The direct classical solve is the practical choice here.`],[813,`overlay`,`Change thickness alone. The size changes, but the ratio holds. Now put the original thickness back.`],[823,`overlay`,`Move the force halfway in. The ratio changes too. Both routes still find the same tip.`],[832,`overlay`,`What would counting cost? Sample just the final readout after the ideal fit. Each dot repeats it with a different seed.`,`sample`],[842,`overlay`,`More shots usually tighten the cloud, though an individual estimate can get worse. Sensitive equations magnify small errors.`,`sample`],[852,`overlay`,`Hardware needs repeated preparations and measurements. Noise adds error. Reducing the problem and rebuilding the answer still take work.`,`sample`],[862,`overlay`,`We’ve demonstrated a small objective, with no evidence of speedup. Let’s choose a print.`,`sample`]]),et(`decision`,`Make the design decision`,`sweep`,`Which is the lightest count that passes both thicknesses?`,[[870,`sweep`,`Restore the tip load. Feed melted filament in tracks, layer by layer. This process is called fused filament fabrication.`],[879,`sweep`,`Compare twenty through thirty five layers classically. More mass buys less drop. Twenty nine still misses the line.`],[888,`sweep`,`Thirty layers, six millimeters, fifteen grams. The predicted drop is about one point one six. That passes.`],[897,`sweep`,`But suppose we print a tenth of a millimeter thin. Now the drop is one point two two. Too far.`],[906,`sweep`,`One extra layer. Even at six point one millimeters we predict one point one zero. Thirty one passes both checks.`],[915,`sweep`,`That’s one scenario. Bead direction, layer bonding, infill, creep, temperature, material variation and fixture flex all matter.`],[925,`sweep`,`Print a test coupon the same way, in the same orientation. Measure its dimensions. Apply a known force and check the drop.`]]),et(`recap`,`What did the qubit do?`,`sweep`,`What must we check before trusting a print?`,[[935,`bit`,`A switch gives a definite answer.`,`bit`],[939,`phase`,`Matching counts can hide a phase. Adding arrows reveals it.`,`phase`],[945,`sign`,`The same gate recovered the relative sign for the tip. Classical work restored the scale.`,`read`],[952,`end`,`Choose thirty one layers for this model. Before relying on the part, test the print.`]])],tt=w.flatMap(e=>e.beats),nt=e=>tt.findLast(t=>t.at<=e)??tt[0],rt=e=>w.findLastIndex(t=>t.start<=e),it=[`Information`,`State`,`Phase / interference`,`Measurement`,`Linear algebra`,`Mechanics`,`Manufacturing`];function T(e,t,n,r,i,a,o){return{id:e,name:t,lane:n,aliases:r,definition:i,needs:a.split(` `).filter(Boolean),spans:o,returns:o.map(([e,t])=>({at:e,end:t,beat:nt(e).id}))}}var at=[T(`bit`,`Classical bit`,0,`Boolean register NOT switch true false random`,`A definite zero or one. A hidden bit still has one value.`,``,[[0,8],[45,100],[935,939]]),T(`qubit`,`Qubit`,1,`qbit quantum bit Bloch sphere superconducting circuit control pulse theta θ`,`A two-level quantum system. A pure state is a unit vector of two complex amplitudes.`,`bit`,[[100,160],[177,225],[710,730]]),T(`ket`,`Ket notation`,1,`|ψ⟩ |ψ> ket psi Dirac |0⟩ |1⟩ alpha beta α β column`,`A name in brackets for a state vector, such as ket zero.`,`qubit`,[[160,194],[390,416],[720,730]]),T(`superposition`,`Superposition`,1,`coherent combination plus minus |+⟩ |−⟩ normalization`,`In the chosen basis, a coherent sum with more than one nonzero amplitude.`,`ket`,[[194,225],[233,267],[408,441],[463,481]]),T(`born`,`Born rule`,3,`P(0) = |α|² P(1) = |β|² probability squared magnitude three quarters`,`Square an amplitude’s magnitude to obtain its outcome probability.`,`ket`,[[203,225],[337,345],[720,730]]),T(`phase`,`Relative phase`,2,`phase phi φ π complex numbers relative sign global phase e^{iφ} minus`,`The difference of the angles of two nonzero amplitudes. Half a turn reverses their relative sign.`,`superposition`,[[267,300],[308,315],[320,374],[720,755],[939,952]]),T(`measurement`,`Measurement`,3,`measurement readout Z X shots samples collapse ensemble mixture`,`One measurement selects one result. Estimate probabilities with fresh copies.`,`qubit`,[[8,34],[133,142],[225,267],[315,345],[374,390],[441,455],[481,505],[730,755],[832,862]]),T(`interference`,`Interference`,2,`cancellation constructive destructive sum difference H P H P(0)=cos²(φ/2) P(1)=sin²(φ/2) cosine squared sine squared`,`Add amplitudes before squaring. Contributions can reinforce or cancel each other.`,`phase born`,[[320,374],[425,433],[730,755],[939,952]]),T(`h`,`Hadamard gate`,4,`H H² = I Hadamard one over square root of two matrix multiplication`,`A reversible change of basis taking scaled sums and differences.`,`superposition`,[[300,308],[320,374],[390,448],[490,499],[730,755]]),T(`coherence`,`Coherence`,1,`decoherence ignored measurement hidden random mixed`,`A stable phase relation lets alternatives interfere. A discarded Z measurement erases it here.`,`phase measurement`,[[258,267],[374,390],[481,499]]),T(`bell`,`Entanglement`,0,`Bell pair CNOT controlled X two qubits 2ⁿ`,`A joint state that cannot be prepared as a mixture of independent products.`,`h measurement`,[[455,481],[490,505]]),T(`mechanics`,`Beam mechanics`,5,`cantilever load E Young modulus Euler Bernoulli stiffness I = bh³/12 thickness cubed displacement deflection`,`A slender beam carries a transverse load by bending. We assume small slopes and linear elasticity.`,``,[[505,560],[560,635],[644,710],[795,832],[870,935],[952,960]]),T(`stress`,`Bending stress`,5,`stress σ tension compression neutral axis moment 6Fa/(bh²) MPa`,`Axial force per area. Positive means tension above the neutral axis.`,`mechanics`,[[560,587],[596,616],[635,654]]),T(`fem`,`Finite elements`,5,`FEM FEA mesh element assembly Ku = f K u equals f Hermite`,`Join local stiffness equations at shared nodes, constrain the root and solve.`,`mechanics`,[[635,684],[784,805]]),T(`slope`,`Tip slope`,5,`slope tilt ϑ dw/dx radians Lϑ`,`Change of drop per length. Multiply by span to compare with displacement in millimeters.`,`mechanics`,[[644,654],[693,730],[784,795]]),T(`condense`,`Static condensation`,4,`Schur complement solve Kii Aq = d A q equals d stiffness matrix`,`Eliminate interior coordinates by classical linear solves. Keep the tip equations.`,`fem slope`,[[684,710],[764,773],[784,795]]),T(`vqls`,`Variational linear solver`,4,`VQLS optimizer golden ratio objective residual cost lambda λ Ry γ atan2 X Z gamma hybrid`,`Fit the direction using circuit expectations, then recover the physical scale classically.`,`condense interference`,[[710,795],[795,870],[945,952]]),T(`manufacturing`,`Layer height`,6,`FDM FFF fused deposition modeling fused filament fabrication print build Z layer height 0.20 mm`,`Flat printing adds a fixed thickness per deposited layer.`,`mechanics`,[[542,560],[870,935],[952,960]]),T(`tolerance`,`Thickness tolerance`,6,`tolerance mass shortfall 0.10 mm coupon verification creep uncertainty`,`Compare nominal thickness with a specific thinner case. This is not a reliability bound.`,`manufacturing`,[[551,560],[897,935],[952,960]])],ot=e=>at.find(t=>t.id===e),st=(e,t)=>ot(e).spans.some(([e,n])=>e<=t&&t<n);function ct(e,t){let n=[];for(let[r,i]of e)for(let[e,a]of t){let t=Math.max(r,e),o=Math.min(i,a);t<o&&n.push([t,o])}return n.sort((e,t)=>e[0]-t[0])}var lt=e=>e.trim().toLowerCase().replace(/\s/g,``);function ut(e){let t=lt(e),n=[...at.flatMap(e=>e.spans.map(([t],n)=>({at:t,title:e.name,text:n?nt(t).text:e.definition,id:e.id,tags:e.aliases+` `+e.definition}))),...w.map(e=>({at:e.start,title:e.title,text:e.question,id:``,tags:``})),...tt.map(e=>({at:e.at,title:w.find(t=>t.id===e.chapter).title,text:e.text,id:``,tags:``}))],r=e=>e.tags.toLowerCase().split(` `).includes(t)||lt(e.title)===t?0:lt(e.title).includes(t)?1:2;return n.filter(e=>lt([e.tags,e.title,e.text,C(e.at)].join(` `)).includes(t)).sort((e,t)=>r(e)-r(t)||e.at-t.at)}var dt={L:100,b:20,h:5,E:2e3,F:2.5,s:1,target:1.2,short:.1,measured:null},en=.00125,tn=.2,nn=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0),rn=(e,t)=>e.map(e=>nn(e,t)),an=(e,t)=>e.map((e,n)=>e-t[n]),on=({b:e,h:t})=>e*t**3/12;function sn(e){if(![e.L,e.b,e.h,e.E,e.F,e.s,e.target,e.short].every(Number.isFinite)||Math.min(e.L,e.b,e.h,e.E,e.target)<=0||e.F<0||![.25,.5,.75,1].includes(e.s)||e.short<0||e.short>=4)throw RangeError(`Check dimensions, material and applied force.`)}function cn(e){let{L:t,b:n,h:r,E:i,F:a,s:o}=e,s=t*o,c=on(e);return{tip:a*s*s*(3*t-s)/(6*i*c),slope:a*s*s/(2*i*c),peak:6*a*s/(n*r*r),mass:en*t*n*r,I:c}}function ln(e,t,n){return e.F*Math.max(e.s*e.L-t,0)*n/on(e)}function un(e){return[[12,6*e,-12,6*e],[6*e,4*e*e,-6*e,2*e*e],[-12,-6*e,12,-6*e],[6*e,2*e*e,-6*e,4*e*e]]}function dn(e){sn(e);let t=e.L/8,n=e.E*on(e)/t**3,r=Array.from({length:18},()=>Array(18).fill(0)),i=Array(18).fill(0);for(let e=0;e<8;e++)un(t).forEach((t,i)=>t.forEach((t,a)=>{r[2*e+i][2*e+a]+=n*t}));return i[16*e.s]=e.F,{K:r.slice(2).map(e=>e.slice(2)),f:i.slice(2)}}function er(e){let t=e.map(e=>e.slice());for(let n=0;n<t.length;n++)for(let r=0;r<=n;r++){let i=e[n][r];for(let e=0;e<r;e++)i-=t[n][e]*t[r][e];if(n===r&&!(i>0))throw Error(`Singular stiffness`);t[n][r]=n===r?Math.sqrt(i):i/t[r][r]}return e=>{let n=e.slice();for(let e=0;e<n.length;e++){for(let r=0;r<e;r++)n[e]-=t[e][r]*n[r];n[e]/=t[e][e]}for(let e=n.length-1;e>=0;e--){for(let r=e+1;r<n.length;r++)n[e]-=t[r][e]*n[r];n[e]/=t[e][e]}return n}}function tr({K:e,f:t}){return[0,0,...er(e)(t)]}function nr(e,t,n){let r=e.L/8,i=Math.min(7,Math.floor(n/r)),a=n/r-i,o=t[2*i],s=t[2*i+1],c=t[2*i+2],l=t[2*i+3],u=3*(c-o)-r*(2*s+l),d=2*(o-c)+r*(s+l);return{w:o+a*(r*s+a*(u+a*d)),slope:s+(2*u*a+3*d*a*a)/r,curvature:(2*u+6*d*a)/r**2}}function rr(e){sn(e);let t=Array.from({length:16},(t,n)=>{let r=n+20,i=r*tn,{mass:a,tip:o}=cn({...e,h:i});return{n:r,h:i,tip:o,thin:cn({...e,h:i-e.short}).tip,mass:a}});return{points:t,nominal:t.find(t=>t.tip<=e.target),robust:t.find(t=>t.tip<=e.target&&t.thin<=e.target)}}var ir=2*Math.PI,E=e=>[e,0],ar=()=>[E(1),E(0)],or=(e=0)=>e?O(ar(),ur):ar(),sr=([e,t],[n,r])=>[e+n,t+r],cr=([e,t],[n,r])=>[e*n-t*r,e*r+t*n],lr=Math.SQRT1_2,ur=[E(0),E(1),E(1),E(0)],D=[E(lr),E(lr),E(lr),E(-lr)],dr=[E(1),E(0),E(0),E(-1)],ei=e=>[E(1),E(0),E(0),[Math.cos(e),Math.sin(e)]];function ti(e){let t=Math.cos(e/2),n=Math.sin(e/2);return[E(t),E(-n),E(n),E(t)]}function O(e,t,n=0){let r=e.length>>n+1;return e.map((n,i)=>{let a=i&r?2:0;return sr(cr(t[a],e[i&~r]),cr(t[a+1],e[i|r]))})}var ni=e=>e.map(([e,t])=>e*e+t*t);function ri([[e,t],[n,r]]){return[2*(e*n+t*r),2*(e*r-t*n),e*e+t*t-n*n-r*r]}function ii(e,t){return O(O(ar(),ti(e)),ei(t))}var ai=e=>e.map(e=>O(e,D)),oi=()=>[or(0),or(1)],si=e=>e.map(ni).reduce((e,t)=>e.map((e,n)=>e+t[n])).map(t=>t/e.length);function ci(e,t=!1){let n=O(O(ar(),D),ei(e)),r=t?oi():[n];return{before:r,after:ai(r)}}function li([e,t],n){let r=cr(D[2*n],e),i=cr(D[2*n+1],t);return{first:r,second:i,sum:sr(r,i)}}function ui(e,t){var n;let r=[1,0,0,0].map(E),i=(n=O(r,D,0),[n[0],n[1],n[3],n[2]]),a=e?[r,[0,0,0,1].map(E)]:[i];return t?a.map(e=>O(O(e,D,0),D,1)):a}function di(e,t,n){let r=e^Math.imul(t+1,0x9e3779b1)^Math.imul(n+1,0x85ebca6b);return r=Math.imul(r^r>>>16,0x7feb352d),(((r=Math.imul(r^r>>>15,0x846ca68b))^r>>>16)>>>0)/4294967296}function ea(e,t){let n=ni(e),r=0;for(;r<n.length-1&&t>=n[r];)t-=n[r++];return{value:r,state:n.map((e,t)=>E(+(t===r)))}}function ta(e,t,n,r){let i=e()[0].map(()=>0);for(let a=0;a<t;a++){let t=e(),o=t[Math.floor(di(n,r*2,a)*t.length)];i[ea(o,di(n,r*2+1,a)).value]++}return i}function na(e){let{K:t,f:n}=dn(e),r=t.slice(0,14),i=er(r.map(e=>e.slice(0,14))),a=r.map(e=>e.slice(14)),o=n.slice(0,14),s=t.slice(14),c=s.map(e=>e.slice(0,14)),l=an(n.slice(14),rn(c,i(o))),u=s.map((e,t)=>e.slice(14).map((e,n)=>e-nn(c[t],i(a.map(e=>e[n]))))),d=[1,1/e.L];return{A:u.map((e,t)=>e.map((e,n)=>e*d[t]*d[n])),d:l.map((e,t)=>e*d[t]),S:u,g:l,reconstruct:function(t){let n=[t[0],t[1]/e.L];return[0,0,...i(an(o,rn(a,n))),...n]}}}var ra=e=>O(ar(),ti(e));function ia(e,t){if(!e&&!t)return null;let n=Math.atan2(e,t);return[Math.cos(n/2),Math.sin(n/2)]}function aa([e,t]){return e-t}function oa(e){let t=aa(ni(ra(e))),n=aa(ni(O(ra(e),D)));return{X:n,Z:t,v:ia(n,t)}}function sa(e,t,n){let{v:r,X:i,Z:a}=oa(n),o=rn(e,r);return{angle:n,v:r,X:i,Z:a,cost:(t[0]*o[1]-t[1]*o[0])**2/(nn(t,t)*nn(o,o))}}function ca({A:e,d:t}){let n=[],r=ir/128;function i(r){let i=sa(e,t,r);return n.push(i),i}let a=()=>n.reduce((e,t)=>e.cost<=t.cost?e:t);for(let e=0;e<128;e++)i(e*r);let o=a().angle,s=o-r,c=o+r,l=(Math.sqrt(5)-1)/2,u=i(c-l*(c-s)),d=i(s+l*(c-s));for(let e=0;e<55;e++)u.cost<d.cost?(c=d.angle,d=u,u=i(c-l*(c-s))):(s=u.angle,u=d,d=i(s+l*(c-s)));return{log:n,best:a()}}function la({A:e,d:t,reconstruct:n},r){let i=rn(e,r),a=nn(i,t)/nn(i,i),o=r.map(e=>a*e),s=Math.hypot(...an(rn(e,o),t))/Math.hypot(...t);return{lambda:a,q:o,u:n(o),residual:s}}function ua(e){if(sn(e),!e.F)return null;let t=na(e),{log:n,best:r}=ca(t);return{...la(t,r.v),system:t,log:n,best:r,evaluations:2*n.length}}function da(e,t,n){let r=()=>ra(e.best.angle),i=ta(()=>[r()],t,n,81),a=ta(()=>[O(r(),D)],t,n,82),o=ia(aa(a)/t,aa(i)/t);return{z:i,x:a,estimate:o?la(e.system,o):null}}var k=Math.PI;function eo(e){return 1-e}function to(e){return e.toString(2).padStart(2,`0`)}var no=[`arm`,`section`,`mesh`,`fit`,`overlay`,`sweep`,`end`],ro=2*Math.atan2(3,2);function io(e){let t=nt(e),n=t.scene,r={...dt},i=k/3,a=0,o=0,s=!1,c=!1,l=1,u=0,d=256,f=+(e>=4&&e<42||e>=52&&e<59||e>=66&&e<73||e>=937&&e<939),p=e<90?Math.floor(S((e-80)/10,0,.999)*4):2;n===`register`&&(f=p%2),n===`bench`&&(i=k*.325);let m=(t,n)=>le(e,t,n);n===`sphere`&&(i=e<160?k/2*m(116,123):e<169?0:e<177?k:m(184,194)*k/2-m(210,214)*k/6),n===`phase`&&(i=k/2,u=e<300?2:e<303?0:e<308?1:e<320?2:3,a=e<300?k*m(270,286):e<345?k/2*(m(308,313)-m(340,345)):e<374?k*m(354,364):e<390?k*(1-m(378,388)):e<744?k*+(e>=741):k*m(940,944),o=e<300?k*m(288,293):0,c=e>=374&&e<390,s=u===3),n===`compare`&&(s=e<45&&e>=20,d=Math.floor(256*(e<45?m(8,17):m(242,255)))),n===`bell`&&(u=e<463?0:e<467?1:2,s=e>=490,d=Math.floor(256*(s?m(490,496):m(475,488)))),n===`matrix`&&(u=e<408?0:e<425||e>=448?1:2,i=u===1?k/2:0,s=u===2),n===`sign`&&(l=e>=725&&e<730||e>=749&&e<754?-1:1,i=ro*l,s=e>=730,u=s?3:2),e>=505&&e<560&&(r.F=dt.F*m(521,529),r.h=5+m(551,555)),e>=560&&e<635&&(r.b+=5*(m(587,592)-m(594,596)),r.h+=2*(m(596,604)-m(611,615)),r.s=e<618?1:e<621?.75:.5),n===`overlay`&&(r.h+=m(813,817)-m(819,823),r.s=e<823?1:.5),(n===`sweep`||n===`end`)&&(r.h=.2*(e>=906?31:e>=888?30:20+Math.floor(9*m(874,884))));let h=e<773?0:e<784?Math.round(128*m(773,779)+57*m(779,784)):185;return n===`fit`&&(i=e<720?2.6*m(710,719):e<764?ro:1.1+2*m(764,772)),{beat:t,arm:r,bit:f,reg:p,theta:i,phi:a,common:o,final:s,step:u,sign:l,ignored:c,once:+(e>=135&&e<142),shots:d,progress:h,seed:42,finite:e<842?64:e<849?512:4096,probe:n===`mesh`&&e<664?.3125:1,zoom:6,wire:!0,elements:n===`mesh`,mode:n===`compare`?e>=25&&e<34||e>=237&&e<258?`minus`:e>=225&&e<233||e>=258?`mixed`:`pure`:`pure`,circuit:[],batch:!1,compare:!1,interactive:!1}}var ao={X:ur,H:D,Z:dr};function oo(e){let t=e.beat.scene,n=[ii(e.theta,e.phi)];if(t===`phase`&&(n=e.step===0?[or()]:e.step===1?ci(0).before:ci(e.phi,e.ignored).before),t===`matrix`&&(n=e.step?[O(or(),D)]:[or()]),t===`compare`&&(n=e.mode===`mixed`?oi():ci(e.mode===`minus`?k:0).before),t===`bell`){let t=[[[1,0],[0,0],[0,0],[0,0]]];n=!e.interactive&&e.step<2?e.step===0?t:ai(t):ui(e.mode===`mixed`,!1)}(t===`bit`||t===`register`)&&(n=[or(e.bit)]),e.mode===`reset`&&(n=[or()]),e.common&&(n=n.map(t=>function(e,t){return e.map(e=>cr(e,[Math.cos(t),Math.sin(t)]))}(t,e.common)));let r=e.final?t===`bell`?ui(e.mode===`mixed`,!0):ai(n):n;for(let t of e.circuit)r=r.map(e=>O(e,ao[t]));return{before:n,after:r}}function so(e){let{before:t,after:n}=oo(e),r=n,i;for(let t=0;t<e.once;t++){let n=ea(r[Math.floor(di(e.seed,100,t)*r.length)],di(e.seed,101,t));i=n.value,r=[n.state]}let a=si(r),o=r.length===1&&r[0].length===2?ri(r[0]):[0,0,0],s=e.batch?ta(()=>oo(e).after,e.shots,e.seed,21):void 0;return{before:t,after:n,state:r,p:a,vector:o,counts:s,outcome:i}}var co=``,lo;function uo(e){var t,n;let r=JSON.stringify(e);return co!==r&&(lo=(t=tr(dn(e)),n=ua(e),{u:t,fit:n,ref:cn(e),tip:t[16],slope:t[17],sweep:rr(e),difference:n?Math.abs(n.q[0]-t[16]):0}),co=r),lo}var es=``,ts;function ns(e,t){let n=JSON.stringify([t.arm,t.seed,t.finite]);return n!==es&&(ts=function(e,t){return Array.from({length:16},(n,r)=>da(e,t.finite,t.seed+r))}(e,t),es=n),ts}function rs(e){let t=uo(e.arm),n=e.progress?t.fit?.log[e.progress-1]:void 0,r=e.progress===185?t.fit?.best.angle:n?.angle,i=r!==void 0&&[`fit`,`overlay`].includes(e.beat.scene)?{...e,theta:r}:e;return{i,beam:t,q:so(i)}}var is=new URL(`narration-BuHTAsz0.mp3`,import.meta.url).href,as=class{update;enabled=!0;synth=window.speechSynthesis;voice;previous=-1;failed=!1;speaking=!1;generation=0;constructor(e){if(this.update=e,!this.synth)return;let t=()=>{this.voice=this.synth.getVoices().find(e=>e.localService&&/^en[-_]/i.test(e.lang)),this.update()};this.synth.addEventListener(`voiceschanged`,t),queueMicrotask(t)}status(e){return this.enabled?this.voice?this.failed||e>1.5?`Captions · voice can’t keep pace`:``:`No local voice · captions`:``}cancel(){this.generation++,this.synth&&this.synth.cancel(),this.speaking=!1,this.previous=-1}reset(){this.cancel(),this.failed=!1}tick(e,t,n){let r=n??nt(e);if(this.previous===r.at||(this.speaking&&(this.cancel(),this.failed=!0,this.update()),this.previous=r.at,this.status(t)||!this.enabled||!this.voice))return;let i=r.text.split(` `),a=n?.end??tt[tt.indexOf(nt(e))+1]?.at??960,o=e-r.at<.5?0:Math.floor((e-r.at)/(a-r.at)*i.length);if(a-e<.45)return;let s=new SpeechSynthesisUtterance(i.slice(o).join(` `)),c=this.generation;s.voice=this.voice,s.lang=this.voice.lang,s.rate=Math.min(2,Math.max(1,(i.length-o)/(a-e)/2.28)*t),s.onend=()=>{c===this.generation&&(this.speaking=!1)},s.onerror=()=>{c===this.generation&&(this.speaking=!1,this.failed=!0,this.update())},this.speaking=!0,this.synth.speak(s)}},os=`qubit-part.voice.v1`,ss=class{update;device;audio=document.createElement(`audio`);channel=`studio`;previous=`studio`;unavailable=!1;blocked=!1;generation=0;running=!1;url=``;constructor(e,t=is,n=`narration`){this.update=e,this.device=new as(e);try{let e=localStorage.getItem(os);(e===`device`||e===`silent`)&&(this.channel=e)}catch{}this.audio.preload=`auto`,this.audio.id=n,document.body.append(this.audio),this.audio.onerror=()=>this.fail(),this.load(t)}async load(e){try{let t=await fetch(e);if(!t.ok)throw Error(`Missing recording`);this.url=URL.createObjectURL(await t.blob()),this.audio.src=this.url,this.audio.load(),this.update()}catch{this.fail()}}fail(){this.unavailable=!0,this.cancel(),this.update()}get selected(){return this.channel}get enabled(){return this.channel!==`silent`}set enabled(e){this.choose(e?this.previous:`silent`)}choose(e){this.reset(),this.enabled&&(this.previous=this.channel),this.channel=e;try{localStorage.setItem(os,e)}catch{}}status(e){return this.enabled?this.channel===`device`?this.device.status(e):this.unavailable?`Audio unavailable · captions`:this.blocked?`Tap Play again for audio`:e>2?`4× · captions only`:this.url?``:`Loading narration…`:``}cancel(){this.generation++,this.running=!1,this.audio.pause(),this.device.cancel()}reset(){this.cancel(),this.blocked=!1,this.device.reset()}tick(e,t,n){if(this.status(t)||!this.enabled)return;if(this.channel===`device`)return this.device.tick(e,t,n);n&&(e=n.audio+(e-n.at));let r=this.audio;if(this.running)r.readyState>=2&&!r.seeking&&Math.abs(r.currentTime-e)>.32&&(r.currentTime=e);else{this.running=!0;let n=this.generation;r.playbackRate=t,r.preservesPitch=!0,r.currentTime=e,r.play().catch(()=>{n===this.generation&&(this.blocked=!0,this.running=!1,this.update())})}}dispose(){this.cancel(),this.url&&URL.revokeObjectURL(this.url)}},cs=e,ls=(e,t=.35,n=.35)=>new se({color:e,metalness:t,roughness:n}),us=e=>new l({color:e});function A(e,t,n,r=0,i=0,a=0){let o=new x(t,n);return o.position.set(r,i,a),e.add(o),o}function ds(e,t,n,r,i,a,o=0,s=0,c=0){return A(e,new re(t,n,r,3,i),a,o,s,c)}function ec(e,t,n,r=1,i=!1){let a={color:n,transparent:!0,opacity:r,depthWrite:!1},o=new m(new c().setFromPoints(t),i?new s({...a,dashSize:.05,gapSize:.038}):new p(a));return o.computeLineDistances(),e.add(o),o}function tc(e){let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`lineDistance`),r=0;for(let e=1;e<t.count;e++)r+=Math.hypot(t.getX(e)-t.getX(e-1),t.getY(e)-t.getY(e-1),t.getZ(e)-t.getZ(e-1)),n.setX(e,r);n.needsUpdate=!0}function nc(e,t,r){let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`),s=o.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`#ffffffff`),s.addColorStop(.27,`#ffffff77`),s.addColorStop(1,`#ffffff00`),o.fillStyle=s,o.fillRect(0,0,128,128);let c=new i({map:new y(a),color:t,transparent:!0,blending:2,depthWrite:!1}),l=new n(c);return l.scale.setScalar(r),e.add(l),l}function rc(){let e=new b,t=new b;e.add(t),t.rotation.order=`XYZ`,t.rotation.set(.245,-.43,0);let n=A(e,new r(1,96,64),new oe({transparent:!0,depthWrite:!1,vertexShader:`
   varying vec3 n; varying vec3 v;
   void main(){n=normalMatrix*normal; vec4 pos=modelViewMatrix*vec4(position,1.);v=-pos.xyz;gl_Position=projectionMatrix*pos;}`,fragmentShader:`
   varying vec3 n; varying vec3 v;
   void main(){
    vec3 N=normalize(n);
    float rim=1.-abs(dot(N,normalize(v)));
    float top=max(dot(N,normalize(vec3(-.5,.85,.08))),0.);
    vec3 col=mix(vec3(.11,.20,.59),vec3(.28,.18,.65),.5-N.y*.5);
    col+=vec3(.28,.55,1.)*pow(top,8.)+vec3(.5,.65,1.)*pow(rim,3.);
    gl_FragColor=vec4(col,.11+.55*pow(rim,1.7)+.19*top);
   }`}));n.renderOrder=-2;let i=(e,n)=>{let r=new oe({transparent:!0,depthWrite:!1,vertexShader:`varying float facing; varying vec3 p;
   void main(){vec4 pos=modelViewMatrix*vec4(position,1.);
   p=position; facing=dot(normalize(normalMatrix*position),normalize(-pos.xyz));
   gl_Position=projectionMatrix*pos;}`,fragmentShader:`varying float facing; varying vec3 p;
   void main(){
    bool back=facing<0.;
    if(back && fract((p.x+1.43*p.y+1.21*p.z)*9.)>.57) discard;
    gl_FragColor=vec4(${n?`vec3(.80,.86,1.)`:`vec3(.46,.62,1.)`},back?${n?`.55`:`.17`}:${n?`.88`:`.39`});
   }`});t.add(new ae(new c().setFromPoints(e),r))},a=[],o=[];function s(e,t){for(let n=0;n<160;n++)(t?a:o).push(e(n*Math.PI/80),e((n+1)*Math.PI/80))}for(let e=-8;e<=8;e++){let t=e*Math.PI/18;s(e=>new cs(Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)),e===0)}for(let e=0;e<18;e++){let t=e*Math.PI/18;s(e=>new cs(Math.cos(t)*Math.cos(e),Math.sin(e),Math.sin(t)*Math.cos(e)),e%9==0)}i(o,!1),i(a,!0);for(let e of[new cs(1.17,0,0),new cs(0,1.13,0),new cs(0,0,-1.22)]){ec(t,[e.clone().negate(),e],0xadbded,.73);let n=A(t,new u(.019,.065,12),us(0xcad6ff));n.position.copy(e),n.quaternion.setFromUnitVectors(new cs(0,1,0),e.clone().normalize())}for(let e of[-1,1])A(t,new r(.026),us(0xe3edff),0,e),nc(t,8756991,.22).position.y=e;let l=new b;t.add(l);let d=us(0xff705f);A(l,new _(.018,.018,.86,24),d,0,.43),A(l,new u(.065,.19,32),d,0,.91),nc(l,0xff3926,.29).position.y=.92,A(t,new r(.036),us(0xff9984));let f=ec(t,[new cs,new cs,new cs],0xff998c,.8,!0),p=new cs,m=new cs(0,1,0);return{root:e,map:t,update(e){p.set(e[0],e[2],-e[1]),l.visible=p.length()>.01,f.visible=l.visible&&Math.abs(p.y)>.02,l.visible&&l.quaternion.setFromUnitVectors(m,p.normalize());let t=f.geometry.attributes.position;t.setXYZ(0,p.x,p.y,p.z),t.setXYZ(1,p.x,0,p.z),t.setXYZ(2,0,0,0),t.needsUpdate=!0,tc(f)}}}function ic(){let e=new b,t=new b;e.add(t);let n=ls(5661824,.56,.29),r=ls(0x9faac0,.55),i=ls(3160397,.4,.36),a=ls(461590,.12);ds(t,2.06,1.13,.36,.17,a,0,0,-.07),ds(t,2.05,1.12,.26,.135,n,0,0,.058),ds(t,2,1.08,.25,.125,i,0,0,.084);function s(e,t,n,r,i,a=0,o=0){let s=A(e,new _(t,t,n,80),i,a,o,r);return s.rotation.x=Math.PI/2,s}function c(e,n,r,i){let a=new o,s=n/2,c=(e-n)/2;a.absarc(c,0,s,-Math.PI/2,Math.PI/2,!1),a.absarc(-c,0,s,Math.PI/2,1.5*Math.PI,!1),a.closePath(),A(t,new f(a,{depth:.022,bevelEnabled:!1,curveSegments:32}),i,0,0,r-.011)}c(1.47,.785,.224,r),c(1.45,.766,.243,a),c(1.37,.67,.265,ls(1054248));for(let e of[-.85,.85])for(let r of[-.39,.39])s(t,.052,.02,.213,a,e,r),s(t,.039,.022,.218,n,e,r),ds(t,.058,.011,.007,.003,a,e,r,.23).rotation.z=.68;let l=us(0xc2afff),u=ls(8490409,.15),d=[-1,1].map((e,n)=>{let r=e*.864;return n?[ds(t,.035,.196,.018,.007,u,r,0,.22),ds(t,.071,.032,.018,.006,u,r-.021,.075,.22)]:[A(t,new g(.078,.019,12,36),l,r,0,.221)]}),p=new b;t.add(p),s(p,.335,.08,.309,a),s(p,.308,.19,.41,n);let m=new te(.009,.017,.14);for(let e=0;e<96;e++){let t=e*Math.PI/48;A(p,m,r,.305*Math.cos(t),.305*Math.sin(t),.415).rotation.z=t}s(p,.31,.034,.51,r),s(p,.295,.029,.534,ls(0x9daac8,.24)),s(p,.278,.008,.55,ls(6648979,.28)),A(p,new g(.26,.012,10,64),us(0xb099ff),0,0,.559),ds(p,.032,.251,.017,.007,us(0xf1e6ff),0,0,.562),nc(p,7356927,.58).position.z=.566;let h=ds(t,.18,.032,.018,.009,l,0,-.457,.216);return{root:e,update(e){p.position.x=(e-.5)*.69,d.forEach((t,n)=>t.forEach(t=>t.material=n===Math.round(e)?l:u)),h.material=e>.5?ac:l}}}var ac=us(7796437),oc=new ne(5872638),sc=new ne(0xff7968),cc=new ne(0xabbada);function lc(){let e=new b,t=new b;e.add(t);let n=ls(2502727),i=ls(7043730),a=ls(0xb0bbd0),o=new b;t.add(o),ds(o,8,30,32,1,n,-11,-3);for(let e of[-1,1]){ds(o,14,8,31,.9,i,-7,7*e),ds(o,11,1.6,27,.25,a,-5.5,3.6*e);for(let t of[-11,11])A(o,new _(2,2,2,6),a,-7,11*e,t)}let l=new b;t.add(l),ds(l,7,3,10,.6,n),ds(l,4,.7,6,.26,a,0,1.5);let f=new b;t.add(f);let p=us(0xff816d);A(f,new _(.65,.65,14),p,0,11),A(f,new u(2.35,5,24),p,0,2.5).rotation.x=Math.PI;let m=[[1,1],...Array.from({length:8},(e,t)=>[1-(t+1)*2/8,1]),[-1,-1],...Array.from({length:7},(e,t)=>[-1+(t+1)*2/8,-1]),[1,-1]],g=m.length,ee=new c,v=[];for(let e=0;e<64;e++)for(let t=0;t<g;t++){let n=e*g+t,r=e*g+(t+1)%g;v.push(n,r,n+g,r,r+g,n+g)}for(let e=1;e<g-1;e++){let t=64*g;v.push(0,e+1,e,t,t+e,t+e+1)}let y=new h(new Float32Array(65*g*3),3),re=y.clone();ee.setIndex(v),ee.setAttribute(`position`,y),ee.setAttribute(`color`,re),A(t,ee,new se({side:2,vertexColors:!0,flatShading:!0}));let ie=new ae(new d(new te(1,1,1)),new s({color:0xdbe0ff,dashSize:.021,gapSize:.017,transparent:!0,opacity:.58}));ie.computeLineDistances(),t.add(ie);let oe=ec(t,[new cs,new cs],0xffc574,1,!0);Object.assign(oe.material,{dashSize:1.6,gapSize:1});let x=Array.from({length:9},()=>ec(t,Array.from({length:5},()=>new cs),1053995,1)),ce=Array.from({length:9},()=>A(t,new r(.92,16,10),us(0xe9edff))),S=ec(t,Array.from({length:65},()=>new cs),6684639,1,!0);Object.assign(S.material,{dashSize:1.7,gapSize:.8});let le=A(t,new r(1.12),us(0xffce82)),C=new ne,ue=``;return{root:e,group:t,update:function(e){let{arm:n,beat:r,zoom:i,probe:a,elements:s,wire:c}=e.i,u=[JSON.stringify(n),r.scene,i,a,s,c,e.i.progress===185].join(`,`);if(u===ue)return;ue=u;let{u:d,fit:p,ref:h}=e.beam,{h:_,b:v,L:b}=n;t.position.x=-b*.45,o.scale.set(1,_/5,v/20),l.position.set(n.s*b,-d[n.s*16]*i+_/2+1.5,0),f.position.copy(l.position),f.position.y+=4,f.visible=n.F>0,f.scale.y=.6+.4*n.F/2.5,ie.scale.set(b,_,v),ie.position.x=b/2,ie.visible=c;let te=oe.geometry.attributes.position;for(let e=0;e<2;e++)te.setXYZ(e,b-27+37*e,-n.target*i,v/2+.7);te.needsUpdate=!0,tc(oe),oe.frustumCulled=!1;let ne=[`section`,`arm`,`mesh`,`overlay`].includes(r.scene),ae=r.scene===`overlay`||r.scene===`fit`&&e.i.progress===185;S.visible=!!p&&ae;for(let e=0;e<=64;e++){let t=b*e/64,{w:a,slope:o}=nr(n,d,t),c=Math.atan(i*o),l=Math.cos(c),u=Math.sin(c);S.visible&&S.geometry.attributes.position.setXYZ(e,t,-nr(n,p.u,t).w*i,v/2+.3);for(let o=0;o<g;o++){let[s,c]=m[o],d=_*s/2,f=e*g+o;y.setXYZ(f,t+u*d,-i*a+l*d,c*v/2);let p=ln(n,t,d);ne?C.copy(cc).lerp(p>0?sc:oc,h.peak?Math.abs(p)/h.peak:0):C.set(0x9995f6),r.scene===`mesh`&&e>=16&&e<=24&&C.lerp(sc,.5),re.setXYZ(f,C.r,C.g,C.b)}if(e%8==0){let n=ce[e/8],r=x[e/8];n.visible=r.visible=s,n.position.set(t,-a*i,v/2+.2);let o=r.geometry.attributes.position;[0,8,9,17,0].forEach((t,n)=>o.setXYZ(n,y.getX(e*g+t),y.getY(e*g+t),y.getZ(e*g+t))),o.needsUpdate=!0,r.frustumCulled=!1}}y.needsUpdate=re.needsUpdate=!0,ee.computeBoundingSphere(),S.geometry.attributes.position.needsUpdate=!0,tc(S),S.frustumCulled=!1,le.position.set(a*b,-i*nr(n,d,a*b).w,v/2+.6),le.visible=a!==1}}}var uc=Math.PI/180,dc=6,el=class{canvas;renderer;scene=new t;camera=new a(25,1,.1,120);sphere=rc();toggle=ic();arm=lc();key=``;lost=!1;yaw=0;pitch=0;scale=1;constructor(e,t){this.canvas=e;let n=e.getContext(`webgl2`,{antialias:!0,alpha:!0});n&&(this.renderer=new v({canvas:e,context:n,alpha:!0,antialias:!0}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,t()}),e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1,this.key=``,t()})),this.camera.position.z=dc*.5/Math.tan(12.5*uc),this.scene.add(this.sphere.root,this.toggle.root,this.arm.root,new ee(0xe6efff,7831994,1.7));for(let[e,t,n,r,i]of[[-4,7,5,2.45,0xe4f4ff],[5,2,-3,3,0x98baff],[0,-4,2,.6,0xd8ccff]]){let a=new ie(i,r);a.position.set(e,t,n),this.scene.add(a)}}reset(){this.pitch=this.yaw=0,this.scale=1}dispose(){let e=new Set;this.scene.traverse(t=>{(t instanceof x||t instanceof m||t instanceof n)&&(t.geometry.dispose(),e.has(t.material)||(t.material.map?.dispose(),t.material.dispose(),e.add(t.material)))}),this.renderer?.dispose()}draw(t,n,r,i,a=!1){let o=this.canvas,s=o.clientWidth||1,c=o.clientHeight||1,l=s/c,u=l<1.12,{i:d,q:f}=t,{beat:p,arm:m}=d,h=p.scene,g=h===`bench`,_=h===`bit`||h===`register`,ee=no.includes(h),v=g||_||h===`arm`,y=h===`fit`||h===`overlay`,b=!_&&!ee&&![`chip`,`bell`].includes(h)||h===`fit`||h===`overlay`,{root:te}=this.sphere,{root:ne}=this.toggle,{root:re}=this.arm;te.visible=b,ne.visible=g||_,re.visible=ee;let ie=g&&u&&i,ae=g?.5:y?u?.19:.237:u?.5:.263,oe=g?u?ie?.31:.32:.475:y?u?.141:.219:u?.23:.47,se=g?u?Math.min(ie?.235:.197,.3*l):Math.min(.34,.14*l):y?u?.084:.16:u?Math.min(.158,.26*l):Math.min(.32,.174*l),x=g?u?.23:.169:u?.5:.27,ce=g?u?.783:.493:u?.262:.474,C=g?u?Math.min(.11,.165*l):Math.min(.229,.108*l):u?Math.min(.16,.27*l):Math.min(.28,.153*l),ue=v||h===`mesh`&&n<654,de=u?.5:ue?.51:.285,et=y?u?.323:.64:u?ue?.3:.235:ue?.47:.48,w=u?Math.min(.675,(y?.42:.9)/l):ue?Math.min(.63,1.7/l):Math.min(.355,(y?.87:1.04)/l),tt=Math.min(w,(u?.4:.74)/((.26+Math.abs(t.beam.tip)*d.zoom/m.L)*l)),nt=S((n-p.at)/1.35),rt=r?1:nt*nt*(3-2*nt),it=h===`phase`&&p.at===320||h===`sign`&&p.at===730?1+(p.camera-1)*(rt-1):1,T=g&&!r&&d.bit===+(n>=4&&n<8)?Math.max(le(n,3.6,4.32)*+(n<8),0):d.bit,at=f.vector,ot=!!this.renderer&&!this.lost,st=[s,c,h,at.join(),T,it,ee?JSON.stringify([m,d.zoom,d.probe,d.elements,d.wire,ue,d.progress===185]):``,this.yaw,this.pitch,this.scale,ie,a,ot].join(`/`);if(this.key!==st){this.key=st;let e=this.camera.position.z;if(this.camera.aspect=l,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.camera.zoom=it,this.camera.updateProjectionMatrix(),this.renderer&&ot){let e=Math.min(window.devicePixelRatio,1.7,Math.sqrt(31e5/(s*c)));(o.width!==Math.floor(s*e)||o.height!==Math.floor(c*e))&&(this.renderer.setPixelRatio(e),this.renderer.setSize(s,c,!1))}let n=(t,n,r,i,a,o)=>{t.position.set((n-.5)*dc*l,(.5-r)*dc,0),t.scale.setScalar(i*dc*this.scale),t.rotation.set(a+this.pitch+Math.atan(t.position.y/e),o+this.yaw-Math.atan(t.position.x/e),0,`YXZ`)};b&&(a?n(te,.5,.5,Math.min(.359,.34*l),0,0):n(te,ae,oe,se,0,0),this.sphere.update(at)),ne.visible&&(a?n(ne,.5,.48,Math.min(.35,.29*l),-.59,-.22):n(ne,x,ce,C,-.59,-.22),this.toggle.update(T)),ee&&(a?n(re,.52,.46,Math.min(.76*l,1.45)/m.L,.36,-.24):n(re,de,et,tt*l/m.L,.29,-.18),this.arm.update(t)),ot?this.renderer.render(this.scene,this.camera):this.scene.updateMatrixWorld()}let ct=(t,n,r,i)=>{let a=new e(n,r,i).applyMatrix4(t.matrixWorld).project(this.camera);return{x:(a.x+1)*.5,y:(1-a.y)*.5}},lt=(e,t,n)=>ct(this.sphere.map,e,t,n),ut=(e,t,n=m.b/2)=>ct(this.arm.group,e,t,n);return{w:s,h:c,aspect:l,hasGL:ot,small:u,s:h,bench:g,arm:ee,shownSphere:b,bit:_,trip:ie,x:ae,y:oe,r:se,sx:x,sy:ce,sr:C,span:tt,ax:de,ay:et,widePart:ue,vec:at,point:lt,locate:ut,curve:e=>Array.from({length:41},(t,n)=>{let r=n*m.L/40,i=ut(r,-d.zoom*nr(m,e,r).w);return(n?`L`:`M`)+(i.x*s).toFixed(2)+` `+(i.y*c).toFixed(2)}).join(` `)}}},tl={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},nl=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=nl(e);r.appendChild(t)}),r},rl=(e,t={})=>nl([`svg`,{...tl,...t},e]),il={Check:[[`path`,{d:`M20 6 9 17l-5-5`}]],Play:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],Pause:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],SkipBack:[[`path`,{d:`M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z`}],[`path`,{d:`M3 20V4`}]],SkipForward:[[`path`,{d:`M21 4v16`}],[`path`,{d:`M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`}]],RotateCcw:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],RotateCw:[[`path`,{d:`M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}]],Repeat:[[`path`,{d:`m17 2 4 4-4 4`}],[`path`,{d:`M3 11v-1a4 4 0 0 1 4-4h14`}],[`path`,{d:`m7 22-4-4 4-4`}],[`path`,{d:`M21 13v1a4 4 0 0 1-4 4H3`}]],Volume2:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],VolumeX:[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],Maximize:[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],Minimize:[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],Keyboard:[[`path`,{d:`M10 8h.01`}],[`path`,{d:`M12 12h.01`}],[`path`,{d:`M14 8h.01`}],[`path`,{d:`M16 12h.01`}],[`path`,{d:`M18 8h.01`}],[`path`,{d:`M6 8h.01`}],[`path`,{d:`M7 16h10`}],[`path`,{d:`M8 12h.01`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`}]],Compass:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`}]],List:[[`path`,{d:`M3 5h.01`}],[`path`,{d:`M3 12h.01`}],[`path`,{d:`M3 19h.01`}],[`path`,{d:`M8 5h13`}],[`path`,{d:`M8 12h13`}],[`path`,{d:`M8 19h13`}]],BookOpen:[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],CodeXml:[[`path`,{d:`m18 16 4-4-4-4`}],[`path`,{d:`m6 8-4 4 4 4`}],[`path`,{d:`m14.5 4-5 16`}]],Sigma:[[`path`,{d:`M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2`}]],Captions:[[`rect`,{width:`18`,height:`14`,x:`3`,y:`5`,rx:`2`,ry:`2`}],[`path`,{d:`M7 15h4m4 0h2M7 11h2m4 0h4`}]],ChevronRight:[[`path`,{d:`m9 18 6-6-6-6`}]],ChevronLeft:[[`path`,{d:`m15 18-6-6 6-6`}]],Search:[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],X:[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Settings2:[[`path`,{d:`M14 17H5`}],[`path`,{d:`M19 7h-9`}],[`circle`,{cx:`17`,cy:`17`,r:`3`}],[`circle`,{cx:`7`,cy:`7`,r:`3`}]],Rotate3d:[[`path`,{d:`m15.194 13.707 3.814 1.86-1.86 3.814`}],[`path`,{d:`M16.472 7.528A5 10 0 1 0 13 21.798`}],[`path`,{d:`M21.798 11A10 5 0 1 0 19 15.57`}]],Undo2:[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]],Download:[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],ArrowRight:[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],ChevronsRight:[[`path`,{d:`m6 17 5-5-5-5`}],[`path`,{d:`m13 17 5-5-5-5`}]],GraduationCap:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],FlaskConical:[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`}],[`path`,{d:`M6.453 15h11.094`}],[`path`,{d:`M8.5 2h7`}]]},j=e=>rl(il[e],{width:19,height:19,"stroke-width":1.75,"aria-hidden":`true`}).outerHTML,M=e=>document.querySelector(e),al=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),N=(e,t,n,r=``)=>`<button type="button" data-do="${e}" aria-label="${t}" title="${t}" ${r}>${n}</button>`,P=(e,t=2)=>Math.abs(e)<.5*10**-t?0 .toFixed(t):e.toFixed(t),F=e=>+(e*100).toFixed(1)+`%`,ol=e=>`<div class="equation">${ce.renderToString(e,{throwOnError:!1,displayMode:!0})}</div>`,I=(e,t,n,r=``,i)=>`<div class="place ${r}" style="left:${100*e}%;top:${100*t}%;${i?`width:`+i*100+`%`:``}">${n}</div>`,L=(e,t,n,r)=>`<svg class="chart" viewBox="0 0 ${e} ${t}" role="img" aria-label="${r}">${n}</svg>`,R=(e,t,n,r,i=`currentColor`,a=``,o=1)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="${i}" stroke-width="${o}" stroke-dasharray="${a}"/>`,z=(e,t,n,r=`currentColor`,i=`middle`,a=13)=>`<text x="${e}" y="${t}" text-anchor="${i}" fill="${r}" font-size="${a}">${n}</text>`,B=`#b49aff`,V=`#5de3d1`,H=`#ff897a`,sl=`#ffcb87`,cl=(e,t=B)=>`<span class="track"><i style="width:${F(e)};background:${t}"></i></span>`,ll={};for(let[e,t]of Object.entries({"math/beam":`export interface Arm {
  L: number
  b: number
  h: number
  E: number
  F: number
  s: number
  target: number
  short: number
  measured: number | null
}
export const base: Arm = {
  L: 100,
  b: 20,
  h: 5,
  E: 2000,
  F: 2.5,
  s: 1,
  target: 1.2,
  short: 0.1,
  measured: null,
}
export const density = 0.00125,
  layer = 0.2
export type Matrix = number[][]
export type System = { K: Matrix; f: number[] }
export const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)
export const mv = (A: Matrix, x: number[]) => A.map((row) => dot(row, x))
export const subtract = (a: number[], b: number[]) => a.map((v, i) => v - b[i])
export const inertia = ({ b, h }: Arm) => (b * h ** 3) / 12
export function check(p: Arm) {
  if (
    ![p.L, p.b, p.h, p.E, p.F, p.s, p.target, p.short].every(Number.isFinite) ||
    Math.min(p.L, p.b, p.h, p.E, p.target) <= 0 ||
    p.F < 0 ||
    ![0.25, 0.5, 0.75, 1].includes(p.s) ||
    p.short < 0 ||
    p.short >= 4
  )
    throw new RangeError('Check dimensions, material and applied force.')
}
// @show reference
export function reference(p: Arm) {
  const { L, b, h, E, F, s } = p,
    a = L * s,
    I = inertia(p)
  return {
    tip: (F * a * a * (3 * L - a)) / (6 * E * I),
    slope: (F * a * a) / (2 * E * I),
    peak: (6 * F * a) / (b * h * h),
    mass: density * L * b * h,
    I,
  }
}
export function stress(p: Arm, x: number, z: number) {
  // z is the physical height above the neutral axis in mm.
  const moment = p.F * Math.max(p.s * p.L - x, 0)
  return (moment * z) / inertia(p)
}
// @end
// @show assemble
export function element(l: number) {
  return [
    [12, 6 * l, -12, 6 * l],
    [6 * l, 4 * l * l, -6 * l, 2 * l * l],
    [-12, -6 * l, 12, -6 * l],
    [6 * l, 2 * l * l, -6 * l, 4 * l * l],
  ]
}
export function assemble(p: Arm): System {
  check(p)
  const l = p.L / 8,
    factor = (p.E * inertia(p)) / l ** 3
  const K: Matrix = Array.from({ length: 18 }, () => Array(18).fill(0))
  const f = Array(18).fill(0)
  for (let j = 0; j < 8; j++)
    element(l).forEach((row, i) =>
      row.forEach((v, k) => {
        K[2 * j + i][2 * j + k] += factor * v
      }),
    )
  f[2 * 8 * p.s] = p.F
  return { K: K.slice(2).map((row) => row.slice(2)), f: f.slice(2) }
}
// @end
// @show solve
// Cholesky factorization of a symmetric positive definite block
export function factor(K: Matrix) {
  const L = K.map((row) => row.slice())
  for (let i = 0; i < L.length; i++)
    for (let j = 0; j <= i; j++) {
      let x = K[i][j]
      for (let k = 0; k < j; k++) x -= L[i][k] * L[j][k]
      if (i === j && !(x > 0)) throw Error('Singular stiffness')
      L[i][j] = i === j ? Math.sqrt(x) : x / L[j][j]
    }
  return (f: number[]) => {
    const u = f.slice()
    for (let i = 0; i < u.length; i++) {
      for (let j = 0; j < i; j++) u[i] -= L[i][j] * u[j]
      u[i] /= L[i][i]
    }
    for (let i = u.length - 1; i >= 0; i--) {
      for (let j = i + 1; j < u.length; j++) u[i] -= L[j][i] * u[j]
      u[i] /= L[i][i]
    }
    return u
  }
}
export function direct({ K, f }: System) {
  return [0, 0, ...factor(K)(f)]
}
// @end
// @show shape
export function shape(p: Arm, u: number[], x: number) {
  const l = p.L / 8,
    i = Math.min(7, Math.floor(x / l)),
    t = x / l - i
  const w = u[2 * i],
    r = u[2 * i + 1],
    W = u[2 * i + 2],
    R = u[2 * i + 3]
  const c = 3 * (W - w) - l * (2 * r + R),
    d = 2 * (w - W) + l * (r + R)
  return {
    w: w + t * (l * r + t * (c + t * d)),
    slope: r + (2 * c * t + 3 * d * t * t) / l,
    curvature: (2 * c + 6 * d * t) / l ** 2,
  }
}
// @end
// @show sweep
export function sweep(p: Arm) {
  check(p)
  const points = Array.from({ length: 16 }, (_, i) => {
    const n = i + 20,
      h = n * layer
    const { mass, tip } = reference({ ...p, h })
    const thin = reference({ ...p, h: h - p.short }).tip
    return { n, h, tip, thin, mass }
  })
  return {
    points,
    nominal: points.find((v) => v.tip <= p.target),
    robust: points.find((v) => v.tip <= p.target && v.thin <= p.target),
  }
}
// @end
`,"lab/job":`import { gate, H, phase, ry, zero, probabilities, repeat } from '../math/quantum'
import { base, assemble, direct, layer, sweep } from '../math/beam'
import { direction, hybrid, recover } from '../math/solver'
import { alignment } from '../math/applications'
import { equipment } from './bench'

export type Job = {
  task: 'arm' | 'phase'
  basis: 'Z' | 'X' | 'both'
  phase: number
  sign: number
  shots: number
  seed: number
  position: number
  layers: number
  shortfall: number
}
export function defaultJob(): Job {
  return {
    task: 'arm',
    basis: 'both',
    phase: 180,
    sign: 1,
    shots: 512,
    seed: 42,
    position: 1,
    layers: 30,
    shortfall: 0.1,
  }
}
const rad = Math.PI / 180
// A reproducible offset of one simulated retarder, in degrees.
const bias = 30
export function calibrate(kit: number[], trim: number) {
  equipment(kit)
  if (!Number.isInteger(trim / 15) || Math.abs(trim) > 90) throw RangeError('Use a marked trim position.')
  const residual = bias + trim
  const readings = [0, 90, 180].map((degrees, i) => alignment(residual + degrees, 512, 104 + i))
  const [bright, quarter, dark] = readings.map((r) => r.counts[0] / 512)
  const angle = Math.atan2(1 - 2 * quarter, bright - dark) / rad
  const suggested = Math.max(-90, Math.min(90, trim - 15 * Math.round(angle / 15)))
  return {
    trim,
    readings,
    angle,
    suggested,
    pass: bright >= 0.99 && dark <= 0.01,
    shots: 512,
    seeds: [104, 105, 106],
  }
}
export function apparatus(job: Job) {
  const arm = { ...base, h: job.layers * layer, s: job.position, short: job.shortfall }
  const fit = job.task === 'arm' ? hybrid(arm)! : null
  const angle = fit ? fit.best.angle * job.sign : Math.PI / 2
  const degrees = fit ? 0 : job.phase
  return { arm, fit, angle, degrees }
}
// @show opticalJob
export function acquire(job: Job, trim: number) {
  const { angle, degrees } = apparatus(job)
  function setting(basis: 'X' | 'Z') {
    const make = () => {
      const prepared = gate(zero(), job.task === 'arm' ? ry(angle) : H)
      const state = gate(prepared, phase((degrees + bias + trim) * rad))
      return basis === 'X' ? gate(state, H) : state
    }
    const exact = probabilities(make())
    const counts = repeat(() => [make()], job.shots, job.seed, basis === 'X' ? 82 : 81)
    return { basis, exact, counts, contrast: (counts[0] - counts[1]) / job.shots }
  }
  return {
    z: job.basis === 'X' ? null : setting('Z'),
    x: job.basis === 'Z' ? null : setting('X'),
  }
}
// @end
export function runJob(kit: number[], trim: number, input: Job) {
  const components = equipment(kit)
  const calibration = calibrate(kit, trim)
  if (!calibration.pass) throw Error('Calibrate the retarder before running a job.')
  const job = { ...input }
  if (
    !['phase', 'arm'].includes(job.task) ||
    !['Z', 'X', 'both'].includes(job.basis) ||
    ![64, 512, 4096].includes(job.shots) ||
    !Number.isSafeInteger(job.seed) ||
    ![-1, 1].includes(job.sign) ||
    !Number.isInteger(job.layers) ||
    job.layers < 20 ||
    job.layers > 35 ||
    !Number.isFinite(job.phase) ||
    Math.abs(job.phase) > 360
  )
    throw RangeError('Choose a supported setting.')
  const { angle, degrees, arm, fit } = apparatus(job)
  const { z, x } = acquire(job, trim)
  const v = z && x && fit ? direction(x.contrast, z.contrast) : null
  const estimate = v && fit ? recover(fit.system, v) : null
  const ranking = fit ? sweep(arm) : null
  return {
    model:
      'Ideal 810 nm single-photon polarization simulation. Accepted heralds only. No optical losses, dark counts or noise beyond sampling.',
    components,
    calibration,
    job,
    preparation: { wavePlateDegrees: angle / (4 * rad), rotationRadians: angle, phaseDegrees: degrees },
    z,
    x,
    shotsUsed: job.shots * (job.basis === 'both' ? 2 : 1),
    engineering:
      fit && ranking
        ? {
            assumptions:
              'Linear Euler–Bernoulli beam, homogeneous solid, fixed root. Static 2.50 N load. No fixture or sensor stiffness or mass. One thickness scenario.',
            units: { dimensions: 'mm', E: 'MPa', F: 'N', mass: 'g', s: 'fraction of span', slope: 'rad' },
            arm,
            estimate,
            idealTip: fit.q[0],
            fitCircuits: fit.evaluations,
            directTip: direct(assemble(arm))[16],
            nominal: ranking.nominal,
            lightest: ranking.robust ?? null,
            selected: ranking.points[job.layers - 20],
          }
        : null,
  }
}
export type Report = ReturnType<typeof runJob>
`,"math/applications":`import { paths, odds, repeat, pair } from './quantum'
import { base, sweep, direct, assemble, type Arm } from './beam'
import { hybrid, sampled } from './solver'

// @show alignment
export function alignment(degrees: number, shots: number, seed: number) {
  const phi = (degrees * Math.PI) / 180
  const make = () => paths(phi).after
  const exact = odds(make())
  const counts = repeat(make, shots, seed, 301)
  const leakage = counts[1] / shots
  return { exact, counts, leakage, adjust: leakage > 0.01 }
}
// @end
// @show sourceCheck
export function sourceCheck(mixture: boolean, shots: number, seed: number) {
  function measurePair(x: boolean) {
    const make = () => pair(mixture, x)
    const counts = repeat(make, shots, seed, x ? 303 : 302)
    return { exact: odds(make()), counts, mismatches: counts[1] + counts[2] }
  }
  return { zz: measurePair(false), xx: measurePair(true) }
}
// @end
// @show audit
export function audit(arm: Arm, shots: number, seed: number) {
  const directTip = direct(assemble(arm))[16]
  const fit = hybrid(arm)
  if (!fit) return null
  const { x, z, estimate } = sampled(fit, shots, seed)
  const difference = estimate ? Math.abs(estimate.q[0] - directTip) : null
  return { x, z, directTip, ideal: fit.q[0], estimate, difference }
}
// @end
// @show printPlan
export function printPlan(shortfall: number) {
  const { nominal, robust } = sweep({ ...base, short: shortfall })
  return { nominal, robust, extraLayers: robust && nominal ? robust.n - nominal.n : null }
}
// @end
`,"math/tracks":`import { gate, fresh, H, ry, type Gate, probabilities, repeat } from './quantum'

// One depth-one alternating cost/mixer circuit for a two-vertex cut.
// The cost phase is diagonal in 00, 01, 10, 11 order.
// @show slots
export function slots(degrees: number, mix = 1) {
  const phi = (degrees * Math.PI) / 180
  const initial = gate(
    gate(
      [
        [1, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
      H,
    ),
    H,
    1,
  )
  const halfPhase: [number, number] = [Math.cos(phi) / 2, -Math.sin(phi) / 2]
  const marked = initial.map((z, i) => (i === 1 || i === 2 ? halfPhase : z))
  const beta = (mix * Math.PI) / 8
  const c = Math.cos(beta),
    s = Math.sin(beta)
  const mixer: Gate = [
    [c, 0],
    [0, -s],
    [0, -s],
    [c, 0],
  ]
  const p = probabilities(gate(gate(marked, mixer), mixer, 1))
  return { p, separate: p[1] + p[2] }
}
// @end

// @show loss
export function loss(percent: number, cost: number, n = 256) {
  const p = percent / 100
  const angle = 2 * Math.asin(Math.sqrt(p))
  const make = () => [gate(fresh(), ry(angle))]
  const count = repeat(make, n, 42, 407)[1]
  return { angle, count, estimate: (cost * count) / n, exact: cost * p }
}
// @end

// @show energy
export function energy(degrees: number) {
  // Two sites with a unit bias and unit coupling, in model units.
  // H_model = [[1, -1], [-1, -1]] = Z - X.
  const prepare = () => gate(fresh(), ry((degrees * Math.PI) / 180))
  const [a, b] = probabilities(prepare())
  const [plus, minus] = probabilities(gate(prepare(), H))
  const z = a - b,
    x = plus - minus
  return { z, x, value: z - x, minimum: -Math.SQRT2 }
}
// @end
`,"math/quantum":`// Pure vectors are indexed in ket order. Wire 0 is the most significant bit.
export type Complex = [number, number]
export type State = Complex[]
export type Gate = [Complex, Complex, Complex, Complex]
export type Ensemble = State[] // equal statistical weights
export const tau = 2 * Math.PI
const real = (x: number): Complex => [x, 0]
export const zero = (): State => [real(1), real(0)]
export const fresh = (bit = 0) => (bit ? gate(zero(), X) : zero())
export const add = ([a, b]: Complex, [c, d]: Complex): Complex => [a + c, b + d]
export const mul = ([a, b]: Complex, [c, d]: Complex): Complex => [a * c - b * d, a * d + b * c]
const r = Math.SQRT1_2
export const X: Gate = [real(0), real(1), real(1), real(0)]
// @show gates
export const H: Gate = [real(r), real(r), real(r), real(-r)]
export const Z: Gate = [real(1), real(0), real(0), real(-1)]
export const phase = (p: number): Gate => [real(1), real(0), real(0), [Math.cos(p), Math.sin(p)]]
export function ry(g: number): Gate {
  const c = Math.cos(g / 2),
    s = Math.sin(g / 2)
  return [real(c), real(-s), real(s), real(c)]
}
export function gate(state: State, matrix: Gate, wire = 0): State {
  const mask = state.length >> (wire + 1)
  return state.map((_, i) => {
    const row = i & mask ? 2 : 0
    return add(mul(matrix[row], state[i & ~mask]), mul(matrix[row + 1], state[i | mask]))
  })
}
// @end
export function globalPhase(state: State, p: number) {
  return state.map((z) => mul(z, [Math.cos(p), Math.sin(p)]))
}
// @show born
export const probabilities = (s: State) => s.map(([a, b]) => a * a + b * b)
export function bloch([[a, b], [c, d]]: State) {
  return [2 * (a * c + b * d), 2 * (a * d - b * c), a * a + b * b - c * c - d * d]
}
export function prepare(theta: number, phi: number) {
  return gate(gate(zero(), ry(theta)), phase(phi))
}
// @end
export const inH = (e: Ensemble) => e.map((s) => gate(s, H))
export const mixed = (): Ensemble => [fresh(0), fresh(1)]
export const odds = (e: Ensemble) =>
  e
    .map(probabilities)
    .reduce((a, b) => a.map((x, i) => x + b[i]))
    .map((x) => x / e.length)
// @show phase
export function paths(phi: number, ignored = false) {
  const afterPhase = gate(gate(zero(), H), phase(phi))
  // Ignoring a Z readout here leaves equal classical weights.
  const before = ignored ? mixed() : [afterPhase]
  return { before, after: inH(before) }
}
export function contributions([a, b]: State, port: number) {
  const first = mul(H[2 * port], a),
    second = mul(H[2 * port + 1], b)
  return { first, second, sum: add(first, second) }
}
// @end
// @show bell
export function cnot(s: State): State {
  return [s[0], s[1], s[3], s[2]]
}
export function pair(classical: boolean, xBasis: boolean): Ensemble {
  const start = [1, 0, 0, 0].map(real)
  const bell = cnot(gate(start, H, 0))
  const ensemble = classical ? [start, [0, 0, 0, 1].map(real)] : [bell]
  return xBasis ? ensemble.map((s) => gate(gate(s, H, 0), H, 1)) : ensemble
}
// @end
// Stateless indexed counter hash, so a seek never consumes random numbers.
export function random(seed: number, id: number, index: number) {
  let x = seed ^ Math.imul(id + 1, 0x9e3779b1) ^ Math.imul(index + 1, 0x85ebca6b)
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d)
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b)
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
}
// @show measure
export function measure(state: State, draw: number) {
  const p = probabilities(state)
  let i = 0
  while (i < p.length - 1 && draw >= p[i]) draw -= p[i++]
  return { value: i, state: p.map((_, j) => real(+(j === i))) }
}
export function repeat(make: () => Ensemble, n: number, seed: number, id: number) {
  const counts = make()[0].map(() => 0)
  for (let i = 0; i < n; i++) {
    const e = make()
    const copy = e[Math.floor(random(seed, id * 2, i) * e.length)]
    counts[measure(copy, random(seed, id * 2 + 1, i)).value]++
  }
  return counts
}
// @end
`,"math/solver":`import { assemble, check, dot, factor, mv, subtract, type Arm, type Matrix } from './beam'
import { zero, gate, H, ry, probabilities, repeat, tau } from './quantum'
// @show condense
export function reduce(p: Arm) {
  const { K, f } = assemble(p)
  const interior = K.slice(0, 14)
  const solve = factor(interior.map((r) => r.slice(0, 14)))
  const Kir = interior.map((r) => r.slice(14)),
    fi = f.slice(0, 14)
  const kr = K.slice(14),
    Kri = kr.map((r) => r.slice(0, 14))
  const g = subtract(f.slice(14), mv(Kri, solve(fi)))
  const S = kr.map((r, i) => r.slice(14).map((x, j) => x - dot(Kri[i], solve(Kir.map((row) => row[j])))))
  const T = [1, 1 / p.L]
  const A = S.map((r, i) => r.map((x, j) => x * T[i] * T[j]))
  const d = g.map((x, i) => x * T[i])
  function reconstruct(q: number[]) {
    const ur = [q[0], q[1] / p.L]
    return [0, 0, ...solve(subtract(fi, mv(Kir, ur))), ...ur]
  }
  return { A, d, S, g, reconstruct }
}
// @end
export type Reduced = ReturnType<typeof reduce>
export const trial = (angle: number) => gate(zero(), ry(angle))
// @show read
export function direction(X: number, Z: number) {
  if (!X && !Z) return null
  const eta = Math.atan2(X, Z)
  return [Math.cos(eta / 2), Math.sin(eta / 2)]
}
function expectation([p0, p1]: number[]) {
  return p0 - p1
}
export function read(angle: number) {
  const Z = expectation(probabilities(trial(angle)))
  const X = expectation(probabilities(gate(trial(angle), H)))
  return { X, Z, v: direction(X, Z)! }
}
// @end
// @show cost
export function evaluate(A: Matrix, d: number[], angle: number) {
  const { v, X, Z } = read(angle)
  const y = mv(A, v)
  const cost = (d[0] * y[1] - d[1] * y[0]) ** 2 / (dot(d, d) * dot(y, y))
  return { angle, v, X, Z, cost }
}
export function fit({ A, d }: Reduced) {
  const log: ReturnType<typeof evaluate>[] = []
  const step = tau / 128
  function test(angle: number) {
    const result = evaluate(A, d, angle)
    log.push(result)
    return result
  }
  const best = () => log.reduce((a, b) => (a.cost <= b.cost ? a : b))
  for (let i = 0; i < 128; i++) test(i * step)
  const center = best().angle
  // Extend periodically across the 0 / 2π seam.
  let a = center - step,
    b = center + step
  const ratio = (Math.sqrt(5) - 1) / 2
  let left = test(b - ratio * (b - a)),
    right = test(a + ratio * (b - a))
  for (let i = 0; i < 55; i++) {
    if (left.cost < right.cost) {
      b = right.angle
      right = left
      left = test(b - ratio * (b - a))
    } else {
      a = left.angle
      left = right
      right = test(a + ratio * (b - a))
    }
  }
  return { log, best: best() }
}
// @end
// @show recover
export function recover({ A, d, reconstruct }: Reduced, v: number[]) {
  const y = mv(A, v)
  const lambda = dot(y, d) / dot(y, y)
  const q = v.map((x) => lambda * x)
  const residual = Math.hypot(...subtract(mv(A, q), d)) / Math.hypot(...d)
  return { lambda, q, u: reconstruct(q), residual }
}
// @end
export function hybrid(p: Arm) {
  check(p)
  if (!p.F) return null
  const system = reduce(p),
    { log, best } = fit(system)
  return { ...recover(system, best.v), system, log, best, evaluations: 2 * log.length }
}
export type Hybrid = NonNullable<ReturnType<typeof hybrid>>
// @show sample
export function sampled(h: Hybrid, shots: number, seed: number) {
  const make = () => trial(h.best.angle)
  const z = repeat(() => [make()], shots, seed, 81)
  const x = repeat(() => [gate(make(), H)], shots, seed, 82)
  const v = direction(expectation(x) / shots, expectation(z) / shots)
  return { z, x, estimate: v ? recover(h.system, v) : null }
}
// @end
`,"lesson/state":`import { base, assemble, direct, sweep, reference, type Arm } from '../math/beam'
import { hybrid, sampled, type Hybrid } from '../math/solver'
import {
  X,
  H,
  Z,
  gate,
  odds,
  inH,
  globalPhase,
  paths,
  prepare,
  measure,
  random,
  fresh,
  mixed,
  pair,
  repeat,
  bloch,
  type Ensemble,
  type Gate,
} from '../math/quantum'
import { atTime } from './script'
import { clamp, ramp } from './clock'
export const pi = Math.PI
// @show bit
export function flip(bit: number) {
  return 1 - bit
}
export function register(n: number) {
  return n.toString(2).padStart(2, '0')
}
// @end
export const armScenes = ['arm', 'section', 'mesh', 'fit', 'overlay', 'sweep', 'end']
export const signed = 2 * Math.atan2(3, 2)
export function authored(t: number) {
  const beat = atTime(t),
    scene = beat.scene,
    arm = { ...base }
  let theta = pi / 3,
    phi = 0,
    common = 0,
    final = false,
    ignored = false,
    sign = 1,
    step = 0,
    shots = 256
  let bit = +((t >= 4 && t < 42) || (t >= 52 && t < 59) || (t >= 66 && t < 73) || (t >= 937 && t < 939))
  const reg = t < 90 ? Math.floor(clamp((t - 80) / 10, 0, 0.999) * 4) : 2
  if (scene === 'register') bit = reg % 2
  if (scene === 'bench') theta = pi * 0.325
  const rng = (a: number, b: number) => ramp(t, a, b)
  if (scene === 'sphere') {
    theta =
      t < 160
        ? (pi / 2) * rng(116, 123)
        : t < 169
          ? 0
          : t < 177
            ? pi
            : (rng(184, 194) * pi) / 2 - (rng(210, 214) * pi) / 6
  }
  if (scene === 'phase') {
    theta = pi / 2
    step = t < 300 ? 2 : t < 303 ? 0 : t < 308 ? 1 : t < 320 ? 2 : 3
    phi =
      t < 300
        ? pi * rng(270, 286)
        : t < 345
          ? (pi / 2) * (rng(308, 313) - rng(340, 345))
          : t < 374
            ? pi * rng(354, 364)
            : t < 390
              ? pi * (1 - rng(378, 388))
              : t < 744
                ? pi * +(t >= 741)
                : pi * rng(940, 944)
    common = t < 300 ? pi * rng(288, 293) : 0
    ignored = t >= 374 && t < 390
    final = step === 3
  }
  if (scene === 'compare') {
    final = t < 45 ? t >= 20 : false
    shots = Math.floor(256 * (t < 45 ? rng(8, 17) : rng(242, 255)))
  }
  if (scene === 'bell') {
    step = t < 463 ? 0 : t < 467 ? 1 : 2
    final = t >= 490
    shots = Math.floor(256 * (final ? rng(490, 496) : rng(475, 488)))
  }
  if (scene === 'matrix') {
    step = t < 408 ? 0 : t < 425 || t >= 448 ? 1 : 2
    theta = step === 1 ? pi / 2 : 0
    final = step === 2
  }
  if (scene === 'sign') {
    sign = (t >= 725 && t < 730) || (t >= 749 && t < 754) ? -1 : 1
    theta = signed * sign
    final = t >= 730
    step = final ? 3 : 2
  }
  if (t >= 505 && t < 560) {
    arm.F = base.F * rng(521, 529)
    arm.h = 5 + rng(551, 555)
  }
  if (t >= 560 && t < 635) {
    arm.b += 5 * (rng(587, 592) - rng(594, 596))
    arm.h += 2 * (rng(596, 604) - rng(611, 615))
    arm.s = t < 618 ? 1 : t < 621 ? 0.75 : 0.5
  }
  if (scene === 'overlay') {
    arm.h += rng(813, 817) - rng(819, 823)
    arm.s = t < 823 ? 1 : 0.5
  }
  if (scene === 'sweep' || scene === 'end')
    arm.h = 0.2 * (t >= 906 ? 31 : t >= 888 ? 30 : 20 + Math.floor(9 * rng(874, 884)))
  const progress = t < 773 ? 0 : t < 784 ? Math.round(128 * rng(773, 779) + 57 * rng(779, 784)) : 185
  if (scene === 'fit') theta = t < 720 ? 2.6 * rng(710, 719) : t < 764 ? signed : 1.1 + 2 * rng(764, 772)
  const mode =
    scene === 'compare'
      ? (t >= 25 && t < 34) || (t >= 237 && t < 258)
        ? 'minus'
        : (t >= 225 && t < 233) || t >= 258
          ? 'mixed'
          : 'pure'
      : 'pure'
  const once = t >= 135 && t < 142 ? 1 : 0
  return {
    beat,
    arm,
    bit,
    reg,
    theta,
    phi,
    common,
    final,
    step,
    sign,
    ignored,
    once,
    shots,
    progress,
    seed: 42,
    finite: t < 842 ? 64 : t < 849 ? 512 : 4096,
    probe: scene === 'mesh' && t < 664 ? 0.3125 : 1,
    zoom: 6,
    wire: true,
    elements: scene === 'mesh',
    mode,
    circuit: [] as string[],
    batch: false,
    compare: false,
    interactive: false,
  }
}
export type Inputs = ReturnType<typeof authored>
export const gates: Record<string, Gate> = { X, H, Z }
export function experiment(i: Inputs) {
  const scene = i.beat.scene
  let before: Ensemble = [prepare(i.theta, i.phi)]
  if (scene === 'phase')
    before = i.step === 0 ? [fresh()] : i.step === 1 ? paths(0).before : paths(i.phi, i.ignored).before
  if (scene === 'matrix') before = i.step ? [gate(fresh(), H)] : [fresh()]
  if (scene === 'compare') before = i.mode === 'mixed' ? mixed() : paths(i.mode === 'minus' ? pi : 0).before
  if (scene === 'bell') {
    const start: Ensemble = [
      [
        [1, 0],
        [0, 0],
        [0, 0],
        [0, 0],
      ],
    ]
    before =
      !i.interactive && i.step < 2 ? (i.step === 0 ? start : inH(start)) : pair(i.mode === 'mixed', false)
  }
  if (scene === 'bit' || scene === 'register') before = [fresh(i.bit)]
  if (i.mode === 'reset') before = [fresh()]
  if (i.common) before = before.map((s) => globalPhase(s, i.common))
  let after = i.final ? (scene === 'bell' ? pair(i.mode === 'mixed', true) : inH(before)) : before
  for (const name of i.circuit) after = after.map((s) => gate(s, gates[name]))
  return { before, after }
}
export function quantum(i: Inputs) {
  const { before, after } = experiment(i)
  let state = after,
    outcome: number | undefined
  for (let j = 0; j < i.once; j++) {
    const m = measure(state[Math.floor(random(i.seed, 100, j) * state.length)], random(i.seed, 101, j))
    outcome = m.value
    state = [m.state]
  }
  const p = odds(state)
  const vector = state.length === 1 && state[0].length === 2 ? bloch(state[0]) : [0, 0, 0]
  const counts = i.batch ? repeat(() => experiment(i).after, i.shots, i.seed, 21) : undefined
  return { before, after, state, p, vector, counts, outcome }
}
let prevKey = '',
  prev: ReturnType<typeof calculate>
function calculate(p: Arm) {
  const u = direct(assemble(p)),
    fit = hybrid(p),
    ref = reference(p)
  return {
    u,
    fit,
    ref,
    tip: u[16],
    slope: u[17],
    sweep: sweep(p),
    difference: fit ? Math.abs(fit.q[0] - u[16]) : 0,
  }
}
export function mechanics(p: Arm) {
  const key = JSON.stringify(p)
  if (prevKey !== key) {
    prev = calculate(p)
    prevKey = key
  }
  return prev
}
let sampleKey = '',
  last: ReturnType<typeof scatter>
function scatter(fit: Hybrid, i: Inputs) {
  return Array.from({ length: 16 }, (_, k) => sampled(fit, i.finite, i.seed + k))
}
export function samples(fit: Hybrid, i: Inputs) {
  const key = JSON.stringify([i.arm, i.seed, i.finite])
  if (key !== sampleKey) {
    last = scatter(fit, i)
    sampleKey = key
  }
  return last
}
export function snapshot(i: Inputs) {
  const beam = mechanics(i.arm)
  const entry = i.progress ? beam.fit?.log[i.progress - 1] : undefined
  const gamma = i.progress === 185 ? beam.fit?.best.angle : entry?.angle
  const input =
    gamma !== undefined && ['fit', 'overlay'].includes(i.beat.scene) ? { ...i, theta: gamma } : i
  return { i: input, beam, q: quantum(input) }
}
export type Frame = ReturnType<typeof snapshot>
`}))for(let n of t.matchAll(/\/\/ @show (\w+)\n([\s\S]*?)\/\/ @end/g)){let r=t.slice(0,n.index).split(`
`).length+1;ll[n[1]]={name:`src/`+e+`.ts · `+r,body:n[2].trimEnd()}}var ul=e=>al(e).replace(/(\/\/[^\n]*)|\b(const|for|of|new|let|return|export|function|if|while|else|null|number|boolean)\b|(\b\d+\b)/g,(e,t,n,r)=>t?`<em>`+t+`</em>`:n?`<b>`+n+`</b>`:`<i>`+r+`</i>`);function dl(e,t,n,r,i,a=``,o=2.6){return Math.hypot(n-e,r-t)<.02?`<circle cx="${n}" cy="${r}" r="4" fill="none" stroke="${i}" stroke-width="2"/>`:R(e,t,n,r,i,a,o)+`<path transform="translate(${n} ${r}) rotate(${Math.atan2(r-t,n-e)*180/k})" d="M0 0L-9 4L-9 -4Z" fill="${i}"/>`}function eu(e,t){let{first:n,second:r,sum:i}=li(e,t),a=t?V:B;function o([e,t],n,r=!1){let i=``;for(let n=0;n<=148;n++){let r=n/148,a=r*286,o=34-26*(e*Math.sin(4*k*r)+t*Math.cos(4*k*r));i+=(n?`L`:`M`)+a.toFixed(1)+` `+o.toFixed(1)}return`<path d="${i}" stroke="${n}" stroke-width="${r?1.4:2.5}" opacity="${r?.76:1}" fill="none" ${r?`stroke-dasharray="4 4"`:``}/>`}let s=Math.hypot(...i)**2,c=s>.500001?`Constructive`:s<.499999?`Destructive`:`Balanced`;return`<div class="wave" style="color:${a}"><div class="between"><span><b>${t?`−`:`+`}</b> ${c}</span><strong>${F(s)}</strong></div>
 ${L(286,68,R(0,34,286,34,`#506087`,`3 5`)+o(n,`#ccd4ff`,!0)+o(r,a,!0)+o(i,a)+dl(4,62,4+n[0]*80,62-n[1]*80,`#cbd2ed`,``,1.5)+dl(4+n[0]*80,62-n[1]*80,4+i[0]*80,62-i[1]*80,a,`3 1`,1.5),c+` amplitudes`)}
 <div class="meter"><span>${t}</span>${cl(s,a)}</div></div>`}function tu(e,t,n){let{first:r,second:i,sum:a}=li(e,t),o=t?V:B,s=Math.hypot(...a)**2,c=118+r[0]*93,l=66-r[1]*93,u=118+a[0]*93,d=66-a[1]*93,f=s>.50001?`Constructive`:s<.49999?`Destructive`:`Balanced`;return L(350,138,R(9,66,229,66,`#414e6e`)+R(118,4,118,130,`#414e6e`)+`<circle cx="118" cy="66" r="48" fill="none" stroke="#334165" stroke-dasharray="2 4"/>`+dl(118,66,c,l,`#eef1ff`)+(n>0?dl(c,l,u,d,o,`5 2`):``)+(n>1?dl(118,75,u,d+9,H,``,3):``)+z(245,44,`Output `+t,o,`start`,14)+z(245,68,t?`a − b`:`a + b`,`#ccd3e6`,`start`,17)+(n>2?z(245,95,F(s),`white`,`start`,21)+z(245,116,f,o,`start`,13):``),`Output `+t+` contributions `+r.map(e=>P(e))+` and `+i.map(e=>P(e))+` · `+F(s))}var nu=(e,t)=>`<div class="circuit"><span>|0⟩</span>`+e.map((e,n)=>`<b class="${n<t?`lit`:``}">${e}</b>`).join(``)+`</div>`;function ru(e,t,n,r,i){let a=si(e),o=ta(()=>e.map(e=>e.slice()),t,n,r);return`<div class="hist"><h3>${i}</h3>${a.map((e,n)=>`<div class="meter"><span>${a.length===4?to(n):n}</span>${cl(t?o[n]/t:0,n%2?V:B)}<b>${o[n]}</b><small>${F(e)}</small></div>`).join(``)}</div>`}function iu(e,t,n){let{q:r,i}=e,{s:a,small:o,x:s,y:c,r:l,sx:u,sy:d,sr:f,aspect:p}=t,m=t.bench,h=(e,t=``)=>I(o?.5:.745,o?.726:.492,e,`instrument `+t,o?.9:.424),g=``;if(t.shownSphere){let{point:e}=t,u=e(0,1,0),d=e(0,-1,0);t.hasGL||(g+=I(s,c,L(220,220,`<circle cx="110" cy="110" r="98" stroke="#7da0fe" fill="#171e41"/><ellipse cx="110" cy="110" rx="98" ry="26" stroke="#899bd7" fill="none"/>`+R(110,4,110,216,`#8690ac`)+dl(110,110,110+t.vec[0]*85-t.vec[1]*35,110-t.vec[2]*90-t.vec[1]*20,H),`Bloch sphere`),``,2.2*l/p));let f=e=>n>=100&&n<160?String(e):`|`+e+`⟩`;if(g+=I(u.x,u.y-.16*l,f(0),`pole`)+I(d.x,d.y+.21*l,f(1),`pole`),!o&&!t.arm){let r=e(1.28,0,0),i=e(0,0,1.28);if((m||n>=160)&&(g+=I(r.x,r.y,`x`,`axis`)+I(i.x,i.y,`−y`,`axis`)),m||n>=185&&n<225&&Math.abs(t.vec[2])<.94){let n=e(t.vec[0]*1.18,t.vec[2]*1.18,-t.vec[1]*1.18);g+=I(n.x,n.y,`|ψ⟩`,`ket`)}}!m&&!t.arm&&(g+=I(s,c+l*1.45,r.state.length>1?`Mixed · center`:i.once?`Measured · `+r.outcome:i.circuit.length?`Gates · `+i.circuit.join(` → `):i.final?`After H`:a===`compare`&&n>=225?i.mode===`minus`?`Minus state`:`Plus state`:`Prepared state`,`tag`))}if(m||t.bit){t.hasGL||(g+=I(u,d,`0 <b>`+(i.bit?`◯ ●`:`● ◯`)+`</b> 1`,`fallback-switch`));let e=I(u,d-f*.94,`<span class="status ${i.bit?`on`:``}"><i></i>${i.bit?`ON`:`OFF`} · ${i.bit}</span>`,``);if(g+=e,m){let e=ci(0).before[0];g+=I(o?.773:.828,o?.788:.473,eu(e,0)+eu(e,1),`waves`,o?.391:.222);for(let[e,t]of[[u,`Classical bit`],[s,`Qubit`],[o?.773:.828,`Interference`]])g+=I(e,o?e===s?c+l*1.48:.972:.937,t,`object-label`);return g}return g+h(a===`register`?`<h3>Two-bit register</h3><div class="register">${[0,1,2,3].map(e=>`<b class="${e===i.reg?`lit`:``}">${n>=90&&i.reg===e?`??`:to(e)}</b>`).join(``)}</div><p>${n>=90?`Hidden, still definite`:`One stored pattern`}</p>`:`<h3>Boolean value</h3><div class="hero-number">${i.bit?`True`:`False`}</div><p>${n>=59?`NOT (`+(1-i.bit)+`) = `:``}${i.bit} · Light ${i.bit?`on`:`off`}</p>`)}if(a===`sphere`){let e=n>=133&&n<142,t=n<160?``:n<185?String.raw`|0⟩=\binom10\quad |1⟩=\binom01`:n<203?String.raw`|\psi⟩=\alpha|0⟩+\beta|1⟩`:String.raw`P(0)=|\alpha|^2=\cos^2(\theta/2)`;return g+h(`<h3>${e?`One measurement`:n<160?`Prepare a qubit`:n<185?`Two basis columns`:`The state column`}</h3>${t?ol(t):``}
   <p>${e&&i.once?`Readout → `+r.outcome:`θ = `+P(i.theta*180/k,0)+`° · `+(Math.abs(Math.sin(i.theta))<1e-6?`At a pole`:`φ = `+P(i.phi*180/k,0)+`°`)}</p>
   ${r.p.map((e,t)=>`<div class="meter">P(${t}) ${cl(e,t?V:B)} ${F(e)}</div>`).join(``)}${n>=218?`<p>`+P(r.p[0])+` + `+P(r.p[1])+` = 1</p>`:``}`)}if(a===`chip`)return I(.5,.5,L(550,298,`<rect x="15" y="56" width="305" height="205" rx="20" stroke="#7885a8" fill="#131f3b"/><path d="M10 137 H120 V90 H145 M145 80v20 M156 80v20 M156 90 H212 V190 H170 M156 190 H120 V137 M212 137 H245 v-32 h14 v64 h15 v-64 h14 v64 h15 v-32 h30" fill="none" stroke="#92a9ff" stroke-width="5"/>`+R(155,183,171,197,H,``,3)+R(155,197,171,183,H,``,3)+z(163,235,`Josephson junction`,H)+R(368,88,518,88,B,``,4)+R(368,215,518,215,V,``,4)+z(440,74,`Excited · 1`)+z(440,239,`Ground · 0`)+(n>=151?dl(441,201,441,104,H)+z(199,34,`Readout →`,V)+z(70,117,`Pulse →`,H):z(425,151,`Energy levels`)),`Superconducting circuit schematic`),`instrument`,o?.97:.64);if(a===`compare`){let e=n<45,t=t=>{let r=e&&!i.interactive?n>=(t?25:20):i.final,a=t===2?oi():ci(k*t).before,o=e&&r&&!i.interactive?Math.floor(256*le(n,t?25:20,t?27:22)):i.shots;return ru(r?ai(a):a,o,i.seed,t+1+(r?5:0),(e?`Run `+(t?`B`:`A`):[`Plus   |+⟩`,`Minus   |−⟩`,`Random bit`][t])+(r?`  →  H`:``))};return g+h(`<div class="between tiny">OBSERVED COUNTS<span>EXACT ODDS</span></div>${t(0)+t(1)+(e?``:t(2))}`,`histograms`)}if(a===`phase`||a===`sign`){let t=a===`sign`,o=e.beam.fit?.system,s=t&&o&&i.final&&i.mode!==`reset`?Math.sqrt(sa(o.A,o.d,i.theta).cost):null,c=i.final?!i.interactive&&n>=320&&n<337?n<324?0:n<328?1:2:3:1,l=``;if(i.once||i.circuit.length||i.mode===`reset`)l=ru(r.state,16,i.seed,90,`16 copies of current state · exact odds`)+`<p>`+(i.once?`Readout `+r.outcome:`Additional gates · `+(i.circuit.join(` → `)||`reset`))+`</p>`;else if(i.ignored)l=`<h3>Ignored Z measurement</h3><p>Incoherent mixture</p>`+ru(r.after,256,i.seed,37,`Fresh copies · 256`);else if(i.final)l=tu(r.before[0],0,c)+tu(r.before[0],1,c);else{let[e,t]=r.before[0],n=(e,t)=>L(150,160,`<circle cx="75" cy="70" r="60" fill="#151d36" stroke="#536289"/>`+R(11,70,139,70,`#445475`)+R(75,6,75,134,`#445475`)+dl(75,70,75+60*e[0],70-60*e[1],t===`α`?B:V)+z(75,154,t+` · `+F(Math.hypot(...e)**2)),`Amplitude `+t);l=`<div class="clocks">`+n(e,`α`)+n(t,`β`)+`</div><p>Z probabilities · before H</p>`}let u=i.mode===`reset`?`Reset`:i.beat.at===737?`[2, ±3] ↔ [1, ±1]`:t?`[2, `+(i.sign===1?`+3`:`−3`)+`]ᵀ / √13`:Math.abs(Math.sin(2*Math.acos(Math.min(1,Math.hypot(...r.before[0][0])))))<1e-8||i.ignored?`No relative phase`:`φ = `+P(i.phi*180/k,0)+`°`;return g+h(`<div class="between">${nu(t?[`Rᵧ`,`H`]:[`H`,`P`,`H`],t?i.final?2:1:i.step)}<strong>${u}</strong></div>${l}
  <div class="sub">${t?i.final?`Z · 4/13 and 9/13  →  H · `+(i.sign>0?`25/26`:`1/26`)+` for 0`:`Z · 4/13 and 9/13 for either sign`:i.final&&!i.ignored?`Solid + dashed → coral sum · square its length`:i.ignored?`No cross term`:n<300?`φ = relative angle · Z odds stay fixed`:`Turn the second arrow, keeping its length`}</div>
  ${s===null?``:`<div class="sub">Relative force residual · `+P(s,4)+`</div>`}`,`paths`)}if(a===`matrix`){let e=i.step===2?String.raw`\frac1{\sqrt2}\binom11`:String.raw`\binom10`,t=i.step===2?String.raw`\binom10`:String.raw`\frac1{\sqrt2}\binom11`,a=ll.gates.body.split(`export function gate`)[1].split(`
`).slice(1,-1).join(`
`);return g+h(nu([`H`,`H`],i.step)+ol(String.raw`\frac{1}{\sqrt{2}}\begin{bmatrix}1&1\\1&-1\end{bmatrix}`+e+`=`+t)+(n>=416&&n<433?`<pre>`+ul(a)+`</pre>`:ru(r.after,16,i.seed,19,`16 fresh shots · Z`)),`matrix`)}return a===`bell`?!i.interactive&&n<472?I(.5,.47,nu([`H₁`,`CX`],n<463?0:n<467?1:2)+ol(n<463?`|00⟩`:n<467?String.raw`\tfrac1{\sqrt2}(|00⟩+|10⟩)`:String.raw`\tfrac1{\sqrt2}(|00⟩+|11⟩)`)+`<p>00 · 01 · 10 · 11</p><small>Left = first qubit &nbsp; / &nbsp; Right = second</small>`,`instrument`,o?.92:.65):I(.5,.49,`<div class="joint">${nu([`H₁`,`CX`,i.final?`H ⊗ H`:`Z`],n<463?1:3)}<span>Local states · ½ each</span></div>
  <div class="pair">${[!1,!0].map(e=>ru(ui(e,i.final),i.shots,i.seed,40+ +e+(i.final?2:0),(e?`Classically correlated`:`Bell pair`)+` · `+(i.final?`X`:`Z`))).join(``)}</div>
  <p>2ⁿ amplitudes · one string per shot</p>`,`instrument joint-panel`,o?.92:.77):g}var au=e=>e?e.n+` layers`:`None qualify`;function ou(e){let{fit:t,tip:n}=e.beam;if(!t)return`<p>Zero force · fit unnecessary</p>`;let r=ns(t,e.i),i=Math.max(.01,...r.map(e=>Math.abs((e.estimate?.q[0]??n)-n))),a=r[0].estimate;return`<h3>`+e.i.finite+` shots per basis · 16 seeds</h3>`+L(350,101,R(0,50,350,50,B,`5 3`)+r.map(({estimate:e},t)=>e?`<circle cx="${9+t*22}" cy="${50-40*(e.q[0]-n)/i}" r="${t?3:5}" fill="${t?V:H}"/>`:``).join(``)+z(344,13,`+`+P(i,3)+` mm`,sl,`end`)+z(344,96,`−`+P(i,3)+` mm`,sl,`end`),`Sampled tip error around the direct prediction`)+`<p>Seed `+e.i.seed+` · `+(a?P(a.q[0],5)+` mm · residual `+a.residual.toExponential(2):`direction unresolved`)+`</p><small>Final readout after an ideal fit · dashed line = zero error</small>`}function su(e,t,n){let{arm:r}=e.i,{points:i,nominal:a,robust:o}=e.beam.sweep,s=Math.max(r.target,...i.map(e=>e.thin))*1.09,c=e=>42+(e-20)*20,l=e=>178-149*e/s,u=t>=897||n,d=i.find(e=>Math.abs(e.h-r.h)<1e-7),f=i.map(e=>{let t=c(e.n),r=d===e;return`<g ${n?`role="button" tabindex="0" aria-label="Select `+e.n+` layers" data-layer="`+e.n+`"`:``}>
  <title>${e.n} layers · ${P(e.mass)} g · ${P(e.tip,6)} mm</title>
  <rect x="${t-9}" y="19" width="19" height="165" fill="${r?`#b8a0ff20`:`transparent`}"/>
  ${u?`<path d="M${t-4} ${l(e.thin)} l4 -4 4 4 -4 4z" fill="${sl}"/>`:``}
  <circle cx="${t}" cy="${l(e.tip)}" r="${r?5:3.4}" fill="${r?`white`:B}"/>
  ${e.n%5==0?z(t,197,P(e.mass,1)):``}</g>`}).join(``);return`<div class="chart-title"><b>● Nominal</b>`+(u?`<span>◆ `+P(r.short)+` mm thin</span>`:``)+`</div>`+L(368,224,z(10,13,`Drop (mm)`,V,`start`)+z(190,218,`Mass (g)`)+R(30,178,355,178,`#65708a`)+R(28,l(r.target),355,l(r.target),V,`4 3`)+z(25,l(r.target)+5,P(r.target),V,`end`,11)+f,`Mass versus tip drop for 20 to 35 layers`)+(d?`<div class="between"><b>${d.n} layers · ${P(r.h,1)} mm</b><span>${P(d.mass,2)} g</span></div>
 <p>${P(d.tip,6)} mm${u?` · Thin `+P(d.thin,6)+` mm`:``}</p>`:`<p>Choose a printable thickness</p>`)+`<small>Nominal · `+au(a)+(u?` &nbsp; / &nbsp; Both · `+au(o):``)+`</small>`}function cu(e,t){let{fit:n}=e.beam;if(!n)return`Zero force · fit unnecessary`;let{i:r}=e,i=r.progress,a=n.log.slice(0,i),o=sa(n.system.A,n.system.d,r.theta),s=1,c=``,l=a.map(({cost:e},t)=>{let n=16+t*1.75;s=Math.min(s,e);let r=e=>10-4*Math.log10(Math.max(1e-28,e));return c+=(t?`L`:`M`)+n+` `+r(s),`<circle cx="${n}" cy="${r(e)}" r="1.55" fill="${B}"/>`}).join(``);return`<div class="between">`+nu([`Rᵧ`,`H`],1)+`<b>γ = `+P(r.theta,3)+` rad</b></div><p>⟨Z⟩ `+P(o.Z,4)+` &nbsp; ⟨X⟩ `+P(o.X,4)+`</p>`+(t<764?ol(`v = [`+o.v.map(e=>P(e,3)).join(`,\\ `)+`]^T`):L(354,151,l+`<path d="${c}" stroke="${V}" stroke-width="2" fill="none"/>`+z(22,145,`log₁₀ cost`,B,`start`)+z(338,145,i+` / 185 trials`,V,`end`),`Actual evaluations and best cost on log scale`)+`<small>`+(i?`Best so far · `+s.toExponential(3):`Trial cost · `+P(o.cost,5))+`</small>`)+(i===185?`<p>λ = `+P(n.lambda,5)+` mm → q = [`+n.q.map(e=>P(e,3)).join(`, `)+`]ᵀ mm</p>`:``)}function lu(e,t,n,r){let{i,beam:a}=e,{arm:o,zoom:s}=i,{s:c,locate:l,w:u,h:d,small:f,widePart:p,curve:m}=t,{fit:h,ref:g,tip:_,slope:ee}=a,v=(e,t,n=0,r=``)=>I(e.x,e.y+n,t,`annotation `+r),y=l(o.L,-_*s),b=l(0,0),te=l(o.L,0),ne=l(o.L,-o.target*s),re=l(o.s*o.L,-a.u[o.s*16]*s+o.h/2+6+(o.F?19*(.6+.4*o.F/2.5):0),0),ie=t.ay-(f?.143:.25),ae=t.ay+(f?.163:.3),oe=p||c===`section`||c===`mesh`,se=I(f?.715:Math.min(ne.x+.045,.895),Math.min(.85,ne.y-(f?.078:.052)),`Limit `+P(o.target)+` mm`,`annotation amber`),x=I(t.ax,t.ay+(f?.109:.209),s===1?`True scale`:`Drop ×`+s,`tag`),ce=``;if(t.hasGL||(ce+=`<path d="`+m(a.u)+`" stroke="`+B+`" stroke-width="12" fill="none"/>`+R(b.x*u,b.y*d,te.x*u,te.y*d,`white`,`5 4`)+R((ne.x-.14)*u,ne.y*d,(ne.x+.035)*u,ne.y*d,sl,`3 3`,2)),(p||!f&&[`section`,`mesh`].includes(c))&&(x+=I(re.x,Math.max(.038,re.y-.04),P(o.F)+` N ↓`,`annotation coral`),f||(x+=v(b,`Fixed`,.147)+v(l(o.L*.34,o.h/2,-o.b/2),P(o.b,0)+` × `+P(o.h,2)+` mm`,-.057)),oe)){let e=ae*d;ce+=R(b.x*u,e,te.x*u,e,`#8490ad`)+R(b.x*u,e-5,b.x*u,e+5)+R(te.x*u,e-5,te.x*u,e+5),x+=I((b.x+te.x)/2,ae,o.L+` mm`,`annotation dim`)}if(p?(x+=se+I(Math.min(.9,y.x),Math.min(.94,y.y+.094),`↓ `+P(_,3)+` mm`,`annotation bright`),ce+=R((y.x+.02)*u,te.y*d,(y.x+.02)*u,y.y*d,`white`,``,1.6),f||(x+=I(.48,.065,`−`+P(g.peak,2)+` &nbsp; <span class="stress-scale"></span> &nbsp; +`+P(g.peak,2)+` MPa`,`tag`))):c!==`fit`&&c!==`overlay`&&(x+=I(t.ax,ie,`F `+P(o.F)+` N &nbsp; / &nbsp; h `+P(o.h)+` mm`,`tag`)),i.probe!==1&&(x+=v(l(i.probe*o.L,-s*nr(o,a.u,i.probe*o.L).w),`x `+P(i.probe*o.L,1),.065)),x+=I(.5,.5,L(u,d,ce,`Beam dimensions and clearance`),`beam-lines`,1),p)return f&&(x+=I(.5,.705,`<h3>`+P(o.L,0)+` × `+P(o.b,0)+` × `+P(o.h)+` mm</h3><p>Tip drop `+P(_,4)+` mm</p><small>−`+P(g.peak)+` <span class="stress-scale"></span> +`+P(g.peak)+` MPa</small>`,`instrument`,.9)),n>=542&&n<560&&(x+=I(.5,.91,P(o.h/.2,0)+` layers × 0.20 mm · `+(_<=o.target?`Within target`:`Above target`),`tag`)),x;let S=(e,t=``)=>I(f?.5:.754,f?.726:.502,e,`instrument eng `+t,f?.91:.424);if(c===`section`){let e=o.b*7,t=o.h*16;return x+S(`<h3>Section at the clamp</h3>`+L(356,182,`<defs><linearGradient id="stress" x2="0" y2="1"><stop stop-color="#ff816d"/><stop offset=".5" stop-color="#9faacc"/><stop offset="1" stop-color="#609aff"/></linearGradient></defs><rect x="${97-e/2}" y="${90-t/2}" width="${e}" height="${t}" fill="url(#stress)"/>`+R(0,90,193,90,`white`,`4 3`)+z(202,95,`Neutral · 0`,V,`start`)+z(202,48,`Tension +`+P(g.peak),H,`start`)+z(202,139,`Compression −`+P(g.peak),`#8ebaff`,`start`)+z(100,172,P(o.b,1)+` × `+P(o.h,1)+` mm`)+z(265,171,`Stress (MPa)`),`Signed through-thickness bending stress`)+ol(`I=bh^3/12=`+P(g.I,2)+`\\,\\mathrm{mm}^4`)+`<p>Tip drop · `+P(_,4)+` mm</p>`)}if(c===`mesh`){let e=un(o.L/8);return x+S(n<664?`<h3>Element 3 · four end values</h3><p>w₁ &nbsp; ϑ₁ &nbsp; w₂ &nbsp; ϑ₂</p>`+ol(`\\frac{EI}{ℓ^3}\\begin{bmatrix}`+e.map(e=>e.join(`&`)).join(`\\\\`)+`\\end{bmatrix}`):n<684?`<h3>Global stiffness · K</h3>`+L(352,176,Array.from({length:18},(e,t)=>Array.from({length:18},(e,r)=>Math.abs((t>>1)-(r>>1))<=1?`<rect x="${t*9+8}" y="${r*9+6}" width="7" height="7" fill="${t<2||r<2?H:t>=16||r>=16?V:B}" opacity="${n>=674&&(t<2||r<2)?.14:1}"/>`:``).join(``)).join(``)+z(182,52,`Root · fixed`,H,`start`)+z(182,88,`Interior · 14`,B,`start`)+z(182,124,`Tip · 2`,V,`start`),`Assembly block pattern`)+`<p>`+(n<674?`18 × 18 · shared rows`:`16 × 16 · Ku = f`)+`</p>`:`<h3>Eliminate the interior</h3>`+ol(`16\\longrightarrow 2 \\qquad A q = d`)+`<p class="coral">Drop w = `+P(_,4)+` mm</p><p class="teal">Span × slope = `+P(o.L*ee,4)+` mm</p>`)}if((c===`fit`||c===`overlay`)&&!f&&h&&(x+=I(.405,.22,`<div class="coral">w</div><div class="teal">Lϑ</div>`+(c===`overlay`?`<br>γ `+P(h.best.angle,3)+` rad`:``),`tag`)),c===`fit`)return x+S(cu(e,n));if(c===`overlay`)return x+S(n>=832?ou(e):`<h3>Direct and hybrid</h3><p>Solid &nbsp; ${P(_,7)} mm</p><p class="teal">Dashed &nbsp; ${P(h?.q[0]??0,7)} mm</p>
 <small>Difference ${a.difference.toExponential(2)} mm<br>Residual ${h?.residual.toExponential(2)??`—`} · ${h?.evaluations??0} circuits</small>
 <p>Browser simulation · classical solve preferred</p>`);if(c===`end`){let e=a.sweep.robust;return x+S(`<div class="tiny">LIGHTEST PASS · BOTH CASES</div><div class="hero-number">${au(e)}</div>
  ${e?`<p>${P(e.h,1)} mm · ${P(e.mass,1)} g · ${P(o.F)} N</p>
  <p>At ${P(e.h-o.short,1)} mm → ${P(e.thin,4)} mm ≤ ${P(o.target)} mm</p>`:``}
  <small>Linear Euler–Bernoulli beam · one shortfall scenario<br>Conventional computer · classical solve preferred<br>Test the printed part. No load rating.</small>`,`result`)}return x+S(su(e,n,r),`sweep`)}function uu(e){let{arm:t,probe:n}=e.i,r=t.L*n,i=nr(t,e.beam.u,r);return`x `+P(r,2)+` mm · w `+P(i.w,4)+` mm · slope `+P(i.slope,5)+` rad · top `+P(ln(t,r,t.h/2),3)+` MPa`}var du={tab:`Chapters`,a:`phase`,b:`measurement`,zoom:1,query:``},ed=(e,t,n=``,r)=>`<button class="row" data-time="${e}" data-concept="${n}" ${r?`data-end="`+r+`"`:``}><time>${C(e)}</time><span>${t}</span>${j(`ChevronRight`)}</button>`;function td(e){let t=ut(e);return e.trim()?t.map(e=>ed(e.at,`<b>`+e.title+`</b><br>`+e.text,e.id)).join(``)||`<p>No matches. Try “phase” or “tip”.</p>`:tt.map((e,t)=>ed(e.at,e.text,``,tt[t+1]?.at??960)).join(``)}function nd(e){return at.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.name}</option>`).join(``)}function rd(e){let{a:t,b:n,zoom:r}=du,i=ot(t),a=ot(n),o=ct(i.spans,a.spans),s=([e,t])=>`left:${e/9.6}%;width:${(t-e)/9.6}%`,c=it.map((e,t)=>{let n=at.filter(e=>e.lane===t);return`<div class="lane" style="height:${n.length*13+8}px"><span>${e}</span>${n.map((e,t)=>e.spans.map(n=>`<button title="${e.name} · ${C(n[0])}–${C(n[1])}" aria-label="${e.name} at ${C(n[0])}" class="${e===i?`selected-a`:e===a?`selected-b`:``}" data-time="${n[0]}" data-concept="${e.id}" style="${s(n)};top:${t*13+4}px"></button>`).join(``)).join(``)}</div>`}).join(``),l=`<div class="lanes"><div style="width:${r*100}%"><div class="ruler">${Array.from({length:9},(e,t)=>`<span>`+t*2+`m</span>`).join(``)}</div><div class="bars">${c}
 ${o.map(e=>`<div class="shared" style="${s(e)}"></div>`).join(``)}<i id="now" style="left:${e/9.6}%"></i></div>
 <input type="range" aria-label="Overlap time" id="over-time" max="960" value="${e}"></div></div>`;return`<div class="between"><select aria-label="First concept" id="concept-a">${nd(t)}</select><select aria-label="Second concept" id="concept-b">${nd(n)}</select></div>
 <div class="between"><div class="tiny">LESSON TIME</div><label>Zoom <select id="zoom" aria-label="Zoom time lanes">${[1,2,4,8].map(e=>`<option value="${e}" ${r===e?`selected`:``}>${e}×</option>`).join(``)}</select></label></div>
 ${l}<p id="active"></p><h3>Shared moments</h3>
 ${o.map(([e,t])=>ed(e,`Until `+C(t)+` · `+nt(e).text,``,t)).join(``)||`<p>No overlap</p>`}
 ${[i,a].map(e=>`<h3>${e.name}</h3><p>${e.definition}</p>${e.spans.map(([t,n],r)=>ed(t,(r?`Used again at `:`First explained at `)+C(t)+` – `+C(n),e.id,n)).join(``)}
 <h4>Prerequisites</h4>${e.needs.map(e=>{let t=ot(e);return ed(t.spans[0][0],t.name,e)}).join(``)||`None`}`).join(``)}
 <details><summary>All lanes as a list</summary>${it.map((e,t)=>`<h3>`+e+`</h3>`+at.filter(e=>e.lane===t).map(e=>e.spans.map(([t,n])=>ed(t,e.name+` until `+C(n),e.id,n)).join(``)).join(``)).join(``)}</details>`}function id(e){let{tab:t,query:n}=du;return`<nav class="tabs">`+[`Chapters`,`Search`,`Overlap`].map(e=>N(e,e,e,`aria-pressed="`+(e===t)+`"`)).join(``)+`</nav>`+(t===`Chapters`?`<div class="between">`+N(`restart`,`Restart film`,j(`RotateCcw`)+` Restart`)+N(`undo`,`Return to previous position`,j(`Undo2`)+` Go back`)+`</div>`+w.map((e,t)=>ed(e.start,e.title,``,w[t+1]?.start??960)).join(``):t===`Search`?`<input type="search" placeholder="Search chapters, equations, transcript…" aria-label="Search lesson" value="${al(n)}"><h3 id="results-title">${n?`Results`:`Transcript`}</h3><div id="results">${td(n)}</div>`:rd(e))}function ad(e,t){e.querySelectorAll(`[data-end]`).forEach(e=>e.classList.toggle(`current`,t>=+e.dataset.time&&t<+e.dataset.end||t===960&&+e.dataset.time===w[rt(t)].start));let n=e.querySelector(`#now`);if(n){n.style.left=t/9.6+`%`;let r=e.querySelector(`#over-time`);r.value=String(t),e.querySelector(`#active`).textContent=C(t)+` · `+(at.filter(e=>st(e.id,t)).map(e=>e.name).join(`, `)||`Transition`)}}function od(e,t,n){let r=e*Math.PI/180,i=()=>ci(r).after,a=si(i()),o=ta(i,t,n,301),s=o[1]/t;return{exact:a,counts:o,leakage:s,adjust:s>.01}}function sd(e,t,n){function r(r){let i=()=>ui(e,r),a=ta(i,t,n,r?303:302);return{exact:si(i()),counts:a,mismatches:a[1]+a[2]}}return{zz:r(!1),xx:r(!0)}}function cd(e,t,n){let r=tr(dn(e))[16],i=ua(e);if(!i)return null;let{x:a,z:o,estimate:s}=da(i,t,n),c=s?Math.abs(s.q[0]-r):null;return{x:a,z:o,directTip:r,ideal:i.q[0],estimate:s,difference:c}}var ld={alignment:{name:`Align a photon analyzer`,at:345,question:`Can you keep port 1 at or below 1% of all clicks? Use a known input and change the phase error.`,note:`A training threshold. Loss, dark counts and imperfect optics would need independent checks. One count cannot distinguish opposite phase errors.`},sourceCheck:{name:`Test a photon-pair source`,at:490,question:`Two sources always agree in Z. Can a second test distinguish a Bell source from paired random bits?`,note:`This diagnostic distinguishes two specified ideal models. It does not certify a real source. A physical pair test needs two analysis channels.`},audit:{name:`Check a sensor-arm estimate`,at:842,question:`Can the sampled readout reproduce a 5 mm arm’s predicted drop within 0.05 mm? Move the 2.50 N load and change the shot budget.`,note:`The trial fit is ideal. Only the final X and Z readings are sampled. The classical solve is cheaper here. The 0.05 mm check is for this exercise.`},printPlan:{name:`Plan a print allowance`,at:906,question:`How many extra layers cover a thickness shortfall? Minimize mass and keep the drop at or below 1.20 mm for the 2.50 N tip load.`,note:`Classical sweep of 20–35 layers at 0.20 mm. One shortfall is a scenario, not a reliability bound. Check a matching print under load.`}};function ud(e){return e===`bell`?`sourceCheck`:[`sweep`,`shape`,`reference`].includes(e)?`printPlan`:[`assemble`,`condense`,`solve`,`cost`,`sample`,`recover`,`read`].includes(e)?`audit`:`alignment`}var U={name:`alignment`,degrees:30,mixture:1,position:1,shortfall:.1,shots:512,seed:42},dd=(e,t,n,r,i)=>`<label>${t}<select data-param="${e}">${r.map((e,t)=>`<option value="${e}" ${e===n?`selected`:``}>${i?.[t]??e}</option>`).join(``)}</select></label>`;function ef(){let{name:e,degrees:t,mixture:n,position:r,shortfall:i,shots:a,seed:o}=U,s=ld[e],c=ll[e],l=``,u=``,d=``;if(e===`alignment`){l=dd(`degrees`,`Phase error (°)`,t,[0,5,10,20,30,45,90,180]);let e=od(t,a,o);u=`Port 1 · ${e.counts[1]} / ${a} clicks${cl(e.leakage,V)}Observed ${F(e.leakage)} · ideal ${F(e.exact[1])}`,d=e.adjust?`Realign the phase. Too many photons reached the nominally dark port.`:`Within the test threshold for this batch. Try a new seed near the cutoff.`}else if(e===`sourceCheck`){l=dd(`mixture`,`Source`,n,[0,1],[`Bell pair`,`Random matched bits`]);let e=sd(!!n,a,o);u=`Mismatches · 01 or 10<br>Z on both · ${e.zz.mismatches} / ${a}${cl(e.zz.mismatches/a)}X on both · ${e.xx.mismatches} / ${a}${cl(e.xx.mismatches/a,V)}`,d=e.xx.mismatches?`A mismatch rules out the ideal Bell source in this test. H on each qubit exposed the difference.`:`No mismatches in either basis. Consistent with the target Bell pair.`}else if(e===`audit`){l=dd(`position`,`Load from clamp (mm)`,r,[.25,.5,.75,1],[`25`,`50`,`75`,`100`]);let e=cd({...dt,s:r},a,o);u=`Direct · ${P(e.directTip,5)} mm<br>Ideal hybrid · ${P(e.ideal,5)} mm<br>Sampled · ${e.estimate?P(e.estimate.q[0],5)+` mm`:`unresolved`}<br>Absolute error · ${e.difference===null?`—`:P(e.difference,5)+` mm`}`,d=e.difference===null?`Both contrasts vanished. Repeat the measurement.`:e.difference>.05?`Outside the check limit. Inspect shot noise before relying on the estimate.`:`Within 0.05 mm in this run. Repeat to see whether the agreement holds.`}else{l=dd(`shortfall`,`Shortfall (mm)`,i,[0,.05,.1,.2,.5,1,1.2]);let{nominal:e,robust:t,extraLayers:n}=function(e){let{nominal:t,robust:n}=rr({...dt,short:e});return{nominal:t,robust:n,extraLayers:n&&t?n.n-t.n:null}}(i);u=`Nominal · ${e?.n} layers<br>Both cases · ${t?t.n+` layers · `+P(t.mass,1)+` g<br>Thin drop · `+P(t.thin,6)+` mm`:`none in range`}`,d=t?n?`Add `+n+` extra layer`+(n===1?``:`s`)+` for this shortfall.`:`The nominal choice covers both cases.`:`No candidate meets both checks. Revisit the span or improve thickness control.`}return`<section class="case">
 <div class="between">${N(`code`,`Back to live code`,j(`ChevronLeft`)+` Live code`)}<small>Simulated example</small></div>
 <label>Use case<select id="case-select">${Object.entries(ld).map(([t,n])=>`<option value="`+t+`" `+(e===t?`selected`:``)+`>`+n.name+`</option>`).join(``)}</select></label>
 <p>${s.question}</p><div class="case-inputs">${l}${e===`printPlan`?``:dd(`shots`,`Shots per setting`,a,[64,512,4096])}</div>
 ${e===`printPlan`?``:`<div class="between"><small>Seed `+o+`</small>`+N(`case-seed`,`New example seed`,j(`RotateCw`)+` New seed`)+`</div>`}
 <div class="case-output" role="status">${u}<p>${d}</p></div>
 <small>${s.note}</small><p>${N(`case-film`,`See in film`,j(`Play`)+` See in film · `+C(s.at))}</p>
  ${e===`sourceCheck`?`<p>A pair needs two channels. Practice one analyzer in the lab.</p>`:``}
 ${N(`case-lab`,`Open in photon lab`,j(`FlaskConical`)+` Open in photon lab`,`class="return"`)}
 <h3>Running TypeScript</h3><small>${c.name}</small><pre><code>${ul(c.body)}</code></pre></section>`}var W=(e,...t)=>ol(String.raw(e,...t)),tf=(e,t=4)=>`[`+e.map(e=>P(e,t)).join(`, `)+`]`;function nf(e){let{beam:t,i:n,q:r}=e,{arm:i,beat:a}=n,{ref:o,fit:s,tip:c,slope:l}=t,u=a.math,d=e=>`<h3>`+e+`</h3>`;if(u===`bit`)return d(`Definite values`)+W`\mathrm{NOT}(b)=1-b=${1-n.bit}`+W`1-(1-${n.bit})=${n.bit}`+`<p>For n bits there are 2ⁿ possible patterns, one stored at a time.</p>`;if(u===`bell`)return d(`Joint states · first bit on the left`)+W`|00⟩\xrightarrow{H\otimes I}\tfrac{|00⟩+|10⟩}{\sqrt2}`+W`\xrightarrow{\mathrm{CNOT}}\tfrac{|00⟩+|11⟩}{\sqrt2}`+`<p>The controlled X acts on the right bit when the left is one. I is the identity. Each local state is a 50/50 mixture, at the sphere center.</p>`+W`(H\otimes H)|\Phi^+⟩=|\Phi^+⟩`+`<p>Apply H to both before Z readout for the X basis. A classical mixture averages probabilities after each alternative evolves separately.</p><p>00, 01, 10, 11 → `+tf(r.p)+`</p>`;let f=d(`H · Hadamard`)+W`H=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix},\quad H^2=I`+W`H\binom10=\frac1{\sqrt2}\binom11`+W`H\binom{\alpha}{\beta}=\tfrac1{\sqrt2}\binom{\alpha+\beta}{\alpha-\beta}`+`<p>Applying H before Z measurement reads the X basis. X exchanges slots, Z reverses the second sign. These ideal gates preserve length and have inverses.</p>`,p=d(`Add amplitudes, then square`)+W`P(\phi)=\mathrm{diag}(1,e^{i\phi})`+W`HP(\phi)H|0⟩=\tfrac12\binom{1+e^{i\phi}}{1-e^{i\phi}}`+W`P(0)=\cos^2(\phi/2),\ P(1)=\sin^2(\phi/2)`+`<p>For the coherent two-path experiment at φ = `+P(n.phi,3)+` rad, P(0) = `+P(Math.cos(n.phi/2)**2,5)+`. An ignored intermediate Z measurement gives a mixture with P(0) = ½, independent of φ.</p>`,m=d(`Two basis columns`)+W`|0⟩=\binom10,\quad |1⟩=\binom01`+W`|\psi⟩=\alpha|0⟩+\beta|1⟩=\binom{\alpha}{\beta}`+W`P(0)=|\alpha|^2,\quad P(1)=|\beta|^2`+W`|\alpha|^2+|\beta|^2=1`+`<p>The Born rule uses squared magnitudes. The two complex components contain more than the two probabilities. With a common phase removed, use polar angle θ and relative phase φ.</p>`+W`\alpha=\cos(\theta/2),\ \beta=e^{i\phi}\sin(\theta/2)`+`<p>i is the square root of −1. Euler’s formula gives a unit arrow with real coordinate cos φ and imaginary coordinate sin φ. Phase is undefined at either pole.</p>`+W`x+iy=2\overline\alpha\beta,\ z=|\alpha|^2-|\beta|^2`+`<p>The bar means complex conjugate, reversing the imaginary part. A mixture averages the coordinates. The Bloch arrow now has coordinates `+tf(r.vector)+`.</p>`;if(!no.includes(a.scene)&&a.scene!==`sign`)return`<p>Live probabilities · `+tf(r.p)+`</p>`+(u===`phase`?p+f+m:u===`gates`?f+m:u===`measure`?d(`What survives a measurement?`)+`<p>Project onto the observed basis state. Read it again in that basis and the result repeats. For statistics rebuild the original preparation on every shot. Plus, minus and a random pole have identical Z probabilities. After H their zero probabilities are 1, 0 and ½.</p>`+m:m+p);let h=d(`Small-deflection beam`)+`<p>Downward w is positive. Length L, width b, vertical thickness h and force position a use mm. E is the effective Young’s modulus. The force F acts downward.</p>`+W`a=sL=${i.s}\cdot${i.L}=${i.s*i.L}`+W`I=\frac{bh^3}{12}=\frac{${i.b}\cdot${P(i.h)}^3}{12}=${P(o.I,4)}\ \text{mm}^4`+W`w_t=\frac{Fa^2(3L-a)}{6EI}=${P(c,6)}\ \text{mm}`+W`\vartheta_t=\frac{Fa^2}{2EI}=${P(l,6)}\ \text{rad}`+W`M=F\max(a-x,0),\quad\sigma=Mz/I`+W`|\sigma|_{\max}=\frac{6Fa}{bh^2}=${P(o.peak,4)}\ \text{MPa}`+`<p>z is height above the middle. Positive stress means tension. 1 MPa = 1 N/mm². The surface follows a cubic Hermite polynomial with displacement and slope matched at both ends.</p>`+rf,g=d(`Eight beam elements`)+W`\ell=L/8=${P(i.L/8)}\ \text{mm}`+W`\frac{EI}{\ell^3}\begin{bmatrix}12&6\ell&-12&6\ell\\6\ell&4\ell^2&-6\ell&2\ell^2\\-12&-6\ell&12&-6\ell\\6\ell&2\ell^2&-6\ell&4\ell^2\end{bmatrix}`+`<p>Rows correspond to left force, left moment, right force and right moment. Columns are [w₁, ϑ₁, w₂, ϑ₂]. Add shared rows, remove the two fixed root coordinates and apply `+P(i.F)+` N at node `+8*i.s+` (root = 0). Cholesky factorization solves the 16 free equations Ku = f.</p>`,_=s?.system??na(i),ee=d(`Condense 14 interior entries`)+`<p>i denotes the interior and r the retained tip. Each inverse below means a classical linear solve, including one for each column. That work is part of the cost.</p>`+W`S=K_{rr}-K_{ri}K_{ii}^{-1}K_{ir}`+W`g=f_r-K_{ri}K_{ii}^{-1}f_i`+W`q=[w_t,L\vartheta_t]^T,\ T=\mathrm{diag}(1,1/L)`+W`A=T^T ST,\ d=T^T g,\ Aq=d`+W`A=\frac{EI}{L^3}\begin{bmatrix}12&-6\\-6&4\end{bmatrix}`+W`d=F\binom{3s^2-2s^3}{s^3-s^2}`+`<p>Stiffness (N/mm) `+_.A.map(e=>tf(e)).join(` `)+`<br>Force (N) `+tf(_.d)+`</p>`;if(u===`sweep`)return d(`Flat print · build Z`)+W`h=0.20n,\quad h_{actual}=h-${P(i.short)}`+W`m=0.00125Lbh=${P(o.mass)}\ \text{g}`+su(e,960,!1)+`<p>Fused filament fabrication (FFF), also called fused deposition modeling (FDM). Compare unrounded drops against the target. One shortfall is not a statistical bound.</p>`+h;if([`assemble`,`solve`,`condense`].includes(u))return(u===`condense`?ee+g:g+ee)+h;if(u===`reference`||u===`shape`)return h+g;let v=a.scene===`sign`||a.scene===`fit`?n.theta:s?.best.angle??0,y=oa(v).v,b=d(`Two fresh settings`)+W`R_y(\gamma)|0⟩=\binom{\cos(\gamma/2)}{\sin(\gamma/2)}`+W`\langle Z\rangle=P_Z(0)-P_Z(1)`+W`\langle X\rangle=P_H(0)-P_H(1)`+W`\eta=\mathrm{atan2}(\langle X\rangle,\langle Z\rangle)`+W`v=[\cos(\eta/2),\sin(\eta/2)]^T`+`<p>Real amplitudes give zero Y coordinate. X and Z locate the direction up to a common sign. Live v = `+tf(y)+`.</p>`+W`\frac{[2,\pm3]^T}{\sqrt{13}}\ \to\ P_Z=(4,9)/13`+W`P_H(0)=\frac{(2\pm3)^2}{26}=\frac{25}{26}\text{ or }\frac{1}{26}`+`<p>These two test candidates illustrate the sign. The search starts from a uniform grid.</p>`,te=d(`Fit and recover scale`)+W`y=Av,\quad C=\frac{(d_0y_1-d_1y_0)^2}{(d^Td)(y^Ty)}`+`<p>Stiffness is a classical matrix, generally not a unitary gate. This squared sine measures force misalignment in either direction. Try 128 angles on [0, 2π), bracket the best across the periodic seam and refine for 55 golden-section steps.</p>`+W`\lambda=\frac{y^Td}{y^Ty},\quad q_{est}=\lambda v`+W`u_r=Tq_{est},\quad u_i=K_{ii}^{-1}(f_i-K_{ir}u_r)`+W`r=\frac{\|Aq_{est}-d\|_2}{\|d\|_2}`+(s?`<p>Trial cost `+sa(_.A,_.d,v).cost.toExponential(3)+`, residual `+la(_,y).residual.toExponential(3)+`. Reversing both entries flips λ as well. The product is unchanged.</p>`:`<p>Zero force. Direction fit unnecessary.</p>`)+af(e);return(u===`read`?b+te:te+b)+ee+h}var rf=`<p>Homogeneous solid polymer · density 0.00125 g/mm³. Linear elastic Euler–Bernoulli theory excludes clamp and sensor mass and stiffness, fasteners, fillets and contact stresses. Check bead direction, interlayer bonding, infill, creep, temperature, material variation and fixture compliance.</p>`;function af(e){let{fit:t,tip:n,difference:r}=e.beam;return`<h3>Tip comparison</h3><p>Direct · `+P(n,7)+` mm<br>`+(t?`Hybrid · `+P(t.q[0],7)+` mm<br>Difference · `+r.toExponential(3)+` mm<br>Relative residual · `+t.residual.toExponential(3)+`<br>`+t.evaluations+` circuit settings`:`Zero load · fit unnecessary`)+`</p><small>Simulated on this computer. The classical method is practical here. No demonstrated speed advantage.</small>`}function of(e,t=``){let{i:n,q:r,beam:i}=e,a=t||n.beat.code,{name:o,body:s}=ll[a],c=n.arm,l=n.beat.scene===`fit`||n.beat.scene===`sign`?n.theta:i.fit?.best.angle??0,u={bit:{bit:n.bit,opposite:1-n.bit},gates:{input:r.before,afterH:r.before.map(e=>O(e,D)),live:r.state},phase:{phi:n.phi,ignored:n.ignored,before:r.before,afterH:si(r.before.map(e=>O(e,D)))},born:{state:r.state,probability:r.p,bloch:r.vector},measure:{seed:n.seed,preparation:r.after,outcome:r.outcome,counts:r.counts??ta(()=>oo(n).after,n.shots,n.seed,21)},bell:{xBasis:n.final,state:r.after,probabilities:r.p},reference:{...c,...i.ref},shape:{...c,x:n.probe*c.L,...nr(c,i.u,n.probe*c.L)},assemble:{...c,freeRows:i.u.length-2,force:dn(c).f},solve:{...c,u:i.u},condense:{...c,...i.fit?.system},read:{angle:l,prepared:ra(l),...oa(l)},cost:{angle:l,...i.fit?sa(i.fit.system.A,i.fit.system.d,l):{fit:`unnecessary`}},recover:{v:i.fit?.best.v,lambda:i.fit?.lambda,q:i.fit?.q,residual:i.fit?.residual},sweep:{inputs:c,nominal:i.sweep.nominal,both:i.sweep.robust},sample:a===`sample`&&i.fit?{seed:n.seed,n:n.finite,...ns(i.fit,n)[0]}:null};return`<select id="source" aria-label="Source excerpt"><option value="">Follow film · ${n.beat.code}</option>${Object.keys(ll).filter(e=>!(e in ld)&&e!==`opticalJob`).map(e=>`<option value="${e}" ${t===e?`selected`:``}>${e}</option>`).join(``)}</select>
 <div class="invitation"><span class="tag">Practical example</span>${N(`case`,ld[ud(a)].name,ld[ud(a)].name+j(`ArrowRight`))}</div><h3>Live TypeScript</h3><small>${o}</small><pre><code>${ul(s)}</code></pre><h3>Inputs &amp; outputs</h3><pre>${al(JSON.stringify(u[a],(e,t)=>typeof t==`number`?+t.toPrecision(7):t,2))}</pre>`}function sf(e,t,n){return`<div class="choices">`+t.map(t=>N(e+`-`+t,String(t),String(t),`aria-pressed="`+(t===n)+`"`)).join(``)+`</div>`}var cf=(e,t,n,r,i,a,o)=>`<label class="slider">${t}<span data-value="${e}">${+n.toFixed(3)} ${o}</span><input type="range" aria-label="${t}" data-field="${e}" min="${r}" max="${i}" step="${a}" value="${n}"></label>`,lf=(e,t,n,r,i)=>`<label class="numeric">${t}<input type="number" aria-label="${t}" data-field="${e}" min="${r}" max="${i}" step="any" value="${n??``}" placeholder="—"></label>`;function uf(e){let{i:t}=e,n=t.arm,r=t.beat.scene,i=`<p>`+w.find(e=>e.id===t.beat.chapter).question+`</p><div class="choices">`+N(`reset`,`Reset experiment`,`Reset`)+N(`camera`,`Reset camera`,j(`Rotate3d`)+` Camera`)+N(`step`,`Single step`,`Step `+j(`ChevronRight`))+`</div>`;return no.includes(r)?i+=`<div class="choices">`+N(`pin`,`Pin baseline`,`Pin baseline`)+N(`compare`,`Compare`,`Compare`,`aria-pressed="`+t.compare+`"`)+N(`export`,`Export JSON`,j(`Download`)+` JSON`)+`</div><div id="stats"></div><h3>Arm assumptions</h3>`+sf(`preset`,[`Default`,`Half load`,`31 layers`],``)+cf(`L`,`Free span`,n.L,90,120,1,`mm`)+cf(`b`,`Width`,n.b,16,25,.1,`mm`)+cf(`h`,`Thickness`,n.h,4,7,.01,`mm`)+cf(`E`,`Young’s modulus`,n.E,1500,3e3,10,`MPa`)+cf(`F`,`Force`,n.F,0,4,.01,`N`)+`<h4>Load position · a/L</h4>`+sf(`s`,[.25,.5,.75,1],n.s)+lf(`target`,`Target (mm)`,n.target,.001,100)+lf(`short`,`Shortfall (mm)`,n.short,0,3.99)+lf(`measured`,`Measured drop (mm)`,n.measured,0,100)+`<div class="amber" id="field-message" role="status"></div>`+cf(`probe`,`Probe`,t.probe,0,1,.01,`L`)+`<h4>Display magnification</h4>`+sf(`zoom`,[1,3,6],t.zoom)+`<div class="choices">`+N(`wire`,`Unloaded outline`,`Outline`,`aria-pressed="`+t.wire+`"`)+N(`elements`,`Show elements`,`Elements`,`aria-pressed="`+t.elements+`"`)+`</div><h3>Trial direction</h3>`+cf(`theta`,`Trial γ`,t.theta*180/k,-360,360,1,`°`)+`<h3>Sample final readout</h3>`+sf(`finite`,[64,512,4096],t.finite)+`<div id="sampled"></div><h3>Layer sweep</h3><div id="ranking"></div><p>Homogeneous solid polymer · density 0.00125 g/mm³. Linear elastic Euler–Bernoulli theory excludes clamp and sensor mass and stiffness, fasteners, fillets and contact stresses. Check bead direction, interlayer bonding, infill, creep, temperature, material variation and fixture compliance.</p>`:([`bench`,`bit`,`register`].includes(r)&&(i+=N(`flip`,`Flip switch`,`Flip switch · NOT`)),(r===`bell`||r===`compare`)&&(i+=sf(`mode`,r===`bell`?[`pure`,`mixed`]:[`pure`,`minus`,`mixed`],t.mode)),r===`sign`&&(i+=N(`sign`,`Flip relative sign`,`Flip relative sign`)),[`bell`,`compare`,`bit`,`register`,`bench`,`matrix`,`sign`].includes(r)||(r!==`phase`&&(i+=cf(`theta`,`Polar angle θ`,t.theta*180/k,0,180,1,`°`)),i+=cf(`phi`,`Relative phase φ`,t.phi*180/k,0,360,1,`°`)+sf(`phi`,[`0`,`π/2`,`π`],[`0`,`π/2`,`π`][t.phi*2/k]??``)+cf(`common`,`Global phase`,t.common*180/k,0,360,1,`°`)),r===`phase`&&(i+=N(`ignored`,`Ignore intermediate Z`,`Ignore halfway Z`,`aria-pressed="`+t.ignored+`"`)),i+=`<div class="choices">`+N(`basis`,`Change basis`,`Read `+(t.final?`Z`:`X · H`))+(r===`bell`?``:sf(`gate`,[`X`,`H`,`Z`],``)+N(`zero`,`Reset to zero`,`|0⟩`))+`</div><div id="stats"></div><div class="choices">`+N(`once`,`Measure once`,`Measure once`)+N(`again-state`,`Measure again on that state`,`Measure again on that state`)+`</div><h4>Fresh shots</h4>`+sf(`shots`,[1,16,256,4096],t.shots)+N(`repeat`,`Repeat preparation`,`Repeat preparation`)),N(`return`,`Return to film`,j(`Play`)+` Return to film`,`class="return"`)+i+`<div class="choices">`+N(`seed`,`New seed`,`New seed`)+N(`reseed`,`Replay seed`,`Replay seed`)+`</div><p>Seed `+t.seed+` · drag to orbit the model</p>`}function df(e,t=dt){let{i:n,q:r,beam:i}=e,a=n.arm;if(!no.includes(n.beat.scene)){let e=r.vector,t=Math.atan2(e[1],e[0])*180/k;return(r.p.length===2?`<small>Bloch `+tf(e,2)+(Math.hypot(e[0],e[1])<1e-8?``:` · φ `+P(t,1)+`°`)+`</small>`:``)+`<h3>Exact · simulator</h3><p>`+r.p.map((e,t)=>t+` → `+F(e)).join(`　`)+`</p><small>Gates · `+(n.circuit.join(` → `)||`preparation`)+`</small>`+(r.outcome===void 0?``:`<p>Observed `+r.outcome+` · measured `+n.once+` time(s)</p>`)+(r.counts?`<p>Fresh counts · `+r.counts.join(` / `)+`<br>Prepared odds · `+si(r.after).map(F).join(` / `)+`</p>`:``)}let o=tr(dn(t)),s=cn(t),c=(e,t,n)=>`<tr><th>`+e+`</th><td>`+P(t,4)+`</td><td>`+P(n,4)+`</td></tr>`,l=a.measured;return af(e)+`<p>`+uu(e)+`</p><p class="amber">`+function(e){let{L:t,h:n}=e.i.arm;return[Math.abs(e.beam.tip)/t>.05?`Large drop (>5% of span). Check geometric nonlinearity.`:``,t/n<16?`Low span / thickness (<16). Check shear flexibility.`:``].filter(Boolean).join(` `)}(e)+`</p>`+(l===null?``:`<p>Measured − predicted `+P(l-i.tip,4)+` mm · `+(i.tip?F((l-i.tip)/i.tip):`relative difference undefined`)+`</p>`)+(n.compare?`<table><tr><th></th><th>Pinned</th><th>Current</th></tr>`+c(`h mm`,t.h,a.h)+c(`Drop mm`,o[16],i.tip)+c(`Mass g`,s.mass,i.ref.mass)+c(`Peak MPa`,s.peak,i.ref.peak)+`</table>`:``)+(i.fit?`<p>Trial v `+tf(oa(n.theta).v)+` · cost `+P(sa(i.fit.system.A,i.fit.system.d,n.theta).cost,6)+`</p>`:``)}function ep(e,t,n){let r=e.querySelector(`#stats`);if(!r)return;r.innerHTML=df(t,n);let i=e.querySelector(`#sampled`),a=e.querySelector(`#ranking`);i&&a&&(i.innerHTML=ou(t),a.innerHTML=su(t,960,!0))}var tp={puzzle:{goal:`Spot the difference between the two runs.`,at:26,task:`Switch between pure and minus. Watch which output wins after the final move.`,question:`Both first counts looked like a coin toss. What happened after the same last move?`,answers:[[`Both were still random.`,`That was the first count. Look again at the two final meters.`],[`They landed on opposite answers.`,`Exactly. Matching counts can hide a difference in how the two runs were prepared.`],[`Both landed on zero.`,`The first did. Check the second run at 00:26.`]],correct:1},bit:{goal:`Predict how a stored bit changes.`,at:52,task:`Read the light. Press Flip switch twice, one flip at a time.`,question:`Start with the light on. What do two NOT operations leave behind?`,answers:[[`On`,`Each NOT reverses the value. One becomes zero and then one again.`],[`Off`,`That is the result after just one flip.`],[`A random value`,`No coin toss occurs. Each operation has a definite output.`]],correct:0},qubit:{goal:`Separate preparing a state from reading it.`,at:125,task:`Measure once. Then measure again on that state without touching the controls.`,question:`You read 1. What will the next identical measurement give on that same ideal qubit?`,answers:[[`Either answer, like a fresh coin toss`,`A fresh copy would need another preparation. The first readout changed this state.`],[`Always 0`,`The readout put the arrow at the pole for the answer you saw.`],[`Always 1`,`The first result put this qubit at the 1 pole. A second read in that basis repeats it.`]],correct:2},ket:{goal:`Turn an amplitude into a chance.`,at:215,task:`Set the polar angle to 60°. Repeat preparation for 256 shots and compare counts with the exact odds.`,question:`The length of the zero amplitude is √3 / 2. What is the chance of zero?`,answers:[[`About 87%`,`That is the length itself. The Born rule squares it.`],[`75%`,`Square the numerator and denominator to get 3/4. Counts can vary around that value.`],[`25%`,`That is the remaining chance for the other outcome.`]],correct:1},hidden:{goal:`Find what a Z count leaves out.`,at:279,task:`Try 0 and π on the phase dial. Compare the Z probabilities and arrow directions.`,question:`Which turn changes plus into minus without changing the Z odds?`,answers:[[`Turn only the second amplitude by half a turn.`,`That changes the relative phase. Both lengths, and therefore both Z odds, stay fixed.`],[`Turn both amplitudes together.`,`A common turn changes only the global phase.`],[`Shorten the second amplitude.`,`Changing its length changes the Z probability.`]],correct:0},interference:{goal:`Predict which output cancels.`,at:350,task:`Choose π, then toggle Ignore halfway Z. Compare the two outputs.`,question:`With a half turn and no intermediate measurement, what does the last H do?`,answers:[[`Restores a 50/50 split.`,`Try the ignored readout for that split. Coherent paths still interfere here.`],[`Sends everything to 0.`,`At zero phase the arrows for 0 line up. At π they point opposite ways.`],[`Sends everything to 1.`,`The two contributions to 0 cancel. Their difference at 1 has unit length.`]],correct:2},matrix:{goal:`Trace two reversible moves through code.`,at:410,task:`Start on plus. Press H once and compare its output with the first input of the film circuit.`,question:`The input is ket zero. Apply H twice in a row. Where is the arrow?`,answers:[[`At the equator`,`The first H takes it there. Now apply the second.`],[`Back at the north pole`,`H squares to the identity. Its second application restores the input.`],[`At the south pole`,`A bit flip would do that. The second H cancels the 1 amplitude.`]],correct:1},pair:{goal:`Choose a test for two kinds of correlation.`,at:494,task:`In the X basis switch between pure and mixed. Watch the 01 and 10 bars.`,question:`Which test separates this Bell pair from the mixture of 00 and 11?`,answers:[[`Read both in Z.`,`Both recipes give only matching strings there.`],[`Read just the left qubit.`,`Each local state is equally random in both examples.`],[`Read both in X.`,`Only the mixture produces mismatches here. The Bell pair still matches.`]],correct:2},brief:{goal:`Identify the clearance constraint.`,at:535,task:`Pin the 5 mm arm. Increase thickness to 6 mm. Compare the predicted tip drop with the target.`,question:`Does the original 5 mm arm pass at 2.50 N?`,answers:[[`No, it drops 0.80 mm too far.`,`Its 2.00 mm drop exceeds the allowed 1.20 mm by 0.80 mm.`],[`Yes, because the part is 5 mm thick.`,`The constraint is on motion at the tip, not the part dimension.`],[`Only if the drawing is at true scale.`,`The display magnification never changes the physical result.`]],correct:0},thickness:{goal:`Compare two ways to stiffen the span.`,at:572,task:`Pin the baseline. Add 20% to width, reset, then add 20% to thickness. Compare the drops.`,question:`Which increase cuts the drop more at fixed load?`,answers:[[`20% more width`,`Width enters the bending stiffness only once.`],[`20% more thickness`,`Thickness is cubed. The 1.2 factor becomes 1.728 in stiffness.`],[`They are equal.`,`Equal mass increases put material at different distances from the middle.`]],correct:1},fem:{goal:`Follow two unknowns from the mesh to the tip.`,at:655,task:`Step along the mesh. Use Math to follow the root constraints and the two retained coordinates.`,question:`Nine nodes have two values each. After clamping the root, how many free values remain?`,answers:[[`16`,`The root fixes two of eighteen. Classical elimination then reduces sixteen to two tip quantities.`],[`18`,`Count the two fixed root values separately.`],[`2`,`That comes later, after eliminating fourteen internal values.`]],correct:0},solver:{goal:`Recover a sign that the direct counts hide.`,at:745,task:`Flip relative sign. Toggle Read Z and Read X to see which basis notices the change.`,question:`How can we tell [2, 3] and [2, −3] apart after normalization?`,answers:[[`Take more Z shots.`,`The Z probabilities are identical even with perfect statistics.`],[`Reverse both signs together.`,`A common sign is global and leaves the two distributions alone.`],[`Apply H on fresh copies before reading.`,`The sum at 0 changes from 5 to −1 before normalization. Squaring gives 25/26 versus 1/26.`]],correct:2},check:{goal:`Separate solver precision from sampling scatter.`,at:844,task:`Choose 64 shots, try a new seed, then compare with 4096 shots per basis.`,question:`Will every larger shot batch give a smaller residual?`,answers:[[`Yes, always.`,`Random fluctuations survive in finite samples. Compare two seeds.`],[`No, the typical scatter decreases.`,`More shots usually help, but one batch can still give a worse direction than another.`],[`The residual must be zero.`,`That confuses exact probabilities with counts from repeated shots.`]],correct:1},decision:{goal:`Allow for a thin print before choosing a layer count.`,at:910,task:`Compare the 30 and 31 layer points in Layer sweep. Check the case 0.10 mm below nominal.`,question:`Which is the lightest design that passes both modeled cases?`,answers:[[`29 layers`,`The nominal drop already exceeds 1.20 mm.`],[`30 layers`,`The nominal design passes, but at 5.9 mm the drop is about 1.217 mm.`],[`31 layers`,`At 6.1 mm actual thickness the predicted drop is 1.101 mm. Nominal mass is 15.5 g.`]],correct:2},recap:{goal:`Decide how to verify the engineering result.`,at:954,task:`Try a different modulus. See how uncertain material properties affect the prediction.`,question:`What is the next practical check before trusting the printed arm?`,answers:[[`Measure a matching print under a known load.`,`Use the same process and orientation. Measure dimensions and tip drop, then compare with the model.`],[`Run more quantum shots.`,`Shot statistics cannot tell us the actual stiffness or fixture compliance.`],[`Treat 31 layers as a load rating.`,`A single thickness scenario cannot establish a safe load rating.`]],correct:0}},np=`qubit-part.guide.v1`,rp=class{auto=!1;answers={};constructor(){try{let e=JSON.parse(localStorage.getItem(np)??`{}`);this.auto=e.auto===!0;for(let{id:t}of w){let n=e.answers?.[t];Number.isInteger(n)&&tp[t].answers[n]&&(this.answers[t]=n)}}catch{}}get total(){return w.filter(({id:e})=>this.answers[e]===tp[e].correct).length}save(){try{localStorage.setItem(np,JSON.stringify({auto:this.auto,answers:this.answers}))}catch{}}};function ip(e,t,n){let{id:r,title:i}=w[e],a=tp[r],o=t.answers[r],s=o!==void 0,c=o===a.correct,l=w[e+1],u=s?`<div class="feedback `+(c?`good`:`retry`)+`"><b>`+(c?`That’s right.`:`Try another answer.`)+`</b> `+a.answers[o][1]+`</div>`:``;return`<section class="guide">
    <div class="between"><span class="tag">Chapter ${e+1} / ${w.length}</span><small>${t.total} of ${w.length} correct</small></div>
    <div class="milestones" aria-hidden="true">${w.map((n,r)=>`<i class="`+(t.answers[n.id]===tp[n.id].correct?`done`:r===e?`here`:``)+`"></i>`).join(``)}</div>
    <h3>${i}</h3>
    ${n?``:`<p>`+a.goal+`</p>`}
    <label class="guide-auto"><input type="checkbox" id="auto-check" ${t.auto?`checked`:``}> Pause for a check after each chapter</label>
    ${n?``:N(`guide-resume`,`Continue watching`,j(`Play`)+` Continue watching`,`class="return"`)}
    <fieldset><legend>Quick check</legend>
    <p>${a.question}</p>
    ${a.answers.map(([e],t)=>N(`answer-`+t,e,`<b>`+String.fromCharCode(65+t)+`</b>`+e,`aria-pressed="`+(o===t)+`"`)).join(``)}
    <div aria-live="polite" id="explanation">${u}</div></fieldset>
    <div class="guide-actions">${s?N(`retry`,`Try again`,`Try again`):``}
    ${N(`guide-next`,l?`Continue to next chapter`:`Finish film`,(c?`Continue`:`Skip`)+(l?` to chapter `+(e+2):` to finish`)+j(`ArrowRight`),`class="return"`)}</div>
    <h3>Try it yourself</h3><p>${a.task}</p>
    <div class="choices">${N(`guide-try`,`Try the experiment`,j(`Compass`)+` Try it`)}${N(`guide-replay`,`Replay demonstration`,j(`RotateCcw`)+` `+C(a.at))}</div>
    <details><summary>Review all checks</summary>
    ${w.map(({title:e,id:n},r)=>N(`review-`+r,e,`<time>`+(t.answers[n]===tp[n].correct?`✓`:r+1)+`</time>`+e,`class="row"`)).join(``)}
    ${N(`guide-clear`,`Reset all answers`,`Reset all answers`)}</details></section>`}var ap=[{name:`Source`,role:`Start with a single horizontally polarized photon. A separate herald signal tells the counter when to look.`,options:[`810 nm heralded photon module`,`White LED with a dimmer`],correct:0,why:`An LED produces random photon numbers and no herald. Choose the specialist source with a trigger output.`},{name:`Prepare`,role:`Split the weight between horizontal (0) and vertical (1) while keeping both paths coherent. We need a reversible rotation.`,options:[`Absorbing sheet polarizer`,`810 nm half-wave plate on a rotation mount`],correct:1,why:`An absorbing polarizer discards part of the input. The half-wave plate rotates the input without that projection.`},{name:`Phase`,role:`Delay the vertical component relative to the horizontal one without dimming it. Choose a tunable plate for this wavelength.`,options:[`810 nm variable phase retarder`,`Neutral density filter`],correct:0,why:`A neutral filter reduces intensity. A retarder changes the relative phase between the two polarizations.`},{name:`Read basis`,role:`Let the same instrument measure Z directly or X after a Hadamard. We need a removable plate matched to our 810 nm source.`,options:[`1550 nm telecom half-wave plate`,`810 nm half-wave plate on a flip mount`],correct:1,why:`A plate specified at 1550 nm need not give a half-wave delay at 810 nm. Match the design wavelength.`},{name:`Route`,role:`Send horizontal light to port 0 and vertical light to port 1. The exit port must carry the answer.`,options:[`Non-polarizing 50/50 splitter`,`810 nm polarizing splitter cube`],correct:1,why:`An ordinary 50/50 splitter makes a random path choice for either input. Choose the cube that sorts polarizations.`},{name:`Count`,role:`Resolve individual detections at both ports and match their arrival times with the source herald. A host computer records the coincidences.`,options:[`Two silicon single-photon counters + time tagger`,`Camera + optical power meter`],correct:0,why:`Average power cannot label individual heralded trials. Single-photon modules and a time tagger can register the matching events.`}];function op(e,t){return e[t]===ap[t].correct}function sp(e){return ap.every((t,n)=>op(e,n))}function cp(e){if(!sp(e))throw Error(`Install all six modules first.`);return ap.map((t,n)=>({station:t.name,part:t.options[e[n]]}))}function lp(){return{task:`arm`,basis:`both`,phase:180,sign:1,shots:512,seed:42,position:1,layers:30,shortfall:.1}}var up=Math.PI/180,dp=30;function em(e,t){if(cp(e),!Number.isInteger(t/15)||Math.abs(t)>90)throw RangeError(`Use a marked trim position.`);let n=dp+t,r=[0,90,180].map((e,t)=>od(n+e,512,104+t)),[i,a,o]=r.map(e=>e.counts[0]/512),s=Math.atan2(1-2*a,i-o)/up;return{trim:t,readings:r,angle:s,suggested:Math.max(-90,Math.min(90,t-15*Math.round(s/15))),pass:i>=.99&&o<=.01,shots:512,seeds:[104,105,106]}}function tm(e){let t={...dt,h:e.layers*tn,s:e.position,short:e.shortfall},n=e.task===`arm`?ua(t):null;return{arm:t,fit:n,angle:n?n.best.angle*e.sign:Math.PI/2,degrees:n?0:e.phase}}function nm(e,t){let{angle:n,degrees:r}=tm(e);function i(i){let a=()=>{let a=O(O(ar(),e.task===`arm`?ti(n):D),ei((r+dp+t)*up));return i===`X`?O(a,D):a},o=ni(a()),s=ta(()=>[a()],e.shots,e.seed,i===`X`?82:81);return{basis:i,exact:o,counts:s,contrast:(s[0]-s[1])/e.shots}}return{z:e.basis===`X`?null:i(`Z`),x:e.basis===`Z`?null:i(`X`)}}function rm(e,t,n){let r=cp(e),i=em(e,t);if(!i.pass)throw Error(`Calibrate the retarder before running a job.`);let a={...n};if(![`phase`,`arm`].includes(a.task)||![`Z`,`X`,`both`].includes(a.basis)||![64,512,4096].includes(a.shots)||!Number.isSafeInteger(a.seed)||![-1,1].includes(a.sign)||!Number.isInteger(a.layers)||a.layers<20||a.layers>35||!Number.isFinite(a.phase)||Math.abs(a.phase)>360)throw RangeError(`Choose a supported setting.`);let{angle:o,degrees:s,arm:c,fit:l}=tm(a),{z:u,x:d}=nm(a,t),f=u&&d&&l?ia(d.contrast,u.contrast):null,p=f&&l?la(l.system,f):null,m=l?rr(c):null;return{model:`Ideal 810 nm single-photon polarization simulation. Accepted heralds only. No optical losses, dark counts or noise beyond sampling.`,components:r,calibration:i,job:a,preparation:{wavePlateDegrees:o/(4*up),rotationRadians:o,phaseDegrees:s},z:u,x:d,shotsUsed:a.shots*(a.basis===`both`?2:1),engineering:l&&m?{assumptions:`Linear Euler–Bernoulli beam, homogeneous solid, fixed root. Static 2.50 N load. No fixture or sensor stiffness or mass. One thickness scenario.`,units:{dimensions:`mm`,E:`MPa`,F:`N`,mass:`g`,s:`fraction of span`,slope:`rad`},arm:c,estimate:p,idealTip:l.q[0],fitCircuits:l.evaluations,directTip:tr(dn(c))[16],nominal:m.nominal,lightest:m.robust??null,selected:m.points[a.layers-20]}:null}}var im=`<defs>
<linearGradient id="board" x2=".6" y2="1"><stop stop-color="#354868"/><stop offset="1" stop-color="#15233d"/></linearGradient>
<linearGradient id="housing" x2="0" y2="1"><stop stop-color="#5c7298"/><stop offset=".19" stop-color="#263952"/><stop offset=".82" stop-color="#111a2c"/><stop offset="1" stop-color="#354765"/></linearGradient>
<linearGradient id="post"><stop stop-color="#334563"/><stop offset=".32" stop-color="#bacde3"/><stop offset=".57" stop-color="#667e9e"/><stop offset="1" stop-color="#172641"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2=".95" y2=".65"><stop stop-color="#a6fafa"/><stop offset=".41" stop-color="#3880be"/><stop offset=".6" stop-color="#7b69d0"/><stop offset="1" stop-color="#382a72"/></linearGradient>
<pattern id="holes" width="22" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(27)">
<ellipse cx="6" cy="8" rx="2.3" ry="1.6" fill="#121c32" stroke="#566988" stroke-width=".8"/></pattern>
<filter id="halo" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4"/></filter>
<g id="foot">
<ellipse cy="73" rx="54" ry="14" fill="#030919" opacity=".4" filter="url(#halo)"/>
<path d="M-39 60h61l15 22v7h-60l-16-22Z" fill="#0c1326"/>
<path d="M-39 60h61l15 22h-60Z" fill="#4b6080" stroke="#8094b5"/>
<g fill="#111d33" stroke="#9db3d1"><ellipse cx="-25" cy="66" rx="4" ry="3"/><ellipse cx="24" cy="76" rx="4" ry="3"/></g>
<rect x="-17" y="37" width="34" height="35" fill="url(#post)" rx="4"/><ellipse cy="37" rx="17" ry="6" fill="#354669"/><rect x="-9" y="9" width="18" height="29" rx="4" fill="url(#post)"/>
<rect x="8" y="46" width="18" height="11" fill="url(#housing)" rx="3"/></g>
<g id="wheel"><use href="#foot"/>
<path d="M-12 -45h25v90h-25Z" fill="url(#housing)"/><ellipse cx="-12" rx="28" ry="45" fill="url(#housing)" stroke="#7887a7"/>
<ellipse cx="10" rx="30" ry="46" fill="url(#housing)" stroke="#9cafd7" stroke-width="2"/>
<ellipse cx="10" rx="25" ry="40" fill="#0b1327" stroke="#8395b9" stroke-width="4" stroke-dasharray="1.4 5.8"/>
<ellipse cx="10" rx="19" ry="31" fill="url(#glass)" stroke="#9dabd0" stroke-width="2"/>
<path d="M-4 -13Q7 -32 21 -21L1 18Z" fill="#ffffff" opacity=".22"/>
<rect x="-10" y="-59" width="15" height="15" rx="2" fill="url(#post)"/>
</g>
<g id="block"><use href="#foot"/><path d="M-33 -17v48h65v-48Z" fill="url(#housing)" stroke="#577092"/>
<path d="M-33 -17l-18 -23h66l17 23Z" fill="#506787" stroke="#839abc"/>
<path d="M-33 31l-18 -23v-48l18 23Z" fill="#162440" stroke="#5e769f"/>
<path d="M-23 4h36m-36 5h36m-36 5h36" stroke="#091121" stroke-width="2"/>
<circle cx="21" cy="-6" r="3" fill="#7bffe0"/></g>
<g id="counter">
<use href="#block"/><path d="M-59 -13h21v26h-21Z" fill="url(#housing)"/>
<ellipse cx="-59" rx="8" ry="13" fill="#090f21" stroke="#91a2c7" stroke-width="2"/></g>
</defs>`,am=`<use href="#block"/><path d="M30 -18h20v36H30Z" fill="url(#housing)"/><ellipse cx="50" rx="11" ry="18" fill="#111d30" stroke="#a5bddb" stroke-width="2"/><ellipse cx="50" rx="6" ry="10" fill="#a289ff"/>`,om=`<use href="#foot"/><g stroke="#94d9fb" stroke-width="1.6"><path d="M-33 -38h46l20 26h-46Z" fill="#588de5"/>
<path d="M-13 -12h46v49h-46Z" fill="url(#glass)"/><path d="M-33 -38l20 26v49l-20-26Z" fill="#3d619c"/><path d="M-33 -38l66 26v49l-66-26Z" fill="#5ad6fb" fill-opacity=".23"/></g>`,sm=[90,215,331,447,556,697];function cm(e,t,n,r){let i=e===n,a=op(t,e),o=i?B:a?V:`#92a2ba`,s=`<g transform="translate(10,0) scale(.6 1) rotate(${r[e]||0})"><path d="M0 -29v58" stroke="${e===2?`#ffd494`:`#b6fff6`}" stroke-width="3" stroke-dasharray="${e===2?`4 3`:`none`}"/></g>`,c=[am,`<use href="#wheel"/>`+s,`<use href="#wheel"/>`+s,`<use href="#wheel"/>`+s,om,`<use href="#counter"/>`][e],l=`<path d="M-36 53h54l19 30h-54Z" fill="${o}" fill-opacity=".12" stroke="${o}" stroke-width="2" stroke-dasharray="5 4"/><path d="M0 58V78M-10 68H10" stroke="${o}" stroke-width="2"/>`;return`<g transform="translate(${sm[e]} 115)">
 <path d="M0 -77V${a?-61:43}" stroke="${o}" stroke-dasharray="3 4" opacity=".6"/>
 <circle cy="-93" r="15.5" fill="${i?o:`#101d34`}" stroke="${o}"/>
 <text text-anchor="middle" y="-87" fill="${i?`#081020`:o}" font-size="18">${e+1}</text>
 ${i?`<ellipse cy="69" rx="51" ry="19" fill="#bd9aff26" stroke="#b997ff" stroke-width="2"/>`:``}
 ${a?c:l}</g>`}function lm(e,t,n,r){let i=sp(e),a=`M135 115H638 M556 115L595 181`,o=i?`<path d="${a}" stroke="#64eeff" filter="url(#halo)" stroke-width="7"/><path d="${a}" stroke="#a4faff" stroke-width="2"/>`:``,s=op(e,5)?`<g transform="translate(625 211)"><use href="#block"/><ellipse cx="-30" cy="-30" rx="16" ry="9" fill="#0e1930" stroke="#a9bfdb" stroke-width="2"/><ellipse cx="-30" cy="-30" rx="10" ry="5" fill="url(#glass)"/></g><g fill="#fff" font-size="19"><text x="693" y="137">0</text><text x="621" y="233">1</text></g>
 <path d="M729 118C794 146 739 249 801 278M657 212Q749 255 746 322" fill="none" stroke="#0c1424" stroke-width="6"/>`:``;return`<svg class="optics" viewBox="0 0 806 348" role="img" aria-label="Simulated optical table. ${ap.filter((t,n)=>op(e,n)).map(e=>e.name).join(`, `)||`Empty`}. ${i?`The polarizing cube splits outcomes into detector ports 0 and 1.`:``}">${im}
 <path d="M8 110H687L798 304V322H117L8 128Z" fill="#101c33" stroke="#425879"/>
 <path d="M8 110H687L798 304H117Z" fill="url(#board)" stroke="#6680a8" stroke-width="2"/>
 <path d="M13 113H684L790 300H119Z" fill="url(#holes)"/>
 <path d="${a}" stroke="#96cce6" stroke-width="2" stroke-dasharray="5 9" opacity=".6"/>
 ${ap.map((i,a)=>cm(a,e,t,[0,n,0,r===`Z`?0:22.5])).join(``)}
 ${s}${o}
 <g transform="translate(151 227) skewX(27)"><rect width="188" height="48" rx="5" fill="#0d1931" stroke="#5c79a2"/>
 <text x="14" y="20" fill="#acc1e0" font-size="14" letter-spacing="2">Q / 01 · 810 nm</text>
 <text x="14" y="39" fill="${i?V:B}" font-size="14">${i?`OPTICAL PATH`:`ASSEMBLY`}</text></g></svg>`}var um=(e,t,n=``)=>`<button type="button" data-action="${e}" ${n}>${t}</button>`,dm=(e,t,n=!0)=>um(e,t+j(`ArrowRight`),`class="advance" `+(n?``:`disabled`)),eh=(e,t,n,r,i)=>`<label>${t}<select id="opt-${e}">${r.map((e,t)=>`<option value="${e}" ${e===n?`selected`:``}>${i?.[t]??e}</option>`).join(``)}</select></label>`,th=(e,t,n=!0)=>`<div class="lab-note ${n?``:`attention`}"><strong>${e}</strong><p>${t}</p></div>`,nh=`<details><summary>Inside this optical computer</summary><p>A single photon carries one qubit. Horizontal polarization means 0 and vertical means 1. A herald is a timing signal announcing a trial. We count only coincidences between a herald and a detector click.</p>
<p>Catalog optics, mounts and a breadboard are standard lab supplies. A heralded source, two single-photon detectors, a retarder driver and a time tagger are specialist equipment. A host computer programs the settings, processes timestamps and performs the classical calculations.</p>
<p>This teaching simulation uses ideal accepted events. A real instrument requires trained supervision, optical safety controls, alignment, loss measurements and detector characterization. The two-qubit Bell example needs a pair source and another analysis channel.</p></details>`;function rh(e){let t=e.station,n=ap[t],r=t<0&&sp(e.kit),i=ap.filter((t,n)=>op(e.kit,n)).length;return`<div class="lab-kicker">Optics catalog · ${i} / 6 fitted</div>
 <h3>${r?`Bench assembled`:n.name+` · station `+(t+1)}</h3>
 <p>${r?`Follow one photon from left to right. The splitter routes it to a detector. Next, check whether the phase dial is centered.`:n.role}</p>
 ${!r||e.error?n.options.map((n,r)=>um(`fit-`+r,`<b>${r?`B`:`A`}</b><span>${n}</span>`,`class="part-option" aria-pressed="${e.kit[t]===r}"`)).join(``):``}
 ${e.error?th(`Check the part`,e.error,!1):``}
 ${r?dm(`go-1`,`Calibrate bench`):`<p class="hint">Choose a compatible component. Select a numbered station to review its role.</p>`}
 ${i?`<details><summary>Fitted components</summary>`+ap.map((t,n)=>op(e.kit,n)?`<p><b>${t.name}</b> · ${t.options[e.kit[n]]}</p>`:``).join(``)+`</details>`:``}
 ${nh}`}function ih(e){let t=e.calibration;return`<div class="lab-kicker">Reference test · H → P → H</div><h3>Find the phase offset</h3>
 <p>At 0° almost every photon should reach port 0. At 180° almost none should. The 90° test tells us which way to turn the trim.</p>
 ${eh(`trim`,`Phase trim (degrees)`,e.trim,Array.from({length:13},(e,t)=>15*(t-6)))}
 ${um(`calibrate`,j(`Play`)+` Run reference test`,`class="run-check"`)}
 ${t?`<div class="cal-readings">${t.readings.map((e,t)=>`<div><b>${t*90}°</b>${cl(e.counts[0]/512,V)}<span>${e.counts[0]} / 512</span></div>`).join(``)}</div>
 <small>Port 0 clicks · 512 fresh photons per setting</small>
 ${t.pass?th(`Reference passed`,`Both dark ports meet the 1% leakage limit. Keep this trim for the job.`)+dm(`go-2`,`Design a job`):th(`Offset detected`,`The three counts suggest a remaining turn of ${P(t.angle,1)}°. Set the trim to ${t.suggested}° and run again.`,!1)}`:`<p class="hint">Both dark ports must receive at most 1% of the clicks. Start with the current setting.</p>`}
 <details><summary>How the estimate works</summary><p>Use the difference in zero fractions at 0° and 180° to estimate cosine. One minus twice the fraction at 90° estimates sine. Their angle gives the signed offset. Round the correction to a 15° dial step.</p></details>`}function ah(e){let t=e.task===`arm`;return`<div class="lab-kicker">Job builder · ideal simulation</div><h3>Program the optical bench</h3>
 ${eh(`task`,`Experiment`,e.task,[`arm`,`phase`],[`Sensor arm · signed solution`,`Interference · port test`])}
 <p>${t?`Read the fitted direction of tip drop and tilt. Try reversing the tilt or omitting X. Then compare your reconstruction with the direct calculation.`:`Turn the second amplitude. Predict which port wins when the last H brings the paths together.`}</p>
 <div class="lab-inputs">
 ${t?eh(`position`,`Load position`,e.position,[.25,.5,.75,1],[`25 mm`,`50 mm`,`75 mm`,`100 mm`])+eh(`layers`,`Layers · 0.20 mm`,e.layers,Array.from({length:16},(e,t)=>t+20))+eh(`shortfall`,`Shortfall (mm)`,e.shortfall,[0,.05,.1,.2,.5,1,1.2])+eh(`sign`,`Trial tilt`,e.sign,[1,-1],[`As fitted`,`Reverse sign`]):eh(`phase`,`Phase (degrees)`,e.phase,[...new Set([0,5,10,20,30,45,90,135,180,270,360,e.phase])].sort((e,t)=>e-t))}
 ${eh(`basis`,`Readout`,e.basis,[`both`,`Z`,`X`],[`Z and X`,`Z only`,`X only`])}
 ${eh(`shots`,`Shots per basis`,e.shots,[64,512,4096])}
 </div>
 <div class="between"><small>Seed ${e.seed}</small>${um(`seed`,j(`RotateCw`)+` New seed`)}</div>
 ${dm(`run`,`Run job · `+e.shots*(e.basis===`both`?2:1)+` shots`)}`}function oh(e){return`<div class="lab-kicker">Simulated record · seed ${e.job.seed}</div><h3>${e.shotsUsed} detected photons</h3>
 ${[e.z,e.x].map(t=>t?`<section class="port-plot"><div><strong>${t.basis===`Z`?`Z · direct`:`X · H then Z`}</strong><small>Ideal</small><small>Clicks</small></div>
 ${t.counts.map((n,r)=>`<div><label>${r} ${cl(n/e.job.shots,r?H:V)}</label><span>${F(t.exact[r])}</span><b>${n}</b></div>`).join(``)}
 <small>Measured contrast (0 − 1) / shots = ${P(t.contrast,4)}</small></section>`:``).join(``)}
 <p class="hint">Bars show observed fractions. The simulator also knows the exact probabilities. Different seeds give different batches.</p>`}function sh(e){let t=e.engineering,n=``;if(t){let r=t.estimate,{thin:i,n:a,tip:o,mass:s,h:c}=t.selected,l=o<=t.arm.target&&i<=t.arm.target,u=t.lightest?t.lightest.n===a?`Lightest qualifying design.`:`Lightest passing both checks · ${t.lightest.n} layers.`:`No design qualifies in this range.`;n=`<h3>Did the sign survive?</h3>
   ${r?`<div class="readings"><span>Classical tip</span><b>${P(t.directTip,5)} mm</b><span>Ideal fitted tip</span><b>${P(t.idealTip,5)} mm</b>
   <span>Sampled tip</span><b>${P(r.q[0],5)} mm</b><span>Relative residual</span><b>${r.residual.toExponential(3)}</b></div>
   <p>${e.job.sign<0?`You reversed only the tilt. Z misses that change. H swaps the X probabilities and the predicted force misses the load. Retry with the fitted tilt.`:`H combines the two amplitudes. X reveals the relative sign, Z fixes the balance, and a classical fit restores millimeters. More shots usually reduce scatter.`}</p>`:th(`Direction unresolved`,!e.x||!e.z?`One measurement axis leaves a sign ambiguity. Choose Z and X, then run again.`:`Both contrasts vanished. Try a fresh seed.`,!1)}
   ${th(a+` layers · `+(l?`passes both`:`misses target`),`${P(c,2)} mm nominal · ${P(s,2)} g<br>Nominal drop ${P(o,6)} mm<br>At ${P(c-t.arm.short,2)} mm actual · ${P(i,6)} mm<br>${u}`,l)}
   <p class="hint">The classical sweep sets the 1.20 mm decision. Verify a matching print under load. A single thickness scenario cannot establish a safe load rating.</p>
   <details><summary>Model and cost</summary><p>100 × 20 mm solid polymer span, 2000 MPa modulus, fixed root, 2.50 N point load. Small-deflection Euler–Bernoulli bending. Layer bonding, temperature and fixture flex can change the result.</p><p>The ideal fit used ${t.fitCircuits} simulated basis circuits before this sampled job. Reduction and scale recovery run on the host. A direct classical calculation is the practical choice here.</p></details>`}else n=`<h3>Did the paths add or cancel?</h3>${e.x?th(`Port 1 · `+F(e.x.counts[1]/e.job.shots)+` observed`,Math.abs(e.x.exact[0]-.5)<1e-9?`The two sums have equal lengths. Random counts need not tie.`:e.x.exact[0]>.5?`The contributions reinforce at port 0. Try a half turn to reverse the winner.`:`The contributions reinforce at port 1. Return the phase to zero and compare.`):th(`The direct counts hide phase`,`Read X as well. The last H makes the amplitudes meet before detection.`,!1)}
  <p>Compare 0° and 180°. The Z odds stay equal, while the X outcomes swap. The same test reveals the sign of the arm’s tilt.</p>`;return n+`<div class="lab-actions">${dm(`go-2`,`Edit job`)}${um(`download`,j(`Download`)+` Export JSON`)}</div>`}function ch(e){let{step:t}=e,n=[`Assemble`,`Calibrate`,`Program`,`Results`],r=[!0,sp(e.kit),!!e.calibration?.pass,!!e.report],i=t===3?oh(e.report):`${lm(e.kit,t===0?e.station:t===1?2:-1,t===2?tm(e.job).angle*45/Math.PI:22.5,t===2?e.job.basis:`both`)}
 ${t===0?function(e){return`<div class="station-list">${ap.map(({name:t},n)=>um(`seat-`+n,`<b>${n+1}</b>${t} ${op(e.kit,n)?`<strong>✓</strong>`:``}`,`aria-pressed="${e.station===n}"`)).join(``)}</div>`}(e):t===1?`<div class="circuit-program">|0⟩ → H → P(trim + test) → H → Z</div>`:function(e){let{job:t}=e,{angle:n,degrees:r}=tm(t),i=t.task===`arm`?`Ry(`+P(n,3)+`)`:`H`,a=t.basis!==`Z`,o=t.basis!==`X`;return`<div class="circuit-program"><b>|0⟩</b> → <b>${i}</b> → <b>P(${r}°)</b> → <b>${a&&o?`Z / H → Z`:a?`H → Z`:`Z`}</b></div>
 <p class="hint">Set the first plate to ${P(n*45/Math.PI,2)}°. ${a?`Insert the 22.5° analyzer for X.`:``} ${o?`Bypass it for Z.`:``} Each setting uses fresh photons.</p>`}(e)}`,a=t===0?rh(e):t===1?ih(e):t===2?ah(e.job):sh(e.report);return`<nav class="lab-flow" aria-label="Capstone steps">${n.map((e,n)=>um(`go-`+n,`<b>${n+1}</b>${e}`,`${r[n]?``:`disabled`} ${t===n?`aria-current="step"`:``}`)).join(``)}</nav>
 <div class="lab-grid"><div class="lab-visual">${i}
 ${t>=2?`<details><summary>Inspect the running TypeScript</summary><small>${ll.opticalJob.name}</small><pre><code>${ul(ll.opticalJob.body)}</code></pre></details>`:``}</div>
 <section class="lab-instruction" tabindex="-1">${a}</section></div>`}function lh(){return{step:0,kit:ap.map(()=>-1),station:0,trim:0,job:lp(),report:null,calibration:null,error:``}}var uh=class{state=lh();dialog=document.createElement(`dialog`);body;constructor(){let e=this.dialog;e.id=`workshop`,e.setAttribute(`aria-labelledby`,`lab-title`),e.innerHTML=`<div class="lab-head"><div><small>Capstone · one-qubit simulation</small><h2 id="lab-title">Photon lab</h2></div>
  <div><button data-action="reset" aria-label="Reset bench">${j(`RotateCcw`)} Reset</button><button data-action="close" aria-label="Close lab">${j(`X`)}</button></div></div>
  <div id="lab-body"></div><div role="status" class="lab-feedback"></div>`,document.body.append(e),this.body=e.querySelector(`#lab-body`),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);t&&!t.disabled&&this.action(t.dataset.action)}),e.addEventListener(`change`,e=>{let t=e.target,n=t.id.slice(4);n===`trim`?(this.state.trim=+t.value,this.state.calibration=null):Object.assign(this.state.job,{[n]:[`task`,`basis`].includes(n)?t.value:+t.value}),this.state.report=null,this.render(`#`+t.id)})}open(e){let t=this.state;e&&(Object.assign(t.job,e),t.report=null,t.calibration?.pass&&(t.step=2)),this.render(),this.dialog.showModal(),this.dialog.scrollTop=0,this.dialog.querySelector(`[data-action=close]`).focus()}render(e){let t=this.dialog.scrollTop;this.body.innerHTML=ch(this.state),this.dialog.scrollTop=e?t:0,this.dialog.open&&(e?this.body.querySelector(e)?.focus({preventScroll:!0}):this.body.querySelector(`.lab-instruction`).focus({preventScroll:!0}),this.dialog.querySelector(`.lab-feedback`).textContent=this.state.error||this.body.querySelector(`.lab-note`)?.textContent||this.body.querySelector(`h3`)?.textContent||``)}action(e){let t=this.state,[n,r]=e.split(`-`),i;switch(t.error=``,n){case`close`:this.dialog.close();return;case`reset`:this.state=lh();break;case`seat`:t.station=+r,i=`[data-action="`+e+`"]`;break;case`fit`:{let n=t.station;+r===ap[n].correct?(t.kit[n]=+r,t.station=sp(t.kit)?-1:ap.findIndex((e,n)=>!op(t.kit,n)),i=sp(t.kit)?`[data-action=go-1].advance`:`.part-option`):(t.error=ap[n].why,i=`[data-action="`+e+`"]`);break}case`go`:t.step=+r,t.step===0&&sp(t.kit)&&(t.station=-1);break;case`calibrate`:t.calibration=em(t.kit,t.trim),i=`[data-action=calibrate]`;break;case`seed`:t.job.seed=t.job.seed+1>>>0,t.report=null,i=`[data-action=seed]`;break;case`run`:t.report=rm(t.kit,t.trim,t.job),t.step=3;break;case`download`:{let e=document.createElement(`a`);e.download=`photon-lab-`+t.job.seed+`.json`,e.href=URL.createObjectURL(new Blob([JSON.stringify(t.report,null,2)],{type:`application/json`})),e.click(),URL.revokeObjectURL(e.href);return}}this.render(i),(t.error||n===`calibrate`)&&this.body.querySelector(`.lab-note`)?.scrollIntoView({block:`nearest`})}},dh=new URL(`tracks-C5kzLF8d.mp3`,import.meta.url).href,eg={basics:[`A switch gives one answer. A qubit also gives one answer when we read it.`,`Now look at the arrows. Both experiments give equal odds, but one arrow points the other way.`,`This last gate adds the arrows for zero, and subtracts them for one.`,`One sum vanishes. The other survives. That hidden difference is called relative phase.`,`Try turning the second arrow. Which output wins when the arrows point together?`],schedule:[`Two jobs share a resource. Give each job an early or a late slot.`,`Each bit names a slot. Zero one and one zero keep the jobs apart.`,`Start with four equal chances. A phase marks the separated plans without changing their odds.`,`Now mix the paths. Interference moves probability toward the two good plans.`,`We can check all four by hand. For a real schedule, compare against a classical scheduler.`],risk:[`A rare event carries a cost. What should we budget for one trial, on average?`,`We supply the chance of the event. A rotation puts that chance into the one outcome.`,`Prepare and read fresh qubits. Count the ones and divide by the number of trials.`,`Multiply by the cost. The sampled estimate moves around the exact average.`,`Simple multiplication wins here. A larger quantum approach must also pay to load the risk model.`],material:[`Picture one electron shared between two sites. Which combination has the lowest energy?`,`The two arrows give the weights and signs of the sites in our model.`,`Read in two directions. One reveals the imbalance. The other reveals how the sites mix.`,`Turn the angle and watch the energy fall, then rise. The valley marks the best combination.`,`Check the valley against a direct calculation. Real materials need many more states.`],alignment:[`Imagine two paths through a light sensor. One detector should stay dark.`,`A small delay turns one arrow. When the paths meet, cancellation is incomplete.`,`A photon can now reach the dark port. Count how often that happens.`,`Bring the phase error down. Watch the fraction of stray clicks shrink.`,`A quiet port is encouraging. Check losses and background counts before trusting a real sensor.`],sourceCheck:[`Two sources send paired signals. Are we seeing entanglement, or just copies of a random bit?`,`Read both sides the usual way. Both sources always agree.`,`Now give each side the same mixing gate before you read it.`,`The random copies sometimes disagree. Our ideal entangled pair still matches.`,`This separates our two models. A physical source needs more tests before we can certify it.`],audit:[`A sensor sits on a flexible arm. How far will the end bend under a load?`,`The classical model keeps two numbers at the tip. One measures drop, the other describes tilt.`,`A qubit represents their ratio. Mixing the paths reveals the relative sign.`,`Move the load inward. Both methods predict a smaller drop. Sampled readings can miss the target.`,`Use the direct solve here. Include preparation, measurements and reconstruction when timing a quantum trial.`],printPlan:[`A printed arm has to stay above a clearance line. How light can we make it?`,`Try twenty nine layers. The thin arm bends too far under our load.`,`Thirty layers pass on paper. What happens if the printer leaves the part slightly thin?`,`One more layer clears the line even with a tenth of a millimeter missing.`,`This sweep is classical. Measure a matching test piece before accepting the design.`],agriculture:[`Two fields need irrigation, but they share one pump. When should each field get water?`,`Compare with a pump timer. Then add water limits and weather before judging a larger schedule.`],air:[`Two aircraft need the same inspection bay before departure. Can we avoid a clash?`,`Check against a maintenance planner. Count missed departures as well as computing time.`],auto:[`A vehicle sensor needs a light mounting arm. Can it hold position under load?`,`Compare with a beam calculation, then measure vibration and movement on the actual mount.`],banking:[`A lender wants to estimate the average loss from missed repayments.`,`Check against historical losses. A faster calculation cannot fix unreliable default probabilities.`],chemicals:[`A chemist wants to understand how an electron moves between two bonding sites.`,`Compare with a chemistry solver using the same model. Add interactions before drawing chemical conclusions.`],construction:[`Two crews need the same crane. Can they finish without waiting on each other?`,`Start with a booking calendar. Real lifts must also respect sequence, permits and safety limits.`],education:[`A teaching lab has two photon sources with identical first results. What should students test next?`,`Ask students to predict the second measurement, then explain why one comparison was inconclusive.`],electricity:[`Two large batteries share a feeder. Charging both at once could exceed its limit.`,`Compare with a grid dispatch solver. Check actual power limits before counting any saving.`],environment:[`A field instrument uses light to detect tiny changes. How would you spot a drifting reference?`,`Compare with calibrated reference readings. Temperature drift can imitate a change in the environment.`],food:[`Two food batches need the same packing line. Can we separate their time slots?`,`Compare with a production calendar. A real plan must include cleaning time between batches.`],government:[`Two neighborhoods need repairs. Only one public works crew is available.`,`Check a dispatch plan for travel time and fair access before comparing how fast it runs.`],health:[`Two hospital teams need the same scanner. Can we avoid double booking?`,`Compare with the booking system. A clinical team must still set priorities and urgent exceptions.`],hospitality:[`A hotel loses income when a reserved room goes unused. What does that cost on average?`,`Check predictions against actual empty rooms. Include replacements and cancellations before pricing a policy.`],insurance:[`An insurer needs a reserve for a possible storm claim. Start with one policy.`,`Compare with the average payout formula. Real storms can trigger many claims together.`],it:[`Two computing jobs compete for one accelerator. Can we schedule them without a collision?`,`Compare against a queue manager. Count waiting time, data transfers and the cost of each run.`],logistics:[`Two trucks arrive at a warehouse with a single loading dock. Who gets which slot?`,`Compare against a dispatch solver. Add delivery windows and driver hours to test a real route.`],manufacturing:[`A factory needs a light printed bracket. Will it still fit if the print comes out thin?`,`Compare measured thickness and drop across a print batch. Use the classical sweep as your baseline.`],media:[`Two animation teams need the same rendering machine. Can both meet their deadlines?`,`Compare with the studio queue. Measure late frames and machine time over a whole production.`],mining:[`Two mine vehicles need the same charging station. They cannot charge together.`,`Compare with a fleet scheduler. Include travel, battery range and shift limits.`],oil:[`A remote pump station could lose production during a shutdown. What is the expected cost?`,`Check observed downtime against the model. Shared equipment can make failures happen together.`],pharma:[`A researcher wants a first estimate of electronic energy in a molecular fragment.`,`Check a small reference calculation first. Electronic energy alone cannot predict how a medicine performs.`],property:[`A landlord wants to budget for a vacant unit. How much rent is at risk?`,`Compare with the rent roll. Check how vacancy rates change by location and season.`],retail:[`A shop could run out of a popular item. How much margin might it lose?`,`Compare with actual sales and stock records. Adjust for customers switching to another item.`],services:[`Two client projects need the same specialist. Can a planner prevent a conflict?`,`Compare with a staffing calendar. Include deadlines and required skills as the team grows.`],chips:[`A chip designer wants to understand an electron shared across two tiny regions.`,`Compare with a numerical device model. Real chips also involve many electrons and temperature effects.`],telecom:[`A fiber link carries light along two paths. Can we detect a change in their relative delay?`,`Check against a conventional optical monitor. Compare sensitivity at the same power and measurement time.`],water:[`Two treatment tanks share a pump. How do we avoid asking it to do two jobs at once?`,`Check the result against a pump schedule. Include storage levels and minimum flow on a real network.`],wholesale:[`A distributor risks a late shipment and a penalty. What should the planning team allow for?`,`Compare predicted penalties with invoices. One upstream delay can affect many orders.`],nonprofit:[`Two outreach teams need one van. Can we schedule both visits without a conflict?`,`Compare with the volunteer calendar. Add travel and accessibility needs before comparing larger plans.`],sports:[`Two teams need the same training ground. Which bookings keep them apart?`,`Compare with a shared calendar. For a full season, include travel and rest days.`],defense:[`Two maintenance teams share one test bench. When can each team use it?`,`Compare with the maintenance roster. Track equipment availability and the cost of delays.`],research:[`A research group receives a new photon source. How can they test what it produces?`,`Compare with a calibrated source and measure in more settings before making an experimental claim.`]},tg={basics:[[0,6.8],[6.8,8.5],[15.3,6],[21.3,7.8],[29.1,6.7]],schedule:[[35.8,6.4],[42.2,6.7],[48.9,8.8],[57.7,7.1],[64.8,8.1]],risk:[[72.9,6.9],[79.8,7.5],[87.3,7.3],[94.6,7.3],[101.9,9]],material:[[110.9,8],[118.9,5.5],[124.4,8.1],[132.5,7.9],[140.4,7.6]],alignment:[[148,6.4],[154.4,7.5],[161.9,6.1],[168,6],[174,8.8]],sourceCheck:[[182.8,8.4],[191.2,5.9],[197.1,5.2],[202.3,7.5],[209.8,8]],audit:[[217.8,6.8],[224.6,8.3],[232.9,7.3],[240.2,8.7],[248.9,9.5]],printPlan:[[258.4,6.5],[264.9,5.9],[270.8,7.4],[278.2,6.2],[284.4,7.4]],agriculture:[[291.8,7.2],[299,7.9]],air:[[306.9,7.3],[314.2,7.7]],auto:[[321.9,7.1],[329,7.5]],banking:[[336.5,5.8],[342.3,10]],chemicals:[[352.3,6.9],[359.2,9.5]],construction:[[368.7,6.2],[374.9,8.6]],education:[[383.5,9],[392.5,8.4]],electricity:[[400.9,7.3],[408.2,7.7]],environment:[[415.9,8.3],[424.2,8.9]],food:[[433.1,6.6],[439.7,7.9]],government:[[447.6,6.6],[454.2,8]],health:[[462.2,6.2],[468.4,8.5]],hospitality:[[476.9,8.3],[485.2,10.3]],insurance:[[495.5,7.3],[502.8,7.6]],it:[[510.4,7.6],[518,8.2]],logistics:[[526.2,6.8],[533,8.8]],manufacturing:[[541.8,7.2],[549,8.4]],media:[[557.4,7.5],[564.9,7.6]],mining:[[572.5,7],[579.5,6.8]],oil:[[586.3,7.8],[594.1,8]],pharma:[[602.1,7.3],[609.4,9.8]],property:[[619.2,6.7],[625.9,7.5]],retail:[[633.4,6.4],[639.8,8.2]],services:[[648,7],[655,8.1]],chips:[[663.1,7.6],[670.7,9.6]],telecom:[[680.3,8.1],[688.4,9.6]],water:[[698,7.1],[705.1,9]],wholesale:[[714.1,7.7],[721.8,7.9]],nonprofit:[[729.7,7],[736.7,9.3]],sports:[[746,6.3],[752.3,7]],defense:[[759.3,6.2],[765.5,7.5]],research:[[773,7.2],[780.2,8.3]]},ng=[`foundation`,`use-case`,`industry`],rg={foundation:`Foundation`,"use-case":`Explore a use case`,industry:`Where will quantum fit in my industry?`},ig={basics:{name:`Meet a qubit`,tag:`Interference`,at:300,source:`phase`,unit:`°`,field:`Relative phase`,values:[0,180,5],question:`Can two equal counts hide a difference?`,task:`Try 0° and 180°. Which setting makes output one certain after the last gate?`,answer:`180°`,other:`0°`,why:`At 180° the contributions to zero cancel. Before the mixing gate, the two outcomes were equally likely.`,limit:`These arrows show the directions of two equal amplitudes. Each measurement gives one result. Repeat the preparation to estimate the odds.`},schedule:{name:`Schedule two jobs`,tag:`Optimization`,at:320,source:`slots`,unit:`°`,field:`Cost phase`,values:[0,180,5],question:`Can two jobs share one resource without a clash?`,task:`Try a 90° phase. Which two plans avoid a conflict?`,answer:`01 and 10`,other:`00 and 11`,why:`Different bits mean different slots. At 90° the mixer cancels both conflicting plans in this ideal circuit.`,limit:`This two-job example uses one round of the quantum approximate optimization algorithm (QAOA). A simple classical check covers all four plans. There is no demonstrated speed advantage.`},risk:{name:`Estimate expected loss`,tag:`Probability`,at:440,source:`loss`,unit:`%`,field:`Event probability`,values:[0,100,1],question:`What does a rare event cost on average?`,task:`Change the probability. What determines the exact expected cost?`,answer:`Probability × cost`,other:`The number of shots`,why:`The trial count affects sampling noise. The expected loss comes directly from the input probability and the event cost.`,limit:`The costs and probabilities are illustrative inputs. This circuit illustrates sampling, a prerequisite for studying amplitude estimation. It does not predict the chance of an event or accelerate this calculation.`},material:{name:`Find the lowest energy`,tag:`Materials`,at:710,source:`energy`,unit:`°`,field:`Trial angle`,values:[0,360,5],question:`How does sharing an electron change its energy?`,task:`Try 135° and 225°. They have the same site probabilities. Is their energy the same?`,answer:`No, the signs matter`,other:`Yes, the odds match`,why:`The mixing measurement changes sign. In this model the energy is the imbalance minus the mixing term.`,limit:`One electron, two ideal sites and arbitrary energy units. The exact minimum is −√2. A real material needs a richer model and validation against classical methods.`},alignment:{name:`Calibrate a light sensor`,tag:`Sensing`,at:345,source:`alignment`,unit:`°`,field:`Phase error`,values:[0,180,1],question:`How can light reveal a tiny delay?`,task:`Compare 5° and 30°. Which setting gives fewer stray clicks on average?`,answer:`5°`,other:`30°`,why:`Smaller phase errors cancel more completely at the dark port in this range. Real counts vary from batch to batch.`,limit:`The 1% target is a teaching threshold. An ordinary optical interferometer can show the same pattern. Test sensitivity and losses against it.`},sourceCheck:{name:`Compare two photon sources`,tag:`Entanglement`,at:490,source:`sourceCheck`,unit:``,field:`Readout`,values:[0,1,1],question:`Are matching bits enough to identify a photon pair?`,task:`Compare direct and mixed readouts. Which one separates these two sources?`,answer:`Mix both sides first`,other:`Read directly`,why:`The Bell pair always agrees in both tests. The matched random bits disagree half the time after a mixing gate on each side.`,limit:`Two ideal source models, measured with fresh pairs. Full experimental verification needs additional settings, uncertainty estimates and separate detection channels.`},audit:{name:`Check a sensor arm`,tag:`Linear equations`,at:730,source:`audit`,unit:` mm`,field:`Load from clamp`,values:[25,100,25],question:`Can a simulated qubit help recover tip drop?`,task:`Slide the load toward the clamp. Which position produces less drop?`,answer:`50 mm`,other:`100 mm`,why:`With the load closer to the support, the bending moment falls. The classical tip estimate falls from 2.000 to 0.625 mm.`,limit:`A 2.50 N load on a 100 × 20 × 5 mm ideal beam. The fitted circuit recovers a direction. Classical steps restore scale. Only the final readout is sampled.`},printPlan:{name:`Choose a print allowance`,tag:`Design for printing`,at:888,source:`reference`,unit:` layers`,field:`Layer count`,values:[20,35,1],question:`How many printed layers meet a 1.20 mm limit?`,task:`Try 30 and 31 layers with a 0.10 mm shortfall. Which clears the limit in both cases?`,answer:`31 layers`,other:`30 layers`,why:`At 30 layers the thin case drops 1.217 mm. At 31 layers it drops 1.101 mm. The clearance check compares unrounded values.`,limit:`Classical ranking with 0.20 mm layers and a 2.50 N tip load. A qubit enters the optional beam solve, not the ranking. A single shortfall is not a reliability bound.`}},ag=Object.keys(ig),og={agriculture:{name:`Agriculture & forestry`,topic:`schedule`,scenario:`Irrigation pump`,terms:`farm fields fishing crops timber`},air:{name:`Aerospace & aviation`,topic:`schedule`,scenario:`Inspection bay`,terms:`airline aircraft airport maintenance`},auto:{name:`Automotive`,topic:`audit`,scenario:`Vehicle sensor mount`,terms:`car mobility vehicles transport`},banking:{name:`Banking & finance`,topic:`risk`,scenario:`Loan default`,terms:`fintech loan lending credit investment financial capital markets`,cost:12e3,chance:4},chemicals:{name:`Chemicals & materials`,topic:`material`,scenario:`Bonding sites`,terms:`chemistry polymer molecule`},construction:{name:`Construction & infrastructure`,topic:`schedule`,scenario:`Shared crane`,terms:`civil engineering crews buildings`},defense:{name:`Defense & security`,topic:`schedule`,scenario:`Team test bench`,terms:`defence maintenance military`},education:{name:`Education & training`,topic:`sourceCheck`,scenario:`Teaching lab`,terms:`university school learning`},electricity:{name:`Energy & utilities`,topic:`schedule`,scenario:`Grid charging`,terms:`renewable power electricity battery batteries`},environment:{name:`Environment & climate`,topic:`alignment`,scenario:`Field instrument`,terms:`sustainability science environmental monitoring waste`},food:{name:`Food & beverage`,topic:`schedule`,scenario:`Packing line`,terms:`processing batch packaging`},government:{name:`Government & public services`,topic:`schedule`,scenario:`Repair crew`,terms:`municipality city policy administration`},health:{name:`Healthcare`,topic:`schedule`,scenario:`Scanner bookings`,terms:`hospital health care medical radiology`},hospitality:{name:`Hospitality & travel`,topic:`risk`,scenario:`Unused room`,terms:`hotel tourism booking`,cost:180,chance:12},insurance:{name:`Insurance`,topic:`risk`,scenario:`Storm claim`,terms:`actuarial liability catastrophe`,cost:25e3,chance:3},it:{name:`IT, software & cloud`,topic:`schedule`,scenario:`Accelerator queue`,terms:`data center artificial intelligence ai machine learning gpu tech technology computing`},logistics:{name:`Logistics & transportation`,topic:`schedule`,scenario:`Loading dock`,terms:`supply chain trucks freight delivery warehouse shipping rail`},manufacturing:{name:`Manufacturing`,topic:`printPlan`,scenario:`Printed bracket`,terms:`industrial factory production printing additive mechanical engineering`},media:{name:`Media & entertainment`,topic:`schedule`,scenario:`Animation rendering`,terms:`film gaming broadcasting publishing`},mining:{name:`Mining & metals`,topic:`schedule`,scenario:`Vehicle charging`,terms:`resources extraction mine`},nonprofit:{name:`Nonprofits & social services`,topic:`schedule`,scenario:`Outreach van`,terms:`charities charity social work ngo`},oil:{name:`Oil & gas`,topic:`risk`,scenario:`Pump shutdown`,terms:`petroleum pipeline refinery downtime`,cost:4e4,chance:5},pharma:{name:`Pharma & life sciences`,topic:`material`,scenario:`Molecular fragment`,terms:`pharmaceutical biotechnology biotech medicine drug`},services:{name:`Professional & business services`,topic:`schedule`,scenario:`Staff allocation`,terms:`law legal consulting human resources hr staffing administrative support`},property:{name:`Real estate & property`,topic:`risk`,scenario:`Unit vacancy`,terms:`rent housing development leasing`,cost:1500,chance:8},research:{name:`Research & photonics`,topic:`sourceCheck`,scenario:`Source verification`,terms:`science optics physics laboratory quantum`},retail:{name:`Retail & e-commerce`,topic:`risk`,scenario:`Stockout`,terms:`consumer goods commerce store sales demand inventory`,cost:320,chance:15},chips:{name:`Semiconductors & electronics`,topic:`material`,scenario:`Chip design`,terms:`hardware devices electronic electron chip`},sports:{name:`Sports & recreation`,topic:`schedule`,scenario:`Shared ground`,terms:`fitness leisure teams sports`},telecom:{name:`Telecommunications`,topic:`alignment`,scenario:`Fiber link`,terms:`network communication optical telecom fibre`},water:{name:`Water & sanitation`,topic:`schedule`,scenario:`Treatment pump`,terms:`water utility tanks waste`},wholesale:{name:`Wholesale & distribution`,topic:`risk`,scenario:`Late delivery`,terms:`vendor supplier commerce distributor`,cost:600,chance:10}},sg=Object.keys(og).sort((e,t)=>og[e].name.localeCompare(og[t].name,`en`));function cg(e){let t=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,``);return sg.filter(n=>{let r=og[n];return t([r.name,r.scenario,r.terms,ig[r.topic].tag].join(` `)).includes(t(e))})}function lg(e){return e in og?og[e].topic:e}var ug=e=>e===`basics`?`foundation`:e in og?`industry`:`use-case`;function dg(e){let t=lg(e),n=e=>eg[e].map((t,n)=>{let[r,i]=tg[e][n];return{text:t,audio:r,length:i,step:n}}),r=n(t);if(t!==e){let[t,i]=n(e);r.unshift({...t,step:-1}),r.push({...i,step:5})}let i=0;return r.map(e=>{let t=i;return i=Math.round((i+e.length)*10)/10,{...e,start:t,end:i}})}function e_(e,t=1){let n=e*Math.PI/180,r=O(O([[1,0],[0,0],[0,0],[0,0]],D),D,1),i=[Math.cos(n)/2,-Math.sin(n)/2],a=r.map((e,t)=>t===1||t===2?i:e),o=t*Math.PI/8,s=Math.cos(o),c=Math.sin(o),l=[[s,0],[0,-c],[0,-c],[s,0]],u=ni(O(O(a,l),l,1));return{p:u,separate:u[1]+u[2]}}function t_(e,t,n=256){let r=e/100,i=2*Math.asin(Math.sqrt(r)),a=ta(()=>[O(or(),ti(i))],n,42,407)[1];return{angle:i,count:a,estimate:t*a/n,exact:t*r}}function n_(e){let t=()=>O(or(),ti(e*Math.PI/180)),[n,r]=ni(t()),[i,a]=ni(O(t(),D)),o=n-r,s=i-a;return{z:o,x:s,value:o-s,minimum:-Math.SQRT2}}var r_=Math.PI/180,i_=(e,t,n,r,i)=>`<rect x="${e}" y="${t}" height="${n}" width="${r}" rx="5" fill="${i}"/>`,a_=(e,t,n,r=5)=>`<circle cx="${e}" cy="${t}" r="${r}" fill="${n}"/>`,o_=(e,t,n,r)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="none" stroke="${r}"/>`,s_=e=>e.toLocaleString(`en-US`,{maximumFractionDigits:2}),c_=e=>`$`+s_(e);function l_(e){let t=(e,t,n,r,i)=>{let a=e+Math.cos(n)*56,o=t-Math.sin(n)*56;return o_(e,t,56,`#475b88`)+R(e-56-10,t,e+56+10,t,`#324364`)+R(e,t-56-10,e,t+56+10,`#324364`)+a_(e,t,r,3)+R(e,t,a,o,r,``,3)+`<path d="M -11 -5 L 3 0 L -11 5 Z" transform="translate(${a} ${o}) rotate(${-n/r_})" fill="${r}"/>`+z(e,175,i,r)};return L(360,195,t(94,84,0,B,`Reference`)+t(266,84,e*r_,H,e+`°`)+z(180,90,`+`,V,`middle`,24),`Two phase arrows, `+e+` degrees apart`)}var u_={agriculture:`Field`,air:`Plane`,construction:`Crew`,defense:`Team`,electricity:`Battery`,food:`Batch`,government:`Repair`,health:`Team`,it:`Job`,logistics:`Truck`,media:`Team`,mining:`Vehicle`,nonprofit:`Team`,services:`Project`,sports:`Team`,water:`Tank`};function d_(e,t){let n=u_[e]??`Job`,r=[t>>1,t%2],i=r[0]===r[1],a=i?H:V;return L(360,195,z(142,24,`0 · Early`,B)+z(267,24,`1 · Late`,B)+r.map((e,t)=>{let r=42+t*53;return z(8,r+25,n+` `+(t?`B`:`A`),`#e4eaff`,`start`,13)+i_(84,r,40,116,`#1c3054`)+i_(209,r,40,116,`#1c3054`)+i_(84+125*e,r,40,116,a)+z(142+125*e,r+26,String(e),`#101d32`,`middle`,17)}).join(``)+z(180,173,r.join(``)+(i?`  ·  Conflict`:`  ·  Separate slots`),a,`middle`,16),n+` A `+(r[0]?`late`:`early`)+`, `+n+` B `+(r[1]?`late`:`early`))}function e1(e){return L(360,195,R(90,99,270,99,`#60709c`,`4 6`)+[Math.cos(e*r_/2),Math.sin(e*r_/2)].map((e,t)=>{let n=t?270:90,r=99-e*67,i=t?V:B;return o_(n,99,33,i)+a_(n,99,i)+R(n,99,n,r,i,``,4)+(Math.abs(e)<.12?``:`<path d="M-7 10 L0 0 L7 10Z" transform="translate(${n} ${r}) scale(1 ${Math.sign(e)})" fill="${i}"/>`)+z(n,181,(t?`Site B`:`Site A`)+` · `+P(e),i)}).join(``),`Signed site amplitudes`)}function t1(e,t,n,r){return L(360,198,e.map((e,r)=>{let i=57+82*r,a=n.includes(r)?V:B;return i_(i-21,41,111,42,`#233253`)+i_(i-21,152-111*e,111*e,42,a)+z(i,31,F(e),a)+z(i,177,t[r],a,`middle`,15)}).join(``),r)}var G=(e,t,n,r=V)=>`<div class="tr-meter"><div>${e}<b style="color:${r}">${t}</b></div><span><i style="background:${r};width:${F(S(n))}"></i></span></div>`,n1=e=>100-n_(e).value*43;function r1(e){let t=n1,n=Array.from({length:91},(e,n)=>`${n?`L`:`M`}${25+n*3.4} ${t(n*4)}`).join(` `);return L(360,202,R(25,100,331,100,`#465a80`,`4 5`)+R(25,t(135),331,t(135),V,`3 4`)+`<path fill="none" stroke="${B}" stroke-width="3" d="${n}"/>`+a_(25+e*.85,t(e),sl,6)+z(26,189,`0°`,B)+z(330,189,`360°`,B)+z(178,189,`Trial angle`,B)+z(178,21,`Energy · model units`,V),`Trial energy versus angle, lowest at 135 degrees`)}var i1=(e,t)=>L(360,195,Array.from({length:256},(n,r)=>{let i=r*73%256;return a_(41+r%32*9,56+Math.floor(r/32)*13,i>=e?`#263554`:i<t?sl:B,3.1)}).join(``)+z(180,27,`Fresh measurements · `+e,B)+z(180,182,t+` events`,sl),`Counts shown regrouped into events and non-events`);function a1(e,t){return L(360,195,[0,1].map(n=>{let r=96+n*168;return z(r,24,n?`Random copies`:`Bell source`,n?B:V)+[0,1].map(t=>{let n=66+50*t;return R(r-62,n,r+62,n,`#576f9b`,``,2)+a_(r-61,n,B)+a_(r+60,n,V,9)+(e?i_(r-14,n-14,28,28,`#6754b8`)+z(r,n+5,`H`,`#fff`):``)}).join(``)+z(r,165,`Agree · `+(n?F(t):`100%`),n?B:V)}).join(``),`Compare two signals from each source, `+(e?`after mixing`:`directly`))}function o1(e,t,n,r){let i=S((n-.12)/.67);switch(e){case`basics`:return t<1?0:t===1?Math.round(180*i):t===4?Math.round(180*(1-i)):t>4?0:180;case`schedule`:return t<2?0:t===2?Math.round(90*i):90;case`material`:return t<1?0:t===1?Math.round(60*i):t===2?60:t===3?Math.round(185*i+60):135;case`risk`:return t===1?Math.round(r*i):r;case`alignment`:return t<1?0:t===1?Math.round(30*i):t===2?30:t===3?Math.round(30-25*i):5;case`sourceCheck`:return+(t>=2);case`audit`:return t<3?100:t===3?100-25*Math.round(i*2):50;case`printPlan`:return t<2?29:t===2?30:31}}var s1=(e,t)=>e===`sourceCheck`?t?`Mix both`:`Direct`:t+ig[e].unit;function c1(e,t,n,r){let i=lg(e),a=og[e],o=r??o1(i,t,n,a?.chance??10),s=r!==null,c=io(180),l=s||t>2?256:t<2?1:1+Math.round(255*S(n*1.35));switch(i){case`basics`:{let e=s||t>=2,r=si(ci(o*r_)[e?`after`:`before`]),i=t===0&&!s,a=+(n>.48),c=i?[1-a,a]:r;return{value:o,scene:i?{...io(45),bit:a}:void 0,diagram:i?void 0:l_(o),heading:i?`Two positions`:e?`After the mixing gate`:`Before the mixing gate`,result:i?`Switch · `+a:o+`° apart`,meters:G(`Output 0`,F(c[0]),c[0])+G(`Output 1`,F(c[1]),c[1],B),caption:i?`Definite bit`:e?`Add for zero · subtract for one`:`Same odds, different phase`,fallback:`Switch · `+a}}case`schedule`:{let r=s||t>3?1:t===3?S(n*1.7):0,i=e_(o,r);return!s&&t<2?{value:o,diagram:d_(e,t===1?n<.5?1:2:+(t===0&&n>.58)),heading:`Classical check`,result:`2 of 4 plans`,meters:G(`Fit · 01 or 10`,`2`,.5)+G(`Clash · 00 or 11`,`2`,.5,H),caption:`Each bit reserves one time slot`}:{value:o,diagram:t1(i.p,[`00`,`01`,`10`,`11`],[1,2],`Probabilities for the four bookings`),heading:`Conflict-free probability`,result:F(i.separate),meters:G(`Different slots · 01 or 10`,F(i.separate),i.separate)+G(`Same slot · 00 or 11`,F(1-i.separate),1-i.separate,B),caption:`Cost phase `+o+`°  ·  mixer `+F(r)}}case`risk`:{let e=a?.cost??1e3,n=t_(o,e,l);c.theta=n.angle;let r=s||t>=2;return{value:o,scene:r?void 0:c,diagram:r?i1(l,n.count):void 0,heading:c_(e)+` per event × `+o+`%`,result:c_(n.exact)+` average`,meters:G(`Event chance`,o+`%`,o/100)+G(r?`Sample average`:`No event`,r?c_(n.estimate):F(1-o/100),r?n.estimate/e:1-o/100,sl),caption:r?`Count of ones · `+n.count+` / `+l:`Prepared probability · `+o+`%`,fallback:`Event chance `+o+`%`}}case`material`:{let e=n_(o);c.theta=o*r_;let n=s||t>=3;return{value:o,scene:n||t===1?void 0:c,diagram:n?r1(o):t===1?e1(o):void 0,heading:`Energy · model units`,result:P(e.value,3),meters:G(`Imbalance Z`,P(e.z),Math.abs(e.z))+G(`Mixing X`,P(e.x),Math.abs(e.x),B),caption:n?`Direct minimum −1.414 · 135°`:`Site weights · `+P(Math.cos(o*r_/2))+` and `+P(Math.sin(o*r_/2)),fallback:`Angle `+o+`°`}}case`alignment`:{let e=od(o,l,42),n=s||t>=2;return{value:o,diagram:l_(o),heading:`Dark port · ideal`,result:F(e.exact[1]),meters:G(`Bright port`,F(e.exact[0]),e.exact[0])+G(n?`Dark clicks`:`Dark port`,n?e.counts[1]+` / `+l:F(e.exact[1]),n?e.leakage:e.exact[1],sl),caption:n?e.adjust?`Above 1% · adjust phase`:`At or below 1% in this batch`:`Phase delay · `+o+`°`}}case`sourceCheck`:{let e=s?256:t===1||t===3?1+Math.round(255*S(n*1.5)):t===0||t===2?1:256,r=sd(!0,e,42)[o?`xx`:`zz`],i=sd(!1,e,42)[o?`xx`:`zz`];return{value:o,diagram:a1(!!o,r.exact[0]+r.exact[3]),heading:`Mismatches · `+e+` pairs`,result:o?`Mix both`:`Direct`,meters:G(`Bell pairs`,String(i.mismatches),i.mismatches/e)+G(`Random copies`,String(r.mismatches),r.mismatches/e,B),caption:`Ideal agreement · H is the mixing gate`}}case`audit`:{let e={...dt,s:o/100},r=cd(e,256,42);if(!s&&t===2){let e=(n<.48?-1:1)*2*Math.atan2(3,2),t=ni(O(ii(e,0),D))[0];return{value:o,scene:{...io(730),theta:e,final:!1},heading:`Read zero after mixing`,result:F(t),meters:G(`Before mixing`,F(4/13),4/13,B)+G(`After mixing`,F(t),t),caption:`Trial ratio · 2 to `+(n<.48?`−3 · wrong sign`:`+3 · correct sign`),fallback:`Mixing reveals relative sign`}}return{value:o,scene:{...io(535),arm:e},heading:`Direct tip drop`,result:P(r.directTip,3)+` mm`,meters:G(`Ideal hybrid`,P(r.ideal,3)+` mm`,r.ideal/2)+G(`Sampled · 256 per basis`,r.estimate?P(r.estimate.q[0],3)+` mm`:`unresolved`,(r.estimate?.q[0]??0)/2,B),caption:`Load at `+o+` mm  ·  bend ×6`,fallback:`2.50 N at `+o+` mm`}}case`printPlan`:{let e=o*.2,r=cn({...dt,h:e}),i=cn({...dt,h:e-.1}),a=s||t>=3||t===2&&n>.47;return{value:o,scene:{...io(535),arm:{...dt,h:e-(a?.1:0)}},heading:`Tip limit · 1.20 mm`,result:o+` layers`,meters:G(`Nominal`,P(r.tip,3)+` mm`,r.tip/2,r.tip>1.2?H:V)+G(`0.10 mm thin`,P(i.tip,3)+` mm`,i.tip/2,i.tip>1.2?H:V)+`<small>`+P(r.mass,1)+` g nominal · `+(i.tip<=1.2?`both pass`:r.tip<=1.2?`thin case fails`:`both fail`)+`</small>`,caption:(a?`Thin · `+P(e-.1,1):`Nominal · `+P(e,1))+` mm   ·   bend ×6`,fallback:`Printed arm · `+o+` layers`}}}}var l1=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),u1=(e,t)=>`<ellipse rx="${e}" ry="${t}" fill="none"/>`;function d1(e){return`<svg class="tr-art" viewBox="-160 -100 320 200" aria-hidden="true"><defs><clipPath id="worldEdge"><circle r="76"/></clipPath>
  <radialGradient id="sphereLight" cx=".32" cy=".27" r=".8"><stop stop-color="#6954da"/><stop offset="1" stop-color="#221e59"/></radialGradient>
  <linearGradient id="chipLight" x2="1" y2="1"><stop stop-color="#174957"/><stop offset="1" stop-color="#102735"/></linearGradient>
  <radialGradient id="worldLight" cx=".26" cy=".27" r=".8"><stop stop-color="#995d39"/><stop offset="1" stop-color="#2f2130"/></radialGradient></defs>${e===`foundation`?`<g transform="rotate(-18)">
  <circle r="75" fill="url(#sphereLight)"/>
  <g stroke="#a997ff" stroke-width=".8">${l1(7,e=>u1(10+e*10,75))}
  ${l1(7,e=>`<g transform="translate(0 ${(e-3)*18})">${u1(Math.sqrt(5625-((e-3)*18)**2),9)}</g>`)}
  <circle r="75" fill="none" stroke-width="1.7"/>
  ${R(-94,0,94,0,`#e3dcff`)}${R(0,-93,0,93,`#e3dcff`)}
  </g><g transform="rotate(58)" fill="#ff9a81"><path d="M0 0V-73" stroke="#ff9a81" stroke-width="4"/><path d="M-7 -65 L0 -87 L7 -65Z"/><circle r="6"/></g></g>`:e===`use-case`?`<g transform="matrix(1 .48 -1 .48 0 -2)" fill="none" stroke="#62dfca">
    ${l1(4,e=>`<g transform="rotate(${e*90})">${l1(7,e=>`<path d="M${e*14-42} 60v${13+e%3*5}l${(e-3)*8} 16v38" opacity=".56"/><circle cx="${e*14-42}" cy="68" r="1.8" fill="#b2fff2"/>`)}</g>`)}
    ${l1(4,e=>`<rect x="${-50-e*4}" y="${-50-e*4}" width="123" height="123" rx="9" fill="#0d2940"/>`)}
    <rect x="-50" y="-50" width="99" height="99" rx="8" fill="url(#chipLight)"/>
    ${l1(3,e=>`<g transform="rotate(${e*60})">${u1(13,44)}</g>`)}<circle r="6" fill="#aefff4"/></g>`:`<g transform="rotate(12)"><circle r="76" stroke="#eab475" fill="url(#worldLight)"/>
  <g stroke="#e9bd86" opacity=".55">${l1(5,e=>u1(9+e*15,76))}${l1(7,e=>`<g transform="translate(0 ${(e-3)*19})">${u1(Math.sqrt(5776-((e-3)*19)**2),5)}</g>`)}</g>
  ${l1(22,e=>`<path d="M-91 ${e*4-52}h182" stroke="#ffca8f" stroke-dasharray="1 5" opacity=".32" clip-path="url(#worldEdge)"/>`)}
  <path d="M-63 30Q-38 -95 35 -40Q105 -30 55 46Q-4 -9 -63 30M-63 30Q-18 -10 35 -40" fill="none" stroke="#ffdb9a" stroke-width="2"/>
  <g fill="#fff2cf"><circle cx="-63" cy="30" r="6"/><circle cx="35" cy="-40" r="6"/><circle cx="55" cy="46" r="6"/></g></g>`}</svg>`.replace(/<defs>[\s\S]*?<\/defs>/,t=>t.replaceAll(`id="`,`id="`+e+`-`)).replaceAll(`url(#`,`url(#`+e+`-`)}var e0=(e,t,n=``,r=``)=>`<button type="button" data-tr="${e}" class="${r}" ${n?`aria-label="`+n+`" title="`+n+`"`:``}>${t}</button>`,t0=(e=`close`,t=`Learning tracks`)=>`<div class="tr-head">${e===`close`?`<span>`+j(`GraduationCap`)+t+`</span>`:e0(e,j(`ChevronLeft`)+t)}${e0(`close`,j(`X`),`Close learning tracks`)}</div>`;function n0(e){let t=[`Short lesson + full film`,ag.length-1+` simulations`,sg.length+` industries`],n=[`Start with a switch. See a qubit change, then find the hidden sign.`,`Pick a problem, change its inputs and check your prediction.`,`Find an example in your field and see how to test its value.`];return t0()+`<div class="tr-pad tr-intro"><h2 id="tr-title">Choose a learning track</h2><p>Watch a guided example, then try the experiment yourself.</p>
  <div class="tr-choices">${ng.map((e,r)=>e0(e,`<div class="tr-cover">${d1(e)}</div><div class="tr-body"><small>0${r+1} &nbsp; / &nbsp; ${t[r]}</small><strong>${rg[e]}</strong><p>${n[r]}</p><span>Explore ${j(`ArrowRight`)}</span></div>`,rg[e],`tr-choice `+e)).join(``)}</div>
  ${e?e0(`open-`+e,j(`RotateCcw`)+` Recent · `+(og[e]?.name??ig[lg(e)].name),``,`tr-recent`):``}
  </div>`}function r0(e,t){return e.map(e=>{let n=og[e],r=ig[lg(e)];return e0(`open-`+e,`<i>${j(t.has(e)?`Check`:`Play`)}</i><span>${n?.name??r.name}<small>${n?.scenario??r.tag} · ${C(Math.ceil(dg(e).at(-1).end))}${t.has(e)?` · Checked`:``}</small></span>${j(`ChevronRight`)}`,n?.name??r.name,`tr-entry`)}).join(``)||`<p class="tr-none">No matching industries. Try “energy”, “health” or “finance”.</p>`}function i0(e,t){let n=e===`foundation`,r=e===`industry`;return t0(`home`)+`<div class="tr-pad"><h2 id="tr-title">${rg[e]}</h2>
  <p>${n?`Take a quick first look or follow the full story from the switch to the sensor arm.`:r?`Choose your field for a narrated scenario, a small simulation and a comparison with current practice.`:`Start with the decision you want to make. Every example runs in your browser.`}</p>
  ${r?`<label class="tr-search">${j(`Search`)}<input type="search" autocomplete="off" placeholder="Search ${sg.length} industries or problems" aria-label="Search industries"></label>`:``}
  <div class="tr-list ${n?`tr-foundation`:``}">
   ${r0(n?[`basics`]:r?sg:ag.slice(1),t)}
   ${n?e0(`film`,`<i>${j(`Play`)}</i><span>From Qubit to Part<small>Full interactive film · 16:00</small></span>${j(`ChevronRight`)}`,`Play full film`,`tr-entry`):``}
  </div>${n?`<p class="tr-next">In the full film, open Guide to pause for a check after each chapter.</p>`:``}</div>`}var a0=e=>!!e&&[...ag,...sg].some(t=>t===e),o0=`qubit-part.tracks.v1`,s0=matchMedia(`(prefers-reduced-motion: reduce)`),c0=[`Foundation`,`Use cases`,`Industries`],l0=e=>C(Math.ceil(e));function u0(e,t){let n=lg(e),r=og[e],i=ig[n],a=ll[i.source],[o,s,c]=i.values,l=[i.answer,i.other];ag.indexOf(n)%2==0&&l.reverse();let u=[`basics`,`alignment`,`audit`,`printPlan`].includes(n),d=t.at(-1).end;return t0(ug(e),c0[ng.indexOf(ug(e))])+`<div class="tr-pad tr-player">
  <div class="tr-kicker">${r?r.name+` &nbsp; / &nbsp; `:``}${i.tag} · Simulation</div>
  <h2 id="tr-title">${r?.scenario??i.name}</h2>
  <div class="tr-grid">
  <div class="tr-movie">
    <div class="tr-screen">
      <div class="tr-visual"><div class="tr-model"></div><div class="tr-picture"></div><small></small></div>
      <div class="tr-numbers"></div>
    </div>
    <div class="tr-caption"></div>
    <div class="tr-rail">
      <input type="range" value="0" step=".01" min="0" max="${d}" aria-label="Lesson progress" id="tr-time">
      <div class="tr-controls">
      ${e0(`previous`,j(`SkipBack`),`Previous cue`)}${e0(`play`,j(`Play`),`Play lesson`)}${e0(`next`,j(`SkipForward`),`Next cue`)}
      <span class="tr-time"></span>
      ${e0(`mute`,j(`Volume2`),`Toggle lesson narration`)}
      <select aria-label="Lesson speed" id="tr-speed">${[.5,.75,1,1.25,1.5,2].map(e=>`<option value="`+e+`" `+(e===1?`selected`:``)+`>`+e+`×</option>`).join(``)}</select>
      </div>
      <small class="tr-status" role="status"></small>
    </div>
  </div>
  <div class="tr-side">
   <div class="tr-kicker">Try it yourself</div>
   <h3>${i.question}</h3>
   <label class="tr-slider" for="tr-input">${i.field}<output for="tr-input"></output></label>
   <input type="range" min="${o}" max="${s}" step="${c}" aria-label="${i.field}" id="tr-input">
   <p class="tr-hint">Changing the input pauses the story.</p>
   <div class="tr-check"><b>Quick check</b>
   <p>${i.task}</p>
   <div>${l.map(e=>e0(e===i.answer?`right`:`wrong`,e)).join(``)}</div>
   <div role="status" class="tr-feedback"></div></div>
  </div></div>
  <div class="tr-info"><h3>Where does quantum fit?</h3><p>${i.limit}</p>
  ${r?`<p><b>In your field</b> &nbsp;`+t.at(-1).text+`</p>`:``}</div>
  <div class="tr-links">${e0(`related`,j(`Play`)+` Related film scene · `+C(i.at))}${u?e0(`lab`,j(`FlaskConical`)+` Send to photon lab`):``}${e0(`home`,j(`GraduationCap`)+` Learning tracks`)}</div>
  <details class="tr-transcript"><summary>Transcript &amp; scene jumps</summary>${t.map((e,t)=>e0(`cue-`+t,`<b>`+C(e.start)+`</b> `+e.text)).join(``)}</details>
  <details class="tr-code"><summary>Running TypeScript</summary><p>${a.name}</p><pre><code>${ul(a.body)}</code></pre></details></div>`}var d0=class{stage;canvas;filmVoice;leave;dialog=document.createElement(`dialog`);sound;last;done=new Set;clock=new ue;raf=0;id;lines=[];before=``;input=null;lastKey=``;home;pose=[0,0,1];query=``;suspended=!1;constructor(e,t,n,r){this.stage=e,this.canvas=t,this.filmVoice=n,this.leave=r,this.home=t.parentElement;let i=this.dialog;i.id=`tracks`,i.setAttribute(`aria-labelledby`,`tr-title`),document.body.append(i);try{let e=JSON.parse(localStorage.getItem(o0)??`{}`);a0(e.last)&&(this.last=e.last),this.done=new Set(e.done.filter(a0))}catch{}i.addEventListener(`cancel`,e=>{e.preventDefault(),this.close()}),i.addEventListener(`click`,e=>{let t=e.target.closest(`[data-tr]`)?.dataset.tr;t&&this.action(t)}),i.addEventListener(`input`,e=>{let t=e.target;t.type===`search`?(this.query=t.value,this.el(`.tr-list`).innerHTML=r0(cg(this.query),this.done)):t.id===`tr-time`?this.seek(+t.value):t.id===`tr-input`?(this.stop(),this.input=+t.value,this.paint(!0)):t.id===`tr-speed`&&(this.clock.setRate(+t.value),this.sound?.reset(),this.paint(!0))}),i.addEventListener(`keydown`,e=>{!this.id||e.altKey||e.ctrlKey||e.metaKey||e.target.closest(`input,select,summary`)||(e.key===` `&&!e.target.closest(`button`)?(e.preventDefault(),this.action(`play`)):(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),this.seek(this.clock.t+(e.key===`ArrowRight`?5:-5))))}),document.addEventListener(`visibilitychange`,()=>{this.id&&(document.hidden?(this.suspended=this.clock.playing,this.stop(),this.paint(!0)):this.suspended&&(this.suspended=!1,this.start()))}),window.addEventListener(`pagehide`,e=>{this.id&&this.stop(),e.persisted||this.sound?.dispose()})}el(e){return this.dialog.querySelector(e)}save(){try{localStorage.setItem(o0,JSON.stringify({last:this.last,done:[...this.done]}))}catch{}}open(e){this.dialog.open||(this.before=e?``:location.hash,this.pose=[this.stage.yaw,this.stage.pitch,this.stage.scale],this.stage.reset(),this.dialog.showModal(),this.sound??=new ss(()=>this.paint(!0),dh,`track-audio`),this.sound.choose(this.filmVoice.selected));let t=e?.get(`track`),n=e?.get(`lesson`)??null;a0(n)?this.watch(n,!1):this.browse(ng.includes(t)?t:void 0)}link(e){try{history.replaceState(history.state,``,location.pathname+location.search+e)}catch{}}clear(){this.stop(),this.suspended=!1,this.id=void 0,this.input=null,this.canvas.parentElement!==this.home&&this.home.insertBefore(this.canvas,this.home.querySelector(`#labels`))}close(e,t,n=!0){this.clear(),this.dialog.close(),this.dialog.replaceChildren(),[this.stage.yaw,this.stage.pitch,this.stage.scale]=this.pose,n&&this.link(this.before),this.sound&&this.filmVoice.choose(this.sound.selected),this.leave(e,t)}show(e){this.dialog.innerHTML=e,this.dialog.scrollTop=0;let t=this.el(`h2`);t.tabIndex=-1,t.focus({preventScroll:!0})}browse(e){this.clear(),e!==`industry`&&(this.query=``),this.link(`#track=`+(e??`all`)),this.show(e?i0(e,this.done):n0(this.last)),e===`industry`&&this.query&&(this.el(`[type=search]`).value=this.query,this.el(`.tr-list`).innerHTML=r0(cg(this.query),this.done))}watch(e,t=!0){this.clear(),this.id=this.last=e,this.save(),this.lines=dg(e),this.link(`#track=`+ug(e)+`&lesson=`+e),this.clock=new ue(this.lines.at(-1).end),this.show(u0(e,this.lines)),this.el(`.tr-model`).append(this.canvas),this.sound.reset(),t?this.start():this.paint(!0)}stop(){this.clock.pause(),this.sound?.cancel(),cancelAnimationFrame(this.raf)}seek(e){this.input=null,this.clock.seek(e),this.clock.t===this.clock.end&&this.stop(),this.sound?.reset(),this.paint(!0)}start(){this.input=null,this.clock.play(),this.sound.reset(),this.paint(!0),cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(this.loop)}loop=()=>{this.clock.tick(),this.clock.playing||this.sound.cancel(),this.paint(!this.clock.playing),this.clock.playing&&(this.raf=requestAnimationFrame(this.loop))};index(){let e=this.lines.findIndex(e=>e.end>this.clock.t);return e<0?this.lines.length-1:e}action(e){if(e===`close`)return this.close();if(e===`home`)return this.browse();if(ng.includes(e))return this.browse(e);if(e===`film`)return this.close(0);if(e.startsWith(`open-`)&&a0(e.slice(5)))return this.watch(e.slice(5));if(!this.id)return;let t=lg(this.id),n=ig[t];if(e===`play`){if(!this.clock.playing)return this.start();this.stop(),this.paint(!0)}else if(e===`related`)this.close(n.at);else if(e===`lab`){let e=Number(this.el(`#tr-input`).value),r=lp();t===`audit`?(r.layers=25,r.position=e/100):t===`printPlan`?r.layers=e:(r.task=`phase`,r.phase=e),this.close(n.at,r)}else if(e===`mute`)this.sound.enabled=!this.sound.enabled,this.paint(!0);else if([`previous`,`next`].includes(e)||e.startsWith(`cue-`)){let t=e.startsWith(`cue-`)?Number(e.slice(4)):this.index()+(e===`next`?1:-1);this.seek(t<0?0:this.lines[t]?.start??this.clock.end),e.startsWith(`cue-`)&&this.el(`.tr-movie`).scrollIntoView({block:`center`})}else if(e===`right`||e===`wrong`){this.stop();let t=e===`right`;t&&(this.done.add(this.id),this.save());for(let t of this.dialog.querySelectorAll(`.tr-check button`))t.setAttribute(`aria-pressed`,String(t.dataset.tr===e));this.el(`.tr-feedback`).textContent=(t?`Correct. `:`Try again. `)+n.why,this.paint(!0)}}paint(e=!1){if(!this.id||!this.sound||!this.dialog.open)return;let t=this.clock.t,n=this.index(),r=this.lines[n],i=lg(this.id);this.clock.playing&&this.sound.tick(t,this.clock.rate,{...r,at:r.start});let a=n+`/`+Math.floor(t*12);if(!e&&a===this.lastKey)return;this.lastKey=a;let o=s0.matches?1:(t-r.start)/r.length,s=c1(this.id,r.step,o,this.input),c=this.el(`.tr-model`);c.hidden=!s.scene;let l=s.diagram??``;s.scene&&(this.canvas.setAttribute(`aria-label`,s.caption+` · `+s.result),this.stage.draw(rs(s.scene),s.scene.beat.at,!0,!1,!0).hasGL||(l=`<b>`+s.fallback+`</b>`));let u=(e,t)=>{let n=this.el(e);n.dataset.source!==t&&(n.innerHTML=t,n.dataset.source=t)};u(`.tr-picture`,l),u(`.tr-visual small`,s.caption),u(`.tr-numbers`,`<small>`+s.heading+`</small><strong>`+s.result+`</strong>`+s.meters);let d=this.input!==null;u(`.tr-caption`,d?ig[i].task:r.text),this.el(`.tr-time`).textContent=(t===this.clock.end?l0(t):C(t))+` / `+l0(this.clock.end),this.el(`#tr-time`).value=String(t);let f=this.el(`#tr-input`);if(f.value=String(s.value),f.setAttribute(`aria-valuetext`,s1(i,s.value)),this.el(`.tr-slider output`).textContent=s1(i,s.value),this.el(`.tr-hint`).textContent=d?`Exploring · Play restores the guided example.`:`Changing the input pauses the story.`,!e)return;let p=this.clock.playing?`Pause`:t===this.clock.end?`Replay`:`Play`,m=this.el(`[data-tr=play]`);m.setAttribute(`aria-label`,m.title=p+` lesson`),m.innerHTML=j(p===`Replay`?`RotateCcw`:p);let h=this.el(`[data-tr=mute]`);h.innerHTML=j(this.sound.enabled?`Volume2`:`VolumeX`),h.setAttribute(`aria-pressed`,String(this.sound.enabled)),this.el(`.tr-status`).textContent=this.sound.status(this.clock.rate)}},ev=(e,t,n)=>N(e,t,j(n)),tv=(e,t)=>N(e,(e===`back`?`Back`:`Forward`)+` 10 seconds`,j(t)+`<small>10</small>`,`class="jump"`),nv=`
<header>
 <button class="brand" data-do="tracks" aria-label="Choose a learning track" aria-haspopup="dialog"><img src="./mark.svg" alt=""><span>From Qubit to Part<small>Learning tracks ${j(`ChevronRight`)}</small></span></button>
 <nav class="depth" aria-label="Lesson depth">
 ${N(`story`,`Story`,j(`BookOpen`)+`Story`,`aria-pressed="true"`)}${N(`math`,`Math`,j(`Sigma`)+`Math`)}${N(`code`,`Code`,j(`CodeXml`)+`Code`)}
  ${N(`guide`,`Guide`,j(`GraduationCap`)+`Guide`)}</nav>
 <div class="tools">${N(`workshop`,`Photon lab`,j(`FlaskConical`)+`<span>Lab</span>`)}${N(`explore`,`Explore`,j(`Compass`)+`<span>Explore</span>`)}<i></i>${N(`index`,`Index`,j(`List`)+`<span>Index</span>`)}</div>
</header>
<div id="workspace">
 <main>
 <section id="titlebar"><div><button data-do="index" class="eyebrow" aria-label="Choose chapter"></button><h1></h1></div>
  <div id="scene-tools"></div>
 </section>
 <div id="stage">
  <div class="floor"></div><div class="glow"></div>
  <canvas aria-label="Interactive 3D experiment" role="img"></canvas>
  <div id="labels"></div>
 </div>
 <div id="caption-wrap"><div id="caption" aria-live="off"></div><div id="finish"></div></div>
 </main>
 <aside hidden aria-label="Lesson inspector"><div class="aside-top"><h2></h2>${ev(`close`,`Close panel`,`X`)}</div><div id="panel"></div></aside>
</div>
<footer>
 <div class="scrub">
 <div class="bar"><div id="played"></div>${w.slice(1).map(e=>`<i style="left:${e.start/9.6}%"></i>`).join(``)}<b id="head"></b></div>
 <input aria-label="Lesson time" type="range" id="timeline" min="0" max="960" step="0.01" value="0"><output hidden id="preview"></output>
 </div>
 <div class="transport"><div class="primary">
 ${ev(`prev`,`Previous chapter`,`SkipBack`)}${tv(`back`,`RotateCcw`)}${N(`play`,`Play`,j(`Play`),`class="play"`)}${tv(`forward`,`RotateCw`)}${ev(`next`,`Next chapter`,`SkipForward`)}
 <div class="time"><span id="elapsed">00:00</span><span> / 16:00</span></div>
 ${ev(`again`,`Replay this beat`,`Repeat`)}
 </div>
 <div id="sound-status" role="status"></div>
 <div class="secondary">
 ${ev(`voice`,`Narration`,`Volume2`)}<label class="voice-menu" title="Choose narration">
<select id="voice-choice" aria-label="Choose narration"><option value="studio">Calm voice</option><option value="device">Device voice</option><option value="silent">Captions only</option></select></label>${ev(`cc`,`Captions`,`Captions`)}
 <label class="speed"><span>1×</span><select aria-label="Playback speed">${[.5,.75,1,1.25,1.5,2,4].map(e=>`<option ${e===1?`selected`:``} value="${e}">${e}×</option>`).join(``)}</select></label>
 ${ev(`help`,`Keyboard shortcuts`,`Keyboard`)}${ev(`full`,`Fullscreen`,`Maximize`)}
 </div></div>
</footer>
<div id="resume" hidden></div><div role="status" id="notice"></div>`;M(`#app`).innerHTML=nv;var rv=new uh,iv=new rp,av=``,K=new ue,ov=M(`#timeline`),sv=M(`canvas`),cv=M(`aside`),q=M(`#panel`),lv=M(`#labels`),uv=M(`[data-do="play"]`),dv=matchMedia(`(prefers-reduced-motion: reduce)`),J=null,ey={...dt},ty=!0,ny=!1,Y=`story`,ry=``,iy=``,ay=``,oy=``,sy=``,cy=0,ly=0,uy=-1,dy=!1,e2=`qubit-part.position.v1`,t2=0;try{t2=Number(localStorage.getItem(e2))||0}catch{}var X=new ss(()=>{X.status(K.rate)&&(ty=!0),oy=``,Q()}),n2=new el(sv,()=>Q(!0)),Z=rs(io(0)),r2=new d0(n2,sv,X,(e,t)=>{e===void 0?Q(!0):(J&&d2(),$(`story`),t4(e,!0),t?rv.open(t):u2())}),i2=`<h3>Keyboard shortcuts</h3><dl>`+[[`Space`,`Play / pause`],[`←  →`,`Seek 10 seconds`],[`[  ]`,`Previous / next chapter`],[`R`,`Replay beat`],[`E`,`Explore / return`],[`G`,`Chapter guide`],[`L`,`Photon lab`],[`T`,`Learning tracks`],[`C`,`Captions`],[`M`,`Narration`],[`F`,`Fullscreen`],[`/`,`Search transcript`],[`Esc`,`Close panel`]].map(([e,t])=>`<dt>`+e+`</dt><dd>`+t+`</dd>`).join(``)+`</dl><p>Drag the model in Explore to orbit. Use Tab to move between controls. Focused inputs use their own keys.</p><p><a href="https://rmcveyhsawaknow.github.io/qbit-learning/#feedback" target="_blank" rel="noopener noreferrer">Give feedback or ask a question</a> · <a href="https://rmcveyhsawaknow.github.io/qbit-learning/#usage" target="_blank" rel="noopener noreferrer">Public usage totals</a></p>`;function a2(){try{localStorage.setItem(e2,String(K.t))}catch{}}function o2(e,t){M(`[data-do="`+e+`"]`).setAttribute(`aria-pressed`,String(t))}function s2(e=!1){if(Y===`story`)return;let t=Y+Z.i.beat.id+ry;if(e||Y!==`index`&&Y!==`explore`&&Y!==`help`&&t!==sy){let e=q.scrollTop,n=document.activeElement?.dataset.do,r=rt(K.t),i=w[r+1]?.start??960;q.innerHTML=Y===`case`?ef():Y===`guide`?ip(r,iv,K.t>=i-.05):Y===`math`?nf(Z):Y===`code`?of(Z,ry):Y===`help`?i2:Y===`index`?id(K.t):uf(Z),Y===`explore`&&(av===Z.i.beat.chapter&&q.querySelector(`.return`).insertAdjacentHTML(`afterend`,`<div class="guide-task">`+tp[av].task+`<br>`+N(`guide`,`Back to quick check`,`Back to quick check`)+`</div>`),ep(q,Z,ey)),q.scrollTop=e,n&&(Y===`explore`||Y===`guide`)&&q.querySelector(`[data-do="`+n+`"]`)?.focus({preventScroll:!0}),sy=t}Y===`index`&&ad(q,K.t)}function Q(e=!1){if(r2.dialog.open){r2.paint(e);return}let t=K.t,n=nt(t),r=rt(t),i=w[r].title;ov.value=String(t),ov.setAttribute(`aria-valuetext`,C(t)+` · `+i),M(`.scrub`).style.setProperty(`--p`,t/9.6+`%`),M(`#elapsed`).textContent!==C(t)&&(M(`#elapsed`).textContent=C(t)),K.playing&&X.tick(t,K.rate);let a=[n.id,K.playing,K.rate,ty,X.enabled,X.status(K.rate),!!J,Y,ny,t===960].join(`-`);(oy!==a||e)&&(oy=a,M(`h1`).textContent=i,M(`.eyebrow`).innerHTML=`Chapter `+String(r+1).padStart(2,`0`)+` <span>/ 15</span> `+j(`ChevronRight`),uv.innerHTML=j(K.playing?`Pause`:t===960?`RotateCcw`:`Play`),uv.title=K.playing?`Pause`:t===960?`Replay film`:`Play`,uv.setAttribute(`aria-label`,uv.title),M(`#caption`).textContent=ty?n.text:``,M(`#sound-status`).textContent=X.status(K.rate),o2(`cc`,ty),o2(`voice`,X.enabled),M(`#voice-choice`).value=X.selected,M(`[data-do="voice"]`).innerHTML=j(X.enabled?`Volume2`:`VolumeX`),M(`#finish`).innerHTML=t===960?N(`restart`,`Replay film`,j(`RotateCcw`)+` Replay`)+N(`explore`,`Explore the result`,j(`Compass`)+` Explore`)+N(`workshop`,`Open capstone lab`,j(`FlaskConical`)+` Lab`):``,M(`#scene-tools`).innerHTML=(!J&&Y===`story`&&n===w[r].beats.at(-1)?N(`guide`,`Quick check`,j(`GraduationCap`)+` Quick check`,`class="check-link"`):``)+(J?N(`return`,`Return to film`,j(`Play`)+` Return to film`):``)+(n.scene===`bench`?N(`compact`,`Compact view`,ny?`Stacked view`:`Compact view`,`class="compact"`):``)+(Y!==`story`&&!cv.hidden&&J&&Y!==`explore`?N(`lab`,`Experiment controls`,j(`Settings2`)):``),M(`#app`).classList.toggle(`exploring`,!!J),M(`#app`).classList.toggle(`ended`,t===960));let o=String(t>=3.5&&t<4.5||t>=8&&t<28||t>=116&&t<124||t>=184&&t<195||t>=210&&t<215||t>=242&&t<256||t>=270&&t<300||t>=308&&t<322||t>=340&&t<365||t>=378&&t<390||t>=475&&t<497||t>=521&&t<530||t>=551&&t<556||t>=587&&t<616||t>=710&&t<720||t>=730&&t<732||t>=764&&t<784||t>=813&&t<823||t>=874&&t<885||t>=940&&t<945?Math.floor(t*24):Math.floor(t)*24);if(e||iy!==o){Z=rs(J??io(t));let e=n2.draw(Z,t,dv.matches,ny);M(`#stage`).className=[e.s,e.small?`small`:``,e.trip?`trip`:``,e.hasGL?`webgl`:`fallback`].join(` `);let r=iu(Z,e,t)+(e.arm?lu(Z,e,t,!!J):``)+(e.hasGL?``:`<small class="fallback-tag">2D view · WebGL2 unavailable</small>`);ay!==r&&(lv.innerHTML=r,ay=r),lv.dataset.beat=n.id,sv.setAttribute(`aria-label`,i+` · `+(e.arm?`Tip `+Z.beam.tip.toFixed(4)+` mm`:`Zero probability `+Math.round(Z.q.p[0]*100)+`%`)),iy=o,(Y===`code`||Y===`math`)&&Math.floor(t*3)!==Number(q.dataset.tick)&&(q.dataset.tick=String(Math.floor(t*3)),q.contains(document.activeElement)||(sy=``)),s2()}K.playing&&uy!==Math.floor(t)&&(a2(),uy=Math.floor(t))}function c2(){cy=0;let e=w[rt(K.t)+1]?.start??960;K.tick(),iv.auto&&K.t>=e?(K.playing=!1,K.seek(e===960?e:e-.01),X.cancel(),a2(),$(`guide`),q.querySelector(`fieldset button`)?.focus()):(K.playing||(X.cancel(),a2()),Q(),K.playing&&(cy=requestAnimationFrame(c2)))}function l2(){cy&&cancelAnimationFrame(cy),cy=0,K.pause(),X.cancel(),Q(!0),a2()}function u2(){if(J&&d2(),(Y===`guide`||Y===`case`)&&$(`story`),M(`#resume`).hidden=!0,K.playing)return;let e=w[rt(K.t)+1]?.start;e&&K.t===e-.01&&K.seek(e),X.reset(),K.play(),Q(!0),cy=requestAnimationFrame(c2)}function $(e){Y=e,cv.hidden=e===`story`,M(`#workspace`).classList.toggle(`opened`,!cv.hidden);for(let t of[`story`,`math`,`code`,`index`,`explore`,`guide`])o2(t,t===e||t===`code`&&e===`case`);M(`aside h2`).textContent={case:`Practical examples`,guide:`Learning guide`,index:`Index`,help:`Shortcuts`,explore:`Explore`,code:`Code`,math:`Math`}[e]||``,Y===`code`&&(ry=``),q.scrollTop=0,Q(!0),s2(!0)}function d2(){av=``,J=null,n2.reset(),$(`story`)}function e4(){J||=(l2(),{...io(K.t),interactive:!0}),$(`explore`)}function t4(e,t=!1,n=``){Number.isFinite(e)&&(M(`#resume`).hidden=!0,J&&d2(),t&&(ly=K.t,history.replaceState(null,``,`#t=`+K.t.toFixed(2)),history.pushState(null,``,`#t=`+e+(n?`&concept=`+encodeURIComponent(n):``))),X.cancel(),K.seek(e),e>=960&&(K.playing=!1,cy&&cancelAnimationFrame(cy),cy=0),Q(!0),a2())}function n4(){let e=new URLSearchParams(location.hash.slice(1));if(e.has(`track`)){K.playing&&l2(),r2.open(e);return}r2.dialog.open&&r2.close(void 0,void 0,!1);let t=e.get(`concept`),n=at.find(e=>e.id===t),r=e.has(`t`)?Number(e.get(`t`)):n?.spans[0][0]??0;t4(Number.isFinite(r)?r:0);let i=e.get(`view`);(i===`lab`||i===`guide`)&&(K.playing&&l2(),i===`lab`?rv.open():$(`guide`)),n&&(du.a=n.id,du.b=n.id===`measurement`?`phase`:`measurement`,M(`#notice`).textContent=ot(n.id).name+` · `+C(K.t))}function r4(e){du.tab=e,$(`index`),e===`Search`&&q.querySelector(`input`)?.focus()}function i4(e){e.once=0,e.batch=!1,e.circuit=[],e.mode===`reset`&&(e.mode=`pure`)}function a4(e){if(!J)return;let t=J,n=t.beat.scene,[r,i]=e.split(`-`);switch(r){case`flip`:t.bit=eo(t.bit),t.reg=(t.reg+1)%4,i4(t);break;case`mode`:t.mode=i,i4(t);break;case`basis`:t.final=!t.final,n===`phase`&&(t.step=t.final?3:2),n===`matrix`&&(t.step=t.final?2:1),i4(t);break;case`ignored`:t.ignored=!t.ignored,i4(t);break;case`gate`:t.circuit.push(i),t.once=0,t.batch=!1;break;case`zero`:i4(t),t.mode=`reset`,t.final=!1,t.theta=0,t.phi=0,t.ignored=!1,t.common=0,t.step=0;break;case`sign`:t.sign*=-1,t.theta=Math.abs(t.theta)*t.sign,i4(t);break;case`phi`:n===`phase`&&t.step<2&&(t.step=2),t.phi=i===`π`?k:i===`0`?0:k/2,i4(t);break;case`once`:t.once=1,t.batch=!1;break;case`again`:t.once++,t.batch=!1;break;case`repeat`:[1,16,256,4096].includes(t.shots)||(t.shots=256),t.batch=!0,t.once=0;break;case`shots`:t.shots=+i,t.batch=!1;break;case`finite`:t.finite=+i;break;case`seed`:t.seed=t.seed+1>>>0;break;case`reseed`:t.seed=42;break;case`step`:if(no.includes(n))n===`fit`?t.progress=t.progress%185+1:n===`sweep`||n===`end`?t.arm.h=t.arm.h>=7?4:Math.round(t.arm.h*5+1)/5:(t.probe=(t.probe+.125)%1.125,t.elements=!0);else if(n===`bit`||n===`bench`||n===`register`){a4(`flip`);return}else if(n===`phase`||n===`matrix`)t.step=(t.step+1)%(n===`phase`?4:3),t.final=t.step===(n===`phase`?3:2),i4(t);else{a4(`basis`);return}break;case`pin`:ey={...t.arm},t.compare=!0;break;case`compare`:t.compare=!t.compare;break;case`wire`:t.wire=!t.wire;break;case`elements`:t.elements=!t.elements;break;case`zoom`:t.zoom=+i;break;case`s`:t.arm.s=+i;break;case`preset`:t.arm={...dt,...i===`31 layers`?{h:6.2}:i===`Half load`?{s:.5}:{}};break;case`export`:{let e={inputs:t.arm,units:{length:`mm`,force:`N`,E:`MPa`,stress:`MPa`,mass:`g`,slope:`rad`,density:`g/mm³`},density:en,assumptions:`Static linear Euler–Bernoulli, homogeneous solid, fixed root, no sensor or clamp mass or stiffness. One shortfall scenario.`,seed:t.seed,results:Z.beam,shotsPerBasis:t.finite,sampling:Z.beam.fit?ns(Z.beam.fit,t):null},n=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`arm-comparison.json`,r.click(),URL.revokeObjectURL(n);return}case`camera`:n2.reset();break;case`reset`:J={...io(K.t),interactive:!0},n2.reset()}Q(!0),s2(!0)}function o4(e){let t=rt(K.t),n=w[t],r=tp[n.id];if(e.startsWith(`review-`))t4(w[+e.slice(7)].start,!0),$(`guide`),q.querySelector(`fieldset button`)?.focus();else if(e.startsWith(`answer-`)||e===`retry`||e===`guide-clear`){if(e===`guide-clear`?iv.answers={}:e===`retry`?delete iv.answers[n.id]:iv.answers[n.id]=+e.slice(7),iv.save(),s2(!0),e.startsWith(`answer-`)){let e=M(`#explanation`);M(`#notice`).textContent=e.textContent,e.scrollIntoView({block:`nearest`})}else q.querySelector(`fieldset button`)?.focus()}else switch(e){case`tracks`:K.playing&&l2(),r2.open();break;case`workshop`:case`case-lab`:K.playing&&l2(),rv.open(e===`workshop`?void 0:{task:U.name===`alignment`||U.name===`sourceCheck`?`phase`:`arm`,phase:U.degrees,position:U.name===`audit`?U.position:1,layers:U.name===`audit`?25:30,shortfall:U.name===`printPlan`?U.shortfall:dt.short,seed:U.seed,shots:U.shots,basis:`both`,sign:1});break;case`case`:U.name=ud(ry||Z.i.beat.code),K.playing&&l2(),$(`case`);break;case`case-seed`:U.seed=U.seed+1>>>0,s2(!0),q.querySelector(`[data-do="case-seed"]`)?.focus({preventScroll:!0});break;case`case-film`:$(`story`),t4(ld[U.name].at,!0),u2();break;case`guide`:if(Y===`guide`){$(J?`explore`:`story`);break}K.playing&&l2(),$(`guide`);break;case`guide-resume`:u2();break;case`guide-next`:$(`story`),t4(w[t+1]?.start??960),K.t<960&&u2();break;case`guide-try`:t4(r.at,!0),av=n.id,e4();break;case`guide-replay`:$(`story`),t4(nt(r.at).at,!0),u2();break;case`play`:K.playing?l2():u2();break;case`prev`:t4(w[Math.max(0,t-1)].start);break;case`next`:t4(w[t+1]?.start??960);break;case`back`:t4(K.t-10);break;case`forward`:t4(K.t+10);break;case`again`:t4(nt(K.t).at),u2();break;case`voice`:X.enabled=!X.enabled,X.status(K.rate)&&(ty=!0),Q(!0);break;case`cc`:ty=!ty,Q(!0);break;case`full`:document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>M(`#notice`).textContent=`Fullscreen unavailable`);break;case`help`:$(Y===`help`?`story`:`help`);break;case`explore`:case`lab`:e4();break;case`return`:d2(),u2();break;case`compact`:ny=!ny,Q(!0);break;case`index`:Y===`index`?$(`story`):r4(`Chapters`);break;case`Chapters`:case`Search`:case`Overlap`:r4(e);break;case`search`:r4(`Search`);break;case`math`:case`code`:case`story`:$(Y===e?`story`:e);break;case`close`:$(`story`);break;case`undo`:{let e=K.t;t4(ly),ly=e,$(`story`);break}case`restart`:t4(0),$(`story`),u2();break;case`resume`:t4(t2),u2();break;default:a4(e)}}function s4(e){if(!J)return;let t=document.activeElement?.closest(`#ranking`)?`#ranking`:`#labels`;J.arm.h=e*.2,Q(!0),s2(!0),document.querySelector(t+` [data-layer="`+e+`"]`)?.focus({preventScroll:!0})}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-do],[data-time],[data-layer]`);if(!t)return;let{layer:n,time:r,concept:i,do:a}=t.dataset;n?s4(+n):r?(Y===`index`&&du.tab!==`Overlap`&&$(`story`),t4(+r,!0,i)):a&&o4(a)}),document.addEventListener(`input`,e=>{let t=e.target,n=t.value;if(t===ov||t.id===`over-time`){t4(+n);return}if(t.type===`search`&&!r2.dialog.open){du.query=n,M(`#results-title`).textContent=n?`Results`:`Transcript`,M(`#results`).innerHTML=td(n),ad(q,K.t);return}let r=t.dataset.field;if(!J||!r)return;if(!t.validity.valid||n===``&&r!==`measured`){t.setAttribute(`aria-invalid`,`true`),M(`#field-message`).textContent=`Enter `+t.min+` to `+t.max+`. The last valid calculation is still shown.`;return}if(M(`#field-message`)&&(M(`#field-message`).textContent=``),t.removeAttribute(`aria-invalid`),r===`theta`||r===`phi`||r===`common`?(J[r]=+n*k/180,J.progress=0,i4(J),r===`phi`&&J.beat.scene===`phase`&&J.step<2&&(J.step=2)):r===`probe`?J.probe=+n:Object.assign(J.arm,{[r]:n===``?null:+n}),r===`phi`)for(let e of q.querySelectorAll(`[data-do^="phi-"]`))e.setAttribute(`aria-pressed`,String(e.dataset.do===`phi-`+([`0`,`π/2`,`π`][n/90]??``)));let i=q.querySelector(`[data-value="`+r+`"]`);i&&(i.textContent=n+` `+i.textContent.split(` `).at(-1)),Q(!0),ep(q,Z,ey)}),document.addEventListener(`change`,e=>{let t=e.target;t.id===`case-select`||t.dataset.param?(t.id===`case-select`?U.name=t.value:Object.assign(U,{[t.dataset.param]:Number(t.value)}),s2(!0),q.querySelector(t.id?`#case-select`:`[data-param="`+t.dataset.param+`"]`)?.focus({preventScroll:!0}),M(`#notice`).textContent=M(`.case-output`).textContent):t.id===`auto-check`?(iv.auto=t.checked,iv.save()):t.closest(`.speed`)?(K.setRate(+t.value),X.reset(),X.status(K.rate)&&(ty=!0),M(`.speed span`).textContent=t.value+`×`,Q(!0)):t.id===`voice-choice`?(X.choose(t.value),(!X.enabled||X.status(K.rate))&&(ty=!0),Q(!0)):t.id===`source`?(ry=t.value,s2(!0)):(t.id===`zoom`||t.id.startsWith(`concept-`))&&(t.id===`zoom`?du.zoom=+t.value:t.id===`concept-a`?du.a=t.value:du.b=t.value,s2(!0),q.querySelector(`#`+t.id)?.focus())}),document.addEventListener(`keydown`,e=>{if(rv.dialog.open||r2.dialog.open)return;let t=e.target;if(e.key===`Escape`){$(`story`),uv.focus();return}if(e.metaKey||e.ctrlKey||e.altKey||t.matches(`input,textarea,select,[contenteditable]`))return;if(t.dataset.layer&&[`Enter`,` `].includes(e.key)){e.preventDefault(),s4(+t.dataset.layer);return}if(e.key===` `&&t.closest(`button`)&&t.matches(`:focus-visible`))return;let n={" ":`play`,ArrowLeft:`back`,ArrowRight:`forward`,"[":`prev`,"]":`next`,"/":`search`,g:`guide`,l:`workshop`,t:`tracks`,c:`cc`,m:`voice`,r:`again`,e:J?`return`:`explore`,f:`full`,"?":`help`},r=n[e.key]??n[e.key.toLowerCase()];r&&(e.preventDefault(),o4(r))});var c4=null;sv.onpointerdown=e=>{r2.dialog.open||J&&(c4=[e.clientX,e.clientY,n2.yaw,n2.pitch],sv.setPointerCapture(e.pointerId))},sv.onpointermove=e=>{c4&&J&&(n2.yaw=c4[2]+(e.clientX-c4[0])*.009,n2.pitch=S(c4[3]+(e.clientY-c4[1])*.009,-1,1),Q(!0))},sv.onlostpointercapture=()=>c4=null,ov.onpointermove=e=>{let t=ov.getBoundingClientRect(),n=S((e.clientX-t.left)/t.width),r=960*n,i=M(`#preview`);i.hidden=!1,i.style.left=S(n*t.width,115,t.width-115)+`px`,i.textContent=C(r)+` · `+w[rt(r)].title},ov.onpointerleave=ov.onpointerup=()=>M(`#preview`).hidden=!0,document.addEventListener(`visibilitychange`,()=>{r2.dialog.open||(document.hidden?(dy=K.playing,K.playing?l2():X.cancel()):dy&&(dy=!1,u2()))}),document.addEventListener(`fullscreenchange`,()=>{M(`[data-do="full"]`).innerHTML=j(document.fullscreenElement?`Minimize`:`Maximize`)}),window.addEventListener(`popstate`,n4),window.addEventListener(`pagehide`,e=>{X.cancel(),e.persisted||(n2.dispose(),X.dispose())}),new ResizeObserver(()=>Q(!0)).observe(sv),$(`story`),location.hash?n4():t2>=3&&t2<959&&(M(`#resume`).hidden=!1,M(`#resume`).innerHTML=N(`resume`,`Resume saved position`,`Resume `+C(t2))+N(`restart`,`Start from beginning`,`Restart`));