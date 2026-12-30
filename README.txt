ELE 30s — Normal One Exam Studio (Updated 2026-12-30)
=====================================================
- Brand / Header: ELE 30s (Normal One Exam Studio)
- 8 Academic Term Sections (4 Years x 2 Terms):
  01. 1st Term 1  (ACTIVE — Math 3, Energy Issues, Circuits 1, Thermo & Fluids, Electrical Materials, Electronics)
  02. 1st Term 2  (Ready for uploads)
  03. 2nd Term 1  (Ready for uploads)
  04. 2nd Term 2  (Ready for uploads)
  05. 3rd Term 1  (Ready for uploads)
  06. 3rd Term 2  (Ready for uploads)
  07. 4th Term 1  (Ready for uploads)
  08. 4th Term 2  (Ready for uploads)
- Total digital exams/practice sets: 85
- Total questions: 2213 (2194 auto-graded, 19 flagged ungraded)
- True/False ordering: 24/24 verified ['True', 'False'] in data & locked in app.js
- Positional choices ('Both A and B', 'All other answers', etc.) locked against shuffling
- Added energy_bank_102.js (102 solved MCQs from Energy_Issues_Bank.pdf; Q96 mismatch & 3 disputed items excluded)
- Fixed ELXMID24-16 from ['False','True'] (ans=1) to ['True','False'] (ans=0)
- Fixed ENERGYMID26M2 count in EXAM_COVERAGE.csv: 25
- Fixed truncated @import line at top of style.css
- Moved MIDPDF026 & MIDPDF035 into collapsible drawer under digital MCQ midterms
- Removed duplicate MIDPDF035 key in displayExamTitle & cleaned raw folder path text

- Meta-choice arrangement & shuffle-lock audit (2026-12-30):
  * Rearranged 8 questions (updating answer indices accurately):
    ENERGY2024-17, ENERGY2024-31, ENERGY2025-16, ELXMID26-X-14,
    THERMOMID24-02, TF-24-019, TF-25-034, TF-26-036.
  * Strengthened isOrderLockedQ() in app.js to lock 163 total questions (incl. 24 T/F)
    covering 'All of the other answers', 'All of these', 'No one of the above',
    'Any of the above', 'Not applicable', standalone 'none', 'Nothing...', 'Neither...', and 'Both...' combos.
  * Flagged source key mismatch (unchanged): MAT24-Q2-20 marks D ('Any of the above')
    vs MAT25-Q2-19 / MAT26-Q1-19 marking A ('Photoconductive cell').
