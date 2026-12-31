/* =========================================================
   Obasi-Uzoma Blessing — Portfolio Data & Interactions
   - Update SITE_CONFIG below when you want to activate email
     or additional repository / StoryMaps links.
   - Powers: project filters, methodology modal, ORCID & email
     copy actions, and footer year.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Easy-Edit Links (blank links stay hidden) ---------- */
  const SITE_CONFIG = {
    email: '', // e.g. 'hello@yourdomain.com'
    storyMapsProfile: '', // e.g. 'https://storymaps.arcgis.com/...'
    ndhsRepo: '', // e.g. 'https://github.com/Code-blize/...'
    floodWatchRepo: '', // e.g. 'https://github.com/Code-blize/...'
    mamaAlertRepo: '', // e.g. 'https://github.com/Code-blize/...'
    aquaSpatialRepo: '', // e.g. 'https://github.com/Code-blize/...'
    retailRepo: '' // e.g. 'https://github.com/Code-blize/...'
  };

  /* ---------- Verified Core Profile Links ---------- */
  const CORE_LINKS = {
    github: 'https://github.com/Code-blize',
    linkedin: 'https://www.linkedin.com/in/blessingobasiuzoma',
    medium: 'https://medium.com/@blessingobasiuzoma',
    substack: 'https://substack.com/@blessingobasiuzoma',
    orcid: 'https://orcid.org/0009-0007-6011-4236',
    orcidId: '0009-0007-6011-4236'
  };

  /* ---------- Inline Editorial SVG Artwork ---------- */
  const ART = {
    fl: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#edf2ee" />
        <g stroke="#4f745e" stroke-width="1.6" stroke-dasharray="4 4" fill="none" opacity="0.65">
          <line x1="160" y1="92" x2="78" y2="52" />
          <line x1="160" y1="92" x2="244" y2="50" />
          <line x1="160" y1="92" x2="64" y2="128" />
          <line x1="160" y1="92" x2="254" y2="128" />
          <line x1="160" y1="92" x2="120" y2="154" />
          <line x1="160" y1="92" x2="208" y2="156" />
        </g>
        <circle cx="160" cy="92" r="28" stroke="#1f4d3a" stroke-opacity="0.18" stroke-width="2" fill="none" />
        <circle cx="160" cy="92" r="18" fill="#1f4d3a" />
        <circle cx="160" cy="92" r="5" fill="#f7f9f4" />
        <circle cx="78" cy="52" r="11" fill="#6f967d" />
        <circle cx="244" cy="50" r="11" fill="#cf8f6b" />
        <circle cx="64" cy="128" r="11" fill="#8fb092" />
        <circle cx="254" cy="128" r="11" fill="#5b846f" />
        <circle cx="120" cy="154" r="9.5" fill="#c78062" />
        <circle cx="208" cy="156" r="9.5" fill="#84a38d" />
        <text x="160" y="24" text-anchor="middle" fill="#466052" font-size="10" font-family="DM Sans, sans-serif" font-weight="600">6 GEOPOLITICAL-ZONE CLIENTS</text>
      </svg>`,
    flood: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#ebf1f2" />
        <path d="M0 116 C64 84, 118 136, 186 96 C234 68, 274 88, 320 68 L320 190 L0 190 Z" fill="#558ea3" fill-opacity="0.22" />
        <path d="M0 138 C72 108, 134 152, 214 114 C258 92, 288 106, 320 96 L320 190 L0 190 Z" fill="#2b647a" fill-opacity="0.28" />
        <g stroke="#1f4d3a" stroke-opacity="0.3" stroke-width="1.2">
          <polygon points="104,64 126,51 148,64 148,89 126,102 104,89" fill="#4c8ca3" fill-opacity="0.38" />
          <polygon points="148,64 170,51 192,64 192,89 170,102 148,89" fill="#81b5c7" fill-opacity="0.4" />
          <polygon points="126,102 148,89 170,102 170,127 148,140 126,127" fill="#d4835b" fill-opacity="0.54" />
          <polygon points="170,102 192,89 214,102 214,127 192,140 170,127" fill="#639db2" fill-opacity="0.36" />
        </g>
        <g stroke="#3c7c94" stroke-width="1.7" stroke-linecap="round" opacity="0.55">
          <line x1="48" y1="28" x2="42" y2="46" />
          <line x1="88" y1="20" x2="82" y2="38" />
          <line x1="226" y1="24" x2="220" y2="42" />
          <line x1="266" y1="34" x2="260" y2="52" />
        </g>
        <text x="160" y="172" text-anchor="middle" fill="#2f5260" font-size="10" font-family="DM Sans, sans-serif" font-weight="600">LOKOJA &middot; 72-HOUR WARD HORIZON</text>
      </svg>`,
    health: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#e9f1e7" />
        <g stroke="#295943" stroke-opacity="0.24" stroke-width="1.2">
          <polygon points="94,48 118,34 142,48 142,76 118,90 94,76" fill="#8ab896" fill-opacity="0.52" />
          <polygon points="142,48 166,34 190,48 190,76 166,90 142,76" fill="#3a7254" fill-opacity="0.64" />
          <polygon points="190,48 214,34 238,48 238,76 214,90 190,76" fill="#c6dec2" fill-opacity="0.6" />
          <polygon points="70,90 94,76 118,90 118,118 94,132 70,118" fill="#d7e6d0" fill-opacity="0.66" />
          <polygon points="118,90 142,76 166,90 166,118 142,132 118,118" fill="#1f4d3a" fill-opacity="0.74" />
          <polygon points="166,90 190,76 214,90 214,118 190,132 166,118" fill="#639a74" fill-opacity="0.6" />
          <polygon points="214,90 238,76 262,90 262,118 238,132 214,118" fill="#e2cbb5" fill-opacity="0.72" />
          <polygon points="94,132 118,118 142,132 142,160 118,174 94,160" fill="#9bc2a1" fill-opacity="0.52" />
          <polygon points="142,132 166,118 190,132 190,160 166,174 142,160" fill="#d59472" fill-opacity="0.62" />
          <polygon points="190,132 214,118 238,132 238,160 214,174 190,160" fill="#e6d6c3" fill-opacity="0.68" />
        </g>
        <circle cx="142" cy="104" r="5.5" fill="#fffdf8" stroke="#1f4d3a" stroke-width="2.2" />
        <circle cx="166" cy="146" r="5" fill="#fffdf8" stroke="#b96444" stroke-width="2" />
        <circle cx="214" cy="62" r="4.5" fill="#fffdf8" stroke="#1f4d3a" stroke-width="2" />
      </svg>`,
    mama: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#f6eff0" />
        <path d="M56 126 C106 106, 134 62, 198 66 C234 68, 250 100, 268 122" stroke="#89a894" stroke-width="2.5" stroke-dasharray="6 5" fill="none" />
        <circle cx="72" cy="122" r="14" fill="#d98c92" fill-opacity="0.24" stroke="#b6646b" stroke-width="1.8" />
        <circle cx="72" cy="122" r="5" fill="#b6646b" />
        <circle cx="198" cy="66" r="16" fill="#1f4d3a" fill-opacity="0.16" stroke="#1f4d3a" stroke-width="1.8" />
        <path d="M198 59v14M191 66h14" stroke="#1f4d3a" stroke-width="2.6" stroke-linecap="round" />
        <rect x="116" y="138" width="88" height="26" rx="13" fill="#fff" stroke="#d98c92" stroke-opacity="0.5" />
        <text x="160" y="155" text-anchor="middle" fill="#6b3e42" font-size="10" font-family="DM Sans, sans-serif" font-weight="600">TRIAGE &rarr; ROUTE</text>
      </svg>`,
    aqua: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#ebf3f4" />
        <ellipse cx="160" cy="96" rx="112" ry="62" stroke="#4f8fa6" stroke-opacity="0.2" stroke-width="1.4" fill="#82b8c9" fill-opacity="0.08" />
        <ellipse cx="160" cy="96" rx="78" ry="42" stroke="#4f8fa6" stroke-opacity="0.34" stroke-width="1.4" fill="#82b8c9" fill-opacity="0.12" />
        <ellipse cx="160" cy="96" rx="44" ry="24" stroke="#2c6f87" stroke-opacity="0.46" stroke-width="1.4" fill="#4f8fa6" fill-opacity="0.2" />
        <path d="M160 68 C148 86, 146 94, 146 101 A14 14 0 0 0 174 101 C174 94, 172 86, 160 68 Z" fill="#2c6f87" />
        <circle cx="94" cy="70" r="4" fill="#4f8fa6" />
        <circle cx="228" cy="122" r="4" fill="#4f8fa6" />
      </svg>`,
    uhi: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <defs>
          <radialGradient id="uhiHot" cx="56%" cy="48%" r="48%">
            <stop offset="0%" stop-color="#cb6948" stop-opacity="0.72" />
            <stop offset="48%" stop-color="#e3a877" stop-opacity="0.42" />
            <stop offset="100%" stop-color="#87b290" stop-opacity="0.22" />
          </radialGradient>
        </defs>
        <rect width="320" height="190" fill="#eef3ea" />
        <rect width="320" height="190" fill="url(#uhiHot)" />
        <path d="M0 132 C76 112, 130 144, 196 108 C240 84, 278 98, 320 78" stroke="#1f4d3a" stroke-opacity="0.28" stroke-width="1.3" fill="none" />
        <path d="M0 64 C68 88, 124 44, 194 72 C240 90, 276 62, 320 52" stroke="#1f4d3a" stroke-opacity="0.22" stroke-width="1.3" fill="none" />
        <circle cx="179" cy="91" r="24" stroke="#8a3d24" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="3 3" fill="none" />
        <text x="160" y="168" text-anchor="middle" fill="#4e382e" font-size="10" font-family="DM Sans, sans-serif" font-weight="600">LANDSAT LST &middot; NDVI &middot; LAGOS</text>
      </svg>`,
    geosim: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#f0f4ec" />
        <path d="M-10 132 C46 92, 92 146, 154 96 C206 54, 250 86, 330 48" stroke="#6f8f77" stroke-opacity="0.58" stroke-width="1.6" fill="none" />
        <path d="M-10 106 C50 66, 98 118, 160 68 C210 28, 258 60, 330 22" stroke="#1f4d3a" stroke-opacity="0.4" stroke-width="1.4" fill="none" />
        <path d="M-10 156 C56 122, 108 166, 168 122 C220 84, 264 114, 330 82" stroke="#99b39d" stroke-opacity="0.54" stroke-width="1.4" fill="none" />
        <g fill="#1f4d3a">
          <circle cx="64" cy="116" r="3.2" /><circle cx="102" cy="92" r="3.2" />
          <circle cx="144" cy="108" r="3.2" /><circle cx="176" cy="74" r="3.2" />
          <circle cx="212" cy="60" r="3.2" /><circle cx="246" cy="88" r="3.2" />
        </g>
        <text x="160" y="172" text-anchor="middle" fill="#2e4d3a" font-size="10" font-family="DM Sans, sans-serif" font-weight="600">11 GPS POINTS &rarr; IDW TERRAIN</text>
      </svg>`,
    retail: `
      <svg viewBox="0 0 320 190" aria-hidden="true">
        <rect width="320" height="190" fill="#f3f2ed" />
        <g stroke="#d2d8d0" stroke-width="1">
          <line x1="36" y1="54" x2="286" y2="54" />
          <line x1="36" y1="94" x2="286" y2="94" />
          <line x1="36" y1="134" x2="286" y2="134" />
        </g>
        <g fill="#8ab096" fill-opacity="0.5">
          <rect x="48" y="114" width="22" height="40" rx="4" />
          <rect x="88" y="96" width="22" height="58" rx="4" />
          <rect x="128" y="106" width="22" height="48" rx="4" />
          <rect x="168" y="78" width="22" height="76" rx="4" />
          <rect x="208" y="88" width="22" height="66" rx="4" />
          <rect x="248" y="60" width="22" height="94" rx="4" />
        </g>
        <polyline points="59,106 99,88 139,98 179,68 219,78 259,48" fill="none" stroke="#1f4d3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="259" cy="48" r="4.5" fill="#d0835e" stroke="#fff" stroke-width="1.5" />
      </svg>`
  };

  /* ---------- Full Featured Project Catalog ---------- */
  const PROJECTS = [
    {
      id: 'ndhs-fl',
      title: 'Federated Learning Across Nigeria’s Six Geopolitical Zones',
      shortTitle: 'NDHS-FL Federated Learning',
      category: 'ai-ml',
      categoryLabel: 'AI & ML Research',
      status: 'Manuscript (Unpublished)',
      statusTone: 'research',
      location: 'Nigeria · 2018 NDHS',
      summary:
        'Empirical comparison of FedAvg and FedProx under geographic non-IID heterogeneity across six simulated regional clients.',
      highlight: '21,442 observations · 40 confirmatory runs',
      art: ART.fl,
      fullTitle:
        'Federated Learning Under Geographic Structural Heterogeneity: Comparative Study of FedAvg and FedProx Across Nigeria’s Six Geopolitical Zones',
      question:
        'How does geographical and structural heterogeneity across Nigeria’s six geopolitical zones affect federated learning performance, and which aggregation strategy is more robust?',
      overview:
        'An empirical federated learning study using licensed 2018 Nigeria Demographic and Health Survey (NDHS) data to predict place of delivery across six regional clients. All row-level and restricted survey files are excluded from public repositories.',
      methodology: [
        '21,442 final analytical observations partitioned across six simulated geopolitical-zone clients',
        'Stratified group-based data partitioning reflecting natural regional distribution shifts',
        'PyTorch and Flower implementation comparing FedAvg and FedProx across multiple random seeds',
        '40 confirmatory experimental runs with regional performance and subgroup fairness evaluation'
      ],
      metrics: [
        { label: 'Sample', value: '21,442' },
        { label: 'Clients', value: '6 Zones' },
        { label: 'Runs', value: '40' }
      ],
      stack: ['Python', 'PyTorch', 'Flower', 'FedAvg', 'FedProx', 'Statistical Evaluation'],
      note: 'Status: Unpublished manuscript in preparation — not yet a peer-reviewed publication.',
      links: () => (SITE_CONFIG.ndhsRepo ? [{ label: 'GitHub Repository', url: SITE_CONFIG.ndhsRepo }] : [])
    },
    {
      id: 'nigeria-floodwatch',
      title: 'NigeriaFloodWatch',
      shortTitle: 'NigeriaFloodWatch',
      category: 'geospatial',
      categoryLabel: 'Geospatial & Climate',
      status: 'In Development',
      statusTone: 'progress',
      location: 'Lokoja, Kogi State',
      summary:
        'Multi-source geospatial flood intelligence integrating SAR imagery, rainfall, river discharge, and terrain data for a 72-hour ward-level horizon.',
      highlight: '320,626 grid cells · 26 source groups',
      art: ART.flood,
      fullTitle: 'NigeriaFloodWatch — Geospatial Flood Intelligence and Risk Prediction',
      question:
        'Can satellite radar, hydrology, rainfall, and terrain evidence be fused reproducibly to estimate ward-level flood risk over a 72-hour horizon?',
      overview:
        'An independent geospatial research project investigating flood risk in Lokoja, Kogi State through multi-modal Earth observation, hydrological time-series alignment, and strict spatial/temporal data-quality validation.',
      methodology: [
        'Investigated 26 flood-related source groups including Sentinel-1 SAR, CHIRPS, GloFAS, SRTM, HydroBASINS, OSM, and Copernicus EMS',
        'Built a feature snapshot covering 320,626 spatial grid cells',
        'Engineered seven terrain-derived features alongside rainfall and river-discharge investigations',
        'Implemented temporal integrity checks and reproducible data-quality validation workflows'
      ],
      metrics: [
        { label: 'Grid Cells', value: '320,626' },
        { label: 'Source Groups', value: '26' },
        { label: 'Terrain Features', value: '7' }
      ],
      stack: ['Python', 'Sentinel-1 SAR', 'CHIRPS', 'GloFAS', 'SRTM', 'HydroBASINS', 'GeoPandas', 'QGIS'],
      note: 'Status: Active independent research project; 72-hour ward forecasting is the broader project objective.',
      links: () =>
        SITE_CONFIG.floodWatchRepo ? [{ label: 'GitHub Repository', url: SITE_CONFIG.floodWatchRepo }] : []
    },
    {
      id: 'urban-health-audit',
      title: 'Urban Healthcare Accessibility & Infrastructure Audit',
      shortTitle: 'Urban Healthcare Audit',
      category: 'geospatial',
      categoryLabel: 'Geospatial & Optimization',
      status: 'Live App',
      statusTone: 'live',
      location: 'Lagos State, Nigeria',
      summary:
        'H3 tessellation, OpenStreetMap road friction, and MCLP location-allocation modeling measuring real healthcare drive-time gaps in Lagos.',
      highlight: '13.22M residents · 92.4% straight-line overstatement',
      art: ART.health,
      fullTitle: 'Urban Infrastructure and Service Accessibility Gap Audit — Lagos State',
      question:
        'How severely do Euclidean distance approximations misstate real healthcare accessibility, and where would three additional facilities help most?',
      overview:
        'An end-to-end geospatial data science and spatial optimization study modeling drive-time access across Lagos using road-network friction instead of straight-line radii.',
      methodology: [
        'Modeled 13.22 million residents across 4,075 H3 spatial hexagons',
        'Integrated 2,887 deduplicated healthcare facilities and 370,466 directed OpenStreetMap road edges',
        'Quantified travel-time gaps against straight-line baselines using network-based accessibility modeling',
        'Applied Maximal Covering Location Problem (MCLP) optimization for a three-facility scenario (Apapa, Ibeju-Lekki, Kosofe)'
      ],
      metrics: [
        { label: 'Residents', value: '13.22M' },
        { label: 'H3 Hexes', value: '4,075' },
        { label: 'Road Edges', value: '370,466' }
      ],
      stack: ['Python', 'H3', 'OSMnx', 'GeoPandas', 'MCLP Optimization', 'Streamlit'],
      note:
        'Key modelled findings: straight-line estimates overstated reachable area by 92.4%; ~210,131 residents were beyond a 15-minute drive; the 3-facility scenario reduces the underserved population by ~15,905 residents.',
      links: () => [
        { label: 'Live Streamlit App', url: 'https://urban-service-access-audit.streamlit.app' },
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/urban-service-access-audit' }
      ]
    },
    {
      id: 'mama-alert',
      title: 'MamaAlert',
      shortTitle: 'MamaAlert',
      category: 'ai-ml',
      categoryLabel: 'Applied AI & Health',
      status: 'Prototype',
      statusTone: 'progress',
      location: 'Nigeria · Health Tech',
      summary:
        'Developing decision-support concept combining plain-language maternal danger-sign triage, risk modeling, and nearby facility routing.',
      highlight: 'Symptom triage · ML layer · Facility routing',
      art: ART.mama,
      fullTitle: 'MamaAlert — AI-Powered Maternal Danger Triage and Geospatial Facility Routing',
      question:
        'How can accessible language triage, ML risk categorization, and geospatial routing work together to shorten delays in identifying maternal danger signs?',
      overview:
        'An independent applied AI and geospatial concept exploring maternal healthcare navigation in Nigeria across three integrated layers: danger-sign triage, risk prediction, and facility routing.',
      methodology: [
        'Plain-language maternal danger-sign classification and risk categorization workflow',
        'Machine learning risk prediction layer built with Scikit-learn',
        'Geospatial facility mapping and location-based routing via GeoPandas and Folium',
        'Interactive web interface prototype using Streamlit'
      ],
      metrics: [
        { label: 'Components', value: '3 Layers' },
        { label: 'Interface', value: 'Streamlit' },
        { label: 'Stage', value: 'Prototype' }
      ],
      stack: ['Python', 'Streamlit', 'Scikit-learn', 'GeoPandas', 'Folium'],
      note: 'Important: Presented strictly as a developing decision-support project — not a clinically validated diagnostic system.',
      links: () => (SITE_CONFIG.mamaAlertRepo ? [{ label: 'GitHub Repository', url: SITE_CONFIG.mamaAlertRepo }] : [])
    },
    {
      id: 'aquaspatial',
      title: 'AquaSpatial',
      shortTitle: 'AquaSpatial',
      category: 'geospatial',
      categoryLabel: 'Geospatial & Water',
      status: 'Applied GIS',
      statusTone: 'done',
      location: 'Infrastructure Planning',
      summary:
        'GIS-driven analytical workflow identifying underserved zones and evaluating borehole feasibility through IDW interpolation and terrain suitability.',
      highlight: 'IDW interpolation · Suitability mapping',
      art: ART.aqua,
      fullTitle: 'AquaSpatial — Geospatial Water Infrastructure Planning',
      question:
        'Where are underserved water-access pockets located, and which candidate sites best satisfy terrain and geospatial feasibility criteria?',
      overview:
        'An applied spatial analytics project applying interpolation, terrain analysis, and suitability scoring to inform water infrastructure and borehole location planning.',
      methodology: [
        'Inverse Distance Weighting (IDW) spatial interpolation over sample observations',
        'Terrain analysis and multi-factor geospatial suitability assessment',
        'Borehole location feasibility screening and underserved-zone identification',
        'Interactive exploration delivered via Python and Streamlit'
      ],
      metrics: [
        { label: 'Method', value: 'IDW' },
        { label: 'Focus', value: 'Water Access' },
        { label: 'Tooling', value: 'Streamlit' }
      ],
      stack: ['Python', 'Streamlit', 'GIS', 'IDW Interpolation', 'Spatial Analytics'],
      note: '',
      links: () =>
        SITE_CONFIG.aquaSpatialRepo ? [{ label: 'GitHub Repository', url: SITE_CONFIG.aquaSpatialRepo }] : []
    },
    {
      id: 'lagos-uhi',
      title: 'Urban Heat Island Analysis — Lagos',
      shortTitle: 'Lagos Urban Heat Island',
      category: 'geospatial',
      categoryLabel: 'Earth Observation',
      status: 'GitHub Repo',
      statusTone: 'done',
      location: 'Lagos, Nigeria',
      summary:
        'Exploratory Earth observation study tracking relationships between urban expansion, vegetation loss, and rising surface temperatures using Landsat imagery.',
      highlight: 'Google Earth Engine · Landsat · NDVI & LST',
      art: ART.uhi,
      fullTitle: 'Urban Heat Island Effect: Urban Growth, Vegetation and Surface Temperature in Lagos',
      question:
        'How do vegetation change and urban expansion correlate with surface-temperature intensification across Lagos over time?',
      overview:
        'An exploratory geospatial research and visual storytelling workflow built on Google Earth Engine and Landsat imagery to communicate urban thermal patterns clearly.',
      methodology: [
        'Cloud-masked Landsat imagery retrieval in Google Earth Engine',
        'Surface temperature (LST) and vegetation index (NDVI) derivation',
        'Temporal comparison across study years and regional summary statistics',
        'GeoTIFF export and narrative documentation designed for visual storytelling'
      ],
      metrics: [
        { label: 'Platform', value: 'GEE' },
        { label: 'Imagery', value: 'Landsat' },
        { label: 'City', value: 'Lagos' }
      ],
      stack: ['Google Earth Engine', 'JavaScript', 'Landsat', 'NDVI', 'Remote Sensing'],
      note: '',
      links: () => [
        { label: 'GitHub Repository', url: 'https://github.com/Code-blize/lagos-urban-heat-island-analysis' }
      ]
    },
    {
      id: 'geosim-futo',
      title: 'GeoSim FUTO — Terrain From 11 GPS Points',
      shortTitle: 'GeoSim FUTO',
      category: 'geospatial',
      categoryLabel: 'Terrain & Physics',
      status: 'Live Viewer',
      statusTone: 'live',
      location: 'FUTO Campus, Owerri',
      summary:
        'Physics-grounded Inverse Distance Weighting (IDW) reconstruction of campus terrain supporting flood, erosion, and expansion-pressure models.',
      highlight: 'Live viewer · StoryMap · Medium essay',
      art: ART.geosim,
      fullTitle: 'GeoSim FUTO — Terrain Reconstruction and Environmental Modelling From 11 GPS Points',
      question:
        'What reproducible environmental risk models can be derived transparently from minimal field GPS elevation data?',
      overview:
        'Built from 11 field GPS elevation readings on the Federal University of Technology, Owerri campus, reframing spatial interpolation through Physics-informed weighted distance modeling.',
      methodology: [
        'Compared interpolation strategies via leave-one-out cross-validation before selecting IDW',
        'Generated four derived surface models: flood susceptibility, erosion susceptibility, urban expansion pressure, and inundation scenarios',
        'Published an interactive browser terrain viewer alongside an ArcGIS StoryMap and full pipeline walkthrough'
      ],
      metrics: [
        { label: 'Field Points', value: '11 GPS' },
        { label: 'Method', value: 'IDW' },
        { label: 'Models', value: '4 Layers' }
      ],
      stack: ['Python', 'Pandas', 'SciPy', 'IDW', 'GIS', 'Google Colab'],
      note: '',
      links: () => [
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
      id: 'retail-insights',
      title: 'Retail Insights & Revenue Prediction',
      shortTitle: 'Retail Insights',
      category: 'analytics',
      categoryLabel: 'Data Science & BI',
      status: 'Completed',
      statusTone: 'done',
      location: 'End-to-End Analytics',
      summary:
        'Messy retail data cleaning, feature engineering, predictive revenue modeling, and interactive Power BI reporting.',
      highlight: 'Python · Scikit-learn · Power BI',
      art: ART.retail,
      fullTitle: 'Retail Insights and Revenue Prediction Pipeline',
      question:
        'How can noisy transaction records be cleaned into dependable revenue forecasts and executive-ready business intelligence?',
      overview:
        'An end-to-end data science workflow turning messy retail datasets into structured features, regression forecasts, and interactive business reporting.',
      methodology: [
        'Data cleaning, anomaly handling, and schema standardization in Python and Pandas',
        'Feature engineering and supervised revenue forecasting with Scikit-learn',
        'Interactive KPI dashboarding in Power BI with Git-tracked analytical scripts'
      ],
      metrics: [
        { label: 'Modeling', value: 'Scikit-learn' },
        { label: 'BI Layer', value: 'Power BI' },
        { label: 'Workflow', value: 'End-to-End' }
      ],
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Power BI', 'Git'],
      note: '',
      links: () => (SITE_CONFIG.retailRepo ? [{ label: 'GitHub Repository', url: SITE_CONFIG.retailRepo }] : [])
    }
  ];

  /* ---------- Render Helpers ---------- */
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

  /* ---------- Render Featured 3 Spotlight Cards (Bento) ---------- */
  const spotlightRoot = document.getElementById('spotlightGrid');
  if (spotlightRoot) {
    const featuredIds = ['ndhs-fl', 'nigeria-floodwatch', 'urban-health-audit'];
    spotlightRoot.innerHTML = featuredIds
      .map((id) => {
        const p = PROJECTS.find((item) => item.id === id);
        if (!p) return '';
        const directLinks = p.links().slice(0, 1);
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
                ${directLinks
                  .map(
                    (l) =>
                      `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${
                        l.label.includes('App') ? 'App' : 'Repo'
                      } &#8599;</a>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ---------- Render Full Filterable Project Grid ---------- */
  const projectGrid = document.getElementById('projectGrid');
  const projectCount = document.getElementById('projectCount');

  function renderProjects(filter = 'all') {
    if (!projectGrid) return;
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    projectGrid.innerHTML = list
      .map((p) => {
        const directLinks = p.links().slice(0, 2);
        return `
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
                  Inspect Methodology &rarr;
                </button>
                <div class="proj-ext-links">
                  ${directLinks
                    .map(
                      (l) =>
                        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                          l.label
                            .replace('GitHub Repository', 'GitHub')
                            .replace('Live Streamlit App', 'Live App')
                            .replace('Interactive Viewer', 'Viewer')
                            .replace('ArcGIS StoryMap', 'StoryMap')
                            .replace('Medium Article', 'Article')
                        )} &#8599;</a>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (projectCount) {
      projectCount.textContent = `Showing ${list.length} of ${PROJECTS.length} selected projects`;
    }
  }

  renderProjects('all');

  const filterButtons = document.querySelectorAll('[data-project-filter]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-project-filter') || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderProjects(targetFilter);
    });
  });

  /* ---------- Accessible Project Detail Modal ---------- */
  const modalBackdrop = document.getElementById('projectModalBackdrop');
  const modalContent = document.getElementById('projectModalBody');
  const modalCloseBtn = document.getElementById('projectModalClose');
  let lastTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p || !modalBackdrop || !modalContent) return;
    lastTrigger = triggerEl || document.activeElement;

    const links = p.links();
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
        <h4>Methodology &amp; Technical Work</h4>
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
          links.length
            ? links
                .map(
                  (l, idx) =>
                    `<a class="${idx === 0 ? 'btn-primary' : 'btn-secondary'}" href="${escapeHtml(
                      l.url
                    )}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} &#8599;</a>`
                )
                .join('')
            : `<a class="btn-secondary" href="${CORE_LINKS.github}" target="_blank" rel="noopener noreferrer">Browse GitHub Profile &#8599;</a>`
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
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      openProjectModal(trigger.getAttribute('data-open-project'), trigger);
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  /* ---------- Copy Helpers (ORCID + Optional Email) ---------- */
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
    btn.addEventListener('click', () => copyText(CORE_LINKS.orcidId, btn, 'Copied!'));
  });

  /* ---------- Optional Config Links (Email & StoryMaps) ---------- */
  const emailSlot = document.getElementById('contactEmailSlot');
  if (emailSlot && SITE_CONFIG.email) {
    emailSlot.hidden = false;
    const mailAnchor = emailSlot.querySelector('a');
    if (mailAnchor) {
      mailAnchor.href = `mailto:${SITE_CONFIG.email}`;
      mailAnchor.textContent = SITE_CONFIG.email;
    }
    const copyEmailBtn = emailSlot.querySelector('[data-copy-email]');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => copyText(SITE_CONFIG.email, copyEmailBtn, 'Copied!'));
    }
  }

  const storyMapsSlot = document.getElementById('contactStoryMapsSlot');
  if (storyMapsSlot && SITE_CONFIG.storyMapsProfile) {
    storyMapsSlot.hidden = false;
    const smAnchor = storyMapsSlot.querySelector('a');
    if (smAnchor) smAnchor.href = SITE_CONFIG.storyMapsProfile;
  }

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
