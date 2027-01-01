ELE 30s — Textbook Equation Readability Fix (update only)

Replace these two files at the same paths in your current GitHub repository:
  app.js
  style.css

No other files needed. Do not upload this ZIP directly to GitHub Pages.
Extract and upload the two files inside it.

Changes:
- Proper indexed variables: P(final) -> P with "final" in a subscript.
- Source fractions such as m(total) R T(final) / V(total) become proper textbook fractions.
- Multi-step equations are placed on separate aligned lines in study solutions.
- Engineering units are upright and compact: kJ/(kg·K), not tall stacked unit fractions.
- Chemical formulas, exponents, numeric ratios, Greek symbols display correctly.
- Keeps existing questions/solutions, answers, digital study layout, and source diagrams.
- Boards of Eng. Nada retain their previous layout.

Validation:
- JavaScript syntax passed.
- 70 practice-sheet questions and 42 lecture example items tested with MathJax (1,179 formulas, 0 renderer errors).
- Live browser visual test was not available; math rendering tested offline using MathJax.
