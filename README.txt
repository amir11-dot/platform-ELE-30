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
- Total questions: 2213 (2209 auto-graded, 4 ungraded missing Fig. 2)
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
  * Source key mismatch MAT24-Q2-20 resolved in the 2026-12-31 audit (set to A: Photoconductive cell).

- Full answer-key & OCR audit (2026-12-31):
  * Fixed 3 wrong answer keys: ENERGYMID23-E-02 (D->C), ENERGYMID23-E-19 (C->B),
    MAT24-Q2-20 (D->A).
  * Flagged 8 ambiguous / duplicate-option / impossible-key items as ungraded (null):
    ENERGYMID24-E-23, ENERGYMID23-E-21, ENERGYMID22-Q05, MAT25-Q1-40, MAT26-Q2-40,
    MAT24-Q2-15, MAT25-Q1-25, MAT26-Q2-19.
  * Fixed wrong/placeholder explanations: MAT24-Q1-16, MAT25-Q1-35, MAT26-Q2-29.
  * Fixed OCR typos in choices/prompts: MAT25-Q1-17/Q2-24, MAT25-Q1-06/Q2-12,
    MAT25-Q1-34/Q2-28, MAT25-Q1-47/Q2-47, MAT25-Q1-49/Q2-49, MAT25-Q1-28/Q2-34.

- Nearest-answer update + under-question note UI (2026-12-31):
  * Assigned nearest/best answers to all 23 real-choice previously ungraded items
    (2209/2213 auto-graded; only CIRCMID23COM-11..14 remain null due to missing Fig. 2).
  * Added `nearestNote` rendered directly under the question stem: non-spoiler warning
    during active exams / unrevealed Question Bank cards, and full explanation directly
    under the question in Answer Review & revealed Question Bank cards.
  * Cleaned stray control characters in ENERGY2022-36 explanation.
