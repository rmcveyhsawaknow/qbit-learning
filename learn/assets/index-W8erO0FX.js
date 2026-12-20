import{A as e,C as t,D as n,E as r,O as i,S as a,T as o,_ as s,a as c,b as l,c as u,d,f,g as p,h as m,i as h,k as g,l as _,m as ee,n as v,o as y,p as b,r as x,s as te,t as ne,u as re,v as ie,w as ae,x as oe,y as S}from"./three-BhoTaoPx.js";import{t as se}from"./katex-C3YbuKB9.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var C=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ce=(e,t,n)=>C((e-t)/(n-t));function w(e){let t=C(Math.floor(e),0,960);return[Math.floor(t/60),t%60].map(e=>String(e).padStart(2,`0`)).join(`:`)}var le=class{t=0;rate=1;playing=!1;start=0;offset=0;seek(e,t=performance.now()){this.t=this.offset=C(e,0,960),this.start=t}tick(e=performance.now()){return this.playing&&(this.t=C(this.offset+(e-this.start)*.001*this.rate,0,960),this.t>=960&&(this.playing=!1)),this.t}play(e=performance.now()){this.seek(this.t===960?0:this.t,e),this.playing=!0}pause(e=performance.now()){this.tick(e),this.playing=!1}setRate(e,t=performance.now()){this.seek(this.tick(t),t),this.rate=e}},ue={bench:1,bit:1.32,register:1.16,sphere:1.24,chip:1,compare:1,phase:1.18,matrix:1,bell:1,arm:1,section:1,mesh:1,sign:1.18,fit:1,overlay:1,sweep:1,end:1};function T(e,t,n,r,i){return{id:e,title:t,start:i[0][0],question:r,beats:i.map(([t,r,i,a=n])=>({id:e+`-`+t,chapter:e,at:t,scene:r,camera:ue[r],text:i,code:a,math:a,experiment:r}))}}var E=[T(`puzzle`,`The switch and the puzzle`,`bit`,`Can the same last move tell two coin tosses apart?`,[[0,`bench`,`This switch can be off or on. Flip it, and you know what the little window will say.`],[8,`compare`,`Now watch two runs of this quantum experiment. Both look like a coin toss.`,`measure`],[14,`compare`,`I’m going to give each one exactly the same final move.`,`measure`],[20,`compare`,`Watch the first. Now predict the second.`,`measure`],[25,`compare`,`One always lands on zero. The other always lands on one. What did the first count miss?`,`measure`],[34,`arm`,`That hidden difference will help us design a little arm. Can it carry a sensor above this line?`,`reference`],[42,`bench`,`Let’s start with the switch.`]]),T(`bit`,`A bit has two values`,`bit`,`What comes back after two flips?`,[[45,`bit`,`Zero means off. One means on. That one little choice is a bit.`],[52,`bit`,`Call off false and on true. These are the two Boolean values.`],[59,`bit`,`What if we ask for the opposite? The operation called NOT flips the light.`],[66,`bit`,`Do it twice and we’re back where we started. We can undo this move.`],[73,`register`,`Give the first switch a friend. This little store, called a register, now holds two bits.`],[80,`register`,`Count the patterns. Zero zero, zero one, one zero, one one. Just one is stored at a time.`],[90,`register`,`Cover a switch set by a coin toss. We might be unsure, but it already has a value.`]]),T(`qubit`,`Meet a qubit`,`born`,`Where will the needle point after a readout?`,[[100,`sphere`,`Lift zero to the top and put one at the bottom. Keep those two possible answers.`],[108,`sphere`,`We’re going to prepare a quantum bit, or qubit. Start at the top every time.`],[116,`sphere`,`Turn this arrow sideways. Its direction describes the state, the recipe for predicting what a test will say.`],[125,`sphere`,`This map of one qubit is the Bloch sphere. Nothing is physically spinning inside it.`],[133,`sphere`,`Which answer will we see? Measure once. The state jumps to the pole for the answer we got.`,`measure`],[142,`chip`,`One way to build a qubit uses a cold superconducting circuit. We choose two of its energy levels.`,`gates`],[151,`chip`,`A microwave pulse changes the state. A separate readout signal helps tell the two levels apart.`,`measure`]]),T(`ket`,`A ket and a superposition`,`born`,`How can a tilted arrow predict three zeros in four tries?`,[[160,`sphere`,`Put a bar and a pointed bracket around the zero. Read this as ket zero. It names a state.`],[169,`sphere`,`Write it as a column. One in the top slot, zero below. Ket one reverses the slots.`],[177,`sphere`,`Together these two columns are a basis, our reference directions. We call this choice the Z basis.`],[185,`sphere`,`Ket psi names our state. Multiply the first column by alpha, the second by beta, and add.`],[194,`sphere`,`Those two weights are amplitudes. A coherent combination with both present is a superposition in this basis.`],[203,`sphere`,`How likely is zero? Square the length of alpha. This is the Born rule. Theta measures the turn from north.`],[211,`sphere`,`At sixty degrees, alpha is half the square root of three. Squaring gives three quarters.`],[218,`sphere`,`Beta squared supplies the last quarter. The probabilities total one. That’s normalization.`]]),T(`hidden`,`The missing information`,`measure`,`Do matching counts mean matching states?`,[[225,`compare`,`Try three recipes. First, let a hidden fair coin pick the starting pole for each copy.`],[233,`compare`,`Next, prepare a sideways arrow pointing right. Then try one pointing the other way.`],[242,`compare`,`We call the two pure states plus and minus. Measure fresh copies from each recipe in Z.`],[250,`compare`,`The counts wander around half. They can’t tell the three recipes apart.`],[258,`compare`,`The random mixture averages to the center. The other two arrows reach the surface. What keeps them distinct?`,`born`],[267,`phase`,`Zoom in on the weights. A complex number is an arrow with a real and an imaginary coordinate.`,`phase`],[276,`phase`,`Turn the second weight. Its angle relative to the first is the phase, called phi. The lengths stay put.`,`phase`],[285,`phase`,`Half a turn changes a plus to a minus. Turning both together changes only the global phase, invisible to measurement.`,`phase`],[294,`phase`,`To see a relative turn, we need the two arrows to meet.`,`phase`]]),T(`interference`,`Interference`,`phase`,`What does a final Hadamard reveal?`,[[300,`phase`,`Start from zero. The box marked H is a Hadamard gate. It splits the weight equally.`],[308,`phase`,`The phase gate, P, turns just the second amplitude. Freeze before the last H.`],[315,`phase`,`In Z we still expect half of each.`],[320,`phase`,`Now let H bring two little arrows together for each answer. Follow the first path, then the second.`],[328,`phase`,`For zero we add. For one we reverse the second arrow and add. That’s subtraction.`],[337,`phase`,`Measure each sum from tail to tip. Square that length. Together they give our two probabilities.`],[345,`phase`,`At zero phase the top arrows join perfectly. Constructive interference. Below, destructive interference cancels them.`],[355,`phase`,`Turn through a quarter circle. The sums are equally long. At half a turn the winning answer swaps.`],[365,`phase`,`There’s our puzzle. Plus lands on zero. Minus lands on one. The first count missed the relative sign.`],[374,`phase`,`Now measure in Z halfway through and discard the answer. This destroys the fixed phase relation, or coherence.`],[382,`phase`,`The two paths no longer combine. Half and half returns, whatever turn we choose.`]]),T(`matrix`,`From a gate to code`,`gates`,`Can the same gate undo itself?`,[[390,`matrix`,`A gate is a rule for changing the column. Lay out the Hadamard rule as a square table, a matrix.`],[399,`matrix`,`Multiply across the first row and down the column. Add the products. Do that again for the second row.`],[408,`matrix`,`Starting with zero, each row gives one divided by the square root of two. We made plus.`],[416,`matrix`,`Here’s the TypeScript doing that work. Each pair stores the real and imaginary parts of a number.`],[425,`matrix`,`Apply H again. The first sum makes one. The second cancels. Watch the arrow return north.`],[433,`matrix`,`Ideal gates are reversible. H undoes itself. An ordinary measurement generally can’t be undone.`],[441,`matrix`,`H before readout tests the X basis. Plus, a superposition in Z, is definite in X.`],[448,`matrix`,`Each fresh try is a shot. A finite count can differ from the exact odds.`,`measure`]]),T(`pair`,`Two qubits`,`bell`,`Is matching in one basis enough to show entanglement?`,[[455,`bell`,`Add a second qubit. Read the first on the left. Four possible strings now need four amplitudes.`],[463,`bell`,`Apply H to the first. A controlled NOT flips the second only on the branch with first bit one.`],[472,`bell`,`We’ve made a Bell pair. Neither qubit has a pure arrow of its own. Their joint state is entangled.`],[481,`bell`,`In Z they match, just like two copies of one random bit. How could we tell them apart?`],[490,`bell`,`Try X on both. The Bell pair still matches. The classical pair now gives all four strings equally.`],[499,`bell`,`Amplitudes double with each qubit. One full shot still gives just one string.`]]),T(`brief`,`The design brief`,`reference`,`Will five more layers be enough?`,[[505,`arm`,`Back to one qubit soon. First, meet the problem. Hold the printed arm still at the left.`],[513,`arm`,`The free span is a hundred millimeters long, twenty wide and five thick. We model only this solid rectangle.`],[522,`arm`,`Lower a steady force of two and a half newtons at its tip. Watch the gap from the unloaded outline.`,`shape`],[532,`arm`,`The tip drops two millimeters. The drawing exaggerates the motion. The allowed drop is just one point two.`],[542,`arm`,`Print flat, building upward. Each layer adds a fifth of a millimeter. We have twenty five layers.`,`sweep`],[551,`arm`,`Would five more do it? At six millimeters thick it looks promising. But how accurate is the print?`,`sweep`]]),T(`thickness`,`Why thickness matters`,`reference`,`Why is thickness more effective than width?`,[[560,`section`,`Look through a cut. The upper skin stretches in tension. The lower skin squeezes in compression.`],[569,`section`,`Between them is the neutral axis. Here bending stress is zero. Stress is force per area.`],[578,`section`,`A megapascal means one newton per square millimeter. The largest magnitude is three at the fixed end.`],[587,`section`,`Increasing width adds more material side by side. Our resistance to bending grows in direct proportion.`],[596,`section`,`Now thicken it instead. More material also sits farther from the middle. Thickness enters three times as a factor.`],[606,`section`,`We call this geometry factor I, the second moment of area. For stiffness, multiply by Young’s modulus E, here two thousand megapascals.`],[616,`arm`,`Keep the section fixed. Move the force toward the clamp. A shorter lever makes a smaller bend.`,`shape`],[626,`arm`,`Follow the ruler. Halfway in, the very tip drops just five eighths of a millimeter.`,`shape`]]),T(`fem`,`A part becomes equations`,`assemble`,`How do eighteen unknowns become two?`,[[635,`mesh`,`We use the Euler Bernoulli model for small bends. Divide the arm into eight short beams. This is the finite element method.`],[644,`mesh`,`Each junction has two values. Drop, called w, and slope, called theta, the change in drop per length. Nine junctions, eighteen numbers.`],[654,`mesh`,`One element connects four numbers. Its length is little L. Each row tells how moving the ends creates a force or a turning moment.`],[664,`mesh`,`Add neighboring contributions where they meet. The stiffness matrix K times the motion column u gives the loads f.`],[674,`mesh`,`Fix both root values to zero. Solve the sixteen remaining equations directly. The smooth line connects the solved nodes.`,`solve`],[684,`mesh`,`Now take a second route. Eliminate fourteen interior values by solving smaller systems. That already costs classical work.`,`condense`],[693,`mesh`,`Our two unknowns are how far the tip drops and how steeply it tilts. The qubit will help represent their ratio.`,`condense`],[703,`mesh`,`We still have to recover the size in millimeters. Multiply slope by span to give both entries length units.`,`condense`]]),T(`solver`,`One qubit tries a solution`,`read`,`Can the counts distinguish a positive tilt from a negative one?`,[[710,`fit`,`A rotation around the Y axis sets our trial arrow. Its angle, gamma, picks a ratio between two real weights.`],[720,`sign`,`Try two over root thirteen and three over root thirteen. Then reverse just the second weight. Z sees identical squares.`],[730,`sign`,`Watch the two paths meet. Have you seen this move before?`],[737,`phase`,`Equal paths. One sum wins, one disappears. Here’s our opening experiment again.`,`phase`],[744,`sign`,`The same Hadamard! Zero gets twenty five chances in twenty six, or just one for the opposite sign. The negative tilt misses our force.`],[754,`fit`,`Subtract the one odds from the zero odds in each basis, using fresh copies. Those averages locate our arrow because both weights are real.`],[764,`fit`,`Multiply its direction by stiffness on a classical computer. How far does the resulting force miss the direction we need?`,`cost`],[773,`fit`,`Try a hundred and twenty eight angles. Narrow the most promising interval using the golden ratio. Watch the best mismatch fall.`,`cost`],[784,`fit`,`Scale the best direction to match the load. Two and three millimeters. Flip both signs and the scale flips too, leaving the shape unchanged.`,`recover`]]),T(`check`,`Check the prediction`,`recover`,`Does the hybrid shape agree when we change the load?`,[[795,`overlay`,`Lay the reconstructed curve on the direct one. They coincide. This is a simulated variational quantum linear solver, or V Q L S.`],[805,`overlay`,`A conventional computer runs both the simulated circuit and the beam. The direct classical solve is the practical choice here.`],[813,`overlay`,`Change thickness alone. The size changes, but the ratio holds. Now put the original thickness back.`],[823,`overlay`,`Move the force halfway in. The ratio changes too. Both routes still find the same tip.`],[832,`overlay`,`What would counting cost? Sample just the final readout after the ideal fit. Each dot repeats it with a different seed.`,`sample`],[842,`overlay`,`More shots usually tighten the cloud, though an individual estimate can get worse. Sensitive equations magnify small errors.`,`sample`],[852,`overlay`,`Hardware needs repeated preparations and measurements. Noise adds error. Reducing the problem and rebuilding the answer still take work.`,`sample`],[862,`overlay`,`We’ve demonstrated a small objective, with no evidence of speedup. Let’s choose a print.`,`sample`]]),T(`decision`,`Make the design decision`,`sweep`,`Which is the lightest count that passes both thicknesses?`,[[870,`sweep`,`Restore the tip load. Feed melted filament in tracks, layer by layer. This process is called fused filament fabrication.`],[879,`sweep`,`Compare twenty through thirty five layers classically. More mass buys less drop. Twenty nine still misses the line.`],[888,`sweep`,`Thirty layers, six millimeters, fifteen grams. The predicted drop is about one point one six. That passes.`],[897,`sweep`,`But suppose we print a tenth of a millimeter thin. Now the drop is one point two two. Too far.`],[906,`sweep`,`One extra layer. Even at six point one millimeters we predict one point one zero. Thirty one passes both checks.`],[915,`sweep`,`That’s one scenario. Bead direction, layer bonding, infill, creep, temperature, material variation and fixture flex all matter.`],[925,`sweep`,`Print a test coupon the same way, in the same orientation. Measure its dimensions. Apply a known force and check the drop.`]]),T(`recap`,`What did the qubit do?`,`sweep`,`What must we check before trusting a print?`,[[935,`bit`,`A switch gives a definite answer.`,`bit`],[939,`phase`,`Matching counts can hide a phase. Adding arrows reveals it.`,`phase`],[945,`sign`,`The same gate recovered the relative sign for the tip. Classical work restored the scale.`,`read`],[952,`end`,`Choose thirty one layers for this model. Before relying on the part, test the print.`]])],de=E.flatMap(e=>e.beats),et=e=>de.findLast(t=>t.at<=e)??de[0],tt=e=>E.findLastIndex(t=>t.start<=e),nt=[`Information`,`State`,`Phase / interference`,`Measurement`,`Linear algebra`,`Mechanics`,`Manufacturing`];function D(e,t,n,r,i,a,o){return{id:e,name:t,lane:n,aliases:r,definition:i,needs:a.split(` `).filter(Boolean),spans:o,returns:o.map(([e,t])=>({at:e,end:t,beat:et(e).id}))}}var rt=[D(`bit`,`Classical bit`,0,`Boolean register NOT switch true false random`,`A definite zero or one. A hidden bit still has one value.`,``,[[0,8],[45,100],[935,939]]),D(`qubit`,`Qubit`,1,`qbit quantum bit Bloch sphere superconducting circuit control pulse theta θ`,`A two-level quantum system. A pure state is a unit vector of two complex amplitudes.`,`bit`,[[100,160],[177,225],[710,730]]),D(`ket`,`Ket notation`,1,`|ψ⟩ |ψ> ket psi Dirac |0⟩ |1⟩ alpha beta α β column`,`A name in brackets for a state vector, such as ket zero.`,`qubit`,[[160,194],[390,416],[720,730]]),D(`superposition`,`Superposition`,1,`coherent combination plus minus |+⟩ |−⟩ normalization`,`In the chosen basis, a coherent sum with more than one nonzero amplitude.`,`ket`,[[194,225],[233,267],[408,441],[463,481]]),D(`born`,`Born rule`,3,`P(0) = |α|² P(1) = |β|² probability squared magnitude three quarters`,`Square an amplitude’s magnitude to obtain its outcome probability.`,`ket`,[[203,225],[337,345],[720,730]]),D(`phase`,`Relative phase`,2,`phase phi φ π complex numbers relative sign global phase e^{iφ} minus`,`The difference of the angles of two nonzero amplitudes. Half a turn reverses their relative sign.`,`superposition`,[[267,300],[308,315],[320,374],[720,755],[939,952]]),D(`measurement`,`Measurement`,3,`measurement readout Z X shots samples collapse ensemble mixture`,`One measurement selects one result. Estimate probabilities with fresh copies.`,`qubit`,[[8,34],[133,142],[225,267],[315,345],[374,390],[441,455],[481,505],[730,755],[832,862]]),D(`interference`,`Interference`,2,`cancellation constructive destructive sum difference H P H P(0)=cos²(φ/2) P(1)=sin²(φ/2) cosine squared sine squared`,`Add amplitudes before squaring. Contributions can reinforce or cancel each other.`,`phase born`,[[320,374],[425,433],[730,755],[939,952]]),D(`h`,`Hadamard gate`,4,`H H² = I Hadamard one over square root of two matrix multiplication`,`A reversible change of basis taking scaled sums and differences.`,`superposition`,[[300,308],[320,374],[390,448],[490,499],[730,755]]),D(`coherence`,`Coherence`,1,`decoherence ignored measurement hidden random mixed`,`A stable phase relation lets alternatives interfere. A discarded Z measurement erases it here.`,`phase measurement`,[[258,267],[374,390],[481,499]]),D(`bell`,`Entanglement`,0,`Bell pair CNOT controlled X two qubits 2ⁿ`,`A joint state that cannot be prepared as a mixture of independent products.`,`h measurement`,[[455,481],[490,505]]),D(`mechanics`,`Beam mechanics`,5,`cantilever load E Young modulus Euler Bernoulli stiffness I = bh³/12 thickness cubed displacement deflection`,`A slender beam carries a transverse load by bending. We assume small slopes and linear elasticity.`,``,[[505,560],[560,635],[644,710],[795,832],[870,935],[952,960]]),D(`stress`,`Bending stress`,5,`stress σ tension compression neutral axis moment 6Fa/(bh²) MPa`,`Axial force per area. Positive means tension above the neutral axis.`,`mechanics`,[[560,587],[596,616],[635,654]]),D(`fem`,`Finite elements`,5,`FEM FEA mesh element assembly Ku = f K u equals f Hermite`,`Join local stiffness equations at shared nodes, constrain the root and solve.`,`mechanics`,[[635,684],[784,805]]),D(`slope`,`Tip slope`,5,`slope tilt ϑ dw/dx radians Lϑ`,`Change of drop per length. Multiply by span to compare with displacement in millimeters.`,`mechanics`,[[644,654],[693,730],[784,795]]),D(`condense`,`Static condensation`,4,`Schur complement solve Kii Aq = d A q equals d stiffness matrix`,`Eliminate interior coordinates by classical linear solves. Keep the tip equations.`,`fem slope`,[[684,710],[764,773],[784,795]]),D(`vqls`,`Variational linear solver`,4,`VQLS optimizer golden ratio objective residual cost lambda λ Ry γ atan2 X Z gamma hybrid`,`Fit the direction using circuit expectations, then recover the physical scale classically.`,`condense interference`,[[710,795],[795,870],[945,952]]),D(`manufacturing`,`Layer height`,6,`FDM FFF fused deposition modeling fused filament fabrication print build Z layer height 0.20 mm`,`Flat printing adds a fixed thickness per deposited layer.`,`mechanics`,[[542,560],[870,935],[952,960]]),D(`tolerance`,`Thickness tolerance`,6,`tolerance mass shortfall 0.10 mm coupon verification creep uncertainty`,`Compare nominal thickness with a specific thinner case. This is not a reliability bound.`,`manufacturing`,[[551,560],[897,935],[952,960]])],it=e=>rt.find(t=>t.id===e),at=(e,t)=>it(e).spans.some(([e,n])=>e<=t&&t<n);function ot(e,t){let n=[];for(let[r,i]of e)for(let[e,a]of t){let t=Math.max(r,e),o=Math.min(i,a);t<o&&n.push([t,o])}return n.sort((e,t)=>e[0]-t[0])}var st=e=>e.trim().toLowerCase().replace(/\s/g,``);function ct(e){let t=st(e),n=[...rt.flatMap(e=>e.spans.map(([t],n)=>({at:t,title:e.name,text:n?et(t).text:e.definition,id:e.id,tags:e.aliases+` `+e.definition}))),...E.map(e=>({at:e.start,title:e.title,text:e.question,id:``,tags:``})),...de.map(e=>({at:e.at,title:E.find(t=>t.id===e.chapter).title,text:e.text,id:``,tags:``}))],r=e=>e.tags.toLowerCase().split(` `).includes(t)||st(e.title)===t?0:st(e.title).includes(t)?1:2;return n.filter(e=>st([e.tags,e.title,e.text,w(e.at)].join(` `)).includes(t)).sort((e,t)=>r(e)-r(t)||e.at-t.at)}var lt={L:100,b:20,h:5,E:2e3,F:2.5,s:1,target:1.2,short:.1,measured:null},ut=.00125,dt=.2,en=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0),tn=(e,t)=>e.map(e=>en(e,t)),nn=(e,t)=>e.map((e,n)=>e-t[n]),rn=({b:e,h:t})=>e*t**3/12;function an(e){if(![e.L,e.b,e.h,e.E,e.F,e.s,e.target,e.short].every(Number.isFinite)||Math.min(e.L,e.b,e.h,e.E,e.target)<=0||e.F<0||![.25,.5,.75,1].includes(e.s)||e.short<0||e.short>=4)throw RangeError(`Check dimensions, material and applied force.`)}function on(e){let{L:t,b:n,h:r,E:i,F:a,s:o}=e,s=t*o,c=rn(e);return{tip:a*s*s*(3*t-s)/(6*i*c),slope:a*s*s/(2*i*c),peak:6*a*s/(n*r*r),mass:ut*t*n*r,I:c}}function sn(e,t,n){return e.F*Math.max(e.s*e.L-t,0)*n/rn(e)}function cn(e){return[[12,6*e,-12,6*e],[6*e,4*e*e,-6*e,2*e*e],[-12,-6*e,12,-6*e],[6*e,2*e*e,-6*e,4*e*e]]}function ln(e){an(e);let t=e.L/8,n=e.E*rn(e)/t**3,r=Array.from({length:18},()=>Array(18).fill(0)),i=Array(18).fill(0);for(let e=0;e<8;e++)cn(t).forEach((t,i)=>t.forEach((t,a)=>{r[2*e+i][2*e+a]+=n*t}));return i[16*e.s]=e.F,{K:r.slice(2).map(e=>e.slice(2)),f:i.slice(2)}}function un(e){let t=e.map(e=>e.slice());for(let n=0;n<t.length;n++)for(let r=0;r<=n;r++){let i=e[n][r];for(let e=0;e<r;e++)i-=t[n][e]*t[r][e];if(n===r&&!(i>0))throw Error(`Singular stiffness`);t[n][r]=n===r?Math.sqrt(i):i/t[r][r]}return e=>{let n=e.slice();for(let e=0;e<n.length;e++){for(let r=0;r<e;r++)n[e]-=t[e][r]*n[r];n[e]/=t[e][e]}for(let e=n.length-1;e>=0;e--){for(let r=e+1;r<n.length;r++)n[e]-=t[r][e]*n[r];n[e]/=t[e][e]}return n}}function dn({K:e,f:t}){return[0,0,...un(e)(t)]}function er(e,t,n){let r=e.L/8,i=Math.min(7,Math.floor(n/r)),a=n/r-i,o=t[2*i],s=t[2*i+1],c=t[2*i+2],l=t[2*i+3],u=3*(c-o)-r*(2*s+l),d=2*(o-c)+r*(s+l);return{w:o+a*(r*s+a*(u+a*d)),slope:s+(2*u*a+3*d*a*a)/r,curvature:(2*u+6*d*a)/r**2}}function tr(e){an(e);let t=Array.from({length:16},(t,n)=>{let r=n+20,i=r*dt,{mass:a,tip:o}=on({...e,h:i});return{n:r,h:i,tip:o,thin:on({...e,h:i-e.short}).tip,mass:a}});return{points:t,nominal:t.find(t=>t.tip<=e.target),robust:t.find(t=>t.tip<=e.target&&t.thin<=e.target)}}var nr=2*Math.PI,O=e=>[e,0],rr=()=>[O(1),O(0)],ir=(e=0)=>e?A(rr(),cr):rr(),ar=([e,t],[n,r])=>[e+n,t+r],or=([e,t],[n,r])=>[e*n-t*r,e*r+t*n],sr=Math.SQRT1_2,cr=[O(0),O(1),O(1),O(0)],k=[O(sr),O(sr),O(sr),O(-sr)],lr=[O(1),O(0),O(0),O(-1)],ur=e=>[O(1),O(0),O(0),[Math.cos(e),Math.sin(e)]];function dr(e){let t=Math.cos(e/2),n=Math.sin(e/2);return[O(t),O(-n),O(n),O(t)]}function A(e,t,n=0){let r=e.length>>n+1;return e.map((n,i)=>{let a=i&r?2:0;return ar(or(t[a],e[i&~r]),or(t[a+1],e[i|r]))})}var ei=e=>e.map(([e,t])=>e*e+t*t);function ti([[e,t],[n,r]]){return[2*(e*n+t*r),2*(e*r-t*n),e*e+t*t-n*n-r*r]}var ni=e=>e.map(e=>A(e,k)),ri=()=>[ir(0),ir(1)],ii=e=>e.map(ei).reduce((e,t)=>e.map((e,n)=>e+t[n])).map(t=>t/e.length);function ai(e,t=!1){let n=A(A(rr(),k),ur(e)),r=t?ri():[n];return{before:r,after:ni(r)}}function oi([e,t],n){let r=or(k[2*n],e),i=or(k[2*n+1],t);return{first:r,second:i,sum:ar(r,i)}}function si(e,t){var n;let r=[1,0,0,0].map(O),i=(n=A(r,k,0),[n[0],n[1],n[3],n[2]]),a=e?[r,[0,0,0,1].map(O)]:[i];return t?a.map(e=>A(A(e,k,0),k,1)):a}function ci(e,t,n){let r=e^Math.imul(t+1,0x9e3779b1)^Math.imul(n+1,0x85ebca6b);return r=Math.imul(r^r>>>16,0x7feb352d),(((r=Math.imul(r^r>>>15,0x846ca68b))^r>>>16)>>>0)/4294967296}function li(e,t){let n=ei(e),r=0;for(;r<n.length-1&&t>=n[r];)t-=n[r++];return{value:r,state:n.map((e,t)=>O(+(t===r)))}}function ui(e,t,n,r){let i=e()[0].map(()=>0);for(let a=0;a<t;a++){let t=e(),o=t[Math.floor(ci(n,r*2,a)*t.length)];i[li(o,ci(n,r*2+1,a)).value]++}return i}function di(e){let{K:t,f:n}=ln(e),r=t.slice(0,14),i=un(r.map(e=>e.slice(0,14))),a=r.map(e=>e.slice(14)),o=n.slice(0,14),s=t.slice(14),c=s.map(e=>e.slice(0,14)),l=nn(n.slice(14),tn(c,i(o))),u=s.map((e,t)=>e.slice(14).map((e,n)=>e-en(c[t],i(a.map(e=>e[n]))))),d=[1,1/e.L];return{A:u.map((e,t)=>e.map((e,n)=>e*d[t]*d[n])),d:l.map((e,t)=>e*d[t]),S:u,g:l,reconstruct:function(t){let n=[t[0],t[1]/e.L];return[0,0,...i(nn(o,tn(a,n))),...n]}}}var ea=e=>A(rr(),dr(e));function ta(e,t){if(!e&&!t)return null;let n=Math.atan2(e,t);return[Math.cos(n/2),Math.sin(n/2)]}function na([e,t]){return e-t}function ra(e){let t=na(ei(ea(e))),n=na(ei(A(ea(e),k)));return{X:n,Z:t,v:ta(n,t)}}function ia(e,t,n){let{v:r,X:i,Z:a}=ra(n),o=tn(e,r);return{angle:n,v:r,X:i,Z:a,cost:(t[0]*o[1]-t[1]*o[0])**2/(en(t,t)*en(o,o))}}function aa({A:e,d:t}){let n=[],r=nr/128;function i(r){let i=ia(e,t,r);return n.push(i),i}let a=()=>n.reduce((e,t)=>e.cost<=t.cost?e:t);for(let e=0;e<128;e++)i(e*r);let o=a().angle,s=o-r,c=o+r,l=(Math.sqrt(5)-1)/2,u=i(c-l*(c-s)),d=i(s+l*(c-s));for(let e=0;e<55;e++)u.cost<d.cost?(c=d.angle,d=u,u=i(c-l*(c-s))):(s=u.angle,u=d,d=i(s+l*(c-s)));return{log:n,best:a()}}function oa({A:e,d:t,reconstruct:n},r){let i=tn(e,r),a=en(i,t)/en(i,i),o=r.map(e=>a*e),s=Math.hypot(...nn(tn(e,o),t))/Math.hypot(...t);return{lambda:a,q:o,u:n(o),residual:s}}function sa(e){if(an(e),!e.F)return null;let t=di(e),{log:n,best:r}=aa(t);return{...oa(t,r.v),system:t,log:n,best:r,evaluations:2*n.length}}function ca(e,t,n){let r=()=>ea(e.best.angle),i=ui(()=>[r()],t,n,81),a=ui(()=>[A(r(),k)],t,n,82),o=ta(na(a)/t,na(i)/t);return{z:i,x:a,estimate:o?oa(e.system,o):null}}var j=Math.PI;function la(e){return 1-e}function ua(e){return e.toString(2).padStart(2,`0`)}var da=[`arm`,`section`,`mesh`,`fit`,`overlay`,`sweep`,`end`],eo=2*Math.atan2(3,2);function to(e){let t=et(e),n=t.scene,r={...lt},i=j/3,a=0,o=0,s=!1,c=!1,l=1,u=0,d=256,f=+(e>=4&&e<42||e>=52&&e<59||e>=66&&e<73||e>=937&&e<939),p=e<90?Math.floor(C((e-80)/10,0,.999)*4):2;n===`register`&&(f=p%2),n===`bench`&&(i=j*.325);let m=(t,n)=>ce(e,t,n);n===`sphere`&&(i=e<160?j/2*m(116,123):e<169?0:e<177?j:m(184,194)*j/2-m(210,214)*j/6),n===`phase`&&(i=j/2,u=e<300?2:e<303?0:e<308?1:e<320?2:3,a=e<300?j*m(270,286):e<345?j/2*(m(308,313)-m(340,345)):e<374?j*m(354,364):e<390?j*(1-m(378,388)):e<744?j*+(e>=741):j*m(940,944),o=e<300?j*m(288,293):0,c=e>=374&&e<390,s=u===3),n===`compare`&&(s=e<45&&e>=20,d=Math.floor(256*(e<45?m(8,17):m(242,255)))),n===`bell`&&(u=e<463?0:e<467?1:2,s=e>=490,d=Math.floor(256*(s?m(490,496):m(475,488)))),n===`matrix`&&(u=e<408?0:e<425||e>=448?1:2,i=u===1?j/2:0,s=u===2),n===`sign`&&(l=e>=725&&e<730||e>=749&&e<754?-1:1,i=eo*l,s=e>=730,u=s?3:2),e>=505&&e<560&&(r.F=lt.F*m(521,529),r.h=5+m(551,555)),e>=560&&e<635&&(r.b+=5*(m(587,592)-m(594,596)),r.h+=2*(m(596,604)-m(611,615)),r.s=e<618?1:e<621?.75:.5),n===`overlay`&&(r.h+=m(813,817)-m(819,823),r.s=e<823?1:.5),(n===`sweep`||n===`end`)&&(r.h=.2*(e>=906?31:e>=888?30:20+Math.floor(9*m(874,884))));let h=e<773?0:e<784?Math.round(128*m(773,779)+57*m(779,784)):185;return n===`fit`&&(i=e<720?2.6*m(710,719):e<764?eo:1.1+2*m(764,772)),{beat:t,arm:r,bit:f,reg:p,theta:i,phi:a,common:o,final:s,step:u,sign:l,ignored:c,once:+(e>=135&&e<142),shots:d,progress:h,seed:42,finite:e<842?64:e<849?512:4096,probe:n===`mesh`&&e<664?.3125:1,zoom:6,wire:!0,elements:n===`mesh`,mode:n===`compare`?e>=25&&e<34||e>=237&&e<258?`minus`:e>=225&&e<233||e>=258?`mixed`:`pure`:`pure`,circuit:[],batch:!1,compare:!1,interactive:!1}}var no={X:cr,H:k,Z:lr};function ro(e){let t=e.beat.scene,n=[function(e,t){return A(A(rr(),dr(e)),ur(t))}(e.theta,e.phi)];if(t===`phase`&&(n=e.step===0?[ir()]:e.step===1?ai(0).before:ai(e.phi,e.ignored).before),t===`matrix`&&(n=e.step?[A(ir(),k)]:[ir()]),t===`compare`&&(n=e.mode===`mixed`?ri():ai(e.mode===`minus`?j:0).before),t===`bell`){let t=[[[1,0],[0,0],[0,0],[0,0]]];n=!e.interactive&&e.step<2?e.step===0?t:ni(t):si(e.mode===`mixed`,!1)}(t===`bit`||t===`register`)&&(n=[ir(e.bit)]),e.mode===`reset`&&(n=[ir()]),e.common&&(n=n.map(t=>function(e,t){return e.map(e=>or(e,[Math.cos(t),Math.sin(t)]))}(t,e.common)));let r=e.final?t===`bell`?si(e.mode===`mixed`,!0):ni(n):n;for(let t of e.circuit)r=r.map(e=>A(e,no[t]));return{before:n,after:r}}function io(e){let{before:t,after:n}=ro(e),r=n,i;for(let t=0;t<e.once;t++){let n=li(r[Math.floor(ci(e.seed,100,t)*r.length)],ci(e.seed,101,t));i=n.value,r=[n.state]}let a=ii(r),o=r.length===1&&r[0].length===2?ti(r[0]):[0,0,0],s=e.batch?ui(()=>ro(e).after,e.shots,e.seed,21):void 0;return{before:t,after:n,state:r,p:a,vector:o,counts:s,outcome:i}}var ao=``,oo;function so(e){var t,n;let r=JSON.stringify(e);return ao!==r&&(oo=(t=dn(ln(e)),n=sa(e),{u:t,fit:n,ref:on(e),tip:t[16],slope:t[17],sweep:tr(e),difference:n?Math.abs(n.q[0]-t[16]):0}),ao=r),oo}var co=``,lo;function uo(e,t){let n=JSON.stringify([t.arm,t.seed,t.finite]);return n!==co&&(lo=function(e,t){return Array.from({length:16},(n,r)=>ca(e,t.finite,t.seed+r))}(e,t),co=n),lo}function es(e){let t=so(e.arm),n=e.progress?t.fit?.log[e.progress-1]:void 0,r=e.progress===185?t.fit?.best.angle:n?.angle,i=r!==void 0&&[`fit`,`overlay`].includes(e.beat.scene)?{...e,theta:r}:e;return{i,beam:t,q:io(i)}}var ts=new URL(`narration-BuHTAsz0.mp3`,import.meta.url).href,ns=class{update;enabled=!0;synth=window.speechSynthesis;voice;previous=-1;failed=!1;speaking=!1;generation=0;constructor(e){if(this.update=e,!this.synth)return;let t=()=>{this.voice=this.synth.getVoices().find(e=>e.localService&&/^en[-_]/i.test(e.lang)),this.update()};this.synth.addEventListener(`voiceschanged`,t),queueMicrotask(t)}status(e){return this.enabled?this.voice?this.failed||e>1.5?`Captions · voice can’t keep pace`:``:`No local voice · captions`:``}cancel(){this.generation++,this.synth&&this.synth.cancel(),this.speaking=!1,this.previous=-1}reset(){this.cancel(),this.failed=!1}tick(e,t){let n=et(e);if(this.previous===n.at||(this.speaking&&(this.cancel(),this.failed=!0,this.update()),this.previous=n.at,this.status(t)||!this.enabled||!this.voice))return;let r=n.text.split(` `),i=de[de.indexOf(n)+1]?.at??960,a=e-n.at<.5?0:Math.floor((e-n.at)/(i-n.at)*r.length);if(i-e<.45)return;let o=new SpeechSynthesisUtterance(r.slice(a).join(` `)),s=this.generation;o.voice=this.voice,o.lang=this.voice.lang,o.rate=Math.min(2,Math.max(1,(r.length-a)/(i-e)/2.28)*t),o.onend=()=>{s===this.generation&&(this.speaking=!1)},o.onerror=()=>{s===this.generation&&(this.speaking=!1,this.failed=!0,this.update())},this.speaking=!0,this.synth.speak(o)}},rs=`qubit-part.voice.v1`,is=class{update;device;audio=document.createElement(`audio`);channel=`studio`;previous=`studio`;unavailable=!1;blocked=!1;generation=0;running=!1;url=``;constructor(e){this.update=e,this.device=new ns(e);try{let e=localStorage.getItem(rs);(e===`device`||e===`silent`)&&(this.channel=e)}catch{}this.audio.preload=`auto`,this.audio.id=`narration`,document.body.append(this.audio),this.audio.onerror=()=>this.fail(),this.load()}async load(){try{let e=await fetch(ts);if(!e.ok)throw Error(`Missing recording`);this.url=URL.createObjectURL(await e.blob()),this.audio.src=this.url,this.audio.load(),this.update()}catch{this.fail()}}fail(){this.unavailable=!0,this.cancel(),this.update()}get selected(){return this.channel}get enabled(){return this.channel!==`silent`}set enabled(e){this.choose(e?this.previous:`silent`)}choose(e){this.reset(),this.enabled&&(this.previous=this.channel),this.channel=e;try{localStorage.setItem(rs,e)}catch{}}status(e){return this.enabled?this.channel===`device`?this.device.status(e):this.unavailable?`Audio unavailable · captions`:this.blocked?`Tap Play again for audio`:e>2?`4× · captions only`:this.url?``:`Loading narration…`:``}cancel(){this.generation++,this.running=!1,this.audio.pause(),this.device.cancel()}reset(){this.cancel(),this.blocked=!1,this.device.reset()}tick(e,t){if(this.status(t)||!this.enabled)return;if(this.channel===`device`)return this.device.tick(e,t);let n=this.audio;if(this.running)n.readyState>=2&&!n.seeking&&Math.abs(n.currentTime-e)>.32&&(n.currentTime=e);else{this.running=!0;let r=this.generation;n.playbackRate=t,n.preservesPitch=!0,n.currentTime=e,n.play().catch(()=>{r===this.generation&&(this.blocked=!0,this.running=!1,this.update())})}}dispose(){this.cancel(),this.url&&URL.revokeObjectURL(this.url)}},M=e,as=(e,t=.35,n=.35)=>new oe({color:e,metalness:t,roughness:n}),os=e=>new l({color:e});function N(e,t,n,r=0,i=0,a=0){let o=new S(t,n);return o.position.set(r,i,a),e.add(o),o}function ss(e,t,n,r,i,a,o=0,s=0,c=0){return N(e,new ne(t,n,r,3,i),a,o,s,c)}function cs(e,t,n,r=1,i=!1){let a={color:n,transparent:!0,opacity:r,depthWrite:!1},o=new m(new c().setFromPoints(t),i?new s({...a,dashSize:.05,gapSize:.038}):new p(a));return o.computeLineDistances(),e.add(o),o}function ls(e){let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`lineDistance`),r=0;for(let e=1;e<t.count;e++)r+=Math.hypot(t.getX(e)-t.getX(e-1),t.getY(e)-t.getY(e-1),t.getZ(e)-t.getZ(e-1)),n.setX(e,r);n.needsUpdate=!0}function us(e,t,r){let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`),s=o.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`#ffffffff`),s.addColorStop(.27,`#ffffff77`),s.addColorStop(1,`#ffffff00`),o.fillStyle=s,o.fillRect(0,0,128,128);let c=new i({map:new y(a),color:t,transparent:!0,blending:2,depthWrite:!1}),l=new n(c);return l.scale.setScalar(r),e.add(l),l}function ds(){let e=new b,t=new b;e.add(t),t.rotation.order=`XYZ`,t.rotation.set(.245,-.43,0);let n=N(e,new r(1,96,64),new ae({transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}));n.renderOrder=-2;let i=(e,n)=>{let r=new ae({transparent:!0,depthWrite:!1,vertexShader:`varying float facing; varying vec3 p;
   void main(){vec4 pos=modelViewMatrix*vec4(position,1.);
   p=position; facing=dot(normalize(normalMatrix*position),normalize(-pos.xyz));
   gl_Position=projectionMatrix*pos;}`,fragmentShader:`varying float facing; varying vec3 p;
   void main(){
    bool back=facing<0.;
    if(back && fract((p.x+1.43*p.y+1.21*p.z)*9.)>.57) discard;
    gl_FragColor=vec4(${n?`vec3(.80,.86,1.)`:`vec3(.46,.62,1.)`},back?${n?`.55`:`.17`}:${n?`.88`:`.39`});
   }`});t.add(new ie(new c().setFromPoints(e),r))},a=[],o=[];function s(e,t){for(let n=0;n<160;n++)(t?a:o).push(e(n*Math.PI/80),e((n+1)*Math.PI/80))}for(let e=-8;e<=8;e++){let t=e*Math.PI/18;s(e=>new M(Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)),e===0)}for(let e=0;e<18;e++){let t=e*Math.PI/18;s(e=>new M(Math.cos(t)*Math.cos(e),Math.sin(e),Math.sin(t)*Math.cos(e)),e%9==0)}i(o,!1),i(a,!0);for(let e of[new M(1.17,0,0),new M(0,1.13,0),new M(0,0,-1.22)]){cs(t,[e.clone().negate(),e],0xadbded,.73);let n=N(t,new u(.019,.065,12),os(0xcad6ff));n.position.copy(e),n.quaternion.setFromUnitVectors(new M(0,1,0),e.clone().normalize())}for(let e of[-1,1])N(t,new r(.026),os(0xe3edff),0,e),us(t,8756991,.22).position.y=e;let l=new b;t.add(l);let d=os(0xff705f);N(l,new _(.018,.018,.86,24),d,0,.43),N(l,new u(.065,.19,32),d,0,.91),us(l,0xff3926,.29).position.y=.92,N(t,new r(.036),os(0xff9984));let f=cs(t,[new M,new M,new M],0xff998c,.8,!0),p=new M,m=new M(0,1,0);return{root:e,map:t,update(e){p.set(e[0],e[2],-e[1]),l.visible=p.length()>.01,f.visible=l.visible&&Math.abs(p.y)>.02,l.visible&&l.quaternion.setFromUnitVectors(m,p.normalize());let t=f.geometry.attributes.position;t.setXYZ(0,p.x,p.y,p.z),t.setXYZ(1,p.x,0,p.z),t.setXYZ(2,0,0,0),t.needsUpdate=!0,ls(f)}}}function ec(){let e=new b,t=new b;e.add(t);let n=as(5661824,.56,.29),r=as(0x9faac0,.55),i=as(3160397,.4,.36),a=as(461590,.12);ss(t,2.06,1.13,.36,.17,a,0,0,-.07),ss(t,2.05,1.12,.26,.135,n,0,0,.058),ss(t,2,1.08,.25,.125,i,0,0,.084);function s(e,t,n,r,i,a=0,o=0){let s=N(e,new _(t,t,n,80),i,a,o,r);return s.rotation.x=Math.PI/2,s}function c(e,n,r,i){let a=new o,s=n/2,c=(e-n)/2;a.absarc(c,0,s,-Math.PI/2,Math.PI/2,!1),a.absarc(-c,0,s,Math.PI/2,1.5*Math.PI,!1),a.closePath(),N(t,new f(a,{depth:.022,bevelEnabled:!1,curveSegments:32}),i,0,0,r-.011)}c(1.47,.785,.224,r),c(1.45,.766,.243,a),c(1.37,.67,.265,as(1054248));for(let e of[-.85,.85])for(let r of[-.39,.39])s(t,.052,.02,.213,a,e,r),s(t,.039,.022,.218,n,e,r),ss(t,.058,.011,.007,.003,a,e,r,.23).rotation.z=.68;let l=os(0xc2afff),u=as(8490409,.15),d=[-1,1].map((e,n)=>{let r=e*.864;return n?[ss(t,.035,.196,.018,.007,u,r,0,.22),ss(t,.071,.032,.018,.006,u,r-.021,.075,.22)]:[N(t,new g(.078,.019,12,36),l,r,0,.221)]}),p=new b;t.add(p),s(p,.335,.08,.309,a),s(p,.308,.19,.41,n);let m=new x(.009,.017,.14);for(let e=0;e<96;e++){let t=e*Math.PI/48;N(p,m,r,.305*Math.cos(t),.305*Math.sin(t),.415).rotation.z=t}s(p,.31,.034,.51,r),s(p,.295,.029,.534,as(0x9daac8,.24)),s(p,.278,.008,.55,as(6648979,.28)),N(p,new g(.26,.012,10,64),os(0xb099ff),0,0,.559),ss(p,.032,.251,.017,.007,os(0xf1e6ff),0,0,.562),us(p,7356927,.58).position.z=.566;let h=ss(t,.18,.032,.018,.009,l,0,-.457,.216);return{root:e,update(e){p.position.x=(e-.5)*.69,d.forEach((t,n)=>t.forEach(t=>t.material=n===Math.round(e)?l:u)),h.material=e>.5?tc:l}}}var tc=os(7796437),nc=new te(5872638),rc=new te(0xff7968),ic=new te(0xabbada);function ac(){let e=new b,t=new b;e.add(t);let n=as(2502727),i=as(7043730),a=as(0xb0bbd0),o=new b;t.add(o),ss(o,8,30,32,1,n,-11,-3);for(let e of[-1,1]){ss(o,14,8,31,.9,i,-7,7*e),ss(o,11,1.6,27,.25,a,-5.5,3.6*e);for(let t of[-11,11])N(o,new _(2,2,2,6),a,-7,11*e,t)}let l=new b;t.add(l),ss(l,7,3,10,.6,n),ss(l,4,.7,6,.26,a,0,1.5);let f=new b;t.add(f);let p=os(0xff816d);N(f,new _(.65,.65,14),p,0,11),N(f,new u(2.35,5,24),p,0,2.5).rotation.x=Math.PI;let m=[[1,1],...Array.from({length:8},(e,t)=>[1-(t+1)*2/8,1]),[-1,-1],...Array.from({length:7},(e,t)=>[-1+(t+1)*2/8,-1]),[1,-1]],g=m.length,ee=new c,v=[];for(let e=0;e<64;e++)for(let t=0;t<g;t++){let n=e*g+t,r=e*g+(t+1)%g;v.push(n,r,n+g,r,r+g,n+g)}for(let e=1;e<g-1;e++){let t=64*g;v.push(0,e+1,e,t,t+e,t+e+1)}let y=new h(new Float32Array(65*g*3),3),ne=y.clone();ee.setIndex(v),ee.setAttribute(`position`,y),ee.setAttribute(`color`,ne),N(t,ee,new oe({side:2,vertexColors:!0,flatShading:!0}));let re=new ie(new d(new x(1,1,1)),new s({color:0xdbe0ff,dashSize:.021,gapSize:.017,transparent:!0,opacity:.58}));re.computeLineDistances(),t.add(re);let ae=cs(t,[new M,new M],0xffc574,1,!0);Object.assign(ae.material,{dashSize:1.6,gapSize:1});let S=Array.from({length:9},()=>cs(t,Array.from({length:5},()=>new M),1053995,1)),se=Array.from({length:9},()=>N(t,new r(.92,16,10),os(0xe9edff))),C=cs(t,Array.from({length:65},()=>new M),6684639,1,!0);Object.assign(C.material,{dashSize:1.7,gapSize:.8});let ce=N(t,new r(1.12),os(0xffce82)),w=new te,le=``;return{root:e,group:t,update:function(e){let{arm:n,beat:r,zoom:i,probe:a,elements:s,wire:c}=e.i,u=[JSON.stringify(n),r.scene,i,a,s,c,e.i.progress===185].join(`,`);if(u===le)return;le=u;let{u:d,fit:p,ref:h}=e.beam,{h:_,b:v,L:b}=n;t.position.x=-b*.45,o.scale.set(1,_/5,v/20),l.position.set(n.s*b,-d[n.s*16]*i+_/2+1.5,0),f.position.copy(l.position),f.position.y+=4,f.visible=n.F>0,f.scale.y=.6+.4*n.F/2.5,re.scale.set(b,_,v),re.position.x=b/2,re.visible=c;let x=ae.geometry.attributes.position;for(let e=0;e<2;e++)x.setXYZ(e,b-27+37*e,-n.target*i,v/2+.7);x.needsUpdate=!0,ls(ae),ae.frustumCulled=!1;let te=[`section`,`arm`,`mesh`,`overlay`].includes(r.scene),ie=r.scene===`overlay`||r.scene===`fit`&&e.i.progress===185;C.visible=!!p&&ie;for(let e=0;e<=64;e++){let t=b*e/64,{w:a,slope:o}=er(n,d,t),c=Math.atan(i*o),l=Math.cos(c),u=Math.sin(c);C.visible&&C.geometry.attributes.position.setXYZ(e,t,-er(n,p.u,t).w*i,v/2+.3);for(let o=0;o<g;o++){let[s,c]=m[o],d=_*s/2,f=e*g+o;y.setXYZ(f,t+u*d,-i*a+l*d,c*v/2);let p=sn(n,t,d);te?w.copy(ic).lerp(p>0?rc:nc,h.peak?Math.abs(p)/h.peak:0):w.set(0x9995f6),r.scene===`mesh`&&e>=16&&e<=24&&w.lerp(rc,.5),ne.setXYZ(f,w.r,w.g,w.b)}if(e%8==0){let n=se[e/8],r=S[e/8];n.visible=r.visible=s,n.position.set(t,-a*i,v/2+.2);let o=r.geometry.attributes.position;[0,8,9,17,0].forEach((t,n)=>o.setXYZ(n,y.getX(e*g+t),y.getY(e*g+t),y.getZ(e*g+t))),o.needsUpdate=!0,r.frustumCulled=!1}}y.needsUpdate=ne.needsUpdate=!0,ee.computeBoundingSphere(),C.geometry.attributes.position.needsUpdate=!0,ls(C),C.frustumCulled=!1,ce.position.set(a*b,-i*er(n,d,a*b).w,v/2+.6),ce.visible=a!==1}}}var oc=Math.PI/180,sc=6,cc=class{canvas;renderer;scene=new t;camera=new a(25,1,.1,120);sphere=ds();toggle=ec();arm=ac();key=``;lost=!1;yaw=0;pitch=0;scale=1;constructor(e,t){this.canvas=e;let n=e.getContext(`webgl2`,{antialias:!0,alpha:!0});n&&(this.renderer=new v({canvas:e,context:n,alpha:!0,antialias:!0}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,t()}),e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1,this.key=``,t()})),this.camera.position.z=sc*.5/Math.tan(12.5*oc),this.scene.add(this.sphere.root,this.toggle.root,this.arm.root,new ee(0xe6efff,7831994,1.7));for(let[e,t,n,r,i]of[[-4,7,5,2.45,0xe4f4ff],[5,2,-3,3,0x98baff],[0,-4,2,.6,0xd8ccff]]){let a=new re(i,r);a.position.set(e,t,n),this.scene.add(a)}}reset(){this.pitch=this.yaw=0,this.scale=1}dispose(){let e=new Set;this.scene.traverse(t=>{(t instanceof S||t instanceof m||t instanceof n)&&(t.geometry.dispose(),e.has(t.material)||(t.material.map?.dispose(),t.material.dispose(),e.add(t.material)))}),this.renderer?.dispose()}draw(t,n,r,i){let a=this.canvas,o=a.clientWidth||1,s=a.clientHeight||1,c=o/s,l=c<1.12,{i:u,q:d}=t,{beat:f,arm:p}=u,m=f.scene,h=m===`bench`,g=m===`bit`||m===`register`,_=da.includes(m),ee=h||g||m===`arm`,v=m===`fit`||m===`overlay`,y=!g&&!_&&![`chip`,`bell`].includes(m)||m===`fit`||m===`overlay`,{root:b}=this.sphere,{root:x}=this.toggle,{root:te}=this.arm;b.visible=y,x.visible=h||g,te.visible=_;let ne=h&&l&&i,re=h?.5:v?l?.19:.237:l?.5:.263,ie=h?l?ne?.31:.32:.475:v?l?.141:.219:l?.23:.47,ae=h?l?Math.min(ne?.235:.197,.3*c):Math.min(.34,.14*c):v?l?.084:.16:l?Math.min(.158,.26*c):Math.min(.32,.174*c),oe=h?l?.23:.169:l?.5:.27,S=h?l?.783:.493:l?.262:.474,se=h?l?Math.min(.11,.165*c):Math.min(.229,.108*c):l?Math.min(.16,.27*c):Math.min(.28,.153*c),w=ee||m===`mesh`&&n<654,le=l?.5:w?.51:.285,ue=v?l?.323:.64:l?w?.3:.235:w?.47:.48,T=l?Math.min(.675,(v?.42:.9)/c):w?Math.min(.63,1.7/c):Math.min(.355,(v?.87:1.04)/c),E=Math.min(T,(l?.4:.74)/((.26+Math.abs(t.beam.tip)*u.zoom/p.L)*c)),de=C((n-f.at)/1.35),et=r?1:de*de*(3-2*de),tt=m===`phase`&&f.at===320||m===`sign`&&f.at===730?1+(f.camera-1)*(et-1):1,nt=h&&!r&&u.bit===+(n>=4&&n<8)?Math.max(ce(n,3.6,4.32)*+(n<8),0):u.bit,D=d.vector,rt=!!this.renderer&&!this.lost,it=[o,s,m,D.join(),nt,tt,_?JSON.stringify([p,u.zoom,u.probe,u.elements,u.wire,w,u.progress===185]):``,this.yaw,this.pitch,this.scale,ne,rt].join(`/`);if(this.key!==it){this.key=it;let e=this.camera.position.z;if(this.camera.aspect=c,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.camera.zoom=tt,this.camera.updateProjectionMatrix(),this.renderer&&rt){let e=Math.min(window.devicePixelRatio,1.7,Math.sqrt(31e5/(o*s)));(a.width!==Math.floor(o*e)||a.height!==Math.floor(s*e))&&(this.renderer.setPixelRatio(e),this.renderer.setSize(o,s,!1))}let n=(t,n,r,i,a,o)=>{t.position.set((n-.5)*sc*c,(.5-r)*sc,0),t.scale.setScalar(i*sc*this.scale),t.rotation.set(a+this.pitch+Math.atan(t.position.y/e),o+this.yaw-Math.atan(t.position.x/e),0,`YXZ`)};y&&(n(b,re,ie,ae,0,0),this.sphere.update(D)),x.visible&&(n(x,oe,S,se,-.59,-.22),this.toggle.update(nt)),_&&(n(te,le,ue,E*c/p.L,.29,-.18),this.arm.update(t)),rt?this.renderer.render(this.scene,this.camera):this.scene.updateMatrixWorld()}let at=(t,n,r,i)=>{let a=new e(n,r,i).applyMatrix4(t.matrixWorld).project(this.camera);return{x:(a.x+1)*.5,y:(1-a.y)*.5}},ot=(e,t,n)=>at(this.sphere.map,e,t,n),st=(e,t,n=p.b/2)=>at(this.arm.group,e,t,n);return{w:o,h:s,aspect:c,hasGL:rt,small:l,s:m,bench:h,arm:_,shownSphere:y,bit:g,trip:ne,x:re,y:ie,r:ae,sx:oe,sy:S,sr:se,span:E,ax:le,ay:ue,widePart:w,vec:D,point:ot,locate:st,curve:e=>Array.from({length:41},(t,n)=>{let r=n*p.L/40,i=st(r,-u.zoom*er(p,e,r).w);return(n?`L`:`M`)+(i.x*o).toFixed(2)+` `+(i.y*s).toFixed(2)}).join(` `)}}},lc={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},uc=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=uc(e);r.appendChild(t)}),r},dc=(e,t={})=>uc([`svg`,{...lc,...t},e]),el={Play:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],Pause:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],SkipBack:[[`path`,{d:`M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z`}],[`path`,{d:`M3 20V4`}]],SkipForward:[[`path`,{d:`M21 4v16`}],[`path`,{d:`M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`}]],RotateCcw:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],RotateCw:[[`path`,{d:`M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}]],Repeat:[[`path`,{d:`m17 2 4 4-4 4`}],[`path`,{d:`M3 11v-1a4 4 0 0 1 4-4h14`}],[`path`,{d:`m7 22-4-4 4-4`}],[`path`,{d:`M21 13v1a4 4 0 0 1-4 4H3`}]],Volume2:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],VolumeX:[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],Maximize:[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],Minimize:[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],Keyboard:[[`path`,{d:`M10 8h.01`}],[`path`,{d:`M12 12h.01`}],[`path`,{d:`M14 8h.01`}],[`path`,{d:`M16 12h.01`}],[`path`,{d:`M18 8h.01`}],[`path`,{d:`M6 8h.01`}],[`path`,{d:`M7 16h10`}],[`path`,{d:`M8 12h.01`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`}]],Compass:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`}]],List:[[`path`,{d:`M3 5h.01`}],[`path`,{d:`M3 12h.01`}],[`path`,{d:`M3 19h.01`}],[`path`,{d:`M8 5h13`}],[`path`,{d:`M8 12h13`}],[`path`,{d:`M8 19h13`}]],BookOpen:[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],CodeXml:[[`path`,{d:`m18 16 4-4-4-4`}],[`path`,{d:`m6 8-4 4 4 4`}],[`path`,{d:`m14.5 4-5 16`}]],Sigma:[[`path`,{d:`M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2`}]],Captions:[[`rect`,{width:`18`,height:`14`,x:`3`,y:`5`,rx:`2`,ry:`2`}],[`path`,{d:`M7 15h4m4 0h2M7 11h2m4 0h4`}]],ChevronRight:[[`path`,{d:`m9 18 6-6-6-6`}]],ChevronLeft:[[`path`,{d:`m15 18-6-6 6-6`}]],Search:[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],X:[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Settings2:[[`path`,{d:`M14 17H5`}],[`path`,{d:`M19 7h-9`}],[`circle`,{cx:`17`,cy:`17`,r:`3`}],[`circle`,{cx:`7`,cy:`7`,r:`3`}]],Rotate3d:[[`path`,{d:`m15.194 13.707 3.814 1.86-1.86 3.814`}],[`path`,{d:`M16.472 7.528A5 10 0 1 0 13 21.798`}],[`path`,{d:`M21.798 11A10 5 0 1 0 19 15.57`}]],Undo2:[[`path`,{d:`M9 14 4 9l5-5`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11`}]],Download:[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],ArrowRight:[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],ChevronsRight:[[`path`,{d:`m6 17 5-5-5-5`}],[`path`,{d:`m13 17 5-5-5-5`}]],GraduationCap:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],FlaskConical:[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`}],[`path`,{d:`M6.453 15h11.094`}],[`path`,{d:`M8.5 2h7`}]]},P=e=>dc(el[e],{width:19,height:19,"stroke-width":1.75,"aria-hidden":`true`}).outerHTML,F=e=>document.querySelector(e),tl=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`),I=(e,t,n,r=``)=>`<button type="button" data-do="${e}" aria-label="${t}" title="${t}" ${r}>${n}</button>`,L=(e,t=2)=>Math.abs(e)<.5*10**-t?0 .toFixed(t):e.toFixed(t),nl=e=>+(e*100).toFixed(1)+`%`,rl=e=>`<div class="equation">${se.renderToString(e,{throwOnError:!1,displayMode:!0})}</div>`,R=(e,t,n,r=``,i)=>`<div class="place ${r}" style="left:${100*e}%;top:${100*t}%;${i?`width:`+i*100+`%`:``}">${n}</div>`,il=(e,t,n,r)=>`<svg class="chart" viewBox="0 0 ${e} ${t}" role="img" aria-label="${r}">${n}</svg>`,z=(e,t,n,r,i=`currentColor`,a=``,o=1)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="${i}" stroke-width="${o}" stroke-dasharray="${a}"/>`,B=(e,t,n,r=`currentColor`,i=`middle`,a=13)=>`<text x="${e}" y="${t}" text-anchor="${i}" fill="${r}" font-size="${a}">${n}</text>`,V=`#b49aff`,H=`#5de3d1`,al=`#ff897a`,ol=`#ffcb87`,sl=(e,t=V)=>`<span class="track"><i style="width:${nl(e)};background:${t}"></i></span>`,cl={};for(let[e,t]of Object.entries({"math/beam":`export interface Arm {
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
`).length+1;cl[n[1]]={name:`src/`+e+`.ts · `+r,body:n[2].trimEnd()}}var ll=e=>tl(e).replace(/(\/\/[^\n]*)|\b(const|for|of|new|let|return|export|function|if|while|else|null|number|boolean)\b|(\b\d+\b)/g,(e,t,n,r)=>t?`<em>`+t+`</em>`:n?`<b>`+n+`</b>`:`<i>`+r+`</i>`);function ul(e,t,n,r,i,a=``,o=2.6){return Math.hypot(n-e,r-t)<.02?`<circle cx="${n}" cy="${r}" r="4" fill="none" stroke="${i}" stroke-width="2"/>`:z(e,t,n,r,i,a,o)+`<path transform="translate(${n} ${r}) rotate(${Math.atan2(r-t,n-e)*180/j})" d="M0 0L-9 4L-9 -4Z" fill="${i}"/>`}function dl(e,t){let{first:n,second:r,sum:i}=oi(e,t),a=t?H:V;function o([e,t],n,r=!1){let i=``;for(let n=0;n<=148;n++){let r=n/148,a=r*286,o=34-26*(e*Math.sin(4*j*r)+t*Math.cos(4*j*r));i+=(n?`L`:`M`)+a.toFixed(1)+` `+o.toFixed(1)}return`<path d="${i}" stroke="${n}" stroke-width="${r?1.4:2.5}" opacity="${r?.76:1}" fill="none" ${r?`stroke-dasharray="4 4"`:``}/>`}let s=Math.hypot(...i)**2,c=s>.500001?`Constructive`:s<.499999?`Destructive`:`Balanced`;return`<div class="wave" style="color:${a}"><div class="between"><span><b>${t?`−`:`+`}</b> ${c}</span><strong>${nl(s)}</strong></div>
 ${il(286,68,z(0,34,286,34,`#506087`,`3 5`)+o(n,`#ccd4ff`,!0)+o(r,a,!0)+o(i,a)+ul(4,62,4+n[0]*80,62-n[1]*80,`#cbd2ed`,``,1.5)+ul(4+n[0]*80,62-n[1]*80,4+i[0]*80,62-i[1]*80,a,`3 1`,1.5),c+` amplitudes`)}
 <div class="meter"><span>${t}</span>${sl(s,a)}</div></div>`}function eu(e,t,n){let{first:r,second:i,sum:a}=oi(e,t),o=t?H:V,s=Math.hypot(...a)**2,c=118+r[0]*93,l=66-r[1]*93,u=118+a[0]*93,d=66-a[1]*93,f=s>.50001?`Constructive`:s<.49999?`Destructive`:`Balanced`;return il(350,138,z(9,66,229,66,`#414e6e`)+z(118,4,118,130,`#414e6e`)+`<circle cx="118" cy="66" r="48" fill="none" stroke="#334165" stroke-dasharray="2 4"/>`+ul(118,66,c,l,`#eef1ff`)+(n>0?ul(c,l,u,d,o,`5 2`):``)+(n>1?ul(118,75,u,d+9,al,``,3):``)+B(245,44,`Output `+t,o,`start`,14)+B(245,68,t?`a − b`:`a + b`,`#ccd3e6`,`start`,17)+(n>2?B(245,95,nl(s),`white`,`start`,21)+B(245,116,f,o,`start`,13):``),`Output `+t+` contributions `+r.map(e=>L(e))+` and `+i.map(e=>L(e))+` · `+nl(s))}var tu=(e,t)=>`<div class="circuit"><span>|0⟩</span>`+e.map((e,n)=>`<b class="${n<t?`lit`:``}">${e}</b>`).join(``)+`</div>`;function nu(e,t,n,r,i){let a=ii(e),o=ui(()=>e.map(e=>e.slice()),t,n,r);return`<div class="hist"><h3>${i}</h3>${a.map((e,n)=>`<div class="meter"><span>${a.length===4?ua(n):n}</span>${sl(t?o[n]/t:0,n%2?H:V)}<b>${o[n]}</b><small>${nl(e)}</small></div>`).join(``)}</div>`}function ru(e,t,n){let{q:r,i}=e,{s:a,small:o,x:s,y:c,r:l,sx:u,sy:d,sr:f,aspect:p}=t,m=t.bench,h=(e,t=``)=>R(o?.5:.745,o?.726:.492,e,`instrument `+t,o?.9:.424),g=``;if(t.shownSphere){let{point:e}=t,u=e(0,1,0),d=e(0,-1,0);t.hasGL||(g+=R(s,c,il(220,220,`<circle cx="110" cy="110" r="98" stroke="#7da0fe" fill="#171e41"/><ellipse cx="110" cy="110" rx="98" ry="26" stroke="#899bd7" fill="none"/>`+z(110,4,110,216,`#8690ac`)+ul(110,110,110+t.vec[0]*85-t.vec[1]*35,110-t.vec[2]*90-t.vec[1]*20,al),`Bloch sphere`),``,2.2*l/p));let f=e=>n>=100&&n<160?String(e):`|`+e+`⟩`;if(g+=R(u.x,u.y-.16*l,f(0),`pole`)+R(d.x,d.y+.21*l,f(1),`pole`),!o&&!t.arm){let r=e(1.28,0,0),i=e(0,0,1.28);if((m||n>=160)&&(g+=R(r.x,r.y,`x`,`axis`)+R(i.x,i.y,`−y`,`axis`)),m||n>=185&&n<225&&Math.abs(t.vec[2])<.94){let n=e(t.vec[0]*1.18,t.vec[2]*1.18,-t.vec[1]*1.18);g+=R(n.x,n.y,`|ψ⟩`,`ket`)}}!m&&!t.arm&&(g+=R(s,c+l*1.45,r.state.length>1?`Mixed · center`:i.once?`Measured · `+r.outcome:i.circuit.length?`Gates · `+i.circuit.join(` → `):i.final?`After H`:a===`compare`&&n>=225?i.mode===`minus`?`Minus state`:`Plus state`:`Prepared state`,`tag`))}if(m||t.bit){t.hasGL||(g+=R(u,d,`0 <b>`+(i.bit?`◯ ●`:`● ◯`)+`</b> 1`,`fallback-switch`));let e=R(u,d-f*.94,`<span class="status ${i.bit?`on`:``}"><i></i>${i.bit?`ON`:`OFF`} · ${i.bit}</span>`,``);if(g+=e,m){let e=ai(0).before[0];g+=R(o?.773:.828,o?.788:.473,dl(e,0)+dl(e,1),`waves`,o?.391:.222);for(let[e,t]of[[u,`Classical bit`],[s,`Qubit`],[o?.773:.828,`Interference`]])g+=R(e,o?e===s?c+l*1.48:.972:.937,t,`object-label`);return g}return g+h(a===`register`?`<h3>Two-bit register</h3><div class="register">${[0,1,2,3].map(e=>`<b class="${e===i.reg?`lit`:``}">${n>=90&&i.reg===e?`??`:ua(e)}</b>`).join(``)}</div><p>${n>=90?`Hidden, still definite`:`One stored pattern`}</p>`:`<h3>Boolean value</h3><div class="hero-number">${i.bit?`True`:`False`}</div><p>${n>=59?`NOT (`+(1-i.bit)+`) = `:``}${i.bit} · Light ${i.bit?`on`:`off`}</p>`)}if(a===`sphere`){let e=n>=133&&n<142,t=n<160?``:n<185?String.raw`|0⟩=\binom10\quad |1⟩=\binom01`:n<203?String.raw`|\psi⟩=\alpha|0⟩+\beta|1⟩`:String.raw`P(0)=|\alpha|^2=\cos^2(\theta/2)`;return g+h(`<h3>${e?`One measurement`:n<160?`Prepare a qubit`:n<185?`Two basis columns`:`The state column`}</h3>${t?rl(t):``}
   <p>${e&&i.once?`Readout → `+r.outcome:`θ = `+L(i.theta*180/j,0)+`° · `+(Math.abs(Math.sin(i.theta))<1e-6?`At a pole`:`φ = `+L(i.phi*180/j,0)+`°`)}</p>
   ${r.p.map((e,t)=>`<div class="meter">P(${t}) ${sl(e,t?H:V)} ${nl(e)}</div>`).join(``)}${n>=218?`<p>`+L(r.p[0])+` + `+L(r.p[1])+` = 1</p>`:``}`)}if(a===`chip`)return R(.5,.5,il(550,298,`<rect x="15" y="56" width="305" height="205" rx="20" stroke="#7885a8" fill="#131f3b"/><path d="M10 137 H120 V90 H145 M145 80v20 M156 80v20 M156 90 H212 V190 H170 M156 190 H120 V137 M212 137 H245 v-32 h14 v64 h15 v-64 h14 v64 h15 v-32 h30" fill="none" stroke="#92a9ff" stroke-width="5"/>`+z(155,183,171,197,al,``,3)+z(155,197,171,183,al,``,3)+B(163,235,`Josephson junction`,al)+z(368,88,518,88,V,``,4)+z(368,215,518,215,H,``,4)+B(440,74,`Excited · 1`)+B(440,239,`Ground · 0`)+(n>=151?ul(441,201,441,104,al)+B(199,34,`Readout →`,H)+B(70,117,`Pulse →`,al):B(425,151,`Energy levels`)),`Superconducting circuit schematic`),`instrument`,o?.97:.64);if(a===`compare`){let e=n<45,t=t=>{let r=e&&!i.interactive?n>=(t?25:20):i.final,a=t===2?ri():ai(j*t).before,o=e&&r&&!i.interactive?Math.floor(256*ce(n,t?25:20,t?27:22)):i.shots;return nu(r?ni(a):a,o,i.seed,t+1+(r?5:0),(e?`Run `+(t?`B`:`A`):[`Plus   |+⟩`,`Minus   |−⟩`,`Random bit`][t])+(r?`  →  H`:``))};return g+h(`<div class="between tiny">OBSERVED COUNTS<span>EXACT ODDS</span></div>${t(0)+t(1)+(e?``:t(2))}`,`histograms`)}if(a===`phase`||a===`sign`){let t=a===`sign`,o=e.beam.fit?.system,s=t&&o&&i.final&&i.mode!==`reset`?Math.sqrt(ia(o.A,o.d,i.theta).cost):null,c=i.final?!i.interactive&&n>=320&&n<337?n<324?0:n<328?1:2:3:1,l=``;if(i.once||i.circuit.length||i.mode===`reset`)l=nu(r.state,16,i.seed,90,`16 copies of current state · exact odds`)+`<p>`+(i.once?`Readout `+r.outcome:`Additional gates · `+(i.circuit.join(` → `)||`reset`))+`</p>`;else if(i.ignored)l=`<h3>Ignored Z measurement</h3><p>Incoherent mixture</p>`+nu(r.after,256,i.seed,37,`Fresh copies · 256`);else if(i.final)l=eu(r.before[0],0,c)+eu(r.before[0],1,c);else{let[e,t]=r.before[0],n=(e,t)=>il(150,160,`<circle cx="75" cy="70" r="60" fill="#151d36" stroke="#536289"/>`+z(11,70,139,70,`#445475`)+z(75,6,75,134,`#445475`)+ul(75,70,75+60*e[0],70-60*e[1],t===`α`?V:H)+B(75,154,t+` · `+nl(Math.hypot(...e)**2)),`Amplitude `+t);l=`<div class="clocks">`+n(e,`α`)+n(t,`β`)+`</div><p>Z probabilities · before H</p>`}let u=i.mode===`reset`?`Reset`:i.beat.at===737?`[2, ±3] ↔ [1, ±1]`:t?`[2, `+(i.sign===1?`+3`:`−3`)+`]ᵀ / √13`:Math.abs(Math.sin(2*Math.acos(Math.min(1,Math.hypot(...r.before[0][0])))))<1e-8||i.ignored?`No relative phase`:`φ = `+L(i.phi*180/j,0)+`°`;return g+h(`<div class="between">${tu(t?[`Rᵧ`,`H`]:[`H`,`P`,`H`],t?i.final?2:1:i.step)}<strong>${u}</strong></div>${l}
  <div class="sub">${t?i.final?`Z · 4/13 and 9/13  →  H · `+(i.sign>0?`25/26`:`1/26`)+` for 0`:`Z · 4/13 and 9/13 for either sign`:i.final&&!i.ignored?`Solid + dashed → coral sum · square its length`:i.ignored?`No cross term`:n<300?`φ = relative angle · Z odds stay fixed`:`Turn the second arrow, keeping its length`}</div>
  ${s===null?``:`<div class="sub">Relative force residual · `+L(s,4)+`</div>`}`,`paths`)}if(a===`matrix`){let e=i.step===2?String.raw`\frac1{\sqrt2}\binom11`:String.raw`\binom10`,t=i.step===2?String.raw`\binom10`:String.raw`\frac1{\sqrt2}\binom11`,a=cl.gates.body.split(`export function gate`)[1].split(`
`).slice(1,-1).join(`
`);return g+h(tu([`H`,`H`],i.step)+rl(String.raw`\frac{1}{\sqrt{2}}\begin{bmatrix}1&1\\1&-1\end{bmatrix}`+e+`=`+t)+(n>=416&&n<433?`<pre>`+ll(a)+`</pre>`:nu(r.after,16,i.seed,19,`16 fresh shots · Z`)),`matrix`)}return a===`bell`?!i.interactive&&n<472?R(.5,.47,tu([`H₁`,`CX`],n<463?0:n<467?1:2)+rl(n<463?`|00⟩`:n<467?String.raw`\tfrac1{\sqrt2}(|00⟩+|10⟩)`:String.raw`\tfrac1{\sqrt2}(|00⟩+|11⟩)`)+`<p>00 · 01 · 10 · 11</p><small>Left = first qubit &nbsp; / &nbsp; Right = second</small>`,`instrument`,o?.92:.65):R(.5,.49,`<div class="joint">${tu([`H₁`,`CX`,i.final?`H ⊗ H`:`Z`],n<463?1:3)}<span>Local states · ½ each</span></div>
  <div class="pair">${[!1,!0].map(e=>nu(si(e,i.final),i.shots,i.seed,40+ +e+(i.final?2:0),(e?`Classically correlated`:`Bell pair`)+` · `+(i.final?`X`:`Z`))).join(``)}</div>
  <p>2ⁿ amplitudes · one string per shot</p>`,`instrument joint-panel`,o?.92:.77):g}var iu=e=>e?e.n+` layers`:`None qualify`;function au(e){let{fit:t,tip:n}=e.beam;if(!t)return`<p>Zero force · fit unnecessary</p>`;let r=uo(t,e.i),i=Math.max(.01,...r.map(e=>Math.abs((e.estimate?.q[0]??n)-n))),a=r[0].estimate;return`<h3>`+e.i.finite+` shots per basis · 16 seeds</h3>`+il(350,101,z(0,50,350,50,V,`5 3`)+r.map(({estimate:e},t)=>e?`<circle cx="${9+t*22}" cy="${50-40*(e.q[0]-n)/i}" r="${t?3:5}" fill="${t?H:al}"/>`:``).join(``)+B(344,13,`+`+L(i,3)+` mm`,ol,`end`)+B(344,96,`−`+L(i,3)+` mm`,ol,`end`),`Sampled tip error around the direct prediction`)+`<p>Seed `+e.i.seed+` · `+(a?L(a.q[0],5)+` mm · residual `+a.residual.toExponential(2):`direction unresolved`)+`</p><small>Final readout after an ideal fit · dashed line = zero error</small>`}function ou(e,t,n){let{arm:r}=e.i,{points:i,nominal:a,robust:o}=e.beam.sweep,s=Math.max(r.target,...i.map(e=>e.thin))*1.09,c=e=>42+(e-20)*20,l=e=>178-149*e/s,u=t>=897||n,d=i.find(e=>Math.abs(e.h-r.h)<1e-7),f=i.map(e=>{let t=c(e.n),r=d===e;return`<g ${n?`role="button" tabindex="0" aria-label="Select `+e.n+` layers" data-layer="`+e.n+`"`:``}>
  <title>${e.n} layers · ${L(e.mass)} g · ${L(e.tip,6)} mm</title>
  <rect x="${t-9}" y="19" width="19" height="165" fill="${r?`#b8a0ff20`:`transparent`}"/>
  ${u?`<path d="M${t-4} ${l(e.thin)} l4 -4 4 4 -4 4z" fill="${ol}"/>`:``}
  <circle cx="${t}" cy="${l(e.tip)}" r="${r?5:3.4}" fill="${r?`white`:V}"/>
  ${e.n%5==0?B(t,197,L(e.mass,1)):``}</g>`}).join(``);return`<div class="chart-title"><b>● Nominal</b>`+(u?`<span>◆ `+L(r.short)+` mm thin</span>`:``)+`</div>`+il(368,224,B(10,13,`Drop (mm)`,H,`start`)+B(190,218,`Mass (g)`)+z(30,178,355,178,`#65708a`)+z(28,l(r.target),355,l(r.target),H,`4 3`)+B(25,l(r.target)+5,L(r.target),H,`end`,11)+f,`Mass versus tip drop for 20 to 35 layers`)+(d?`<div class="between"><b>${d.n} layers · ${L(r.h,1)} mm</b><span>${L(d.mass,2)} g</span></div>
 <p>${L(d.tip,6)} mm${u?` · Thin `+L(d.thin,6)+` mm`:``}</p>`:`<p>Choose a printable thickness</p>`)+`<small>Nominal · `+iu(a)+(u?` &nbsp; / &nbsp; Both · `+iu(o):``)+`</small>`}function su(e,t){let{fit:n}=e.beam;if(!n)return`Zero force · fit unnecessary`;let{i:r}=e,i=r.progress,a=n.log.slice(0,i),o=ia(n.system.A,n.system.d,r.theta),s=1,c=``,l=a.map(({cost:e},t)=>{let n=16+t*1.75;s=Math.min(s,e);let r=e=>10-4*Math.log10(Math.max(1e-28,e));return c+=(t?`L`:`M`)+n+` `+r(s),`<circle cx="${n}" cy="${r(e)}" r="1.55" fill="${V}"/>`}).join(``);return`<div class="between">`+tu([`Rᵧ`,`H`],1)+`<b>γ = `+L(r.theta,3)+` rad</b></div><p>⟨Z⟩ `+L(o.Z,4)+` &nbsp; ⟨X⟩ `+L(o.X,4)+`</p>`+(t<764?rl(`v = [`+o.v.map(e=>L(e,3)).join(`,\\ `)+`]^T`):il(354,151,l+`<path d="${c}" stroke="${H}" stroke-width="2" fill="none"/>`+B(22,145,`log₁₀ cost`,V,`start`)+B(338,145,i+` / 185 trials`,H,`end`),`Actual evaluations and best cost on log scale`)+`<small>`+(i?`Best so far · `+s.toExponential(3):`Trial cost · `+L(o.cost,5))+`</small>`)+(i===185?`<p>λ = `+L(n.lambda,5)+` mm → q = [`+n.q.map(e=>L(e,3)).join(`, `)+`]ᵀ mm</p>`:``)}function cu(e,t,n,r){let{i,beam:a}=e,{arm:o,zoom:s}=i,{s:c,locate:l,w:u,h:d,small:f,widePart:p,curve:m}=t,{fit:h,ref:g,tip:_,slope:ee}=a,v=(e,t,n=0,r=``)=>R(e.x,e.y+n,t,`annotation `+r),y=l(o.L,-_*s),b=l(0,0),x=l(o.L,0),te=l(o.L,-o.target*s),ne=l(o.s*o.L,-a.u[o.s*16]*s+o.h/2+6+(o.F?19*(.6+.4*o.F/2.5):0),0),re=t.ay-(f?.143:.25),ie=t.ay+(f?.163:.3),ae=p||c===`section`||c===`mesh`,oe=R(f?.715:Math.min(te.x+.045,.895),Math.min(.85,te.y-(f?.078:.052)),`Limit `+L(o.target)+` mm`,`annotation amber`),S=R(t.ax,t.ay+(f?.109:.209),s===1?`True scale`:`Drop ×`+s,`tag`),se=``;if(t.hasGL||(se+=`<path d="`+m(a.u)+`" stroke="`+V+`" stroke-width="12" fill="none"/>`+z(b.x*u,b.y*d,x.x*u,x.y*d,`white`,`5 4`)+z((te.x-.14)*u,te.y*d,(te.x+.035)*u,te.y*d,ol,`3 3`,2)),(p||!f&&[`section`,`mesh`].includes(c))&&(S+=R(ne.x,Math.max(.038,ne.y-.04),L(o.F)+` N ↓`,`annotation coral`),f||(S+=v(b,`Fixed`,.147)+v(l(o.L*.34,o.h/2,-o.b/2),L(o.b,0)+` × `+L(o.h,2)+` mm`,-.057)),ae)){let e=ie*d;se+=z(b.x*u,e,x.x*u,e,`#8490ad`)+z(b.x*u,e-5,b.x*u,e+5)+z(x.x*u,e-5,x.x*u,e+5),S+=R((b.x+x.x)/2,ie,o.L+` mm`,`annotation dim`)}if(p?(S+=oe+R(Math.min(.9,y.x),Math.min(.94,y.y+.094),`↓ `+L(_,3)+` mm`,`annotation bright`),se+=z((y.x+.02)*u,x.y*d,(y.x+.02)*u,y.y*d,`white`,``,1.6),f||(S+=R(.48,.065,`−`+L(g.peak,2)+` &nbsp; <span class="stress-scale"></span> &nbsp; +`+L(g.peak,2)+` MPa`,`tag`))):c!==`fit`&&c!==`overlay`&&(S+=R(t.ax,re,`F `+L(o.F)+` N &nbsp; / &nbsp; h `+L(o.h)+` mm`,`tag`)),i.probe!==1&&(S+=v(l(i.probe*o.L,-s*er(o,a.u,i.probe*o.L).w),`x `+L(i.probe*o.L,1),.065)),S+=R(.5,.5,il(u,d,se,`Beam dimensions and clearance`),`beam-lines`,1),p)return f&&(S+=R(.5,.705,`<h3>`+L(o.L,0)+` × `+L(o.b,0)+` × `+L(o.h)+` mm</h3><p>Tip drop `+L(_,4)+` mm</p><small>−`+L(g.peak)+` <span class="stress-scale"></span> +`+L(g.peak)+` MPa</small>`,`instrument`,.9)),n>=542&&n<560&&(S+=R(.5,.91,L(o.h/.2,0)+` layers × 0.20 mm · `+(_<=o.target?`Within target`:`Above target`),`tag`)),S;let C=(e,t=``)=>R(f?.5:.754,f?.726:.502,e,`instrument eng `+t,f?.91:.424);if(c===`section`){let e=o.b*7,t=o.h*16;return S+C(`<h3>Section at the clamp</h3>`+il(356,182,`<defs><linearGradient id="stress" x2="0" y2="1"><stop stop-color="#ff816d"/><stop offset=".5" stop-color="#9faacc"/><stop offset="1" stop-color="#609aff"/></linearGradient></defs><rect x="${97-e/2}" y="${90-t/2}" width="${e}" height="${t}" fill="url(#stress)"/>`+z(0,90,193,90,`white`,`4 3`)+B(202,95,`Neutral · 0`,H,`start`)+B(202,48,`Tension +`+L(g.peak),al,`start`)+B(202,139,`Compression −`+L(g.peak),`#8ebaff`,`start`)+B(100,172,L(o.b,1)+` × `+L(o.h,1)+` mm`)+B(265,171,`Stress (MPa)`),`Signed through-thickness bending stress`)+rl(`I=bh^3/12=`+L(g.I,2)+`\\,\\mathrm{mm}^4`)+`<p>Tip drop · `+L(_,4)+` mm</p>`)}if(c===`mesh`){let e=cn(o.L/8);return S+C(n<664?`<h3>Element 3 · four end values</h3><p>w₁ &nbsp; ϑ₁ &nbsp; w₂ &nbsp; ϑ₂</p>`+rl(`\\frac{EI}{ℓ^3}\\begin{bmatrix}`+e.map(e=>e.join(`&`)).join(`\\\\`)+`\\end{bmatrix}`):n<684?`<h3>Global stiffness · K</h3>`+il(352,176,Array.from({length:18},(e,t)=>Array.from({length:18},(e,r)=>Math.abs((t>>1)-(r>>1))<=1?`<rect x="${t*9+8}" y="${r*9+6}" width="7" height="7" fill="${t<2||r<2?al:t>=16||r>=16?H:V}" opacity="${n>=674&&(t<2||r<2)?.14:1}"/>`:``).join(``)).join(``)+B(182,52,`Root · fixed`,al,`start`)+B(182,88,`Interior · 14`,V,`start`)+B(182,124,`Tip · 2`,H,`start`),`Assembly block pattern`)+`<p>`+(n<674?`18 × 18 · shared rows`:`16 × 16 · Ku = f`)+`</p>`:`<h3>Eliminate the interior</h3>`+rl(`16\\longrightarrow 2 \\qquad A q = d`)+`<p class="coral">Drop w = `+L(_,4)+` mm</p><p class="teal">Span × slope = `+L(o.L*ee,4)+` mm</p>`)}if((c===`fit`||c===`overlay`)&&!f&&h&&(S+=R(.405,.22,`<div class="coral">w</div><div class="teal">Lϑ</div>`+(c===`overlay`?`<br>γ `+L(h.best.angle,3)+` rad`:``),`tag`)),c===`fit`)return S+C(su(e,n));if(c===`overlay`)return S+C(n>=832?au(e):`<h3>Direct and hybrid</h3><p>Solid &nbsp; ${L(_,7)} mm</p><p class="teal">Dashed &nbsp; ${L(h?.q[0]??0,7)} mm</p>
 <small>Difference ${a.difference.toExponential(2)} mm<br>Residual ${h?.residual.toExponential(2)??`—`} · ${h?.evaluations??0} circuits</small>
 <p>Browser simulation · classical solve preferred</p>`);if(c===`end`){let e=a.sweep.robust;return S+C(`<div class="tiny">LIGHTEST PASS · BOTH CASES</div><div class="hero-number">${iu(e)}</div>
  ${e?`<p>${L(e.h,1)} mm · ${L(e.mass,1)} g · ${L(o.F)} N</p>
  <p>At ${L(e.h-o.short,1)} mm → ${L(e.thin,4)} mm ≤ ${L(o.target)} mm</p>`:``}
  <small>Linear Euler–Bernoulli beam · one shortfall scenario<br>Conventional computer · classical solve preferred<br>Test the printed part. No load rating.</small>`,`result`)}return S+C(ou(e,n,r),`sweep`)}function lu(e){let{arm:t,probe:n}=e.i,r=t.L*n,i=er(t,e.beam.u,r);return`x `+L(r,2)+` mm · w `+L(i.w,4)+` mm · slope `+L(i.slope,5)+` rad · top `+L(sn(t,r,t.h/2),3)+` MPa`}var uu={tab:`Chapters`,a:`phase`,b:`measurement`,zoom:1,query:``},du=(e,t,n=``,r)=>`<button class="row" data-time="${e}" data-concept="${n}" ${r?`data-end="`+r+`"`:``}><time>${w(e)}</time><span>${t}</span>${P(`ChevronRight`)}</button>`;function ed(e){let t=ct(e);return e.trim()?t.map(e=>du(e.at,`<b>`+e.title+`</b><br>`+e.text,e.id)).join(``)||`<p>No matches. Try “phase” or “tip”.</p>`:de.map((e,t)=>du(e.at,e.text,``,de[t+1]?.at??960)).join(``)}function td(e){return rt.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${t.name}</option>`).join(``)}function nd(e){let{a:t,b:n,zoom:r}=uu,i=it(t),a=it(n),o=ot(i.spans,a.spans),s=([e,t])=>`left:${e/9.6}%;width:${(t-e)/9.6}%`,c=nt.map((e,t)=>{let n=rt.filter(e=>e.lane===t);return`<div class="lane" style="height:${n.length*13+8}px"><span>${e}</span>${n.map((e,t)=>e.spans.map(n=>`<button title="${e.name} · ${w(n[0])}–${w(n[1])}" aria-label="${e.name} at ${w(n[0])}" class="${e===i?`selected-a`:e===a?`selected-b`:``}" data-time="${n[0]}" data-concept="${e.id}" style="${s(n)};top:${t*13+4}px"></button>`).join(``)).join(``)}</div>`}).join(``),l=`<div class="lanes"><div style="width:${r*100}%"><div class="ruler">${Array.from({length:9},(e,t)=>`<span>`+t*2+`m</span>`).join(``)}</div><div class="bars">${c}
 ${o.map(e=>`<div class="shared" style="${s(e)}"></div>`).join(``)}<i id="now" style="left:${e/9.6}%"></i></div>
 <input type="range" aria-label="Overlap time" id="over-time" max="960" value="${e}"></div></div>`;return`<div class="between"><select aria-label="First concept" id="concept-a">${td(t)}</select><select aria-label="Second concept" id="concept-b">${td(n)}</select></div>
 <div class="between"><div class="tiny">LESSON TIME</div><label>Zoom <select id="zoom" aria-label="Zoom time lanes">${[1,2,4,8].map(e=>`<option value="${e}" ${r===e?`selected`:``}>${e}×</option>`).join(``)}</select></label></div>
 ${l}<p id="active"></p><h3>Shared moments</h3>
 ${o.map(([e,t])=>du(e,`Until `+w(t)+` · `+et(e).text,``,t)).join(``)||`<p>No overlap</p>`}
 ${[i,a].map(e=>`<h3>${e.name}</h3><p>${e.definition}</p>${e.spans.map(([t,n],r)=>du(t,(r?`Used again at `:`First explained at `)+w(t)+` – `+w(n),e.id,n)).join(``)}
 <h4>Prerequisites</h4>${e.needs.map(e=>{let t=it(e);return du(t.spans[0][0],t.name,e)}).join(``)||`None`}`).join(``)}
 <details><summary>All lanes as a list</summary>${nt.map((e,t)=>`<h3>`+e+`</h3>`+rt.filter(e=>e.lane===t).map(e=>e.spans.map(([t,n])=>du(t,e.name+` until `+w(n),e.id,n)).join(``)).join(``)).join(``)}</details>`}function rd(e){let{tab:t,query:n}=uu;return`<nav class="tabs">`+[`Chapters`,`Search`,`Overlap`].map(e=>I(e,e,e,`aria-pressed="`+(e===t)+`"`)).join(``)+`</nav>`+(t===`Chapters`?`<div class="between">`+I(`restart`,`Restart film`,P(`RotateCcw`)+` Restart`)+I(`undo`,`Return to previous position`,P(`Undo2`)+` Go back`)+`</div>`+E.map((e,t)=>du(e.start,e.title,``,E[t+1]?.start??960)).join(``):t===`Search`?`<input type="search" placeholder="Search chapters, equations, transcript…" aria-label="Search lesson" value="${tl(n)}"><h3 id="results-title">${n?`Results`:`Transcript`}</h3><div id="results">${ed(n)}</div>`:nd(e))}function id(e,t){e.querySelectorAll(`[data-end]`).forEach(e=>e.classList.toggle(`current`,t>=+e.dataset.time&&t<+e.dataset.end||t===960&&+e.dataset.time===E[tt(t)].start));let n=e.querySelector(`#now`);if(n){n.style.left=t/9.6+`%`;let r=e.querySelector(`#over-time`);r.value=String(t),e.querySelector(`#active`).textContent=w(t)+` · `+(rt.filter(e=>at(e.id,t)).map(e=>e.name).join(`, `)||`Transition`)}}function ad(e,t,n){let r=e*Math.PI/180,i=()=>ai(r).after,a=ii(i()),o=ui(i,t,n,301),s=o[1]/t;return{exact:a,counts:o,leakage:s,adjust:s>.01}}function od(e,t,n){function r(r){let i=()=>si(e,r),a=ui(i,t,n,r?303:302);return{exact:ii(i()),counts:a,mismatches:a[1]+a[2]}}return{zz:r(!1),xx:r(!0)}}function sd(e,t,n){let r=dn(ln(e))[16],i=sa(e);if(!i)return null;let{x:a,z:o,estimate:s}=ca(i,t,n),c=s?Math.abs(s.q[0]-r):null;return{x:a,z:o,directTip:r,ideal:i.q[0],estimate:s,difference:c}}var cd={alignment:{name:`Align a photon analyzer`,at:345,question:`Can you keep port 1 at or below 1% of all clicks? Use a known input and change the phase error.`,note:`A training threshold. Loss, dark counts and imperfect optics would need independent checks. One count cannot distinguish opposite phase errors.`},sourceCheck:{name:`Test a photon-pair source`,at:490,question:`Two sources always agree in Z. Can a second test distinguish a Bell source from paired random bits?`,note:`This diagnostic distinguishes two specified ideal models. It does not certify a real source. A physical pair test needs two analysis channels.`},audit:{name:`Check a sensor-arm estimate`,at:842,question:`Can the sampled readout reproduce a 5 mm arm’s predicted drop within 0.05 mm? Move the 2.50 N load and change the shot budget.`,note:`The trial fit is ideal. Only the final X and Z readings are sampled. The classical solve is cheaper here. The 0.05 mm check is for this exercise.`},printPlan:{name:`Plan a print allowance`,at:906,question:`How many extra layers cover a thickness shortfall? Minimize mass and keep the drop at or below 1.20 mm for the 2.50 N tip load.`,note:`Classical sweep of 20–35 layers at 0.20 mm. One shortfall is a scenario, not a reliability bound. Check a matching print under load.`}};function ld(e){return e===`bell`?`sourceCheck`:[`sweep`,`shape`,`reference`].includes(e)?`printPlan`:[`assemble`,`condense`,`solve`,`cost`,`sample`,`recover`,`read`].includes(e)?`audit`:`alignment`}var U={name:`alignment`,degrees:30,mixture:1,position:1,shortfall:.1,shots:512,seed:42},ud=(e,t,n,r,i)=>`<label>${t}<select data-param="${e}">${r.map((e,t)=>`<option value="${e}" ${e===n?`selected`:``}>${i?.[t]??e}</option>`).join(``)}</select></label>`;function dd(){let{name:e,degrees:t,mixture:n,position:r,shortfall:i,shots:a,seed:o}=U,s=cd[e],c=cl[e],l=``,u=``,d=``;if(e===`alignment`){l=ud(`degrees`,`Phase error (°)`,t,[0,5,10,20,30,45,90,180]);let e=ad(t,a,o);u=`Port 1 · ${e.counts[1]} / ${a} clicks${sl(e.leakage,H)}Observed ${nl(e.leakage)} · ideal ${nl(e.exact[1])}`,d=e.adjust?`Realign the phase. Too many photons reached the nominally dark port.`:`Within the test threshold for this batch. Try a new seed near the cutoff.`}else if(e===`sourceCheck`){l=ud(`mixture`,`Source`,n,[0,1],[`Bell pair`,`Random matched bits`]);let e=od(!!n,a,o);u=`Mismatches · 01 or 10<br>Z on both · ${e.zz.mismatches} / ${a}${sl(e.zz.mismatches/a)}X on both · ${e.xx.mismatches} / ${a}${sl(e.xx.mismatches/a,H)}`,d=e.xx.mismatches?`A mismatch rules out the ideal Bell source in this test. H on each qubit exposed the difference.`:`No mismatches in either basis. Consistent with the target Bell pair.`}else if(e===`audit`){l=ud(`position`,`Load from clamp (mm)`,r,[.25,.5,.75,1],[`25`,`50`,`75`,`100`]);let e=sd({...lt,s:r},a,o);u=`Direct · ${L(e.directTip,5)} mm<br>Ideal hybrid · ${L(e.ideal,5)} mm<br>Sampled · ${e.estimate?L(e.estimate.q[0],5)+` mm`:`unresolved`}<br>Absolute error · ${e.difference===null?`—`:L(e.difference,5)+` mm`}`,d=e.difference===null?`Both contrasts vanished. Repeat the measurement.`:e.difference>.05?`Outside the check limit. Inspect shot noise before relying on the estimate.`:`Within 0.05 mm in this run. Repeat to see whether the agreement holds.`}else{l=ud(`shortfall`,`Shortfall (mm)`,i,[0,.05,.1,.2,.5,1,1.2]);let{nominal:e,robust:t,extraLayers:n}=function(e){let{nominal:t,robust:n}=tr({...lt,short:e});return{nominal:t,robust:n,extraLayers:n&&t?n.n-t.n:null}}(i);u=`Nominal · ${e?.n} layers<br>Both cases · ${t?t.n+` layers · `+L(t.mass,1)+` g<br>Thin drop · `+L(t.thin,6)+` mm`:`none in range`}`,d=t?n?`Add `+n+` extra layer`+(n===1?``:`s`)+` for this shortfall.`:`The nominal choice covers both cases.`:`No candidate meets both checks. Revisit the span or improve thickness control.`}return`<section class="case">
 <div class="between">${I(`code`,`Back to live code`,P(`ChevronLeft`)+` Live code`)}<small>Simulated example</small></div>
 <label>Use case<select id="case-select">${Object.entries(cd).map(([t,n])=>`<option value="`+t+`" `+(e===t?`selected`:``)+`>`+n.name+`</option>`).join(``)}</select></label>
 <p>${s.question}</p><div class="case-inputs">${l}${e===`printPlan`?``:ud(`shots`,`Shots per setting`,a,[64,512,4096])}</div>
 ${e===`printPlan`?``:`<div class="between"><small>Seed `+o+`</small>`+I(`case-seed`,`New example seed`,P(`RotateCw`)+` New seed`)+`</div>`}
 <div class="case-output" role="status">${u}<p>${d}</p></div>
 <small>${s.note}</small><p>${I(`case-film`,`See in film`,P(`Play`)+` See in film · `+w(s.at))}</p>
  ${e===`sourceCheck`?`<p>A pair needs two channels. Practice one analyzer in the lab.</p>`:``}
 ${I(`case-lab`,`Open in photon lab`,P(`FlaskConical`)+` Open in photon lab`,`class="return"`)}
 <h3>Running TypeScript</h3><small>${c.name}</small><pre><code>${ll(c.body)}</code></pre></section>`}var W=(e,...t)=>rl(String.raw(e,...t)),ef=(e,t=4)=>`[`+e.map(e=>L(e,t)).join(`, `)+`]`;function tf(e){let{beam:t,i:n,q:r}=e,{arm:i,beat:a}=n,{ref:o,fit:s,tip:c,slope:l}=t,u=a.math,d=e=>`<h3>`+e+`</h3>`;if(u===`bit`)return d(`Definite values`)+W`\mathrm{NOT}(b)=1-b=${1-n.bit}`+W`1-(1-${n.bit})=${n.bit}`+`<p>For n bits there are 2ⁿ possible patterns, one stored at a time.</p>`;if(u===`bell`)return d(`Joint states · first bit on the left`)+W`|00⟩\xrightarrow{H\otimes I}\tfrac{|00⟩+|10⟩}{\sqrt2}`+W`\xrightarrow{\mathrm{CNOT}}\tfrac{|00⟩+|11⟩}{\sqrt2}`+`<p>The controlled X acts on the right bit when the left is one. I is the identity. Each local state is a 50/50 mixture, at the sphere center.</p>`+W`(H\otimes H)|\Phi^+⟩=|\Phi^+⟩`+`<p>Apply H to both before Z readout for the X basis. A classical mixture averages probabilities after each alternative evolves separately.</p><p>00, 01, 10, 11 → `+ef(r.p)+`</p>`;let f=d(`H · Hadamard`)+W`H=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix},\quad H^2=I`+W`H\binom10=\frac1{\sqrt2}\binom11`+W`H\binom{\alpha}{\beta}=\tfrac1{\sqrt2}\binom{\alpha+\beta}{\alpha-\beta}`+`<p>Applying H before Z measurement reads the X basis. X exchanges slots, Z reverses the second sign. These ideal gates preserve length and have inverses.</p>`,p=d(`Add amplitudes, then square`)+W`P(\phi)=\mathrm{diag}(1,e^{i\phi})`+W`HP(\phi)H|0⟩=\tfrac12\binom{1+e^{i\phi}}{1-e^{i\phi}}`+W`P(0)=\cos^2(\phi/2),\ P(1)=\sin^2(\phi/2)`+`<p>For the coherent two-path experiment at φ = `+L(n.phi,3)+` rad, P(0) = `+L(Math.cos(n.phi/2)**2,5)+`. An ignored intermediate Z measurement gives a mixture with P(0) = ½, independent of φ.</p>`,m=d(`Two basis columns`)+W`|0⟩=\binom10,\quad |1⟩=\binom01`+W`|\psi⟩=\alpha|0⟩+\beta|1⟩=\binom{\alpha}{\beta}`+W`P(0)=|\alpha|^2,\quad P(1)=|\beta|^2`+W`|\alpha|^2+|\beta|^2=1`+`<p>The Born rule uses squared magnitudes. The two complex components contain more than the two probabilities. With a common phase removed, use polar angle θ and relative phase φ.</p>`+W`\alpha=\cos(\theta/2),\ \beta=e^{i\phi}\sin(\theta/2)`+`<p>i is the square root of −1. Euler’s formula gives a unit arrow with real coordinate cos φ and imaginary coordinate sin φ. Phase is undefined at either pole.</p>`+W`x+iy=2\overline\alpha\beta,\ z=|\alpha|^2-|\beta|^2`+`<p>The bar means complex conjugate, reversing the imaginary part. A mixture averages the coordinates. The Bloch arrow now has coordinates `+ef(r.vector)+`.</p>`;if(!da.includes(a.scene)&&a.scene!==`sign`)return`<p>Live probabilities · `+ef(r.p)+`</p>`+(u===`phase`?p+f+m:u===`gates`?f+m:u===`measure`?d(`What survives a measurement?`)+`<p>Project onto the observed basis state. Read it again in that basis and the result repeats. For statistics rebuild the original preparation on every shot. Plus, minus and a random pole have identical Z probabilities. After H their zero probabilities are 1, 0 and ½.</p>`+m:m+p);let h=d(`Small-deflection beam`)+`<p>Downward w is positive. Length L, width b, vertical thickness h and force position a use mm. E is the effective Young’s modulus. The force F acts downward.</p>`+W`a=sL=${i.s}\cdot${i.L}=${i.s*i.L}`+W`I=\frac{bh^3}{12}=\frac{${i.b}\cdot${L(i.h)}^3}{12}=${L(o.I,4)}\ \text{mm}^4`+W`w_t=\frac{Fa^2(3L-a)}{6EI}=${L(c,6)}\ \text{mm}`+W`\vartheta_t=\frac{Fa^2}{2EI}=${L(l,6)}\ \text{rad}`+W`M=F\max(a-x,0),\quad\sigma=Mz/I`+W`|\sigma|_{\max}=\frac{6Fa}{bh^2}=${L(o.peak,4)}\ \text{MPa}`+`<p>z is height above the middle. Positive stress means tension. 1 MPa = 1 N/mm². The surface follows a cubic Hermite polynomial with displacement and slope matched at both ends.</p>`+nf,g=d(`Eight beam elements`)+W`\ell=L/8=${L(i.L/8)}\ \text{mm}`+W`\frac{EI}{\ell^3}\begin{bmatrix}12&6\ell&-12&6\ell\\6\ell&4\ell^2&-6\ell&2\ell^2\\-12&-6\ell&12&-6\ell\\6\ell&2\ell^2&-6\ell&4\ell^2\end{bmatrix}`+`<p>Rows correspond to left force, left moment, right force and right moment. Columns are [w₁, ϑ₁, w₂, ϑ₂]. Add shared rows, remove the two fixed root coordinates and apply `+L(i.F)+` N at node `+8*i.s+` (root = 0). Cholesky factorization solves the 16 free equations Ku = f.</p>`,_=s?.system??di(i),ee=d(`Condense 14 interior entries`)+`<p>i denotes the interior and r the retained tip. Each inverse below means a classical linear solve, including one for each column. That work is part of the cost.</p>`+W`S=K_{rr}-K_{ri}K_{ii}^{-1}K_{ir}`+W`g=f_r-K_{ri}K_{ii}^{-1}f_i`+W`q=[w_t,L\vartheta_t]^T,\ T=\mathrm{diag}(1,1/L)`+W`A=T^T ST,\ d=T^T g,\ Aq=d`+W`A=\frac{EI}{L^3}\begin{bmatrix}12&-6\\-6&4\end{bmatrix}`+W`d=F\binom{3s^2-2s^3}{s^3-s^2}`+`<p>Stiffness (N/mm) `+_.A.map(e=>ef(e)).join(` `)+`<br>Force (N) `+ef(_.d)+`</p>`;if(u===`sweep`)return d(`Flat print · build Z`)+W`h=0.20n,\quad h_{actual}=h-${L(i.short)}`+W`m=0.00125Lbh=${L(o.mass)}\ \text{g}`+ou(e,960,!1)+`<p>Fused filament fabrication (FFF), also called fused deposition modeling (FDM). Compare unrounded drops against the target. One shortfall is not a statistical bound.</p>`+h;if([`assemble`,`solve`,`condense`].includes(u))return(u===`condense`?ee+g:g+ee)+h;if(u===`reference`||u===`shape`)return h+g;let v=a.scene===`sign`||a.scene===`fit`?n.theta:s?.best.angle??0,y=ra(v).v,b=d(`Two fresh settings`)+W`R_y(\gamma)|0⟩=\binom{\cos(\gamma/2)}{\sin(\gamma/2)}`+W`\langle Z\rangle=P_Z(0)-P_Z(1)`+W`\langle X\rangle=P_H(0)-P_H(1)`+W`\eta=\mathrm{atan2}(\langle X\rangle,\langle Z\rangle)`+W`v=[\cos(\eta/2),\sin(\eta/2)]^T`+`<p>Real amplitudes give zero Y coordinate. X and Z locate the direction up to a common sign. Live v = `+ef(y)+`.</p>`+W`\frac{[2,\pm3]^T}{\sqrt{13}}\ \to\ P_Z=(4,9)/13`+W`P_H(0)=\frac{(2\pm3)^2}{26}=\frac{25}{26}\text{ or }\frac{1}{26}`+`<p>These two test candidates illustrate the sign. The search starts from a uniform grid.</p>`,x=d(`Fit and recover scale`)+W`y=Av,\quad C=\frac{(d_0y_1-d_1y_0)^2}{(d^Td)(y^Ty)}`+`<p>Stiffness is a classical matrix, generally not a unitary gate. This squared sine measures force misalignment in either direction. Try 128 angles on [0, 2π), bracket the best across the periodic seam and refine for 55 golden-section steps.</p>`+W`\lambda=\frac{y^Td}{y^Ty},\quad q_{est}=\lambda v`+W`u_r=Tq_{est},\quad u_i=K_{ii}^{-1}(f_i-K_{ir}u_r)`+W`r=\frac{\|Aq_{est}-d\|_2}{\|d\|_2}`+(s?`<p>Trial cost `+ia(_.A,_.d,v).cost.toExponential(3)+`, residual `+oa(_,y).residual.toExponential(3)+`. Reversing both entries flips λ as well. The product is unchanged.</p>`:`<p>Zero force. Direction fit unnecessary.</p>`)+rf(e);return(u===`read`?b+x:x+b)+ee+h}var nf=`<p>Homogeneous solid polymer · density 0.00125 g/mm³. Linear elastic Euler–Bernoulli theory excludes clamp and sensor mass and stiffness, fasteners, fillets and contact stresses. Check bead direction, interlayer bonding, infill, creep, temperature, material variation and fixture compliance.</p>`;function rf(e){let{fit:t,tip:n,difference:r}=e.beam;return`<h3>Tip comparison</h3><p>Direct · `+L(n,7)+` mm<br>`+(t?`Hybrid · `+L(t.q[0],7)+` mm<br>Difference · `+r.toExponential(3)+` mm<br>Relative residual · `+t.residual.toExponential(3)+`<br>`+t.evaluations+` circuit settings`:`Zero load · fit unnecessary`)+`</p><small>Simulated on this computer. The classical method is practical here. No demonstrated speed advantage.</small>`}function af(e,t=``){let{i:n,q:r,beam:i}=e,a=t||n.beat.code,{name:o,body:s}=cl[a],c=n.arm,l=n.beat.scene===`fit`||n.beat.scene===`sign`?n.theta:i.fit?.best.angle??0,u={bit:{bit:n.bit,opposite:1-n.bit},gates:{input:r.before,afterH:r.before.map(e=>A(e,k)),live:r.state},phase:{phi:n.phi,ignored:n.ignored,before:r.before,afterH:ii(r.before.map(e=>A(e,k)))},born:{state:r.state,probability:r.p,bloch:r.vector},measure:{seed:n.seed,preparation:r.after,outcome:r.outcome,counts:r.counts??ui(()=>ro(n).after,n.shots,n.seed,21)},bell:{xBasis:n.final,state:r.after,probabilities:r.p},reference:{...c,...i.ref},shape:{...c,x:n.probe*c.L,...er(c,i.u,n.probe*c.L)},assemble:{...c,freeRows:i.u.length-2,force:ln(c).f},solve:{...c,u:i.u},condense:{...c,...i.fit?.system},read:{angle:l,prepared:ea(l),...ra(l)},cost:{angle:l,...i.fit?ia(i.fit.system.A,i.fit.system.d,l):{fit:`unnecessary`}},recover:{v:i.fit?.best.v,lambda:i.fit?.lambda,q:i.fit?.q,residual:i.fit?.residual},sweep:{inputs:c,nominal:i.sweep.nominal,both:i.sweep.robust},sample:a===`sample`&&i.fit?{seed:n.seed,n:n.finite,...uo(i.fit,n)[0]}:null};return`<select id="source" aria-label="Source excerpt"><option value="">Follow film · ${n.beat.code}</option>${Object.keys(cl).filter(e=>!(e in cd)&&e!==`opticalJob`).map(e=>`<option value="${e}" ${t===e?`selected`:``}>${e}</option>`).join(``)}</select>
 <div class="invitation"><span class="tag">Practical example</span>${I(`case`,cd[ld(a)].name,cd[ld(a)].name+P(`ArrowRight`))}</div><h3>Live TypeScript</h3><small>${o}</small><pre><code>${ll(s)}</code></pre><h3>Inputs &amp; outputs</h3><pre>${tl(JSON.stringify(u[a],(e,t)=>typeof t==`number`?+t.toPrecision(7):t,2))}</pre>`}function of(e,t,n){return`<div class="choices">`+t.map(t=>I(e+`-`+t,String(t),String(t),`aria-pressed="`+(t===n)+`"`)).join(``)+`</div>`}var sf=(e,t,n,r,i,a,o)=>`<label class="slider">${t}<span data-value="${e}">${+n.toFixed(3)} ${o}</span><input type="range" aria-label="${t}" data-field="${e}" min="${r}" max="${i}" step="${a}" value="${n}"></label>`,cf=(e,t,n,r,i)=>`<label class="numeric">${t}<input type="number" aria-label="${t}" data-field="${e}" min="${r}" max="${i}" step="any" value="${n??``}" placeholder="—"></label>`;function lf(e){let{i:t}=e,n=t.arm,r=t.beat.scene,i=`<p>`+E.find(e=>e.id===t.beat.chapter).question+`</p><div class="choices">`+I(`reset`,`Reset experiment`,`Reset`)+I(`camera`,`Reset camera`,P(`Rotate3d`)+` Camera`)+I(`step`,`Single step`,`Step `+P(`ChevronRight`))+`</div>`;return da.includes(r)?i+=`<div class="choices">`+I(`pin`,`Pin baseline`,`Pin baseline`)+I(`compare`,`Compare`,`Compare`,`aria-pressed="`+t.compare+`"`)+I(`export`,`Export JSON`,P(`Download`)+` JSON`)+`</div><div id="stats"></div><h3>Arm assumptions</h3>`+of(`preset`,[`Default`,`Half load`,`31 layers`],``)+sf(`L`,`Free span`,n.L,90,120,1,`mm`)+sf(`b`,`Width`,n.b,16,25,.1,`mm`)+sf(`h`,`Thickness`,n.h,4,7,.01,`mm`)+sf(`E`,`Young’s modulus`,n.E,1500,3e3,10,`MPa`)+sf(`F`,`Force`,n.F,0,4,.01,`N`)+`<h4>Load position · a/L</h4>`+of(`s`,[.25,.5,.75,1],n.s)+cf(`target`,`Target (mm)`,n.target,.001,100)+cf(`short`,`Shortfall (mm)`,n.short,0,3.99)+cf(`measured`,`Measured drop (mm)`,n.measured,0,100)+`<div class="amber" id="field-message" role="status"></div>`+sf(`probe`,`Probe`,t.probe,0,1,.01,`L`)+`<h4>Display magnification</h4>`+of(`zoom`,[1,3,6],t.zoom)+`<div class="choices">`+I(`wire`,`Unloaded outline`,`Outline`,`aria-pressed="`+t.wire+`"`)+I(`elements`,`Show elements`,`Elements`,`aria-pressed="`+t.elements+`"`)+`</div><h3>Trial direction</h3>`+sf(`theta`,`Trial γ`,t.theta*180/j,-360,360,1,`°`)+`<h3>Sample final readout</h3>`+of(`finite`,[64,512,4096],t.finite)+`<div id="sampled"></div><h3>Layer sweep</h3><div id="ranking"></div><p>Homogeneous solid polymer · density 0.00125 g/mm³. Linear elastic Euler–Bernoulli theory excludes clamp and sensor mass and stiffness, fasteners, fillets and contact stresses. Check bead direction, interlayer bonding, infill, creep, temperature, material variation and fixture compliance.</p>`:([`bench`,`bit`,`register`].includes(r)&&(i+=I(`flip`,`Flip switch`,`Flip switch · NOT`)),(r===`bell`||r===`compare`)&&(i+=of(`mode`,r===`bell`?[`pure`,`mixed`]:[`pure`,`minus`,`mixed`],t.mode)),r===`sign`&&(i+=I(`sign`,`Flip relative sign`,`Flip relative sign`)),[`bell`,`compare`,`bit`,`register`,`bench`,`matrix`,`sign`].includes(r)||(r!==`phase`&&(i+=sf(`theta`,`Polar angle θ`,t.theta*180/j,0,180,1,`°`)),i+=sf(`phi`,`Relative phase φ`,t.phi*180/j,0,360,1,`°`)+of(`phi`,[`0`,`π/2`,`π`],[`0`,`π/2`,`π`][t.phi*2/j]??``)+sf(`common`,`Global phase`,t.common*180/j,0,360,1,`°`)),r===`phase`&&(i+=I(`ignored`,`Ignore intermediate Z`,`Ignore halfway Z`,`aria-pressed="`+t.ignored+`"`)),i+=`<div class="choices">`+I(`basis`,`Change basis`,`Read `+(t.final?`Z`:`X · H`))+(r===`bell`?``:of(`gate`,[`X`,`H`,`Z`],``)+I(`zero`,`Reset to zero`,`|0⟩`))+`</div><div id="stats"></div><div class="choices">`+I(`once`,`Measure once`,`Measure once`)+I(`again-state`,`Measure again on that state`,`Measure again on that state`)+`</div><h4>Fresh shots</h4>`+of(`shots`,[1,16,256,4096],t.shots)+I(`repeat`,`Repeat preparation`,`Repeat preparation`)),I(`return`,`Return to film`,P(`Play`)+` Return to film`,`class="return"`)+i+`<div class="choices">`+I(`seed`,`New seed`,`New seed`)+I(`reseed`,`Replay seed`,`Replay seed`)+`</div><p>Seed `+t.seed+` · drag to orbit the model</p>`}function uf(e,t=lt){let{i:n,q:r,beam:i}=e,a=n.arm;if(!da.includes(n.beat.scene)){let e=r.vector,t=Math.atan2(e[1],e[0])*180/j;return(r.p.length===2?`<small>Bloch `+ef(e,2)+(Math.hypot(e[0],e[1])<1e-8?``:` · φ `+L(t,1)+`°`)+`</small>`:``)+`<h3>Exact · simulator</h3><p>`+r.p.map((e,t)=>t+` → `+nl(e)).join(`　`)+`</p><small>Gates · `+(n.circuit.join(` → `)||`preparation`)+`</small>`+(r.outcome===void 0?``:`<p>Observed `+r.outcome+` · measured `+n.once+` time(s)</p>`)+(r.counts?`<p>Fresh counts · `+r.counts.join(` / `)+`<br>Prepared odds · `+ii(r.after).map(nl).join(` / `)+`</p>`:``)}let o=dn(ln(t)),s=on(t),c=(e,t,n)=>`<tr><th>`+e+`</th><td>`+L(t,4)+`</td><td>`+L(n,4)+`</td></tr>`,l=a.measured;return rf(e)+`<p>`+lu(e)+`</p><p class="amber">`+function(e){let{L:t,h:n}=e.i.arm;return[Math.abs(e.beam.tip)/t>.05?`Large drop (>5% of span). Check geometric nonlinearity.`:``,t/n<16?`Low span / thickness (<16). Check shear flexibility.`:``].filter(Boolean).join(` `)}(e)+`</p>`+(l===null?``:`<p>Measured − predicted `+L(l-i.tip,4)+` mm · `+(i.tip?nl((l-i.tip)/i.tip):`relative difference undefined`)+`</p>`)+(n.compare?`<table><tr><th></th><th>Pinned</th><th>Current</th></tr>`+c(`h mm`,t.h,a.h)+c(`Drop mm`,o[16],i.tip)+c(`Mass g`,s.mass,i.ref.mass)+c(`Peak MPa`,s.peak,i.ref.peak)+`</table>`:``)+(i.fit?`<p>Trial v `+ef(ra(n.theta).v)+` · cost `+L(ia(i.fit.system.A,i.fit.system.d,n.theta).cost,6)+`</p>`:``)}function df(e,t,n){let r=e.querySelector(`#stats`);if(!r)return;r.innerHTML=uf(t,n);let i=e.querySelector(`#sampled`),a=e.querySelector(`#ranking`);i&&a&&(i.innerHTML=au(t),a.innerHTML=ou(t,960,!0))}var ep={puzzle:{goal:`Spot the difference between the two runs.`,at:26,task:`Switch between pure and minus. Watch which output wins after the final move.`,question:`Both first counts looked like a coin toss. What happened after the same last move?`,answers:[[`Both were still random.`,`That was the first count. Look again at the two final meters.`],[`They landed on opposite answers.`,`Exactly. Matching counts can hide a difference in how the two runs were prepared.`],[`Both landed on zero.`,`The first did. Check the second run at 00:26.`]],correct:1},bit:{goal:`Predict how a stored bit changes.`,at:52,task:`Read the light. Press Flip switch twice, one flip at a time.`,question:`Start with the light on. What do two NOT operations leave behind?`,answers:[[`On`,`Each NOT reverses the value. One becomes zero and then one again.`],[`Off`,`That is the result after just one flip.`],[`A random value`,`No coin toss occurs. Each operation has a definite output.`]],correct:0},qubit:{goal:`Separate preparing a state from reading it.`,at:125,task:`Measure once. Then measure again on that state without touching the controls.`,question:`You read 1. What will the next identical measurement give on that same ideal qubit?`,answers:[[`Either answer, like a fresh coin toss`,`A fresh copy would need another preparation. The first readout changed this state.`],[`Always 0`,`The readout put the arrow at the pole for the answer you saw.`],[`Always 1`,`The first result put this qubit at the 1 pole. A second read in that basis repeats it.`]],correct:2},ket:{goal:`Turn an amplitude into a chance.`,at:215,task:`Set the polar angle to 60°. Repeat preparation for 256 shots and compare counts with the exact odds.`,question:`The length of the zero amplitude is √3 / 2. What is the chance of zero?`,answers:[[`About 87%`,`That is the length itself. The Born rule squares it.`],[`75%`,`Square the numerator and denominator to get 3/4. Counts can vary around that value.`],[`25%`,`That is the remaining chance for the other outcome.`]],correct:1},hidden:{goal:`Find what a Z count leaves out.`,at:279,task:`Try 0 and π on the phase dial. Compare the Z probabilities and arrow directions.`,question:`Which turn changes plus into minus without changing the Z odds?`,answers:[[`Turn only the second amplitude by half a turn.`,`That changes the relative phase. Both lengths, and therefore both Z odds, stay fixed.`],[`Turn both amplitudes together.`,`A common turn changes only the global phase.`],[`Shorten the second amplitude.`,`Changing its length changes the Z probability.`]],correct:0},interference:{goal:`Predict which output cancels.`,at:350,task:`Choose π, then toggle Ignore halfway Z. Compare the two outputs.`,question:`With a half turn and no intermediate measurement, what does the last H do?`,answers:[[`Restores a 50/50 split.`,`Try the ignored readout for that split. Coherent paths still interfere here.`],[`Sends everything to 0.`,`At zero phase the arrows for 0 line up. At π they point opposite ways.`],[`Sends everything to 1.`,`The two contributions to 0 cancel. Their difference at 1 has unit length.`]],correct:2},matrix:{goal:`Trace two reversible moves through code.`,at:410,task:`Start on plus. Press H once and compare its output with the first input of the film circuit.`,question:`The input is ket zero. Apply H twice in a row. Where is the arrow?`,answers:[[`At the equator`,`The first H takes it there. Now apply the second.`],[`Back at the north pole`,`H squares to the identity. Its second application restores the input.`],[`At the south pole`,`A bit flip would do that. The second H cancels the 1 amplitude.`]],correct:1},pair:{goal:`Choose a test for two kinds of correlation.`,at:494,task:`In the X basis switch between pure and mixed. Watch the 01 and 10 bars.`,question:`Which test separates this Bell pair from the mixture of 00 and 11?`,answers:[[`Read both in Z.`,`Both recipes give only matching strings there.`],[`Read just the left qubit.`,`Each local state is equally random in both examples.`],[`Read both in X.`,`Only the mixture produces mismatches here. The Bell pair still matches.`]],correct:2},brief:{goal:`Identify the clearance constraint.`,at:535,task:`Pin the 5 mm arm. Increase thickness to 6 mm. Compare the predicted tip drop with the target.`,question:`Does the original 5 mm arm pass at 2.50 N?`,answers:[[`No, it drops 0.80 mm too far.`,`Its 2.00 mm drop exceeds the allowed 1.20 mm by 0.80 mm.`],[`Yes, because the part is 5 mm thick.`,`The constraint is on motion at the tip, not the part dimension.`],[`Only if the drawing is at true scale.`,`The display magnification never changes the physical result.`]],correct:0},thickness:{goal:`Compare two ways to stiffen the span.`,at:572,task:`Pin the baseline. Add 20% to width, reset, then add 20% to thickness. Compare the drops.`,question:`Which increase cuts the drop more at fixed load?`,answers:[[`20% more width`,`Width enters the bending stiffness only once.`],[`20% more thickness`,`Thickness is cubed. The 1.2 factor becomes 1.728 in stiffness.`],[`They are equal.`,`Equal mass increases put material at different distances from the middle.`]],correct:1},fem:{goal:`Follow two unknowns from the mesh to the tip.`,at:655,task:`Step along the mesh. Use Math to follow the root constraints and the two retained coordinates.`,question:`Nine nodes have two values each. After clamping the root, how many free values remain?`,answers:[[`16`,`The root fixes two of eighteen. Classical elimination then reduces sixteen to two tip quantities.`],[`18`,`Count the two fixed root values separately.`],[`2`,`That comes later, after eliminating fourteen internal values.`]],correct:0},solver:{goal:`Recover a sign that the direct counts hide.`,at:745,task:`Flip relative sign. Toggle Read Z and Read X to see which basis notices the change.`,question:`How can we tell [2, 3] and [2, −3] apart after normalization?`,answers:[[`Take more Z shots.`,`The Z probabilities are identical even with perfect statistics.`],[`Reverse both signs together.`,`A common sign is global and leaves the two distributions alone.`],[`Apply H on fresh copies before reading.`,`The sum at 0 changes from 5 to −1 before normalization. Squaring gives 25/26 versus 1/26.`]],correct:2},check:{goal:`Separate solver precision from sampling scatter.`,at:844,task:`Choose 64 shots, try a new seed, then compare with 4096 shots per basis.`,question:`Will every larger shot batch give a smaller residual?`,answers:[[`Yes, always.`,`Random fluctuations survive in finite samples. Compare two seeds.`],[`No, the typical scatter decreases.`,`More shots usually help, but one batch can still give a worse direction than another.`],[`The residual must be zero.`,`That confuses exact probabilities with counts from repeated shots.`]],correct:1},decision:{goal:`Allow for a thin print before choosing a layer count.`,at:910,task:`Compare the 30 and 31 layer points in Layer sweep. Check the case 0.10 mm below nominal.`,question:`Which is the lightest design that passes both modeled cases?`,answers:[[`29 layers`,`The nominal drop already exceeds 1.20 mm.`],[`30 layers`,`The nominal design passes, but at 5.9 mm the drop is about 1.217 mm.`],[`31 layers`,`At 6.1 mm actual thickness the predicted drop is 1.101 mm. Nominal mass is 15.5 g.`]],correct:2},recap:{goal:`Decide how to verify the engineering result.`,at:954,task:`Try a different modulus. See how uncertain material properties affect the prediction.`,question:`What is the next practical check before trusting the printed arm?`,answers:[[`Measure a matching print under a known load.`,`Use the same process and orientation. Measure dimensions and tip drop, then compare with the model.`],[`Run more quantum shots.`,`Shot statistics cannot tell us the actual stiffness or fixture compliance.`],[`Treat 31 layers as a load rating.`,`A single thickness scenario cannot establish a safe load rating.`]],correct:0}},tp=`qubit-part.guide.v1`,np=class{auto=!1;answers={};constructor(){try{let e=JSON.parse(localStorage.getItem(tp)??`{}`);this.auto=e.auto===!0;for(let{id:t}of E){let n=e.answers?.[t];Number.isInteger(n)&&ep[t].answers[n]&&(this.answers[t]=n)}}catch{}}get total(){return E.filter(({id:e})=>this.answers[e]===ep[e].correct).length}save(){try{localStorage.setItem(tp,JSON.stringify({auto:this.auto,answers:this.answers}))}catch{}}};function rp(e,t,n){let{id:r,title:i}=E[e],a=ep[r],o=t.answers[r],s=o!==void 0,c=o===a.correct,l=E[e+1],u=s?`<div class="feedback `+(c?`good`:`retry`)+`"><b>`+(c?`That’s right.`:`Try another answer.`)+`</b> `+a.answers[o][1]+`</div>`:``;return`<section class="guide">
    <div class="between"><span class="tag">Chapter ${e+1} / ${E.length}</span><small>${t.total} of ${E.length} correct</small></div>
    <div class="milestones" aria-hidden="true">${E.map((n,r)=>`<i class="`+(t.answers[n.id]===ep[n.id].correct?`done`:r===e?`here`:``)+`"></i>`).join(``)}</div>
    <h3>${i}</h3>
    ${n?``:`<p>`+a.goal+`</p>`}
    <label class="guide-auto"><input type="checkbox" id="auto-check" ${t.auto?`checked`:``}> Pause for a check after each chapter</label>
    ${n?``:I(`guide-resume`,`Continue watching`,P(`Play`)+` Continue watching`,`class="return"`)}
    <fieldset><legend>Quick check</legend>
    <p>${a.question}</p>
    ${a.answers.map(([e],t)=>I(`answer-`+t,e,`<b>`+String.fromCharCode(65+t)+`</b>`+e,`aria-pressed="`+(o===t)+`"`)).join(``)}
    <div aria-live="polite" id="explanation">${u}</div></fieldset>
    <div class="guide-actions">${s?I(`retry`,`Try again`,`Try again`):``}
    ${I(`guide-next`,l?`Continue to next chapter`:`Finish film`,(c?`Continue`:`Skip`)+(l?` to chapter `+(e+2):` to finish`)+P(`ArrowRight`),`class="return"`)}</div>
    <h3>Try it yourself</h3><p>${a.task}</p>
    <div class="choices">${I(`guide-try`,`Try the experiment`,P(`Compass`)+` Try it`)}${I(`guide-replay`,`Replay demonstration`,P(`RotateCcw`)+` `+w(a.at))}</div>
    <details><summary>Review all checks</summary>
    ${E.map(({title:e,id:n},r)=>I(`review-`+r,e,`<time>`+(t.answers[n]===ep[n].correct?`✓`:r+1)+`</time>`+e,`class="row"`)).join(``)}
    ${I(`guide-clear`,`Reset all answers`,`Reset all answers`)}</details></section>`}var ip=[{name:`Source`,role:`Start with a single horizontally polarized photon. A separate herald signal tells the counter when to look.`,options:[`810 nm heralded photon module`,`White LED with a dimmer`],correct:0,why:`An LED produces random photon numbers and no herald. Choose the specialist source with a trigger output.`},{name:`Prepare`,role:`Split the weight between horizontal (0) and vertical (1) while keeping both paths coherent. We need a reversible rotation.`,options:[`Absorbing sheet polarizer`,`810 nm half-wave plate on a rotation mount`],correct:1,why:`An absorbing polarizer discards part of the input. The half-wave plate rotates the input without that projection.`},{name:`Phase`,role:`Delay the vertical component relative to the horizontal one without dimming it. Choose a tunable plate for this wavelength.`,options:[`810 nm variable phase retarder`,`Neutral density filter`],correct:0,why:`A neutral filter reduces intensity. A retarder changes the relative phase between the two polarizations.`},{name:`Read basis`,role:`Let the same instrument measure Z directly or X after a Hadamard. We need a removable plate matched to our 810 nm source.`,options:[`1550 nm telecom half-wave plate`,`810 nm half-wave plate on a flip mount`],correct:1,why:`A plate specified at 1550 nm need not give a half-wave delay at 810 nm. Match the design wavelength.`},{name:`Route`,role:`Send horizontal light to port 0 and vertical light to port 1. The exit port must carry the answer.`,options:[`Non-polarizing 50/50 splitter`,`810 nm polarizing splitter cube`],correct:1,why:`An ordinary 50/50 splitter makes a random path choice for either input. Choose the cube that sorts polarizations.`},{name:`Count`,role:`Resolve individual detections at both ports and match their arrival times with the source herald. A host computer records the coincidences.`,options:[`Two silicon single-photon counters + time tagger`,`Camera + optical power meter`],correct:0,why:`Average power cannot label individual heralded trials. Single-photon modules and a time tagger can register the matching events.`}];function ap(e,t){return e[t]===ip[t].correct}function op(e){return ip.every((t,n)=>ap(e,n))}function sp(e){if(!op(e))throw Error(`Install all six modules first.`);return ip.map((t,n)=>({station:t.name,part:t.options[e[n]]}))}var cp=Math.PI/180,lp=30;function up(e,t){if(sp(e),!Number.isInteger(t/15)||Math.abs(t)>90)throw RangeError(`Use a marked trim position.`);let n=lp+t,r=[0,90,180].map((e,t)=>ad(n+e,512,104+t)),[i,a,o]=r.map(e=>e.counts[0]/512),s=Math.atan2(1-2*a,i-o)/cp;return{trim:t,readings:r,angle:s,suggested:Math.max(-90,Math.min(90,t-15*Math.round(s/15))),pass:i>=.99&&o<=.01,shots:512,seeds:[104,105,106]}}function dp(e){let t={...lt,h:e.layers*dt,s:e.position,short:e.shortfall},n=e.task===`arm`?sa(t):null;return{arm:t,fit:n,angle:n?n.best.angle*e.sign:Math.PI/2,degrees:n?0:e.phase}}function em(e,t){let{angle:n,degrees:r}=dp(e);function i(i){let a=()=>{let a=A(A(rr(),e.task===`arm`?dr(n):k),ur((r+lp+t)*cp));return i===`X`?A(a,k):a},o=ei(a()),s=ui(()=>[a()],e.shots,e.seed,i===`X`?82:81);return{basis:i,exact:o,counts:s,contrast:(s[0]-s[1])/e.shots}}return{z:e.basis===`X`?null:i(`Z`),x:e.basis===`Z`?null:i(`X`)}}function tm(e,t,n){let r=sp(e),i=up(e,t);if(!i.pass)throw Error(`Calibrate the retarder before running a job.`);let a={...n};if(![`phase`,`arm`].includes(a.task)||![`Z`,`X`,`both`].includes(a.basis)||![64,512,4096].includes(a.shots)||!Number.isSafeInteger(a.seed)||![-1,1].includes(a.sign)||!Number.isInteger(a.layers)||a.layers<20||a.layers>35||!Number.isFinite(a.phase)||Math.abs(a.phase)>360)throw RangeError(`Choose a supported setting.`);let{angle:o,degrees:s,arm:c,fit:l}=dp(a),{z:u,x:d}=em(a,t),f=u&&d&&l?ta(d.contrast,u.contrast):null,p=f&&l?oa(l.system,f):null,m=l?tr(c):null;return{model:`Ideal 810 nm single-photon polarization simulation. Accepted heralds only. No optical losses, dark counts or noise beyond sampling.`,components:r,calibration:i,job:a,preparation:{wavePlateDegrees:o/(4*cp),rotationRadians:o,phaseDegrees:s},z:u,x:d,shotsUsed:a.shots*(a.basis===`both`?2:1),engineering:l&&m?{assumptions:`Linear Euler–Bernoulli beam, homogeneous solid, fixed root. Static 2.50 N load. No fixture or sensor stiffness or mass. One thickness scenario.`,units:{dimensions:`mm`,E:`MPa`,F:`N`,mass:`g`,s:`fraction of span`,slope:`rad`},arm:c,estimate:p,idealTip:l.q[0],fitCircuits:l.evaluations,directTip:dn(ln(c))[16],nominal:m.nominal,lightest:m.robust??null,selected:m.points[a.layers-20]}:null}}var nm=`<defs>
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
</defs>`,rm=`<use href="#block"/><path d="M30 -18h20v36H30Z" fill="url(#housing)"/><ellipse cx="50" rx="11" ry="18" fill="#111d30" stroke="#a5bddb" stroke-width="2"/><ellipse cx="50" rx="6" ry="10" fill="#a289ff"/>`,im=`<use href="#foot"/><g stroke="#94d9fb" stroke-width="1.6"><path d="M-33 -38h46l20 26h-46Z" fill="#588de5"/>
<path d="M-13 -12h46v49h-46Z" fill="url(#glass)"/><path d="M-33 -38l20 26v49l-20-26Z" fill="#3d619c"/><path d="M-33 -38l66 26v49l-66-26Z" fill="#5ad6fb" fill-opacity=".23"/></g>`,am=[90,215,331,447,556,697];function om(e,t,n,r){let i=e===n,a=ap(t,e),o=i?V:a?H:`#92a2ba`,s=`<g transform="translate(10,0) scale(.6 1) rotate(${r[e]||0})"><path d="M0 -29v58" stroke="${e===2?`#ffd494`:`#b6fff6`}" stroke-width="3" stroke-dasharray="${e===2?`4 3`:`none`}"/></g>`,c=[rm,`<use href="#wheel"/>`+s,`<use href="#wheel"/>`+s,`<use href="#wheel"/>`+s,im,`<use href="#counter"/>`][e],l=`<path d="M-36 53h54l19 30h-54Z" fill="${o}" fill-opacity=".12" stroke="${o}" stroke-width="2" stroke-dasharray="5 4"/><path d="M0 58V78M-10 68H10" stroke="${o}" stroke-width="2"/>`;return`<g transform="translate(${am[e]} 115)">
 <path d="M0 -77V${a?-61:43}" stroke="${o}" stroke-dasharray="3 4" opacity=".6"/>
 <circle cy="-93" r="15.5" fill="${i?o:`#101d34`}" stroke="${o}"/>
 <text text-anchor="middle" y="-87" fill="${i?`#081020`:o}" font-size="18">${e+1}</text>
 ${i?`<ellipse cy="69" rx="51" ry="19" fill="#bd9aff26" stroke="#b997ff" stroke-width="2"/>`:``}
 ${a?c:l}</g>`}function sm(e,t,n,r){let i=op(e),a=`M135 115H638 M556 115L595 181`,o=i?`<path d="${a}" stroke="#64eeff" filter="url(#halo)" stroke-width="7"/><path d="${a}" stroke="#a4faff" stroke-width="2"/>`:``,s=ap(e,5)?`<g transform="translate(625 211)"><use href="#block"/><ellipse cx="-30" cy="-30" rx="16" ry="9" fill="#0e1930" stroke="#a9bfdb" stroke-width="2"/><ellipse cx="-30" cy="-30" rx="10" ry="5" fill="url(#glass)"/></g><g fill="#fff" font-size="19"><text x="693" y="137">0</text><text x="621" y="233">1</text></g>
 <path d="M729 118C794 146 739 249 801 278M657 212Q749 255 746 322" fill="none" stroke="#0c1424" stroke-width="6"/>`:``;return`<svg class="optics" viewBox="0 0 806 348" role="img" aria-label="Simulated optical table. ${ip.filter((t,n)=>ap(e,n)).map(e=>e.name).join(`, `)||`Empty`}. ${i?`The polarizing cube splits outcomes into detector ports 0 and 1.`:``}">${nm}
 <path d="M8 110H687L798 304V322H117L8 128Z" fill="#101c33" stroke="#425879"/>
 <path d="M8 110H687L798 304H117Z" fill="url(#board)" stroke="#6680a8" stroke-width="2"/>
 <path d="M13 113H684L790 300H119Z" fill="url(#holes)"/>
 <path d="${a}" stroke="#96cce6" stroke-width="2" stroke-dasharray="5 9" opacity=".6"/>
 ${ip.map((i,a)=>om(a,e,t,[0,n,0,r===`Z`?0:22.5])).join(``)}
 ${s}${o}
 <g transform="translate(151 227) skewX(27)"><rect width="188" height="48" rx="5" fill="#0d1931" stroke="#5c79a2"/>
 <text x="14" y="20" fill="#acc1e0" font-size="14" letter-spacing="2">Q / 01 · 810 nm</text>
 <text x="14" y="39" fill="${i?H:V}" font-size="14">${i?`OPTICAL PATH`:`ASSEMBLY`}</text></g></svg>`}var cm=(e,t,n=``)=>`<button type="button" data-action="${e}" ${n}>${t}</button>`,lm=(e,t,n=!0)=>cm(e,t+P(`ArrowRight`),`class="advance" `+(n?``:`disabled`)),um=(e,t,n,r,i)=>`<label>${t}<select id="opt-${e}">${r.map((e,t)=>`<option value="${e}" ${e===n?`selected`:``}>${i?.[t]??e}</option>`).join(``)}</select></label>`,dm=(e,t,n=!0)=>`<div class="lab-note ${n?``:`attention`}"><strong>${e}</strong><p>${t}</p></div>`,eh=`<details><summary>Inside this optical computer</summary><p>A single photon carries one qubit. Horizontal polarization means 0 and vertical means 1. A herald is a timing signal announcing a trial. We count only coincidences between a herald and a detector click.</p>
<p>Catalog optics, mounts and a breadboard are standard lab supplies. A heralded source, two single-photon detectors, a retarder driver and a time tagger are specialist equipment. A host computer programs the settings, processes timestamps and performs the classical calculations.</p>
<p>This teaching simulation uses ideal accepted events. A real instrument requires trained supervision, optical safety controls, alignment, loss measurements and detector characterization. The two-qubit Bell example needs a pair source and another analysis channel.</p></details>`;function th(e){let t=e.station,n=ip[t],r=t<0&&op(e.kit),i=ip.filter((t,n)=>ap(e.kit,n)).length;return`<div class="lab-kicker">Optics catalog · ${i} / 6 fitted</div>
 <h3>${r?`Bench assembled`:n.name+` · station `+(t+1)}</h3>
 <p>${r?`Follow one photon from left to right. The splitter routes it to a detector. Next, check whether the phase dial is centered.`:n.role}</p>
 ${!r||e.error?n.options.map((n,r)=>cm(`fit-`+r,`<b>${r?`B`:`A`}</b><span>${n}</span>`,`class="part-option" aria-pressed="${e.kit[t]===r}"`)).join(``):``}
 ${e.error?dm(`Check the part`,e.error,!1):``}
 ${r?lm(`go-1`,`Calibrate bench`):`<p class="hint">Choose a compatible component. Select a numbered station to review its role.</p>`}
 ${i?`<details><summary>Fitted components</summary>`+ip.map((t,n)=>ap(e.kit,n)?`<p><b>${t.name}</b> · ${t.options[e.kit[n]]}</p>`:``).join(``)+`</details>`:``}
 ${eh}`}function nh(e){let t=e.calibration;return`<div class="lab-kicker">Reference test · H → P → H</div><h3>Find the phase offset</h3>
 <p>At 0° almost every photon should reach port 0. At 180° almost none should. The 90° test tells us which way to turn the trim.</p>
 ${um(`trim`,`Phase trim (degrees)`,e.trim,Array.from({length:13},(e,t)=>15*(t-6)))}
 ${cm(`calibrate`,P(`Play`)+` Run reference test`,`class="run-check"`)}
 ${t?`<div class="cal-readings">${t.readings.map((e,t)=>`<div><b>${t*90}°</b>${sl(e.counts[0]/512,H)}<span>${e.counts[0]} / 512</span></div>`).join(``)}</div>
 <small>Port 0 clicks · 512 fresh photons per setting</small>
 ${t.pass?dm(`Reference passed`,`Both dark ports meet the 1% leakage limit. Keep this trim for the job.`)+lm(`go-2`,`Design a job`):dm(`Offset detected`,`The three counts suggest a remaining turn of ${L(t.angle,1)}°. Set the trim to ${t.suggested}° and run again.`,!1)}`:`<p class="hint">Both dark ports must receive at most 1% of the clicks. Start with the current setting.</p>`}
 <details><summary>How the estimate works</summary><p>Use the difference in zero fractions at 0° and 180° to estimate cosine. One minus twice the fraction at 90° estimates sine. Their angle gives the signed offset. Round the correction to a 15° dial step.</p></details>`}function rh(e){let t=e.task===`arm`;return`<div class="lab-kicker">Job builder · ideal simulation</div><h3>Program the optical bench</h3>
 ${um(`task`,`Experiment`,e.task,[`arm`,`phase`],[`Sensor arm · signed solution`,`Interference · port test`])}
 <p>${t?`Read the fitted direction of tip drop and tilt. Try reversing the tilt or omitting X. Then compare your reconstruction with the direct calculation.`:`Turn the second amplitude. Predict which port wins when the last H brings the paths together.`}</p>
 <div class="lab-inputs">
 ${t?um(`position`,`Load position`,e.position,[.25,.5,.75,1],[`25 mm`,`50 mm`,`75 mm`,`100 mm`])+um(`layers`,`Layers · 0.20 mm`,e.layers,Array.from({length:16},(e,t)=>t+20))+um(`shortfall`,`Shortfall (mm)`,e.shortfall,[0,.05,.1,.2,.5,1,1.2])+um(`sign`,`Trial tilt`,e.sign,[1,-1],[`As fitted`,`Reverse sign`]):um(`phase`,`Phase (degrees)`,e.phase,[0,5,10,20,30,45,90,135,180,270,360])}
 ${um(`basis`,`Readout`,e.basis,[`both`,`Z`,`X`],[`Z and X`,`Z only`,`X only`])}
 ${um(`shots`,`Shots per basis`,e.shots,[64,512,4096])}
 </div>
 <div class="between"><small>Seed ${e.seed}</small>${cm(`seed`,P(`RotateCw`)+` New seed`)}</div>
 ${lm(`run`,`Run job · `+e.shots*(e.basis===`both`?2:1)+` shots`)}`}function ih(e){return`<div class="lab-kicker">Simulated record · seed ${e.job.seed}</div><h3>${e.shotsUsed} detected photons</h3>
 ${[e.z,e.x].map(t=>t?`<section class="port-plot"><div><strong>${t.basis===`Z`?`Z · direct`:`X · H then Z`}</strong><small>Ideal</small><small>Clicks</small></div>
 ${t.counts.map((n,r)=>`<div><label>${r} ${sl(n/e.job.shots,r?al:H)}</label><span>${nl(t.exact[r])}</span><b>${n}</b></div>`).join(``)}
 <small>Measured contrast (0 − 1) / shots = ${L(t.contrast,4)}</small></section>`:``).join(``)}
 <p class="hint">Bars show observed fractions. The simulator also knows the exact probabilities. Different seeds give different batches.</p>`}function ah(e){let t=e.engineering,n=``;if(t){let r=t.estimate,{thin:i,n:a,tip:o,mass:s,h:c}=t.selected,l=o<=t.arm.target&&i<=t.arm.target,u=t.lightest?t.lightest.n===a?`Lightest qualifying design.`:`Lightest passing both checks · ${t.lightest.n} layers.`:`No design qualifies in this range.`;n=`<h3>Did the sign survive?</h3>
   ${r?`<div class="readings"><span>Classical tip</span><b>${L(t.directTip,5)} mm</b><span>Ideal fitted tip</span><b>${L(t.idealTip,5)} mm</b>
   <span>Sampled tip</span><b>${L(r.q[0],5)} mm</b><span>Relative residual</span><b>${r.residual.toExponential(3)}</b></div>
   <p>${e.job.sign<0?`You reversed only the tilt. Z misses that change. H swaps the X probabilities and the predicted force misses the load. Retry with the fitted tilt.`:`H combines the two amplitudes. X reveals the relative sign, Z fixes the balance, and a classical fit restores millimeters. More shots usually reduce scatter.`}</p>`:dm(`Direction unresolved`,!e.x||!e.z?`One measurement axis leaves a sign ambiguity. Choose Z and X, then run again.`:`Both contrasts vanished. Try a fresh seed.`,!1)}
   ${dm(a+` layers · `+(l?`passes both`:`misses target`),`${L(c,2)} mm nominal · ${L(s,2)} g<br>Nominal drop ${L(o,6)} mm<br>At ${L(c-t.arm.short,2)} mm actual · ${L(i,6)} mm<br>${u}`,l)}
   <p class="hint">The classical sweep sets the 1.20 mm decision. Verify a matching print under load. A single thickness scenario cannot establish a safe load rating.</p>
   <details><summary>Model and cost</summary><p>100 × 20 mm solid polymer span, 2000 MPa modulus, fixed root, 2.50 N point load. Small-deflection Euler–Bernoulli bending. Layer bonding, temperature and fixture flex can change the result.</p><p>The ideal fit used ${t.fitCircuits} simulated basis circuits before this sampled job. Reduction and scale recovery run on the host. A direct classical calculation is the practical choice here.</p></details>`}else n=`<h3>Did the paths add or cancel?</h3>${e.x?dm(`Port 1 · `+nl(e.x.counts[1]/e.job.shots)+` observed`,Math.abs(e.x.exact[0]-.5)<1e-9?`The two sums have equal lengths. Random counts need not tie.`:e.x.exact[0]>.5?`The contributions reinforce at port 0. Try a half turn to reverse the winner.`:`The contributions reinforce at port 1. Return the phase to zero and compare.`):dm(`The direct counts hide phase`,`Read X as well. The last H makes the amplitudes meet before detection.`,!1)}
  <p>Compare 0° and 180°. The Z odds stay equal, while the X outcomes swap. The same test reveals the sign of the arm’s tilt.</p>`;return n+`<div class="lab-actions">${lm(`go-2`,`Edit job`)}${cm(`download`,P(`Download`)+` Export JSON`)}</div>`}function oh(e){let{step:t}=e,n=[`Assemble`,`Calibrate`,`Program`,`Results`],r=[!0,op(e.kit),!!e.calibration?.pass,!!e.report],i=t===3?ih(e.report):`${sm(e.kit,t===0?e.station:t===1?2:-1,t===2?dp(e.job).angle*45/Math.PI:22.5,t===2?e.job.basis:`both`)}
 ${t===0?function(e){return`<div class="station-list">${ip.map(({name:t},n)=>cm(`seat-`+n,`<b>${n+1}</b>${t} ${ap(e.kit,n)?`<strong>✓</strong>`:``}`,`aria-pressed="${e.station===n}"`)).join(``)}</div>`}(e):t===1?`<div class="circuit-program">|0⟩ → H → P(trim + test) → H → Z</div>`:function(e){let{job:t}=e,{angle:n,degrees:r}=dp(t),i=t.task===`arm`?`Ry(`+L(n,3)+`)`:`H`,a=t.basis!==`Z`,o=t.basis!==`X`;return`<div class="circuit-program"><b>|0⟩</b> → <b>${i}</b> → <b>P(${r}°)</b> → <b>${a&&o?`Z / H → Z`:a?`H → Z`:`Z`}</b></div>
 <p class="hint">Set the first plate to ${L(n*45/Math.PI,2)}°. ${a?`Insert the 22.5° analyzer for X.`:``} ${o?`Bypass it for Z.`:``} Each setting uses fresh photons.</p>`}(e)}`,a=t===0?th(e):t===1?nh(e):t===2?rh(e.job):ah(e.report);return`<nav class="lab-flow" aria-label="Capstone steps">${n.map((e,n)=>cm(`go-`+n,`<b>${n+1}</b>${e}`,`${r[n]?``:`disabled`} ${t===n?`aria-current="step"`:``}`)).join(``)}</nav>
 <div class="lab-grid"><div class="lab-visual">${i}
 ${t>=2?`<details><summary>Inspect the running TypeScript</summary><small>${cl.opticalJob.name}</small><pre><code>${ll(cl.opticalJob.body)}</code></pre></details>`:``}</div>
 <section class="lab-instruction" tabindex="-1">${a}</section></div>`}function sh(){return{step:0,kit:ip.map(()=>-1),station:0,trim:0,job:{task:`arm`,basis:`both`,phase:180,sign:1,shots:512,seed:42,position:1,layers:30,shortfall:.1},report:null,calibration:null,error:``}}var ch=class{state=sh();dialog=document.createElement(`dialog`);body;constructor(){let e=this.dialog;e.id=`workshop`,e.setAttribute(`aria-labelledby`,`lab-title`),e.innerHTML=`<div class="lab-head"><div><small>Capstone · one-qubit simulation</small><h2 id="lab-title">Photon lab</h2></div>
  <div><button data-action="reset" aria-label="Reset bench">${P(`RotateCcw`)} Reset</button><button data-action="close" aria-label="Close lab">${P(`X`)}</button></div></div>
  <div id="lab-body"></div><div role="status" class="lab-feedback"></div>`,document.body.append(e),this.body=e.querySelector(`#lab-body`),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);t&&!t.disabled&&this.action(t.dataset.action)}),e.addEventListener(`change`,e=>{let t=e.target,n=t.id.slice(4);n===`trim`?(this.state.trim=+t.value,this.state.calibration=null):Object.assign(this.state.job,{[n]:[`task`,`basis`].includes(n)?t.value:+t.value}),this.state.report=null,this.render(`#`+t.id)})}open(e){let t=this.state;e&&(Object.assign(t.job,e),t.report=null,t.calibration?.pass&&(t.step=2)),this.render(),this.dialog.showModal(),this.dialog.scrollTop=0,this.dialog.querySelector(`[data-action=close]`).focus()}render(e){let t=this.dialog.scrollTop;this.body.innerHTML=oh(this.state),this.dialog.scrollTop=e?t:0,this.dialog.open&&(e?this.body.querySelector(e)?.focus({preventScroll:!0}):this.body.querySelector(`.lab-instruction`).focus({preventScroll:!0}),this.dialog.querySelector(`.lab-feedback`).textContent=this.state.error||this.body.querySelector(`.lab-note`)?.textContent||this.body.querySelector(`h3`)?.textContent||``)}action(e){let t=this.state,[n,r]=e.split(`-`),i;switch(t.error=``,n){case`close`:this.dialog.close();return;case`reset`:this.state=sh();break;case`seat`:t.station=+r,i=`[data-action="`+e+`"]`;break;case`fit`:{let n=t.station;+r===ip[n].correct?(t.kit[n]=+r,t.station=op(t.kit)?-1:ip.findIndex((e,n)=>!ap(t.kit,n)),i=op(t.kit)?`[data-action=go-1].advance`:`.part-option`):(t.error=ip[n].why,i=`[data-action="`+e+`"]`);break}case`go`:t.step=+r,t.step===0&&op(t.kit)&&(t.station=-1);break;case`calibrate`:t.calibration=up(t.kit,t.trim),i=`[data-action=calibrate]`;break;case`seed`:t.job.seed=t.job.seed+1>>>0,t.report=null,i=`[data-action=seed]`;break;case`run`:t.report=tm(t.kit,t.trim,t.job),t.step=3;break;case`download`:{let e=document.createElement(`a`);e.download=`photon-lab-`+t.job.seed+`.json`,e.href=URL.createObjectURL(new Blob([JSON.stringify(t.report,null,2)],{type:`application/json`})),e.click(),URL.revokeObjectURL(e.href);return}}this.render(i),(t.error||n===`calibrate`)&&this.body.querySelector(`.lab-note`)?.scrollIntoView({block:`nearest`})}},lh=(e,t,n)=>I(e,t,P(n)),uh=(e,t)=>I(e,(e===`back`?`Back`:`Forward`)+` 10 seconds`,P(t)+`<small>10</small>`,`class="jump"`),dh=`
<header>
 <div class="brand"><img src="./mark.svg" alt="">From Qubit to Part</div>
 <nav class="depth" aria-label="Lesson depth">
 ${I(`story`,`Story`,P(`BookOpen`)+`Story`,`aria-pressed="true"`)}${I(`math`,`Math`,P(`Sigma`)+`Math`)}${I(`code`,`Code`,P(`CodeXml`)+`Code`)}
  ${I(`guide`,`Guide`,P(`GraduationCap`)+`Guide`)}</nav>
 <div class="tools">${I(`workshop`,`Photon lab`,P(`FlaskConical`)+`<span>Lab</span>`)}${I(`explore`,`Explore`,P(`Compass`)+`<span>Explore</span>`)}<i></i>${I(`index`,`Index`,P(`List`)+`<span>Index</span>`)}</div>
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
 <aside hidden aria-label="Lesson inspector"><div class="aside-top"><h2></h2>${lh(`close`,`Close panel`,`X`)}</div><div id="panel"></div></aside>
</div>
<footer>
 <div class="scrub">
 <div class="bar"><div id="played"></div>${E.slice(1).map(e=>`<i style="left:${e.start/9.6}%"></i>`).join(``)}<b id="head"></b></div>
 <input aria-label="Lesson time" type="range" id="timeline" min="0" max="960" step="0.01" value="0"><output hidden id="preview"></output>
 </div>
 <div class="transport"><div class="primary">
 ${lh(`prev`,`Previous chapter`,`SkipBack`)}${uh(`back`,`RotateCcw`)}${I(`play`,`Play`,P(`Play`),`class="play"`)}${uh(`forward`,`RotateCw`)}${lh(`next`,`Next chapter`,`SkipForward`)}
 <div class="time"><span id="elapsed">00:00</span><span> / 16:00</span></div>
 ${lh(`again`,`Replay this beat`,`Repeat`)}
 </div>
 <div id="sound-status" role="status"></div>
 <div class="secondary">
 ${lh(`voice`,`Narration`,`Volume2`)}<label class="voice-menu" title="Choose narration">
<select id="voice-choice" aria-label="Choose narration"><option value="studio">Calm voice</option><option value="device">Device voice</option><option value="silent">Captions only</option></select></label>${lh(`cc`,`Captions`,`Captions`)}
 <label class="speed"><span>1×</span><select aria-label="Playback speed">${[.5,.75,1,1.25,1.5,2,4].map(e=>`<option ${e===1?`selected`:``} value="${e}">${e}×</option>`).join(``)}</select></label>
 ${lh(`help`,`Keyboard shortcuts`,`Keyboard`)}${lh(`full`,`Fullscreen`,`Maximize`)}
 </div></div>
</footer>
<div id="resume" hidden></div><div role="status" id="notice"></div>`;F(`#app`).innerHTML=dh;var eg=new ch,tg=new np,ng=``,G=new le,rg=F(`#timeline`),ig=F(`canvas`),ag=F(`aside`),K=F(`#panel`),og=F(`#labels`),sg=F(`[data-do="play"]`),cg=matchMedia(`(prefers-reduced-motion: reduce)`),q=null,lg={...lt},ug=!0,dg=!1,J=`story`,e_=``,t_=``,n_=``,r_=``,i_=``,a_=0,o_=0,s_=-1,c_=!1,l_=`qubit-part.position.v1`,u_=0;try{u_=Number(localStorage.getItem(l_))||0}catch{}var Y=new is(()=>{Y.status(G.rate)&&(ug=!0),r_=``,Z()}),d_=new cc(ig,()=>Z(!0)),X=es(to(0)),e1=`<h3>Keyboard shortcuts</h3><dl>`+[[`Space`,`Play / pause`],[`←  →`,`Seek 10 seconds`],[`[  ]`,`Previous / next chapter`],[`R`,`Replay beat`],[`E`,`Explore / return`],[`G`,`Chapter guide`],[`L`,`Photon lab`],[`C`,`Captions`],[`M`,`Narration`],[`F`,`Fullscreen`],[`/`,`Search transcript`],[`Esc`,`Close panel`]].map(([e,t])=>`<dt>`+e+`</dt><dd>`+t+`</dd>`).join(``)+`</dl><p>Drag the model in Explore to orbit. Use Tab to move between controls. Focused inputs use their own keys.</p>`;function t1(){try{localStorage.setItem(l_,String(G.t))}catch{}}function n1(e,t){F(`[data-do="`+e+`"]`).setAttribute(`aria-pressed`,String(t))}function r1(e=!1){if(J===`story`)return;let t=J+X.i.beat.id+e_;if(e||J!==`index`&&J!==`explore`&&J!==`help`&&t!==i_){let e=K.scrollTop,n=document.activeElement?.dataset.do,r=tt(G.t),i=E[r+1]?.start??960;K.innerHTML=J===`case`?dd():J===`guide`?rp(r,tg,G.t>=i-.05):J===`math`?tf(X):J===`code`?af(X,e_):J===`help`?e1:J===`index`?rd(G.t):lf(X),J===`explore`&&(ng===X.i.beat.chapter&&K.querySelector(`.return`).insertAdjacentHTML(`afterend`,`<div class="guide-task">`+ep[ng].task+`<br>`+I(`guide`,`Back to quick check`,`Back to quick check`)+`</div>`),df(K,X,lg)),K.scrollTop=e,n&&(J===`explore`||J===`guide`)&&K.querySelector(`[data-do="`+n+`"]`)?.focus({preventScroll:!0}),i_=t}J===`index`&&id(K,G.t)}function Z(e=!1){let t=G.t,n=et(t),r=tt(t),i=E[r].title;rg.value=String(t),rg.setAttribute(`aria-valuetext`,w(t)+` · `+i),F(`.scrub`).style.setProperty(`--p`,t/9.6+`%`),F(`#elapsed`).textContent!==w(t)&&(F(`#elapsed`).textContent=w(t)),G.playing&&Y.tick(t,G.rate);let a=[n.id,G.playing,G.rate,ug,Y.enabled,Y.status(G.rate),!!q,J,dg,t===960].join(`-`);(r_!==a||e)&&(r_=a,F(`h1`).textContent=i,F(`.eyebrow`).innerHTML=`Chapter `+String(r+1).padStart(2,`0`)+` <span>/ 15</span> `+P(`ChevronRight`),sg.innerHTML=P(G.playing?`Pause`:t===960?`RotateCcw`:`Play`),sg.title=G.playing?`Pause`:t===960?`Replay film`:`Play`,sg.setAttribute(`aria-label`,sg.title),F(`#caption`).textContent=ug?n.text:``,F(`#sound-status`).textContent=Y.status(G.rate),n1(`cc`,ug),n1(`voice`,Y.enabled),F(`#voice-choice`).value=Y.selected,F(`[data-do="voice"]`).innerHTML=P(Y.enabled?`Volume2`:`VolumeX`),F(`#finish`).innerHTML=t===960?I(`restart`,`Replay film`,P(`RotateCcw`)+` Replay`)+I(`explore`,`Explore the result`,P(`Compass`)+` Explore`)+I(`workshop`,`Open capstone lab`,P(`FlaskConical`)+` Lab`):``,F(`#scene-tools`).innerHTML=(!q&&J===`story`&&n===E[r].beats.at(-1)?I(`guide`,`Quick check`,P(`GraduationCap`)+` Quick check`,`class="check-link"`):``)+(q?I(`return`,`Return to film`,P(`Play`)+` Return to film`):``)+(n.scene===`bench`?I(`compact`,`Compact view`,dg?`Stacked view`:`Compact view`,`class="compact"`):``)+(J!==`story`&&!ag.hidden&&q&&J!==`explore`?I(`lab`,`Experiment controls`,P(`Settings2`)):``),F(`#app`).classList.toggle(`exploring`,!!q),F(`#app`).classList.toggle(`ended`,t===960));let o=String(t>=3.5&&t<4.5||t>=8&&t<28||t>=116&&t<124||t>=184&&t<195||t>=210&&t<215||t>=242&&t<256||t>=270&&t<300||t>=308&&t<322||t>=340&&t<365||t>=378&&t<390||t>=475&&t<497||t>=521&&t<530||t>=551&&t<556||t>=587&&t<616||t>=710&&t<720||t>=730&&t<732||t>=764&&t<784||t>=813&&t<823||t>=874&&t<885||t>=940&&t<945?Math.floor(t*24):Math.floor(t)*24);if(e||t_!==o){X=es(q??to(t));let e=d_.draw(X,t,cg.matches,dg);F(`#stage`).className=[e.s,e.small?`small`:``,e.trip?`trip`:``,e.hasGL?`webgl`:`fallback`].join(` `);let r=ru(X,e,t)+(e.arm?cu(X,e,t,!!q):``)+(e.hasGL?``:`<small class="fallback-tag">2D view · WebGL2 unavailable</small>`);n_!==r&&(og.innerHTML=r,n_=r),og.dataset.beat=n.id,ig.setAttribute(`aria-label`,i+` · `+(e.arm?`Tip `+X.beam.tip.toFixed(4)+` mm`:`Zero probability `+Math.round(X.q.p[0]*100)+`%`)),t_=o,(J===`code`||J===`math`)&&Math.floor(t*3)!==Number(K.dataset.tick)&&(K.dataset.tick=String(Math.floor(t*3)),K.contains(document.activeElement)||(i_=``)),r1()}G.playing&&s_!==Math.floor(t)&&(t1(),s_=Math.floor(t))}function i1(){a_=0;let e=E[tt(G.t)+1]?.start??960;G.tick(),tg.auto&&G.t>=e?(G.playing=!1,G.seek(e===960?e:e-.01),Y.cancel(),t1(),Q(`guide`),K.querySelector(`fieldset button`)?.focus()):(G.playing||(Y.cancel(),t1()),Z(),G.playing&&(a_=requestAnimationFrame(i1)))}function a1(){a_&&cancelAnimationFrame(a_),a_=0,G.pause(),Y.cancel(),Z(!0),t1()}function o1(){if(q&&s1(),(J===`guide`||J===`case`)&&Q(`story`),F(`#resume`).hidden=!0,G.playing)return;let e=E[tt(G.t)+1]?.start;e&&G.t===e-.01&&G.seek(e),Y.reset(),G.play(),Z(!0),a_=requestAnimationFrame(i1)}function Q(e){J=e,ag.hidden=e===`story`,F(`#workspace`).classList.toggle(`opened`,!ag.hidden);for(let t of[`story`,`math`,`code`,`index`,`explore`,`guide`])n1(t,t===e||t===`code`&&e===`case`);F(`aside h2`).textContent={case:`Practical examples`,guide:`Learning guide`,index:`Index`,help:`Shortcuts`,explore:`Explore`,code:`Code`,math:`Math`}[e]||``,J===`code`&&(e_=``),K.scrollTop=0,Z(!0),r1(!0)}function s1(){ng=``,q=null,d_.reset(),Q(`story`)}function c1(){q||=(a1(),{...to(G.t),interactive:!0}),Q(`explore`)}function $(e,t=!1,n=``){Number.isFinite(e)&&(F(`#resume`).hidden=!0,q&&s1(),t&&(o_=G.t,history.replaceState(null,``,`#t=`+G.t.toFixed(2)),history.pushState(null,``,`#t=`+e+(n?`&concept=`+encodeURIComponent(n):``))),Y.cancel(),G.seek(e),e>=960&&(G.playing=!1,a_&&cancelAnimationFrame(a_),a_=0),Z(!0),t1())}function l1(){let e=new URLSearchParams(location.hash.slice(1)),t=e.get(`concept`),n=rt.find(e=>e.id===t),r=e.has(`t`)?Number(e.get(`t`)):n?.spans[0][0]??0;$(Number.isFinite(r)?r:0);let i=e.get(`view`);(i===`lab`||i===`guide`)&&(G.playing&&a1(),i===`lab`?eg.open():Q(`guide`)),n&&(uu.a=n.id,uu.b=n.id===`measurement`?`phase`:`measurement`,F(`#notice`).textContent=it(n.id).name+` · `+w(G.t))}function u1(e){uu.tab=e,Q(`index`),e===`Search`&&K.querySelector(`input`)?.focus()}function d1(e){e.once=0,e.batch=!1,e.circuit=[],e.mode===`reset`&&(e.mode=`pure`)}function e0(e){if(!q)return;let t=q,n=t.beat.scene,[r,i]=e.split(`-`);switch(r){case`flip`:t.bit=la(t.bit),t.reg=(t.reg+1)%4,d1(t);break;case`mode`:t.mode=i,d1(t);break;case`basis`:t.final=!t.final,n===`phase`&&(t.step=t.final?3:2),n===`matrix`&&(t.step=t.final?2:1),d1(t);break;case`ignored`:t.ignored=!t.ignored,d1(t);break;case`gate`:t.circuit.push(i),t.once=0,t.batch=!1;break;case`zero`:d1(t),t.mode=`reset`,t.final=!1,t.theta=0,t.phi=0,t.ignored=!1,t.common=0,t.step=0;break;case`sign`:t.sign*=-1,t.theta=Math.abs(t.theta)*t.sign,d1(t);break;case`phi`:n===`phase`&&t.step<2&&(t.step=2),t.phi=i===`π`?j:i===`0`?0:j/2,d1(t);break;case`once`:t.once=1,t.batch=!1;break;case`again`:t.once++,t.batch=!1;break;case`repeat`:[1,16,256,4096].includes(t.shots)||(t.shots=256),t.batch=!0,t.once=0;break;case`shots`:t.shots=+i,t.batch=!1;break;case`finite`:t.finite=+i;break;case`seed`:t.seed=t.seed+1>>>0;break;case`reseed`:t.seed=42;break;case`step`:if(da.includes(n))n===`fit`?t.progress=t.progress%185+1:n===`sweep`||n===`end`?t.arm.h=t.arm.h>=7?4:Math.round(t.arm.h*5+1)/5:(t.probe=(t.probe+.125)%1.125,t.elements=!0);else if(n===`bit`||n===`bench`||n===`register`){e0(`flip`);return}else if(n===`phase`||n===`matrix`)t.step=(t.step+1)%(n===`phase`?4:3),t.final=t.step===(n===`phase`?3:2),d1(t);else{e0(`basis`);return}break;case`pin`:lg={...t.arm},t.compare=!0;break;case`compare`:t.compare=!t.compare;break;case`wire`:t.wire=!t.wire;break;case`elements`:t.elements=!t.elements;break;case`zoom`:t.zoom=+i;break;case`s`:t.arm.s=+i;break;case`preset`:t.arm={...lt,...i===`31 layers`?{h:6.2}:i===`Half load`?{s:.5}:{}};break;case`export`:{let e={inputs:t.arm,units:{length:`mm`,force:`N`,E:`MPa`,stress:`MPa`,mass:`g`,slope:`rad`,density:`g/mm³`},density:ut,assumptions:`Static linear Euler–Bernoulli, homogeneous solid, fixed root, no sensor or clamp mass or stiffness. One shortfall scenario.`,seed:t.seed,results:X.beam,shotsPerBasis:t.finite,sampling:X.beam.fit?uo(X.beam.fit,t):null},n=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`arm-comparison.json`,r.click(),URL.revokeObjectURL(n);return}case`camera`:d_.reset();break;case`reset`:q={...to(G.t),interactive:!0},d_.reset()}Z(!0),r1(!0)}function t0(e){let t=tt(G.t),n=E[t],r=ep[n.id];if(e.startsWith(`review-`))$(E[+e.slice(7)].start,!0),Q(`guide`),K.querySelector(`fieldset button`)?.focus();else if(e.startsWith(`answer-`)||e===`retry`||e===`guide-clear`){if(e===`guide-clear`?tg.answers={}:e===`retry`?delete tg.answers[n.id]:tg.answers[n.id]=+e.slice(7),tg.save(),r1(!0),e.startsWith(`answer-`)){let e=F(`#explanation`);F(`#notice`).textContent=e.textContent,e.scrollIntoView({block:`nearest`})}else K.querySelector(`fieldset button`)?.focus()}else switch(e){case`workshop`:case`case-lab`:G.playing&&a1(),eg.open(e===`workshop`?void 0:{task:U.name===`alignment`||U.name===`sourceCheck`?`phase`:`arm`,phase:U.degrees,position:U.name===`audit`?U.position:1,layers:U.name===`audit`?25:30,shortfall:U.name===`printPlan`?U.shortfall:lt.short,seed:U.seed,shots:U.shots,basis:`both`,sign:1});break;case`case`:U.name=ld(e_||X.i.beat.code),G.playing&&a1(),Q(`case`);break;case`case-seed`:U.seed=U.seed+1>>>0,r1(!0),K.querySelector(`[data-do="case-seed"]`)?.focus({preventScroll:!0});break;case`case-film`:Q(`story`),$(cd[U.name].at,!0),o1();break;case`guide`:if(J===`guide`){Q(q?`explore`:`story`);break}G.playing&&a1(),Q(`guide`);break;case`guide-resume`:o1();break;case`guide-next`:Q(`story`),$(E[t+1]?.start??960),G.t<960&&o1();break;case`guide-try`:$(r.at,!0),ng=n.id,c1();break;case`guide-replay`:Q(`story`),$(et(r.at).at,!0),o1();break;case`play`:G.playing?a1():o1();break;case`prev`:$(E[Math.max(0,t-1)].start);break;case`next`:$(E[t+1]?.start??960);break;case`back`:$(G.t-10);break;case`forward`:$(G.t+10);break;case`again`:$(et(G.t).at),o1();break;case`voice`:Y.enabled=!Y.enabled,Y.status(G.rate)&&(ug=!0),Z(!0);break;case`cc`:ug=!ug,Z(!0);break;case`full`:document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>F(`#notice`).textContent=`Fullscreen unavailable`);break;case`help`:Q(J===`help`?`story`:`help`);break;case`explore`:case`lab`:c1();break;case`return`:s1(),o1();break;case`compact`:dg=!dg,Z(!0);break;case`index`:J===`index`?Q(`story`):u1(`Chapters`);break;case`Chapters`:case`Search`:case`Overlap`:u1(e);break;case`search`:u1(`Search`);break;case`math`:case`code`:case`story`:Q(J===e?`story`:e);break;case`close`:Q(`story`);break;case`undo`:{let e=G.t;$(o_),o_=e,Q(`story`);break}case`restart`:$(0),Q(`story`),o1();break;case`resume`:$(u_),o1();break;default:e0(e)}}function n0(e){if(!q)return;let t=document.activeElement?.closest(`#ranking`)?`#ranking`:`#labels`;q.arm.h=e*.2,Z(!0),r1(!0),document.querySelector(t+` [data-layer="`+e+`"]`)?.focus({preventScroll:!0})}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-do],[data-time],[data-layer]`);if(!t)return;let{layer:n,time:r,concept:i,do:a}=t.dataset;n?n0(+n):r?(J===`index`&&uu.tab!==`Overlap`&&Q(`story`),$(+r,!0,i)):a&&t0(a)}),document.addEventListener(`input`,e=>{let t=e.target,n=t.value;if(t===rg||t.id===`over-time`){$(+n);return}if(t.type===`search`){uu.query=n,F(`#results-title`).textContent=n?`Results`:`Transcript`,F(`#results`).innerHTML=ed(n),id(K,G.t);return}let r=t.dataset.field;if(!q||!r)return;if(!t.validity.valid||n===``&&r!==`measured`){t.setAttribute(`aria-invalid`,`true`),F(`#field-message`).textContent=`Enter `+t.min+` to `+t.max+`. The last valid calculation is still shown.`;return}if(F(`#field-message`)&&(F(`#field-message`).textContent=``),t.removeAttribute(`aria-invalid`),r===`theta`||r===`phi`||r===`common`?(q[r]=+n*j/180,q.progress=0,d1(q),r===`phi`&&q.beat.scene===`phase`&&q.step<2&&(q.step=2)):r===`probe`?q.probe=+n:Object.assign(q.arm,{[r]:n===``?null:+n}),r===`phi`)for(let e of K.querySelectorAll(`[data-do^="phi-"]`))e.setAttribute(`aria-pressed`,String(e.dataset.do===`phi-`+([`0`,`π/2`,`π`][n/90]??``)));let i=K.querySelector(`[data-value="`+r+`"]`);i&&(i.textContent=n+` `+i.textContent.split(` `).at(-1)),Z(!0),df(K,X,lg)}),document.addEventListener(`change`,e=>{let t=e.target;t.id===`case-select`||t.dataset.param?(t.id===`case-select`?U.name=t.value:Object.assign(U,{[t.dataset.param]:Number(t.value)}),r1(!0),K.querySelector(t.id?`#case-select`:`[data-param="`+t.dataset.param+`"]`)?.focus({preventScroll:!0}),F(`#notice`).textContent=F(`.case-output`).textContent):t.id===`auto-check`?(tg.auto=t.checked,tg.save()):t.closest(`.speed`)?(G.setRate(+t.value),Y.reset(),Y.status(G.rate)&&(ug=!0),F(`.speed span`).textContent=t.value+`×`,Z(!0)):t.id===`voice-choice`?(Y.choose(t.value),(!Y.enabled||Y.status(G.rate))&&(ug=!0),Z(!0)):t.id===`source`?(e_=t.value,r1(!0)):(t.id===`zoom`||t.id.startsWith(`concept-`))&&(t.id===`zoom`?uu.zoom=+t.value:t.id===`concept-a`?uu.a=t.value:uu.b=t.value,r1(!0),K.querySelector(`#`+t.id)?.focus())}),document.addEventListener(`keydown`,e=>{if(eg.dialog.open)return;let t=e.target;if(e.key===`Escape`){Q(`story`),sg.focus();return}if(e.metaKey||e.ctrlKey||e.altKey||t.matches(`input,textarea,select,[contenteditable]`))return;if(t.dataset.layer&&[`Enter`,` `].includes(e.key)){e.preventDefault(),n0(+t.dataset.layer);return}if(e.key===` `&&t.closest(`button`)&&t.matches(`:focus-visible`))return;let n={" ":`play`,ArrowLeft:`back`,ArrowRight:`forward`,"[":`prev`,"]":`next`,"/":`search`,g:`guide`,l:`workshop`,c:`cc`,m:`voice`,r:`again`,e:q?`return`:`explore`,f:`full`,"?":`help`},r=n[e.key]??n[e.key.toLowerCase()];r&&(e.preventDefault(),t0(r))});var r0=null;ig.onpointerdown=e=>{q&&(r0=[e.clientX,e.clientY,d_.yaw,d_.pitch],ig.setPointerCapture(e.pointerId))},ig.onpointermove=e=>{r0&&q&&(d_.yaw=r0[2]+(e.clientX-r0[0])*.009,d_.pitch=C(r0[3]+(e.clientY-r0[1])*.009,-1,1),Z(!0))},ig.onlostpointercapture=()=>r0=null,rg.onpointermove=e=>{let t=rg.getBoundingClientRect(),n=C((e.clientX-t.left)/t.width),r=960*n,i=F(`#preview`);i.hidden=!1,i.style.left=C(n*t.width,115,t.width-115)+`px`,i.textContent=w(r)+` · `+E[tt(r)].title},rg.onpointerleave=rg.onpointerup=()=>F(`#preview`).hidden=!0,document.addEventListener(`visibilitychange`,()=>{document.hidden?(c_=G.playing,G.playing?a1():Y.cancel()):c_&&(c_=!1,o1())}),document.addEventListener(`fullscreenchange`,()=>{F(`[data-do="full"]`).innerHTML=P(document.fullscreenElement?`Minimize`:`Maximize`)}),window.addEventListener(`popstate`,l1),window.addEventListener(`pagehide`,e=>{Y.cancel(),e.persisted||(d_.dispose(),Y.dispose())}),new ResizeObserver(()=>Z(!0)).observe(ig),Q(`story`),location.hash?l1():u_>=3&&u_<959&&(F(`#resume`).hidden=!1,F(`#resume`).innerHTML=I(`resume`,`Resume saved position`,`Resume `+w(u_))+I(`restart`,`Start from beginning`,`Restart`));