/* =========================================================
   Obasi-Uzoma Blessing — Portfolio Data & Interactions (?v=4)
   - 8 Featured Projects + 12 Archive Projects (20 total)
   - 6 problem-based categories for dynamic filtering
   - Honest status & methodological notes preserved
   - Zero Web3, zero DrainBench, zero dead private-repo links
   ========================================================= */
(() => {
  'use strict';

  const CONTACT = {
    email: 'blessingobasiuzoma@gmail.com',
    github: 'https://github.com/Code-blize',
    linkedin: 'https://www.linkedin.com/in/blessingobasiuzoma',
    medium: 'https://medium.com/@blessingobasiuzoma',
    substack: 'https://substack.com/@blessingobasiuzoma',
    orcid: 'https://orcid.org/0009-0007-6011-4236',
    orcidId: '0009-0007-6011-4236'
  };

  /* ---------- Editorial Inline SVG Artwork ---------- */
  const ART = {
    fl: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#edf2ee" />
        <g stroke="#4f745e" stroke-width="1.5" stroke-dasharray="4 4" fill="none" opacity="0.65">
          <line x1="160" y1="88" x2="78" y2="48" />
          <line x1="160" y1="88" x2="244" y2="46" />
          <line x1="160" y1="88" x2="64" y2="124" />
          <line x1="160" y1="88" x2="254" y2="124" />
          <line x1="160" y1="88" x2="118" y2="148" />
          <line x1="160" y1="88" x2="206" y2="150" />
        </g>
        <circle cx="160" cy="88" r="27" stroke="#1f4d3a" stroke-opacity="0.2" stroke-width="2" fill="none" />
        <circle cx="160" cy="88" r="17" fill="#1f4d3a" />
        <circle cx="160" cy="88" r="5" fill="#f7f9f4" />
        <circle cx="78" cy="48" r="10.5" fill="#6f967d" />
        <circle cx="244" cy="46" r="10.5" fill="#cf8f6b" />
        <circle cx="64" cy="124" r="10.5" fill="#8fb092" />
        <circle cx="254" cy="124" r="10.5" fill="#5b846f" />
        <circle cx="118" cy="148" r="9" fill="#c78062" />
        <circle cx="206" cy="150" r="9" fill="#84a38d" />
        <text x="160" y="22" text-anchor="middle" fill="#466052" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">FEDAVG vs FEDPROX &middot; 6 REGIONAL CLIENTS</text>
      </svg>`,
    retail: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#f3f4ee" />
        <g stroke="#d4dad2" stroke-width="1">
          <line x1="34" y1="48" x2="288" y2="48" />
          <line x1="34" y1="88" x2="288" y2="88" />
          <line x1="34" y1="128" x2="288" y2="128" />
        </g>
        <g fill="#8ab096" fill-opacity="0.58">
          <rect x="46" y="106" width="24" height="44" rx="4" />
          <rect x="86" y="90" width="24" height="60" rx="4" />
          <rect x="126" y="98" width="24" height="52" rx="4" />
          <rect x="166" y="72" width="24" height="78" rx="4" />
          <rect x="206" y="82" width="24" height="68" rx="4" />
          <rect x="246" y="56" width="24" height="94" rx="4" />
        </g>
        <polyline points="58,98 98,82 138,91 178,63 218,74 258,45" fill="none" stroke="#1f4d3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="258" cy="45" r="4.5" fill="#d0835e" stroke="#fff" stroke-width="1.5" />
        <text x="160" y="168" text-anchor="middle" fill="#475c4e" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">37,432 RECORDS &middot; REVENUE FORECAST</text>
      </svg>`,
    ocr: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#eef1f3" />
        <rect x="52" y="24" width="102" height="132" rx="10" fill="#ffffff" stroke="#b9c6be" stroke-width="1.4" />
        <rect x="66" y="42" width="54" height="8" rx="3" fill="#2f5a47" fill-opacity="0.7" />
        <rect x="66" y="60" width="72" height="5" rx="2.5" fill="#a8b8ae" />
        <rect x="66" y="73" width="60" height="5" rx="2.5" fill="#a8b8ae" />
        <rect x="66" y="90" width="72" height="5" rx="2.5" fill="#c7d1ca" />
        <rect x="66" y="103" width="68" height="5" rx="2.5" fill="#c7d1ca" />
        <line x1="42" y1="84" x2="164" y2="84" stroke="#4f8fa6" stroke-width="2.2" />
        <rect x="66" y="124" width="72" height="14" rx="4" fill="#e7f2ec" stroke="#1f4d3a" stroke-opacity="0.35" />
        <path d="M168 90 H188 M182 84 L189 90 L182 96" stroke="#1f4d3a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="196" y="42" width="84" height="96" rx="10" fill="#1f4d3a" fill-opacity="0.08" stroke="#1f4d3a" stroke-opacity="0.22" />
        <rect x="208" y="58" width="60" height="11" rx="3" fill="#1f4d3a" fill-opacity="0.6" />
        <rect x="208" y="79" width="44" height="9" rx="3" fill="#6f967d" fill-opacity="0.7" />
        <rect x="208" y="98" width="52" height="9" rx="3" fill="#d0835e" fill-opacity="0.75" />
        <rect x="208" y="116" width="38" height="8" rx="3" fill="#89a695" fill-opacity="0.7" />
      </svg>`,
    health: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#e9f1e7" />
        <g stroke="#295943" stroke-opacity="0.24" stroke-width="1.2">
          <polygon points="94,42 118,28 142,42 142,70 118,84 94,70" fill="#8ab896" fill-opacity="0.52" />
          <polygon points="142,42 166,28 190,42 190,70 166,84 142,70" fill="#3a7254" fill-opacity="0.64" />
          <polygon points="190,42 214,28 238,42 238,70 214,84 190,70" fill="#c6dec2" fill-opacity="0.6" />
          <polygon points="70,84 94,70 118,84 118,112 94,126 70,112" fill="#d7e6d0" fill-opacity="0.66" />
          <polygon points="118,84 142,70 166,84 166,112 142,126 118,112" fill="#1f4d3a" fill-opacity="0.74" />
          <polygon points="166,84 190,70 214,84 214,112 190,126 166,112" fill="#639a74" fill-opacity="0.6" />
          <polygon points="214,84 238,70 262,84 262,112 238,126 214,112" fill="#e2cbb5" fill-opacity="0.72" />
          <polygon points="94,126 118,112 142,126 142,154 118,168 94,154" fill="#9bc2a1" fill-opacity="0.52" />
          <polygon points="142,126 166,112 190,126 190,154 166,168 142,154" fill="#d59472" fill-opacity="0.62" />
          <polygon points="190,126 214,112 238,126 238,154 214,168 190,154" fill="#e6d6c3" fill-opacity="0.68" />
        </g>
        <circle cx="142" cy="98" r="5.5" fill="#fffdf8" stroke="#1f4d3a" stroke-width="2.2" />
        <circle cx="166" cy="140" r="5" fill="#fffdf8" stroke="#b96444" stroke-width="2" />
        <circle cx="214" cy="56" r="4.5" fill="#fffdf8" stroke="#1f4d3a" stroke-width="2" />
      </svg>`,
    student: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#f3f1ed" />
        <line x1="160" y1="26" x2="160" y2="146" stroke="#365042" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="4 3" />
        <rect x="160" y="38" width="96" height="15" rx="4" fill="#c97d5a" fill-opacity="0.78" />
        <rect x="160" y="64" width="70" height="15" rx="4" fill="#d9a176" fill-opacity="0.82" />
        <rect x="104" y="90" width="56" height="15" rx="4" fill="#5e9378" fill-opacity="0.82" />
        <rect x="160" y="116" width="44" height="15" rx="4" fill="#c97d5a" fill-opacity="0.55" />
        <text x="160" y="166" text-anchor="middle" fill="#4e5d54" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">SHAP EXPLAINABILITY &middot; RISK THRESHOLDING</text>
      </svg>`,
    flood: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#ebf1f2" />
        <path d="M0 108 C64 78, 118 128, 186 90 C234 64, 274 84, 320 62 L320 180 L0 180 Z" fill="#558ea3" fill-opacity="0.22" />
        <path d="M0 132 C72 102, 134 146, 214 108 C258 88, 288 100, 320 90 L320 180 L0 180 Z" fill="#2b647a" fill-opacity="0.28" />
        <g stroke="#1f4d3a" stroke-opacity="0.3" stroke-width="1.2">
          <polygon points="104,58 126,45 148,58 148,83 126,96 104,83" fill="#4c8ca3" fill-opacity="0.38" />
          <polygon points="148,58 170,45 192,58 192,83 170,96 148,83" fill="#81b5c7" fill-opacity="0.4" />
          <polygon points="126,96 148,83 170,96 170,121 148,134 126,121" fill="#d4835b" fill-opacity="0.54" />
          <polygon points="170,96 192,83 214,96 214,121 192,134 170,121" fill="#639db2" fill-opacity="0.36" />
        </g>
        <text x="160" y="164" text-anchor="middle" fill="#2f5260" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">LOKOJA &middot; SAR, RAINFALL &amp; HYDROLOGY</text>
      </svg>`,
    nlp: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#eef1f5" />
        <rect x="44" y="42" width="126" height="44" rx="12" fill="#ffffff" stroke="#85a294" stroke-opacity="0.45" />
        <rect x="58" y="56" width="52" height="7" rx="3.5" fill="#3b755b" />
        <rect x="116" y="56" width="38" height="7" rx="3.5" fill="#8fb39e" />
        <rect x="58" y="70" width="90" height="6" rx="3" fill="#d3ddd6" />
        <rect x="148" y="96" width="128" height="44" rx="12" fill="#ffffff" stroke="#d0936f" stroke-opacity="0.48" />
        <rect x="162" y="110" width="44" height="7" rx="3.5" fill="#c97d5a" />
        <rect x="212" y="110" width="48" height="7" rx="3.5" fill="#e2b49a" />
        <rect x="162" y="124" width="94" height="6" rx="3" fill="#e6dad2" />
        <text x="160" y="166" text-anchor="middle" fill="#394e5a" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">89.35% TEST ACCURACY &middot; BAG-OF-WORDS</text>
      </svg>`,
    uhi: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <defs>
          <radialGradient id="uhiHot" cx="56%" cy="48%" r="48%">
            <stop offset="0%" stop-color="#cb6948" stop-opacity="0.72" />
            <stop offset="48%" stop-color="#e3a877" stop-opacity="0.42" />
            <stop offset="100%" stop-color="#87b290" stop-opacity="0.22" />
          </radialGradient>
        </defs>
        <rect width="320" height="180" fill="#eef3ea" />
        <rect width="320" height="180" fill="url(#uhiHot)" />
        <path d="M0 124 C76 106, 130 136, 196 102 C240 80, 278 92, 320 72" stroke="#1f4d3a" stroke-opacity="0.28" stroke-width="1.3" fill="none" />
        <circle cx="179" cy="86" r="24" stroke="#8a3d24" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="3 3" fill="none" />
        <text x="160" y="164" text-anchor="middle" fill="#4e382e" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">LANDSAT 2014&ndash;2024 &middot; LAGOS LST &amp; NDVI</text>
      </svg>`,
    mlGeneric: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#f1f4f0" />
        <path d="M40 138 Q120 122 178 86 T280 44" fill="none" stroke="#1f4d3a" stroke-width="2.4" />
        <g fill="#5c8a72">
          <circle cx="62" cy="130" r="4" /><circle cx="96" cy="118" r="4" />
          <circle cx="132" cy="112" r="4" /><circle cx="164" cy="94" r="4" />
          <circle cx="198" cy="76" r="4" /><circle cx="236" cy="64" r="4" />
          <circle cx="268" cy="48" r="4" />
        </g>
        <g fill="#d0835e" opacity="0.8">
          <circle cx="84" cy="136" r="3.5" /><circle cx="146" cy="98" r="3.5" />
          <circle cx="212" cy="86" r="3.5" /><circle cx="256" cy="56" r="3.5" />
        </g>
      </svg>`,
    assist: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#eef2f0" />
        <circle cx="160" cy="88" r="46" stroke="#1f4d3a" stroke-opacity="0.22" stroke-width="1.8" fill="#1f4d3a" fill-opacity="0.06" />
        <circle cx="160" cy="88" r="24" fill="#1f4d3a" fill-opacity="0.14" stroke="#1f4d3a" stroke-opacity="0.4" stroke-width="1.6" />
        <circle cx="160" cy="88" r="7" fill="#1f4d3a" />
        <text x="160" y="164" text-anchor="middle" fill="#2e4b3a" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">APPLIED AI &amp; DECISION SUPPORT</text>
      </svg>`,
    geosim: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#f0f4ec" />
        <path d="M-10 124 C46 86, 92 138, 154 90 C206 50, 250 82, 330 44" stroke="#6f8f77" stroke-opacity="0.58" stroke-width="1.6" fill="none" />
        <path d="M-10 100 C50 62, 98 112, 160 64 C210 26, 258 58, 330 20" stroke="#1f4d3a" stroke-opacity="0.4" stroke-width="1.4" fill="none" />
        <path d="M-10 148 C56 116, 108 158, 168 116 C220 78, 264 108, 330 78" stroke="#99b39d" stroke-opacity="0.54" stroke-width="1.4" fill="none" />
        <g fill="#1f4d3a">
          <circle cx="64" cy="110" r="3" /><circle cx="102" cy="86" r="3" />
          <circle cx="144" cy="102" r="3" /><circle cx="176" cy="70" r="3" />
          <circle cx="212" cy="56" r="3" /><circle cx="246" cy="82" r="3" />
        </g>
        <text x="160" y="166" text-anchor="middle" fill="#2e4d3a" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">11 GPS POINTS &middot; IDW TERRAIN</text>
      </svg>`,
    bi: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#f1f3ef" />
        <rect x="44" y="42" width="104" height="44" rx="10" fill="#fff" stroke="#c8d4ca" />
        <rect x="168" y="42" width="108" height="44" rx="10" fill="#fff" stroke="#c8d4ca" />
        <rect x="44" y="100" width="232" height="52" rx="10" fill="#fff" stroke="#c8d4ca" />
        <rect x="60" y="128" width="26" height="14" rx="3" fill="#82a88e" />
        <rect x="96" y="116" width="26" height="26" rx="3" fill="#4f7c61" />
        <rect x="132" y="122" width="26" height="20" rx="3" fill="#82a88e" />
        <rect x="168" y="108" width="26" height="34" rx="3" fill="#1f4d3a" />
        <rect x="204" y="118" width="26" height="24" rx="3" fill="#d0835e" />
        <rect x="240" y="112" width="20" height="30" rx="3" fill="#5e9378" />
      </svg>`,
    climate: `
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <rect width="320" height="180" fill="#edf2ee" />
        <path d="M24 128 C72 118, 96 92, 138 98 C184 106, 212 68, 296 42" fill="none" stroke="#c96e4c" stroke-width="2.6" stroke-linecap="round" />
        <path d="M24 138 C76 130, 118 118, 168 122 C222 126, 250 100, 296 88" fill="none" stroke="#3c7d96" stroke-width="2" stroke-dasharray="5 4" />
        <text x="160" y="166" text-anchor="middle" fill="#3b5349" font-size="9.5" font-family="DM Sans, sans-serif" font-weight="700">CLIMATE TRENDS &amp; STORYTELLING</text>
      </svg>`
  };

  /* ---------- Full Portfolio Catalog (8 Featured + 12 Archive) ---------- */
  const PROJECTS = [
    /* === FEATURED (8) === */
    {
      id: 'ndhs-fl',
      featured: true,
      spotlight: true,
      title: 'Federated Learning Under Geographic Structural Heterogeneity',
      shortTitle: 'NDHS-FL Research',
      category: 'scientific-research',
      categoryLabel: 'Scientific & Computational Research',
      status: 'Private Repo · Manuscript',
      statusTone: 'research',
      location: 'Nigeria · 2018 NDHS',
      summary:
        'Independent comparative study of FedAvg and FedProx across Nigeria’s six geopolitical zones with 40 paired confirmatory runs and regional fairness audits.',
      highlight: '21,442 observations · 40 paired runs · survey-weighted evaluation',
      art: ART.fl,
      fullTitle:
        'Federated Learning Under Geographic Structural Heterogeneity: Comparative Study of FedAvg and FedProx Across Nigeria’s Six Geopolitical Zones',
      question:
        'How does geographic structural heterogeneity across six regional clients affect federated aggregation performance and equity?',
      overview:
        'Empirical investigation using licensed 2018 Nigeria Demographic and Health Survey (NDHS) data. All row-level and restricted survey files remain strictly excluded from public repositories.',
      methodology: [
        '21,442 final observations partitioned across six simulated geopolitical-zone clients',
        '40 paired confirmatory experimental runs comparing FedAvg and FedProx across multiple seeds',
        'Survey-weighted evaluation, statistical comparisons, and regional fairness auditing',
        'Reproducible experimental pipeline implemented in PyTorch and Flower'
      ],
      metrics: [
        { label: 'Observations', value: '21,442' },
        { label: 'Clients', value: '6 Zones' },
        { label: 'Runs', value: '40' }
      ],
      stack: ['Python', 'PyTorch', 'Flower', 'FedAvg', 'FedProx', 'Statistical Research'],
      note: 'Status: Unpublished manuscript in preparation; repository (NDHS-Fl-Research) is currently private pending release.',
      links: []
    },
    {
      id: 'retail-insights',
      featured: true,
      spotlight: true,
      title: 'Amazon International Apparel Sales Analytics',
      shortTitle: 'Retail Insights & Forecast',
      category: 'bi-analytics',
      categoryLabel: 'Business Intelligence & Analytics',
      status: 'Completed',
      statusTone: 'done',
      location: 'End-to-End Analytics',
      summary:
        'Cleaned 37,432 raw transaction records, addressed missing SKUs, analysed revenue concentration and seasonality, and built a Random Forest forecasting dashboard.',
      highlight: '37,432 raw records · Random Forest · Power BI / Streamlit',
      art: ART.retail,
      fullTitle: 'Amazon International Apparel Sales Analytics & Revenue Prediction',
      question:
        'How can noisy multi-region apparel transaction records be turned into reliable revenue concentration insights and forecasts?',
      overview:
        'End-to-end business analytics and predictive modelling pipeline moving from raw CSV data cleaning to interactive BI reporting.',
      methodology: [
        'Processed 37,432 raw sales records and systematically resolved missing SKU entries',
        'Engineered calendar, product, and revenue features to uncover concentration and seasonality',
        'Trained a Random Forest revenue prediction model and surfaced KPIs via Power BI / Streamlit'
      ],
      metrics: [
        { label: 'Raw Records', value: '37,432' },
        { label: 'Model', value: 'RF Regressor' },
        { label: 'Dashboard', value: 'BI + App' }
      ],
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Power BI', 'Streamlit'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/Retail-Insights-Dashboard-End-to-End' }
      ]
    },
    {
      id: 'receipt-ocr',
      featured: true,
      spotlight: false,
      title: 'Intelligent Receipt OCR Pipeline',
      shortTitle: 'Receipt OCR Pipeline',
      category: 'ai-systems',
      categoryLabel: 'AI & Intelligent Systems',
      status: 'Completed',
      statusTone: 'done',
      location: 'Computer Vision · OCR',
      summary:
        'Image-preprocessing and structured information extraction using OpenCV, EasyOCR, and regular expressions to capture merchant names, dates, and totals.',
      highlight: 'OpenCV · EasyOCR · Regex extraction',
      art: ART.ocr,
      fullTitle: 'Receipt OCR to Structured Data Pipeline',
      question:
        'How reliably can scanned or photographed receipts be converted into clean merchant, date, and transaction-total records?',
      overview:
        'A practical computer vision automation pipeline built to transform unstructured receipt images into structured tabular fields.',
      methodology: [
        'Preprocessed receipt imagery with OpenCV for contrast, noise reduction, and legibility',
        'Extracted raw text tokens using EasyOCR',
        'Parsed merchant names, transaction dates, and totals using targeted regular expressions'
      ],
      metrics: [
        { label: 'Vision', value: 'OpenCV' },
        { label: 'OCR Engine', value: 'EasyOCR' },
        { label: 'Parsing', value: 'Regex' }
      ],
      stack: ['Python', 'OpenCV', 'EasyOCR', 'Regex', 'Computer Vision'],
      note: '',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/receipt-ocr-pipeline' }]
    },
    {
      id: 'urban-health-audit',
      featured: true,
      spotlight: true,
      title: 'Urban Service Accessibility Audit',
      shortTitle: 'Urban Access Audit',
      category: 'geo-decision',
      categoryLabel: 'Geospatial & Decision Science',
      status: 'Live App',
      statusTone: 'live',
      location: 'Lagos State, Nigeria',
      summary:
        'Healthcare accessibility and location-allocation optimization across Lagos combining H3 hexagons, road-network travel friction, and mathematical MCLP placement.',
      highlight: '13.22M residents · 92.4% straight-line overstatement',
      art: ART.health,
      fullTitle: 'Urban Infrastructure and Service Accessibility Audit — Lagos State',
      question:
        'How severely do Euclidean approximations overstate healthcare reachability, and where should three new facilities sit?',
      overview:
        'An operations research and spatial optimization project pairing demand distribution, facility capacity, and directed road-network travel times.',
      methodology: [
        'Modelled 13.22M residents across 4,075 H3 hexagons, 2,887 deduplicated facilities, and 370,466 directed road edges',
        'Quantified travel-time gaps against straight-line baselines using network accessibility modelling',
        'Solved Maximal Covering Location Problem (MCLP) optimization for a 3-facility scenario (Apapa, Ibeju-Lekki, Kosofe)'
      ],
      metrics: [
        { label: 'Residents', value: '13.22M' },
        { label: 'H3 Hexes', value: '4,075' },
        { label: 'Road Edges', value: '370,466' }
      ],
      stack: ['Python', 'H3', 'OSMnx', 'Operations Research', 'MCLP', 'Streamlit'],
      note:
        'Modelled findings: straight-line estimates overstated reachable area by 92.4%; ~210,131 residents exceeded a 15-minute drive; 3-facility scenario reduces underserved residents by ~15,905.',
      links: [
        { label: 'Live Streamlit App', url: 'https://urban-service-access-audit.streamlit.app' },
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/urban-service-access-audit' }
      ]
    },
    {
      id: 'student-risk',
      featured: true,
      spotlight: false,
      title: 'Student Risk Prediction System',
      shortTitle: 'Student Risk Prediction',
      category: 'ml-predictive',
      categoryLabel: 'ML & Predictive Analytics',
      status: 'Completed',
      statusTone: 'done',
      location: 'Explainable AI · SHAP',
      summary:
        'Classification pipeline with Random Forest, Logistic Regression, SHAP explainability, and cost-sensitive threshold tuning on an engineered distress proxy.',
      highlight: 'SHAP explainability · Cost-sensitive thresholds',
      art: ART.student,
      fullTitle: 'Student Risk Prediction System with Explainable ML',
      question:
        'How do explainable models and cost-sensitive decision thresholds help surface at-risk students responsibly?',
      overview:
        'Built an end-to-end risk classification workflow prioritizing transparency over black-box scoring.',
      methodology: [
        'Feature engineering and comparative modelling across Random Forest and Logistic Regression',
        'Model interpretability via SHAP feature-contribution analysis',
        'Cost-sensitive threshold selection reflecting asymmetric false-negative vs false-positive tradeoffs'
      ],
      metrics: [
        { label: 'Models', value: 'RF & LogReg' },
        { label: 'XAI', value: 'SHAP' },
        { label: 'Label', value: 'Proxy' }
      ],
      stack: ['Python', 'Scikit-learn', 'SHAP', 'Explainable AI', 'Threshold Tuning'],
      note: 'Methodological disclosure: uses an engineered academic-distress proxy target, not observed fee-default records.',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/student-fee-default-prediction' }
      ]
    },
    {
      id: 'nigeria-floodwatch',
      featured: true,
      spotlight: false,
      title: 'NigeriaFloodWatch',
      shortTitle: 'NigeriaFloodWatch',
      category: 'climate-env',
      categoryLabel: 'Climate & Environmental Research',
      status: 'In Development',
      statusTone: 'progress',
      location: 'Lokoja, Kogi State',
      summary:
        'Multi-source flood intelligence integrating Sentinel-1 SAR, CHIRPS rainfall, GloFAS discharge, terrain features, and temporal validation for flood hazards.',
      highlight: '320,626 grid cells · 26 source groups · 7 terrain features',
      art: ART.flood,
      fullTitle: 'NigeriaFloodWatch — Geospatial Flood Intelligence & Risk Research',
      question:
        'How can satellite radar, hydrology, rainfall, and terrain be fused into a temporally valid ward-level flood risk pipeline?',
      overview:
        'Independent climate and environmental research investigating flood hazards in Lokoja with a broader objective of 72-hour ward-level forecasting.',
      methodology: [
        'Audited 26 flood-related source groups (Sentinel-1 SAR, CHIRPS, GloFAS, SRTM, HydroBASINS, OSM, Copernicus EMS)',
        'Built a feature snapshot across 320,626 spatial grid cells with 7 engineered terrain features',
        'Added temporal integrity checks and reproducible data-quality validation workflows'
      ],
      metrics: [
        { label: 'Grid Cells', value: '320,626' },
        { label: 'Sources', value: '26 Groups' },
        { label: 'Terrain Feat.', value: '7' }
      ],
      stack: ['Python', 'Sentinel-1 SAR', 'CHIRPS', 'GloFAS', 'SRTM', 'Data Engineering'],
      note: 'Status: Active ongoing project; 72-hour ward-level forecasting is the long-term research objective.',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/nigeria-flood-watch' }]
    },
    {
      id: 'imdb-sentiment',
      featured: true,
      spotlight: false,
      title: 'Movie Review Sentiment Analysis',
      shortTitle: 'IMDB Sentiment Analysis',
      category: 'ai-systems',
      categoryLabel: 'AI & Intelligent Systems',
      status: 'Completed',
      statusTone: 'done',
      location: 'NLP · Text Classification',
      summary:
        'End-to-end NLP classification pipeline built with custom Bag-of-Words feature extraction and Logistic Regression, reporting 89.35% test accuracy.',
      highlight: '89.35% test accuracy · Custom Bag-of-Words',
      art: ART.nlp,
      fullTitle: 'Movie Review Sentiment Analysis (NLP Pipeline)',
      question:
        'How strongly can a clean, transparent Bag-of-Words linear baseline perform on large-scale movie review sentiment?',
      overview:
        'Developed a classic, interpretable natural language processing pipeline focusing on clean preprocessing, vectorization, and evaluation.',
      methodology: [
        'Text preprocessing and custom Bag-of-Words feature extraction',
        'Logistic Regression classifier evaluated on held-out test split',
        'Reported 89.35% test accuracy with reproducible scripts'
      ],
      metrics: [
        { label: 'Test Accuracy', value: '89.35%' },
        { label: 'Features', value: 'BoW' },
        { label: 'Model', value: 'LogReg' }
      ],
      stack: ['Python', 'NLP', 'Bag-of-Words', 'Logistic Regression', 'Text Processing'],
      note: '',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/imdb-sentiment-analysis' }]
    },
    {
      id: 'lagos-uhi',
      featured: true,
      spotlight: false,
      title: 'Urban Heat Island Analysis: Lagos',
      shortTitle: 'Lagos Urban Heat Island',
      category: 'climate-env',
      categoryLabel: 'Climate & Environmental Research',
      status: 'Repo + StoryMap',
      statusTone: 'live',
      location: 'Lagos · 2014–2024',
      summary:
        'Analysed land-surface temperature and vegetation change across Lagos between 2014 and 2024 using Landsat imagery and Google Earth Engine.',
      highlight: '2014–2024 Landsat · GEE · ArcGIS StoryMap',
      art: ART.uhi,
      fullTitle: 'Rising Temperatures: Urban Heat Island Evolution in Lagos (2014–2024)',
      question:
        'How have urban expansion and vegetation loss tracked with rising land-surface temperatures in Lagos over a decade?',
      overview:
        'Multi-year Earth observation research paired with an interactive ArcGIS StoryMap translating thermal anomalies for wider audiences.',
      methodology: [
        'Cloud-masked Landsat imagery retrieval and processing inside Google Earth Engine',
        'Land-surface temperature (LST) and vegetation index (NDVI) comparison between 2014 and 2024',
        'Published interactive visual story on ArcGIS StoryMaps'
      ],
      metrics: [
        { label: 'Period', value: '2014–2024' },
        { label: 'Platform', value: 'GEE' },
        { label: 'Imagery', value: 'Landsat' }
      ],
      stack: ['Google Earth Engine', 'Landsat', 'NDVI & LST', 'Remote Sensing', 'Climate Analytics'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/lagos-urban-heat-island-analysis' },
        { label: 'ArcGIS StoryMap', url: 'https://arcg.is/0OfaGP0' }
      ]
    },

    /* === ARCHIVE (12) === */
    {
      id: 'telco-churn',
      featured: false,
      title: 'Telco Customer Churn Prediction',
      shortTitle: 'Telco Churn',
      category: 'ml-predictive',
      categoryLabel: 'ML & Predictive Analytics',
      status: 'Completed',
      statusTone: 'done',
      location: 'Telecom · Classification',
      summary: 'Predictive modelling with Logistic Regression and Random Forest identifying customers at risk of churning.',
      highlight: 'Logistic Regression · Random Forest',
      art: ART.mlGeneric,
      fullTitle: 'Telco Customer Churn Prediction',
      question: 'Which customer signals most strongly predict churn risk in a telecom service?',
      overview: 'Structured classification pipeline comparing linear and tree-ensemble baselines.',
      methodology: [
        'Data preparation and feature engineering on telecom subscription attributes',
        'Compared Logistic Regression and Random Forest classifiers for retention targeting'
      ],
      metrics: [
        { label: 'Task', value: 'Classification' },
        { label: 'Models', value: 'LogReg & RF' },
        { label: 'Domain', value: 'Telecom' }
      ],
      stack: ['Python', 'Scikit-learn', 'Feature Engineering', 'Classification'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/telco-customer-churn-prediction' }
      ]
    },
    {
      id: 'house-prices',
      featured: false,
      title: 'House Price Prediction: Ensemble Methods vs Deep Learning',
      shortTitle: 'House Prices ML vs MLP',
      category: 'ml-predictive',
      categoryLabel: 'ML & Predictive Analytics',
      status: 'Completed',
      statusTone: 'done',
      location: 'Regression Benchmark',
      summary: 'Compared Random Forest, Gradient Boosting, and a Multi-Layer Perceptron; Gradient Boosting achieved the highest reported R² of 0.7774.',
      highlight: 'Gradient Boosting R² = 0.7774 vs RF & MLP',
      art: ART.mlGeneric,
      fullTitle: 'House Price Prediction: Ensemble Methods vs Deep Learning',
      question: 'How do tree ensembles compare against a neural network on structured housing regression?',
      overview: 'Controlled benchmark contrasting Random Forest, Gradient Boosting, and a Multi-Layer Perceptron.',
      methodology: [
        'Trained Random Forest, Gradient Boosting, and MLP regressors on structured housing features',
        'Gradient Boosting achieved the highest reported R² of 0.7774'
      ],
      metrics: [
        { label: 'Best R²', value: '0.7774' },
        { label: 'Winner', value: 'GradBoost' },
        { label: 'Compared', value: '3 Models' }
      ],
      stack: ['Python', 'Regression', 'Ensemble Learning', 'Neural Networks'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/house-price-prediction-ml' }
      ]
    },
    {
      id: 'credit-default',
      featured: false,
      title: 'Credit Default Prediction',
      shortTitle: 'Credit Default Predictor',
      category: 'ml-predictive',
      categoryLabel: 'ML & Predictive Analytics',
      status: 'Experiment',
      statusTone: 'progress',
      location: 'Financial Analytics',
      summary: 'Explores structured financial features, text-based signals, baseline models, and LSTM experiments for credit risk prediction.',
      highlight: 'Structured + text features · LSTM experiments',
      art: ART.mlGeneric,
      fullTitle: 'Credit Default Prediction (Structured & Text Experiments)',
      question: 'Can text-based information and sequence models add signal to credit default baselines?',
      overview: 'Exploratory financial analytics combining tabular credit features with deep learning experiments.',
      methodology: [
        'Built baseline models on structured financial features',
        'Explored text-based signals and LSTM architectures for risk estimation'
      ],
      metrics: [
        { label: 'Domain', value: 'Credit Risk' },
        { label: 'DL Track', value: 'LSTM' },
        { label: 'Inputs', value: 'Tabular + Text' }
      ],
      stack: ['Python', 'Machine Learning', 'Deep Learning', 'LSTM', 'Financial Analytics'],
      note: '',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/credit-default-predictor' }]
    },
    {
      id: 'pathguard-ai',
      featured: false,
      title: 'PathGuard AI',
      shortTitle: 'PathGuard AI',
      category: 'ai-systems',
      categoryLabel: 'AI & Intelligent Systems',
      status: 'Ongoing Collaborative',
      statusTone: 'progress',
      location: 'ML & CV Lead',
      summary: 'Offline-first assistive mobility app for blind and low-vision Nigerians targeting hazard detection, Naira recognition, voice guidance, and SOS support.',
      highlight: 'Ongoing team build · Role: ML & Computer Vision Lead',
      art: ART.assist,
      fullTitle: 'PathGuard AI — Assistive Mobility & Computer Vision (Collaborative)',
      question: 'How can offline edge vision and audio guidance support safer independent mobility in Nigerian streets?',
      overview:
        'A collaborative Track 2 accessibility project where my listed role is ML and Computer Vision Lead. Proposed capabilities include street-hazard detection, Naira denomination identification, voice guidance, and emergency SMS support.',
      methodology: [
        'Offline-first mobile architecture designed for low-connectivity conditions',
        'ML & computer vision pipelines for obstacle/hazard awareness and Naira note classification',
        'Audio guidance and emergency SMS concept for independent navigation'
      ],
      metrics: [
        { label: 'Role', value: 'ML & CV Lead' },
        { label: 'Mode', value: 'Offline-First' },
        { label: 'Status', value: 'Ongoing' }
      ],
      stack: ['Applied AI', 'Computer Vision', 'Edge AI', 'Accessibility'],
      note: 'Status: Ongoing collaborative project — not a completed or deployed product.',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/pathguard-ai' }]
    },
    {
      id: 'mamaalert',
      featured: false,
      title: 'MamaAlert',
      shortTitle: 'MamaAlert',
      category: 'ai-systems',
      categoryLabel: 'AI & Intelligent Systems',
      status: 'In Development',
      statusTone: 'progress',
      location: 'Health AI · Prototype',
      summary: 'Developing maternal health decision-support concept combining danger-sign triage, ML risk prediction, and nearby healthcare facility routing.',
      highlight: 'In development · Not clinically validated',
      art: ART.assist,
      fullTitle: 'MamaAlert — Maternal Health Decision-Support Concept',
      question: 'How can accessible symptom triage and location-aware facility routing support timely maternal care?',
      overview: 'Combines plain-language symptom triage, machine learning risk categorization, and healthcare facility information.',
      methodology: [
        'Plain-language maternal danger-sign classification workflow',
        'ML risk layer paired with healthcare facility mapping and routing concepts'
      ],
      metrics: [
        { label: 'Layers', value: '3 Modules' },
        { label: 'Domain', value: 'Maternal Health' },
        { label: 'Stage', value: 'In Dev' }
      ],
      stack: ['Python', 'Health AI', 'NLP', 'Predictive Modelling', 'Public Health'],
      note: 'Important: Strictly an early decision-support project in development — not a clinically validated diagnostic tool.',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/mamaalert' }]
    },
    {
      id: 'space-missions',
      featured: false,
      title: 'Space Exploration Data Analysis',
      shortTitle: 'Space Exploration',
      category: 'bi-analytics',
      categoryLabel: 'Business Intelligence & Analytics',
      status: 'Completed',
      statusTone: 'done',
      location: '1957–2020 Dataset',
      summary: 'Analysed 4,600+ space missions (1957–2020), examining success rates, launch cadence, agencies, and historical trends using Power BI and DAX.',
      highlight: '4,600+ missions · Power BI · DAX',
      art: ART.bi,
      fullTitle: 'Space Exploration Data Analysis (1957–2020)',
      question: 'How have mission reliability, agency leadership, and launch frequency shifted across six decades?',
      overview: 'Exploratory analysis and SQL-style data modelling built into an interactive Power BI dashboard.',
      methodology: [
        'Cleaned and structured more than 4,600 historical space mission records (1957–2020)',
        'Built DAX measures and comparative trend visuals across agencies and mission outcomes'
      ],
      metrics: [
        { label: 'Missions', value: '4,600+' },
        { label: 'Span', value: '1957–2020' },
        { label: 'BI Tool', value: 'Power BI' }
      ],
      stack: ['EDA', 'SQL-style Modelling', 'Power BI', 'DAX'],
      note: '',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/space-exploratory-analysis' }]
    },
    {
      id: 'sql-advent',
      featured: false,
      title: 'SQL Advent Calendar 2025',
      shortTitle: 'SQL Advent 2025',
      category: 'bi-analytics',
      categoryLabel: 'Business Intelligence & Analytics',
      status: 'Completed',
      statusTone: 'done',
      location: 'SQL Challenge Series',
      summary: 'Daily SQL challenge solutions demonstrating relational querying, data manipulation, window functions, and analytical problem-solving.',
      highlight: 'Daily SQL problem-solving repository',
      art: ART.bi,
      fullTitle: 'SQL Advent Calendar 2025',
      question: 'Consistent daily practice translating business questions into clean, accurate SQL queries.',
      overview: 'Collection of daily challenge solutions emphasizing clarity, joins, aggregation, and relational thinking.',
      methodology: [
        'Solved structured daily SQL prompts spanning filtering, grouping, joins, and analytical logic'
      ],
      metrics: [
        { label: 'Language', value: 'SQL' },
        { label: 'Format', value: 'Daily Series' },
        { label: 'Year', value: '2025' }
      ],
      stack: ['SQL', 'Database Querying', 'Analytical Thinking'],
      note: '',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/SQL-Advent-Calender-2025' }]
    },
    {
      id: 'africa-climate',
      featured: false,
      title: 'Africa Climate Disaster Timeline',
      shortTitle: 'Africa Climate Timeline',
      category: 'climate-env',
      categoryLabel: 'Climate & Environmental Research',
      status: 'Completed',
      statusTone: 'done',
      location: '1980–2025 · EM-DAT',
      summary: 'Investigated 1,883 climate-related disaster events across Africa (1980–2025) from EM-DAT data, producing two visual storytelling outputs.',
      highlight: '1,883 disaster events · 1980–2025',
      art: ART.climate,
      fullTitle: 'Africa Climate Disaster Timeline (1980–2025)',
      question: 'What long-term patterns emerge across African climate-related disasters in the EM-DAT record?',
      overview: 'Statistical trend exploration paired with climate science communication across 45 years of disaster records.',
      methodology: [
        'Analysed 1,883 EM-DAT climate-related disaster events from 1980 to 2025',
        'Developed two narrative data-storytelling outputs highlighting hazard frequency and trends'
      ],
      metrics: [
        { label: 'Events', value: '1,883' },
        { label: 'Window', value: '1980–2025' },
        { label: 'Source', value: 'EM-DAT' }
      ],
      stack: ['Climate Data', 'Statistical Analysis', 'Data Storytelling'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/africa-climate-disaster-timeline' }
      ]
    },
    {
      id: 'nigeria-climate',
      featured: false,
      title: 'Nigeria’s Climate Reality',
      shortTitle: 'Nigeria Climate Reality',
      category: 'climate-env',
      categoryLabel: 'Climate & Environmental Research',
      status: 'Repo + StoryMap',
      statusTone: 'live',
      location: 'National Scale',
      summary: 'Investigation of temperature trends, rainfall variability, river-flood hazard, and population distribution across Nigeria.',
      highlight: 'Climate trends · ArcGIS StoryMap',
      art: ART.climate,
      fullTitle: 'Nigeria’s Climate Reality',
      question: 'How do national temperature shifts, rainfall variability, and flood hazards intersect with population distribution?',
      overview: 'Visual and statistical environmental analysis communicated through an interactive ArcGIS StoryMap.',
      methodology: [
        'Synthesized temperature, rainfall variability, river-flood hazard, and population layers',
        'Published accessible visual narrative on ArcGIS StoryMaps'
      ],
      metrics: [
        { label: 'Scope', value: 'Nigeria' },
        { label: 'Focus', value: 'Heat & Flood' },
        { label: 'Format', value: 'StoryMap' }
      ],
      stack: ['Environmental Data Science', 'Climate Research', 'Visualisation'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/nigeria-climate-reality' },
        { label: 'ArcGIS StoryMap', url: 'https://arcg.is/1zWSa96' }
      ]
    },
    {
      id: 'where-mothers-wait',
      featured: false,
      title: 'Where Mothers Wait',
      shortTitle: 'Where Mothers Wait',
      category: 'geo-decision',
      categoryLabel: 'Geospatial & Decision Science',
      status: 'Repo + StoryMap',
      statusTone: 'live',
      location: '774 LGAs · Nigeria',
      summary: 'Mapped maternal healthcare access gaps across Nigeria’s 774 Local Government Areas using facility records and administrative boundaries.',
      highlight: '774 LGAs · Public health spatial equity',
      art: ART.health,
      fullTitle: 'Where Mothers Wait — Maternal Healthcare Access Across 774 LGAs',
      question: 'Where are the widest spatial gaps in maternal healthcare facility coverage across Nigeria?',
      overview: 'Public health equity mapping examining local-government facility distribution paired with an interactive StoryMap.',
      methodology: [
        'Joined health facility records against administrative boundaries for all 774 LGAs',
        'Mapped spatial access disparities and communicated findings via ArcGIS StoryMaps'
      ],
      metrics: [
        { label: 'Coverage', value: '774 LGAs' },
        { label: 'Focus', value: 'Maternal Care' },
        { label: 'Format', value: 'StoryMap' }
      ],
      stack: ['Public Health Research', 'Spatial Analysis', 'Health Equity', 'ArcGIS StoryMaps'],
      note: '',
      links: [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/where-mothers-wait' },
        { label: 'ArcGIS StoryMap', url: 'https://arcg.is/1KHqS41' }
      ]
    },
    {
      id: 'geosim-futo',
      featured: false,
      title: 'GeoSim FUTO',
      shortTitle: 'GeoSim FUTO',
      category: 'scientific-research',
      categoryLabel: 'Scientific & Computational Research',
      status: 'Live Viewer',
      statusTone: 'live',
      location: 'FUTO Campus, Owerri',
      summary: 'Terrain interpolation and environmental simulation from 11 field GPS points using IDW, slope analysis, and flood-susceptibility scenarios.',
      highlight: '11 GPS points · IDW · Viewer + StoryMap + Essay',
      art: ART.geosim,
      fullTitle: 'GeoSim FUTO: Rebuilding a University Campus From 11 Elevation Points',
      question: 'What transparent terrain and susceptibility models can be built from minimal field GPS elevation points?',
      overview: 'Computational terrain reconstruction comparing interpolation methods, selecting IDW, and sharing full code, an interactive viewer, StoryMap, and Medium walkthrough.',
      methodology: [
        'Evaluated interpolation methods and applied Inverse Distance Weighting (IDW) over 11 GPS points',
        'Derived slope, terrain, and flood-susceptibility scenarios across campus'
      ],
      metrics: [
        { label: 'Points', value: '11 GPS' },
        { label: 'Method', value: 'IDW' },
        { label: 'Outputs', value: 'Viewer + Story' }
      ],
      stack: ['Python', 'Computational Modelling', 'IDW', 'Environmental Simulation', 'GIS'],
      note: '',
      links: [
        { label: 'Interactive Viewer', url: 'https://code-blize.github.io/geosim-futo' },
        { label: 'ArcGIS StoryMap', url: 'https://arcg.is/1KbqmC3' },
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/geosim-futo' },
        {
          label: 'Medium Article',
          url: 'https://medium.com/@blessingobasiuzoma/i-rebuilt-my-universitys-terrain-from-11-gps-points-here-s-the-entire-pipeline-6c12eb72e449'
        }
      ]
    },
    {
      id: 'aqua-spatial',
      featured: false,
      title: 'Aqua-Spatial Intelligence Platform',
      shortTitle: 'Aqua-Spatial',
      category: 'geo-decision',
      categoryLabel: 'Geospatial & Decision Science',
      status: 'Exploratory ML',
      statusTone: 'progress',
      location: 'Enugu State, Nigeria',
      summary: 'Spatial ML study of water infrastructure planning in Enugu using satellite-derived features, ensemble modelling, and uncertainty analysis.',
      highlight: 'Synthetic water-point data · Exploratory only',
      art: ART.health,
      fullTitle: 'Aqua-Spatial Intelligence Platform — Enugu State',
      question: 'How can environmental satellite covariates and uncertainty-aware ensembles guide exploratory water planning?',
      overview: 'Combines Earth-observation environmental features with ensemble ML and uncertainty estimation for decision-support research.',
      methodology: [
        'Built environmental covariate stacks from satellite-derived features',
        'Applied ensemble modelling with explicit uncertainty analysis across Enugu State'
      ],
      metrics: [
        { label: 'State', value: 'Enugu' },
        { label: 'Models', value: 'Ensembles' },
        { label: 'Data Note', value: 'Synthetic' }
      ],
      stack: ['Environmental Modelling', 'Spatial ML', 'Uncertainty Analysis', 'Decision Support'],
      note: 'Important qualification: the repository identifies the water-point data as synthetic; results are strictly exploratory, not validated ground-truth predictions.',
      links: [{ label: 'GitHub Repository', url: 'https://github.com/Code-blize/aqua-spatial' }]
    }
  ];

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const archiveProjects = PROJECTS.filter((p) => !p.featured);

  const escapeHtml = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const announce = (msg) => {
    const region = document.getElementById('liveRegion');
    if (!region) return;
    region.textContent = '';
    setTimeout(() => {
      region.textContent = msg;
    }, 30);
  };

  /* ---------- Render 3 Bento Spotlight Cards ---------- */
  const spotlightRoot = document.getElementById('spotlightGrid');
  if (spotlightRoot) {
    spotlightRoot.innerHTML = PROJECTS.filter((p) => p.spotlight)
      .map((p) => {
        const directLink = p.links[0];
        return `
          <div class="spotlight-card">
            <div class="spotlight-thumb-wrap">
              <div class="spotlight-thumb">${p.art}</div>
              <span class="spotlight-badge">${escapeHtml(p.status)}</span>
            </div>
            <div class="spotlight-body">
              <h3>${escapeHtml(p.shortTitle)}</h3>
              <p>${escapeHtml(p.summary)}</p>
              <div class="spotlight-links">
                <button type="button" class="inline-link-btn" data-open-project="${escapeHtml(p.id)}">
                  Details &rarr;
                </button>
                ${
                  directLink
                    ? `<a href="${escapeHtml(directLink.url)}" target="_blank" rel="noopener noreferrer">${
                        directLink.label.includes('App') ? 'App' : 'Repo'
                      } &#8599;</a>`
                    : ''
                }
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ---------- Render Dynamic Project Grid (Featured 8 default / All 20 filtered) ---------- */
  const projectGrid = document.getElementById('projectGrid');
  const projectCount = document.getElementById('projectCount');
  const archiveBlock = document.getElementById('archiveBlock');

  function shortLinkLabel(label) {
    return label
      .replace('GitHub Repository', 'GitHub')
      .replace('Live Streamlit App', 'Live App')
      .replace('Interactive Viewer', 'Viewer')
      .replace('ArcGIS StoryMap', 'StoryMap')
      .replace('Medium Article', 'Article');
  }

  function renderProjectGrid(filter = 'featured') {
    if (!projectGrid) return;

    let list;
    if (filter === 'featured') {
      list = featuredProjects;
    } else if (filter === 'all') {
      list = PROJECTS;
    } else {
      list = PROJECTS.filter((p) => p.category === filter);
    }

    projectGrid.innerHTML = list
      .map(
        (p) => `
        <article class="proj-card" data-category="${escapeHtml(p.category)}">
          <div class="proj-media">
            ${p.art}
            <span class="status-badge status-badge--${escapeHtml(p.statusTone)}">${escapeHtml(p.status)}</span>
          </div>
          <div class="proj-body">
            <p class="proj-meta">${escapeHtml(p.categoryLabel)} &middot; ${escapeHtml(p.location)}</p>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="proj-summary">${escapeHtml(p.summary)}</p>
            <p class="proj-highlight">${escapeHtml(p.highlight)}</p>
            <div class="proj-tags">
              ${p.stack
                .slice(0, 4)
                .map((t) => `<span>${escapeHtml(t)}</span>`)
                .join('')}
            </div>
            <div class="proj-footer">
              <button type="button" class="pill-btn proj-detail-btn" data-open-project="${escapeHtml(p.id)}">
                Inspect Details &rarr;
              </button>
              <div class="proj-ext-links">
                ${p.links
                  .slice(0, 2)
                  .map(
                    (l) =>
                      `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                        shortLinkLabel(l.label)
                      )} &#8599;</a>`
                  )
                  .join('')}
                ${!p.links.length ? `<span class="private-note">Private repo</span>` : ''}
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    if (archiveBlock) {
      archiveBlock.hidden = filter !== 'featured';
    }

    if (projectCount) {
      projectCount.textContent =
        filter === 'featured'
          ? `Showing ${featuredProjects.length} featured projects (${archiveProjects.length} more in archive below)`
          : `Showing ${list.length} of ${PROJECTS.length} documented projects`;
    }
  }

  /* ---------- Render Complete Archive Table (12 additional projects) ---------- */
  const archiveBody = document.getElementById('archiveTableBody');
  if (archiveBody) {
    archiveBody.innerHTML = archiveProjects
      .map((p) => {
        const linksHtml = p.links
          .slice(0, 2)
          .map(
            (l) =>
              `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                shortLinkLabel(l.label)
              )} &#8599;</a>`
          )
          .join(' &middot; ');

        return `
          <tr>
            <td>
              <strong>${escapeHtml(p.title)}</strong>
              <div class="archive-sub">${escapeHtml(p.status)} &middot; ${escapeHtml(p.categoryLabel)}</div>
            </td>
            <td>${escapeHtml(p.summary)}</td>
            <td class="archive-links-cell">
              <button type="button" class="inline-link-btn" data-open-project="${escapeHtml(p.id)}">Details</button>
              ${linksHtml ? ` &middot; ${linksHtml}` : ''}
            </td>
          </tr>
        `;
      })
      .join('');
  }

  renderProjectGrid('featured');

  const filterButtons = document.querySelectorAll('[data-project-filter]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-project-filter') || 'featured';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderProjectGrid(targetFilter);
    });
  });

  /* ---------- Accessible Project Methodology Modal ---------- */
  const modalBackdrop = document.getElementById('projectModalBackdrop');
  const modalContent = document.getElementById('projectModalBody');
  const modalCloseBtn = document.getElementById('projectModalClose');
  let lastTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p || !modalBackdrop || !modalContent) return;
    lastTrigger = triggerEl || document.activeElement;

    modalContent.innerHTML = `
      <div class="modal-head">
        <div class="modal-badges">
          <span class="status-badge status-badge--${escapeHtml(p.statusTone)}">${escapeHtml(p.status)}</span>
          <span class="modal-cat">${escapeHtml(p.categoryLabel)} &middot; ${escapeHtml(p.location)}</span>
        </div>
        <h3 id="projectModalTitle">${escapeHtml(p.fullTitle)}</h3>
        <p class="modal-question">${escapeHtml(p.question)}</p>
      </div>

      <div class="modal-metrics">
        ${p.metrics
          .map(
            (m) => `
          <div class="modal-metric">
            <strong>${escapeHtml(m.value)}</strong>
            <span>${escapeHtml(m.label)}</span>
          </div>`
          )
          .join('')}
      </div>

      <div class="modal-section">
        <h4>Overview</h4>
        <p>${escapeHtml(p.overview)}</p>
      </div>

      <div class="modal-section">
        <h4>Methodology &amp; Key Work</h4>
        <ul>
          ${p.methodology.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4>Tools &amp; Stack</h4>
        <div class="proj-tags">
          ${p.stack.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>

      ${p.note ? `<p class="modal-note">${escapeHtml(p.note)}</p>` : ''}

      <div class="modal-actions">
        ${
          p.links.length
            ? p.links
                .map(
                  (l, idx) =>
                    `<a class="${idx === 0 ? 'btn-primary' : 'btn-secondary'}" href="${escapeHtml(
                      l.url
                    )}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} &#8599;</a>`
                )
                .join('')
            : `<a class="btn-secondary" href="${CONTACT.github}" target="_blank" rel="noopener noreferrer">Browse GitHub Profile &#8599;</a>`
        }
      </div>
    `;

    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) openProjectModal(trigger.getAttribute('data-open-project'), trigger);
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  /* ---------- Copy Helpers (ORCID + Email) ---------- */
  const copyText = async (text, button, doneLabel) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    }
    const prev = button.textContent;
    button.textContent = doneLabel;
    announce(`${text} copied to clipboard`);
    setTimeout(() => {
      button.textContent = prev;
    }, 2000);
  };

  document.querySelectorAll('[data-copy-orcid]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(CONTACT.orcidId, btn, 'Copied!'));
  });
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(CONTACT.email, btn, 'Copied!'));
  });

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
