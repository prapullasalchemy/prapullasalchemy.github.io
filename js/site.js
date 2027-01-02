// Prapulla's Alchemy: shared data and page rendering for index.html and the course pages.
{
const LINKS = {
  orientationVideo: "https://youtu.be/rgAEuVvff9Y",
  channel: "https://www.youtube.com/@prapullasalchemy",
  contact: "mailto:prapullasalchemy@gmail.com?subject=One-to-one%20chemistry%20classes"
};


const courses = {
  myp: {tab:"MYP 4 & 5", weekly:"<b>Lesson slides are open.</b> Start with Year 4 Unit 1, Part 1: Atomic structure. More units are on the way.", intro:{deck:"orientation",title:"New to the MYP? Start here.",text:"A 17-minute guide to MYP Years 4 and 5: criteria, grades, eAssessment and chemistry.",video:"https://youtu.be/rgAEuVvff9Y"}, name:"IB MYP Years 4 and 5 Sciences (Chemistry)", sub:"Eight units across two years, in our suggested order. Every MYP school plans its own topics, so match the units to your school's plan.",
    as:{title:"Assessed on four criteria, each out of 8", rows:[["A Knowing and understanding",25],["B Inquiring and designing",25],["C Processing and evaluating",25],["D Reflecting on the impacts of science",25]], note:"The total out of 32 converts to a 1 to 7 grade."},
    groups:[["Year 4",[["Ap","Atoms and the periodic table","Atomic structure, isotopes, electron arrangement, groups and periods.","Slides open: Parts 1 to 3"],["Bd","Bonding and structure","Ionic, covalent and metallic bonding and properties.","Slides open: Parts 1 to 3"],["Rx","Chemical reactions","Equations, conservation of mass, types of reaction."],["Ab","Acids and bases","pH, indicators, neutralisation and salts."]]],
            ["Year 5",[["Mo","The mole","Molar mass, reacting masses, concentration, yield."],["Re","Rates and energy","Collision theory, rate factors, energy changes."],["Ox","Redox and electrochemistry","Reactivity series, cells and electrolysis."],["Or","Organic and environmental","Hydrocarbons, fuels, polymers, our planet."]]]]},
  dp: {tab:"IB Diploma", weekly:"<b>Lesson slides are open.</b> Start with Structure 1.1: Particles, states and temperature. More topics are on the way.", intro:{deck:"dp-orientation",title:"New to the IB Diploma? Start here.",text:"A friendly guide to the whole Diploma for students, parents and teachers: subjects and HL/SL choices, TOK, the Extended Essay and CAS, the 45 points and how to succeed.",video:"https://youtu.be/egN7f3UMwqg"}, name:"IB Diploma Chemistry, SL and HL", sub:"Organised the way the current guide is: three Structure themes and three Reactivity themes, with HL extensions marked in every topic.",
    as:{title:"How it's assessed (SL and HL)", rows:[["Paper 1 (1A multiple choice, 1B data-based)",36],["Paper 2 (short and extended response)",44],["Internal assessment (scientific investigation)",20]], note:"Final grades run from 1 to 7."},
    six:true,
    groups:[["Structure",[["S1","Models of the particulate nature of matter","Atoms, electron configurations, the mole, ideal gases.","Slides open: Structure 1.1 to 1.5"],["S2","Models of bonding and structure","Ionic, covalent and metallic bonding, materials.","Slides open: Structure 2.1"],["S3","Classification of matter","The periodic table and functional groups."]]],
            ["Reactivity",[["R1","What drives chemical reactions?","Energy cycles, enthalpy, entropy and spontaneity."],["R2","How much, how fast and how far?","Amounts, kinetics and equilibrium."],["R3","What are the mechanisms of chemical change?","Acid-base, redox, radical and nucleophile reactions."]]]]},
  igcse: {tab:"IGCSE", weekly:"<b>IGCSE Chemistry is coming soon.</b> Subscribe to hear when the first topic opens.", name:"Cambridge IGCSE Chemistry (0620)", sub:"All twelve syllabus topics, with Core and Extended content marked so you can see exactly what your paper needs.",
    as:{title:"How it's assessed (Extended route)", rows:[["Paper 2 Multiple choice",30],["Paper 4 Theory",50],["Paper 5 Practical or Paper 6 Alternative to practical",20]], note:"Core candidates sit Papers 1 and 3 instead of 2 and 4."},
    six:true,
    groups:[["Topics",[["Sm","States of matter",""],["Ae","Atoms, elements and compounds",""],["St","Stoichiometry",""],["Ec","Electrochemistry",""],["En","Chemical energetics",""],["Cr","Chemical reactions",""],["Ab","Acids, bases and salts",""],["Pt","The Periodic Table",""],["Me","Metals",""],["Ev","Chemistry of the environment",""],["Oc","Organic chemistry",""],["Xa","Experimental techniques and analysis",""]]]]},
  ap: {tab:"AP", weekly:"<b>AP Chemistry is coming soon.</b> Subscribe to hear when the first unit opens.", name:"AP Chemistry", sub:"All nine units from the course framework, with free-response practice in the style of the exam.",
    as:{title:"How the exam is scored", rows:[["Section I: 60 multiple-choice questions",50],["Section II: 7 free-response questions",50]], note:"Scores run from 1 to 5."},
    groups:[["Units",[["At","Atomic structure and properties",""],["Cs","Compound structure and properties",""],["Pm","Properties of substances and mixtures",""],["Cr","Chemical reactions",""],["Ki","Kinetics",""],["Th","Thermochemistry",""],["Eq","Equilibrium",""],["Ab","Acids and bases",""],["Td","Thermodynamics and electrochemistry",""]]]]}
};

const crit = [
  {l:"A",t:"Knowing and understanding",q:`<p class="ask">Sodium (Na) and potassium (K) are both in Group 1 of the periodic table. Explain why they react in a similar way with water.</p>`,
   a:`<p>Both atoms have <b>one electron in their outer shell</b>. In a reaction each atom loses this electron to form a 1+ ion, so they behave in a similar way (both fizz and form an alkaline hydroxide and hydrogen gas). Potassium reacts faster because its outer electron is further from the nucleus and is lost more easily.</p>`},
  {l:"B",t:"Inquiring and designing",q:`<p class="ask">A student wants to find out how temperature affects the rate of reaction between magnesium ribbon and hydrochloric acid. Write a testable hypothesis and identify the independent, dependent and two control variables.</p>`,
   a:`<ul><li><b>Hypothesis:</b> If the temperature of the acid increases, then the magnesium will dissolve faster, because particles move faster and collide more often and with more energy.</li><li><b>Independent:</b> temperature of the acid (°C)</li><li><b>Dependent:</b> time for the magnesium to disappear (s)</li><li><b>Controlled:</b> length of magnesium ribbon, volume and concentration of acid</li></ul>`},
  {l:"C",t:"Processing and evaluating",q:`<p class="ask">The student's results are below. Describe the trend and say whether the data supports the hypothesis.</p><div style="overflow-x:auto"><table><tr><th>Temperature (°C)</th><td>20</td><td>30</td><td>40</td><td>50</td></tr><tr><th>Time (s)</th><td>120</td><td>62</td><td>31</td><td>16</td></tr></table></div>`,
   a:`<p>As temperature increases, the time taken decreases, so the reaction gets faster. The time roughly <b>halves for every 10 °C rise</b> (120 s to 62 s to 31 s to 16 s). The data supports the hypothesis. To make the conclusion more reliable, the student should repeat each temperature and calculate a mean.</p>`},
  {l:"D",t:"Reflecting on the impacts of science",q:`<p class="ask">About a quarter of the carbon dioxide released by burning fossil fuels dissolves in the oceans, making them more acidic. Discuss one environmental and one economic impact of ocean acidification.</p>`,
   a:`<ul><li><b>Environmental:</b> lower pH makes it harder for corals, shellfish and plankton to build calcium carbonate shells, which harms whole food chains.</li><li><b>Economic:</b> fishing, shellfish farming and reef tourism lose income, hitting coastal communities hardest.</li></ul><p>Strong answers also weigh up solutions, such as cutting emissions, and use scientific terms correctly.</p>`}
];
crit.forEach(c=>c.k=`MYP criterion ${c.l}`);
const practice = {
  myp:{tab:"MYP",items:crit,scale:true},
  dp:{tab:"IB Diploma",items:[
    {l:"1A",k:"Paper 1A style: multiple choice",t:"Structure 1: atomic structure",q:`<p class="ask">How many neutrons are in one ion of <sup>56</sup>Fe<sup>3+</sup>?</p><ol class="opts" type="A"><li>A. 23</li><li>B. 26</li><li>C. 30</li><li>D. 56</li></ol>`,
     a:`<p><b>C.</b> Iron has atomic number 26, so neutrons = 56 − 26 = 30. Losing three electrons to form Fe<sup>3+</sup> changes the number of electrons, not neutrons. A is the number of electrons, a common trap.</p>`},
    {l:"2",k:"Paper 2 style: calculation",t:"Reactivity 2: how much?",q:`<p class="ask">5.00 g of calcium carbonate is heated until it fully decomposes: CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g). Calculate the mass of carbon dioxide produced.</p>`,
     a:`<ul><li>M(CaCO<sub>3</sub>) = 100.09 g mol<sup>−1</sup>, so n = 5.00 ÷ 100.09 = 0.0500 mol</li><li>The ratio is 1 : 1, so n(CO<sub>2</sub>) = 0.0500 mol</li><li>m(CO<sub>2</sub>) = 0.0500 × 44.01 = <b>2.20 g</b> (3 significant figures)</li></ul>`}]},
  igcse:{tab:"IGCSE",items:[
    {l:"4",k:"Paper 4 style: theory",t:"Atoms, elements and compounds",q:`<p class="ask">Graphite and diamond are both made only of carbon atoms. Explain why graphite conducts electricity but diamond does not.</p>`,
     a:`<ul><li>In graphite, each carbon atom forms covalent bonds to <b>three</b> other atoms, leaving one outer electron per atom <b>delocalised</b>.</li><li>These delocalised electrons can move through the layers and carry charge.</li><li>In diamond, each carbon atom uses all <b>four</b> outer electrons in covalent bonds, so there are no free electrons.</li></ul>`},
    {l:"6",k:"Paper 6 style: alternative to practical",t:"Experimental techniques",q:`<p class="ask">A student wants pure, dry crystals of copper(II) sulfate from a solution. Describe how to do this.</p>`,
     a:`<ul><li>Heat the solution to evaporate some of the water until it reaches the crystallisation point (crystals form on a cold glass rod).</li><li>Leave it to cool so crystals form.</li><li>Filter to collect the crystals, then wash with a little cold distilled water.</li><li>Dry them between filter papers or in a warm oven.</li></ul>`}]},
  ap:{tab:"AP",items:[
    {l:"FR",k:"Free-response style",t:"Unit 8: acids and bases",q:`<p class="ask">A 0.100 M solution of a weak acid HA has a pH of 3.00. Calculate K<sub>a</sub> for HA.</p>`,
     a:`<ul><li>[H<sub>3</sub>O<sup>+</sup>] = 10<sup>−3.00</sup> = 1.0 × 10<sup>−3</sup> M = [A<sup>−</sup>]</li><li>[HA] at equilibrium = 0.100 − 0.0010 = 0.099 M</li><li>K<sub>a</sub> = (1.0 × 10<sup>−3</sup>)<sup>2</sup> ÷ 0.099 = <b>1.0 × 10<sup>−5</sup></b></li></ul><p>Show the expression for K<sub>a</sub> and substitute values: both earn points.</p>`},
    {l:"MC",k:"Multiple-choice style",t:"Unit 5: kinetics",q:`<p class="ask">Doubling the concentration of reactant X doubles the initial rate. Doubling the concentration of Y has no effect. What is the rate law?</p><ol class="opts"><li>A. rate = k[X][Y]</li><li>B. rate = k[X]</li><li>C. rate = k[X]<sup>2</sup></li><li>D. rate = k[Y]</li></ol>`,
     a:`<p><b>B.</b> Rate is first order in X (doubling X doubles the rate) and zero order in Y (no effect), so Y does not appear in the rate law.</p>`}]}
};

const playlists=[
  {s:"Dp",c:"#B38A2E",t:"IB Diploma Chemistry",d:"Topic-by-topic lessons for IB Diploma Chemistry, SL and HL.",u:"https://www.youtube.com/playlist?list=PLc94W6PrAiLw"},
  {s:"My",c:"#2a9d8f",t:"MYP Explained",d:"How MYP Years 4 and 5 work: criteria, grades, eAssessment and chemistry.",u:"https://youtu.be/rgAEuVvff9Y"},
  {s:"Nb",c:"#e76f51",t:"Nobel Prize in Chemistry",d:"The stories and science behind Nobel Prize-winning chemistry, explained simply.",u:"https://www.youtube.com/playlist?list=PLSOSx1xGyNww"},
  {s:"Lf",c:"#8e5bb5",t:"Lifestyle chemistry",d:"The chemistry hidden in daily life: food, home, health and more.",u:"https://www.youtube.com/playlist?list=PLetLTh8tP6rE"}
];

const sims=[
  {s:"Au",c:"#e76f51",t:"Gold foil experiment",d:"Fire alpha particles at gold foil and see why Rutherford changed the model of the atom.",u:"sims/rutherford.html",k:"myp",n:"MYP Year 4 · Unit 1"},
  {s:"Ba",c:"#2F74B5",t:"Build an atom",d:"Add protons, neutrons and electrons, and watch the element, mass and charge change.",u:"sims/build-an-atom.html",k:"myp",n:"MYP Year 4 · Unit 1"},
  {s:"Im",c:"#2a9d8f",t:"Isotope mixer",d:"Mix isotopes and see how relative atomic mass is worked out.",u:"sims/isotope-mixer.html",k:"myp",n:"MYP Year 4 · Unit 1"},
  {s:"Pe",c:"#8e5bb5",t:"Periodic table explorer",d:"Explore the elements, groups, periods and trends across the periodic table.",u:"sims/periodic-explorer.html",k:"myp",n:"MYP Year 4 · Unit 1"},
  {s:"Bb",c:"#1D7A8C",t:"Bond builder",d:"Pick two elements, predict the bond and watch the dot-and-cross diagram form.",u:"sims/bond-builder.html",k:"myp",n:"MYP Year 4 · Unit 2"},
  {s:"Fm",c:"#C2571A",t:"Ionic formula machine",d:"Balance the charges on ions to build the formulae of ionic compounds.",u:"sims/formula-machine.html",k:"myp",n:"MYP Year 4 · Unit 2"},
  {s:"Sd",c:"#7A5C99",t:"Structure detective",d:"Test eight mystery solids and use the evidence to work out their structures.",u:"sims/properties-lab.html",k:"myp",n:"MYP Year 4 · Unit 2"},
  {s:"Ec",c:"#B38A2E",t:"Element, compound or mixture?",d:"Classify particle diagrams as elements, compounds or mixtures, with instant feedback.",u:"sims/s1-1-element-compound-mixture.html",k:"dp",n:"IB Diploma · Structure 1.1"},
  {s:"Hc",c:"#1E3160",t:"Heating curve explorer",d:"Heat or cool water from ice to steam and watch the particles and the temperature graph.",u:"sims/s1-1-heating-curve.html",k:"dp",n:"IB Diploma · Structure 1.1"},
  {s:"Ms",c:"#5B3FA6",t:"Mass spectrum explorer",d:"Read mass spectra (HL), compare isotopes and work out relative atomic mass.",u:"sims/s1-2-mass-spectrum.html",k:"dp",n:"IB Diploma · Structure 1.2"},
  {s:"El",c:"#A3306B",t:"Electron configuration builder",d:"Fill orbital diagrams for the first 36 elements, then check your own.",u:"sims/s1-3-electron-configuration.html",k:"dp",n:"IB Diploma · Structure 1.3"},
  {s:"Mm",c:"#1E7A4C",t:"Mole map",d:"Convert between mass, amount, particles and concentration, then practise.",u:"sims/s1-4-mole-map.html",k:"dp",n:"IB Diploma · Structure 1.4"},
  {s:"Gl",c:"#B4561A",t:"Gas law lab",d:"Change pressure, volume, temperature and amount of gas, then plot your results.",u:"sims/s1-5-gas-law-lab.html",k:"dp",n:"IB Diploma · Structure 1.5"},
  {s:"If",c:"#2A6F97",t:"Ionic formula builder",d:"Balance the charges on ions, including polyatomic ions, then take the naming quiz.",u:"sims/s2-1-ionic-formula-builder.html",k:"dp",n:"IB Diploma · Structure 2.1"},
  {s:"Rf",c:"#8A3FA0",t:"Chromatography lab",d:"Run a mixed ink in three solvents, work out Rf values and identify the dyes.",u:"sims/s2-2-chromatography-lab.html",k:"dp",n:"IB Diploma · Structure 2.2"},
  {s:"Ml",c:"#8C6A1B",t:"Metal lattice lab",d:"Apply a voltage, hit the lattice with a hammer and compare three metals.",u:"sims/s2-3-metal-lattice-lab.html",k:"dp",n:"IB Diploma · Structure 2.3"},
  {s:"Bt",c:"#1F7A6B",t:"Bonding triangle plotter",d:"Plot two elements by electronegativity and predict the type of bonding.",u:"sims/s2-4-bonding-triangle.html",k:"dp",n:"IB Diploma · Structure 2.4"}
];

const faqs=[
  ["Students",[
    ["Is everything free?","Yes. Slides, worksheets, practice questions and videos are free. Only one-to-one online classes are paid."],
    ["What's available right now?","The MYP and IB Diploma orientation videos and slides, plus the first MYP and IB Diploma worksheets and exam-style practice papers with mark schemes. Lesson slides are open for MYP Year 4 Units 1 and 2, and IB Diploma Structure 1.1 to 2.1, with more being added topic by topic. IGCSE and AP are coming soon."],
    ["My school teaches the topics in a different order. Can I still use this?","Yes. Every topic stands on its own, so jump to the one your class is on."],
    ["How should I use a lesson?","Watch the video and pause at each question to try it yourself. Then do the worksheet and finish with the practice questions."]]],
  ["Parents",[
    ["Is this run by the IB, Cambridge or the College Board?","No. Prapulla's Alchemy is independent. The resources follow the published syllabuses, but no exam board endorses them."],
    ["How do one-to-one classes work?","Lessons are live and online, planned around your child's syllabus, exam dates and weaker topics. Send an enquiry and you'll get a reply with available times and fees."],
    ["How can I follow my child's progress?","Each course tab shows how the course is assessed, so you can understand grades and reports. In one-to-one classes, progress is shared with parents."],
    ["Is my child's information safe?","Enquiries are only used to reply to you. Student names and photos are never shared publicly."]]],
  ["Teachers",[
    ["Can I use these resources in my classes?","Yes. You can show the slides from this website in class and share the links with your students. Please don't copy, sell or re-upload them; share a link to this site instead. For school or department use, email prapullasalchemy@gmail.com."],
    ["Do the resources match the current syllabuses?","IB Diploma topics follow the current Structure and Reactivity guide, IGCSE follows Cambridge 0620, and AP follows the nine-unit course framework. MYP units are a suggested route, since every MYP school plans its own."],
    ["Can we work together?","For workshops, collaboration or feedback, email prapullasalchemy@gmail.com."]]]
];

const link = (sel, url, note) => {
  document.querySelectorAll(sel).forEach(a => {
    if (url) { a.href = url; if (!url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; } }
    else if (a.classList.contains('btn')) a.setAttribute('aria-disabled','true');
  });
  if (url) document.querySelectorAll(note).forEach(n => n.remove());
};

// ---------- Pages ----------
const PAGES = {myp:"myp.html", dp:"ibdp.html", igcse:"igcse.html", ap:"ap.html"};
const ORDER = ["myp","dp","igcse","ap"];
const COLORS = ["#2F74B5","#2a9d8f","#e76f51","#8e5bb5"];
const HOME = {
  myp:{s:"My", line:"Years 4 and 5 sciences: eight units across two years, assessed on criteria A to D.", status:"Live: orientation, Unit 1 and Unit 2 slides, worksheets"},
  dp:{s:"Dp", line:"Chemistry SL and HL, organised by the Structure and Reactivity themes.", status:"Live: orientation, Structure 1.1 to 2.1 slides, Structure 1 and 2 simulations, worksheets"},
  igcse:{s:"Ig", line:"Cambridge IGCSE Chemistry (0620): all twelve topics, Core and Extended.", status:"Coming soon"},
  ap:{s:"Ap", line:"All nine units of the AP Chemistry course framework.", status:"Coming soon"}
};
// Resources for each course page: [title, text, link, button]
const RES = {
  myp:[["Slides","Lesson slides for each part of every unit.","slides.html#myp","View the slides"],["Worksheets","Worksheets, exam-style practice, answer keys and mark schemes.","worksheets.html#myp","Open the worksheets"],["Simulations","Try the experiments yourself in your browser.","#sims","Try a simulation"],["Video lessons","Video walkthroughs of the lessons, added as they are recorded.","https://www.youtube.com/@prapullasalchemy","Watch on YouTube"]],
  dp:[["Slides","Lesson slides for each topic in the guide.","slides.html#dp","View the slides"],["Worksheets","Worksheets, Paper 1 and 2 style practice, answers and markschemes.","worksheets.html#dp","Open the worksheets"],["Simulations","Interactive simulations for Structure 1 and Structure 2, with more to come.","#sims","Try a simulation"],["Video lessons","The IB Diploma Chemistry playlist on YouTube.","https://www.youtube.com/playlist?list=PLc94W6PrAiLw","Watch the playlist"]],
  igcse:[["Coming soon","Slides, worksheets and Paper 2, 4 and 6 style practice for every topic.","https://www.youtube.com/@prapullasalchemy?sub_confirmation=1","Subscribe to hear first"]],
  ap:[["Coming soon","Slides, worksheets and multiple-choice and free-response practice for every unit.","https://www.youtube.com/@prapullasalchemy?sub_confirmation=1","Subscribe to hear first"]]
};
const $ = id => document.getElementById(id);
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';

// Home: course cards
if ($('coursecards')) $('coursecards').innerHTML = ORDER.map(k => {const c=courses[k], h=HOME[k];
  return `<a class="ccard${k==='dp'?' dpc':''}" href="${PAGES[k]}"><span class="sym">${h.s}</span><h3>${c.tab==='MYP 4 & 5'?'MYP Years 4 & 5':c.tab}</h3><p>${h.line}</p><span class="st">${h.status}</span><span class="go">Open ${c.tab==='MYP 4 & 5'?'MYP':c.tab} →</span></a>`}).join('');

// Course page
const K = document.body.dataset.course;
if (K && courses[K]) {
  const c = courses[K]; let n = 0;
  $('c-name').textContent = c.name;
  $('c-sub').textContent = c.sub;
  $('c-bars').innerHTML = `<b>${c.as.title}</b>${c.as.rows.map(([l,p])=>`<div><small>${l}</small><div class="bar"><i style="width:${p*0.85}%"></i><span>${p}%</span></div></div>`).join('')}<small>${c.as.note}</small>`;
  const I = c.intro;
  if (I) $('c-intro').innerHTML = `<div class="intro" id="start"><a class="ithumb" href="slides.html#${I.deck}" aria-label="View the slides"><img src="decks/${I.deck}/t01.webp" alt="" width="320" height="180"></a><div><h3>${I.title}</h3><p>${I.text}</p><div class="row"><a class="btn gold" href="${I.video}" target="_blank" rel="noopener">Watch on YouTube</a><a class="btn ghost" href="slides.html#${I.deck}">View the slides</a></div></div></div>`;
  $('c-tiles').innerHTML = c.groups.map(([g,items])=>`<div class="year">${g}</div><div class="tiles${c.six?' six':''}">`+items.map(([s,t,d,st])=>{n++;return `<article class="tile${c.six?' sm':''}${st?' next':''}" style="--c:${COLORS[(n-1)%4]}"><span class="n">${K==='myp'||K==='ap'?'Unit '+n:K==='dp'?'Theme':'Topic '+n}</span><span class="sym">${s}</span><h3>${t}</h3>${d?`<p>${d}</p>`:''}<span class="st">${st||'Coming soon'}</span></article>`}).join('')+`</div>`).join('');
  $('weekly').innerHTML = c.weekly;
  const ICON = {Slides:'<rect x="2.5" y="4" width="19" height="13" rx="1.5"/><path d="M12 17v3.5M8 20.5h8M10 8.5l4 2-4 2z"/>',Worksheets:'<path d="M18 9V5l-3-3H5v20h7M8 8h6M8 12h5M8 16h3M14 21l.6-3 5.4-5.4 2.2 2.2-5.4 5.4z"/>',Simulations:'<path d="M9 2.5h6M10 2.5v6L4.5 19a2 2 0 0 0 1.8 2.9h11.4a2 2 0 0 0 1.8-2.9L14 8.5v-6M7 15h10"/>','Video lessons':'<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>'};
const icon = t => `<svg class="bk-ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[t]||'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'}</svg>`;
$('c-res').innerHTML = RES[K].map(([t,d,u,b])=>`<a class="rcard" href="${u}"${ext(u)}>${icon(t)}<h3>${t}</h3><p>${d}</p><span class="go">${b}</span></a>`).join('');
  const P = practice[K];
  $('crit').innerHTML = P.items.map(q=>`<article class="q"><header><span class="hexl">${q.l}</span><div><small>${q.k}</small><h3>${q.t}</h3></div></header>${q.q}<details><summary>Show a model answer</summary>${q.a}</details></article>`).join('');
  if ($('scale')) $('scale').style.display = P.scale ? '' : 'none';
  document.querySelectorAll('.cnav a').forEach(a => { if (a.getAttribute('href') === PAGES[K]) a.setAttribute('aria-current','page'); });
}

if ($('simlist')) $('simlist').innerHTML = sims.filter(p=>!K||p.k===K).map(p=>`<a class="tile pl" style="--c:${p.c}" href="${p.u}"><span class="n">${p.n}</span><span class="sym">${p.s}</span><h3>${p.t}</h3><p>${p.d}</p><span class="go">Open the simulation</span></a>`).join('');
if ($('plist')) $('plist').innerHTML = playlists.map((p,i)=>`<a class="tile pl" style="--c:${p.c}" href="${p.u}" target="_blank" rel="noopener"><span class="n">Series ${i+1}</span><span class="sym">${p.s}</span><h3>${p.t}</h3><p>${p.d}</p><span class="go">Watch on YouTube</span></a>`).join('');
if ($('faqs')) $('faqs').innerHTML = faqs.map(([g,qs])=>`<div><h3>${g}</h3>${qs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`).join('');
const chips = (id,arr) => { if ($(id)) $(id).innerHTML = arr.map(x=>`<span>${x}</span>`).join(''); };
chips('curr',["IB Diploma","IB MYP","IGCSE","AP","A and AS Level","Sixth Form","Year 13","VCE","CBSE 11 and 12","British curriculum"]);
chips('sch',["India","Japan","Russia"]);
chips('ctry',["United Kingdom","France","Singapore","United Arab Emirates","Saudi Arabia","Australia","Japan","Indonesia","Canada","India"]);
link('.js-channel', LINKS.channel, '.js-channel-note');
link('.js-contact', LINKS.contact, '.js-contact-note');
}
