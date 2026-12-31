(() => {
'use strict';

const Q = window.EXAM_QUESTIONS || [];

const $ = s => document.querySelector(s);
const root = $('#screen');
const BASE_EXAMS = [
  {"id": "MATHMID26DE", "name": "Mid D.F 2026.pdf", "tag": "2026 / MIDTERM / D.E. & LAPLACE", "symbol": "∑", "desc": "Verified digital rebuild of the Nov 2026 Differential Equations & Laplace midterm (10 MCQs; 4 reordered models consolidated).", "theme": "lime", "professor": "Dr. Ahmed Abd Elkhalek", "minutes": 20},
  {"id": "MATHMID2540", "name": "math 3 mid 2024-2025 40-40.pdf", "tag": "2025 / MIDTERM / D.E. & LAPLACE", "symbol": "∫", "desc": "20-question digital MCQ midterm covering higher-order ODEs, Cauchy-Euler, annihilators, and Laplace transforms (16-11-2024).", "theme": "purple", "professor": "Dr. Ahmed Ragaei", "minutes": 60},
  {"id": "MATHMID24S", "name": "several 2024 new mid.pdf", "tag": "2024 / MIDTERM / SEVERAL VARIABLES", "symbol": "∇", "desc": "Digital MCQ rebuild covering level curves, polar double integrals, and Lagrange multipliers with vector plot.", "theme": "lime", "professor": "Faculty of Engineering · Mansoura Univ.", "minutes": 25},
  {"id": "MATHMID23DE", "name": "Mid23 D.E.pdf", "tag": "2023 / MIDTERM / D.E. & LAPLACE", "symbol": "∂", "desc": "5-question verified rebuild: constant-coefficient ODEs, triangular pulse Laplace transform, and variation of parameters.", "theme": "purple", "professor": "Faculty of Engineering · Mansoura Univ.", "minutes": 30},
  {"id": "MATHMID23S", "name": "Mid23 several.pdf", "tag": "2023 / MIDTERM / SEVERAL VARIABLES", "symbol": "∭", "desc": "5-question verified rebuild (consolidated with Several.pdf solution) covering order reversal, cone volume, spherical limits, and surface area.", "theme": "lime", "professor": "Faculty of Engineering · Mansoura Univ.", "minutes": 30},
  {"id": "MATHMID23ELE", "name": "Midterm_solution_Nov2023_Electrical.pdf", "tag": "2023 / MIDTERM / MODELS 1 & 2", "symbol": "ℒ", "desc": "7 SymPy-verified MCQs across Electrical Engineering Models 1 & 2 (18 Nov 2023), noting the sign typo in the original Model 1 Q2 scan.", "theme": "purple", "professor": "Dr. Samir Shams", "minutes": 60},
  {"id": "MATHMID21", "name": "midterm2020-2021.pdf", "tag": "2021 / MIDTERM ARCHIVE / D.E.", "symbol": "21", "desc": "25 verified MCQs from the 2020–2021 D.E. & Laplace midterm/archive set (Dec 2020 midterms + Mar 2021 ODE/Laplace/systems questions).", "theme": "lime", "professor": "Dr. Shaimaa Helal", "minutes": 60},
  {"id": "MATHMID24DE", "name": "answer MID24 D.E.pdf", "tag": "2024 / MIDTERM / CIVIL D.E.", "symbol": "24", "desc": "7 verified MCQs from Civil Engineering Models 1 & 2 (16/11/2024), correcting the OCR sign drop in y'' - y' - 6y = 0.", "theme": "purple", "professor": "Assoc. Prof. Galal I. El-Baghdady", "minutes": 45},
  {"id": "CIRCMID26", "name": "Mid term 2026.pdf", "tag": "2026 / MIDTERM / MESH & MAGNETISM", "symbol": "⚡", "desc": "8-question digital midterm (8/11/2026) with exact reversed +Vx− polarity on Q1 and U-core magnetic circuit on Q2.", "theme": "purple", "professor": "Circuits 1 Faculty · Mansoura Univ.", "minutes": 45},
  {"id": "CIRCQUIZ26M", "name": "Quiz مغناطيسية 2026.pdf", "tag": "2026 / MIDTERM QUIZ / MAGNETISM", "symbol": "Ω", "desc": "5-question magnetism quiz covering reluctance, pole flux density, lifting force, and air-gap energy density.", "theme": "lime", "professor": "Circuits 1 Faculty · Mansoura Univ.", "minutes": 20},
  {"id": "CIRCMID24M", "name": "Mid term 2024 مغناطيسيه.pdf", "tag": "2024 / MIDTERM / MAGNETISM", "symbol": "Φ", "desc": "7-question magnetism midterm (17 Nov 2024) with B-H hysteresis curves and U-shaped core calculations.", "theme": "purple", "professor": "Assoc. Prof. Abdelfattah Eladl", "minutes": 45},
  {"id": "CIRCMID23M", "name": "Mid term 2023 مغناطيسيه.pdf", "tag": "2023 / MIDTERM / MAGNETISM", "symbol": "H", "desc": "10-question magnetism midterm (19-11-2023): steel ring with fringing, laminations, Faraday's law, mutual inductance, and Lenz's law.", "theme": "lime", "professor": "Dr. Mahmoud Hamouda", "minutes": 45},
  {"id": "CIRCMID23COM", "name": "ميد اتصالات 2023.pdf", "tag": "2023 / MIDTERM / COM CIRCUITS", "symbol": "⎓", "desc": "15 MCQs from Communications midterm (20/11/2022). Fig. 1 reconstructed & power-balanced; Q11–Q14 ungraded pending Fig. 2 scan.", "theme": "purple", "professor": "Dr. Mohammad Elsaeed Rizk", "minutes": 45},
  {"id": "CIRCMID_PAST", "name": "امتحانات ميد سيركتس سابقة-1.pdf", "tag": "2021 / MIDTERM / PAST ARCHIVE", "symbol": "R", "desc": "22 verified MCQs across Exam A (27-11-2021) & Exam B (Dr. Sayed Abulanwar). Exam A Fig. 2 V_ab/V_bc use nearest answers with notes under each question.", "theme": "lime", "professor": "Dr. Sayed Abulanwar & Faculty", "minutes": 60},
  {"id": "THERMOMID26", "name": "Mid-term 2026.pdf", "tag": "2026 / MIDTERM / THERMODYNAMICS", "symbol": "Δ", "desc": "16 verified MCQs from Q1–Q3 and official Model Answer: gas mixture, steam cooling with stops, and air heating with stops.", "theme": "purple", "professor": "Assoc. Prof. Osama Abdelrehim", "minutes": 45},
  {"id": "THERMOMID25", "name": "Mid Thermodynamics - 2025.pdf", "tag": "2025 / MIDTERM / THERMODYNAMICS", "symbol": "T", "desc": "15 verified MCQs (Nov 2025 Model 1): definitions, rigid saturated water tank (x=0.0295), and isothermal air compression.", "theme": "lime", "professor": "Assoc. Prof. Osama Abdelrehim", "minutes": 45},
  {"id": "THERMOMID24", "name": "Mid-term Dr Osama 2024 15-15.pdf", "tag": "2024 / MIDTERM / THERMODYNAMICS", "symbol": "P", "desc": "15 verified MCQs (21 Nov 2024 Model 2): fundamentals, Dalton gas mixture (CO₂/O₂/N₂), polytropic processes, and cycles.", "theme": "purple", "professor": "Dr. Osama Abdelrehim", "minutes": 45},
  {"id": "ELXMID24", "name": "Mid-term Exam model 1 Answer.pdf", "tag": "2024 / MIDTERM / ELECTRONICS 1", "symbol": "▷|", "desc": "20 Qs (15 MCQs + 5 T/F, 19/11/2024) with corrected downward clamper diode (Fig. 4), Rᴸ=1 kΩ Zener (Fig. 5), and BJT (Fig. 10).", "theme": "lime", "professor": "Dr. Mohamed Gamal", "minutes": 45},
  {"id": "ELXMID25ELE", "name": "Mid sol Electronics 2025 ELE.pdf", "tag": "2025 / MIDTERM / ELECTRONICS 1", "symbol": "|◁", "desc": "8 verified MCQs (11-11-2025, consolidated with electronics mid 2025(1).pdf): doping, PIV, DC branch, biased clamper, and dual clipper.", "theme": "purple", "professor": "Assis. Prof. Ayah Mostafa El-Assy", "minutes": 45},
  {"id": "ENERGYBANK26", "name": "Energy Issues Solved Question Bank (102 MCQs)", "tag": "MUR235 / QUESTION BANK / SLIDES 1–5 + EXAM", "symbol": "✦", "desc": "102 solved MCQs from Energy_Issues_Bank.pdf (Slides 1–5 + 7 unique Previous Exam Qs; Q96 acid rain mismatch & 3 disputed items excluded).", "theme": "lime", "professor": "MUR235 · Mansoura Univ.", "minutes": 60},
  {"id": "ELXMID_DIODE", "name": "midterm.pdf", "tag": "DIODE / MIDTERM / APPLICATIONS", "symbol": "D", "desc": "14 vector-verified MCQs across Q1–Q8 (DC Si/Ge series, bridge rectifier, series & parallel clippers) with exact polarities.", "theme": "lime", "professor": "Electronics 1 Faculty · Mansoura Univ.", "minutes": 60},
  {id:'ELE2026',name:'ELE 2026 Final Exam (1).pdf',tag:'2026 / MODEL 2 / BOTH PARTS',symbol:'⚡',desc:'Complete scanned Model 2 final, rebuilt as 45 digital questions.',theme:'lime'},
  {id:'ECE2026',name:'Final ECE 2026, Math3.pdf',tag:'2026 / ECE / BOTH PARTS',symbol:'◈',desc:'Electronics and Communications exam, including the Gaussian-integral item previously absent.',theme:'purple'},
  {id:'MPE2026',name:'Final MPE2026, Math3.pdf',tag:'2026 / MPE / BOTH PARTS',symbol:'26',desc:'Mechanical Power exam, including the missing Laplace ODE question 36.',theme:'lime'},
  {id:'M12026',name:'M1-2026-electrical-Math3.pdf',tag:'2026 / ELECTRICAL / MODEL 1',symbol:'M1',desc:'Differential Equations section from Model 1, kept as a separate exam and attempt.',theme:'purple'},
  {id:'M22026',name:'M2-2026-electrical-Math3.pdf',tag:'2026 / ELECTRICAL / MODEL 2',symbol:'M2',desc:'Differential Equations section from Model 2; original option order differs from Model 1.',theme:'lime'},
  {id:'FINAELE',name:'fina ELE (1).pdf',tag:'2026 / ELECTRICAL / SEVERAL',symbol:'∭',desc:'Separate Several Variables section, retained under its original PDF filename.',theme:'purple'},
  {id:'ELE2023',name:'Math 3 2023 كهربا.pdf',tag:'2023 / ELECTRICAL / BOTH PARTS',symbol:'23',desc:'January 2023 exam, containing 18 Differential and 20 Several questions.',theme:'lime'},
  {id:'ELE2024',name:'Math 3 كهربا 2024.pdf',tag:'2024 / ELECTRICAL / BOTH PARTS',symbol:'24',desc:'January 2024 Electrical exam with both sections digitized.',theme:'purple'},
  {id:'HAMED2024',name:'final several solved by Hamed Elnwasani.pdf',tag:'2024 / CSED / WRITTEN RESPONSE',symbol:'24',desc:'Eight original written-response tasks converted to four-choice digital practice; the original was not a multiple-choice paper.',theme:'lime'},
  {id:'SEHAMCOM2025',name:'Communications · 2025 Final -Prof. Seham',tag:'2025 / COMMUNICATIONS / PROF. SEHAM',symbol:'25',desc:'13 digital questions from Questions 3 and 4. Written-response problems adapted to multiple-choice, including digitally redrawn polar and helix diagrams.',theme:'purple'},
  {id:'SEHAMELE2026',name:'Electrical Engineering · Model 1 (2026) -Prof. Seham',tag:'2026 / ELECTRICAL / PROF. SEHAM',symbol:'26',desc:'20 digital questions from the Several Variables section of the 2026 Model 1 exam.',theme:'lime'},
  {id:'SEHAMEXAMPLES',name:'Examples-several-Prof. Seham',tag:'SEVERAL / LECTURE EXAMPLES / PROF. SEHAM',symbol:'∭',desc:'46 numbered lecture examples expanded into 64 digital MCQs, with all subparts and independently checked solutions.',theme:'purple'},
  {id:'ENERGYMID26M2',name:'Mid-term Nov 2026 — Model 2 (MUR235)',tag:'ENERGY ISSUES / 2026 / MID-TERM / MODEL 2',symbol:'26',desc:'Mansoura University · 11 Nov 2026 · 25 original MCQs · 30-minute paper. Answer key independently checked; handwritten markings corrected where needed.',theme:'lime'},
  {id:'MATMID24',name:'Electrical Materials Midterm 2024',tag:'ELECTRICAL MATERIALS / 2024 / MIDTERM',symbol:'24',desc:'22 source question parts digitally reconstructed, with ambiguous source answers excluded from grading.',theme:'lime',professor:'Dr. Ahmed Shahin'},
  {id:'ELXMID26',name:'Electronics Midterm 2026',tag:'ELECTRONICS / 2026 / MIDTERM',symbol:'26',desc:'16 independently solved MCQs adapted from the supplied ECE 111 model-answer paper, including digital diode circuits.',theme:'lime'},
  {id:'MATHMID27',name:'Math 3 Midterm 2027 — Several Variables',tag:'MATH 3 / 2027 / MIDTERM / SEVERAL',symbol:'27',desc:'3 original written-response tasks converted into digital MCQs, with digital region diagrams.',theme:'purple'},
  {id:'ENERGYMID25Z',name:'Energy Issues Midterm 2025',tag:'ENERGY ISSUES / 2025 / MIDTERM',symbol:'25',desc:'20 digital questions from the original exam, with numbered power-system diagram redrawn as SVG.',theme:'lime',professor:'Assist. Prof. Zeinab M. Hassan'},
  {id:'ENERGYMID24',name:'Energy Issues Midterm 2024',tag:'ENERGY ISSUES / 2024 / MIDTERM',symbol:'24',desc:'30 digital MCQs from the November 2024 midterm, with redrawn electric-power-system and wind-turbine figures.',theme:'purple',professor:'Prof. Dr. Magdi El-Saadawi'},
  {id:'ENERGYMID23',name:'Energy Issues Midterm 2023',tag:'ENERGY ISSUES / 2023 / MIDTERM',symbol:'23',desc:'30 digital MCQs from the November 2023 midterm, including a digital redraw of the wind-turbine component figure.',theme:'lime',professor:'Prof. Dr. Magdi El-Saadawi'},
  {id:'ENERGYMID22',name:'Energy Issues Midterm 2022',tag:'ENERGY ISSUES / 2022 / MIDTERM',symbol:'22',desc:'25 original digital MCQs with vector wind-turbine and power-system diagrams.',theme:'purple',professor:'Prof. Dr. Magdi El-Saadawi'},
  {id:'MATHMID',name:'Math 3 Midterm — Differential Equations',tag:'MATH 3 / MIDTERM',symbol:'∂',desc:'15 digital differential equations and Laplace-transform questions, faithfully reconstructed from the source paper.',theme:'lime',professor:'Dr. Mona Sameeh'},
  {id:'MATMID22',name:'Electrical Materials Midterm 2022',tag:'ELECTRICAL MATERIALS / MIDTERM / 2022',symbol:'22',desc:'9 original MCQs reconstructed; ambiguous answers are excluded from grading.',theme:'purple',professor:'Dr. Ahmed Shahin'},
  {id:'THERMOMID21',name:'Thermodynamics Midterm 2021',tag:'THERMO & FLUIDS / MIDTERM / 2021',symbol:'21',desc:'9 digital MCQs including every main calculation and Diesel-cycle subpart from the supplied worked solutions.',theme:'lime'},
  {id:'CIRCMID23',name:'Circuits 1 Midterm 2023',tag:'CIRCUITS 1 / MIDTERM / 2023',symbol:'23',desc:'5 digital MCQs based on both source calculation problems, with redrawn node and superposition circuits.',theme:'purple',professor:'Assoc. Prof. Abdelfattah Elaad'},
  {id:'ELXMID23',name:'Electronics Midterm 2023',tag:'ELECTRONICS / MIDTERM / 2023',symbol:'23',desc:'20 original multiple-choice and true/false questions, including vector circuit and waveform diagrams.',theme:'lime',professor:'Dr. Mohamed Gamal'},
  {id:'ENERGY2022',name:'Final 2022 -STF- 01.pdf',tag:'ENERGY ISSUES / 2022 / MODEL ANSWERS',symbol:'22',desc:'50 independently reconstructed MCQs; provided highlighted model key checked against physics and formulas.',theme:'lime'},
  {id:'ENERGY2023',name:'Final 2023.pdf',tag:'ENERGY ISSUES / 2023 / MODEL 1',symbol:'23',desc:'40 digitally rewritten questions including power, PV and hydropower diagrams reconstructed as SVG.',theme:'purple'},
  {id:'ENERGY2024',name:'امتحان القضايا 2024 د. مجدي.pdf',tag:'ENERGY ISSUES / 2024 / MODEL 1',symbol:'24',desc:'50 typed questions with a vector-rendered grid-connected PV system diagram.',theme:'lime'},
  {id:'ENERGY2025',name:'Final Energy Issue 2025.pdf',tag:'ENERGY ISSUES / 2025 / MODEL 2',symbol:'25',desc:'50 verified digital MCQs with a newly drawn geothermal power station diagram.',theme:'purple'},
  {id:'ELE22',name:'كهربا 2022.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2022',symbol:'22',desc:'Full Electrical 2022 problem set, plus 35 magnetism questions and magnetic/three-phase MCQs. Repeated Magnetism 22 source combined here.',theme:'lime'},
  {id:'BME22',name:'طبية 2022.pdf',tag:'CIRCUITS 1 / BIOMEDICAL / 2022',symbol:'22',desc:'Biomedical 2022 digital circuit exams: power balance, controlled-source nodal method, maximum power, AC superposition and floating three-phase load.',theme:'purple'},
  {id:'ELE23',name:'كهربا 2023.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2023',symbol:'23',desc:'Electrical 2023 numerical circuits, three-phase power, magnetic core design, mutual inductance and capacitor problems.',theme:'lime'},
  {id:'ELE24',name:'كهربا 2024.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2024',symbol:'24',desc:'Electrical 2024 mixed exam: circuits, switching transients, magnetic induction and air-gap calculations.',theme:'purple'},
  {id:'ELE25',name:'كهربا 2025.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2025 · MODEL KEY',symbol:'25',desc:'2025 Electrical circuits with supplied official worked solutions used for Questions 1–3; magnetic and three-phase problems also rebuilt.',theme:'lime'},
  {id:'BME25',name:'طبية 2025.pdf',tag:'CIRCUITS 1 / BIOMEDICAL / 2025 · MODEL KEY',symbol:'25',desc:'2025 Biomedical Circuits exams with provided official model solutions for DC loops, mesh, Thevenin and series/parallel RLC.',theme:'purple'},
  {id:'ELE26',name:'كهربا 2026.pdf',tag:'CIRCUITS 1 / ELECTRICAL / 2026',symbol:'26',desc:'Electrical 2026 circuits, AC network power, magnetic materials, capacitor, and unbalanced delta loads.',theme:'lime'},
  {id:'FINAL26',name:'Final2026 Circuits 1.pdf',tag:'CIRCUITS 1 / 2026 / SECOND SCAN',symbol:'26',desc:'The separate 2026 named paper kept as its own timed exam; overlaps substantially with Electrical 2026, but preserves its distinct stated parameter.',theme:'purple'}
  ,{id:'THERMO23',name:'2022-2023.pdf',tag:'THERMO & FLUIDS / 2022–2023 / WRITTEN',symbol:'23',desc:'Original 2022–2023 written examination; all six source tasks and their subparts converted into 22 graded digital MCQs.',theme:'lime'}
  ,{id:'THERMO24',name:'امتحان الثيرمو و الفلويد  2024.pdf',tag:'THERMO & FLUIDS / FILE LABEL 2024 / WRITTEN',symbol:'24',desc:'Original six-question calculation exam (the scan itself prints January 2023); expanded to 19 digital MCQs and fresh diagrams.',theme:'purple'}
  ,{id:'THERMO25',name:'Final 2025 Thermo&fluid.pdf',tag:'THERMO & FLUIDS / 2025 / MODEL 2',symbol:'25',desc:'45 typed MCQs from both Thermodynamics and Fluid Mechanics; source answer markings independently audited.',theme:'lime'}
  ,{id:'THERMO26',name:'Thermo&Fluid Final 2026.pdf',tag:'THERMO & FLUIDS / 2026 / MODEL 2',symbol:'26',desc:'47 typed MCQs from the gas-mixture, steam, piston-cylinder, Rankine and Fluid Mechanics sections.',theme:'purple'}
  ,{id:'MAT2024',name:'Final 2024 solution model (matrials) (1).pdf',tag:'ELECTRICAL MATERIALS / 2024 / MODEL ANSWERS',symbol:'24',desc:'60 original 2024 questions with independently digitized choices, corrected formula formatting and model answers.',theme:'lime'}
  ,{id:'MAT2025',name:'Final 2025 .pdf',tag:'ELECTRICAL MATERIALS / 2025 / ANSWER KEY',symbol:'25',desc:'75 typed questions from the original 2025 final; source answer key and solved duplicate consulted.',theme:'purple'}
  ,{id:'MAT2026',name:'Final 2026.pdf',tag:'ELECTRICAL MATERIALS / 2026 / MODEL 1',symbol:'26',desc:'75 digitally reconstructed questions from the January 2026 scan. Values and answer keys checked against earlier model papers.',theme:'lime'},
  {"id":"ELX_ECE11R","name":"Final ECE 2011 تخلفات.pdf","tag":"ELECTRONICS / 2011 / ECE / RETAKE","symbol":"11","desc":"ECE / RETAKE · 21 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ECE13","name":"Final ECE 2013.pdf","tag":"ELECTRONICS / 2013 / ECE / BASIC ELECTRONICS","symbol":"13","desc":"ECE / BASIC ELECTRONICS · 17 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ECE23","name":"Final ECE 2023.pdf","tag":"ELECTRONICS / 2023 / ECE / MODEL 3","symbol":"23","desc":"ECE / MODEL 3 · 28 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ECE24","name":"Final ECE 2024.pdf","tag":"ELECTRONICS / 2024 / ECE / MODEL 2","symbol":"24","desc":"ECE / MODEL 2 · 33 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ECE25","name":"Final ECE 2025.pdf","tag":"ELECTRONICS / 2025 / ECE / FINAL","symbol":"25","desc":"ECE / FINAL · 22 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ELE20","name":"Final ELE 2020.pdf","tag":"ELECTRONICS / 2020 / ELECTRICAL / FINAL","symbol":"20","desc":"ELECTRICAL / FINAL · 23 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ELE23","name":"Final ELE 2023.pdf","tag":"ELECTRONICS / 2023 / ELECTRICAL / MODEL 1","symbol":"23","desc":"ELECTRICAL / MODEL 1 · 13 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ELE23R","name":"Final ELE 2023 تخلفات.pdf","tag":"ELECTRONICS / 2023 / ELECTRICAL / RETAKE","symbol":"23","desc":"ELECTRICAL / RETAKE · 13 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_ELE24","name":"Final 2024 electronics model 1 Answer.pdf","tag":"ELECTRONICS / 2024 / ELECTRICAL / ANSWER MODEL","symbol":"24","desc":"ELECTRICAL / ANSWER MODEL · 45 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_ELE26","name":"Final 2026.pdf","tag":"ELECTRONICS / 2026 / ELECTRICAL / FINAL","symbol":"26","desc":"ELECTRICAL / FINAL · 27 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_CCE22M1","name":"Final CCE 2022.pdf — Model 1","tag":"ELECTRONICS / 2022 / CCE / MODEL 1","symbol":"22","desc":"CCE / MODEL 1 · 11 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_CCE22M2","name":"Final CCE 2022.pdf — Model 2","tag":"ELECTRONICS / 2022 / CCE / MODEL 2","symbol":"22","desc":"CCE / MODEL 2 · 11 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_CCE22M3","name":"Final CCE 2022.pdf — Model 3","tag":"ELECTRONICS / 2022 / CCE / MODEL 3","symbol":"22","desc":"CCE / MODEL 3 · 11 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_CCE26","name":"final2026 CSE electronics 1.pdf","tag":"ELECTRONICS / 2026 / COMPUTER & CONTROL / GROUP 2","symbol":"26","desc":"COMPUTER & CONTROL / GROUP 2 · 25 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_CIE18","name":"Final CIE 2018.pdf","tag":"ELECTRONICS / 2018 / CIE / FINAL","symbol":"18","desc":"CIE / FINAL · 24 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_CIE19","name":"Final CIE 2019.pdf","tag":"ELECTRONICS / 2019 / CIE / FINAL","symbol":"19","desc":"CIE / FINAL · 22 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_MTE23","name":"Final Programs 2023.pdf","tag":"ELECTRONICS / 2023 / MTE / MODEL 1","symbol":"23","desc":"MTE / MODEL 1 · 13 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_MTE24","name":"Final MTE 2024.pdf","tag":"ELECTRONICS / 2024 / MTE / MODEL 1","symbol":"24","desc":"MTE / MODEL 1 · 17 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"},
  {"id":"ELX_MTE25","name":"Final MTE 2025.pdf","tag":"ELECTRONICS / 2025 / MTE / FINAL","symbol":"25","desc":"MTE / FINAL · 17 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"lime"},
  {"id":"ELX_MTE26","name":"Final MTE 2026.pdf","tag":"ELECTRONICS / 2026 / MTE / FINAL","symbol":"26","desc":"MTE / FINAL · 24 digital four-option MCQs. Calculations and diagrams recreated; answers checked against supplied worked models where available.","theme":"purple"}
];
// Display papers newest-to-oldest in every course and Math 3 filter.
// Read the tagged exam year rather than relying on insertion order or ID;
// for academic-year ranges (e.g. 2022–2023) use their final year.
// Undated lecture examples remain available at the end of their list.
function examYear(paper) {
  const years = String(paper.tag || paper.name || '').match(/\b(?:19|20)\d{2}\b/g);
  return years ? Math.max(...years.map(Number)) : 0;
}
BASE_EXAMS.sort((a, b) => examYear(b) - examYear(a));

const PARTS = [
  {id:'D',number:'01',label:'Differential Equations',short:'Differential',part:'Differential Equations & Laplace',summary:'ODEs, solution methods, Laplace transforms and applications.',icon:'∂',theme:'lime'},
  {id:'S',number:'02',label:'Several Variables',short:'Several',part:'Several Variables',summary:'Multivariable calculus, integrals and vector calculus.',icon:'∭',theme:'purple'},
  {id:'E',number:'03',label:'Energy Issues',short:'Energy',part:'Energy Issues & Environment',summary:'Renewables, environment, energy conversion and power systems.',icon:'⚡',theme:'lime'},
  {id:'C',number:'04',label:'Circuits 1',short:'Circuits',part:'Circuits 1',summary:'Circuit analysis, magnetism, phasors, resonance and power.',icon:'⌁',theme:'blue'},
  {id:'T',number:'05',label:'Thermo & Fluids',short:'Thermo',part:'Thermodynamics & Fluid Mechanics',summary:'Energy balances, steam cycles, hydrostatics, momentum and viscous flow.',icon:'♨',theme:'lime'},
  {id:'M',number:'06',label:'Electrical Materials',short:'Materials',part:'Electrical Materials',summary:'Conductors, dielectrics, semiconductors, magnetics and carrier transport.',icon:'⬡',theme:'blue'},
  {id:'X',number:'07',label:'Electronics',short:'Electronics',part:'Electronics 1',summary:'Semiconductor devices, rectifiers, regulators, BJT/FET bias and amplifiers.',icon:'◉',theme:'purple'},
  {id:'F',number:'08',label:'All Exams',short:'All',part:null,summary:'Every Math 3, Energy Issues, Circuits 1, Thermo & Fluids, Electrical Materials and Electronics exam.',icon:'Σ',theme:'blue'}
];
// All twelve exam sources have separate attempts. A model may contain the
// same mathematics as another model while still retaining its own exam entry.
const EXAMS = BASE_EXAMS.flatMap(paper => PARTS.filter(part =>
  part.id==='F' || Q.some(q => q.exam===paper.id && q.part===part.part)
).map(part => ({...paper,
  id:part.id==='F' ? paper.id : paper.id+'-'+part.id,
  paperId:paper.id,partId:part.id,part:part.part,
  name:['T','M','X'].includes(part.id)?paper.name:paper.name+' · '+(part.id==='F'?'All Questions':part.short),desc:paper.desc
})));
const DEFAULT_DURATION = 3 * 60 * 60 * 1000;
const ATTEMPT_KEY = 'normalone_exam_v2_'; // Preserve earlier attempts.
const TIMER_KEY = 'normalone_timer_pref_';
const PAGE_KEY = 'normalone_question_page_size';
const THEME_KEY = 'normalone_color_theme';
let currentExam = null;
let attempt = null;
let atIndex = 0;
let timerInterval = null;
let view = 'home';
let reviewFilter = 'all';
let timerContext = null;
let selectedPart = 'F';
let selectedCourse = 'dashboard';
const MIDTERM_PDFS=window.NORMALONE_MIDTERM_PDFS||[];
const SOURCE_BANK_FILES=(window.NORMALONE_BANK_FILES||[]).filter(x=>x.kind==='link');
const SHEET_LIBRARY=window.ELE30S_SHEETS||[];
const SHEET_FIGURES=window.ELE30S_SHEET_DIAGRAMS||{};
const LECTURE_LIBRARY=window.ELE30S_LECTURE_EXAMPLES||[];
const LECTURE_FIGURES=window.ELE30S_LECTURE_DIAGRAMS||{};
let lectureFamily='thermo',lectureNumber='all',lectureStatusFilter='all',lectureSearch='',lecturePage=0;
const LECTURE_STATUS_KEY='ele30s_lecture_examples_status_v1';
let lectureStatus=(()=>{try{return JSON.parse(localStorage.getItem(LECTURE_STATUS_KEY)||'{}')}catch{return {}}})();
function saveLectureStatus(){try{localStorage.setItem(LECTURE_STATUS_KEY,JSON.stringify(lectureStatus));}catch{}}
const NADA_BOARD_LIBRARY=window.ELE30S_NADA_BOARDS||[];
const NADA_BOARD_FIGURES=window.ELE30S_NADA_BOARD_FIGURES||{};
let boardSearch='',boardStatusFilter='all',boardPage=0;
const BOARD_STATUS_KEY='ele30s_nada_boards_status_v1';
let boardStatus=(()=>{try{return JSON.parse(localStorage.getItem(BOARD_STATUS_KEY)||'{}')}catch{return {}}})();
function saveBoardStatus(){try{localStorage.setItem(BOARD_STATUS_KEY,JSON.stringify(boardStatus));}catch{}}
let sheetFamily='thermo',sheetNumber='all',sheetStatusFilter='all',sheetSearch='',sheetPage=0;
const SHEET_STATUS_KEY='ele30s_sheet_status_v1';
let sheetStatus=(()=>{try{return JSON.parse(localStorage.getItem(SHEET_STATUS_KEY)||'{}')}catch{return {}}})();
function saveSheetStatus(){try{localStorage.setItem(SHEET_STATUS_KEY,JSON.stringify(sheetStatus));}catch{}}
const COURSE_META={math3:['Math 3','∭','Differential equations · Several variables'],energy:['Energy Issues','⚡','Renewable energy · Environment'],circuits:['Circuits 1','⌁','Electricity · Magnetics · AC circuits'],thermo:['Thermo & Fluids','♨','Thermodynamics · Fluid mechanics'],materials:['Electrical Materials','⬡','Conductors · Semiconductors · Dielectrics'],electronics:['Electronics','◉','Diodes · Rectifiers · Transistors']};
const TERMS=[
  {id:'y1t1',number:'01',name:'1st Term 1',yearLabel:'Year 1 · Semester 1',shortSub:'Year 1 · Sem 1',desc:'Active semester containing all 6 core courses — finals, midterms, vector diagrams, and verified question banks.',courses:['math3','energy','circuits','thermo','materials','electronics']},
  {id:'y1t2',number:'02',name:'1st Term 2',yearLabel:'Year 1 · Semester 2',shortSub:'Year 1 · Sem 2',desc:'Dedicated section for 1st Term 2 courses, final exams, midterms, and question banks.',courses:[]},
  {id:'y2t1',number:'03',name:'2nd Term 1',yearLabel:'Year 2 · Semester 1',shortSub:'Year 2 · Sem 1',desc:'Dedicated section for 2nd Term 1 courses, final exams, midterms, and question banks.',courses:[]},
  {id:'y2t2',number:'04',name:'2nd Term 2',yearLabel:'Year 2 · Semester 2',shortSub:'Year 2 · Sem 2',desc:'Dedicated section for 2nd Term 2 courses, final exams, midterms, and question banks.',courses:[]},
  {id:'y3t1',number:'05',name:'3rd Term 1',yearLabel:'Year 3 · Semester 1',shortSub:'Year 3 · Sem 1',desc:'Dedicated section for 3rd Term 1 courses, final exams, midterms, and question banks.',courses:[]},
  {id:'y3t2',number:'06',name:'3rd Term 2',yearLabel:'Year 3 · Semester 2',shortSub:'Year 3 · Sem 2',desc:'Dedicated section for 3rd Term 2 courses, final exams, midterms, and question banks.',courses:[]},
  {id:'y4t1',number:'07',name:'4th Term 1',yearLabel:'Year 4 · Semester 1',shortSub:'Year 4 · Sem 1',desc:'Dedicated section for 4th Term 1 courses, final exams, midterms, and question banks.',courses:[]},
  {id:'y4t2',number:'08',name:'4th Term 2',yearLabel:'Year 4 · Semester 2',shortSub:'Year 4 · Sem 2',desc:'Dedicated section for 4th Term 2 courses, final exams, midterms, and question banks.',courses:[]}
];
const COURSE_DETAILS={
  math3:{kicker:'01 / MATHEMATICS',copy:'Differential Equations & Laplace · Several Variables',accent:'var(--ele-blue)'},
  energy:{kicker:'02 / ENERGY & ENVIRONMENT',copy:'Renewables · Environment · Energy conversion & Power',accent:'var(--accent)'},
  circuits:{kicker:'03 / CIRCUIT THEORY',copy:'DC & AC networks · Magnetics · Three-phase systems',accent:'var(--ele-teal)'},
  thermo:{kicker:'04 / THERMO & FLUIDS',copy:'Thermodynamics · Rankine cycles · Fluid flow',accent:'var(--ele-amber)'},
  materials:{kicker:'05 / ELECTRICAL MATERIALS',copy:'Conductors · Dielectrics · Semiconductors · Magnetics',accent:'var(--violet)'},
  electronics:{kicker:'06 / ELECTRONICS',copy:'PN junctions · Rectifiers · Zener · BJT · FET',accent:'var(--ele-rose)'}
};
// Ordered sections shown inside every course.
// To add a new section in the future (e.g., quizzes, sheets, labs, practicals),
// append one object below and return its id from paperSection(p).
const COURSE_SECTIONS=[
  {id:'finals',number:'01',label:'Final Exam',heading:'Final exams',icon:'★',accent:'var(--ele-blue)',desc:'Past final exam papers organized newest first with full auto-grading.',emptyText:'No final exams uploaded for this course yet.'},
  {id:'midterms',number:'02',label:'Midterm Exam',heading:'Midterm exams',icon:'◷',accent:'var(--ele-amber)',desc:'Digital midterm papers ready for timed practice.',emptyText:'No midterm exams uploaded for this course yet.'}
];
const THERMO_SHEET_SECTION={id:'sheets',number:'03',label:'Practice Sheets',heading:'Thermodynamics & Fluid Mechanics sheets',icon:'▤',accent:'var(--ele-teal)',desc:'70 worked problems, source-matched digital diagrams and hidden solutions.',emptyText:'No sheets loaded.'};
const THERMO_LECTURE_SECTION={id:'lectures',number:'04',label:'Solved Lecture Examples',heading:'Worked examples from the lectures',icon:'✎',accent:'var(--ele-blue)',desc:'42 worked lecture examples, digitally redrawn figures and answers hidden until revealed.',emptyText:'No worked examples found.'};
const THERMO_BOARDS_SECTION={id:'boards',number:'05',label:'Boards of Eng. Nada',heading:'Digitized boards of Eng. Nada',icon:'▣',accent:'var(--ele-amber)',desc:'Board content rewritten digitally for clear study and quick review.',emptyText:'No boards loaded.'};
function sectionMeta(id){return COURSE_SECTIONS.find(s=>s.id===id)||(id==='sheets'?THERMO_SHEET_SECTION:id==='lectures'?THERMO_LECTURE_SECTION:id==='boards'?THERMO_BOARDS_SECTION:null);}
function isValidCourseTab(tab){return tab===''||tab==='bank'||tab==='draft'||!!sectionMeta(tab);}
// Per-course free-form Draft scratchpad saved privately in localStorage.
const DRAFT_KEY='ele30s_draft_v1_';
let pendingDraftSave=null;
function readDraft(course){
  try{
    const raw=JSON.parse(localStorage.getItem(DRAFT_KEY+course)||'null');
    if(!raw||typeof raw!=='object')return {text:'',dir:'auto',updatedAt:null};
    const dir=['auto','ltr','rtl'].includes(raw.dir)?raw.dir:'auto';
    return {text:typeof raw.text==='string'?raw.text:'',dir,updatedAt:Number.isFinite(raw.updatedAt)?raw.updatedAt:null};
  }catch{return {text:'',dir:'auto',updatedAt:null};}
}
function saveDraft(course,draft){
  try{
    if(!draft.text&&draft.dir==='auto'){localStorage.removeItem(DRAFT_KEY+course);return true;}
    localStorage.setItem(DRAFT_KEY+course,JSON.stringify({text:draft.text,dir:draft.dir,updatedAt:draft.updatedAt}));
    return true;
  }catch{return false;}
}
function flushPendingDraft(){
  if(!pendingDraftSave)return true;
  const p=pendingDraftSave;pendingDraftSave=null;
  clearTimeout(p.timer);
  const ok=saveDraft(p.course,p.data);
  if(p.onFlush)p.onFlush(ok,p.data);
  return ok;
}
function draftStats(text){
  const t=String(text||'');
  const trimmed=t.trim();
  return {
    words:trimmed?trimmed.split(/\s+/).length:0,
    chars:t.length,
    lines:t?t.split(/\r\n|\r|\n/).length:0
  };
}
function formatDraftTime(ts){
  if(!Number.isFinite(ts))return '';
  try{
    const d=new Date(ts),now=new Date();
    if(d.toDateString()===now.toDateString()){
      return d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    }
    return d.toLocaleDateString([],{month:'short',day:'numeric'})+' · '+d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  }catch{return '';}
}
function draftStripSummary(draft){
  const st=draftStats(draft.text);
  if(!st.words&&!st.chars)return 'Blank scratchpad · write notes, formulas, or reminders';
  const when=formatDraftTime(draft.updatedAt);
  const wordLabel=st.words===1?'1 word':`${st.words} words`;
  return `${wordLabel}${when?` · Saved ${when}`:' · Saved locally'}`;
}
// External links displayed in the "Important Links" section on the Home page.
// To add a new link later, append one object below (set icon:'drive' for the Drive icon, or any symbol/emoji).
const IMPORTANT_LINKS=[
  {
    title:'Our Drive',
    subtitle:'Shared Google Drive folder for course files, slides, and resources.',
    url:'https://drive.google.com/drive/folders/111zS_EN7BsglPc33WERLsQohoEKhicpL',
    tag:'Google Drive',
    icon:'drive',
    accent:'var(--ele-blue)'
  }
];
function importantLinkIconHTML(icon){
  if(icon==='drive'){
    return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8.9 3.95 L15.1 3.95 L21.3 14.69 L15.1 14.69 Z"/><path d="M8.9 3.95 L12.0 9.32 L5.8 20.06 L2.7 14.69 Z"/><path d="M8.9 14.69 L21.3 14.69 L18.2 20.06 L5.8 20.06 Z"/></svg>`;
  }
  return esc(icon||'↗');
}
function linkHostLabel(url){
  try{return new URL(url).hostname.replace(/^www\./i,'');}catch{return 'External link';}
}
let selectedTerm='y1t1';
const expandedTerms=new Set(['y1t1']);
function termOfCourse(course){return TERMS.find(t=>t.courses.includes(course))||TERMS[0];}
function courseStats(course){
  const sources=BASE_EXAMS.filter(e=>courseOfPaper(e.id)===course&&visibleExamSource(e));
  const papers=sources.filter(p=>!isPracticeCollection(p)).length+VISIBLE_MIDTERM_PDFS.filter(p=>p.course===course).length;
  const qCount=Q.filter(q=>courseOfPaper(q.exam)===course).length;
  const done=sources.filter(p=>EXAMS.some(ex=>ex.paperId===p.id&&!!read(ex.id)?.submitted)).length;
  const playable=sources.length;
  return {papers,qCount,done,playable,pct:playable?Math.round(100*done/playable):0};
}
function renderSidebarTerms(){
  const host=$('#sidebarTerms');if(!host)return;
  const activeExamPaper=EXAMS.find(e=>e.id===currentExam)?.paperId;
  const activeCourse=(view==='home'||view==='paper')?selectedCourse:courseOfPaper(activeExamPaper);
  host.innerHTML=TERMS.map(t=>{
    const has=t.courses.length>0;
    const isOpen=has&&expandedTerms.has(t.id);
    const isTermActive=view==='home'&&selectedCourse==='term'&&selectedTerm===t.id;
    const subHTML=has?`<div class="sidebar-subcourses" ${isOpen?'':'hidden'}>${t.courses.map(cid=>{
      const [label,icon]=COURSE_META[cid];
      const st=courseStats(cid);
      const cls=activeCourse===cid?'active':'';
      return `<button type="button" class="sidebar-subcourse-item ${cls}" data-open-course="${cid}" ${cls?'aria-current="page"':''}><span class="sidebar-sub-icon">${icon}</span><span>${esc(label)}</span><small>${st.papers}</small></button>`;
    }).join('')}</div>`:'';
    return `<div class="sidebar-term-group ${has?'has-courses':''}">
      <div class="sidebar-term-row">
        <button type="button" class="sidebar-term-main ${isTermActive?'active':''}" data-open-term="${t.id}" ${isTermActive?'aria-current="page"':''}>
          <span class="sidebar-term-num">${t.number}</span>
          <span class="sidebar-term-text"><span>${esc(t.name)}</span><small>${esc(t.shortSub)}</small></span>
          <span class="sidebar-term-badge">${has?t.courses.length:'Soon'}</span>
        </button>
        ${has?`<button type="button" class="sidebar-term-toggle ${isOpen?'open':''}" data-toggle-term="${t.id}" aria-label="Toggle ${esc(t.name)} courses" aria-expanded="${isOpen}">›</button>`:''}
      </div>
      ${subHTML}
    </div>`;
  }).join('');
  host.querySelectorAll('[data-open-term]').forEach(el=>el.onclick=()=>navigateTerm(el.dataset.openTerm));
  host.querySelectorAll('[data-open-course]').forEach(el=>el.onclick=()=>navigateCourse(el.dataset.openCourse));
  host.querySelectorAll('[data-toggle-term]').forEach(el=>el.onclick=e=>{
    e.stopPropagation();
    const tid=el.dataset.toggleTerm;
    if(expandedTerms.has(tid))expandedTerms.delete(tid);else expandedTerms.add(tid);
    renderSidebarTerms();
  });
}
function courseCardTileHTML(cid){
  const [name,icon]=COURSE_META[cid];
  const det=COURSE_DETAILS[cid];
  const st=courseStats(cid);
  return `<button type="button" class="dashboard-course-card ${cid}" data-open-course="${cid}" style="--course-accent:${det.accent}">
    <span class="dashboard-card-icon">${icon}</span>
    <span class="dashboard-card-heading">${esc(det.kicker)}</span>
    <strong>${esc(name)}</strong>
    <span class="dashboard-card-copy">${esc(det.copy)}</span>
    <span class="dashboard-card-bottom"><span>${st.papers} exams <span class="inline-dot">·</span> ${st.qCount} questions</span><b>Open course →</b></span>
  </button>`;
}
function navigateTerm(termId){
  if(!TERMS.some(t=>t.id===termId))return;
  const go=()=>{flushPendingDraft();selectedTerm=termId;selectedCourse='term';expandedTerms.add(termId);home();saveRoute();toggleSidebar(false);window.scrollTo({top:0,behavior:'instant'});};
  if(view==='exam'&&attempt&&!attempt.submitted){
    showDialog('Leave the exam?','Your answers are saved. If you started a timer, it will continue running.',go,'Leave exam');
    return;
  }
  go();
}
function renderTermView(){
  const term=TERMS.find(t=>t.id===selectedTerm)||TERMS[0];
  const totalPapers=term.courses.reduce((s,c)=>s+courseStats(c).papers,0);
  const totalQs=term.courses.reduce((s,c)=>s+courseStats(c).qCount,0);
  const has=term.courses.length>0;
  root.innerHTML=`
    <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>${esc(term.name)}</strong></div>
    <section class="term-hero">
      <div>
        <div class="eyebrow">ELE 30s · TERM ${term.number} / ${esc(term.yearLabel.toUpperCase())}</div>
        <h1>${esc(term.name)}</h1>
        <p>${esc(term.desc)}</p>
      </div>
      <div class="term-hero-badge"><strong>${term.courses.length}</strong><span>${term.courses.length===1?'Course':'Courses'}</span></div>
    </section>
    ${has?`
      <div class="dash-section-head">
        <div><span class="eyebrow">${esc(term.name.toUpperCase())} · ACTIVE</span><h2>Courses in ${esc(term.name)}</h2><p>${totalPapers} exam papers · ${totalQs} digital questions ready to practice.</p></div>
        <span class="dash-section-count">0${term.courses.length} COURSES</span>
      </div>
      <div class="dashboard-courses ele-courses">${term.courses.map(courseCardTileHTML).join('')}</div>
    `:`
      <section class="empty-term-panel">
        <div class="empty-term-icon">◫</div>
        <h2>${esc(term.name)} is ready for courses</h2>
        <p>No courses have been uploaded to ${esc(term.name)} yet. As soon as you add exams, lecture banks, or PDF papers for ${esc(term.yearLabel)}, they will appear right here under finals, midterms, and question banks.</p>
        <div class="empty-term-slots" aria-hidden="true">
          <div class="empty-slot">+ Course 1</div>
          <div class="empty-slot">+ Course 2</div>
          <div class="empty-slot">+ Course 3</div>
          <div class="empty-slot">+ Course 4</div>
        </div>
        <div class="empty-term-actions">
          <button type="button" class="btn primary" data-open-term="y1t1">Go to 1st Term 1 (6 courses) →</button>
          <button type="button" class="btn secondary" data-open-course="dashboard">← Back to Dashboard</button>
        </div>
      </section>
    `}`;
  setSidebarActive();
  attach('[data-open-course]',e=>navigateCourse(e.currentTarget.dataset.openCourse));
  attach('[data-open-term]',e=>navigateTerm(e.currentTarget.dataset.openTerm));
}

const courseTab=Object.fromEntries(Object.keys(COURSE_META).map(c=>[c,'']));
let bankSearch='',bankView='all',bankPage=0,bankMathPart='all';
let bankStatus={};try{bankStatus=JSON.parse(localStorage.getItem('normalone_bank_status_v1')||'{}')||{};}catch{}
let pdfTimerInterval=null,pdfPaper=null,pdfAnswers={},pdfDeadline=null,pdfSubmitted=null,pdfQuestionCount=0,pdfMarks={},pdfNotes={},pdfDurationMs=null,pdfFilter='all';
const MIDTERM_QUIZDATA=window.NORMALONE_MIDTERM_QUIZDATA||{};
const DUPLICATES=window.NORMALONE_DUPLICATE_AUDIT||{related:{},pairs:[],summary:{}};
// Hide only confirmed same-stem model pairs, not near-duplicates with unique questions.
// The underlying question data and original PDF source library remain available.
const CONSOLIDATED_MODELS={
  'M12026':['M22026'],
  'MIDPDF015':['MIDPDF014'],
  'MIDPDF018':['MIDPDF016'],
  'MIDPDF038':['MIDPDF041'],
  'MIDPDF039':['MIDPDF040'],
  'MATHMID':['MIDPDF008'],
  'MATHMID23S':['MIDPDF001'],
  'ELXMID25ELE':['MIDPDF033']
};
const HIDDEN_DUPLICATE_IDS=new Set([...Object.values(CONSOLIDATED_MODELS).flat(),'MIDPDF015','MIDPDF018','MIDPDF017','MIDPDF004','MIDPDF031','MIDPDF028','MIDPDF025','MIDPDF039','MIDPDF013','MIDPDF006','MIDPDF037','MIDPDF032','MIDPDF012','MIDPDF008','MIDPDF002','MIDPDF003','MIDPDF007','MIDPDF005','MIDPDF001','MIDPDF009','MIDPDF010','MIDPDF011','MIDPDF020','MIDPDF023','MIDPDF024','MIDPDF022','MIDPDF019','MIDPDF021','MIDPDF027','MIDPDF030','MIDPDF029','MIDPDF038','MIDPDF036','MIDPDF033','MIDPDF034']);
const VISIBLE_MIDTERM_PDFS=[]; // Source documents are intentionally omitted from this digital-only release.
function titleWithoutProfessor(p){
  const professor=String(p.professor||'').trim();
  let result=String(p.title||p.name||'');
  if(professor){
    const suffix=' — '+professor;
    if(result.endsWith(suffix))result=result.slice(0,-suffix.length);
  }
  return result.replace(/\s*·\s*(All Questions|Differential|Several|Energy|Electronics)$/i,'').replace(/_/g,' ').replace(/\s+/g,' ').trim();
}
function displayProfessor(p){
  if(p.professor)return p.professor;
  if(['SEHAMCOM2025','SEHAMELE2026','SEHAMEXAMPLES'].includes(p.paperId||p.id))return 'Prof. Seham';
  if((p.paperId||p.id)==='ENERGY2024')return 'Dr. Magdi';
  return '';
}
function displayExamTitle(p){
  const id=p.paperId||p.id;
  const titles={
    M12026:'Math 3 Final 2026',
    MATHMID26DE:'Math 3 Midterm 2026 · D.E. & Laplace',
    MATHMID2540:'Math 3 Midterm 2024–2025 · D.E. (40-40)',
    MATHMID24S:'Math 3 Midterm 2024 · Several Variables',
    MATHMID23DE:'Math 3 Midterm 2023 · D.E. & Laplace',
    MATHMID23S:'Math 3 Midterm 2023 · Several Variables',
    MATHMID23ELE:'Math 3 Midterm Nov 2023 · Electrical M1 & M2',
    MATHMID21:'Math 3 Midterm & Archive 2020–2021 · D.E.',
    MATHMID24DE:'Math 3 Midterm 2024 · Civil Eng D.E.',
    CIRCMID26:'Circuits 1 Midterm 2026 · Mesh & Magnetism',
    CIRCQUIZ26M:'Circuits 1 Quiz 2026 · Magnetism',
    CIRCMID24M:'Circuits 1 Midterm 2024 · Magnetism',
    CIRCMID23M:'Circuits 1 Midterm 2023 · Magnetism',
    CIRCMID23COM:'Circuits 1 Midterm 2023 · Communications',
    CIRCMID_PAST:'Circuits 1 Past Midterms Archive (A & B)',
    THERMOMID26:'Thermo & Fluids Midterm 2026',
    THERMOMID25:'Thermo & Fluids Midterm 2025',
    THERMOMID24:'Thermo & Fluids Midterm 2024',
    ELXMID24:'Electronics 1 Midterm 2024 · Model 1',
    ELXMID25ELE:'Electronics 1 Midterm 2025 · ELE',
    ELXMID_DIODE:'Electronics 1 Midterm · Diode Applications',
    ENERGYBANK26:'Energy Issues Solved Question Bank (102 MCQs)',
    MIDPDF026:'Circuits 1 Midterm 2024 · Electric (PDF)',
    MIDPDF035:'Electronics 1 Midterm 2022 · Dr. Mohamed Gamal (PDF)',
    MIDPDF015:'Energy Issues Midterm 2024',
    MIDPDF018:'Energy Issues Midterm 2023',
    MIDPDF038:'Electronic Circuits I Midterm 2024',
    MIDPDF039:'Electronic Circuits I Midterm 2023',
    MIDPDF013:'Energy Issues Midterm 2025',
    MIDPDF017:'Energy Issues Midterm 2022',
    MATMID24:'Electrical Materials Midterm 2024',
    ELXMID26:'Electronics Midterm 2026',
    MATHMID27:'Math 3 Midterm 2027 — Several Variables',
    ENERGYMID25Z:'Energy Issues Midterm 2025',
    ENERGYMID24:'Energy Issues Midterm 2024',
    ENERGYMID23:'Energy Issues Midterm 2023',
    ENERGYMID22:'Energy Issues Midterm 2022',
    MATHMID:'Math 3 Midterm — Differential Equations',
    MATMID22:'Electrical Materials Midterm 2022',
    THERMOMID21:'Thermodynamics Midterm 2021',
    CIRCMID23:'Circuits 1 Midterm 2023',
    ELXMID23:'Electronics Midterm 2023'
  };
  let title=titles[id]||titleWithoutProfessor(p);
  if(String(id).startsWith('MIDPDF')){
    const y=p.year?` ${p.year}`:'';
    const labels={math3:'Math 3',energy:'Energy Issues',circuits:'Circuits 1',thermo:'Thermo & Fluids',materials:'Electrical Materials',electronics:'Electronics'};
    const raw=String(p.title||p.filename||'').toLowerCase();
    const sub=p.course==='circuits'&&/magnet|مغناطيس/.test(raw)?' · Magnetism':p.course==='math3'&&/several|functions of several/i.test(raw)?' · Several Variables':p.course==='math3'&&/differential|d\.e|d\.f/i.test(raw)?' · Differential Equations':'';
    title=(labels[p.course]||'Exam')+(p.kind==='Quiz'?' Quiz':' Midterm')+y+sub;
  }

  const prof=displayProfessor(p);
  if(prof && title.toLowerCase().endsWith(prof.toLowerCase()))title=title.slice(0,-prof.length).replace(/[\s–—-]+$/,'');
  return title.replace(/\s*[–—-]?\s*Models?\s*1\s*(?:&|and|\+)\s*2/gi,'').replace(/\s*[–—-]?\s*Models?\s*[12]/gi,'').replace(/\s{2,}/g,' ').trim();
}
function professorTag(p){
 const prof=displayProfessor(p);
 return prof?`<span class="professor-tag" title="Professor named in the source document">${esc(prof)}</span>`:'';
}
function mergedModelNote(p){ return ''; }
function visibleExamSource(p){return !HIDDEN_DUPLICATE_IDS.has(p.id);}

function relatedExamInfo(id){ return ''; }


// Each in-site screen and question page gets a browser history entry.
// Saved answers and the original exam data remain in localStorage.
const NAV_MARKER = 'normal-one-math3-navigation-v1';
function navSnapshot() {
  return {site:NAV_MARKER, view, selectedPart, selectedCourse, selectedTerm,
    courseTab:COURSE_META[selectedCourse]?(courseTab[selectedCourse]||''):'', exam:currentExam,
    atIndex, reviewFilter};
}
function updateBackButton() {
  const button=$('#siteBack');
  if(button) button.hidden=!(history.state?.site===NAV_MARKER && history.state.depth>0);
}
function saveRoute(replace=false) {
  const old=history.state;
  const depth=old?.site===NAV_MARKER ? old.depth || 0 : 0;
  const state={...navSnapshot(),depth:replace?depth:depth+1};
  // Same URL keeps GitHub Pages, offline use and previously shared URLs working.
  if(replace) history.replaceState(state,''); else history.pushState(state,'');
  updateBackButton();
}
function goHome() { home(); saveRoute(); }
function goBack() {
  if(history.state?.site===NAV_MARKER && history.state.depth>0) history.back();
  else if(view!=='home') { home(); saveRoute(true); }
}
function restoreRoute(state) {
  flushPendingDraft();
  $('#confirmOverlay').classList.add('hide');
  closeTimerSettings();
  clearInterval(timerInterval);
  selectedPart=['F','D','S'].includes(state.selectedPart)?state.selectedPart:'F';
  selectedTerm=TERMS.some(t=>t.id===state.selectedTerm)?state.selectedTerm:'y1t1';
  selectedCourse=['dashboard','term','math3','energy','circuits','thermo','materials','electronics'].includes(state.selectedCourse)?state.selectedCourse:'dashboard';
  if(COURSE_META[selectedCourse]){courseTab[selectedCourse]=typeof state.courseTab==='string'&&isValidCourseTab(state.courseTab)?state.courseTab:'';}
  reviewFilter=['all','correct','wrong','empty'].includes(state.reviewFilter)?state.reviewFilter:'all';
  const e=EXAMS.find(ex=>ex.id===state.exam);
  if(!e || (state.view!=='exam' && state.view!=='results')) {
    home(); updateBackButton(); return;
  }
  const saved=read(e.id);
  if(!saved) { home(); updateBackButton(); return; }
  if(saved.submitted && state.view==='exam') {
    // A submitted attempt cannot be reopened for editing.
    home(); updateBackButton(); return;
  }
  currentExam=e.id;
  attempt=saved;
  atIndex=Number.isInteger(state.atIndex)?Math.max(0,Math.min(state.atIndex,saved.order.length-1)):0;
  if(!attempt.pageSize) attempt.pageSize=initialPageSize(attempt.order.length);
  if(saved.submitted) renderResult();
  else enterExam(false);
  updateBackButton();
}

function esc(s) { return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }
function setMath(el, str) { el.textContent = str; }
function math() { if (window.MathJax?.typesetPromise) MathJax.typesetPromise([root]).catch(console.warn); }
function read(id) { try { return JSON.parse(localStorage.getItem(ATTEMPT_KEY + id) || 'null'); } catch { return null; } }
function store() { if (attempt) { try { localStorage.setItem(ATTEMPT_KEY + attempt.exam, JSON.stringify(attempt)); } catch (e) { console.warn(e); } } }

// Enforce A = True, B = False on all True/False questions (never shuffled, even on resumed attempts)
// and preserve option order when choices reference letters/positions.
function isTrueFalseQ(q) {
  if (!q || !Array.isArray(q.choices) || q.choices.length !== 2) return false;
  const a = String(q.choices[0]).replace(/[^a-z]/gi, '').toLowerCase();
  const b = String(q.choices[1]).replace(/[^a-z]/gi, '').toLowerCase();
  return (a === 'true' && b === 'false') || (a === 'false' && b === 'true');
}
function isOrderLockedQ(q) {
  if (!q || !Array.isArray(q.choices)) return false;
  if (isTrueFalseQ(q)) return true;
  const chs = q.choices.map(c => String(c || '').trim());
  const joined = chs.join(' | ');
  if (/\bboth\s*\(?[a-d]\)?\s*(?:and|&)\s*\(?[a-d]\)?\b|\b(?:all|any)\s+(?:of(?:\s+the)?\s+)?(?:above|other\s+(?:answers?|choices?|options?)|these|them)\b|\ball\s+of\s+the\s+other\b|\b(?:none|no\s+one)\s+of(?:\s+the)?\s+(?:above|other(?:\s+answers?)?|these|them)\b|\bnot\s+applicable\b|\bneither\b/i.test(joined)) return true;
  if (chs.some(c => /^none\b/i.test(c) || /^nothing\b/i.test(c) || (/^both\b/i.test(c) && chs.some(x => /^(?:neither|none|nothing)\b/i.test(x))))) return true;
  if (chs.length >= 4 && (/^both\b/i.test(chs[chs.length - 1]) || /^both\s+freely\b/i.test(chs[2]))) return true;
  return false;
}
function orderedChoicePerm(q, savedPerm) {
  if (!q || !Array.isArray(q.choices)) return [];
  if (isTrueFalseQ(q)) {
    const ti = q.choices.findIndex(c => /^true\b/i.test(String(c).replace(/^[^a-z]+/i, '')));
    const fi = q.choices.findIndex(c => /^false\b/i.test(String(c).replace(/^[^a-z]+/i, '')));
    if (ti >= 0 && fi >= 0 && ti !== fi) return [ti, fi];
    return [0, 1];
  }
  if (isOrderLockedQ(q)) return q.choices.map((_, idx) => idx);
  const valid = Array.isArray(savedPerm) ? savedPerm.filter(idx => idx < q.choices.length) : [];
  return valid.length === q.choices.length ? valid : q.choices.map((_, idx) => idx);
}
function shuffle(seed,n) { let x=seed>>>0; function rand(){x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296;} const a=Array.from({length:n},(_,i)=>i); for(let i=n-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function hash(s) { let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);} return h>>>0; }
function examQ(exam) { const e=EXAMS.find(x=>x.id===exam); return e?.part ? Q.filter(q=>q.exam===e.paperId && q.part===e.part) : Q.filter(q=>q.exam===exam); }
function fmtTime(ms) { const secs=Math.max(0,Math.ceil(ms/1000)); return [Math.floor(secs/3600),Math.floor(secs%3600/60),secs%60].map(n=>String(n).padStart(2,'0')).join(':'); }
function getMarked(q) { return attempt.answers[q.id] ?? null; }
function attach(selector,handler) { document.querySelectorAll(selector).forEach(el=>el.addEventListener('click',handler)); }
function isExpired(saved) { return saved && !saved.submitted && saved.deadline != null && saved.deadline <= Date.now(); }
function isActive(saved) { return saved && !saved.submitted && (saved.deadline == null || saved.deadline > Date.now()); }
function durationLabel(ms) { return ms == null ? 'No time limit' : fmtTime(ms); }
function initialPageSize(total) { let size=Number(localStorage.getItem(PAGE_KEY) || 1); return Number.isFinite(size) ? Math.max(1, Math.min(Math.floor(size),total)) : 1; }
function applyTheme(mode) {
  const theme=mode==='dark'?'dark':'light';
  document.documentElement.dataset.theme=theme;
  const button=$('#themeToggle');
  if(button){
    button.setAttribute('aria-label',`Switch to ${theme==='light'?'dark':'light'} mode`);
    button.setAttribute('aria-pressed',String(theme==='dark'));
    const icon=button.querySelector('.theme-icon');
    const label=button.querySelector('.theme-label');
    if(icon) icon.textContent=theme==='light'?'☾':'☀';
    if(label) label.textContent=theme==='light'?'Dark mode':'Light mode';
  }
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content=theme==='light'?'#ffffff':'#090f1e';
}
function toggleTheme(){
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem(THEME_KEY,next);}catch{}
  applyTheme(next);
}

// Two independent course sections. Math 3 retains its Differential / Several
// filters, while Energy Issues always displays only Energy Issues papers.
const ENERGY_PART = 'Energy Issues & Environment';
const CIRCUIT_PART = 'Circuits 1';
const THERMO_PART = 'Thermodynamics & Fluid Mechanics';
const MATERIALS_PART = 'Electrical Materials';
const ELECTRONICS_PART = 'Electronics 1';
const isEnergyExam = id => String(id || '').startsWith('ENERGY');
const isThermoExam = id => String(id || '').startsWith('THERMO');
const isMaterialsExam = id => String(id || '').startsWith('MAT') && !String(id || '').startsWith('MATH');
const isElectronicsExam = id => String(id || '').startsWith('ELX_') || String(id || '').startsWith('ELXMID');
const isCircuitExam = id => String(id || '').startsWith('CIRC') || ['ELE22','BME22','ELE23','ELE24','ELE25','BME25','ELE26','FINAL26'].includes(String(id||''));
const isMathExam = id => !isEnergyExam(id) && !isCircuitExam(id) && !isThermoExam(id) && !isMaterialsExam(id) && !isElectronicsExam(id);
const MATH_FILTERS = [
  {id:'F', label:'All Math 3 exams'},
  {id:'D', label:'Differential Equations'},
  {id:'S', label:'Several Variables'}
];
function courseCard(ex, partLabel) {
  const n=examQ(ex.id).length, saved=read(ex.id);
  const title=displayExamTitle(ex);
  return `<article class="exam-card ${ex.theme==='purple'?'purple':''}"><div class="exam-upper"><div class="exam-symbol">${esc(ex.symbol)}</div><div class="pill ${ex.theme==='purple'?'purple':''}">${esc(ex.tag)}</div></div><div class="exam-card-title"><h3>${esc(title)}</h3>${professorTag(ex)}</div><p class="exam-desc">${esc(ex.desc)}</p>${mergedModelNote(ex)}${relatedExamInfo(ex.paperId)}<div class="card-bottom"><div class="metrics"><span><b>${n}</b> ${esc(partLabel)} questions</span><span><b>Custom</b> timer</span></div><button class="btn primary" data-start="${esc(ex.id)}">${saved?.submitted?'View results →':isActive(saved)?'Resume →':'Set up exam →'}</button></div></article>`;
}
function setSidebarActive(){
  const activeExamPaper=EXAMS.find(e=>e.id===currentExam)?.paperId;
  const active=(view==='home'||view==='paper')?selectedCourse:courseOfPaper(activeExamPaper);
  if(COURSE_META[active]){expandedTerms.add(termOfCourse(active).id);}
  const dashBtn=document.querySelector('[data-site-section="dashboard"]');
  if(dashBtn){
    const isDash=active==='dashboard';
    dashBtn.classList.toggle('active',isDash);
    if(isDash)dashBtn.setAttribute('aria-current','page');else dashBtn.removeAttribute('aria-current');
  }
  renderSidebarTerms();
  const termObj=TERMS.find(t=>t.id===selectedTerm)||TERMS[0];
  const label=active==='term'?termObj.name:COURSE_META[active]?COURSE_META[active][0]:'Dashboard';
  document.title=`${view==='exam'?'Exam · ':view==='results'?'Results · ':''}${label} — ELE 30s`;
}
function toggleSidebar(open){
  const value=Boolean(open);
  document.body.classList.toggle('sidebar-open',value);
  $('#sidebarToggle').setAttribute('aria-expanded',String(value));
}
function navigateCourse(course){
  if(!['dashboard','term','math3','energy','circuits','thermo','materials','electronics'].includes(course))return;
  const go=()=>{flushPendingDraft();selectedCourse=course;if(COURSE_META[course])courseTab[course]='';home();saveRoute();toggleSidebar(false);window.scrollTo({top:0,behavior:'instant'});};
  if(view==='exam' && attempt && !attempt.submitted){
    showDialog('Leave the exam?', 'Your answers are saved. If you started a timer, it will continue running.',go,'Leave exam');
    return;
  }
  go();
}
function home() {
  view='home';clearInterval(timerInterval);currentExam=null;attempt=null;
  if(!['F','D','S'].includes(selectedPart))selectedPart='F';
  if(!['dashboard','term','math3','energy','circuits','thermo','materials','electronics'].includes(selectedCourse))selectedCourse='dashboard';
  const mathQuestions=Q.filter(q=>q.part!==ENERGY_PART && q.part!==CIRCUIT_PART && q.part!==THERMO_PART && q.part!==MATERIALS_PART && q.part!==ELECTRONICS_PART),energyQuestions=Q.filter(q=>q.part===ENERGY_PART),circuitQuestions=Q.filter(q=>q.part===CIRCUIT_PART),thermoQuestions=Q.filter(q=>q.part===THERMO_PART),materialsQuestions=Q.filter(q=>q.part===MATERIALS_PART),electronicsQuestions=Q.filter(q=>q.part===ELECTRONICS_PART);
  const mathSources=BASE_EXAMS.filter(e=>isMathExam(e.id)&&visibleExamSource(e)),energySources=BASE_EXAMS.filter(e=>isEnergyExam(e.id)&&visibleExamSource(e)),circuitSources=BASE_EXAMS.filter(e=>isCircuitExam(e.id)&&visibleExamSource(e)),thermoSources=BASE_EXAMS.filter(e=>isThermoExam(e.id)&&visibleExamSource(e)),materialsSources=BASE_EXAMS.filter(e=>isMaterialsExam(e.id)&&visibleExamSource(e)),electronicsSources=BASE_EXAMS.filter(e=>isElectronicsExam(e.id)&&visibleExamSource(e));
  const mathPapers=EXAMS.filter(ex=>ex.partId===selectedPart && isMathExam(ex.paperId));
  const circuitPapers=circuitSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-C')).filter(Boolean);
  const thermoPapers=thermoSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-T')).filter(Boolean);
  const materialsPapers=materialsSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-M')).filter(Boolean);
  const electronicsPapers=electronicsSources.map(source=>EXAMS.find(ex=>ex.id===source.id+'-X')).filter(Boolean);
  const energyPapers=energySources.map(source=>{
    const sectionExam=EXAMS.find(ex=>ex.id===source.id+'-E');
    const fullExam=EXAMS.find(ex=>ex.id===source.id);
    return sectionExam && (!fullExam || read(sectionExam.id) || !read(fullExam.id))?sectionExam:fullExam;
  }).filter(Boolean);
  const mathPartCounts={F:mathQuestions.length,D:mathQuestions.filter(q=>q.part===PARTS[0].part).length,S:mathQuestions.filter(q=>q.part===PARTS[1].part).length};
  const completed=BASE_EXAMS.filter(paper=>EXAMS.some(ex=>ex.paperId===paper.id && !!read(ex.id)?.submitted)).length;
  if(selectedCourse==='term'){renderTermView();return;}
  if(selectedCourse!=='dashboard'){renderCoursePortal();return;}
  if(selectedCourse==='dashboard'){
    const totalPapers=BASE_EXAMS.filter(p=>!isPracticeCollection(p)&&visibleExamSource(p)).length+VISIBLE_MIDTERM_PDFS.length;
    root.innerHTML=`
      <div class="dashboard-eyebrow"><span class="eyebrow">ELE 30s · ELECTRICAL ENGINEERING WORKSPACE</span><span class="dashboard-owner">made by Amir Hamdi</span></div>
      <section class="dashboard-hero ele-hero">
        <div class="dashboard-hero-content">
          <span class="ele-kicker-pill">⚡ ELE 30s · Normal One Exam Studio</span>
          <h1>ELE 30s<br><em>Eight terms. One study hub.</em></h1>
          <p>Organized across 8 academic sections from <strong>1st Term 1</strong> through <strong>4th Term 2</strong>. All 6 active courses — finals, midterms, vector schematics, and verified question banks — live in <strong>1st Term 1</strong>.</p>
          <div class="ele-hero-actions">
            <button class="btn primary" type="button" data-open-term="y1t1">Open 1st Term 1 <span aria-hidden="true">→</span></button>
          </div>
        </div>
        <div class="ele-hero-emblem" aria-hidden="true">
          <div class="ele-orbit">
            <div class="ele-orbit-core"><strong>ELE</strong><span>30s</span></div>
          </div>
          <span class="ele-float-chip c1">∭</span>
          <span class="ele-float-chip c2">⚡</span>
          <span class="ele-float-chip c3">⌁</span>
        </div>
      </section>
      <div class="dashboard-stats ele-stats" aria-label="Workspace statistics">
        <div class="dashboard-stat"><span>ACADEMIC TERMS</span><strong>8</strong><small>1st Term 1 → 4th Term 2</small></div>
        <div class="dashboard-stat"><span>ACTIVE COURSES</span><strong>6</strong><small>Inside 1st Term 1</small></div>
        <div class="dashboard-stat"><span>EXAM PAPERS</span><strong>${totalPapers}</strong><small>Finals &amp; midterms</small></div>
        <div class="dashboard-stat"><span>QUESTIONS</span><strong>${Q.length}</strong><small>Digital question bank</small></div>
        <div class="dashboard-stat"><span>COMPLETED</span><strong>${completed}</strong><small>Saved in browser</small></div>
      </div>
      <div class="dash-section-head">
        <div><span class="eyebrow">ACADEMIC ROADMAP</span><h2>All 8 terms</h2><p>Pick a term section to browse its courses and exams. Future terms are ready for uploads.</p></div>
        <span class="dash-section-count">08 SECTIONS</span>
      </div>
      <div class="term-grid">${TERMS.map(t=>{
        const has=t.courses.length>0;
        const tp=t.courses.reduce((s,c)=>s+courseStats(c).papers,0);
        return `<button type="button" class="term-card ${has?'is-active':''}" data-open-term="${t.id}">
          <div class="term-card-top"><span class="term-num">${t.number}</span><span class="term-status-pill">${has?'Active':'Soon'}</span></div>
          <strong>${esc(t.name)}</strong>
          <span class="term-card-sub">${esc(t.yearLabel)}</span>
          <span class="term-card-foot"><span>${has?`${t.courses.length} courses · ${tp} papers`:'0 courses'}</span><b>${has?'Open →':'Preview →'}</b></span>
        </button>`;
      }).join('')}</div>
      <section class="important-links-section" id="importantLinksSec" aria-labelledby="importantLinksTitle">
        <div class="dash-section-head">
          <div><span class="eyebrow">QUICK ACCESS</span><h2 id="importantLinksTitle">Important Links</h2><p>Direct links to shared folders and useful resources for the batch.</p></div>
          <span class="dash-section-count">${String(IMPORTANT_LINKS.length).padStart(2,'0')} ${IMPORTANT_LINKS.length===1?'LINK':'LINKS'}</span>
        </div>
        <div class="important-links-grid">
          ${IMPORTANT_LINKS.map(item=>`
            <a class="important-link-card" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" style="--link-accent:${item.accent||'var(--ele-blue)'}">
              <div class="important-link-top">
                <span class="important-link-icon">${importantLinkIconHTML(item.icon)}</span>
                <span class="important-link-pill">${esc(item.tag||'Link')}</span>
              </div>
              <strong>${esc(item.title)}</strong>
              <span class="important-link-desc">${esc(item.subtitle||'')}</span>
              <span class="important-link-foot"><span>${esc(linkHostLabel(item.url))}</span><b>Open link ↗</b></span>
            </a>`).join('')}

        </div>
      </section>
      <div class="dash-features">
        <div class="dash-feature"><span>◷</span><div><strong>Flexible Exam Timer</strong><p>Timed countdowns, mid-exam adjustments, or untimed study sessions saved automatically.</p></div></div>
        <div class="dash-feature"><span>◇</span><div><strong>Vector Schematics &amp; Math</strong><p>Offline MathJax equations and dark/light-adaptive SVG circuit, thermo &amp; calculus plots.</p></div></div>
        <div class="dash-feature"><span>✓</span><div><strong>Offline &amp; Private</strong><p>True/False stays A = True / B = False. All answers and progress stay stored locally in your browser.</p></div></div>
      </div>`;
    setSidebarActive();
    attach('[data-open-course]',e=>navigateCourse(e.currentTarget.dataset.openCourse));
    attach('[data-open-term]',e=>navigateTerm(e.currentTarget.dataset.openTerm));
    return;
  } else if(selectedCourse==='math3'){
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Math 3</strong></div>
      <section class="course-section course-single" aria-labelledby="math3-title"><div class="course-heading"><div><div class="eyebrow">COURSE 01 · MATHEMATICS</div><h2 id="math3-title">Math 3 <span class="course-heading-icon">∭</span></h2><p>Differential Equations &amp; Laplace · Several Variables</p></div><span class="course-count">${mathSources.length} exams · ${mathQuestions.length} questions</span></div>
      <div class="course-filters" role="group" aria-label="Filter Math 3 exams">${MATH_FILTERS.map(f=>`<button type="button" data-part="${f.id}" class="course-filter ${selectedPart===f.id?'active':''}" aria-pressed="${selectedPart===f.id}">${esc(f.label)} <span>${mathPartCounts[f.id]}</span></button>`).join('')}</div>
      <div class="section-title course-exam-heading"><h3>${selectedPart==='F'?'All Math 3 exams':selectedPart==='D'?'Differential Equations exams':'Several Variables exams'}</h3><span>${mathPapers.length} papers · ${mathPartCounts[selectedPart]} questions</span></div>
      <div class="exam-grid">${mathPapers.map(ex=>courseCard(ex,selectedPart==='F'?'digital':selectedPart==='D'?'Differential':'Several')).join('')}</div></section>`;
  } else if(selectedCourse==='energy') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Energy Issues</strong></div>
      <section class="course-section course-single" aria-labelledby="energy-title"><div class="course-heading"><div><div class="eyebrow">COURSE 02 · ENERGY &amp; ENVIRONMENT</div><h2 id="energy-title">Energy Issues <span class="course-heading-icon">⚡</span></h2><p>Renewable energy · Environment · Energy conversion · Power systems</p></div><span class="course-count">${energySources.length} exams · ${energyQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Energy Issues exams</h3><span>${energyPapers.length} papers · ${energyQuestions.length} questions</span></div>
      <div class="exam-grid">${energyPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='circuits') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Circuits 1</strong></div>
      <section class="course-section course-single" aria-labelledby="circuits-title"><div class="course-heading"><div><div class="eyebrow">COURSE 03 · ELECTRICAL CIRCUITS</div><h2 id="circuits-title">Circuits 1 <span class="course-heading-icon">⌁</span></h2><p>DC &amp; AC networks · Mesh &amp; nodal analysis · Magnetics · Three-phase systems</p></div><span class="course-count">${circuitSources.length} exams · ${circuitQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Circuits 1 exams</h3><span>${circuitPapers.length} papers · ${circuitQuestions.length} questions</span></div>
      <div class="exam-grid">${circuitPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='thermo') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Thermo &amp; Fluids</strong></div>
      <section class="course-section course-single" aria-labelledby="thermo-title"><div class="course-heading"><div><div class="eyebrow">COURSE 04 · THERMODYNAMICS &amp; FLUID MECHANICS</div><h2 id="thermo-title">Thermo &amp; Fluids <span class="course-heading-icon">♨</span></h2><p>Heat &amp; work · Rankine and Carnot cycles · Viscosity · Manometers · Momentum</p></div><span class="course-count">${thermoSources.length} exams · ${thermoQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Thermo &amp; Fluids exams</h3><span>${thermoPapers.length} papers · ${thermoQuestions.length} questions</span></div>
      <div class="exam-grid">${thermoPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='materials') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Electrical Materials</strong></div>
      <section class="course-section course-single" aria-labelledby="materials-title"><div class="course-heading"><div><div class="eyebrow">COURSE 05 · ELECTRICAL MATERIALS</div><h2 id="materials-title">Electrical Materials <span class="course-heading-icon">⬡</span></h2><p>Conductors · Carrier transport · Semiconductors · Magnetism · Dielectrics</p></div><span class="course-count">${materialsSources.length} exams · ${materialsQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Electrical Materials exams</h3><span>${materialsPapers.length} papers · ${materialsQuestions.length} questions</span></div>
      <div class="exam-grid">${materialsPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  } else if(selectedCourse==='electronics') {
    root.innerHTML=`
      <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><strong>Electronics</strong></div>
      <section class="course-section course-single" aria-labelledby="electronics-title"><div class="course-heading"><div><div class="eyebrow">COURSE 06 · ELECTRONICS</div><h2 id="electronics-title">Electronics <span class="course-heading-icon">◉</span></h2><p>Diodes &amp; rectifiers · Zener regulators · BJT bias &amp; amplifiers · JFET &amp; MOSFET</p></div><span class="course-count">${electronicsSources.length} exams · ${electronicsQuestions.length} questions</span></div>
      <div class="section-title course-exam-heading"><h3>Electronics exams</h3><span>${electronicsPapers.length} papers · ${electronicsQuestions.length} questions</span></div>
      <div class="exam-grid">${electronicsPapers.map(ex=>courseCard(ex,'digital')).join('')}</div></section>`;
  }
  setSidebarActive();
  attach('[data-open-course]',e=>navigateCourse(e.currentTarget.dataset.openCourse));
  attach('[data-part]',e=>{const next=e.currentTarget.dataset.part;if(selectedPart!==next){selectedPart=next;home();saveRoute();}});
  attach('[data-start]',e=>{const id=e.currentTarget.dataset.start,saved=read(id);if(saved?.submitted){attempt=saved;currentExam=id;renderResult();saveRoute();}else if(isActive(saved))resume(id,saved);else openTimerSettings(id,'new');});
}


// Course library: Ordered course sections driven by COURSE_SECTIONS
// (01 Final Exam, 02 Midterm Exam, ready for future sections), plus Question Bank.
function courseOfPaper(id){
  return isEnergyExam(id)?'energy':isCircuitExam(id)?'circuits':isThermoExam(id)?'thermo':isMaterialsExam(id)?'materials':isElectronicsExam(id)?'electronics':'math3';
}
function isMidPaper(p){return p.id==='ENERGYMID26M2'||p.id==='CIRCQUIZ26M'||(/\bmid\s*[- ]?term\b|\bmidterm\b/i.test(p.tag+' '+p.name) && !/\bfinal\b/i.test(p.tag+' '+p.name));}
function isPracticeCollection(p){return p.id==='SEHAMEXAMPLES'||p.id==='ENERGYBANK26';}
function paperSection(p){return isMidPaper(p)?'midterms':isPracticeCollection(p)?'practice':'finals';}
function sourceName(q){const p=BASE_EXAMS.find(p=>p.id===q.exam);return p?p.name:q.exam;}
function sourceSection(q){const p=BASE_EXAMS.find(p=>p.id===q.exam);return p?paperSection(p):'finals';}
function canonicalBankKey(q){
 const plain=x=>String(x||'').normalize('NFKC').replace(/\\left|\\right/g,'').replace(/\s+/g,' ').trim().toLowerCase();
 return plain(q.question)+'|'+String(q.diagram||'')+'|'+q.choices.map(plain).sort().join('¦');
}
function bankSources(q){
 const key=canonicalBankKey(q);return [...new Set(Q.filter(x=>x.part===q.part&&Array.isArray(x.choices)&&canonicalBankKey(x)===key).map(x=>sourceName(x)))];
}
function bankQuestions(course){
  const parts={energy:ENERGY_PART,circuits:CIRCUIT_PART,thermo:THERMO_PART,materials:MATERIALS_PART,electronics:ELECTRONICS_PART};
  const list=Q.filter(q=>q&&q.question&&Array.isArray(q.choices)&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.choices.length && (course==='math3'?(!Object.values(parts).includes(q.part)):q.part===parts[course]));
  // Same question may be repeated across source papers: display it once in the bank.
  const seen=new Set();
  return list.filter(q=>{const key=canonicalBankKey(q);if(seen.has(key))return false;seen.add(key);return true;});
}
function latestExamEntry(source){
  const primary=EXAMS.find(ex=>ex.id===source.id+'-'+({math3:'F',energy:'E',circuits:'C',thermo:'T',materials:'M',electronics:'X'}[courseOfPaper(source.id)]));
  return primary||EXAMS.find(ex=>ex.id===source.id)||null;
}
function docCard(p){
  // Original scanned PDF preserved honestly without fabricating unclear diagrams or grading keys.
  return `<article class="exam-card pdf-card source-only-card"><div class="exam-upper"><div class="exam-symbol">${p.year?String(p.year).slice(-2):'PDF'}</div><span class="pill pdf-pill">PDF PAPER</span></div><div class="exam-card-title"><h3>${esc(displayExamTitle(p))}</h3>${professorTag(p)}</div><p class="exam-desc">${p.pages} ${p.pages===1?'page':'pages'} · Original scanned exam PDF · Opens offline</p><div class="source-only-hint">▤ View-only scan · send clear figure crops to convert into MCQs</div><div class="card-bottom"><div class="metrics"><span><b>${p.pages}</b> ${p.pages===1?'page':'pages'}</span><span>Offline PDF</span></div><a class="btn outline" target="_blank" rel="noopener" href="${encodeURI(p.url)}">Open PDF ↗</a></div></article>`;
}

function bankResourceCard(b){const icon=b.kind==='pdf'?'PDF':b.kind==='link'?'LINK':'DOCX';const sub=b.kind==='link'?'External interactive quiz URL extracted from the original DOCX':'Offline PDF · opens directly in a new tab';return `<a class="bank-resource" href="${encodeURI(b.url)}" target="_blank" rel="noopener"><span class="bank-resource-icon">${icon}</span><span><strong>${esc(b.title)}</strong><small>${sub}</small></span><span>↗</span></a>`;}
function renderCoursePortal(){
  const course=selectedCourse,meta=COURSE_META[course];if(!meta){selectedCourse='dashboard';home();return;}
  clearInterval(pdfTimerInterval);pdfTimerInterval=null;
  const term=termOfCourse(course);
  const papers=BASE_EXAMS.filter(p=>courseOfPaper(p.id)===course&&visibleExamSource(p));
  const practice=papers.filter(p=>paperSection(p)==='practice');
  const sources=VISIBLE_MIDTERM_PDFS.filter(p=>p.course===course);
  const bankFiles=SOURCE_BANK_FILES.filter(b=>b.course===course);
  const bank=bankQuestions(course);
  const hasBank=bank.length>0||practice.length>0||bankFiles.length>0;
  const draft=readDraft(course);
  const secList=(course==='thermo'?[...COURSE_SECTIONS,THERMO_SHEET_SECTION,THERMO_LECTURE_SECTION,THERMO_BOARDS_SECTION]:COURSE_SECTIONS).map(sec=>{
    const secPapers=papers.filter(p=>paperSection(p)===sec.id);
    const secPdfs=sec.id==='midterms'?sources:[];
    const qCount=secPapers.reduce((s,p)=>s+Q.filter(q=>q.exam===p.id).length,0);
    const done=secPapers.filter(p=>EXAMS.some(ex=>ex.paperId===p.id&&!!read(ex.id)?.submitted)).length;
    const total=secPapers.length+secPdfs.length;
    const pct=secPapers.length?Math.round(100*done/secPapers.length):0;
    if(sec.id==='lectures'){const doneExamples=LECTURE_LIBRARY.filter(q=>lectureStatus[q.id]==='finished').length;return {...sec,papers:[],pdfs:[],qCount:LECTURE_LIBRARY.length,done:doneExamples,total:LECTURE_LIBRARY.length,pct:LECTURE_LIBRARY.length?Math.round(100*doneExamples/LECTURE_LIBRARY.length):0};}
    if(sec.id==='boards'){const doneBoards=NADA_BOARD_LIBRARY.filter(q=>boardStatus[q.id]==='finished').length;return {...sec,papers:[],pdfs:[],qCount:NADA_BOARD_LIBRARY.length,done:doneBoards,total:NADA_BOARD_LIBRARY.length,pct:NADA_BOARD_LIBRARY.length?Math.round(100*doneBoards/NADA_BOARD_LIBRARY.length):0};}
    if(sec.id==='sheets'){const doneSheet=SHEET_LIBRARY.filter(q=>sheetStatus[q.id]==='finished').length;return {...sec,papers:[],pdfs:[],qCount:SHEET_LIBRARY.length,done:doneSheet,total:SHEET_LIBRARY.length,pct:SHEET_LIBRARY.length?Math.round(100*doneSheet/SHEET_LIBRARY.length):0};}
    return {...sec,papers:secPapers,pdfs:secPdfs,qCount,done,total,pct};
  });
  const totalExamPapers=secList.filter(sec=>!['sheets','lectures','boards'].includes(sec.id)).reduce((s,sec)=>s+sec.total,0);
  const rawTab=courseTab[course]||'';
  const tab=isValidCourseTab(rawTab)?rawTab:'';
  const activeSec=tab&&tab!=='bank'&&tab!=='draft'?secList.find(s=>s.id===tab):null;
  const crumbTail=activeSec?`<button type="button" data-course-tab="">${esc(meta[0])}</button><span>›</span><strong>${esc(activeSec.label)}</strong>`:
    tab==='bank'?`<button type="button" data-course-tab="">${esc(meta[0])}</button><span>›</span><strong>Question Bank</strong>`:
    tab==='draft'?`<button type="button" data-course-tab="">${esc(meta[0])}</button><span>›</span><strong>Draft</strong>`:
    `<strong>${esc(meta[0])}</strong>`;
  root.innerHTML=`
    <div class="course-breadcrumb"><button type="button" data-open-course="dashboard">Dashboard</button><span>›</span><button type="button" data-open-term="${esc(term.id)}">${esc(term.name)}</button><span>›</span>${crumbTail}</div>
    <section class="library-hero"><div><div class="eyebrow">ELE 30s · ${esc(term.name.toUpperCase())} / COURSE LIBRARY</div><h1>${esc(meta[0])} <span class="library-icon">${meta[1]}</span></h1><p>${esc(meta[2])}</p></div><div class="library-total"><strong>${totalExamPapers}</strong><span>Exam papers</span></div></section>
    <div id="libraryPanel"></div>`;
  if(!tab){
    const secCountLabel=String(secList.length).padStart(2,'0')+' '+(secList.length===1?'SECTION':'SECTIONS');
    $('#libraryPanel').innerHTML=`
      <div class="dash-section-head course-sections-head">
        <div><span class="eyebrow">${esc(meta[0].toUpperCase())} · SECTIONS</span><h2>Course sections</h2><p>Choose your exams, practice sheets and worked lecture examples where available.</p></div>
        <span class="dash-section-count">${secCountLabel}</span>
      </div>
      <div class="course-section-grid">
        ${secList.map(sec=>{
          const has=sec.total>0;
          const paperLabel=(sec.id==='sheets'||sec.id==='lectures')?`${sec.total} problems`:sec.pdfs.length?`${sec.papers.length} digital · ${sec.pdfs.length} PDF`:`${sec.total} ${sec.total===1?'paper':'papers'}`;
          return `<button type="button" class="course-section-card ${has?'is-active':''}" data-course-tab="${esc(sec.id)}" style="--section-accent:${sec.accent}">
            <div class="section-card-top">
              <div class="section-card-badges"><span class="section-num">${esc(sec.number)}</span><span class="section-icon" aria-hidden="true">${sec.icon}</span></div>
              <span class="section-status-pill">${has?'Active':'Empty'}</span>
            </div>
            <strong>${esc(sec.label)}</strong>
            <span class="section-card-desc">${esc(sec.desc)}</span>
            <span class="section-card-foot"><span>${paperLabel}${sec.qCount&&sec.id!=='sheets'&&sec.id!=='lectures'?` <span class="inline-dot">·</span> ${sec.qCount} questions`:''}</span><b>Open ${esc(sec.label)} →</b></span>
          </button>`;
        }).join('')}

      </div>
      <div class="course-utility-strips">
        ${hasBank?`
          <button type="button" class="bank-portal-strip" data-course-tab="bank">
            <span class="bank-portal-icon" aria-hidden="true">▤</span>
            <span class="bank-portal-text">
              <strong>Question Bank &amp; Practice</strong>
              <small>${bank.length} unique verified MCQs${practice.length?` · ${practice.length} practice ${practice.length===1?'set':'sets'}`:''}${bankFiles.length?` · ${bankFiles.length} uploaded ${bankFiles.length===1?'resource':'resources'}`:''}</small>
            </span>
            <span class="bank-portal-cta">Open →</span>
          </button>`:''}
        <button type="button" class="bank-portal-strip draft-portal-strip" data-course-tab="draft">
          <span class="bank-portal-icon" aria-hidden="true">✎</span>
          <span class="bank-portal-text">
            <strong>Draft</strong>
            <small>${esc(draftStripSummary(draft))}</small>
          </span>
          <span class="bank-portal-cta">${draft.text.trim()?'Continue →':'Write →'}</span>
        </button>
      </div>`;
  } else {
    const switcher=`<div class="library-tabs section-switcher" role="tablist" aria-label="Course sections">
      <button type="button" class="library-tab section-back-tab" data-course-tab="">← All sections</button>
      ${secList.map(sec=>`<button type="button" role="tab" aria-selected="${tab===sec.id}" class="library-tab ${tab===sec.id?'active':''}" data-course-tab="${esc(sec.id)}"><span>${esc(sec.number)} · ${esc(sec.label)}</span><b>${sec.total}</b></button>`).join('')}
      ${tab==='bank'?`<button type="button" role="tab" aria-selected="true" class="library-tab active" data-course-tab="bank"><span>Question Bank</span><b>${bank.length}</b></button>`:''}
      ${tab==='draft'?`<button type="button" role="tab" aria-selected="true" class="library-tab active" data-course-tab="draft"><span>✎ Draft</span></button>`:''}
    </div>`;
    const sectionProgressHTML=sec=>sec.papers.length?`<div class="content-progress" style="--section-accent:${sec.accent}" aria-label="${esc(sec.label)} progress">
      <div class="content-progress-top">
        <strong>${esc(sec.label)} progress</strong>
        <span>${sec.done} / ${sec.papers.length} ${sec.pdfs.length?'digital ':''}${sec.papers.length===1?'exam':'exams'} completed <b>${sec.pct}%</b></span>
      </div>
      <div class="content-progress-track" role="progressbar" aria-valuenow="${sec.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${sec.pct}%"></i></div>
    </div>`:'';
    let body='';
    if(activeSec && activeSec.id==='sheets'){
      body=`<div class="section-title course-exam-heading"><h3>Practice sheets · interactive solutions</h3><span>${SHEET_LIBRARY.length} questions</span></div><p class="library-help">Choose Thermodynamics or Fluid Mechanics, open any sheet, study the digitally drawn figures and reveal the worked solution when you are ready.</p><div id="sheetPracticeArea"></div>`;
    } else if(activeSec && activeSec.id==='lectures'){
      body=`<div class="section-title course-exam-heading"><h3>Solved lecture examples</h3><span>${LECTURE_LIBRARY.length} worked examples</span></div><p class="library-help">Every solved example from the Thermodynamics and Fluid Mechanics lecture archives, organized by lecture. Open a question, use its digitized engineering diagram where supplied, then reveal the solution when ready.</p><div id="lecturePracticeArea"></div>`;
    } else if(activeSec && activeSec.id==='boards'){
      body=`<div class="section-title course-exam-heading"><h3>Boards of Eng. Nada</h3><span>${NADA_BOARD_LIBRARY.length} digital board notes</span></div><p class="library-help">These boards were redone digitally from the uploaded board files so they are clearer and easier to study. Open any board to reveal the organized notes, formulas and study takeaways.</p><div id="nadaBoardsArea"></div>`;
    } else if(activeSec && activeSec.id==='finals'){
      const cards=activeSec.papers.map(p=>latestExamEntry(p)).filter(Boolean).filter(ex=>course!=='math3'||selectedPart==='F'||!!Q.find(q=>q.exam===ex.paperId&&q.part===(selectedPart==='D'?PARTS[0].part:PARTS[1].part))).map(ex=>{
        const variant=course==='math3'&&selectedPart!=='F'?EXAMS.find(x=>x.paperId===ex.paperId&&x.partId===selectedPart)||ex:ex;
        return courseCard(variant,'digital');
      }).join('');
      body=`
        <div class="section-title course-exam-heading"><h3>${esc(activeSec.heading)}</h3><span>${activeSec.papers.length} digital ${activeSec.papers.length===1?'paper':'papers'} · newest first</span></div>
        ${sectionProgressHTML(activeSec)}
        ${course==='math3'?`<div class="course-filters" role="group">${MATH_FILTERS.map(f=>`<button type="button" data-part="${f.id}" class="course-filter ${selectedPart===f.id?'active':''}">${esc(f.label)}</button>`).join('')}</div>`:''}
        ${cards?`<div class="exam-grid">${cards}</div>`:`<div class="empty-section-panel"><p>${esc(activeSec.emptyText)}</p></div>`}`;
    } else if(activeSec && activeSec.id==='midterms'){
      const cards=activeSec.papers.map(p=>({year:examYear(p),html:courseCard(latestExamEntry(p),'digital')})).sort((a,b)=>b.year-a.year).map(x=>x.html).join('');
      body=`
        <div class="section-title course-exam-heading"><h3>${esc(activeSec.heading)}</h3><span>${activeSec.papers.length} digital MCQ ${activeSec.papers.length===1?'exam':'exams'}</span></div>
        ${sectionProgressHTML(activeSec)}
        ${cards?`<div class="exam-grid">${cards}</div>`:`<div class="empty-section-panel"><p>${esc(activeSec.emptyText)}</p></div>`}
        ${activeSec.pdfs.length?`<details class="scanned-pdf-drawer"><summary><span>Scanned PDFs awaiting clear screenshots (${activeSec.pdfs.length})</span><small>Open offline · click to expand ▾</small></summary><div class="drawer-body"><div class="exam-grid">${activeSec.pdfs.sort((a,b)=>b.year-a.year).map(docCard).join('')}</div></div></details>`:''}`;
    } else if(activeSec){
      const cards=activeSec.papers.map(p=>({year:examYear(p),html:courseCard(latestExamEntry(p),'digital')})).sort((a,b)=>b.year-a.year).map(x=>x.html).join('');
      body=`
        <div class="section-title course-exam-heading"><h3>${esc(activeSec.heading)}</h3><span>${activeSec.papers.length} digital ${activeSec.papers.length===1?'paper':'papers'}</span></div>
        ${sectionProgressHTML(activeSec)}
        ${cards?`<div class="exam-grid">${cards}</div>`:`<div class="empty-section-panel"><p>${esc(activeSec.emptyText)}</p></div>`}`;
    } else if(tab==='draft'){
      body=`<div id="courseDraftArea"></div>`;
    } else {
      body=`
        <div class="section-title course-exam-heading"><h3>Question bank</h3><span>${bank.length} unique verified-key questions</span></div>
        <p class="library-help">Practice questions collected from the existing digital exams. Answers are hidden until you reveal them. Mark questions as finished or for review; your marks are saved in this browser.</p>
        <div id="questionBankArea"></div>
        ${practice.length?`<div class="section-title course-exam-heading bank-collections"><h3>Additional practice collections</h3></div><div class="exam-grid">${practice.map(p=>courseCard(latestExamEntry(p),'digital')).join('')}</div>`:''}
        ${bankFiles.length?`<div class="section-title course-exam-heading bank-collections"><h3>Uploaded question-bank documents</h3></div><div class="bank-resources">${bankFiles.map(bankResourceCard).join('')}</div>`:''}`;
    }
    $('#libraryPanel').innerHTML=switcher+body;
  }
  setSidebarActive();
  attach('[data-open-course]',e=>navigateCourse(e.currentTarget.dataset.openCourse));
  attach('[data-open-term]',e=>navigateTerm(e.currentTarget.dataset.openTerm));
  attach('[data-course-tab]',e=>{
    const nextTab=e.currentTarget.dataset.courseTab;
    if(!isValidCourseTab(nextTab))return;
    if((courseTab[course]||'')===nextTab)return;
    flushPendingDraft();
    courseTab[course]=nextTab;bankPage=0;renderCoursePortal();saveRoute();window.scrollTo({top:0,behavior:'instant'});
  });
  attach('[data-part]',e=>{selectedPart=e.currentTarget.dataset.part;renderCoursePortal();});
  attach('[data-start]',e=>{const id=e.currentTarget.dataset.start,saved=read(id);if(saved?.submitted){attempt=saved;currentExam=id;renderResult();saveRoute();}else if(isActive(saved))resume(id,saved);else openTimerSettings(id,'new');});
  attach('[data-view-pdf]',e=>openPDFPaper(e.currentTarget.dataset.viewPdf));
  if(tab==='sheets')renderSheetLibrary();
  if(tab==='lectures')renderLectureLibrary();
  if(tab==='boards')renderNadaBoards();
  if(tab==='bank')renderQuestionBank();
  if(tab==='draft')renderCourseDraft(course);
}

function renderSheetLibrary(){
  const area=$('#sheetPracticeArea');if(!area)return;
  const familyList=SHEET_LIBRARY.filter(q=>q.family===sheetFamily);
  const sheets=[...new Set(familyList.map(q=>q.sheet))].sort((a,b)=>a-b);
  if(sheetNumber!=='all'&&!sheets.some(n=>String(n)===sheetNumber))sheetNumber='all';
  const phrase=sheetSearch.trim().toLowerCase();
  const filtered=familyList.filter(q=>(sheetNumber==='all'||String(q.sheet)===sheetNumber) &&
    (!phrase||(q.title+' '+q.question+' '+q.id).toLowerCase().includes(phrase)) &&
    (sheetStatusFilter==='all'||(sheetStatusFilter==='todo'&&!sheetStatus[q.id])||sheetStatus[q.id]===sheetStatusFilter));
  const perPage=8,pages=Math.max(1,Math.ceil(filtered.length/perPage));sheetPage=Math.max(0,Math.min(sheetPage,pages-1));
  const onPage=filtered.slice(sheetPage*perPage,(sheetPage+1)*perPage);
  const finished=familyList.filter(q=>sheetStatus[q.id]==='finished').length;
  const pct=familyList.length?Math.round(100*finished/familyList.length):0;
  area.innerHTML=`
    <div class="sheet-nav-hero"><div><span class="eyebrow">STUDY MODE · QUESTIONS FIRST</span><h3>Practice one problem at a time.</h3><p>All answers and solution steps are hidden by default. Each diagram is vector-drawn from the relevant supplied worksheet, when its question includes a figure.</p></div><div class="sheet-progress-indicator"><strong>${finished}<small> / ${familyList.length}</small></strong><span>Finished</span><div class="sheet-mini-progress"><i style="width:${pct}%"></i></div></div></div>
    <div class="sheet-family-tabs" role="group" aria-label="Choose part of course">
      <button class="sheet-family-tab ${sheetFamily==='thermo'?'active':''}" data-sheet-family="thermo">♨ Thermodynamics <span>${SHEET_LIBRARY.filter(q=>q.family==='thermo').length}</span></button>
      <button class="sheet-family-tab ${sheetFamily==='fluid'?'active':''}" data-sheet-family="fluid">◈ Fluid Mechanics <span>${SHEET_LIBRARY.filter(q=>q.family==='fluid').length}</span></button>
    </div>
    <div class="sheet-filters"><div class="sheet-pick-wrap"><label for="sheetChoice">Practice sheet</label><select id="sheetChoice"><option value="all">All sheets (${familyList.length} questions)</option>${sheets.map(n=>`<option value="${n}" ${sheetNumber===String(n)?'selected':''}>Sheet ${String(n).padStart(2,'0')} — ${familyList.filter(q=>q.sheet===n).length} questions</option>`).join('')}</select></div><div class="sheet-pick-wrap"><label for="sheetStatus">Progress</label><select id="sheetStatus"><option value="all" ${sheetStatusFilter==='all'?'selected':''}>All questions</option><option value="todo" ${sheetStatusFilter==='todo'?'selected':''}>Not marked</option><option value="review" ${sheetStatusFilter==='review'?'selected':''}>For review</option><option value="finished" ${sheetStatusFilter==='finished'?'selected':''}>Finished</option></select></div><div class="sheet-pick-wrap sheet-search-wrap"><label for="sheetSearch">Search sheet questions</label><input id="sheetSearch" type="search" value="${esc(sheetSearch)}" placeholder="Question, formula, topic…"></div></div>
    <div class="sheet-page-summary"><span><strong>${filtered.length}</strong> questions ${sheetNumber==='all'?'in this part':'in sheet '+sheetNumber}</span><span>Page ${sheetPage+1} of ${pages}</span></div>
    <div class="sheet-problem-list" id="sheetProblemList"></div>
    <div class="sheet-pager"><button type="button" class="btn outline" data-sheet-nav="prev" ${sheetPage===0?'disabled':''}>← Previous page</button><strong>${Math.min(sheetPage*perPage+1,filtered.length)}–${Math.min((sheetPage+1)*perPage,filtered.length)} / ${filtered.length}</strong><button type="button" class="btn outline" data-sheet-nav="next" ${sheetPage===pages-1?'disabled':''}>Next page →</button></div>`;
  const list=$('#sheetProblemList');
  if(!onPage.length)list.innerHTML='<div class="sheet-empty">No questions match these filters.</div>';
  onPage.forEach(q=>{
    const status=sheetStatus[q.id]||'';
    const article=document.createElement('article');article.className='sheet-problem';
    article.innerHTML=`<div class="sheet-problem-top"><div class="sheet-problem-number">${q.family==='thermo'?'THERMODYNAMICS':'FLUID MECHANICS'} <span>·</span> SHEET ${String(q.sheet).padStart(2,'0')} <span>·</span> Q${String(q.num).padStart(2,'0')}</div><span class="sheet-status-badge ${status}">${status==='finished'?'✓ Finished':status==='review'?'★ Review':'Practice'}</span></div><h3>${esc(q.title)}</h3><div class="sheet-question-body"></div>${q.diagram&&SHEET_FIGURES[q.diagram]?`<div class="sheet-figure" role="group" aria-label="Diagram for question">${SHEET_FIGURES[q.diagram]}</div>`:''}<div class="sheet-problem-actions"><button type="button" class="btn primary sheet-reveal-btn" aria-expanded="false">Show answer &amp; steps ↓</button><button type="button" class="btn outline sheet-copy">⧉ Copy Q &amp; A</button><button type="button" class="btn outline sheet-finished ${status==='finished'?'selected':''}">${status==='finished'?'✓ Finished':'Mark finished'}</button><button type="button" class="btn outline sheet-review ${status==='review'?'selected':''}">${status==='review'?'★ Review':'Mark for review'}</button></div><div class="sheet-solution" hidden><span class="sheet-solution-kicker">WORKED SOLUTION</span><ol class="sheet-solution-steps"></ol><div class="sheet-final-answer"><span>FINAL ANSWER</span><strong></strong></div></div>`;
    article.querySelector('.sheet-question-body').textContent=q.question;
    const sol=article.querySelector('.sheet-solution');
    const ol=article.querySelector('.sheet-solution-steps');
    q.steps.forEach(step=>{const li=document.createElement('li');li.textContent=step.replace(/^\d\d\.\s*/,'');ol.append(li)});
    article.querySelector('.sheet-final-answer strong').textContent=q.answer;
    article.querySelector('.sheet-reveal-btn').onclick=e=>{sol.hidden=!sol.hidden;const shown=!sol.hidden;e.currentTarget.setAttribute('aria-expanded',String(shown));e.currentTarget.textContent=shown?'Hide answer & steps ↑':'Show answer & steps ↓';article.classList.toggle('sheet-revealed',shown);};
    article.querySelector('.sheet-copy').onclick=async e=>{const copy=`${q.family==='thermo'?'Thermodynamics':'Fluid Mechanics'} · Sheet ${q.sheet} · Question ${q.num}: ${q.title}\n${q.question}\n\nWorked solution:\n${q.steps.join('\n')}\n\nAnswer: ${q.answer}`;const ok=await writeClipboard(copy);e.currentTarget.textContent=ok?'✓ Copied':'Copy unavailable';setTimeout(()=>{if(e.currentTarget.isConnected)e.currentTarget.textContent='⧉ Copy Q & A';},1400);};
    const update=(mark)=>{if(sheetStatus[q.id]===mark)delete sheetStatus[q.id];else sheetStatus[q.id]=mark;saveSheetStatus();article.querySelector('.sheet-status-badge').textContent=sheetStatus[q.id]==='finished'?'✓ Finished':sheetStatus[q.id]==='review'?'★ Review':'Practice';article.querySelector('.sheet-status-badge').className='sheet-status-badge '+(sheetStatus[q.id]||'');article.querySelector('.sheet-finished').textContent=sheetStatus[q.id]==='finished'?'✓ Finished':'Mark finished';article.querySelector('.sheet-review').textContent=sheetStatus[q.id]==='review'?'★ Review':'Mark for review';article.querySelector('.sheet-finished').classList.toggle('selected',sheetStatus[q.id]==='finished');article.querySelector('.sheet-review').classList.toggle('selected',sheetStatus[q.id]==='review');const fam=familyList.filter(t=>sheetStatus[t.id]==='finished').length;const score=$('.sheet-progress-indicator strong');if(score)score.innerHTML=fam+'<small> / '+familyList.length+'</small>';const bar=$('.sheet-mini-progress i');if(bar)bar.style.width=(familyList.length?100*fam/familyList.length:0)+'%';};
    article.querySelector('.sheet-finished').onclick=()=>update('finished');article.querySelector('.sheet-review').onclick=()=>update('review');
    list.append(article);
  });
  attach('[data-sheet-family]',e=>{sheetFamily=e.currentTarget.dataset.sheetFamily;sheetNumber='all';sheetPage=0;renderSheetLibrary();});
  $('#sheetChoice').onchange=e=>{sheetNumber=e.currentTarget.value;sheetPage=0;renderSheetLibrary();};
  $('#sheetStatus').onchange=e=>{sheetStatusFilter=e.currentTarget.value;sheetPage=0;renderSheetLibrary();};
  $('#sheetSearch').oninput=e=>{const pos=e.currentTarget.selectionStart;sheetSearch=e.currentTarget.value;sheetPage=0;renderSheetLibrary();const field=$('#sheetSearch');field?.focus();field?.setSelectionRange(pos,pos);};
  attach('[data-sheet-nav]',e=>{sheetPage+=e.currentTarget.dataset.sheetNav==='next'?1:-1;renderSheetLibrary();$('#sheetPracticeArea')?.scrollIntoView({behavior:'smooth',block:'start'});});
  math();
}

function renderLectureLibrary(){
  const area=$('#lecturePracticeArea');if(!area)return;
  const familyList=LECTURE_LIBRARY.filter(q=>q.family===lectureFamily);
  const sheets=[...new Set(familyList.map(q=>q.sheet))].sort((a,b)=>a-b);
  if(lectureNumber!=='all'&&!sheets.some(n=>String(n)===lectureNumber))lectureNumber='all';
  const phrase=lectureSearch.trim().toLowerCase();
  const filtered=familyList.filter(q=>(lectureNumber==='all'||String(q.sheet)===lectureNumber) &&
    (!phrase||(q.title+' '+q.question+' '+q.id).toLowerCase().includes(phrase)) &&
    (lectureStatusFilter==='all'||(lectureStatusFilter==='todo'&&!lectureStatus[q.id])||lectureStatus[q.id]===lectureStatusFilter));
  const perPage=8,pages=Math.max(1,Math.ceil(filtered.length/perPage));lecturePage=Math.max(0,Math.min(lecturePage,pages-1));
  const onPage=filtered.slice(lecturePage*perPage,(lecturePage+1)*perPage);
  const finished=familyList.filter(q=>lectureStatus[q.id]==='finished').length;
  const pct=familyList.length?Math.round(100*finished/familyList.length):0;
  area.innerHTML=`
    <div class="sheet-nav-hero"><div><span class="eyebrow">STUDY MODE · QUESTIONS FIRST</span><h3>Study one solved lecture example at a time.</h3><p>All answers and solution steps are hidden by default. Figures are redrawn digitally from the provided lecture schematics, never taken from outside sources.</p></div><div class="sheet-progress-indicator"><strong>${finished}<small> / ${familyList.length}</small></strong><span>Finished</span><div class="sheet-mini-progress"><i style="width:${pct}%"></i></div></div></div>
    <div class="sheet-family-tabs" role="group" aria-label="Choose part of course">
      <button class="sheet-family-tab ${lectureFamily==='thermo'?'active':''}" data-sheet-family="thermo">♨ Thermodynamics <span>${LECTURE_LIBRARY.filter(q=>q.family==='thermo').length}</span></button>
      <button class="sheet-family-tab ${lectureFamily==='fluid'?'active':''}" data-sheet-family="fluid">◈ Fluid Mechanics <span>${LECTURE_LIBRARY.filter(q=>q.family==='fluid').length}</span></button>
    </div>
    <div class="sheet-filters"><div class="sheet-pick-wrap"><label for="sheetChoice">Lecture</label><select id="sheetChoice"><option value="all">All lectures (${familyList.length} examples)</option>${sheets.map(n=>`<option value="${n}" ${lectureNumber===String(n)?'selected':''}>Lecture ${String(n).padStart(2,'0')} — ${familyList.filter(q=>q.sheet===n).length} examples</option>`).join('')}</select></div><div class="sheet-pick-wrap"><label for="lectureStatus">Progress</label><select id="lectureStatus"><option value="all" ${lectureStatusFilter==='all'?'selected':''}>All examples</option><option value="todo" ${lectureStatusFilter==='todo'?'selected':''}>Not marked</option><option value="review" ${lectureStatusFilter==='review'?'selected':''}>For review</option><option value="finished" ${lectureStatusFilter==='finished'?'selected':''}>Finished</option></select></div><div class="sheet-pick-wrap sheet-search-wrap"><label for="lectureSearch">Search lecture examples</label><input id="lectureSearch" type="search" value="${esc(lectureSearch)}" placeholder="Question, formula, topic…"></div></div>
    <div class="sheet-page-summary"><span><strong>${filtered.length}</strong> examples ${lectureNumber==='all'?'in this part':'in lecture '+lectureNumber}</span><span>Page ${lecturePage+1} of ${pages}</span></div>
    <div class="sheet-problem-list" id="sheetProblemList"></div>
    <div class="sheet-pager"><button type="button" class="btn outline" data-sheet-nav="prev" ${lecturePage===0?'disabled':''}>← Previous page</button><strong>${Math.min(lecturePage*perPage+1,filtered.length)}–${Math.min((lecturePage+1)*perPage,filtered.length)} / ${filtered.length}</strong><button type="button" class="btn outline" data-sheet-nav="next" ${lecturePage===pages-1?'disabled':''}>Next page →</button></div>`;
  const list=$('#sheetProblemList');
  if(!onPage.length)list.innerHTML='<div class="sheet-empty">No examples match these filters.</div>';
  onPage.forEach(q=>{
    const status=lectureStatus[q.id]||'';
    const article=document.createElement('article');article.className='sheet-problem';
    article.innerHTML=`<div class="sheet-problem-top"><div class="sheet-problem-number">${q.family==='thermo'?'THERMODYNAMICS':'FLUID MECHANICS'} <span>·</span> LECTURE ${String(q.lecture).padStart(2,'0')} <span>·</span> EX ${String(q.num).padStart(2,'0')}</div><span class="sheet-status-badge ${status}">${status==='finished'?'✓ Finished':status==='review'?'★ Review':'Example'}</span></div><h3>${esc(q.title)}</h3><span class="lecture-example-kind">${esc(q.kind||'Example')}</span><div class="sheet-question-body"></div>${q.diagram&&LECTURE_FIGURES[q.diagram]?`<div class="sheet-figure" role="group" aria-label="Diagram for question">${LECTURE_FIGURES[q.diagram]}</div>`:''}<div class="sheet-problem-actions"><button type="button" class="btn primary sheet-reveal-btn" aria-expanded="false">Show answer &amp; steps ↓</button><button type="button" class="btn outline sheet-copy">⧉ Copy Q &amp; A</button><button type="button" class="btn outline sheet-finished ${status==='finished'?'selected':''}">${status==='finished'?'✓ Finished':'Mark finished'}</button><button type="button" class="btn outline sheet-review ${status==='review'?'selected':''}">${status==='review'?'★ Review':'Mark for review'}</button></div><div class="sheet-solution" hidden><span class="sheet-solution-kicker">WORKED SOLUTION</span><ol class="sheet-solution-steps"></ol><div class="sheet-final-answer"><span>FINAL ANSWER</span><strong></strong></div>${q.note?`<p class="lecture-example-note">${esc(q.note)}</p>`:''}</div>`;
    article.querySelector('.sheet-question-body').textContent=q.question;
    const sol=article.querySelector('.sheet-solution');
    const ol=article.querySelector('.sheet-solution-steps');
    q.steps.forEach(step=>{const li=document.createElement('li');li.textContent=step.replace(/^\d\d\.\s*/,'');ol.append(li)});
    article.querySelector('.sheet-final-answer strong').textContent=q.answer;
    article.querySelector('.sheet-reveal-btn').onclick=e=>{sol.hidden=!sol.hidden;const shown=!sol.hidden;e.currentTarget.setAttribute('aria-expanded',String(shown));e.currentTarget.textContent=shown?'Hide answer & steps ↑':'Show answer & steps ↓';article.classList.toggle('sheet-revealed',shown);};
    article.querySelector('.sheet-copy').onclick=async e=>{const copy=`${q.family==='thermo'?'Thermodynamics':'Fluid Mechanics'} · Lecture ${q.lecture} · Example ${q.num}: ${q.title}\n${q.question}\n\nWorked solution:\n${q.steps.join('\n')}\n\nAnswer: ${q.answer}`;const ok=await writeClipboard(copy);e.currentTarget.textContent=ok?'✓ Copied':'Copy unavailable';setTimeout(()=>{if(e.currentTarget.isConnected)e.currentTarget.textContent='⧉ Copy Q & A';},1400);};
    const update=(mark)=>{if(lectureStatus[q.id]===mark)delete lectureStatus[q.id];else lectureStatus[q.id]=mark;saveLectureStatus();article.querySelector('.sheet-status-badge').textContent=lectureStatus[q.id]==='finished'?'✓ Finished':lectureStatus[q.id]==='review'?'★ Review':'Example';article.querySelector('.sheet-status-badge').className='sheet-status-badge '+(lectureStatus[q.id]||'');article.querySelector('.sheet-finished').textContent=lectureStatus[q.id]==='finished'?'✓ Finished':'Mark finished';article.querySelector('.sheet-review').textContent=lectureStatus[q.id]==='review'?'★ Review':'Mark for review';article.querySelector('.sheet-finished').classList.toggle('selected',lectureStatus[q.id]==='finished');article.querySelector('.sheet-review').classList.toggle('selected',lectureStatus[q.id]==='review');const fam=familyList.filter(t=>lectureStatus[t.id]==='finished').length;const score=$('.sheet-progress-indicator strong');if(score)score.innerHTML=fam+'<small> / '+familyList.length+'</small>';const bar=$('.sheet-mini-progress i');if(bar)bar.style.width=(familyList.length?100*fam/familyList.length:0)+'%';};
    article.querySelector('.sheet-finished').onclick=()=>update('finished');article.querySelector('.sheet-review').onclick=()=>update('review');
    list.append(article);
  });
  attach('[data-sheet-family]',e=>{lectureFamily=e.currentTarget.dataset.sheetFamily;lectureNumber='all';lecturePage=0;renderLectureLibrary();});
  $('#sheetChoice').onchange=e=>{lectureNumber=e.currentTarget.value;lecturePage=0;renderLectureLibrary();};
  $('#lectureStatus').onchange=e=>{lectureStatusFilter=e.currentTarget.value;lecturePage=0;renderLectureLibrary();};
  $('#lectureSearch').oninput=e=>{const pos=e.currentTarget.selectionStart;lectureSearch=e.currentTarget.value;lecturePage=0;renderLectureLibrary();const field=$('#lectureSearch');field?.focus();field?.setSelectionRange(pos,pos);};
  attach('[data-sheet-nav]',e=>{lecturePage+=e.currentTarget.dataset.sheetNav==='next'?1:-1;renderLectureLibrary();$('#lecturePracticeArea')?.scrollIntoView({behavior:'smooth',block:'start'});});
  math();
}


function renderNadaBoards(){
  const area=$('#nadaBoardsArea');if(!area)return;
  const phrase=boardSearch.trim().toLowerCase();
  const filtered=NADA_BOARD_LIBRARY.filter(q=>(!phrase||(q.title+' '+q.summary+' '+(q.source||'')).toLowerCase().includes(phrase)) &&
    (boardStatusFilter==='all'||(boardStatusFilter==='todo'&&!boardStatus[q.id])||boardStatus[q.id]===boardStatusFilter));
  const perPage=6,pages=Math.max(1,Math.ceil(filtered.length/perPage));boardPage=Math.max(0,Math.min(boardPage,pages-1));
  const onPage=filtered.slice(boardPage*perPage,(boardPage+1)*perPage);
  const finished=NADA_BOARD_LIBRARY.filter(q=>boardStatus[q.id]==='finished').length;
  const pct=NADA_BOARD_LIBRARY.length?Math.round(100*finished/NADA_BOARD_LIBRARY.length):0;
  area.innerHTML=`
    <div class="sheet-nav-hero"><div><span class="eyebrow">DIGITAL BOARD NOTES</span><h3>Study the boards in a clearer digital layout.</h3><p>Each board is reorganized into clean sections so formulas, steps and ideas are easier to read than on the original classroom board photos.</p></div><div class="sheet-progress-indicator"><strong>${finished}<small> / ${NADA_BOARD_LIBRARY.length}</small></strong><span>Finished</span><div class="sheet-mini-progress"><i style="width:${pct}%"></i></div></div></div>
    <div class="sheet-filters"><div class="sheet-pick-wrap"><label for="boardStatus">Progress</label><select id="boardStatus"><option value="all" ${boardStatusFilter==='all'?'selected':''}>All boards</option><option value="todo" ${boardStatusFilter==='todo'?'selected':''}>Not marked</option><option value="review" ${boardStatusFilter==='review'?'selected':''}>For review</option><option value="finished" ${boardStatusFilter==='finished'?'selected':''}>Finished</option></select></div><div class="sheet-pick-wrap sheet-search-wrap"><label for="boardSearch">Search boards</label><input id="boardSearch" type="search" value="${esc(boardSearch)}" placeholder="Title, formula, topic…"></div></div>
    <div class="sheet-page-summary"><span><strong>${filtered.length}</strong> boards available</span><span>Page ${boardPage+1} of ${pages}</span></div>
    <div class="sheet-problem-list" id="boardsList"></div>
    <div class="sheet-pager"><button type="button" class="btn outline" data-board-nav="prev" ${boardPage===0?'disabled':''}>← Previous page</button><strong>${Math.min(boardPage*perPage+1,filtered.length)}–${Math.min((boardPage+1)*perPage,filtered.length)} / ${filtered.length}</strong><button type="button" class="btn outline" data-board-nav="next" ${boardPage===pages-1?'disabled':''}>Next page →</button></div>`;
  const list=$('#boardsList');
  if(!onPage.length)list.innerHTML='<div class="sheet-empty">No boards match these filters.</div>';
  onPage.forEach(q=>{
    const status=boardStatus[q.id]||'';
    const article=document.createElement('article');article.className='sheet-problem board-problem';
    article.innerHTML=`<div class="sheet-problem-top"><div class="sheet-problem-number">BOARD OF ENG. NADA <span>·</span> ${String(q.board).padStart(2,'0')}</div><span class="sheet-status-badge ${status}">${status==='finished'?'✓ Finished':status==='review'?'★ Review':'Board'}</span></div><h3>${esc(q.title)}</h3><span class="lecture-example-kind">${esc(q.source||'Uploaded board source')}</span><div class="board-summary">${esc(q.summary||'')}</div>${q.figure&&NADA_BOARD_FIGURES[q.figure]?`<div class="sheet-figure board-figure" role="group" aria-label="Board visual">${NADA_BOARD_FIGURES[q.figure]}</div>`:''}<div class="sheet-problem-actions"><button type="button" class="btn primary sheet-reveal-btn" aria-expanded="false">Show digital board ↓</button><button type="button" class="btn outline sheet-copy">⧉ Copy board notes</button><button type="button" class="btn outline sheet-finished ${status==='finished'?'selected':''}">${status==='finished'?'✓ Finished':'Mark finished'}</button><button type="button" class="btn outline sheet-review ${status==='review'?'selected':''}">${status==='review'?'★ Review':'Mark for review'}</button></div><div class="sheet-solution board-detail" hidden>${(q.sections||[]).map(sec=>`<div class="board-note-group"><h4>${esc(sec.title)}</h4><ul>${(sec.lines||[]).map(line=>`<li>${esc(line)}</li>`).join('')}</ul></div>`).join('')}<div class="sheet-final-answer"><span>KEY TAKEAWAY</span><strong>${esc(q.takeaway||'')}</strong></div></div>`;
    article.querySelector('.sheet-reveal-btn').onclick=e=>{const sol=article.querySelector('.board-detail');sol.hidden=!sol.hidden;const shown=!sol.hidden;e.currentTarget.setAttribute('aria-expanded',String(shown));e.currentTarget.textContent=shown?'Hide digital board ↑':'Show digital board ↓';article.classList.toggle('sheet-revealed',shown);if(shown)math();};
    article.querySelector('.sheet-copy').onclick=async e=>{const copy=[q.title,q.summary,'',...(q.sections||[]).flatMap(sec=>[sec.title+':',...(sec.lines||[]).map(x=>'• '+x), '']), 'Key takeaway: '+(q.takeaway||'')] .join('\n');const ok=await writeClipboard(copy);e.currentTarget.textContent=ok?'✓ Copied':'Copy unavailable';setTimeout(()=>{if(e.currentTarget.isConnected)e.currentTarget.textContent='⧉ Copy board notes';},1400);};
    const update=(mark)=>{if(boardStatus[q.id]===mark)delete boardStatus[q.id];else boardStatus[q.id]=mark;saveBoardStatus();article.querySelector('.sheet-status-badge').textContent=boardStatus[q.id]==='finished'?'✓ Finished':boardStatus[q.id]==='review'?'★ Review':'Board';article.querySelector('.sheet-status-badge').className='sheet-status-badge '+(boardStatus[q.id]||'');article.querySelector('.sheet-finished').textContent=boardStatus[q.id]==='finished'?'✓ Finished':'Mark finished';article.querySelector('.sheet-review').textContent=boardStatus[q.id]==='review'?'★ Review':'Mark for review';article.querySelector('.sheet-finished').classList.toggle('selected',boardStatus[q.id]==='finished');article.querySelector('.sheet-review').classList.toggle('selected',boardStatus[q.id]==='review');const done=NADA_BOARD_LIBRARY.filter(t=>boardStatus[t.id]==='finished').length;const score=$('.sheet-progress-indicator strong');if(score)score.innerHTML=done+'<small> / '+NADA_BOARD_LIBRARY.length+'</small>';const bar=$('.sheet-mini-progress i');if(bar)bar.style.width=(NADA_BOARD_LIBRARY.length?100*done/NADA_BOARD_LIBRARY.length:0)+'%';};
    article.querySelector('.sheet-finished').onclick=()=>update('finished');article.querySelector('.sheet-review').onclick=()=>update('review');
    list.append(article);
  });
  $('#boardStatus').onchange=e=>{boardStatusFilter=e.currentTarget.value;boardPage=0;renderNadaBoards();};
  $('#boardSearch').oninput=e=>{const pos=e.currentTarget.selectionStart;boardSearch=e.currentTarget.value;boardPage=0;renderNadaBoards();const field=$('#boardSearch');field?.focus();field?.setSelectionRange(pos,pos);};
  attach('[data-board-nav]',e=>{boardPage+=e.currentTarget.dataset.boardNav==='next'?1:-1;renderNadaBoards();$('#nadaBoardsArea')?.scrollIntoView({behavior:'smooth',block:'start'});});
  math();
}




function renderCourseDraft(course){
  const area=$('#courseDraftArea');if(!area)return;
  const meta=COURSE_META[course]||[course,''];
  const state=readDraft(course);
  const when=formatDraftTime(state.updatedAt);
  area.innerHTML=`
    <div class="section-title course-exam-heading">
      <h3>${esc(meta[0])} — Draft</h3>
      <span>Free-form notes · auto-saved locally</span>
    </div>
    <section class="draft-shell" aria-label="${esc(meta[0])} draft pad">
      <div class="draft-toolbar">
        <div class="draft-save-status" id="draftSaveStatus" role="status" aria-live="polite">
          <span class="draft-status-dot" aria-hidden="true"></span>
          <span id="draftSaveText">${state.text?(when?`Saved ${esc(when)}`:'Saved locally'):'Ready to write'}</span>
        </div>
        <div class="draft-actions">
          <div class="draft-dir-group" role="group" aria-label="Text direction">
            <button type="button" class="draft-dir-btn ${state.dir==='auto'?'active':''}" data-draft-dir="auto" aria-pressed="${state.dir==='auto'}" title="Auto direction (Arabic &amp; English)">Auto</button>
            <button type="button" class="draft-dir-btn ${state.dir==='ltr'?'active':''}" data-draft-dir="ltr" aria-pressed="${state.dir==='ltr'}" title="Left to right">LTR</button>
            <button type="button" class="draft-dir-btn ${state.dir==='rtl'?'active':''}" data-draft-dir="rtl" aria-pressed="${state.dir==='rtl'}" title="Right to left">RTL</button>
          </div>
          <button type="button" class="btn outline draft-action-btn" id="draftCopy">Copy</button>
          <button type="button" class="btn outline draft-action-btn" id="draftDownload">Download .txt</button>
          <button type="button" class="btn warn draft-action-btn" id="draftClear">Clear</button>
        </div>
      </div>
      <textarea id="courseDraftInput" class="draft-textarea" dir="${esc(state.dir)}" placeholder="Write anything you want here — lecture notes, formulas, summaries, tough questions, or reminders for ${esc(meta[0])}…"></textarea>
      <div class="draft-footer">
        <span id="draftCounters"></span>
        <span class="draft-offline-note">Stored privately in this browser only. Use <strong>Download .txt</strong> to back up or transfer your draft.</span>
      </div>
    </section>`;
  const ta=$('#courseDraftInput');
  const statusEl=$('#draftSaveStatus');
  const statusText=$('#draftSaveText');
  const countersEl=$('#draftCounters');
  const clearBtn=$('#draftClear');
  const copyBtn=$('#draftCopy');
  const dlBtn=$('#draftDownload');
  // Assign text via .value so HTML tags, brackets, or ${...} stay literal and safe.
  ta.value=state.text;

  const setStatus=(mode,msg)=>{
    if(!statusEl||!statusText)return;
    statusEl.dataset.state=mode;
    statusText.textContent=msg;
  };
  const updateCounters=()=>{
    const st=draftStats(ta.value);
    const w=st.words===1?'word':'words';
    const c=st.chars===1?'character':'characters';
    const l=st.lines===1?'line':'lines';
    if(countersEl)countersEl.textContent=`${st.words} ${w} · ${st.chars} ${c} · ${st.lines} ${l}`;
    const empty=ta.value.length===0;
    if(clearBtn)clearBtn.disabled=empty;
    if(copyBtn)copyBtn.disabled=empty;
    if(dlBtn)dlBtn.disabled=empty;
  };
  const resize=()=>{
    ta.style.height='auto';
    ta.style.height=Math.max(420,ta.scrollHeight+2)+'px';
  };
  const scheduleSave=(stamp=true)=>{
    if(pendingDraftSave&&pendingDraftSave.course===course){
      clearTimeout(pendingDraftSave.timer);
    }
    const nextData={
      text:ta.value,
      dir:state.dir,
      updatedAt:stamp?(ta.value?Date.now():null):state.updatedAt
    };
    state.text=nextData.text;
    state.updatedAt=nextData.updatedAt;
    setStatus('saving','Saving…');
    const onFlush=(ok,saved)=>{
      if(!ta.isConnected)return;
      if(!ok){setStatus('error','Could not save — browser storage may be full');return;}
      if(!saved.text){setStatus('idle','Ready to write');return;}
      const t=formatDraftTime(saved.updatedAt);
      setStatus('saved',t?`Saved ${t}`:'Saved locally');
    };
    const timer=setTimeout(()=>{
      if(pendingDraftSave&&pendingDraftSave.course===course)pendingDraftSave=null;
      onFlush(saveDraft(course,nextData),nextData);
    },250);
    pendingDraftSave={course,data:nextData,timer,onFlush};
  };

  setStatus(state.text?'saved':'idle',state.text?(when?`Saved ${when}`:'Saved locally'):'Ready to write');
  updateCounters();
  resize();

  ta.addEventListener('input',()=>{
    updateCounters();
    resize();
    scheduleSave(true);
  });
  area.querySelectorAll('[data-draft-dir]').forEach(btn=>btn.onclick=()=>{
    const nextDir=btn.dataset.draftDir;
    if(!['auto','ltr','rtl'].includes(nextDir))return;
    state.dir=nextDir;
    ta.dir=nextDir;
    area.querySelectorAll('[data-draft-dir]').forEach(b=>{
      const on=b.dataset.draftDir===nextDir;
      b.classList.toggle('active',on);
      b.setAttribute('aria-pressed',String(on));
    });
    if(pendingDraftSave&&pendingDraftSave.course===course){
      clearTimeout(pendingDraftSave.timer);pendingDraftSave=null;
    }
    const ok=saveDraft(course,{text:ta.value,dir:state.dir,updatedAt:state.updatedAt});
    if(!ok)setStatus('error','Could not save — browser storage may be full');
  });
  copyBtn.onclick=async ()=>{
    if(!ta.value)return;
    const ok=await writeClipboard(ta.value);
    copyBtn.textContent=ok?'✓ Copied':'Copy failed';
    setTimeout(()=>{if(copyBtn.isConnected)copyBtn.textContent='Copy';},1300);
  };
  dlBtn.onclick=()=>{
    if(!ta.value)return;
    flushPendingDraft();
    const safeCourse=String(course).replace(/[^a-z0-9_-]/gi,'_')||'course';
    const blob=new Blob([ta.value],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download=`${safeCourse}-draft.txt`;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  clearBtn.onclick=()=>{
    if(!ta.value)return;
    showDialog(`Clear ${meta[0]} draft?`,'This will permanently remove all text saved in this course draft on this browser.',()=>{
      if(pendingDraftSave&&pendingDraftSave.course===course){
        clearTimeout(pendingDraftSave.timer);pendingDraftSave=null;
      }
      state.text='';state.updatedAt=null;
      ta.value='';
      const ok=saveDraft(course,{text:'',dir:state.dir,updatedAt:null});
      updateCounters();
      resize();
      setStatus(ok?'idle':'error',ok?'Draft cleared':'Could not update browser storage');
      ta.focus();
    },'Clear draft');
  };
}
function bankSave(){try{localStorage.setItem('normalone_bank_status_v1',JSON.stringify(bankStatus));}catch{}}
function renderQuestionBank(){
  const area=$('#questionBankArea');if(!area)return;
  const course=selectedCourse,all=bankQuestions(course);
  const v=bankSearch.trim().toLowerCase();
  const filtered=all.filter(q=>{
    const matches=!v||(q.question+' '+q.group+' '+q.choices.join(' ')+' '+sourceName(q)).toLowerCase().includes(v);
    const status=bankStatus[q.id]||'';
    return matches&&(bankView==='all'||(bankView==='review'&&status==='review')||(bankView==='finished'&&status==='finished')||(bankView==='todo'&&!status))&&
      (bankMathPart==='all'||course!=='math3'||(bankMathPart==='D'?q.part===PARTS[0].part:q.part===PARTS[1].part));
  });
  const pages=Math.max(1,Math.ceil(filtered.length/10));bankPage=Math.max(0,Math.min(bankPage,pages-1));
  const start=bankPage*10,questions=filtered.slice(start,start+10);
  const bankProgressHTML=()=>{
    const total=all.length,done=all.filter(q=>bankStatus[q.id]==='finished').length,review=all.filter(q=>bankStatus[q.id]==='review').length;
    const pct=total?Math.round(100*done/total):0;
    return total?`<div class="content-progress" style="--section-accent:var(--ele-blue)" aria-label="Question bank progress">
      <div class="content-progress-top">
        <strong>Question Bank progress</strong>
        <span>${done} / ${total} finished${review?` · ${review} for review`:''} <b>${pct}%</b></span>
      </div>
      <div class="content-progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
    </div>`:'';
  };
  area.innerHTML=`<div id="bankProgress">${bankProgressHTML()}</div><div class="bank-controls"><label class="bank-search-label">Search question bank<input id="bankSearch" type="search" value="${esc(bankSearch)}" placeholder="Search by concept, question, exam or keyword…" autocomplete="off"></label>
    <label>Progress filter<select id="bankView"><option value="all" ${bankView==='all'?'selected':''}>All questions</option><option value="todo" ${bankView==='todo'?'selected':''}>Not marked</option><option value="review" ${bankView==='review'?'selected':''}>For review</option><option value="finished" ${bankView==='finished'?'selected':''}>Finished</option></select></label>
    ${course==='math3'?`<label>Math part<select id="bankMath"><option value="all" ${bankMathPart==='all'?'selected':''}>Both parts</option><option value="D" ${bankMathPart==='D'?'selected':''}>Differential</option><option value="S" ${bankMathPart==='S'?'selected':''}>Several</option></select></label>`:''}</div>
    <div class="bank-pagebar"><strong>${filtered.length} questions</strong><span>Showing ${filtered.length?start+1:0}–${start+questions.length} · Page ${bankPage+1}/${pages}</span><div><button class="btn outline" type="button" data-bank-page="prev" ${bankPage===0?'disabled':''}>← Previous</button><button class="btn outline" type="button" data-bank-page="next" ${bankPage===pages-1?'disabled':''}>Next →</button></div></div>
    <div id="bankQuestionList" class="bank-questions"></div>
    <div class="bank-pagebar bank-footer"><strong>Page ${bankPage+1} of ${pages}</strong><div><button class="btn outline" data-bank-page="prev" ${bankPage===0?'disabled':''}>← Previous</button><button class="btn outline" data-bank-page="next" ${bankPage===pages-1?'disabled':''}>Next →</button></div></div>`;
  questions.forEach((q,i)=>{
    const card=document.createElement('article');card.className='bank-q-card';
    const status=bankStatus[q.id]||'';
    card.innerHTML=`<div class="bank-q-meta"><span>QUESTION ${start+i+1}</span><span>${esc(sourceName(q))}</span></div>${bankSources(q).length>1?`<div class="bank-occurrences">Also in ${bankSources(q).length-1} other digital ${bankSources(q).length===2?'paper':'papers'}</div>`:''}<div class="bank-q-text"></div><div class="bank-q-choices"></div><div class="bank-actions"><button class="btn outline bank-reveal" type="button">Show answer</button><button class="btn outline bank-copy" type="button">Copy Q &amp; A</button><button class="btn outline bank-finish ${status==='finished'?'selected':''}" type="button">${status==='finished'?'✓ Finished':'Mark finished'}</button><button class="btn outline bank-review ${status==='review'?'selected':''}" type="button">${status==='review'?'★ For review':'Mark for review'}</button></div><div class="bank-answer" hidden></div>`;
    setMath(card.querySelector('.bank-q-text'),q.question);
    let bankNoteEl=null;
    if(q.nearestNote){
      bankNoteEl=document.createElement('div');
      bankNoteEl.className='question-nearest-note';
      bankNoteEl.textContent='⚠ Note: No exact single unambiguous answer in the original options — click "Show answer" to see the nearest choice and details.';
      card.querySelector('.bank-q-text').after(bankNoteEl);
    }
    if(q.diagram){const holder=document.createElement('div');addDigitalDiagram(holder,q);card.querySelector('.bank-q-choices').before(...holder.children);}
    q.choices.forEach((c,j)=>{const line=document.createElement('div');line.className='bank-choice';const letter=document.createElement('b');letter.textContent='ABCD'[j]+'.';const body=document.createElement('span');setMath(body,c);line.append(letter,body);card.querySelector('.bank-q-choices').append(line);});
    const ans=card.querySelector('.bank-answer');
    const ansHeading=q.nearestNote?'Nearest / best answer':'Correct answer';
    setMath(ans,`${ansHeading}: ${'ABCD'[q.answer]}. ${q.choices[q.answer]}\n${q.explanation||'No explanation available in the digital source.'}`);
    card.querySelector('.bank-reveal').onclick=e=>{ans.hidden=!ans.hidden;card.classList.toggle('answer-shown',!ans.hidden);e.currentTarget.textContent=ans.hidden?'Show answer':'Hide answer';if(bankNoteEl){bankNoteEl.classList.toggle('is-review',!ans.hidden);setMath(bankNoteEl,ans.hidden?'⚠ Note: No exact single unambiguous answer in the original options — click "Show answer" to see the nearest choice and details.':'⚠ '+q.nearestNote);}math();};
    card.querySelector('.bank-copy').onclick=async e=>{const ok=await writeClipboard(`Question: ${q.question}\n${q.choices.map((c,j)=>'ABCD'[j]+'. '+c).join('\n')}\nCorrect answer: ${'ABCD'[q.answer]}. ${q.choices[q.answer]}\n${q.explanation||''}`);e.currentTarget.textContent=ok?'✓ Copied':'Copy failed';setTimeout(()=>{if(e.currentTarget.isConnected)e.currentTarget.textContent='Copy Q & A';},1200);};
    const update=(newStatus)=>{if(bankStatus[q.id]===newStatus)delete bankStatus[q.id];else bankStatus[q.id]=newStatus;bankSave();card.querySelector('.bank-finish').textContent=bankStatus[q.id]==='finished'?'✓ Finished':'Mark finished';card.querySelector('.bank-review').textContent=bankStatus[q.id]==='review'?'★ For review':'Mark for review';card.querySelector('.bank-finish').classList.toggle('selected',bankStatus[q.id]==='finished');card.querySelector('.bank-review').classList.toggle('selected',bankStatus[q.id]==='review');const bp=$('#bankProgress');if(bp)bp.innerHTML=bankProgressHTML();};
    card.querySelector('.bank-finish').onclick=()=>update('finished');card.querySelector('.bank-review').onclick=()=>update('review');
    $('#bankQuestionList').append(card);
  });
  $('#bankSearch').oninput=e=>{const caret=e.currentTarget.selectionStart;bankSearch=e.currentTarget.value;bankPage=0;renderQuestionBank();const b=$('#bankSearch');b?.focus();b?.setSelectionRange(caret,caret);};
  $('#bankView').onchange=e=>{bankView=e.currentTarget.value;bankPage=0;renderQuestionBank();};
  if($('#bankMath'))$('#bankMath').onchange=e=>{bankMathPart=e.currentTarget.value;bankPage=0;renderQuestionBank();};
  attach('[data-bank-page]',e=>{const next=e.currentTarget.dataset.bankPage==='next'?1:-1;bankPage+=next;renderQuestionBank();$('#questionBankArea')?.scrollIntoView({block:'start',behavior:'smooth'});});
  math();
}
function pdfSavedKey(p){return 'normalone_pdf_answers_v2_'+p.id;}
function pdfReadSaved(p){try{return JSON.parse(localStorage.getItem(pdfSavedKey(p))||'{}');}catch{return {};}}
function pdfSourceData(){return pdfPaper?MIDTERM_QUIZDATA[pdfPaper.id]||{}:{};}
function pdfHasKey(){return !!(pdfPaper&&Array.isArray(pdfPaper.answerKey)&&pdfPaper.answerKey.length===pdfQuestionCount);}
function pdfSave(){if(!pdfPaper)return;try{localStorage.setItem(pdfSavedKey(pdfPaper),JSON.stringify({answers:pdfAnswers,marks:pdfMarks,notes:pdfNotes,questionCount:pdfQuestionCount,deadline:pdfDeadline,durationMs:pdfDurationMs,submitted:pdfSubmitted}));}catch(e){console.warn('Could not save midterm attempt',e);}}
function pdfTick(){if(!pdfPaper||view!=='paper')return;const clock=$('#pdfClock');if(clock)clock.textContent=pdfDeadline==null?'UNTIMED':fmtTime(pdfDeadline-Date.now());const label=$('#pdfTimerLabel');if(label)label.textContent=pdfSubmitted?'SUBMITTED':'TIME LEFT';const timer=$('#pdfTimerBox');if(timer)timer.classList.toggle('urgent',pdfDeadline!=null&&pdfDeadline-Date.now()<=300000&&!pdfSubmitted);if(pdfDeadline!=null&&pdfDeadline<=Date.now()&&!pdfSubmitted)pdfSubmit(true);}
function pdfStartTimer(){clearInterval(pdfTimerInterval);if(!pdfSubmitted)pdfTimerInterval=setInterval(pdfTick,500);pdfTick();}
function pdfFormatKey(){return pdfHasKey()?'Source answer table':'Unverified / unavailable key';}
function pdfCounter(){return Object.keys(pdfAnswers).filter(k=>Number(k)<pdfQuestionCount&&pdfAnswers[k]).length+Object.keys(pdfNotes).filter(k=>Number(k)<pdfQuestionCount&&pdfNotes[k]&&!pdfAnswers[k]).length;}
function openPDFPaper(id){
  const p=MIDTERM_PDFS.find(p=>p.id===id);if(!p)return;
  view='paper';pdfPaper=p;clearInterval(pdfTimerInterval);
  const meta=pdfSourceData(),old=pdfReadSaved(p);
  pdfAnswers=old.answers||{};pdfMarks=old.marks||{};pdfNotes=old.notes||{};
  pdfQuestionCount=Number.isInteger(old.questionCount)&&old.questionCount>0?Math.min(old.questionCount,200):meta.count||20;
  pdfDurationMs=old.durationMs===null?null:Number.isFinite(old.durationMs)?old.durationMs:(meta.durationMin||30)*60000;
  pdfSubmitted=old.submitted||null;
  pdfDeadline=old.deadline===null?null:Number.isFinite(old.deadline)?old.deadline:Date.now()+(pdfDurationMs??0);
  if(!Object.keys(old).length){pdfDeadline=Date.now()+pdfDurationMs;pdfSave();}
  pdfFilter='all';setSidebarActive();
  const grade=pdfHasKey();
  root.innerHTML=`<div class="exam-banner exam-banner--sticky pdf-sticky-banner"><div class="crumb"><button id="backFromPDF" type="button">← Midterm Exam</button><span class="exam-banner-examname">/ ${esc(displayExamTitle(p))}</span></div><div class="timer-controls"><button class="btn outline edit-timer" id="pdfTimerChange" type="button">Change timer</button><div class="timer" id="pdfTimerBox"><div><span class="timer-label" id="pdfTimerLabel">${pdfSubmitted?'SUBMITTED':'TIME LEFT'}</span><span id="pdfClock">${pdfDeadline==null?'UNTIMED':fmtTime(pdfDeadline-Date.now())}</span></div><span>◷</span></div></div></div>
  <section class="pdf-hero"><div class="eyebrow">TIMED MIDTERM / ${esc(p.course.toUpperCase())}</div><div class="exam-title-inline"><h1>${esc(displayExamTitle(p))}</h1>${professorTag(p)}</div><p>${esc(p.filename)} · ${p.pages} pages · ${esc(p.note)}</p>${p.keyNote?`<p class="source-note">${esc(p.keyNote)}</p>`:''}<div class="pdf-links"><a class="btn outline" target="_blank" rel="noopener" href="${encodeURI(p.url)}">Open paper in separate source PDF ↗</a><a class="btn outline" download="Normal_One_Source_Library.pdf" href="Normal_One_Source_Library.pdf">Download source library ↓</a>${p.answerUrl?`<a class="btn outline" target="_blank" rel="noopener" href="${encodeURI(p.answerUrl)}">Open model answer ↗</a>`:''}</div></section>
  <p class="library-help">Each original document is preserved in the separately supplied Normal_One_Source_Library.pdf (not included in the website ZIP). Place that PDF beside index.html to display the source questions. Read each question on the left, then select your answer or enter a written response on the right. The timer runs while you work, and your attempt is saved in this browser. ${grade?'A model answer table is provided for grading.':'No trustworthy matched answer key was available for automatic grading; results will show your recorded answers without inventing a score.'}</p>
  <div class="pdf-workspace has-sheet"><div class="pdf-viewer-wrap"><iframe title="Original exam PDF" src="${encodeURI(p.url)}&toolbar=1&navpanes=0" loading="eager"></iframe><p>PDF not displaying? Place the separate <strong>Normal_One_Source_Library.pdf</strong> alongside index.html, then <a href="${encodeURI(p.url)}" target="_blank" rel="noopener">open the document in a new tab.</a></p></div><aside class="pdf-answer-sheet pdf-quiz-sheet" id="pdfSheet"></aside></div>`;
  $('#backFromPDF').onclick=()=>{clearInterval(pdfTimerInterval);pdfSave();pdfPaper=null;courseTab[selectedCourse]='midterms';renderCoursePortal();saveRoute(true);};
  $('#pdfTimerChange').onclick=()=>pdfChangeTimer();
  renderPDFSheet();pdfStartTimer();saveRoute();window.scrollTo({top:0,behavior:'instant'});
}
function pdfChangeTimer(){
  const p=pdfPaper;if(!p)return;
  const minutes=pdfDeadline==null?'':Math.max(1,Math.ceil((pdfDeadline-Date.now())/60000));
  const entry=prompt('Set remaining minutes (1–9999). Enter 0 for no time limit.',String(minutes));
  if(entry===null)return;
  const n=Number(entry.trim());if(!Number.isInteger(n)||n<0||n>9999){alert('Enter a whole number from 0 to 9999.');return;}
  pdfDurationMs=n===0?null:n*60000;pdfDeadline=n===0?null:Date.now()+pdfDurationMs;pdfSave();pdfStartTimer();
}
function pdfSetCount(){
  const meta=pdfSourceData();const number=prompt('How many numbered questions are in this PDF? The source may include multi-part written problems. Enter 1–200.',String(pdfQuestionCount));
  if(number===null)return;const n=Number(number.trim());if(!Number.isInteger(n)||n<1||n>200){alert('Enter a whole number from 1 to 200.');return;}
  if(pdfSubmitted){alert('Start a new attempt to change the question count.');return;}
  pdfQuestionCount=n;pdfSave();renderPDFSheet();
}
function pdfPick(i,val){if(pdfSubmitted)return;if(pdfAnswers[i]===val)delete pdfAnswers[i];else pdfAnswers[i]=val;pdfSave();renderPDFSheet(i);}
function pdfMark(i,mark){if(pdfMarks[i]===mark)delete pdfMarks[i];else pdfMarks[i]=mark;pdfSave();renderPDFSheet(i);}
function renderPDFSheet(focusIndex=-1){
  const p=pdfPaper,sheet=$('#pdfSheet');if(!p||!sheet)return;
  const meta=pdfSourceData(),key=pdfHasKey(),answered=pdfCounter();
  const oldScroll=sheet.querySelector('.pdf-sheet-items')?.scrollTop||0;
  const validAnswers=Object.keys(pdfAnswers).filter(k=>Number(k)<pdfQuestionCount&&pdfAnswers[k]).length;
  let score=null;if(pdfSubmitted&&key)score=p.answerKey.reduce((n,correct,i)=>n+(pdfAnswers[i]===correct?1:0),0);
  const indexed=Array.from({length:pdfQuestionCount},(_,i)=>i).filter(i=>pdfFilter==='all'||pdfFilter==='answered'&&Boolean(pdfAnswers[i]||pdfNotes[i])||pdfFilter==='unanswered'&&!pdfAnswers[i]&&!pdfNotes[i]||pdfFilter==='review'&&pdfMarks[i]==='review');
  const countAlert=meta.estimated||!meta.count?`<p class="pdf-count-note">${meta.count?'Question count was detected from extracted PDF text; confirm the number against the source.':'The paper is scanned or uses written-response formatting. Set the question count to match the original.'}</p>`:'';
  sheet.innerHTML=`<div class="pdf-sheet-head"><div><h2>${pdfSubmitted?'Exam review':'Answer your exam'}</h2><small>${answered} / ${pdfQuestionCount} recorded · ${pdfMarks&&Object.values(pdfMarks).filter(x=>x==='review').length||0} marked for review</small></div></div>
  <div class="pdf-sheet-tools"><button type="button" class="btn outline" id="pdfCountChange" ${pdfSubmitted?'disabled':''}>Questions: ${pdfQuestionCount} ✎</button><button type="button" class="btn outline" id="pdfRestart">${pdfSubmitted?'New attempt':'Restart'}</button></div>${countAlert}
  <div class="pdf-progress"><div style="width:${Math.max(0,Math.min(100,answered/pdfQuestionCount*100))}%"></div></div>
  <label class="pdf-filter-label">Quick filter <select id="pdfQuestionFilter"><option value="all" ${pdfFilter==='all'?'selected':''}>All questions</option><option value="answered" ${pdfFilter==='answered'?'selected':''}>Answered</option><option value="unanswered" ${pdfFilter==='unanswered'?'selected':''}>Unanswered</option><option value="review" ${pdfFilter==='review'?'selected':''}>For review</option></select></label>
  ${pdfSubmitted?`<div class="pdf-result-banner">${score!==null?`<strong>${score} / ${pdfQuestionCount} correct (${Math.round(100*score/pdfQuestionCount)}%)</strong><span>Marked using the supplied model-answer table; review source explanations where available.</span>`:`<strong>Attempt submitted — not automatically scored</strong><span>No reliable answer key is available for this particular document. Your selections and written work are preserved for self-checking against the original.</span>`}</div>`:''}
  <div class="pdf-sheet-items">${indexed.map(i=>{const ans=pdfAnswers[i]||'',correct=key?p.answerKey[i]:'',stem=meta.prompts?.[String(i+1)]||'';const isWritten=meta.sourceKind==='Mixed / written';
    return `<article class="pdf-quiz-item" id="pdf-question-${i+1}"><div class="pdf-quiz-head"><strong>Question ${i+1}</strong><span>${ans?'Answered':pdfNotes[i]?'Written work saved':'Unanswered'}</span></div>${stem?`<p class="pdf-quiz-stem">${esc(stem)}</p>`:`<p class="pdf-quiz-hint">Refer to Question ${i+1} in the original PDF${isWritten?' (write your solution below if needed)':''}.</p>`}
      <div class="pdf-sheet-options pdf-choice-row">${'ABCD'.split('').map(letter=>`<button type="button" data-pdf-choice="${i}:${letter}" class="${ans===letter?'picked ':''}${pdfSubmitted&&key?(letter===correct?'correct':ans===letter?'wrong':''):''}" ${pdfSubmitted?'disabled':''} aria-label="Question ${i+1}, option ${letter}" aria-pressed="${ans===letter}">${letter}</button>`).join('')}</div>
      ${isWritten?`<textarea class="pdf-written-answer" data-pdf-note="${i}" rows="2" placeholder="Your steps / written answer…" ${pdfSubmitted?'readonly':''}>${esc(pdfNotes[i]||'')}</textarea>`:''}
      <div class="pdf-mark-row"><button type="button" class="btn outline pdf-mark-btn ${pdfMarks[i]==='review'?'selected':''}" data-pdf-mark="${i}:review">${pdfMarks[i]==='review'?'★ For review':'☆ Review later'}</button><button type="button" class="btn outline pdf-mark-btn ${pdfMarks[i]==='finished'?'selected':''}" data-pdf-mark="${i}:finished">${pdfMarks[i]==='finished'?'✓ Finished':'Mark finished'}</button></div>
      ${pdfSubmitted&&key?`<div class="pdf-key-reveal"><strong>Correct answer: ${correct}</strong> ${ans===correct?'✓ Your choice is correct':ans?'Your choice: '+esc(ans):'No choice recorded'}</div>`:''}
    </article>`;}).join('')||'<p class="pdf-empty-filter">No questions match this filter.</p>'}</div>
  <div class="pdf-sheet-actions">${pdfSubmitted?`<button class="btn secondary" id="pdfNewAttempt" type="button">Start a new attempt ↻</button>`:`<button class="btn primary" id="pdfSubmit" type="button">Submit exam →</button><p>${key?'Your score and correct letters will be shown after submission.':'Submission saves the attempt. No score will be invented without a matched correct-answer key.'}</p>`}</div>`;
  const scrollBox=sheet.querySelector('.pdf-sheet-items');if(scrollBox)scrollBox.scrollTop=oldScroll;
  attach('[data-pdf-choice]',e=>{const [i,letter]=e.currentTarget.dataset.pdfChoice.split(':');pdfPick(Number(i),letter);});
  attach('[data-pdf-mark]',e=>{const [i,mark]=e.currentTarget.dataset.pdfMark.split(':');pdfMark(Number(i),mark);});
  sheet.querySelectorAll('[data-pdf-note]').forEach(text=>{text.onchange=e=>{pdfNotes[e.currentTarget.dataset.pdfNote]=e.currentTarget.value;pdfSave();};});
  $('#pdfQuestionFilter').onchange=e=>{pdfFilter=e.currentTarget.value;renderPDFSheet();};
  $('#pdfCountChange').onclick=pdfSetCount;
  $('#pdfRestart').onclick=()=>{if(confirm('Start a new timed attempt? Your saved choices will be cleared.'))pdfReset();};
  if($('#pdfSubmit'))$('#pdfSubmit').onclick=()=>{if(confirm('Submit this midterm exam? You cannot change answers after submission.'))pdfSubmit(false);};
  if($('#pdfNewAttempt'))$('#pdfNewAttempt').onclick=()=>pdfReset();
}
function pdfReset(){const meta=pdfSourceData();pdfAnswers={};pdfMarks={};pdfNotes={};pdfSubmitted=null;pdfFilter='all';pdfDurationMs=(meta.durationMin||30)*60000;pdfDeadline=Date.now()+pdfDurationMs;pdfSave();renderPDFSheet();pdfStartTimer();}
function pdfSubmit(auto){if(!pdfPaper||pdfSubmitted)return;pdfSubmitted={at:Date.now(),auto:!!auto};pdfSave();clearInterval(pdfTimerInterval);renderPDFSheet();pdfTick();}

// New attempts start with a configurable timer, and existing attempts retain their deadline.
function createAttempt(exam,durationMs) {
  clearInterval(timerInterval);
  const stamp=Date.now(),order=examQ(exam).map(q=>q.id),perms=Object.fromEntries(order.map(id=>{const qq=Q.find(q=>q.id===id);const len=Math.max(2,(qq?.choices||[]).length);if(isTrueFalseQ(qq))return [id,orderedChoicePerm(qq)];if(isOrderLockedQ(qq))return [id,Array.from({length:len},(_,k)=>k)];return [id,shuffle(hash(id+'_'+stamp),len)];}));
  attempt={exam,createdAt:stamp,deadline:durationMs==null?null:stamp+durationMs,durationMs,submitted:null,answers:{},order,perms,pageSize:initialPageSize(order.length)};
  currentExam=exam; if(isMathExam(EXAMS.find(e=>e.id===exam)?.paperId)) selectedPart=['D','S','F'].includes(EXAMS.find(e=>e.id===exam)?.partId)?EXAMS.find(e=>e.id===exam).partId:selectedPart; atIndex=0; reviewFilter='all'; store();
  enterExam();
}
function resume(exam,saved) {
  clearInterval(timerInterval); attempt=saved; currentExam=exam; if(isMathExam(EXAMS.find(e=>e.id===exam)?.paperId)) selectedPart=['D','S','F'].includes(EXAMS.find(e=>e.id===exam)?.partId)?EXAMS.find(e=>e.id===exam).partId:selectedPart; atIndex=0; reviewFilter='all';
  if(!attempt.pageSize) attempt.pageSize=initialPageSize(attempt.order.length);
  enterExam();
}
function enterExam(recordRoute=true) {
  view='exam'; renderExam(); tickTimer();
  if(view==='exam') timerInterval=setInterval(tickTimer,500);
  if(recordRoute) saveRoute();
}
function tickTimer() {
  if(!attempt || view!=='exam') return;
  const left=attempt.deadline == null ? null : attempt.deadline-Date.now();
  const clock=$('#clock'); if(clock) clock.textContent=left==null?'UNTIMED':fmtTime(left);
  $('#timerBox')?.classList.toggle('urgent',left!=null && left<15*60*1000);
  if(left!=null && left<=0) submit(true);
}

function timerPref(exam) {
  try { const val=JSON.parse(localStorage.getItem(TIMER_KEY+exam)); if(val && (val.durationMs===null || Number.isFinite(val.durationMs))) return val.durationMs; } catch {}
  return exam && String(exam).startsWith('ENERGYMID26M2') ? 30 * 60 * 1000 : exam && String(exam).startsWith('ENERGYBANK26') ? 60 * 60 * 1000 : DEFAULT_DURATION;
}
function openTimerSettings(exam,mode) {
  timerContext={exam,mode};
  const adjusting=mode==='adjust';
  const defaultMs=adjusting ? (attempt.deadline==null?null:Math.max(1000,attempt.deadline-Date.now())) : timerPref(exam);
  const seconds=defaultMs==null?DEFAULT_DURATION/1000:Math.ceil(defaultMs/1000);
  $('#timerTitle').textContent=adjusting?'Change remaining time':'Choose your exam timer';
  $('#timerIntro').textContent=adjusting?'Set a new time remaining for this attempt. Your answers and progress will not change.':'Choose a duration before starting. The default is 3 hours, but you can use any hours, minutes and seconds, or study without a timer.';
  $('#timerHours').value=Math.floor(seconds/3600);
  $('#timerMinutes').value=Math.floor(seconds%3600/60);
  $('#timerSeconds').value=seconds%60;
  $('#timerUnlimited').checked=defaultMs==null;
  $('#timerError').textContent='';
  $('#timerConfirm').textContent=adjusting?'Save remaining time':'Start exam →';
  toggleTimerFields();
  $('#timerOverlay').classList.remove('hide');
}
function toggleTimerFields() {
  const off=$('#timerUnlimited').checked;
  document.querySelectorAll('.time-field input').forEach(el=>el.disabled=off);
  $('#timeInputs').classList.toggle('muted-time',off);
}
function closeTimerSettings() { $('#timerOverlay').classList.add('hide'); timerContext=null; }
function saveTimerSettings() {
  if(!timerContext) return;
  const unlimited=$('#timerUnlimited').checked;
  const raw=[$('#timerHours').value,$('#timerMinutes').value,$('#timerSeconds').value];
  const vals=raw.map(Number);
  if(!unlimited && (raw.some(v=>v==='') || vals.some(x=>!Number.isInteger(x)) || vals[0]<0 || vals[0]>9999 || vals[1]<0 || vals[1]>59 || vals[2]<0 || vals[2]>59 || vals.every(x=>x===0))) {
    $('#timerError').textContent='Enter a duration of at least 1 second (0–9999 hours, 0–59 minutes, 0–59 seconds), or select No time limit.';
    return;
  }
  const ms=unlimited?null:((vals[0]*3600)+(vals[1]*60)+vals[2])*1000;
  const {exam,mode}=timerContext;
  localStorage.setItem(TIMER_KEY+exam,JSON.stringify({durationMs:ms}));
  closeTimerSettings();
  if(mode==='adjust') {
    if(!attempt || view!=='exam') return;
    attempt.deadline=ms==null?null:Date.now()+ms;
    attempt.durationMs=ms;
    store(); renderExam(); tickTimer();
  } else createAttempt(exam,ms);
}

function getPageInfo() {
  const questions=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean);
  const size=Math.min(questions.length,Math.max(1,Number(attempt.pageSize)||1));
  const page=Math.floor(atIndex/size);
  const first=page*size, last=Math.min(first+size,questions.length);
  return {questions,size,page,first,last,totalPages:Math.ceil(questions.length/size)};
}
function pagerHTML(p,kind) {
  return `<div class="page-nav"><span>Showing <strong>${p.first+1}–${p.last}</strong> of ${p.questions.length} · Page ${p.page+1} / ${p.totalPages}</span><div><button class="btn secondary" data-prev-page ${p.page===0?'disabled':''}>← Previous page</button><button class="btn primary" data-next-page>${p.page===p.totalPages-1?'Review & submit →':'Next page →'}</button></div></div>`;
}
function updateCounters() {
  if(!attempt || view!=='exam') return;
  const questions=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean), answered=questions.filter(q=>getMarked(q)!==null).length;
  if($('#answeredCounter')) $('#answeredCounter').textContent=`${answered} / ${questions.length} answered`;
  if($('#progressBar')) $('#progressBar').style.width=`${100*answered/questions.length}%`;
  document.querySelectorAll('[data-nav]').forEach(button=>{const q=questions[+button.dataset.nav];button.classList.toggle('answered',getMarked(q)!==null);});
}


// Source-authored vector diagrams; no screenshots or image files.
function drawPolar(){const CX=220,CY=178,S=47;let xy=(r,t)=>[CX+S*r*Math.cos(t),CY-S*r*Math.sin(t)];const path=(f,from,to,n=200)=>Array.from({length:n+1},(_,i)=>{const t=from+(to-from)*i/n;const p=xy(f(t),t);return (i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2);}).join(' ');
const shade=path(t=>3*Math.sin(t),Math.PI/6,5*Math.PI/6)+' '+path(t=>1+Math.sin(t),5*Math.PI/6,Math.PI/6,200).replace('M','L')+' Z';
const circle=path(t=>3*Math.sin(t),0,Math.PI),cardioid=path(t=>1+Math.sin(t),0,2*Math.PI);
return `<svg class="diagram" viewBox="0 0 440 298" width="440" height="298" role="img" aria-label="Digitally redrawn polar curves with shaded area between the upper circle and cardioid"><line x1="20" y1="178" x2="415" y2="178" stroke="#96a9bb"/><line x1="220" y1="10" x2="220" y2="282" stroke="#96a9bb"/><path d="${shade}" fill="#f1c044" fill-opacity=".52"/><path d="${circle}" fill="none" stroke="#1574c8" stroke-width="2.5"/><path d="${cardioid}" fill="none" stroke="#d45757" stroke-width="2.5"/><text x="245" y="25" fill="currentColor" font-size="12">circle: r = 3 sin θ</text><text x="245" y="44" fill="currentColor" font-size="12">cardioid: r = 1 + sin θ</text><text x="409" y="196" fill="currentColor" font-size="12">x</text><text x="228" y="15" fill="currentColor" font-size="12">y</text></svg><div class="diagramlabel">Digitally redrawn diagram of the shaded region (not an exam screenshot).</div>`;}
function drawHelix(){const pts=[];const ax=(x,y,z)=>[225+x*62+y*33,253-y*29-z*12+x*8];for(let i=0;i<=280;i++){let t=3*Math.PI*i/280;pts.push(ax(Math.cos(t),Math.sin(t),t));}let d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2)).join(' ');return `<svg class="diagram" viewBox="0 0 440 310" width="440" height="310" role="img" aria-label="Digitally generated 3D projection of the helix r(t)=(cos t, sin t, t)"><path d="M225 278 L225 25" stroke="#9eb0c0" stroke-width="1.5" stroke-dasharray="5 5"/><path d="M75 278 L375 278" stroke="#9eb0c0" stroke-width="1.5"/><path d="${d}" stroke="#d45f65" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="236" y="22" font-size="12" fill="currentColor">z</text><text x="377" y="278" font-size="12" fill="currentColor">x</text><text x="235" y="296" font-size="12" fill="currentColor">r(t) = (cos t, sin t, t)</text></svg><div class="diagramlabel">Digital parametric helix illustration.</div>`;}

// Vector-only illustrations for the Prof. Seham lecture examples.
// Every curve is generated from coordinates; no PDF scans, canvas bitmaps or images.
function drawLectureDiagram(kind){
  const W=440,H=300;
  const color='#4e86cf', red='#d35b6b',green='#6d9b32',axis='#9cadbc';
  const text=(x,y,s,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="13" fill="currentColor">${s}</text>`;
  const axes=(cx=220,cy=163)=>`<path d="M24 ${cy} H416 M${cx} 24 V278" stroke="${axis}" stroke-width="1.35"/><path d="M408 ${cy-4}l8 4 -8 4 M${cx-4} 32l4 -8 4 8" fill="none" stroke="${axis}"/>${text(417,cy+16,'x')}${text(cx+12,21,'y')}`;
  const path=(fn,a,b,N=200)=>Array.from({length:N+1},(_,i)=>{const p=fn(a+(b-a)*i/N);return `${i?'L':'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`;}).join(' ');
  const circle=(x,y,r,stroke=color)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" stroke-width="2.4" fill="none"/>`;
  let content='',label='Vector diagram (digitally drawn, not a screenshot).';
  if(kind==='levels'||kind==='hemilevels'){
    content=axes();
    const radii=kind==='levels'?[0,43,80,111]:[113,88,53,0];
    const labels=kind==='levels'?['c = 0','c = 1','c = 4','c = 9']:['z = 0','z = 1','z = 2','z = 3'];
    radii.forEach((r,i)=>{content+=r===0?`<circle cx="220" cy="163" r="4" fill="${red}"/>`:circle(220,163,r,i%2?color:green);
      content+=text(230+r/1.5,155-r/1.5,labels[i]);});
    label=kind==='levels'?'Concentric level curves of z = x² + y².':'Concentric level curves on the upper hemisphere z = √(9 − x² − y²).';
  } else if(kind==='circle'){
    content=axes()+circle(220,163,110)+`<circle cx="220" cy="53" r="5" fill="${red}"/><circle cx="220" cy="273" r="5" fill="${red}"/><circle cx="110" cy="163" r="5" fill="${green}"/><circle cx="330" cy="163" r="5" fill="${green}"/>`+text(237,50,'maximum')+text(339,181,'minimum');
    label='Unit circle: maxima at (0, ±1), minima at (±1, 0).';
  } else if(kind==='rose'){
    const xy=t=>{let r=108*Math.cos(2*t);return [220+r*Math.cos(t),158-r*Math.sin(t)];};
    content=axes(220,158)+`<path d="${path(xy,0,Math.PI*2,500)}" fill="#8b74dc22" stroke="${red}" stroke-width="3"/>`+text(22,285,'r = cos(2θ)');
    label='Four-petal rose r = cos(2θ).';
  } else if(kind==='polar_common_example'){
    const C=148,Y=162,S=68;
    const xy=(r,t)=>[C+S*r*Math.cos(t),Y-S*r*Math.sin(t)];
    const cardio=t=>xy(1+Math.cos(t),t), circ=t=>xy(3*Math.cos(t),t);
    const common=t=>xy(Math.min(3*Math.cos(t),1+Math.cos(t)),t);
    content=axes(C,Y)+`<path d="${path(common,-Math.PI/2,Math.PI/2,250)} Z" fill="#92bf514d" stroke="none"/>`+
      `<path d="${path(cardio,0,2*Math.PI,340)}" fill="none" stroke="${red}" stroke-width="2.8"/>`+
      `<path d="${path(circ,-Math.PI/2,Math.PI/2,240)}" fill="none" stroke="${color}" stroke-width="2.8"/>`+
      text(210,48,'r = 3 cos θ')+text(210,67,'r = 1 + cos θ');
    label='Cardioid (red), circle (blue) and common interior (shaded).';
  } else if(kind==='parabola_line'){
    const map=(x,y)=>[51+(x+4)*66,253-(y+12)*12];
    const parab=x=>map(x,4-x*x),line=x=>map(x,3*x);
    content=`<path d="M22 253 H417" stroke="${axis}"/><path d="${path(parab,-4,1)} ${path(line,1,-4).replace('M','L')} Z" fill="#7daa4d50"/>`+
      `<path d="${path(parab,-4,1)}" fill="none" stroke="${red}" stroke-width="2.8"/>`+
      `<path d="${path(line,-4,1)}" fill="none" stroke="${color}" stroke-width="2.8"/>`+
      text(75,45,'y = 4 − x²')+text(276,247,'y = 3x')+text(55,278,'(−4, −12)')+text(338,138,'(1, 3)');
    label='Region between the parabola and the straight line, x from −4 to 1.';
  } else if(kind==='semidisk'){
    content=axes()+`<path d="M100 163 A120 120 0 0 1 340 163 L100 163 Z" fill="#8ebf5044" stroke="${color}" stroke-width="2.6"/>`+text(90,184,'(−2, 0)')+text(334,184,'(2, 0)')+text(232,88,'upper half-disk');
    label='Counterclockwise upper half-disk bounded by semicircle and diameter.';
  } else if(kind==='parallelogram'){
    const p=(x,y)=>[60+125*x,256-94*y],coords=[[0,0],[1,2],[2,2],[1,0]];
    content=`<path d="M55 256 H412 M60 262 V20" stroke="${axis}"/>`+
      `<polygon points="${coords.map(v=>p(...v).join(',')).join(' ')}" stroke="${color}" fill="#8ab47d42" stroke-width="2.8"/>`+
      coords.map(v=>text(p(...v)[0],p(...v)[1]-9,`(${v[0]},${v[1]})`)).join('');
    label='Parallelogram with the four supplied vertices.';
  } else if(kind==='triangle'||kind==='triangle_plane'||kind==='triangle_density'){
    const coords=kind==='triangle_density'?[[0,0],[1,0],[1,2]]:kind==='triangle_plane'?[[0,0],[4,0],[0,2]]:[[0,0],[4,0],[0,4]];
    const xmax=kind==='triangle_density'?1:4,ymax=kind==='triangle_plane'||kind==='triangle_density'?2:4;
    const xy=([x,y])=>[65+x*315/xmax,254-y*195/ymax];
    content=`<path d="M54 254 H418 M65 268 V20" stroke="${axis}"/>`+
      `<polygon points="${coords.map(c=>xy(c).join(',')).join(' ')}" fill="#96bc5745" stroke="${color}" stroke-width="2.8"/>`+
      coords.map(c=>{let [xx,yy]=xy(c);return text(xx+6,yy-8,`(${c[0]},${c[1]})`);}).join('');
    label=kind==='triangle_density'?'Triangular plate: y = 0, x = 1, y = 2x.':kind==='triangle_plane'?'Projection of the plane: x + 2y ≤ 4.':'Triangle: x = 0, y = 0, x + y = 4.';
  } else if(kind==='sphere_cone'||kind==='cone_lid'){
    // r-z cross-section; for sphere use circle centered (0,0.5) radius 0.5.
    const cx=220,base=255,S=205;
    const X=r=>cx+S*r,Z=z=>base-S*z;
    content=`<path d="M50 ${base} H393 M${cx} 275 V20" stroke="${axis}"/>`+text(397,base+15,'r')+text(cx+9,21,'z');
    if(kind==='sphere_cone'){
      content+=`<circle cx="${cx}" cy="${Z(.5)}" r="${S*.5}" stroke="${color}" stroke-width="2.8" fill="#8fb5ec33"/>`+
        `<path d="M${X(-.5)} ${Z(.5)} L${cx} ${base} L${X(.5)} ${Z(.5)}" stroke="${red}" stroke-width="2.8" fill="none"/>`+
        text(233,49,'ρ = cos φ')+text(281,204,'z = |r|');
      label='Meridional cross-section of sphere ρ = cos φ and cone φ = π/4.';
    } else {
      content+=`<polygon points="${X(-1)},${Z(1)} ${X(1)},${Z(1)} ${cx},${base}" fill="#9cbb6950" stroke="${red}" stroke-width="2.6"/>`+
        text(227,47,'z = 1')+text(242,190,'z = |r|');
      label='Cross-section of cone capped by plane z = 1.';
    }
  }
  if(!content) return '';
  return `<svg class="diagram" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}">${content}</svg><div class="diagramlabel">${label}</div>`;
}

// Standalone vector-based redraws of the energy diagrams.
// These are DOM-created SVG strings, not source-page images.
function drawEnergyDiagram(kind,showSolutions=false) {
  const stroke='#8ac8d9', accent='#7ab56e', warm='#e4ac5f', ink='#a4b4c8';
  const pre=`<svg class="diagram energy-svg" viewBox="0 0 640 350" width="640" height="350" role="img" aria-label="Digitally recreated ${kind.replaceAll('-', ' ')} system diagram"><defs><marker id="arrow-energy-${kind}" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0 0 L8 3 L0 6" fill="none" stroke="${ink}" stroke-width="1.5"/></marker></defs>`;
  const box=(x,y,w,h,s,n='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="#57a5c51b" stroke="${stroke}" stroke-width="2"/><text x="${x+w/2}" y="${y+h/2-2}" fill="currentColor" font-size="15" font-weight="650" text-anchor="middle">${n&&!showSolutions?'':s}</text>${n?`<circle cx="${x+13}" cy="${y+12}" r="11" fill="${warm}"/><text x="${x+13}" y="${y+17}" text-anchor="middle" font-size="14" font-weight="700" fill="#262a38">${n}</text>`:''}`;
  const line=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${ink}" stroke-width="2.5" marker-end="url(#arrow-energy-${kind})"/>`;
  const lbl=(x,y,v)=>`<text x="${x}" y="${y}" font-size="13" fill="currentColor">${v}</text>`;
  let content='',caption='Digital reconstruction of an energy system diagram.';
  if(kind==='powertrain'){
   content=box(155,125,115,88,'Prime mover',2)+box(370,125,127,88,'Alternator',3)+line(90,165,150,165)+line(270,169,366,169)+line(435,125,435,67)+lbl(60,143,showSolutions?'Primary input':'①')+lbl(416,51,'R · Y · B  AC')+`<circle cx="90" cy="165" r="14" fill="${warm}"/>`+lbl(85,170,'1')+lbl(250,266,'Shaft coupling →');
   caption='Prime mover → alternator: three-phase AC generation. Labels 1, 2 and 3 match the source figure.';
  } else if(kind==='standalone-pv'){
   content=box(204,35,162,70,'Solar PV module',2)+box(208,150,151,66,'Charge controller')+box(208,260,151,65,'Battery',3)+box(20,150,154,75,'Inverter',1)+box(432,155,171,64,'DC loads')+box(19,259,153,65,'AC loads')+line(284,105,284,146)+line(208,183,177,183)+line(86,225,86,255)+line(284,216,284,256)+line(359,182,427,182)+lbl(402,91,showSolutions?'DC generated by solar cell':'');
   caption='Off-grid photovoltaic system. Component 1: inverter; 2: PV module; 3: battery.';
  } else if(kind==='hydro'){
   content=`<path d="M30 153 H230 V100 H350 V265 H30Z" fill="#6d95b52a" stroke="${stroke}" stroke-width="3"/><path d="M225 95 V285" stroke="${warm}" stroke-width="8"/>`+lbl(53,130,showSolutions?'Reservoir / dam ②':'②')+`<path d="M225 218 L340 275" stroke="${stroke}" stroke-width="11" fill="none"/>`+lbl(232,236,showSolutions?'④ Penstock':'④')+box(341,238,110,64,'Turbine',1)+box(486,238,135,64,'Generator',3)+line(451,271,482,271)+line(558,235,558,128)+lbl(478,106,'Transformer &amp; grid')+lbl(40,306,showSolutions?'Hydraulic head drives the turbine':'');
   caption='Hydropower: dam/reservoir 2, penstock 4, turbine 1, generator 3.';
  } else if(kind==='grid-pv'){
   content=`<g transform="translate(50 25) rotate(-10 70 40)"><rect width="128" height="82" fill="#17425e" stroke="${stroke}" stroke-width="3"/><path d="M0 27 H128 M0 54 H128 M32 0 V82 M64 0 V82 M96 0 V82" stroke="#85c1cc" stroke-width="2"/></g>`+lbl(45,129,'PV module')+box(225,38,135,72,'DC controller',1)+box(416,38,142,72,'Inverter',4)+box(416,225,141,64,'Grid meter',5)+box(213,225,147,64,'AC loads',2)+line(170,76,217,76)+line(360,76,412,76)+line(483,114,483,219)+line(410,255,360,255)+lbl(558,192,'Grid');
   caption='Grid-connected PV. Source components 1 (DC-side converter), 2 (AC loads), 4 (inverter), 5 (meter).';
  } else if(kind==='geothermal'){
   content=`<rect x="38" y="194" width="570" height="132" fill="#cc865e20" stroke="#d4ac8c" stroke-width="2"/><path d="M38 195 H608" stroke="${stroke}" stroke-dasharray="8 6" stroke-width="3"/>`+box(185,50,147,65,'Turbine · gen.',3)+box(421,51,155,66,'Condenser',4)+line(330,86,414,86)+`<path d="M89 268 V111 H185" fill="none" stroke="${warm}" stroke-width="8"/>`+`<path d="M498 115 V267" fill="none" stroke="${stroke}" stroke-width="8"/>`+lbl(54,292,'1')+lbl(107,96,showSolutions?'2 · Steam':'2')+lbl(515,291,showSolutions?'5 · Reinjection':'5')+lbl(44,346,showSolutions?'Hot geothermal reservoir':'')+`<path d="M30 320 Q75 290 140 320 T260 318 T390 318 T540 320" fill="none" stroke="${warm}" stroke-width="3"/>`;
   caption='Geothermal steam plant: hot-fluid well 1, steam 2, turbine/generator 3, condenser 4 and reinjection 5.';
  } else if(kind==='zeinab-grid-2025'){
   const lab=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="16" fill="#f2c66b" stroke="#a1783e" stroke-width="1.8"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#1b2936" font-size="17" font-weight="800">${n}</text>`;
   const coil=(x,y)=>`<g stroke="${ink}" stroke-width="2.6" fill="none"><circle cx="${x}" cy="${y-7}" r="12"/><circle cx="${x}" cy="${y+7}" r="12"/></g>`;
   content=`<rect x="36" y="168" width="565" height="49" rx="7" fill="#6aa2c51c" stroke="${stroke}" stroke-width="2"/><rect x="37" y="286" width="563" height="43" rx="7" fill="#6aa2c51c" stroke="${stroke}" stroke-width="2"/>`+
     `<circle cx="151" cy="51" r="27" stroke="${ink}" stroke-width="2.8" fill="#9fd3cf25"/><circle cx="411" cy="51" r="27" stroke="${ink}" stroke-width="2.8" fill="#9fd3cf25"/>`+
     `<path d="M151 78 V116 M411 78 V116 M151 145 V168 M411 145 V168 M122 217 V247 M320 217 V247 M525 217 V247 M122 272 V286 M320 272 V286 M525 272 V286" stroke="${ink}" stroke-width="3" fill="none"/>`+
     coil(151,131)+coil(411,131)+coil(122,261)+coil(320,261)+coil(525,261)+
     `<path d="M88 329 V367 M224 329 V367 M361 329 V367 M528 329 V367" stroke="${ink}" stroke-width="3" fill="none" marker-end="url(#arrow-energy-${kind})"/>`+
     lab(500,133,1)+lab(601,256,2)+lab(317,191,3)+lab(317,309,4)+lab(573,355,5)+
     `<text x="278" y="25" fill="currentColor" text-anchor="middle" font-size="15" font-weight="600">Generation stations</text>`;
   caption='Numbered original geometry: 1 generator-side step-up transformers; 3 transmission network; 2 step-down transformers; 4 distribution network; 5 load feeders.';
  } else if(kind==='electric-power-system'){
   content=box(55,132,125,70,'Transmission line',1)+box(248,130,125,72,'Step-up transformer',2)+box(445,130,125,72,'Consumer / load',3)+line(180,166,243,166)+line(373,166,440,166)+lbl(74,118,showSolutions?'1':'1')+lbl(268,116,showSolutions?'2':'2')+lbl(466,116,showSolutions?'3':'3')+lbl(268,240,showSolutions?'Basic electric power system structure':'');
   caption='Basic electric-power system figure. Component 2 raises voltage; component 1 is the transmission section.';
  } else if(kind==='horizontal-wind-2024'){
   content=`<rect x="70" y="270" width="115" height="26" rx="8" fill="#d5dbe620" stroke="${stroke}" stroke-width="2"/><rect x="112" y="142" width="30" height="128" rx="10" fill="#d5dbe620" stroke="${stroke}" stroke-width="2"/><rect x="105" y="104" width="90" height="42" rx="12" fill="#57a5c51b" stroke="${stroke}" stroke-width="2"/><circle cx="92" cy="124" r="16" fill="#ffffff" stroke="${ink}" stroke-width="2"/><path d="M92 124 L36 111" stroke="${warm}" stroke-width="9" stroke-linecap="round"/><path d="M92 124 L55 72" stroke="${warm}" stroke-width="9" stroke-linecap="round"/><path d="M92 124 L62 176" stroke="${warm}" stroke-width="9" stroke-linecap="round"/><rect x="165" y="115" width="17" height="17" rx="4" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="42" y="105" font-size="14">1</text><text x="182" y="108" font-size="14">3</text><text x="117" y="310" font-size="14">6</text>`;
   caption='Horizontal-axis wind turbine. In this paper, 1 is the rotor blade, 6 is the foundation, and question 30 refers to component 3.';
  } else if(kind==='horizontal-wind-2023'){
   content=`<rect x="70" y="270" width="115" height="26" rx="8" fill="#d5dbe620" stroke="${stroke}" stroke-width="2"/><rect x="112" y="142" width="30" height="128" rx="10" fill="#d5dbe620" stroke="${stroke}" stroke-width="2"/><rect x="105" y="104" width="90" height="42" rx="12" fill="#57a5c51b" stroke="${stroke}" stroke-width="2"/><circle cx="92" cy="124" r="16" fill="#ffffff" stroke="${ink}" stroke-width="2"/><path d="M92 124 L36 111" stroke="${warm}" stroke-width="9" stroke-linecap="round"/><path d="M92 124 L55 72" stroke="${warm}" stroke-width="9" stroke-linecap="round"/><path d="M92 124 L62 176" stroke="${warm}" stroke-width="9" stroke-linecap="round"/><rect x="165" y="115" width="17" height="17" rx="4" fill="#fff" stroke="${ink}" stroke-width="2"/><text x="160" y="101" font-size="14">1</text><text x="47" y="170" font-size="14">4</text><text x="182" y="108" font-size="14">6</text>`;
   caption='Horizontal-axis wind turbine. In this paper, component 1 is the brake, 4 is the blade, and 6 is the generator.';
  } else return '';
  return pre+content+'</svg><div class="diagramlabel">'+(showSolutions?caption:'Numbered components are intentionally unlabeled during practice.')+'</div>';
}

function drawMidtermElectronics(kind){
 if(!/^elmid(?:23-fig[1-9]|26-(?:clip|series|parallel))$/.test(kind))return '';
 const stroke='#54788b',label='#546678',pale='#91b6cc20',pink='#ecd0bb40';
 const line=(x,y,X,Y)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${stroke}" stroke-width="2.9" stroke-linecap="round" fill="none"/>`;
 const res=(x,y,horizontal,value)=>horizontal?`<rect x="${x}" y="${y-11}" width="82" height="22" rx="3" stroke="${stroke}" stroke-width="2" fill="${pink}"/><text x="${x+41}" y="${y+29}" fill="currentColor" text-anchor="middle" font-size="14">${value}</text>`:`<rect x="${x-12}" y="${y}" width="24" height="63" rx="3" stroke="${stroke}" stroke-width="2" fill="${pink}"/><text x="${x+25}" y="${y+36}" fill="currentColor" font-size="14">${value}</text>`;
 const diode=(x,y,rev=false,txt='')=>`<g transform="translate(${x},${y}) ${rev?'rotate(180)':''}"><path d="M-25 -15 L8 0 L-25 15 Z" fill="${pale}" stroke="${stroke}" stroke-width="2"/><path d="M8 -19 V19" stroke="${stroke}" stroke-width="3"/></g>${txt?`<text x="${x}" y="${y-30}" fill="currentColor" font-size="14" text-anchor="middle">${txt}</text>`:''}`;
 const source=(x,y,v)=>`<circle cx="${x}" cy="${y}" r="29" fill="white" stroke="${stroke}" stroke-width="2.3"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="currentColor" font-size="14">${v}</text>`;
 const ground=(x,y)=>`<path d="M${x-13} ${y} H${x+13} M${x-8} ${y+7} H${x+8} M${x-3} ${y+14} H${x+3}" stroke="${stroke}" stroke-width="2.3"/>`;
 const title=(t)=>`<text x="34" y="37" fill="${label}" font-size="15" font-weight="700">${t}</text>`;
 const pre='<svg viewBox="0 0 650 315" class="diagram midterm-svg" role="img" aria-label="Digital circuit drawing with component values">';
 let body='';
 if(kind==='elmid26-clip'){
   body=title('Two-diode voltage limiter · Si, 0.7 V per forward diode')+
     source(78,151,'Vi')+line(78,122,78,82)+line(78,82,158,82)+res(158,82,true,'10 kΩ')+line(240,82,357,82)+line(357,82,570,82)+
     line(78,180,78,254)+line(78,254,570,254)+
     line(352,82,352,128)+diode(352,156,false,'D1 · Si')+line(352,175,352,191)+source(352,217,'+5.3 V')+line(352,246,352,254)+
     line(510,82,510,124)+diode(510,156,true,'D2 · Si')+line(510,174,510,187)+source(510,217,'−7.3 V')+line(510,246,510,254)+
     `<text x="580" y="100" font-size="15" fill="currentColor">Vₒ</text>`;
 }else if(kind==='elmid26-series'){
   body=title('12 V source · forward Si and Ge diodes in series')+
    line(73,140,135,140)+diode(160,140,false,'Si · 0.7 V')+line(170,140,256,140)+diode(282,140,false,'Ge · 0.3 V')+line(295,140,389,140)+
    line(389,140,449,140)+res(449,140,true,'5.6 kΩ')+line(531,140,569,140)+
    `<text x="67" y="115" fill="currentColor">+12 V</text><text x="539" y="120" fill="currentColor">Vₒ</text>`;
 }else if(kind==='elmid26-parallel'){
   body=title('12 V · parallel silicon and germanium diode network')+
   line(88,112,190,112)+line(190,82,190,218)+line(190,82,414,82)+line(190,218,414,218)+
   diode(300,82,false,'Si · 0.7 V')+diode(300,218,false,'Ge · 0.3 V')+line(414,82,414,218)+line(414,147,500,147)+
   line(500,147,500,178)+res(500,178,false,'2.2 kΩ')+line(500,241,500,256)+ground(500,263)+
   `<text x="92" y="90" fill="currentColor">+12 V</text><text x="510" y="136" fill="currentColor">Vₒ</text>`;
 }else if(kind==='elmid23-fig1'){
   body=title('Silicon / germanium branch and resistor')+source(110,165,'20 V')+line(110,136,110,87)+line(110,87,482,87)+line(110,194,110,252)+line(110,252,482,252)+
     line(302,87,302,118)+diode(302,143,false,'Si')+line(302,162,302,188)+diode(302,216,true,'Ge')+
     line(482,87,482,132)+res(482,132,false,'10 kΩ')+line(482,195,482,252)+ground(110,258)+
     `<text x="502" y="154" fill="currentColor" font-size="14">I ↓</text>`;
 }else if(kind==='elmid23-fig2'){
   body=title('1.5 V supply through Si and GaAs diodes')+line(50,152,140,152)+diode(167,152,false,'Si')+line(175,152,248,152)+diode(275,152,false,'GaAs')+
     line(284,152,330,152)+res(330,152,true,'1 kΩ')+line(412,152,504,152)+line(504,152,504,190)+res(504,190,false,'1 kΩ')+line(504,253,504,269)+ground(504,270)+
     `<text x="60" y="135" fill="currentColor">1.5 V</text><text x="515" y="142" fill="currentColor">Vₒ</text>`;
 }else if(kind==='elmid23-fig3'){
   body=title('10 V feeding parallel Ge / Si diodes')+line(70,160,150,160)+line(150,103,150,219)+line(150,103,415,103)+line(150,219,415,219)+
     diode(284,103,false,'Ge')+diode(284,219,false,'Si')+line(415,103,415,219)+line(415,160,510,160)+line(510,160,510,190)+res(510,190,false,'4 kΩ')+line(510,253,510,271)+ground(510,274)+
     `<text x="74" y="140" fill="currentColor">10 V</text><text x="532" y="149" fill="currentColor">Vₒ</text><text x="330" y="245" fill="currentColor" font-size="13">Iᴅ →</text>`;
 }else if(kind==='elmid23-fig4'){
   body=title('Square-wave capacitor clamp circuit')+line(48,151,165,151)+line(165,133,165,169)+line(177,133,177,169)+line(177,151,320,151)+line(320,151,505,151)+
     line(320,151,320,187)+diode(320,205,true)+line(320,225,320,258)+line(505,151,505,185)+res(505,185,false,'R')+line(505,248,505,258)+line(320,258,505,258)+
     `<text x="57" y="131" fill="currentColor">vᵢ = ±10 V</text><text x="151" y="107" fill="currentColor">C</text><text x="509" y="131" fill="currentColor">vₒ</text>`;
 }else if(kind==='elmid23-fig5'){
   body=title('20 V Zener regulator with load')+source(95,160,'20 V')+line(95,131,95,96)+line(95,96,163,96)+res(163,96,true,'220 Ω')+line(245,96,510,96)+line(95,189,95,271)+line(95,271,510,271)+
     line(350,96,350,150)+diode(350,178,true,'Zener 15 V')+line(350,202,350,271)+
     line(510,96,510,153)+res(510,153,false,'0.5 kΩ')+line(510,216,510,271)+
     `<text x="364" y="234" fill="currentColor" font-size="12">P = 400 mW</text><text x="530" y="146" fill="currentColor">Iₗ ↓</text>`;
 }else if(kind==='elmid23-fig6'){
   body=title('Two-input silicon-diode LED network')+line(55,100,137,100)+diode(164,100,true,'Si')+line(174,100,340,100)+line(55,196,137,196)+diode(164,196,true,'Si')+line(174,196,340,196)+line(340,100,340,246)+line(340,196,495,196)+
     line(495,196,495,226)+diode(495,245,false,'LED')+line(495,263,495,279)+ground(495,279)+
     res(340,246,false,'1 kΩ')+`<text x="54" y="85" fill="currentColor">E₁</text><text x="54" y="182" fill="currentColor">E₂</text><text x="312" y="307" fill="currentColor">+10 V</text><text x="504" y="187" fill="currentColor">Vₒ</text>`;
 }else if(kind==='elmid23-fig7'){
   body=title('Half-wave diode circuit; find the correct output waveform')+line(80,158,172,158)+diode(208,158,true)+line(220,158,420,158)+line(420,158,420,194)+res(420,194,false,'2 kΩ')+line(420,257,420,270)+ground(420,274)+
     `<path d="M85 250 Q110 196 135 250 T185 250 T235 250" fill="none" stroke="${stroke}" stroke-width="2"/><text x="80" y="288" fill="currentColor" font-size="12">Sine-wave input</text><text x="434" y="144" fill="currentColor">vₒ</text>`;
 }else if(kind==='elmid23-fig8'){
   body=title('Bridge rectifier with center 2 kΩ resistor')+`<path d="M330 68 L470 169 L330 270 L190 169 Z" stroke="${stroke}" stroke-width="3" fill="none"/>`+
     diode(259,119,false)+diode(401,119,false)+res(288,170,true,'2 kΩ')+res(234,218,true,'R₁')+res(384,218,true,'R₂')+
     `<text x="308" y="52" fill="currentColor">vᵢ, peak 12 V</text><text x="291" y="294" fill="currentColor">vₒ across 2 kΩ</text>`;
 }else if(kind==='elmid23-fig9'){
   body=title('Triangular-wave input and diode clipper')+`<path d="M55 210 H280 M60 210 V66" stroke="${stroke}" stroke-width="2"/><path d="M60 210 L112 90 L168 268 L224 210" fill="none" stroke="#b16e49" stroke-width="3"/>`+
    line(325,160,376,160)+res(376,160,true,'R')+line(458,160,530,160)+line(530,160,530,206)+diode(530,220,false)+line(530,240,530,269)+line(325,269,530,269)+
    `<text x="67" y="84" fill="currentColor" font-size="13">+10 V</text><text x="218" y="230" fill="currentColor">T = 1 s</text><text x="538" y="148" fill="currentColor">vₒ</text>`;
 }
 return pre+body+'</svg><div class="diagramlabel">Digital circuit redraw · all component values are shown without answer markings.</div>';
}

function drawMidtermCircuits(kind,solutions=false){
 if(!['circmid23-1','circmid23-2'].includes(kind))return '';
 const ink='#68849b',metal='#c8e5d866',res='#ebc99933';
 const line=(x,y,X,Y)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${ink}" stroke-width="2.7" fill="none"/>`;
 const resistor=(x,y,w,h,label)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${res}" stroke="${ink}" stroke-width="2" rx="3"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" font-size="13" fill="currentColor">${label}</text>`;
 const src=`<svg viewBox="0 0 680 350" class="diagram midterm-svg" role="img" aria-label="Digitally reconstructed electrical circuit with values shown">`;
 let body='',label='Redrawn electrical circuit · solve for the quantities in the question.';
 if(kind==='circmid23-1'){
  body=line(80,90,145,90)+resistor(145,73,85,34,'60 Ω')+line(230,90,300,90)+resistor(300,73,80,34,'30 Ω')+line(380,90,430,90)+
   `<polygon points="460,58 492,90 460,122 428,90" fill="${metal}" stroke="${ink}" stroke-width="2"/><text x="458" y="94" fill="currentColor" font-size="13" text-anchor="middle">3Vₒ</text>`+
   line(492,90,572,90)+line(572,90,572,270)+line(80,90,80,145)+line(80,197,80,270)+line(80,270,572,270)+line(265,90,265,145)+resistor(247,145,36,65,'30 Ω')+line(265,210,265,270)+
   line(510,90,510,150)+resistor(493,150,34,62,'60 Ω')+line(510,212,510,270)+
   `<circle cx="80" cy="172" r="25" fill="white" stroke="${ink}" stroke-width="2.2"/><text x="80" y="168" text-anchor="middle" font-size="13" fill="currentColor">+30</text><text x="80" y="182" text-anchor="middle" font-size="13" fill="currentColor">V</text>`+
   `<circle cx="572" cy="182" r="25" fill="white" stroke="${ink}" stroke-width="2.2"/><text x="572" y="173" font-size="17" fill="${ink}" text-anchor="middle">↑</text><text x="572" y="189" font-size="11" fill="currentColor" text-anchor="middle">3 A</text>`+
   `<text x="277" y="163" font-size="14" fill="currentColor">+</text><text x="290" y="198" font-size="14" fill="currentColor">Vₒ</text><text x="278" y="248" font-size="14" fill="currentColor">−</text>`;
 }else{
  body=line(80,65,165,65)+line(165,65,255,65)+resistor(255,48,84,34,'2 Ω')+line(339,65,565,65)+line(565,65,565,145)+line(565,195,565,265)+line(80,65,80,135)+line(80,185,80,265)+line(80,265,340,265)+line(410,265,565,265)+
   `<circle cx="80" cy="160" r="25" stroke="${ink}" stroke-width="2" fill="white"/><text x="80" y="158" text-anchor="middle" font-size="16" fill="${ink}">↑</text><text x="53" y="170" font-size="13" fill="currentColor">4 A</text>`+
   line(190,65,190,110)+resistor(170,110,40,57,'3 Ω')+line(190,167,190,201)+resistor(170,201,40,54,'5 Ω')+line(190,255,190,265)+
   line(190,184,258,184)+resistor(258,168,76,32,'1 Ω')+line(334,184,374,184)+
   `<polygon points="409,155 439,184 409,213 379,184" fill="${metal}" stroke="${ink}" stroke-width="2.2"/><text x="409" y="188" fill="currentColor" text-anchor="middle" font-size="12">5iₒ</text>`+
   line(439,184,565,184)+resistor(544,215,41,45,'4 Ω')+
   `<circle cx="375" cy="265" r="24" stroke="${ink}" fill="white" stroke-width="2"/><text x="375" y="263" text-anchor="middle" fill="currentColor" font-size="12">+ −</text><text x="375" y="279" fill="currentColor" text-anchor="middle" font-size="12">20 V</text>`+
   `<text x="150" y="205" fill="${ink}" font-size="13">iₒ ↓</text>`;
 }
 return src+body+`</svg><div class="diagramlabel">${label}</div>`;
}

function drawMidtermEnergyFigure(kind,solutions=false){
  const fg='#60758a',line='#78a4bb',green='#6a9c6f',warm='#c68951',num='#305522';
  const arrow=`<defs><marker id="mid-arrow-${kind}" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto"><path d="M0 0 L8 3 L0 6" stroke="${fg}" stroke-width="1.5" fill="none"/></marker></defs>`;
  const R=(x,y,w,h,c='#9fc6cf19')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" stroke="${fg}" stroke-width="2" fill="${c}"/>`;
  const L=(x,y,X,Y)=>`<path d="M${x} ${y} L${X} ${Y}" fill="none" stroke="${fg}" stroke-width="2.4" marker-end="url(#mid-arrow-${kind})"/>`;
  const N=(n,x,y,tx,ty)=>`<circle cx="${x}" cy="${y}" r="15" fill="#dce9ca" stroke="${green}" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="${num}" font-size="15" font-weight="800">${n}</text>${L(x,y+15,tx,ty)}`;
  const pre=`<svg class="diagram energy-svg midterm-svg" viewBox="0 0 650 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Digital diagram with numbered components">${arrow}`;
  let body='',caption='Digital redrawing · identify components using their numbers.';
  if(['horizontal-wind-2022','horizontal-wind-2023'].includes(kind)){
    body=R(110,86,455,118,'#f0f6f433')+R(365,201,36,122,'#d3dee566')+
    `<path d="M110 135 L83 135 M83 35 V310 M83 135 L68 112" stroke="${fg}" stroke-width="4" fill="none"/>`+
    R(145,127,22,39,'#dba86a66')+R(225,125,70,46,'#e2ae7f88')+R(316,125,27,46,'#9fd9d277')+R(400,116,93,62,'#f0d06e77')+
    `<line x1="167" y1="149" x2="502" y2="149" stroke="${fg}" stroke-width="5"/>`+
    N('1',453,48,448,112)+N('2',264,49,261,122)+N('3',327,45,329,120)+N('4',55,245,83,199)+N('5',145,49,151,123)+N('6',453,276,400,275)+N('7',565,246,368,150);
    caption=solutions?'Component map: 1 generator, 2 gearbox, 3 brake, 4 blade, 5 rotor/hub, 6 tower, 7 drive shaft.':'Digital wind-turbine diagram · numbered parts only.';
  }else if(kind==='horizontal-wind-2024'){
    body=R(158,95,180,85,'#e4f0ee66')+R(210,112,55,42,'#e2ae7f99')+R(281,114,40,40,'#95c7d999')+R(223,180,34,121,'#d3dee566')+
    `<path d="M119 120 L119 30 M119 120 L119 210 M112 120 L160 120" stroke="${fg}" stroke-width="7" stroke-linecap="round" fill="none"/>`+
    `<circle cx="120" cy="120" r="18" stroke="${fg}" fill="#ffffff" stroke-width="3"/>`+
    `<path d="M221 301 L261 301 L282 328 H196 Z" fill="#a3bec0aa" stroke="${fg}" stroke-width="2"/>`+
    N('1',70,53,119,69)+N('2',380,58,330,107)+N('3',178,45,220,122)+N('4',367,167,302,133)+N('5',348,252,256,256)+N('6',361,319,279,313);
    caption=solutions?'The external blades are 1, the nacelle is 2, tower 5, and foundation 6.':'Digital wind-turbine diagram · numbered parts only.';
  }else if(kind==='electric-power-2022'){
    body=R(70,175,510,47,'#a7d0ef33')+R(70,269,510,43,'#a7d0ef33')+
    [170,490].map(x=>`<circle cx="${x}" cy="56" r="25" stroke="${fg}" stroke-width="2.5" fill="#c6e6d75c"/><path d="M${x} 81 V173" stroke="${fg}" stroke-width="3"/><circle cx="${x}" cy="119" r="12" stroke="${fg}" stroke-width="2" fill="white"/><circle cx="${x}" cy="128" r="12" stroke="${fg}" stroke-width="2" fill="none"/>`).join('')+
    [155,325,500].map(x=>`<path d="M${x} 222 V269" stroke="${fg}" stroke-width="3"/><circle cx="${x}" cy="237" r="13" stroke="${fg}" stroke-width="2" fill="white"/><circle cx="${x}" cy="250" r="13" stroke="${fg}" stroke-width="2" fill="none"/>`).join('')+
    [140,270,395,525].map(x=>`<path d="M${x} 312 V342" stroke="${fg}" stroke-width="3"/><path d="M${x-7} 335 L${x} 345 L${x+7} 335" fill="none" stroke="${fg}" stroke-width="2"/>`).join('')+
    N('1',550,91,490,119)+N('2',606,237,502,240)+N('3',335,183,325,205)+N('4',337,273,325,293);
    caption=solutions?'1 step-up transformer · 2 step-down transformer · 3 transmission · 4 distribution.':'Digital power-system diagram · numbered parts only.';
  }else if(kind==='electric-power-system'){
    body=R(38,180,128,80,'#d4ebec66')+R(180,182,47,70,'#e5d5a866')+R(430,174,48,80,'#d5ebd366')+
    `<path d="M166 216 L180 216 M227 215 L280 133 L419 133 L430 215 M478 215 H569" fill="none" stroke="${fg}" stroke-width="5"/>`+
    [280,419].map(x=>`<path d="M${x} 135 L${x-15} 244 M${x} 135 L${x+15} 244 M${x-13} 210 L${x+13} 210" fill="none" stroke="${fg}" stroke-width="2"/>`).join('')+
    R(515,172,105,80,'#b7c9e655')+
    N('3',100,117,102,185)+N('2',198,122,201,179)+N('1',340,68,339,129)+N('4',454,109,451,174);
    caption=solutions?'3 generation station · 2 step-up transformer · 1 transmission · 4 downstream distribution.':'Digital power-system diagram · numbered parts only.';
  }else return '';
  return pre+body+`</svg><div class="diagramlabel">${caption}</div>`;
}

function drawMathMid2027Figure(kind){
  const t='#6f8192',blue='#5d9ec9',fill='#7aafe64b';
  if(kind==='midmath2027-region'){
    const pts=Array.from({length:61},(_,i)=>{const x=310*i/60;const y=210-(170*Math.sqrt(x/310));return `${i?'L':'M'}${85+x} ${y}`;}).join(' ');
    return `<svg class="diagram" viewBox="0 0 500 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Digital plot of the integration domain"><path d="M85 40 H395 ${Array.from({length:61},(_,i)=>{let x=310*(60-i)/60;let y=210-170*Math.sqrt(x/310);return `L${85+x} ${y}`;}).join(' ')}Z" fill="${fill}" stroke="${blue}" stroke-width="2"/><path d="M70 235 H440 M85 250 V23" stroke="${t}" stroke-width="2"/><text x="445" y="248" fill="currentColor">x</text><text x="66" y="22" fill="currentColor">y</text><text x="394" y="255" fill="currentColor">3</text><text x="49" y="44" fill="currentColor">1</text><path d="${pts}" fill="none" stroke="${blue}" stroke-width="3"/><text x="245" y="190" fill="currentColor">y = √(x/3)</text><text x="278" y="33" fill="currentColor">y = 1</text></svg><div class="diagramlabel">Digital plot of the original integration domain.</div>`;
  }
  if(kind==='midmath2027-cone')return `<svg class="diagram" viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross section of a cone beneath a sphere"><path d="M80 234 H435 M252 250 V21" stroke="${t}" stroke-width="2"/><path d="M252 234 Q150 184 151 124 Q151 38 252 29 Q353 38 353 124 Q354 182 252 234" stroke="${blue}" stroke-width="3" fill="${fill}"/><path d="M163 143 L252 234 L340 143" stroke="#d58d67" stroke-width="3" fill="none"/><text x="352" y="66" fill="currentColor">r² + (z−1)² = 1</text><text x="345" y="154" fill="currentColor">z = r</text><text x="258" y="250" fill="currentColor">0</text><text x="439" y="247" fill="currentColor">r</text><text x="238" y="17" fill="currentColor">z</text></svg><div class="diagramlabel">Digitally redrawn sphere-and-cone cross section.</div>`;
  return '';
}

function addDigitalDiagram(container,q,showSolutions=false){
  if(!q.diagram) return;
  const figure=document.createElement('div');figure.className='digital-diagram';
  figure.innerHTML=window.NORMALONE_ADDED_DIAGRAMS?.[q.diagram]?window.NORMALONE_ADDED_DIAGRAMS[q.diagram]:q.part===CIRCUIT_PART?(window.NORMALONE_CIRCUIT_DIAGRAMS?.[q.diagram]||'<div class=\"diagramlabel\">Digital circuit diagram unavailable</div>'):q.part===THERMO_PART?(window.NORMALONE_THERMO_DIAGRAMS?.[q.diagram]||'No digital diagram available'):q.part===MATERIALS_PART?(window.NORMALONE_MATERIALS_DIAGRAMS?.[q.diagram]||'Digital materials diagram unavailable'):q.part===ELECTRONICS_PART?(drawMidtermElectronics(q.diagram)||window.NORMALONE_ELECTRONICS_DIAGRAMS?.[q.diagram]||'Digital electronics diagram unavailable'):q.diagram==='midmath2027-region'||q.diagram==='midmath2027-cone'?drawMathMid2027Figure(q.diagram):q.diagram==='polar'?drawPolar():q.diagram==='helix'?drawHelix():q.part===ENERGY_PART?(drawMidtermEnergyFigure(q.diagram,showSolutions)||drawEnergyDiagram(q.diagram,showSolutions)):drawLectureDiagram(q.diagram);
  // Source redraws sometimes included the answers in their legend or caption.
  // Hide identifying captions until the results screen, but never hide circuit values.
  const identifying=/\b(?:identify|label|name (?:the|each|this)|which (?:component|part|element)|component\s*[1-9]|numbers?\s*[1-9])\b/i.test(q.question);
  if(identifying&&!showSolutions){
    figure.querySelectorAll('.diagramlabel').forEach(node=>{node.textContent='Digital figure · identify the numbered components yourself.';});
    const answer=String(q.choices?.[q.answer]||'').replace(/\$|\\mathrm|[{}]/g,'').trim().toLowerCase();
    if(answer.length>=6 && !/[=\d]/.test(answer)){
      figure.querySelectorAll('svg text').forEach(node=>{const t=(node.textContent||'').toLowerCase().trim();if(t===answer)node.textContent='?';});
    }
  }
  if(figure.childElementCount) container.append(figure);
}

function buildQuestion(q,i) {
  const chosen=getMarked(q),perm=orderedChoicePerm(q,attempt.perms[q.id]);
  const card=document.createElement('article'); card.className='question-card'; card.id='question-'+i;
  card.innerHTML=`<div class="q-meta"><div class="question-index">QUESTION ${String(i+1).padStart(2,'0')} / ${attempt.order.length}</div><div class="q-meta-right"><span class="topic-label">${esc(q.group)}</span><button class="btn outline copy-button" type="button" aria-label="Copy question ${i+1} and choices">⧉ Copy question</button></div></div><div class="question-text"></div><div class="option-set"></div><div class="q-bottom"><button class="btn outline clear-button" type="button">Clear choice</button><span class="tip mini-tip">Choose one answer (A–D)</span></div>`;
  setMath(card.querySelector('.question-text'),q.question);
  if(q.nearestNote){
    const noteEl=document.createElement('div');
    const ungraded=!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.choices.length;
    noteEl.className='question-nearest-note'+(ungraded?' is-ungraded':'');
    noteEl.textContent=ungraded?q.nearestNote:'⚠ Note: No exact single unambiguous answer in the original options — pick the nearest/best choice. (Full explanation shown under the question after submit.)';
    card.querySelector('.question-text').after(noteEl);
  }
  if(q.diagram){ const diagramHolder=document.createElement('div');
    addDigitalDiagram(diagramHolder,q); card.querySelector('.option-set').before(...diagramHolder.children); }
  const choices=card.querySelector('.option-set');
  perm.forEach((originalIndex,screenIndex)=>{
    const bt=document.createElement('button');bt.className='option'+(chosen===originalIndex?' selected':'');bt.type='button';bt.dataset.choice=originalIndex;
    bt.setAttribute('aria-pressed',chosen===originalIndex?'true':'false');
    const letter=document.createElement('span');letter.className='letter';letter.textContent='ABCD'[screenIndex];
    const body=document.createElement('span');setMath(body,q.choices[originalIndex]);bt.append(letter,body);
    bt.addEventListener('click',()=>{attempt.answers[q.id]=originalIndex;store();refreshChoice(choices,originalIndex);updateCounters();});
    choices.append(bt);
  });
  card.querySelector('.clear-button').onclick=()=>{delete attempt.answers[q.id];store();refreshChoice(choices,null);updateCounters();};
  card.querySelector('.copy-button').onclick=e=>copyQuestion(q,i,e.currentTarget);
  return card;
}
function refreshChoice(choices,value) {
  choices.querySelectorAll('[data-choice]').forEach(bt=>{const selected=value!==null && Number(bt.dataset.choice)===value;bt.classList.toggle('selected',selected);bt.setAttribute('aria-pressed',String(selected));});
}
async function writeClipboard(value) {
  try { if(navigator.clipboard?.writeText){ await navigator.clipboard.writeText(value);return true; } } catch {}
  // Works on many local-file and older browser environments without Clipboard API.
  const field=document.createElement('textarea');field.value=value;field.style.cssText='position:fixed;left:-10000px;top:0;opacity:0;';document.body.append(field);field.select();
  let ok=false;try{ok=document.execCommand('copy');}catch{}field.remove();return ok;
}
function questionCopyText(q,i) {
  const perm=orderedChoicePerm(q,attempt.perms[q.id]);
  return `Question ${i+1} — ${q.group}\n${q.question}\n\n${perm.map((originalIndex,screenIndex)=>`${'ABCD'[screenIndex]}. ${q.choices[originalIndex]}`).join('\n')}`;
}
async function copyQuestion(q,i,button) {
  const ok=await writeClipboard(questionCopyText(q,i));
  const original=button.textContent;button.textContent=ok?'✓ Copied!':'Copy not available';button.classList.toggle('copy-done',ok);
  setTimeout(()=>{if(button.isConnected){button.textContent=original;button.classList.remove('copy-done');}},1800);
}

function renderExam() {
  if(!attempt) return;
  view='exam'; setSidebarActive();
  const e=EXAMS.find(x=>x.id===currentExam),p=getPageInfo();
  if(!p.questions.length){home();return;}
  const answered=p.questions.filter(q=>getMarked(q)!==null).length;
  root.innerHTML=`
    <div class="exam-banner exam-banner--sticky" role="region" aria-label="Exam navigation and persistent countdown"><div class="crumb"><button id="backHome">← Exams</button><span class="exam-banner-examname"> / ${esc(e.name)}</span></div><div class="timer-controls"><button id="editTimer" class="btn outline edit-timer" title="Change the remaining time">⚙ Change timer</button><div class="timer" id="timerBox"><div><span class="timer-label">${attempt.deadline==null?'PRACTICE MODE':'TIME LEFT'}</span><span id="clock">${attempt.deadline==null?'UNTIMED':fmtTime(attempt.deadline-Date.now())}</span></div><span>◷</span></div></div></div>
    <div class="exam-head"><div><div class="eyebrow">${e.partId==='D'?'PART 01 / DIFFERENTIAL EQUATIONS':e.partId==='S'?'PART 02 / SEVERAL VARIABLES':e.partId==='E'?'ENERGY ISSUES / ENVIRONMENT':e.partId==='T'?'THERMODYNAMICS &amp; FLUID MECHANICS':e.partId==='M'?'ELECTRICAL MATERIALS / PROPERTIES':e.partId==='X'?'ELECTRONICS / SEMICONDUCTOR DEVICES':'DIGITAL EXAM / ALL INCLUDED QUESTIONS'}</div><div class="exam-title-inline"><h1>${esc(displayExamTitle(e))}</h1>${professorTag(e)}</div><p>Choose your answers, copy a question, or change your page layout. Your score stays hidden until submission.</p></div><div class="small-tag" id="answeredCounter">${answered} / ${p.questions.length} answered</div></div>
    <div class="progress-outer"><div class="progress-inner" id="progressBar" style="width:${100*answered/p.questions.length}%"></div></div>
    <div class="question-toolbar"><div class="page-size-group"><label for="perPage">Questions per page</label><input id="perPage" type="number" min="1" max="${p.questions.length}" step="1" value="${p.size}" inputmode="numeric" aria-label="Questions per page"><button class="btn outline" id="showAll" type="button">Show all</button></div><span class="toolbar-note">Choose any number from 1 to ${p.questions.length}.</span></div>
    <div class="exam-layout"><div class="questions-area">${pagerHTML(p,'top')}<div id="questionStack" class="question-stack"></div>${pagerHTML(p,'bottom')}</div><aside class="palette"><h3>Question navigator</h3><p>Jump to any question or page</p><div class="palette-grid">${p.questions.map((q,i)=>`<button data-nav="${i}" title="Question ${i+1}" class="palette-num ${getMarked(q)!==null?'answered':''} ${i>=p.first&&i<p.last?'in-page':''} ${i===atIndex?'active':''}">${i+1}</button>`).join('')}</div><div class="legend"><span><b class="l-green"></b> Answered</span><span><b></b> Empty</span><span><b class="l-violet"></b> Current page</span></div><button id="submitExam" class="btn primary submit-btn">Submit exam →</button><p class="tip">Selections are saved locally. Countdown continues if you leave the tab. A no-limit practice session stays open until you submit.</p></aside></div>`;
  const stack=$('#questionStack');for(let i=p.first;i<p.last;i++) stack.append(buildQuestion(p.questions[i],i));
  $('#backHome').onclick=()=>showDialog('Leave the exam?','Your answers are saved. If a timer is active, it continues running while you are away.',goHome,'Leave exam');
  $('#editTimer').onclick=()=>openTimerSettings(currentExam,'adjust');
  $('#submitExam').onclick=askSubmit;
  $('#perPage').onchange=e=>{const raw=Number(e.currentTarget.value); if(!Number.isFinite(raw)){e.currentTarget.value=p.size;return;} const size=Math.max(1,Math.min(p.questions.length,Math.floor(raw)));attempt.pageSize=size;atIndex=Math.floor(atIndex/size)*size;localStorage.setItem(PAGE_KEY,String(size));store();renderExam();saveRoute(true);};
  $('#showAll').onclick=()=>{attempt.pageSize=p.questions.length;atIndex=0;localStorage.setItem(PAGE_KEY,String(p.questions.length));store();renderExam();saveRoute(true);};
  attach('[data-prev-page]',()=>{if(p.page>0){atIndex=(p.page-1)*p.size;renderExam();saveRoute();window.scrollTo({top:0,behavior:'instant'});}});
  attach('[data-next-page]',()=>{if(p.page<p.totalPages-1){atIndex=(p.page+1)*p.size;renderExam();saveRoute();window.scrollTo({top:0,behavior:'instant'});}else askSubmit();});
  attach('[data-nav]',e=>{atIndex=Number(e.currentTarget.dataset.nav);renderExam();saveRoute();const node=document.getElementById('question-'+atIndex);node?.scrollIntoView({behavior:'smooth',block:'center'});});
  math();tickTimer();
}

function showDialog(title,txt,yes,label) {
  $('#dialogTitle').textContent=title;$('#dialogText').textContent=txt;$('#acceptDialog').textContent=label||'Submit exam';
  $('#confirmOverlay').classList.remove('hide');
  $('#cancelDialog').onclick=()=>$('#confirmOverlay').classList.add('hide');
  $('#acceptDialog').onclick=()=>{$('#confirmOverlay').classList.add('hide');yes();};
}
function askSubmit() {
  const all=attempt.order.length,got=Object.keys(attempt.answers).length,missing=all-got;
  showDialog('Submit your exam?',missing?`You answered ${got} of ${all} questions. ${missing} are unanswered and will be marked incorrect. Submission ends this attempt.`:`All ${all} questions are answered. Your score and explanations will now become visible.`,()=>submit(false),'Submit & reveal score');
}
function submit(auto) {
  if(!attempt || attempt.submitted) return;
  attempt.submitted={at:Date.now(),auto:!!auto};store();clearInterval(timerInterval);renderResult();saveRoute();
}
function renderResult() {
  if(!attempt) return;view='results';clearInterval(timerInterval);setSidebarActive();
  const qs=attempt.order.map(id=>Q.find(q=>q.id===id)).filter(Boolean),total=qs.length;
  const keyed=qs.filter(q=>Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.choices.length);
  const ungraded=total-keyed.length,correct=keyed.filter(q=>getMarked(q)===q.answer).length,blank=qs.filter(q=>getMarked(q)===null).length,wrong=keyed.filter(q=>getMarked(q)!==null&&getMarked(q)!==q.answer).length,pct=keyed.length?Math.round(correct/keyed.length*100):null;
  const e=EXAMS.find(x=>x.id===attempt.exam),elapsed=Math.max(0,attempt.submitted.at-attempt.createdAt);
  root.innerHTML=`<div class="exam-banner"><div class="crumb"><button id="backHome">← Course exams</button> / Exam results</div><span class="small-tag">Completed in ${fmtTime(elapsed)}</span></div><div class="eyebrow">YOUR ${e.partId==='D'?'DIFFERENTIAL':e.partId==='S'?'SEVERAL':e.partId==='E'?'ENERGY':e.partId==='C'?'CIRCUITS':e.partId==='T'?'THERMO':e.partId==='M'?'MATERIALS':e.partId==='X'?'ELECTRONICS':'DIGITAL'} EXAM REPORT</div><div class="score-hero"><div class="score-ring" style="--p:${pct??0}%"><div class="score-number">${pct===null?'—':pct+'%'}<small>${keyed.length?'VERIFIED SCORE':'UNSCORED'}</small></div></div><div class="result-info"><div class="exam-title-inline"><h1>${esc(displayExamTitle(e))}</h1>${professorTag(e)}</div><p>${attempt.submitted.auto?'Time expired — the exam was submitted automatically.':'You submitted your exam.'} ${ungraded?ungraded+' question(s) excluded from grading because the key is uncertain. ':''}Verified answers are checked against reviewed digital keys.</p><div class="stat-row"><div class="stat good"><b>${correct}</b>Correct</div><div class="stat bad"><b>${wrong}</b>Wrong</div><div class="stat"><b>${blank}</b>Unanswered</div><div class="stat"><b>${ungraded}</b>Needs review</div><div class="stat"><b>${total}</b>Total</div></div></div></div><div class="result-actions"><button class="btn secondary" id="backDash">← Course exams</button><button class="btn primary" id="tryAgain">Start fresh attempt ↻</button></div><div class="section-title"><h2>Answer review</h2><span>Every answer includes its reasoning</span></div><div class="filterrow">${[['all','All'],['correct','Correct'],['wrong','Wrong'],['empty','Unanswered']].map(([v,label])=>`<button class="filter ${reviewFilter===v?'active':''}" data-filter="${v}">${label}</button>`).join('')}</div><div id="reviewGrid" class="review-grid"></div>`;
  $('#backHome').onclick=$('#backDash').onclick=goHome;
  $('#tryAgain').onclick=()=>showDialog('Start a new attempt?','Your previous result for this paper will be replaced, and you can set a new timer.',()=>openTimerSettings(currentExam,'new'),'Choose timer');
  attach('[data-filter]',ev=>{reviewFilter=ev.currentTarget.dataset.filter;renderResult();saveRoute(true);});
  const holder=$('#reviewGrid');
  qs.forEach((q,i)=>{
    const ans=getMarked(q),verified=Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.choices.length,status=!verified?'ungraded':ans===null?'empty':ans===q.answer?'correct':'wrong';if(reviewFilter!=='all'&&status!==reviewFilter)return;
    const card=document.createElement('article');card.className='review';
    const top=document.createElement('div');top.className='review-top';top.innerHTML=`<span class="question-index">QUESTION ${String(i+1).padStart(2,'0')}</span><span class="status ${status}">${status==='correct'?'✓ CORRECT':status==='wrong'?'✕ WRONG':status==='ungraded'?'NOT GRADED':'– UNANSWERED'}</span>`;
    const stem=document.createElement('div');stem.className='review-q';setMath(stem,q.question);
    const copy=document.createElement('button');copy.className='btn outline copy-button review-copy';copy.textContent='⧉ Copy question';copy.onclick=()=>copyQuestion(q,i,copy);
    const options=document.createElement('div');options.className='review-choices';const perm=orderedChoicePerm(q,attempt.perms[q.id]);
    perm.forEach((index,oi)=>{const d=document.createElement('div');d.className='review-choice'+(verified&&index===q.answer?' right':'')+(verified&&index===ans&&ans!==q.answer?' wrong':'');const l=document.createElement('b');l.textContent='ABCD'[oi]+'.';const t=document.createElement('span');setMath(t,q.choices[index]);const mark=document.createElement('span');mark.style.marginLeft='auto';mark.textContent=verified?(index===q.answer?'✓':index===ans?'✕':''):'';d.append(l,t,mark);options.append(d);});
    const why=document.createElement('div');why.className='review-explanation';const label=document.createElement('b');label.textContent=verified?(q.nearestNote?'NEAREST / BEST ANSWER  ':'ANSWER EXPLANATION  '):'ANSWER CHECK PENDING  ';const desc=document.createElement('span');setMath(desc,q.explanation);why.append(label,desc);
    card.append(top,copy,stem);
    if(q.nearestNote){const noteEl=document.createElement('div');noteEl.className='question-nearest-note is-review'+(!verified?' is-ungraded':'');setMath(noteEl,'⚠ '+q.nearestNote);card.append(noteEl);}
    if(q.diagram) addDigitalDiagram(card,q,true);
    card.append(options,why);holder.append(card);
  });
  if(!holder.children.length) holder.innerHTML='<p style="color:var(--muted)">No questions in this filter.</p>';
  math();
}

$('#timerUnlimited').onchange=toggleTimerFields;
$('#timerCancel').onclick=closeTimerSettings;
$('#timerConfirm').onclick=saveTimerSettings;
$('#timerOverlay').addEventListener('click',e=>{if(e.target===$('#timerOverlay')) closeTimerSettings();});
window.addEventListener('beforeunload',()=>{store();flushPendingDraft();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushPendingDraft();});
$('#brand').onclick=e=>{e.preventDefault();navigateCourse('dashboard');};
$('#siteBack').onclick=goBack;
$('#sidebarToggle').onclick=()=>toggleSidebar(!document.body.classList.contains('sidebar-open'));
$('#sidebarClose').onclick=()=>toggleSidebar(false);
$('#sidebarBackdrop').onclick=()=>toggleSidebar(false);
attach('[data-site-section]',e=>navigateCourse(e.currentTarget.dataset.siteSection));
window.addEventListener('keydown',e=>{if(e.key==='Escape')toggleSidebar(false);});
window.addEventListener('popstate',e=>{if(e.state?.site===NAV_MARKER) restoreRoute(e.state);});
function init() {
  applyTheme(document.documentElement.dataset.theme);
  $('#themeToggle').addEventListener('click',toggleTheme);
  EXAMS.forEach(ex=>{const x=read(ex.id);if(isExpired(x)){x.submitted={at:x.deadline,auto:true};localStorage.setItem(ATTEMPT_KEY+ex.id,JSON.stringify(x));}});
  if(history.state?.site===NAV_MARKER) restoreRoute(history.state);
  else { home(); saveRoute(true); }
}
init();
})();
