window.ELE30S_NADA_BOARDS = [
  {
    id:'NB01',
    board:1,
    title:'Water, steam, quality and the steam dome',
    source:'Board 3.jpg',
    summary:'A clean rewrite of the steam-state board: quality definition, saturated mixtures, and how to read compressed-liquid, wet and superheated regions.',
    figure:'steam_dome',
    sections:[
      {title:'Quality x', lines:['For a wet mixture, quality is the mass fraction of vapor: x = m_g / (m_f + m_g).','Its range is 0 ≤ x ≤ 1.','x = 0 means saturated liquid, and x = 1 means saturated vapor.']},
      {title:'Wet-region property formulas', lines:['v = (1 - x)v_f + xv_g','h = (1 - x)h_f + xh_g','u = (1 - x)u_f + xu_g','The same pattern can be used with any specific property y: y = y_f + x(y_g - y_f).']},
      {title:'Steam-table route', lines:['If pressure P or temperature T is given, first decide the region: compressed liquid, wet region, or superheated vapor.','Then use the proper steam-table block and compute the missing property from the table data.','Specific volume is always v = V/m.']},
      {title:'Regions on the dome', lines:['Left of the dome: subcooled / compressed liquid.','Inside the dome: wet region (liquid + vapor).','Right of the dome: superheated vapor.']}
    ],
    takeaway:'Use the steam dome first, then choose the right table and apply the quality relation only inside the wet region.'
  },
  {
    id:'NB02',
    board:2,
    title:'Ideal-gas equations and gas-mixture relations',
    source:'Section2 Board.pdf',
    summary:'Digital board for Section 2: ideal-gas equations, gas constants, heat-capacity relations, and mixture formulas.',
    figure:'ideal_mix',
    sections:[
      {title:'Ideal-gas forms', lines:['PV = mRT','PV = nR_uT','R = R_u / M','P = ρRT where ρ = m/V']},
      {title:'Heat-capacity relations', lines:['c_p - c_v = R','k = c_p / c_v','c_p = kR / (k - 1)','c_v = R / (k - 1)']},
      {title:'Mixture basics', lines:['m = Σm_i and n = Σn_i','For ideal-gas mixtures: PV = n_total R_u T = m_total R_mix T','M_mix = m_total / n_total','R_mix = R_u / M_mix']},
      {title:'Fractions and partial properties', lines:['Mass fraction: y_i = m_i / m_total','Mole fraction: x_i = n_i / n_total','Partial pressure: P_i = x_i P_total','Apparent molecular mass can also be written from the mole-fraction or mass-fraction relations.']}
    ],
    takeaway:'Start with PV = mRT or PV = nR_uT, then use mixture fractions to reach partial pressures and apparent molecular mass.'
  },
  {
    id:'NB03',
    board:3,
    title:'Closed system: first law, boundary work and common processes',
    source:'Section4 Board.pdf + Thermo eng. Nada closed system.pdf',
    summary:'Rewritten closed-system board with the first law, boundary work, and the most-used process equations.',
    figure:'closed_system',
    sections:[
      {title:'Closed-system first law', lines:['Q - W = ΔU  (neglecting kinetic and potential energy changes)','If KE and PE matter: Q - W = ΔU + ΔKE + ΔPE']},
      {title:'Boundary work', lines:['W_b = ∫ P dV','At constant pressure: W_b = P(V_2 - V_1)','No boundary motion means W_b = 0']},
      {title:'Important processes', lines:['Isochoric (constant volume): W = 0, so Q = ΔU = m c_v (T_2 - T_1).','Isobaric (constant pressure): W = P(V_2 - V_1) and for ideal gases Q = m c_p (T_2 - T_1).','Isothermal ideal-gas process: ΔU = 0 and W = mRT ln(V_2/V_1) = mRT ln(P_1/P_2).','Adiabatic process: Q = 0.']},
      {title:'Polytropic / reversible adiabatic reminders', lines:['For a polytropic process, PV^n = constant.','For ideal gases, W = (P_2V_2 - P_1V_1)/(1 - n) when n ≠ 1.','For a reversible adiabatic ideal-gas process: PV^k = constant and TV^(k-1) = constant.']}
    ],
    takeaway:'For closed systems, decide the process first; then the first law becomes much easier to apply.'
  },
  {
    id:'NB04',
    board:4,
    title:'Open system and the steady-flow energy equation',
    source:'Board 5.jpg + thermo eng. Nada open system.pdf + Thermo eng. Nada board5.pdf',
    summary:'Digital version of the open-system board: control-volume balance, mass conservation and SFEE.',
    figure:'open_system',
    sections:[
      {title:'Mass balance', lines:['General form: Σṁ_in - Σṁ_out = dm_CV/dt','Steady flow: dm_CV/dt = 0, so Σṁ_in = Σṁ_out','For one inlet and one outlet in steady flow: ṁ_in = ṁ_out = ṁ']},
      {title:'Steady-flow energy equation', lines:['Q̇ - Ẇ = ṁ[(h_2 - h_1) + (V_2^2 - V_1^2)/2 + g(z_2 - z_1)]','In kJ/kg form, the kinetic and potential terms are usually written as (V^2/2000) and g z /1000.','For many engineering devices, one or more terms can be neglected.']},
      {title:'Enthalpy reminder', lines:['h = u + Pv','Enthalpy is the preferred property in flowing systems because flow work is already included in h.']},
      {title:'Common simplifications', lines:['Adiabatic device: Q̇ = 0.','No shaft work device: Ẇ = 0.','Negligible velocity or elevation change: drop the corresponding terms.']}
    ],
    takeaway:'In open-system problems, write continuity first, then simplify the steady-flow energy equation term by term.'
  },
  {
    id:'NB05',
    board:5,
    title:'Steady-flow devices summary',
    source:'Board 5.jpg + thermo eng. Nada open system.pdf',
    summary:'A clean board summarizing the most important devices derived from the SFEE.',
    figure:'devices',
    sections:[
      {title:'Nozzle / diffuser', lines:['Usually adiabatic with no shaft work.','Nozzle: decreases enthalpy and increases velocity.','Diffuser: decreases velocity and increases enthalpy / pressure.']},
      {title:'Turbine / compressor / pump', lines:['Turbine: ideally adiabatic, produces shaft work as enthalpy drops.','Compressor and pump: require shaft work input.','For pumps with incompressible liquid, a common estimate is w_p ≈ v(P_2 - P_1).']},
      {title:'Throttle valve', lines:['Usually adiabatic with no shaft work and negligible KE/PE changes.','Therefore h_1 ≈ h_2 (throttling is approximately isoenthalpic).']},
      {title:'Mixing chamber and heat exchanger', lines:['Mixing chamber: mass and energy balances combine multiple inlets into one outlet.','Heat exchanger: often analyzed with negligible shaft work and negligible overall heat loss to the surroundings.']}
    ],
    takeaway:'The device type tells you which SFEE terms vanish. That is the fastest way to solve open-system questions.'
  },
  {
    id:'NB06',
    board:6,
    title:'Rankine cycle: ideal vs actual and solution roadmap',
    source:'Board 6.jpg',
    summary:'Digitized Rankine-cycle board with the four basic energy terms, ideal/actual comparison, and a worked solution path.',
    figure:'rankine',
    sections:[
      {title:'Ideal Rankine energy terms', lines:['Pump work input: w_p,in = h_2 - h_1 ≈ v_f(P_2 - P_1)','Boiler heat input: q_in = h_3 - h_2','Turbine work output: w_t,out = h_3 - h_4','Condenser heat rejection: q_out = h_4 - h_1','Net work: w_net = w_t - w_p','Thermal efficiency: η = w_net / q_in']},
      {title:'Actual-cycle efficiencies', lines:['Pump isentropic efficiency: η_p = w_s / w_a = (h_{2s} - h_1)/(h_{2a} - h_1).','Turbine isentropic efficiency: η_t = w_a / w_s = (h_3 - h_{4a})/(h_3 - h_{4s}).','Actual cycle states are found by correcting the ideal (isentropic) states with the device efficiencies.']},
      {title:'Worked-solution roadmap from the board', lines:['1) Draw the T-s diagram and number states 1, 2, 3 and 4.','2) At the boiler pressure, use the turbine-inlet condition to get h_3 and s_3.','3) At the condenser pressure, use s_4 = s_3 for the ideal turbine exit, then determine quality and h_4.','4) Use h_2 = h_1 + v_f(P_2 - P_1) for the ideal pump.','5) Compute w_p, w_t, q_in, q_out and then η.']}
    ],
    takeaway:'For Rankine-cycle questions, solve the four states first; all work and heat terms come directly from those state properties.'
  }
];

window.ELE30S_NADA_BOARD_FIGURES = {
  steam_dome:`<svg viewBox="0 0 360 180" width="100%" height="180" aria-hidden="true"><rect width="360" height="180" rx="18" fill="rgba(15,23,42,.03)"/><path d="M95 140 C120 55, 240 55, 265 140" fill="none" stroke="currentColor" stroke-width="3"/><line x1="40" y1="140" x2="320" y2="140" stroke="currentColor" stroke-width="2" opacity=".5"/><line x1="70" y1="155" x2="70" y2="25" stroke="currentColor" stroke-width="2" opacity=".5"/><text x="48" y="32" font-size="13">T</text><text x="311" y="155" font-size="13">v</text><text x="102" y="58" font-size="12">sat. liquid</text><text x="217" y="58" font-size="12">sat. vapor</text><text x="152" y="101" font-size="12">wet region</text><text x="38" y="118" font-size="12">compressed</text><text x="258" y="113" font-size="12">superheated</text></svg>`,
  ideal_mix:`<svg viewBox="0 0 360 180" width="100%" height="180" aria-hidden="true"><rect width="360" height="180" rx="18" fill="rgba(15,23,42,.03)"/><rect x="24" y="28" width="136" height="54" rx="12" fill="white" stroke="currentColor" opacity=".8"/><text x="39" y="52" font-size="17">PV = mRT</text><text x="39" y="71" font-size="15">PV = nRᵤT</text><rect x="200" y="28" width="136" height="120" rx="12" fill="white" stroke="currentColor" opacity=".8"/><text x="216" y="52" font-size="16">Mixture</text><text x="216" y="76" font-size="14">xᵢ = nᵢ / n</text><text x="216" y="96" font-size="14">yᵢ = mᵢ / m</text><text x="216" y="116" font-size="14">Pᵢ = xᵢ P</text><text x="216" y="136" font-size="14">R = Rᵤ / M</text><path d="M160 55 L200 55" stroke="currentColor" stroke-width="2" marker-end="url(#arr)"/><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="currentColor"/></marker></defs></svg>`,
  closed_system:`<svg viewBox="0 0 360 180" width="100%" height="180" aria-hidden="true"><rect width="360" height="180" rx="18" fill="rgba(15,23,42,.03)"/><rect x="105" y="42" width="150" height="96" rx="16" fill="white" stroke="currentColor"/><text x="132" y="72" font-size="16">Closed system</text><text x="128" y="100" font-size="15">Q − W = ΔU</text><path d="M70 92 h30" stroke="currentColor" stroke-width="3" marker-end="url(#arr2)"/><text x="40" y="84" font-size="13">Q in</text><path d="M255 92 h34" stroke="currentColor" stroke-width="3" marker-end="url(#arr2)"/><text x="282" y="84" font-size="13">W out</text><defs><marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="currentColor"/></marker></defs></svg>`,
  open_system:`<svg viewBox="0 0 360 180" width="100%" height="180" aria-hidden="true"><rect width="360" height="180" rx="18" fill="rgba(15,23,42,.03)"/><path d="M88 55 h150 a18 18 0 0 1 18 18 v34 a18 18 0 0 1 -18 18 h-150 z" fill="white" stroke="currentColor"/><text x="130" y="79" font-size="16">Open system</text><text x="114" y="100" font-size="14">Q̇ − Ẇ = ṁΔe</text><path d="M30 92 h52" stroke="currentColor" stroke-width="3" marker-end="url(#arr3)"/><text x="18" y="82" font-size="13">ṁ in</text><path d="M256 92 h70" stroke="currentColor" stroke-width="3" marker-end="url(#arr3)"/><text x="286" y="82" font-size="13">ṁ out</text><defs><marker id="arr3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="currentColor"/></marker></defs></svg>`,
  devices:`<svg viewBox="0 0 360 180" width="100%" height="180" aria-hidden="true"><rect width="360" height="180" rx="18" fill="rgba(15,23,42,.03)"/><rect x="24" y="28" width="70" height="42" rx="10" fill="white" stroke="currentColor"/><text x="38" y="54" font-size="14">Nozzle</text><rect x="108" y="28" width="70" height="42" rx="10" fill="white" stroke="currentColor"/><text x="123" y="54" font-size="14">Turbine</text><rect x="192" y="28" width="70" height="42" rx="10" fill="white" stroke="currentColor"/><text x="204" y="54" font-size="14">Compressor</text><rect x="276" y="28" width="60" height="42" rx="10" fill="white" stroke="currentColor"/><text x="291" y="54" font-size="14">Pump</text><rect x="58" y="102" width="90" height="42" rx="10" fill="white" stroke="currentColor"/><text x="74" y="128" font-size="14">Throttle</text><rect x="174" y="102" width="126" height="42" rx="10" fill="white" stroke="currentColor"/><text x="192" y="128" font-size="14">Heat exchanger</text></svg>`,
  rankine:`<svg viewBox="0 0 360 180" width="100%" height="180" aria-hidden="true"><rect width="360" height="180" rx="18" fill="rgba(15,23,42,.03)"/><line x1="56" y1="150" x2="318" y2="150" stroke="currentColor" stroke-width="2" opacity=".5"/><line x1="74" y1="158" x2="74" y2="28" stroke="currentColor" stroke-width="2" opacity=".5"/><text x="53" y="34" font-size="13">T</text><text x="310" y="165" font-size="13">s</text><path d="M98 138 L116 84 L218 84 L244 132 Z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="98" cy="138" r="4" fill="currentColor"/><circle cx="116" cy="84" r="4" fill="currentColor"/><circle cx="218" cy="84" r="4" fill="currentColor"/><circle cx="244" cy="132" r="4" fill="currentColor"/><text x="88" y="152" font-size="12">1</text><text x="104" y="78" font-size="12">2</text><text x="223" y="78" font-size="12">3</text><text x="250" y="136" font-size="12">4</text><text x="138" y="71" font-size="12">boiler</text><text x="252" y="103" font-size="12">turbine</text><text x="154" y="146" font-size="12">condenser</text><text x="82" y="110" font-size="12">pump</text></svg>`
};
