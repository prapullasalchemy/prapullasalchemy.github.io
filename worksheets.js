// Worksheet list, used by index.html and worksheets.html.
// Each sheet's page images live in worksheets/<id>/01.webp, 02.webp ... (view-only; never add the PDFs here).
// To add a sheet: copy its images in, then add an entry. "pair" links questions and answers to each other.
window.PA = {
  GROUPS: [["questions", "Worksheets and practice papers"], ["answers", "Answer keys and mark schemes"]],
  SHEETS: {
    "y4u1-p1-worksheet": {kind:"questions", title:"Worksheet: Atomic structure", course:"MYP Year 4 · Unit 1, Part 1", info:"4 pages · 40 marks", n:4, pair:"y4u1-p1-answers",
      links:[["Gold foil experiment simulation", "sims/rutherford.html"]]},
    "y4u1-practice": {kind:"questions", title:"Unit 1 exam-style practice", course:"MYP Year 4 · Unit 1", info:"5 pages · 40 marks · 50 minutes · Criteria A to D", n:5, pair:"y4u1-practice-markscheme"},
    "y4u1-p1-answers": {kind:"answers", title:"Answer key: Atomic structure", button:"Check your answers", course:"MYP Year 4 · Unit 1, Part 1", info:"2 pages · Worked answers", n:2, pair:"y4u1-p1-worksheet"},
    "y4u1-practice-markscheme": {kind:"answers", title:"Mark scheme: Unit 1 exam-style practice", button:"See the mark scheme", course:"MYP Year 4 · Unit 1", info:"3 pages · Includes a model answer", n:3, pair:"y4u1-practice"}
  }
};
