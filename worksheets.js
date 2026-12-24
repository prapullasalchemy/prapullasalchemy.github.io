// Worksheet list, used by worksheets.html.
// Each sheet's page images live in worksheets/<id>/01.webp, 02.webp ... (view-only; never add the PDFs here).
// Each sheet folder also needs NN-m.webp (900 px wide) for every page: run tools/make_web_images.py.
// To add a sheet: copy its images in, run the tool, then add an entry. "for" is the course tab ("dp" also gives the navy and gold theme). "kind" is the group, "unit" the heading and "no" the short label in front of the name. "pair" links questions and answers to each other.
window.PA = {
  COURSES: [["myp", "MYP 4 & 5"], ["dp", "IB Diploma"]],
  GROUPS: [["questions", "Worksheets"], ["papers", "Exam-style papers"], ["answers", "Answer keys and mark schemes"]],
  // Headings inside each group, in teaching order. A heading only shows once it has a sheet.
  UNITS: {
    myp: [["y4u1", "Year 4 · Unit 1: Atoms and the periodic table"], ["y4u2", "Year 4 · Unit 2: Bonding"], ["y4u3", "Year 4 · Unit 3: Chemical reactions"], ["y4u4", "Year 4 · Unit 4: Acids and bases"],
      ["y5u1", "Year 5 · Unit 1: The mole"], ["y5u2", "Year 5 · Unit 2: Rates and energy"], ["y5u3", "Year 5 · Unit 3: Redox and electrochemistry"], ["y5u4", "Year 5 · Unit 4: Organic and environmental chemistry"]],
    dp: [["s1", "Structure 1: Models of the particulate nature of matter"], ["s2", "Structure 2: Models of bonding and structure"], ["s3", "Structure 3: Classification of matter"],
      ["r1", "Reactivity 1: What drives chemical reactions?"], ["r2", "Reactivity 2: How much, how fast and how far?"], ["r3", "Reactivity 3: What are the mechanisms of chemical change?"]]
  },
  SHEETS: {
    "y4u1-p1-worksheet": {for:"myp", unit:"y4u1", no:"Part 1", kind:"questions", title:"Worksheet: Atomic structure", course:"MYP Year 4 · Unit 1, Part 1", info:"4 pages · 40 marks", n:4, pair:"y4u1-p1-answers",
      links:[["Gold foil experiment simulation", "sims/rutherford.html"]]},
    "y4u1-p2-worksheet": {for:"myp", unit:"y4u1", no:"Part 2", kind:"questions", title:"Worksheet: Isotopes and ions", course:"MYP Year 4 · Unit 1, Part 2", info:"4 pages · 40 marks", n:4, pair:"y4u1-p2-answers",
      links:[["Isotope Mixer simulation", "sims/isotope-mixer.html"]]},
    "y4u1-p3-worksheet": {for:"myp", unit:"y4u1", no:"Part 3", kind:"questions", title:"Worksheet: The periodic table", course:"MYP Year 4 · Unit 1, Part 3", info:"5 pages · 40 marks", n:5, pair:"y4u1-p3-answers",
      links:[["Periodic Table Explorer simulation", "sims/periodic-explorer.html"]]},
    "y4u1-practice": {for:"myp", unit:"y4u1", no:"Paper 1", kind:"papers", title:"Unit 1 exam-style practice, Paper 1", course:"MYP Year 4 · Unit 1", info:"5 pages · 40 marks · 50 minutes · Criteria A to D", n:5, pair:"y4u1-practice-markscheme"},
    "y4u1-practice-2": {for:"myp", unit:"y4u1", no:"Paper 2", kind:"papers", title:"Unit 1 exam-style practice, Paper 2", course:"MYP Year 4 · Unit 1", info:"6 pages · 40 marks · 50 minutes · Criteria A to D", n:6, pair:"y4u1-practice-2-markscheme"},
    "y4u1-p1-answers": {for:"myp", unit:"y4u1", no:"Part 1", kind:"answers", title:"Answer key: Atomic structure", button:"Check your answers", course:"MYP Year 4 · Unit 1, Part 1", info:"2 pages · Worked answers", n:2, pair:"y4u1-p1-worksheet"},
    "y4u1-p2-answers": {for:"myp", unit:"y4u1", no:"Part 2", kind:"answers", title:"Answer key: Isotopes and ions", button:"Check your answers", course:"MYP Year 4 · Unit 1, Part 2", info:"3 pages · Worked answers", n:3, pair:"y4u1-p2-worksheet"},
    "y4u1-p3-answers": {for:"myp", unit:"y4u1", no:"Part 3", kind:"answers", title:"Answer key: The periodic table", button:"Check your answers", course:"MYP Year 4 · Unit 1, Part 3", info:"3 pages · Worked answers", n:3, pair:"y4u1-p3-worksheet"},
    "y4u1-practice-markscheme": {for:"myp", unit:"y4u1", no:"Paper 1", kind:"answers", title:"Mark scheme: Unit 1 exam-style practice, Paper 1", button:"See the mark scheme", course:"MYP Year 4 · Unit 1", info:"3 pages · Includes a model answer", n:3, pair:"y4u1-practice"},
    "y4u1-practice-2-markscheme": {for:"myp", unit:"y4u1", no:"Paper 2", kind:"answers", title:"Mark scheme: Unit 1 exam-style practice, Paper 2", button:"See the mark scheme", course:"MYP Year 4 · Unit 1", info:"3 pages · Includes a model answer", n:3, pair:"y4u1-practice-2"},
    "y4u2-p1-worksheet": {for:"myp", unit:"y4u2", no:"Part 1", kind:"questions", title:"Worksheet: Ionic bonding", course:"MYP Year 4 · Unit 2, Part 1", info:"4 pages · 40 marks", n:4, pair:"y4u2-p1-answers"},
    "y4u2-p2-worksheet": {for:"myp", unit:"y4u2", no:"Part 2", kind:"questions", title:"Worksheet: Covalent bonding", course:"MYP Year 4 · Unit 2, Part 2", info:"4 pages · 40 marks", n:4, pair:"y4u2-p2-answers"},
    "y4u2-practice": {for:"myp", unit:"y4u2", no:"Paper 1", kind:"papers", title:"Unit 2 exam-style practice: Paper 1", course:"MYP Year 4 · Unit 2", info:"6 pages · 40 marks · 50 minutes · Criteria A to D", n:6, pair:"y4u2-practice-markscheme"},
    "y4u2-p1-answers": {for:"myp", unit:"y4u2", no:"Part 1", kind:"answers", title:"Answer key: Ionic bonding", button:"Check your answers", course:"MYP Year 4 · Unit 2, Part 1", info:"3 pages · Worked answers", n:3, pair:"y4u2-p1-worksheet"},
    "y4u2-p2-answers": {for:"myp", unit:"y4u2", no:"Part 2", kind:"answers", title:"Answer key: Covalent bonding", button:"Check your answers", course:"MYP Year 4 · Unit 2, Part 2", info:"3 pages · Worked answers", n:3, pair:"y4u2-p2-worksheet"},
    "y4u2-practice-markscheme": {for:"myp", unit:"y4u2", no:"Paper 1", kind:"answers", title:"Mark scheme: Unit 2 exam-style practice, Paper 1", button:"See the mark scheme", course:"MYP Year 4 · Unit 2", info:"4 pages · Includes a model answer", n:4, pair:"y4u2-practice"},
    "dp-s1-1-worksheet": {for:"dp", unit:"s1", no:"S1.1", kind:"questions", title:"Worksheet: Particulate nature of matter", course:"IB Diploma · Structure 1.1 · SL and HL", info:"4 pages · 40 marks", n:4, pair:"dp-s1-1-answers"},
    "dp-s1-1-practice": {for:"dp", unit:"s1", no:"S1.1", kind:"papers", title:"Structure 1.1 exam-style practice", course:"IB Diploma · Structure 1.1 · SL and HL", info:"5 pages · 30 marks · 50 minutes · Paper 1 and 2 style", n:5, pair:"dp-s1-1-practice-markscheme"},
    "dp-s1-2-worksheet": {for:"dp", unit:"s1", no:"S1.2", kind:"questions", title:"Worksheet: The nuclear atom", course:"IB Diploma · Structure 1.2 · SL and HL", info:"4 pages · SL 30 marks · HL 40 marks", n:4, pair:"dp-s1-2-answers"},
    "dp-s1-3-worksheet": {for:"dp", unit:"s1", no:"S1.3", kind:"questions", title:"Worksheet: Electron configurations", course:"IB Diploma · Structure 1.3 · SL and HL", info:"4 pages · SL 30 marks · HL 40 marks", n:4, pair:"dp-s1-3-answers"},
    "dp-s1-3-practice": {for:"dp", unit:"s1", no:"S1.2, 1.3", kind:"papers", title:"Structure 1.2 and 1.3 exam-style practice", course:"IB Diploma · Structure 1.2 and 1.3 · SL and HL", info:"5 pages · SL 30 marks · HL 38 marks · Paper 1 and 2 style", n:5, pair:"dp-s1-3-practice-markscheme"},
    "dp-s1-1-answers": {for:"dp", unit:"s1", no:"S1.1", kind:"answers", title:"Answer key: Particulate nature of matter", button:"Check your answers", course:"IB Diploma · Structure 1.1 · SL and HL", info:"3 pages · Worked answers", n:3, pair:"dp-s1-1-worksheet"},
    "dp-s1-1-practice-markscheme": {for:"dp", unit:"s1", no:"S1.1", kind:"answers", title:"Markscheme: Structure 1.1 exam-style practice", button:"See the markscheme", course:"IB Diploma · Structure 1.1 · SL and HL", info:"3 pages · Reasons for every multiple-choice answer", n:3, pair:"dp-s1-1-practice"},
    "dp-s1-2-answers": {for:"dp", unit:"s1", no:"S1.2", kind:"answers", title:"Answer key: The nuclear atom", button:"Check your answers", course:"IB Diploma · Structure 1.2 · SL and HL", info:"2 pages · Worked answers", n:2, pair:"dp-s1-2-worksheet"},
    "dp-s1-3-answers": {for:"dp", unit:"s1", no:"S1.3", kind:"answers", title:"Answer key: Electron configurations", button:"Check your answers", course:"IB Diploma · Structure 1.3 · SL and HL", info:"2 pages · Worked answers", n:2, pair:"dp-s1-3-worksheet"},
    "dp-s1-3-practice-markscheme": {for:"dp", unit:"s1", no:"S1.2, 1.3", kind:"answers", title:"Markscheme: Structure 1.2 and 1.3 exam-style practice", button:"See the markscheme", course:"IB Diploma · Structure 1.2 and 1.3 · SL and HL", info:"3 pages · Reasons for every multiple-choice answer", n:3, pair:"dp-s1-3-practice"},
    "dp-s1-4-worksheet": {for:"dp", unit:"s1", no:"S1.4", kind:"questions", title:"Worksheet: The mole", course:"IB Diploma · Structure 1.4 · SL and HL", info:"4 pages · 40 marks", n:4, pair:"dp-s1-4-answers"},
    "dp-s1-5-worksheet": {for:"dp", unit:"s1", no:"S1.5", kind:"questions", title:"Worksheet: Ideal gases", course:"IB Diploma · Structure 1.5 · SL and HL", info:"4 pages · 40 marks", n:4, pair:"dp-s1-5-answers"},
    "dp-s1-4-practice": {for:"dp", unit:"s1", no:"S1.4", kind:"papers", title:"Structure 1.4 exam-style practice", course:"IB Diploma · Structure 1.4 · SL and HL", info:"5 pages · 30 marks · 50 minutes · Paper 1 and 2 style", n:5, pair:"dp-s1-4-practice-markscheme"},
    "dp-s1-4-answers": {for:"dp", unit:"s1", no:"S1.4", kind:"answers", title:"Answer key: The mole", button:"Check your answers", course:"IB Diploma · Structure 1.4 · SL and HL", info:"2 pages · Worked answers", n:2, pair:"dp-s1-4-worksheet"},
    "dp-s1-4-practice-markscheme": {for:"dp", unit:"s1", no:"S1.4", kind:"answers", title:"Markscheme: Structure 1.4 exam-style practice", button:"See the markscheme", course:"IB Diploma · Structure 1.4 · SL and HL", info:"2 pages · Reasons for every multiple-choice answer", n:2, pair:"dp-s1-4-practice"},
    "dp-s1-5-answers": {for:"dp", unit:"s1", no:"S1.5", kind:"answers", title:"Answer key: Ideal gases", button:"Check your answers", course:"IB Diploma · Structure 1.5 · SL and HL", info:"2 pages · Worked answers", n:2, pair:"dp-s1-5-worksheet"},
  }
};
