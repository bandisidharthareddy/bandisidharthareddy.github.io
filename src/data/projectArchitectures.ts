export type ArchLayer = 'input' | 'logic' | 'backend' | 'output';

export interface ArchNodeSpec {
  id: string;
  label: string;
  subtitle: string;
  layer: ArchLayer;
  x: number;
  y: number;
  files: string[];
  explanation: string;
}

export interface ArchEdgeSpec {
  id: string;
  source: string;
  target: string;
  label?: string;
  tone: 'magenta' | 'violet';
}

export interface ProjectArchitecture {
  projectId: string;
  repoName: string;
  branch: string;
  gitdiagramUrl: string;
  githubBaseUrl: string;
  nodes: ArchNodeSpec[];
  edges: ArchEdgeSpec[];
}

export const LAYER_META: Record<
  ArchLayer,
  { title: string; badge: string; accent: string; border: string; bg: string }
> = {
  input: {
    title: 'Data / Input',
    badge: '01 · INGEST',
    accent: '#C8A96A',
    border: 'rgba(200, 169, 106, 0.5)',
    bg: 'rgba(200, 169, 106, 0.08)',
  },
  logic: {
    title: 'Core Logic / Model',
    badge: '02 · ENGINE',
    accent: '#FF007F',
    border: 'rgba(255, 0, 127, 0.55)',
    bg: 'rgba(255, 0, 127, 0.09)',
  },
  backend: {
    title: 'Backend / State',
    badge: '03 · STATE',
    accent: '#8A2BE2',
    border: 'rgba(138, 43, 226, 0.55)',
    bg: 'rgba(138, 43, 226, 0.09)',
  },
  output: {
    title: 'Frontend / Output',
    badge: '04 · VIEW',
    accent: '#F2EFE9',
    border: 'rgba(242, 239, 233, 0.35)',
    bg: 'rgba(242, 239, 233, 0.06)',
  },
};

const OWNER = 'bandisidharthareddy';

function makeArch(
  projectId: string,
  repoName: string,
  branch: string,
  nodes: ArchNodeSpec[],
  edges: ArchEdgeSpec[],
): ProjectArchitecture {
  return {
    projectId,
    repoName,
    branch,
    gitdiagramUrl: `https://gitdiagram.com/${OWNER}/${repoName}`,
    githubBaseUrl: `https://github.com/${OWNER}/${repoName}/blob/${branch}`,
    nodes,
    edges,
  };
}

export const PROJECT_ARCHITECTURES: Record<string, ProjectArchitecture> = {
  forcesight: makeArch(
    'forcesight',
    'ForceSight',
    'master',
    [
      {
        id: 'fs-input',
        label: 'Video & Crowd Generator',
        subtitle: 'Frame Stream Ingestion',
        layer: 'input',
        x: 20,
        y: 60,
        files: [
          'src/ingestion/video_loader.py',
          'scripts/generate_synthetic_crowd.py',
          'src/config.py',
        ],
        explanation:
          'Decodes CCTV or synthetic crowd test videos into normalized `FrameData` buffers with strict FPS and resolution metadata. Shared dataclasses in `config.py` enforce reproducible optical-flow, stress, and risk thresholds across the runtime.',
      },
      {
        id: 'fs-flow',
        label: 'Optical Flow & Turbulence',
        subtitle: 'Motion Vector Field',
        layer: 'logic',
        x: 310,
        y: 10,
        files: ['src/vision/tracker.py', 'src/vision/motion_stats.py'],
        explanation:
          '`OpticalFlowTracker` computes dense per-frame velocity vectors (`FlowVectors`) across moving pedestrian clusters. `TurbulenceExtractor` quantifies directional shear and velocity variance to spot counter-flow collisions early.',
      },
      {
        id: 'fs-physics',
        label: 'Photoelastic Stress Engine',
        subtitle: 'Density → Compressive PSI',
        layer: 'logic',
        x: 310,
        y: 175,
        files: [
          'src/physics/density.py',
          'src/physics/stress_engine.py',
          'src/physics/direct_simulator.py',
        ],
        explanation:
          '`SpatialDensityEstimator` maps local crowd compression over a block grid before `PhotoelasticStressEngine` computes internal stress tensors (0–100 PSI). `DirectSimulator` also models interactive gate-width and kinetic-drive physics scenarios.',
      },
      {
        id: 'fs-state',
        label: 'Risk State & Pipeline',
        subtitle: 'Hysteresis Debounce + API',
        layer: 'backend',
        x: 610,
        y: 90,
        files: [
          'src/pipeline.py',
          'src/physics/risk_state.py',
          'src/app/api/telemetry/route.ts',
        ],
        explanation:
          '`ForceSightPipeline` fuses motion and stress modules with asymmetric EMA smoothing and `RiskStateMachine` hysteresis (`NORMAL`, `WARNING`, `CRITICAL`). The Next.js `/api/telemetry` contract streams live sector stress, raw peak Newton force, and latency metrics.',
      },
      {
        id: 'fs-output',
        label: 'Birefringence & UI Command',
        subtitle: 'Web HUD + Streamlit Console',
        layer: 'output',
        x: 910,
        y: 90,
        files: [
          'src/visualization/overlay.py',
          'src/visualization/colormap.py',
          'src/app/cctv/page.tsx',
          'src/app/simulator/page.tsx',
          'src/dashboard/app.py',
        ],
        explanation:
          '`PhotoelasticOverlayRenderer` synthesizes iridescent photoelastic birefringence fringes directly over video frames alongside hotspot coordinates. Operators monitor live sectors through the Next.js CCTV/Simulator pages and Streamlit early-warning dashboard.',
      },
    ],
    [
      { id: 'e-fs-1', source: 'fs-input', target: 'fs-flow', label: 'FrameData', tone: 'magenta' },
      { id: 'e-fs-2', source: 'fs-input', target: 'fs-physics', label: 'Crowd Mask', tone: 'violet' },
      { id: 'e-fs-3', source: 'fs-flow', target: 'fs-physics', label: 'FlowVectors', tone: 'magenta' },
      { id: 'e-fs-4', source: 'fs-flow', target: 'fs-state', label: 'Divergence', tone: 'violet' },
      { id: 'e-fs-5', source: 'fs-physics', target: 'fs-state', label: 'Peak PSI', tone: 'magenta' },
      { id: 'e-fs-6', source: 'fs-state', target: 'fs-output', label: 'PipelineResult', tone: 'magenta' },
    ],
  ),

  intellicredit: makeArch(
    'intellicredit',
    'INTELLI-CREDIT-CAMS-TOOL-',
    'main',
    [
      {
        id: 'ic-input',
        label: 'Multi-Stream Disclosures',
        subtitle: 'GST, Bank, ITR & Qualitative',
        layer: 'input',
        x: 20,
        y: 80,
        files: ['src/components/InputForm.tsx', 'src/types.ts'],
        explanation:
          'Collects structured corporate financial line items alongside raw extracted text from GSTR-3B returns, bank statements, ITR filings, and promoter notes. Typed interfaces in `src/types.ts` normalize the multi-document payload before dispatch.',
      },
      {
        id: 'ic-logic',
        label: 'Triangulation & XAI Prompting',
        subtitle: 'Forensics + @google/genai Schema',
        layer: 'logic',
        x: 325,
        y: 80,
        files: ['server.ts'],
        explanation:
          'Executes revenue triangulation checks across GST filings, bank credits, and tax returns to flag variance >20% or audit qualifications via `SYSTEM_INSTRUCTION`. Enforces a strict JSON schema emitting standardized `Reason_Codes` (`C-101`, `F-202`) and Confidence Scores.',
      },
      {
        id: 'ic-backend',
        label: 'Express Proxy & Fallback',
        subtitle: '/api/appraise + Model Retry',
        layer: 'backend',
        x: 625,
        y: 80,
        files: ['server.ts', 'vite.config.ts', 'package.json'],
        explanation:
          'An Express HTTP server exposes `/api/health` and `/api/appraise`, managing Gemini API key loading and 10MB JSON payload limits alongside Vite dev middleware. Implements exponential-backoff retry and automatic model fallback across Gemini backends.',
      },
      {
        id: 'ic-output',
        label: 'Underwriting CAM Dashboard',
        subtitle: 'Traffic Light + Markdown CAM',
        layer: 'output',
        x: 920,
        y: 80,
        files: ['src/App.tsx', 'src/components/Dashboard.tsx'],
        explanation:
          'Renders the `Traffic_Light` verdict (`GREEN`, `AMBER`, `RED`), forensics alerts, explainable Reason Code cards, and proposed loan covenants. Compiles a full downloadable Corporate Credit Appraisal Memo rendered via React Markdown.',
      },
    ],
    [
      { id: 'e-ic-1', source: 'ic-input', target: 'ic-backend', label: 'POST /api/appraise', tone: 'magenta' },
      { id: 'e-ic-2', source: 'ic-backend', target: 'ic-logic', label: 'Validated Disclosures', tone: 'violet' },
      { id: 'e-ic-3', source: 'ic-logic', target: 'ic-output', label: 'Strict JSON CAM', tone: 'magenta' },
    ],
  ),

  airbots: makeArch(
    'airbots',
    'Airbots-Website',
    'main',
    [
      {
        id: 'ab-input',
        label: 'Club Docs & Telemetry Seeds',
        subtitle: '27 Records + Extracted DOCX',
        layer: 'input',
        x: 20,
        y: 80,
        files: [
          'data/portal/competitions.json',
          'data/portal/projects.json',
          'data/portal/documents.json',
          'scripts/seed_portal_data.py',
        ],
        explanation:
          'Maintains structured JSON datasets extracted from AIRBOTS competition logs, R&D papers, committee rosters, and UAV/LFR hardware specs. Python seeders transform raw DOCX records into indexed division catalogs.',
      },
      {
        id: 'ab-logic',
        label: 'RBAC, Auth & GDrive Sync',
        subtitle: 'Role Guards & Sanitization',
        layer: 'logic',
        x: 315,
        y: 80,
        files: ['lib/portal/auth.ts', 'lib/auth.ts', 'lib/gdrive.ts', 'types/portal.ts'],
        explanation:
          'Implements permission checks (`canAccess`) and field sanitization (`sanitizeUserForViewer`, `sanitizeSupplierForViewer`) tailored to division operatives and admins. Synchronizes division documents with Google Drive and manages recruitment intake tasks.',
      },
      {
        id: 'ab-backend',
        label: 'Atomic Portal Store & Routes',
        subtitle: 'Next.js App Router APIs',
        layer: 'backend',
        x: 615,
        y: 80,
        files: [
          'lib/portal/db.ts',
          'prisma/schema.prisma',
          'app/api/portal/projects/route.ts',
          'app/api/portal/competitions/route.ts',
          'app/api/cadre-intake/route.ts',
        ],
        explanation:
          'Exposes REST route handlers across projects, competitions, supplier logs, bookmarks, audit logs, and cadre applications. `lib/portal/db.ts` provides atomic JSON persistence paired with Prisma schema definitions.',
      },
      {
        id: 'ab-output',
        label: '3D Fleet & Portal Viewport',
        subtitle: 'Three.js + GSAP Arena',
        layer: 'output',
        x: 915,
        y: 80,
        files: [
          'app/page.tsx',
          'app/arena/page.tsx',
          'app/arsenal/page.tsx',
          'app/portal/page.tsx',
          'components/3d/Scene.tsx',
          'components/home/PortalHub.tsx',
        ],
        explanation:
          'Combines a WebGL Three.js scene (`Scene.tsx`), Lenis smooth scrolling, and GSAP timeline choreography across the Fleet Showcase, Arena competition ledger, and Arsenal schematics. Also serves the authenticated team Portal and `/cadre-intake` recruitment flow.',
      },
    ],
    [
      { id: 'e-ab-1', source: 'ab-input', target: 'ab-backend', label: 'Seeded Catalogs', tone: 'violet' },
      { id: 'e-ab-2', source: 'ab-backend', target: 'ab-logic', label: 'RBAC Filtering', tone: 'magenta' },
      { id: 'e-ab-3', source: 'ab-logic', target: 'ab-output', label: 'Sanitized Telemetry', tone: 'magenta' },
    ],
  ),

  'campus-portal': makeArch(
    'campus-portal',
    'centralized-campus-portal',
    'master',
    [
      {
        id: 'cp-input',
        label: 'Student & Admin Auth',
        subtitle: 'Forms & Request Payloads',
        layer: 'input',
        x: 20,
        y: 80,
        files: ['frontend/app/login/page.tsx', 'frontend/app/page.tsx'],
        explanation:
          'Captures authentication credentials and prioritized campus service grievance tickets from students and administrators. Validates inputs client-side before dispatching credentialed API calls.',
      },
      {
        id: 'cp-logic',
        label: 'JWT RBAC & Notifications',
        subtitle: 'Role Guards + Error Handlers',
        layer: 'logic',
        x: 315,
        y: 80,
        files: [
          'backend/middleware/auth.js',
          'backend/middleware/error.js',
          'backend/utils/notify.js',
        ],
        explanation:
          'Verifies HTTP-only cookie JWT tokens on every protected route and restricts administrative triage endpoints to elevated roles. Emits status-change notification events whenever requests move through Pending, In Progress, Resolved, or Rejected states.',
      },
      {
        id: 'cp-backend',
        label: 'Express 5 & MongoDB ODM',
        subtitle: 'Modular Controllers + Models',
        layer: 'backend',
        x: 615,
        y: 80,
        files: [
          'backend/server.js',
          'backend/routes/requestRoutes.js',
          'backend/routes/adminRoutes.js',
          'backend/controllers/adminRequestController.js',
          'backend/Models/Request.js',
          'backend/Models/Service.js',
        ],
        explanation:
          'Express 5 mounts modular routers under `/api/v1/{auth,services,requests,admin,notifications}` backed by Mongoose schemas for Users, Services, Requests, and Notifications. Includes `backend/seed.js` for pre-populating campus departments and ticket categories.',
      },
      {
        id: 'cp-output',
        label: 'Next.js Governance Views',
        subtitle: 'Student Desk & Admin Panel',
        layer: 'output',
        x: 915,
        y: 80,
        files: [
          'frontend/app/page.tsx',
          'frontend/app/admin/page.tsx',
          'frontend/app/layout.tsx',
        ],
        explanation:
          'Provides students with a browsable service catalog, ticket creation drawer, and real-time notification feed. Equips administrators on `/admin` with status filtering, priority triage controls, and internal remarks.',
      },
    ],
    [
      { id: 'e-cp-1', source: 'cp-input', target: 'cp-logic', label: 'Cookie JWT + Body', tone: 'magenta' },
      { id: 'e-cp-2', source: 'cp-logic', target: 'cp-backend', label: 'Scoped Context', tone: 'violet' },
      { id: 'e-cp-3', source: 'cp-backend', target: 'cp-output', label: 'JSON + Alerts', tone: 'magenta' },
    ],
  ),

  attendwise: makeArch(
    'attendwise',
    'Attend-Wise-VNRVJIET-',
    'main',
    [
      {
        id: 'aw-input',
        label: 'VNR Portal DOM Scraper',
        subtitle: 'Attended / Total / Timetable',
        layer: 'input',
        x: 20,
        y: 80,
        files: ['manifest.json', 'content.js'],
        explanation:
          'Injected inside the active VNR VJIET student portal tab under Manifest V3 permissions to read rendered attendance totals and weekly timetable HTML directly. Automatically filters out non-instructional slots like `LIBRARY`, `ECA`, `CCA`, and `MTP`.',
      },
      {
        id: 'aw-logic',
        label: 'Safe-Bunk & Recovery Engine',
        subtitle: '75% Margin + What-If Slider',
        layer: 'logic',
        x: 330,
        y: 80,
        files: ['popup.js'],
        explanation:
          'Computes remaining instructional periods from the configured semester end date, custom holidays, and extra working days to return exact safe bunk allowances against the 75% threshold. Dynamically projects future percentages as the user slides missed-class counts.',
      },
      {
        id: 'aw-backend',
        label: 'Local Chrome Storage',
        subtitle: 'Zero-Server Persistence',
        layer: 'backend',
        x: 635,
        y: 80,
        files: ['popup.js', 'manifest.json'],
        explanation:
          'Persists custom holiday lists, extra working days, and semester bounds exclusively inside `chrome.storage.local` on the device. Enforces strict zero-telemetry privacy with zero outbound network requests.',
      },
      {
        id: 'aw-output',
        label: 'Extension Popup Simulator',
        subtitle: 'Live Margin & Telugu Quips',
        layer: 'output',
        x: 925,
        y: 80,
        files: ['popup.html', 'styles.css', 'popup.js'],
        explanation:
          'Presents subject breakdown gauges, holiday date pickers, and the real-time bunk projection slider in an instant browser popup. Maps computed attendance brackets to localized Telugu status commentary.',
      },
    ],
    [
      { id: 'e-aw-1', source: 'aw-input', target: 'aw-logic', label: 'Parsed Timetable', tone: 'magenta' },
      { id: 'e-aw-2', source: 'aw-backend', target: 'aw-logic', label: 'Holidays State', tone: 'violet' },
      { id: 'e-aw-3', source: 'aw-logic', target: 'aw-output', label: 'Projected %', tone: 'magenta' },
    ],
  ),

  'f1-portfolio': makeArch(
    'f1-portfolio',
    'PORTFOLIO-WEBSITE',
    'main',
    [
      {
        id: 'f1-input',
        label: 'Wheel & Navigation Listeners',
        subtitle: 'Sector Shift Input Events',
        layer: 'input',
        x: 20,
        y: 80,
        files: ['Main.html', 'script.js'],
        explanation:
          'Captures mouse wheel scrolls and Pit Wall dock button clicks (`Paddock`, `Telemetry`, `The Lab`, `Pit Wall`) to switch active full-screen cockpit panels. Guards rapid repeated inputs via a shift-lock cooldown flag.',
      },
      {
        id: 'f1-logic',
        label: 'Race Telemetry State Map',
        subtitle: 'Gear / Speed / RPM Physics',
        layer: 'logic',
        x: 325,
        y: 80,
        files: ['script.js'],
        explanation:
          'Maps each portfolio sector to discrete F1 telemetry presets (`raceTelemetry`: gears 6–8, speeds 242–326 KM/H, RPM LED count) with smooth interval interpolation. Simulates chassis jerk inertia and rotates diagnostic ISRO/motor-harmonic logs.',
      },
      {
        id: 'f1-backend',
        label: 'Static DOM State & Assets',
        subtitle: 'Zero-Bundle Document State',
        layer: 'backend',
        x: 625,
        y: 80,
        files: ['Main.html', 'style.css'],
        explanation:
          'Stores panel state (`current`, `locked`) purely in vanilla DOM classes and inline custom properties without external state stores or build steps. Loads self-contained Google Font typography (`Michroma` & `JetBrains Mono`).',
      },
      {
        id: 'f1-output',
        label: 'F1 Cockpit HUD & CRT Scanlines',
        subtitle: 'RPM Strip + Digital Cluster',
        layer: 'output',
        x: 920,
        y: 80,
        files: ['Main.html', 'style.css', 'script.js'],
        explanation:
          'Renders the fixed top telemetry instrument cluster with live LED shift lights, animated digital speedometer, and layered CSS scanline/CRT optics. Displays C optimization notes and aerospace literature dossiers.',
      },
    ],
    [
      { id: 'e-f1-1', source: 'f1-input', target: 'f1-logic', label: 'Sector Index', tone: 'magenta' },
      { id: 'e-f1-2', source: 'f1-logic', target: 'f1-backend', label: 'Gear & RPM State', tone: 'violet' },
      { id: 'e-f1-3', source: 'f1-backend', target: 'f1-output', label: 'HUD Render', tone: 'magenta' },
    ],
  ),

  'support-desk': makeArch(
    'support-desk',
    'SUBSCRIPTION-PRODUCT-SUPPORT-DESK',
    'main',
    [
      {
        id: 'sd-input',
        label: 'Customer Queries & Help Corpus',
        subtitle: 'Tickets + Versioned Articles',
        layer: 'input',
        x: 20,
        y: 80,
        files: [
          'server/routes/agentRoutes.js',
          'server/routes/ticketRoutes.js',
          'server/routes/helpRoutes.js',
          'server/models/HelpArticle.js',
        ],
        explanation:
          'Accepts natural-language customer support questions, scoped ticket timelines, and version-tracked help article drafts. Zod validation and Express routers sanitize incoming payloads before retrieval.',
      },
      {
        id: 'sd-logic',
        label: 'RAG + Grounded Tool Runner',
        subtitle: 'LangChain / Ollama + Atlas 768d',
        layer: 'logic',
        x: 320,
        y: 80,
        files: [
          'server/services/agentService.js',
          'server/services/helpService.js',
          'server/services/toolRunner.js',
        ],
        explanation:
          '`answerSupport` runs audited checks across `readEntitlements`, `readServiceStatus`, and `searchHelp` (768-dim Atlas Vector Search via Ollama embeddings with deterministic fallback). Synthesizes grounded replies carrying explicit source citations and incomplete-check flags.',
      },
      {
        id: 'sd-backend',
        label: 'Express, RBAC, CSRF & MongoDB',
        subtitle: 'Scoped Sessions + 9 Models',
        layer: 'backend',
        x: 620,
        y: 80,
        files: [
          'server/app.js',
          'server/middleware/auth.js',
          'server/middleware/csrf.js',
          'server/middleware/rateLimit.js',
          'server/models/Ticket.js',
          'server/models/Entitlement.js',
        ],
        explanation:
          'Enforces HTTP-only Mongo session cookies (`connect-mongo`), `csrfMiddleware`, login rate limiting, and server-derived organization ID scoping. Separates Customer, Specialist, Knowledge Manager, and Supervisor access across Mongoose collections.',
      },
      {
        id: 'sd-output',
        label: 'Support Desk React Workspace',
        subtitle: 'Chat, Queues & Knowledge Ops',
        layer: 'output',
        x: 920,
        y: 80,
        files: ['src/main.jsx', 'src/style.css', 'index.html'],
        explanation:
          'Presents role-tailored tabs for Help Center articles, Service Status, Customer Ticket timelines, Investigation Chat with visible tool execution tracebars, Specialist queues, and Help version publishing.',
      },
    ],
    [
      { id: 'e-sd-1', source: 'sd-input', target: 'sd-backend', label: 'Session + CSRF', tone: 'violet' },
      { id: 'e-sd-2', source: 'sd-backend', target: 'sd-logic', label: 'Scoped orgId', tone: 'magenta' },
      { id: 'e-sd-3', source: 'sd-logic', target: 'sd-output', label: 'Cited ToolTrace', tone: 'magenta' },
    ],
  ),
};
