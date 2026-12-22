// Worksheet list, used by worksheets.html.
// Each sheet's page images live in worksheets/<id>/01.webp, 02.webp ... (view-only; never add the PDFs here).
// Each sheet folder also needs thumb.webp (480x300, top of page 1) and NN-m.webp (900 px wide) for every page: run tools/make_web_images.py.
// To add a sheet: copy its images in, run the tool, then add an entry. "for" is the course tab ("dp" also gives the navy and gold theme). "pair" links questions and answers to each other.
window.PA = {
  COURSES: [["myp", "MYP 4 & 5"], ["dp", "IB Diploma"]],
  GROUPS: [["questions", "Worksheets and practice papers"], ["answers", "Answer keys and mark schemes"]],
  SHEETS: {
    "y4u1-p1-worksheet": {for:"myp", kind:"questions", title:"Worksheet: Atomic structure", course:"MYP Year 4 · Unit 1, Part 1", info:"4 pages · 40 marks", n:4, pair:"y4u1-p1-answers",
      links:[["Gold foil experiment simulation", "sims/rutherford.html"]]},
    "y4u1-practice": {for:"myp", kind:"questions", title:"Unit 1 exam-style practice", course:"MYP Year 4 · Unit 1", info:"5 pages · 40 marks · 50 minutes · Criteria A to D", n:5, pair:"y4u1-practice-markscheme"},
    "y4u1-p1-answers": {for:"myp", kind:"answers", title:"Answer key: Atomic structure", button:"Check your answers", course:"MYP Year 4 · Unit 1, Part 1", info:"2 pages · Worked answers", n:2, pair:"y4u1-p1-worksheet"},
    "y4u1-practice-markscheme": {for:"myp", kind:"answers", title:"Mark scheme: Unit 1 exam-style practice", button:"See the mark scheme", course:"MYP Year 4 · Unit 1", info:"3 pages · Includes a model answer", n:3, pair:"y4u1-practice"},
    "dp-s1-1-worksheet": {for:"dp", kind:"questions", title:"Worksheet: Particulate nature of matter", course:"IB Diploma · Structure 1.1 · SL and HL", info:"4 pages · 40 marks", n:4, pair:"dp-s1-1-answers"},
    "dp-s1-1-practice": {for:"dp", kind:"questions", title:"Structure 1.1 exam-style practice", course:"IB Diploma · Structure 1.1 · SL and HL", info:"5 pages · 30 marks · 50 minutes · Paper 1 and 2 style", n:5, pair:"dp-s1-1-practice-markscheme"},
    "dp-s1-1-answers": {for:"dp", kind:"answers", title:"Answer key: Particulate nature of matter", button:"Check your answers", course:"IB Diploma · Structure 1.1 · SL and HL", info:"3 pages · Worked answers", n:3, pair:"dp-s1-1-worksheet"},
    "dp-s1-1-practice-markscheme": {for:"dp", kind:"answers", title:"Markscheme: Structure 1.1 exam-style practice", button:"See the markscheme", course:"IB Diploma · Structure 1.1 · SL and HL", info:"3 pages · Reasons for every multiple-choice answer", n:3, pair:"dp-s1-1-practice"}
  }
};
