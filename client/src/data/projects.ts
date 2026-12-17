export interface ProjectStory {
  id: string;
  number: string;
  slug: string;
  title: string;
  cardHeadline: string;
  tagline: string;
  category: string;
  group: 'engineering' | 'experiment';
  year: string;
  status: string;
  technologies: string[];
  posterImage: string;
  visualType: 'pcb' | 'fhir' | 'tourezy' | 'roadintel' | 'agrimarket' | 'civix';
  summary: string;
  problem: string;
  motivation: string;
  architecture: string;
  technicalDecisions: string[];
  myContribution: string;
  challenges: string;
  results: string;
  githubUrl: string | null;
  githubNote: string;
  demoUrl: string | null;
  demoNote: string;
}

export const projectStories: ProjectStory[] = [
  {
    id: 'optiinspect-ai',
    number: '01',
    slug: 'optiinspect-ai',
    title: 'OptiInspect AI',
    cardHeadline: 'AI-powered PCB defect inspection with YOLO11 & live telemetry',
    tagline: 'Dataset-adaptive visual inspection for manufacturing PCB lines.',
    category: 'Computer Vision / AI',
    group: 'engineering',
    year: '2026',
    status: 'Project Showcase (MVP)',
    technologies: ['Python', 'YOLO11', 'React', 'FastAPI'],
    posterImage: '/posters/optiinspect.jpg',
    visualType: 'pcb',
    summary: 'An AI-powered PCB defect inspection framework designed to identify and analyze manufacturing defects.',
    problem:
      'Industrial Surface-Mount Technology (SMT) and packaging lines struggle with subtle visual anomalies such as solder bridges, missing components, and surface scratches. Static rule thresholds fail across varying lighting and product batches.',
    motivation:
      'Built to replace brittle mock quality dashboards with a database-backed optical inspection pipeline that preserves every detection bounding box, confidence score, and audit event honestly.',
    architecture:
      'A React + TypeScript operator interface communicates over REST endpoints and live WebSockets with a Python inspection server running YOLO11 / PatchCore inference and SQLAlchemy ORM persistence.',
    technicalDecisions: [
      'Segregated simulated batch runs from genuine optical records via explicit database flags (is_simulated)',
      'Decoupled image storage paths from relational audit rows to keep SQLite queries fast',
      'Implemented a 5-stage pipeline telemetry model marking unattached hardware actuators truthfully as SIMULATED',
    ],
    myContribution:
      'Designed and built the React dashboard, real-time WebSocket stream views, Pareto defect breakdown charts, CSV export controls, and hackathon integration under Team Innoventures.',
    challenges:
      'Synchronizing real-time WebSocket frame inspection broadcasts with consistent historical chart aggregations without race conditions or stale client cache states.',
    results:
      'Completed functional MVP demonstrated at the CODIENYCH 1.0 24-hour hackathon. Automated database/API test scripts and production frontend build verified locally (not deployed to physical factory PLC hardware).',
    githubUrl: 'https://github.com/Priyadharshan-SC/final',
    githubNote: 'Public Repository (Priyadharshan-SC/final)',
    demoUrl: null,
    demoNote: '[Demo Placeholder — Runs Locally with Python + Vite]',
  },
  {
    id: 'tn-healthbridge',
    number: '02',
    slug: 'tn-healthbridge',
    title: 'TN HealthBridge',
    cardHeadline: 'Connecting regional healthcare systems with uncertainty-aware FHIR exchange',
    tagline: 'Uncertainty-aware clinical interoperability aligned with ABDM.',
    category: 'Healthcare Interoperability',
    group: 'engineering',
    year: '2026',
    status: 'Active Research Prototype',
    technologies: ['Python', 'FastAPI', 'FHIR', 'Healthcare APIs'],
    posterImage: '/posters/healthbridge.jpg',
    visualType: 'fhir',
    summary: 'Healthcare interoperability middleware concept focused on connecting regional healthcare systems through standardized data exchange.',
    problem:
      'When heterogeneous hospitals and diagnostic labs exchange clinical records, naive string matching can silently conflate incompatible units (such as mg/dL vs mmol/L) or erroneously merge different patients.',
    motivation:
      'Healthcare middleware should treat terminology ambiguity and patient identity linkage as explicit uncertainty states rather than hiding errors behind automated guesses.',
    architecture:
      'Seven-stage middleware pipeline (M1 ingestion through M7 ECDSA P-256 signed federated exchange) built in Python + FastAPI, serving isolated Admin, Patient Consent, and 6 provider node portals in React.',
    technicalDecisions: [
      'Enforced zero clinical payload persistence inside the middleware layer—bundles exist in memory only during transit',
      'Built strict HL7 FHIR R4 Document bundle assembly with deterministic LOINC & SNOMED terminology checks',
      'Protected transfer provenance with SHA-256 chained audit logs and ECDSA P-256 digital signatures',
    ],
    myContribution:
      'Implemented the React multi-tenant user interfaces (Admin Overview, Patient Consent controls, and 6 provider dashboards) and connected frontend actions to backend exchange APIs.',
    challenges:
      'Representing tri-state data quality alerts, consent revocation release gates, and multi-hospital routing cleanly in the UI without overwhelming clinical operators.',
    results:
      'Academic research prototype with 315 automated tests documented in the repository test suite. Not deployed into live clinical hospital networks.',
    githubUrl: 'https://github.com/Priyadharshan-SC/TN-HEALTHBRIDGE',
    githubNote: 'Public Repository (Priyadharshan-SC/TN-HEALTHBRIDGE)',
    demoUrl: null,
    demoNote: '[Demo Placeholder — Academic Research Prototype]',
  },
  {
    id: 'tourezy',
    number: '03',
    slug: 'tourezy',
    title: 'TourEzy',
    cardHeadline: 'Location intelligence & safety-aware travel assistance for unfamiliar cities',
    tagline: 'Geospatial safety scoring & intelligent travel assistance.',
    category: 'Travel Technology',
    group: 'experiment',
    year: '2026',
    status: 'MVP Development',
    technologies: ['Kotlin', 'Jetpack Compose', 'FastAPI', 'PostGIS'],
    posterImage: '/posters/tourezy.jpg',
    visualType: 'tourezy',
    summary: 'Travel assistance and safety intelligence platform concept featuring location intelligence, safety insights, and emergency-aware workflows.',
    problem:
      'Solo and unfamiliar travelers often rely on disconnected maps, weather apps, and messaging tools that lack real-time danger-zone awareness or one-tap emergency escalation.',
    motivation:
      'Explore how geospatial backend queries and mobile-first UX can unify dynamic safety scoring, natural hazard alerts, and private social check-ins.',
    architecture:
      'FastAPI async backend backed by PostgreSQL + PostGIS spatial indexing and Redis pub/sub alerting, designed to pair with an Android Jetpack Compose mobile client.',
    technicalDecisions: [
      'Used PostGIS spatial radius indexing to evaluate geofenced danger zones and nearby incident proximity efficiently',
      'Designed an AI itinerary planner concept with a deterministic rule-based fallback when external LLM keys are unavailable',
      'Kept social check-ins and 24-hour stories private-by-default with stripped GPS metadata on shared media',
    ],
    myContribution:
      'Contributed to system architecture exploration, FastAPI backend endpoints, and travel safety feature planning (team scope & client integration editable as MVP matures).',
    challenges:
      'Balancing continuous location safety scoring against mobile battery budgets and ensuring reliable SOS dispatch fallback under weak connectivity.',
    results:
      'In active MVP development for Smart India Hackathon concepts; live mobile app and production traffic metrics are not yet claimed.',
    githubUrl: null,
    githubNote: '[Team / Private Repository Placeholder]',
    demoUrl: null,
    demoNote: '[Demo Placeholder — MVP in Development]',
  },
  {
    id: 'roadintel',
    number: '04',
    slug: 'roadintel',
    title: 'RoadIntel',
    cardHeadline: 'Computer-vision pothole detection and civic road-prioritization mapping',
    tagline: 'Vision-assisted road defect detection and civic prioritization.',
    category: 'Smart Mobility',
    group: 'experiment',
    year: '2026',
    status: 'Research / Prototype',
    technologies: ['Python', 'YOLOv8', 'GPS', 'Computer Vision'],
    posterImage: '/posters/roadintel.jpg',
    visualType: 'roadintel',
    summary: 'Computer vision-based road defect detection and prioritization concept combining surface imagery with GPS telemetry.',
    problem:
      'Manual civic road inspections are slow and subjective, making it difficult to prioritize severe potholes and surface cracks across high-traffic corridors.',
    motivation:
      'Investigate lightweight object detection paired with coordinate tagging so road anomalies can be mapped and ranked by severity before field dispatch.',
    architecture:
      'YOLOv8 inference pipeline paired with GPS metadata extraction, a FastAPI storage service, and a frontend visualization prototype for severity triage.',
    technicalDecisions: [
      'Selected YOLOv8 for real-time bounding-box localization across variable asphalt textures and shadow conditions',
      'Structured severity classification tiers to separate minor surface wear from urgent structural potholes',
      'Designed database migrations cleanly to support spatial clustering of duplicate detections along the same road segment',
    ],
    myContribution:
      'Developed prototype computer vision inference workflows, backend seed/migration utilities, and exploratory evaluation scripts.',
    challenges:
      'Handling motion blur, low-angle camera distortion, and deduplicating multiple frames pointing to the exact same physical pothole.',
    results:
      'Experimental research prototype validated on sample datasets; field municipal accuracy benchmarks remain in progress.',
    githubUrl: null,
    githubNote: '[Local Prototype — Repository Link Editable]',
    demoUrl: null,
    demoNote: '[Demo Placeholder — Research Prototype]',
  },
  {
    id: 'agri-marketplace',
    number: '05',
    slug: 'agri-marketplace',
    title: 'AgriBazaar (Agri Marketplace)',
    cardHeadline: 'Full-stack agricultural marketplace uniting React 19, ML pricing, Solidity & voice APIs',
    tagline: 'Multilingual agri-commerce platform with ML inference, voice telephony & smart contracts.',
    category: 'AgriTech / Full-Stack',
    group: 'engineering',
    year: '2026',
    status: 'Deployed Web Platform (Team Repo)',
    technologies: ['React 19', 'Express.js', 'Python ML', 'Solidity'],
    posterImage: '/posters/agri-marketplace.jpg',
    visualType: 'agrimarket',
    summary:
      'Collaborative multi-service agricultural marketplace combining a multilingual React 19 + i18next frontend, Node/Express backend with voice telephony pipelines, Python ML service, and Hardhat Solidity contracts.',
    problem:
      'Regional agricultural producers often face fragmented buyers, language barriers in digital dashboards, and opaque supply-chain verification.',
    motivation:
      'Explore an accessible, full-stack commerce ecosystem integrating i18n accessibility, speech-based farmer workflows, ML analytics, and tamper-evident contract hooks.',
    architecture:
      'React 19 + Vite frontend (Tailwind CSS v4, react-i18next, Recharts) paired with a Node/Express API gateway (`backend/server.js`), `@google-cloud/speech` / Exotel voice scripts, a separate Python `ml/` pipeline, and Hardhat `contracts/`.',
    technicalDecisions: [
      'Enforced hardcoded-string verification alongside i18next internationalization (`verifyNoHardcoded.mjs` & `i18n:audit`) across frontend builds',
      'Separated Python ML training/inference scripts from the Express payment and telephony services',
      'Paired Hardhat Solidity smart contract modules with health-check verification scripts (`blockchain:check`)',
    ],
    myContribution:
      'Forked and maintained under collaborative multi-contributor workflow (`Priyadharshan-SC/agri-marketplace`, forked from `sarvathan9363-crypto/agri-marketplace`), covering frontend/backend module integration and repository documentation checks.',
    challenges:
      'Coordinating four distinct runtimes (Vite frontend, Node/Express telephony backend, Python ML service, and Hardhat Solidity contracts) cleanly in one workspace.',
    results:
      'Frontend deployed to Vercel (`agri-marketplace-three.vercel.app`) with automated i18n audits and voice config verification scripts in the repository.',
    githubUrl: 'https://github.com/Priyadharshan-SC/agri-marketplace',
    githubNote: 'GitHub Repo (Priyadharshan-SC/agri-marketplace)',
    demoUrl: 'https://agri-marketplace-three.vercel.app',
    demoNote: 'Live Vercel Frontend Deployment',
  },
  {
    id: 'civix-civic-platform',
    number: '06',
    slug: 'civix-civic-platform',
    title: 'Civix Digital Civic Platform',
    cardHeadline: 'Security-hardened civic engagement backend in Express v5, MongoDB, JWT RBAC & geo validation',
    tagline: 'Community engagement & civic service API architecture with role-based access control.',
    category: 'Civic Tech / Backend',
    group: 'engineering',
    year: '2026',
    status: 'Backend Architecture & React Auth',
    technologies: ['Node.js', 'Express v5', 'MongoDB', 'JWT / RBAC'],
    posterImage: '/posters/civix.jpg',
    visualType: 'civix',
    summary:
      'Digital civic platform collaborative team repository built with Node.js, Express v5, and MongoDB featuring JWT authentication, role-based access middleware, Helmet security headers, rate limiting, and location validation.',
    problem:
      'Public civic service portals must safeguard citizen credentials, restrict privileged dashboard actions by role, and validate geographic service boundaries reliably.',
    motivation:
      'Build a hardened, modular Express.js + Mongoose authentication and dashboard service paired with reusable React auth context hooks (`AuthContext`, `useAuth`).',
    architecture:
      'Layered Express v5 REST architecture separating Mongoose `User` schemas, `authController`, `authMiddleware` (JWT), `roleMiddleware` (RBAC), centralized `errorMiddleware`, `express-rate-limit`, `Helmet`, and `locationValidator.js`.',
    technicalDecisions: [
      'Layered security hardening using Helmet headers, express-rate-limit, bcryptjs password hashing, and cookie-backed JWT verification',
      'Enforced permission separation cleanly through dedicated `roleMiddleware.js` guards on protected dashboard routes',
      'Built standalone `locationValidator.js` utilities alongside reusable frontend `AuthContext.jsx` and `useAuth.js` hooks',
    ],
    myContribution:
      'Collaborated within team repo (`Priyadharshan-SC/Digital-civic-feb-team02` / Springboard team cohort) contributing React authentication context wiring and Express/MongoDB module integration.',
    challenges:
      'Aligning strict role-based middleware guards and cookie-session flows smoothly across independent backend routes and React auth helpers.',
    results:
      'Completed structured backend API modules (`authRoutes`, `dashboardRoutes`), Mongoose models, and React auth utilities in repository (`Frontend` UI scaffolding noted as in progress in repo README).',
    githubUrl: 'https://github.com/Priyadharshan-SC/Digital-civic-feb-team02',
    githubNote: 'GitHub Repo (Priyadharshan-SC/Digital-civic-feb-team02)',
    demoUrl: null,
    demoNote: '[Repository Focus — Express v5 API + Auth Modules]',
  },
];
