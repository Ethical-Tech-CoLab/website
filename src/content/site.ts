/**
 * All site copy lives here so pages stay presentational. Mirrors the structure
 * of the Ethical Tech CoLab site (NYU CGA × Microsoft).
 */

export const site = {
  name: "Ethical Tech CoLab",
  tagline: "Emerging tech, human condition.",
  linkedin: "https://www.linkedin.com/company/ethical-tech-lab/",
  email: "ethical-tech-colab@nyu.edu",
  partnersLine: "NYU SPS · CGA · Microsoft · New York",
  footerBlurb:
    "Exploring intervention opportunities at the intersection of emerging technologies and the human condition.",
  cohortRange: "est. 2024",
  // Social links. GitHub is the real org; instagram/twitter are placeholders —
  // swap in the real handles once the accounts exist. Set to "" to hide a link.
  social: {
    github: "https://github.com/Ethical-Tech-CoLab",
    luma: "https://luma.com/ethical-tech-colab",
    // Hidden for now — the footer drops any social with an empty href. Restore
    // by pasting the real handle back in.
    instagram: "", // TODO: real Instagram handle (hidden until account exists)
    twitter: "", // TODO: real X/Twitter handle (hidden until account exists)
  },
  // Legal disclaimers shown in the footer footnote.
  legal: [
    "The Ethical Tech CoLab is a research initiative of the NYU School of Professional Studies Center for Global Affairs, conducted in collaboration with Microsoft. Views and findings expressed on this site are those of the researchers and do not represent the official positions of New York University, Microsoft, or any partner institution.",
    "Projects and prototypes are experimental applied research, provided “as is” without warranty of any kind. Nothing on this site constitutes legal, financial, or professional advice. Third-party names, logos, and trademarks are the property of their respective owners.",
  ],
};

// Newsletter signup — Mailchimp embedded form.
// Paste the `action` URL from your Mailchimp embedded-form code, and the hidden
// bot-protection field name Mailchimp generates (the `b_xxxx_yyyy` input `name`).
// Until these are filled the form renders in a disabled "coming soon" state.
export const newsletter = {
  eyebrow: "Stay in the loop",
  heading: "Join the Ethical Tech CoLab newsletter.",
  body: "Cohort openings, project launches, event invites, and research from the frontier of emerging tech and the human condition — a few times a semester, no noise.",
  action: "", // TODO: Mailchimp form action URL, e.g. https://nyu.us1.list-manage.com/subscribe/post?u=XXXX&id=YYYY
  hiddenField: "", // TODO: Mailchimp anti-bot hidden field name, e.g. b_XXXX_YYYY
  cta: "Subscribe",
};

export interface NavItem {
  label: string;
  href: string;
  /** Sub-tabs shown in a dropdown under this item (also mirrored by SectionTabs). */
  children?: { label: string; href: string }[];
}

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Portfolio",
    href: "/portfolio",
    // The Portfolio page is the Live Demos catalogue; Publications and Media
    // sit under it as a dropdown in the top nav and the SectionTabs bar on the
    // pages themselves.
    children: [
      { label: "Live Demos", href: "/portfolio" },
      { label: "Publications", href: "/publications" },
      { label: "Media and Events", href: "/media" },
    ],
  },
  // Cohorts tab removed — its content now lives on the Home page.
  // About tab temporarily hidden — page preserved at src/app/about/page.tsx.
  // { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Newsletter", href: "/newsletter" },
];

/** A single project that lives under a research question. */
export interface SubProject {
  name: string;
  summary: string;
  status?: string;
  /** Full GitHub repo URL. Renders a "View code" link when present. */
  repo?: string;
  /**
   * Live, running URL for this project (GitHub Pages, Vercel, etc.). When set,
   * the card shows a "▶ Launch live demo" button and a LIVE badge. This lets any
   * project carry its own demo without needing to appear in the `products` list.
   */
  demo?: string;
  /**
   * Route of this project's written-up report, e.g. "/publications/ercf".
   * Set it where a report exists so the portfolio card can link straight to the
   * reading, rather than making someone find it again on the publications page.
   */
  publication?: string;
}

/** A research question that opens to reveal the projects exploring it. */
export interface ResearchArea {
  index: string;
  key: string;
  question: string;
  tags: string[];
  summary: string;
  detail: string;
  stack: string[];
  projects: SubProject[];
}

/**
 * URL fragment for a research area, e.g. "cultural-heritage". The home page
 * links each question card to `/portfolio#<slug>`, and the portfolio explorer
 * opens and scrolls to the matching question.
 */
export const areaSlug = (key: string) =>
  key.toLowerCase().replace(/\s+/g, "-");

export const researchAreas: ResearchArea[] = [
  {
    index: "01",
    key: "Evacuation",
    question: "How can AI inform evacuation decisions?",
    tags: ["Disaster response", "Civic tech", "Information equity"],
    summary:
      "Turning fragmented crisis signals into decisions, so responders and residents can act before information gaps cost lives.",
    detail:
      "Projects under this question measure and improve the quality, accessibility, and equity of the information people rely on when they have to leave.",
    stack: [
      "Geospatial analytics",
      "LLM signal extraction",
      "Open data pipelines",
      "React dashboards",
    ],
    projects: [
      {
        name: "Evacuation Inform Index",
        summary:
          "Humanitarian practice tends to treat evacuation as the obvious good, but the journey carries its own risk, and a crisis can be both catastrophic to endure and impossible to escape. This index scores 104 active crises on those two risks separately, drawing on INFORM Severity data, a twelve-factor vulnerability profile, and live conflict reporting, so that the comparison between leaving and staying becomes visible rather than assumed.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/evacuation-inform-index-carolina",
        publication: "/publications/evacuation-inform-index",
      },
      {
        name: "Exodus — Civilian Evacuation Risk Platform",
        summary:
          "A platform unifying three civilian-evacuation risk tools: a crisis map of the INFORM Severity Index with live news and conflict timelines, a seven-dimension scenario risk model, and an endangerment-and-feasibility risk assessment, sharing one backend and design language.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/Exodus",
      },
      {
        name: "ERCF — Evacuation Risk & Cost Framework",
        summary:
          "A decision-support tool that estimates the human and financial cost of civilian evacuation in armed conflict, scoring scenarios across seven risk dimensions and comparing the cost of evacuating against the cost of staying in the zone.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/ercf",
        publication: "/publications/ercf",
      },
      {
        name: "Evacuation Behavior Simulator",
        summary:
          "An interactive, agent-based model of community evacuation behavior, modeling family clusters, information-seeking, neighbor social influence, and elder and child delays across an UNAWARE → SEEKING → MILLING → EVACUATING → DONE lifecycle.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/Evac-Sim-Melanie",
        publication: "/publications/evacuation-simulation",
      },
      {
        name: "Evacuation Routing Simulator",
        summary:
          "An interactive evacuation simulator that models how routing and assignment choices shape who reaches safety, with shareable scenario state and a built-in explainer walkthrough.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/India-EvacSimulation",
        publication: "/publications/erus",
      },
      {
        name: "Mariupol 2022 — Corridor Severity Model",
        summary:
          "A corridor-severity model reconstructing the 2022 Mariupol evacuation, scoring the risk and viability of humanitarian corridors under siege conditions.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/mariupol-evacuation-model",
        demo: "https://ethical-tech-colab.github.io/mariupol-evacuation-model/",
        publication: "/publications/mariupol-severity-model",
      },
      {
        name: "3D Agentic Evacuation Simulation",
        summary:
          "Browser 3-D twins of four cities — Mariupol under siege, Lower Manhattan in a storm surge, the Las Vegas Strip, hurricane-zone Miami — each carrying a synthetic population that has to get out. Every city ships its real OpenStreetMap road network and four or five evacuation routes traced over it; Lower Manhattan adds its real subway, PATH and ferry stations as transit exits that the weather and the operator's shutdown clock can close. Every agent is classified on three axes: who they are, who they travel with (alone, family, ad-hoc group, or an institution that cannot self-evacuate), and how they behave (prompt, information-seeking, wait-and-see, reluctant to leave, or a returner who goes back). The question it answers is not how many people got out, but how long until most of them did, who is still inside when a route closes, and what happens when everyone picks the same road.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/3d-agentic-evacuation-simulation",
        demo: "https://ethical-tech-colab.github.io/3d-agentic-evacuation-simulation/",
      },
    ],
  },
  {
    index: "02",
    key: "Cultural heritage",
    question: "How can technology support the ethical return of cultural artifacts?",
    tags: ["Cultural heritage", "Provenance", "Restorative justice"],
    summary:
      "Giving institutions, source communities, and researchers a shared, verifiable record of an artifact's life across borders.",
    detail:
      "Projects under this question pair verifiable credentials with collaborative cataloguing to support repatriation, attribution, and ethical stewardship.",
    stack: [
      "Verifiable credentials",
      "IIIF imaging",
      "Ledger anchoring",
      "Knowledge graphs",
    ],
    projects: [
      {
        name: "Arts Provenance Agent — Digital Provenance Passport",
        summary:
          "An x402-native agent that traces the provenance of artworks and artifacts, flags looting, repatriation, and valuation risk, and issues a cryptographically signed, tamper-evident Passport (a JSON-LD Verifiable Credential) for each object. Every claim is grounded in an allowlist of authoritative sources — the Met, UNESCO, ICOM, the Art Loss Register — so a fact without a citation is never produced. Includes a dashboard for tracing where an object has been, its risk score, and repatriation status.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/arts-provenance-agent",
        demo: "https://ethical-tech-colab.github.io/arts-provenance-agent/",
        publication: "/publications/digital-provenance-passport",
      },
      {
        name: "Provenance Search — Provenance Intelligence",
        summary:
          "Looks up an artwork's ownership history across free public sources — Tavily search (restricted to the Met, Getty, INTERPOL, UNESCO, Art Loss Register and more), the Met and Art Institute of Chicago APIs, MoMA, Wikidata, and Europeana — and emits a provenance passport with a confidence score computed by a fixed algorithm, not the AI. Supports text, image upload, and live camera capture for use inside a museum.",
        status: "In development",
        repo: "https://github.com/Ethical-Tech-CoLab/provenance-search",
        publication: "/publications/provenance-search",
      },
      {
        name: "Digital Art Passport (VANGO)",
        summary:
          "A mobile-style digital passport for art experiences: scan a QR code or enter an artwork's code to collect a stamp — a vintage illustration of the piece with the artist, venue, and date. Stamps persist across sessions, with a collector bio and passport number, and a fully multilingual interface (English, French, Italian).",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/VANGO",
        demo: "https://ethical-tech-colab.github.io/VANGO/",
        publication: "/publications/vango",
      },
      {
        name: "3D Online Gallery",
        summary:
          "An immersive 3D gallery for exploring provenance-tracked and repatriated works in a navigable virtual space. Placeholder for an upcoming build.",
        status: "Coming soon",
      },
    ],
  },
  {
    index: "03",
    key: "Traceability",
    question: "How can ethical claims in supply chains be made verifiable?",
    tags: ["Labor rights", "Climate accountability", "Trust infrastructure"],
    summary:
      "Auditable traceability for materials, labor, and impact, from origin to shelf.",
    detail:
      "Projects under this question build interoperable trace records that travel with goods, letting buyers and regulators verify ethical claims without exposing sensitive supplier data.",
    stack: [
      "Zero-knowledge proofs",
      "ERP integrations",
      "Standards (GS1, EPCIS)",
      "Edge attestation",
    ],
    projects: [
      {
        name: "Ethical Supply Chain & Traceability",
        summary:
          "Interoperable trace records that travel with goods, letting buyers and regulators verify ethical claims about materials, labor, and impact without exposing sensitive supplier data.",
        status: "Active",
      },
      {
        name: "Forced Labor Structural Risk Index",
        summary:
          "An interactive index that scores structural forced-labor risk across regions and sectors, turning scattered supply-chain and labor signals into a comparable measure buyers and regulators can act on. Built by Amanda Lindsey in the Fall 2025 cohort.",
        status: "Active",
        demo: "https://ethical-tech-colab.github.io/forced-labor-structural-risk-index/",
        publication: "/publications/forced-labor-structural-risk-index",
      },
    ],
  },
  {
    index: "04",
    key: "Diplomacy",
    question: "How can AI help practitioners rehearse high-stakes diplomacy?",
    tags: ["Diplomacy", "AI safety", "Pedagogy"],
    summary:
      "An AI-mediated environment where negotiators rehearse high-stakes diplomacy with culturally grounded agents.",
    detail:
      "Projects under this question pair domain experts with adaptive agents that model historical context, incentives, and red lines, training practitioners for situations textbooks cannot capture.",
    stack: [
      "Multi-agent LLMs",
      "Scenario authoring tools",
      "Evaluation harnesses",
      "Voice interfaces",
    ],
    projects: [
      {
        name: "Diplomatic Simulator",
        summary:
          "A multi-party AI negotiation table where each delegation argues from its own confidential 'privileged instructions.' Five crises — Arctic, Central Asia (Fergana Valley), Cyprus, South China Sea, and Iran–US Strait of Hormuz — each with a live-negotiation replay, an interactive analysis dashboard (parties' strategy, proposals, detector hits), and Monte Carlo runs over randomized conditions.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/diplomatic-simulator",
        demo: "https://ethical-tech-colab.github.io/diplomatic-simulator/",
        publication: "/publications/diplomatic-simulator",
      },
      {
        name: "War Games",
        summary:
          "A terminal thriller in the shape of WarGames (1983), reframed around a modern AI agent: the only winning move is to understand the machine. Ships with a Monte Carlo simulation harness and a written case study behind the fiction.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/War-Games",
        demo: "https://ethical-tech-colab.github.io/War-Games/",
        publication: "/publications/war-games",
      },
    ],
  },
  {
    index: "05",
    key: "Urban infrastructure",
    question: "How can open evidence make infrastructure noise accountable?",
    tags: ["Public realm", "Civic tech", "Open data"],
    summary:
      "Turning a neighbourhood's daily harm into a problem an agency can be asked to price, from public records, open data and instruments anyone can rerun.",
    detail:
      "Projects under this question take a piece of city infrastructure whose cost falls on the people beside it, and build the evidence base that has never existed: what the agencies themselves measured, who is responsible under what law, what has never been asked of the site, and a digital twin every dimension of which traces to a registered source.",
    stack: [
      "Agency records and statute",
      "MTA and NYC open data",
      "Acoustic derivation",
      "Source-governed 3-D twins",
    ],
    projects: [
      {
        name: "Silencing the Span",
        summary:
          "A problem definition for the noise of the B, D, N and Q trains crossing the Manhattan Bridge into DUMBO. Two agencies measured it eighteen years apart and both found it severe: 84.65 dB(A) at a public library, trains 14 dB above road traffic, a crossing every 76 seconds. The state statute that covers elevated structures left their sound level blank in 1982 and no evidence was found it was ever filled in. Thirteen questions nobody has asked of the site, five ranked methods, a phased procurement, and an adversarial red-team pass whose corrections are left visible. The repository has since grown twelve documents, seven interactive demonstrations, and a train-crossing census derived from the MTA's own feed.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/manhattan-bridge-noise-dumbo",
        demo: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/",
        publication: "/publications/silencing-the-span",
      },
      {
        name: "Manhattan Bridge Digital Twin",
        summary:
          "A source-governed, part-addressable control skeleton of the Manhattan Bridge for browser rendering and HO-scale study. No existing 3-D model is authoritative: official dimensions and archival drawings are the control geometry, every part carries a confidence grade, and anything without a registered source is named as a placeholder and linked to the open question that would retire it. Ships with the records request that would retire every remaining placeholder.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/manhattan-bridge-3d",
        demo: "https://ethical-tech-colab.github.io/manhattan-bridge-3d/",
      },
      {
        name: "DUMBO District Digital Twin",
        summary:
          "A walkable browser twin of the neighbourhood under the bridge, built from authoritative NYC open data with every asset traceable to a registered source: 381 buildings from footprints joined to PLUTO, a 4,346-node pedestrian network, 1,252 street trees from the forestry census, the Manhattan skyline across the river, and a first-person walk mode. It contains no bridge geometry; it interoperates with the bridge twin through shared contracts.",
        status: "Active",
        repo: "https://github.com/Ethical-Tech-CoLab/dumbo-district-3d",
        demo: "https://ethical-tech-colab.github.io/dumbo-district-3d/",
      },
    ],
  },
];

/** An academic report / write-up tied to one of the research questions. */
/** Topics shown in the publications filter, in the order the chips render.
 *  A topic groups reports by what they are *for*, which is not always the
 *  research area they came out of: the two AI-practice write-ups sit under
 *  Guidelines because they are advice on doing the work, not findings about a
 *  domain. Every publication must carry one of these. */
export const publicationTopics = [
  // The lab's own annual account of its work leads the catalogue: it is the
  // map of everything on the shelves below, so it is the natural first read.
  "Year in review",
  // AI itself leads: the foundational framing paper, what AI costs the
  // planet, and what it does to research practice. These are about the
  // technology rather than about a field it is applied to, so they are the
  // right first shelf for a reader who has not picked a domain yet.
  "Artificial Intelligence",
  // Then the how-to material, written for someone arriving without the
  // background, before the domain research below.
  "Guidelines",
  "Evacuation",
  "Cultural heritage",
  "Traceability",
  "Diplomacy",
  "Sustainability",
  "Disaster response",
  "Urban infrastructure",
];

export interface Publication {
  /** A stable unique key, nothing more. It is no longer shown on the card and
   *  does not set display order — that comes from `publicationTopics` and from
   *  the order entries appear in `items`. */
  index: string;
  area: string;
  /** Filter bucket on the publications page. See `publicationTopics`. */
  topic: string;
  question: string;
  title: string;
  summary: string;
  status: string;
  /** Publication date, e.g. "May 2025". Shown on the card and report page. */
  date?: string;
  /** Link to the published report/PDF. Empty string = placeholder, not yet out. */
  url: string;
  /** Direct PDF, when the report is also distributed as one. Offered as a
   *  second action in the catalogue sheet, next to reading it on the site. */
  pdf?: string;
  /** Repository holding the report's source, when it has its own. */
  repo?: string;
  /**
   * Set on write-ups that live in a private CoLab repo. The card then says so
   * and labels the link honestly, instead of showing "Published" over a link
   * that 404s for everyone outside the org.
   */
  access?: "internal";
}

export const publications = {
  eyebrow: "Publications · Academic reports",
  heading: "The research, written up.",
  intro:
    "Each research question the CoLab takes on is written up as an academic report. Browse the catalogue by topic, pick a title to read what it asks and what it found, then open the report itself. Titles still in preparation are shelved alongside the published ones, so you can see where the work is going.",
  items: [
    // Indices 01–04 were umbrella "In preparation" cards — one per research
    // area, each promising a synthesis report that did not exist. Every one of
    // those areas is now covered by published reports below (Evacuation 07–12
    // and 27, Cultural heritage 13–15, Traceability 16, Diplomacy 17), so the
    // placeholders were removed rather than left advertising an empty link.
    // `index` is a React key and cover-art seed only — never shown — so the
    // gap is invisible and renumbering would reshuffle every cover.
    {
      // The annual review. Its body, PDF, social card and LinkedIn copy all
      // come from src/content/publications/year-in-review-2026.ts.
      index: "34",
      area: "Year in review",
      topic: "Year in review",
      question:
        "What did the CoLab build in 2026, with whom, and what can it honestly claim?",
      title:
        "Annual Review 2026: Research, Prototypes, and Partnerships at the Intersection of Emerging Technology and the Human Condition",
      summary:
        "Four cities evacuated by AI agents, a passport for artworks of uncertain origin, the femicides New York cannot count, and a new initiative with Genocide Watch to detect online genocidal incitement and answer it with counter-speech. The review reads the CoLab's year through its partnerships with Teresa Cantero (Universidad Carlos III de Madrid), the Art & Antiquities Blockchain Consortium and SDA Bocconi, the Coalition Against Trafficking in Women, and Genocide Watch; counts what the lab put in the open, from its first website to 55 public repositories and 48 live sites; sets out the monthly method that brings students onto new tools and concepts; and states what remains unvalidated. Written to be read on the site, pasted into an email, or downloaded as a PDF.",
      status: "Published",
      date: "November 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/year-in-review-2026",
    },
    {
      // The CoLab's foundational framing paper. Filed under Artificial
      // Intelligence and placed first in `items` so it leads that shelf, and
      // the catalogue, as the conceptual entry point to everything below: it
      // defines what the lab means by ethical AI before any individual
      // research report is read.
      index: "28",
      area: "Foundations",
      topic: "Artificial Intelligence",
      question:
        "What is ethical AI, and what makes any technology, or any exercise of power, ethical at all?",
      title:
        "What Is Ethical AI? Ethics, Ethical Technology, and Ethical International Relations for the Age of Intelligent Machines",
      summary:
        "The Ethical Tech CoLab's foundational paper. It traces ethics from the earliest civilizations through international affairs and human rights law to the responsible AI movement, the humanitarian sector, and the United Nations system, and defends an institutional answer: ethical AI is not a product feature but artificial intelligence whose whole lifecycle stays accountable to ethical deliberation, a human rights floor, the do no harm obligation, and the participation of those it affects. Closes with the CoLab's motivation and research philosophy.",
      status: "Published",
      date: "July 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/what-is-ethical-ai",
      pdf: "https://ethical-tech-colab.github.io/what-is-ethical-ai/pdf/What-Is-Ethical-AI-ETC-Report.pdf",
      repo: "https://github.com/Ethical-Tech-CoLab/what-is-ethical-ai",
    },
    {
      index: "06",
      area: "Research",
      topic: "Artificial Intelligence",
      question:
        "How can AI help researchers formulate rigorous research questions?",
      title: "AI-Powered Assistance in Formulating Research Questions",
      summary:
        "A survey of how AI supports researchers across the question-formulation workflow — finding gaps, generating candidate questions, summarizing the state of the art, and flagging contradictions — with guardrails against hallucinated citations and a red-team verification model. Ships with a reusable Copilot 'Researcher' prompt and a journal-credibility rubric.",
      status: "Published",
      date: "October 2025",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      // The published Google Doc is linked from the report page itself.
      url: "/publications/ai-research-assistant",
    },
    {
      // A concept report rather than a finding: the programme it describes has
      // not been run. Filed under Artificial Intelligence because the subject
      // is what artificial agents do to one another, and the card's status
      // says "Concept" so nobody reads it as a result.
      index: "29",
      area: "Research",
      topic: "Artificial Intelligence",
      question:
        "Can two isolated agents invent a grounded, auditable language through shared experience alone?",
      title:
        "Agentic Language Development: Emergent Communication Between Isolated Agents, and the Evidence That Would Prove It",
      summary:
        "Two agents, one channel that carries no human language, and shared tasks neither can finish alone. The report sets out the nursery architecture, the independent chronological ledgers each agent keeps of what it thinks a symbol means, the hash-chained and publicly anchored evidence trail behind them, and the nineteen ordered experiments that would test the whole thing. It also draws the line the field's own literature insists on: solving the task is not evidence that the messages were read, and a fluent ledger may be a story told after the fact.",
      status: "Concept",
      date: "August 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/agentic-language-development",
      repo: "https://github.com/Ethical-Tech-CoLab/agentic-language-development",
    },
    {
      // Filed under Artificial Intelligence — it is a finding about what the
      // technology costs, not about a domain it is applied to. `area` stays
      // Sustainability: that is the research area it came out of.
      index: "05",
      area: "Sustainability",
      topic: "Artificial Intelligence",
      question:
        "How large is AI's environmental footprint — and how can it be reduced?",
      title: "AI's Carbon Footprint: The Environmental Impact of AI",
      summary:
        "A CoLab report on AI's energy use across training and inference, the data-center and hardware toll, and the mitigation strategies, regulations, and policies that could bend the curve.",
      status: "Published",
      date: "May 2025",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/ai-carbon-footprint",
    },
    {
      // Filed under Artificial Intelligence: the comparison is about the
      // models themselves — what they cost, how fast they run, how accurate
      // they are — rather than about a field they are applied to.
      index: "19",
      area: "AI systems",
      topic: "Artificial Intelligence",
      question:
        "Which AI model should be selected for a task, and on what evidence?",
      title:
        "AI Model Performance: Capabilities, Accuracy, Speed, Energy Use, and Token Economics",
      summary:
        "A comparative review of frontier, open-weight, and efficient model families, separating independently verified measurement from provider marketing. Every figure carries its source, its date, and its evidence grade. Ships with a live cost-per-accepted-task calculator and a validated data layer.",
      status: "Published",
      date: "July 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/ai-models-research",
    },
    {
      // A public tool rather than an internal guide, so it carries no
      // access: "internal" and its links open for anyone. Filed under
      // Artificial Intelligence: what it reads is how a repository models
      // agentic behaviour, which is a finding about AI rather than advice on
      // doing the work.
      index: "30",
      area: "Guidelines",
      topic: "Artificial Intelligence",
      question:
        "When a repository claims to model human behaviour at scale, what is it actually modelling?",
      title:
        "The Agentic Behavior Observatory: Reading What a Repository Models, and What It Leaves Out",
      summary:
        "Paste a GitHub repository URL and get an evidence-linked read of how it models agentic behaviour, scored on six axes, every point traceable to the file and line where its signal fired. The report is what the instrument found across 22 repositories: work that models children in 19 of them and income in 3, an evaluation layer strongest exactly where the subject matter is weakest, and eight repositories whose behavioural findings rest on a model version they never name. A score is signal coverage, not a quality judgement.",
      status: "Published",
      date: "August 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/agentic-behavior-observatory",
      repo: "https://github.com/Ethical-Tech-CoLab/agentic-behavior-observatory",
    },
    {
      // The Summer 2026 cohort's synthesis report. It leads the Evacuation
      // section because it reads the whole portfolio at once and then carries
      // it past the corridor, so it is the right entry point for a reader who
      // has not met the individual prototypes yet.
      index: "27",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "How can AI inform evacuation decisions, and what happens after?",
      title:
        "After the Corridor: From AI-Informed Evacuation to Digital Public Goods for Refugee Economic Inclusion",
      summary:
        "The Summer 2026 cohort's synthesis report. It reads the five fielded evacuation prototypes and the forced-labour risk index together, states plainly what is validated and what is not, and extends the arc to the camp: the measurement, financial-modeling, and rights infrastructure that can shorten protracted displacement, grounded at Dzaleka Refugee Camp, Malawi. It also names the one thing the lab refuses to build, biometric identity for displaced people, and says why that refusal is itself a public good.",
      status: "Published",
      date: "July 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/after-the-corridor",
      pdf: "https://ethical-tech-colab.github.io/after-the-corridor-report/pdf/After-the-Corridor-ETC-Research-Report.pdf",
      repo: "https://github.com/Ethical-Tech-CoLab/after-the-corridor-report",
    },
    {
      index: "07",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "Is leaving actually safer than staying, and how would anyone know?",
      title:
        "The Evacuation Inform Index: Weighing the Risk of Leaving Against the Risk of Staying",
      summary:
        "A plain-language report on a decision support prototype that scores 104 active crises on two risks at once, keeping danger and feasibility deliberately apart so that operational difficulty cannot quietly cancel out a legal obligation. Prepared as masters research at the NYU Center for Global Affairs.",
      status: "Published",
      date: "July 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/evacuation-inform-index",
    },
    {
      index: "08",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "How dangerous is it to stay, and is leaving actually possible?",
      title:
        "The Civilian Evacuation Risk Anticipation Index: A Decision-Support Tool for Protecting Civilians During Evacuations in Armed Conflict",
      summary:
        "A plain-language report on a prototype that keeps two questions apart: how dangerous it is for civilians to remain, and whether an organised evacuation is possible at all. Separating them matters legally, because the duty to protect arises from danger, not from operational convenience.",
      status: "Published",
      date: "July 2026",
      url: "/publications/cerai",
    },
    {
      index: "09",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "What does it actually cost to move a besieged population, and what does staying cost?",
      title:
        "The Evacuation Risk and Cost Framework: Estimating the Human and Financial Cost of Civilian Evacuation in Armed Conflict",
      summary:
        "A report on a framework that scores seven weighted risk dimensions, estimates the cost of evacuating against the cost of staying, and finds the point at which those two curves cross. Calibrated against 31 documented historical operations.",
      status: "Published",
      date: "July 2026",
      url: "/publications/ercf",
    },
    {
      index: "10",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "How much does poor field information degrade an evacuation decision?",
      title:
        "The Evacuation Readiness and Uncertainty Simulator: Showing How Poor Field Information Degrades Evacuation Decisions",
      summary:
        "A report on a simulator that models what happens when planners act on incomplete intelligence. All data is synthetic and reproducible from a seed, so the mechanism rather than any particular place is what is on display.",
      status: "Published",
      // Matches erus.ts, which dates the report to the month.
      date: "July 2026",
      url: "/publications/erus",
    },
    {
      index: "11",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "How do information and demographics decide who actually leaves?",
      title:
        "The Evacuation Simulator: An Agent-Based Model of How Civilians Decide to Leave During Armed Conflict",
      summary:
        "A report on an agent-based model of household evacuation behaviour, tracing how warnings spread through a community and how age, mobility, and trust shape who reaches safety and who does not.",
      status: "Published",
      date: "July 2026",
      url: "/publications/evacuation-simulation",
    },
    {
      index: "12",
      area: "Evacuation",
      topic: "Evacuation",
      question:
        "Could a daily severity measure have shown the danger in Mariupol as it unfolded?",
      title:
        "The Mariupol Corridor Severity Model: A Daily Measure of Civilian Danger During the Siege of Mariupol, March to May 2022",
      summary:
        "A retrospective report scoring 77 days of the siege on a daily severity measure built from open sources. Conduct descriptions are attributed to their sources rather than adjudicated, and contested figures are left contested.",
      status: "Published",
      date: "July 2026",
      url: "/publications/mariupol-severity-model",
    },
    {
      index: "13",
      area: "Cultural heritage",
      topic: "Cultural heritage",
      question:
        "Can an artwork's ownership history be checked automatically, and how far should that be trusted?",
      title:
        "The Digital Provenance Passport: An Automated Assistant for Tracing the Ownership History of Artworks and Cultural Objects",
      summary:
        "A report on an assistant that assembles a provenance timeline, flags looting and valuation risk, and issues a signed record. Candid about how much of the demonstration runs on fixtures rather than live sources.",
      status: "Published",
      date: "July 2026",
      url: "/publications/digital-provenance-passport",
    },
    {
      index: "14",
      area: "Cultural heritage",
      topic: "Cultural heritage",
      question:
        "What can be established about an object's history from free public sources alone?",
      title:
        "Provenance Search: An Automated Ownership-History Check for Artworks and Cultural Objects",
      summary:
        "A report on a tool that queries seven public sources and scores confidence with a fixed, inspectable algorithm, deliberately flagging what cannot be verified rather than filling the gaps.",
      status: "Published",
      date: "July 2026",
      url: "/publications/provenance-search",
    },
    {
      index: "15",
      area: "Cultural heritage",
      topic: "Cultural heritage",
      question:
        "What is worth recording about a visit to a work of art?",
      title:
        "VANGO: A Digital Passport for Recording Visits to Works of Art",
      summary:
        "A report on a digital souvenir passport that records attendance at art experiences. It performs no provenance or authenticity checking, and the report is explicit that nothing it records is evidence of ownership or lawful origin.",
      status: "Published",
      date: "July 2026",
      url: "/publications/vango",
    },
    {
      index: "16",
      area: "Traceability",
      topic: "Traceability",
      question:
        "Where are the conditions that make forced labour likely, before any case is detected?",
      title:
        "The Forced Labor Structural Risk Index: A Country-Level Measure of the Conditions Under Which Forced Labour Becomes More Likely",
      summary:
        "A report on an index scoring 184 countries across 11 domains and 43 indicators, measuring the conditions that enable forced labour rather than counting cases. Ships with uncertainty bands and is meant to be read in tiers, not as a league table.",
      status: "Published",
      date: "December 2025",
      url: "/publications/forced-labor-structural-risk-index",
    },
    {
      index: "17",
      area: "Diplomacy",
      topic: "Diplomacy",
      question:
        "Can practitioners rehearse a multi-party negotiation against AI agents?",
      title:
        "The Diplomatic Simulator: A Multi-Party Negotiation Simulator Driven by Artificial Intelligence Agents",
      summary:
        "A report on a simulator in which AI delegations negotiate a live crisis, producing a structured record of positions, concessions, and tactics. Across every Monte Carlo trial run, no comprehensive settlement was reached.",
      status: "Published",
      date: "July 2026",
      url: "/publications/diplomatic-simulator",
    },
    {
      index: "29",
      area: "Diplomacy",
      topic: "Diplomacy",
      question:
        "What happens when the machine in a nuclear thriller is a real language model?",
      title:
        "The Only Winning Move: Rebuilding WarGames (1983) as a Playable Study of Autonomous AI Agents",
      summary:
        "A report on rebuilding the 1983 film as a browser game whose antagonist is a real language model held to a strict output contract, and on what four tracks of Monte Carlo evaluation found. Structured output turned out to be solved; the real problem was that models will not escalate, stalling a quarter of games. On owned hardware the smallest model beat every cloud model on speed and the largest returned no valid output at all.",
      status: "Published",
      date: "July 2026",
      url: "/publications/war-games",
      repo: "https://github.com/Ethical-Tech-CoLab/War-Games",
    },
    {
      index: "18",
      area: "Disaster response",
      topic: "Disaster response",
      question:
        "How fast can building damage be assessed after a disaster, and with how few labels?",
      title:
        "HASTE: High-speed Assessment and Satellite Tracking for Emergencies",
      summary:
        "A plain-language report on a satellite damage-assessment platform built by the Microsoft AI for Good Lab, used in 31 field deployments. The software is Microsoft's; only this report is the CoLab's.",
      status: "Published",
      date: "July 2026",
      url: "/publications/haste",
    },
    // ── Urban infrastructure ─────────────────────────────────────────────
    {
      // A problem definition rather than a finding: the paper's own status
      // line is "pre-proposal", and its operative recommendation is that
      // nobody price a solution yet. The card says Published because the
      // document itself is complete and public, not because the noise is.
      index: "32",
      area: "Urban infrastructure",
      topic: "Urban infrastructure",
      question:
        "How can open evidence make infrastructure noise accountable?",
      title:
        "Silencing the Span: Defining the Manhattan Bridge Rail-Noise Problem in DUMBO for a Design-Build Intervention",
      summary:
        "The B, D, N and Q trains cross the Manhattan Bridge into DUMBO roughly every 76 seconds, twenty hours a day. The MTA measured 84.65 dB(A) at a public library; a 2005 impact statement found trains 14 dB above road traffic and already over the City's clearly-unacceptable line. Nothing has been done in twenty-one years. This paper is the document that has to exist before a design can honestly be procured: what two agencies measured, who is responsible under what law, the blank cell in a 1982 statute that helps explain the inaction, thirteen questions never asked of the site, five ranked methods, and a phased procurement that puts four records requests ahead of any research. Revised after an adversarial review whose corrections are left visible, and followed by the datasets the repository built afterwards, two of which withdraw the programme's own earlier claims.",
      status: "Published",
      date: "August 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/silencing-the-span",
      repo: "https://github.com/Ethical-Tech-CoLab/manhattan-bridge-noise-dumbo",
    },
    
    // ── Practice guides ──────────────────────────────────────────────────
    {
      // The newest entry on this shelf — placed first so the Guidelines
      // list reads most-recent-to-earliest. Public repo with its own
      // GitHub Pages dashboard, so url points straight at that (no on-site
      // reader page exists for it, unlike the Cyber Dictionary below).
      index: "33",
      area: "Guidelines",
      topic: "Guidelines",
      question:
        "How do you start a project with an AI assistant without skipping the thinking?",
      title:
        "Project Startup Guide: Think in Documents, Review With a Human, Then Build",
      summary:
        "A starter kit and interactive dashboard for students and non-engineers beginning a project with AI assistance. Four Markdown documents to write before any code — concept/idea, specification, plan and backlog — each gated by a human review before work moves forward, plus a recommended free toolchain and MCP server setup. The dashboard walks the whole method step by step with progress tracking, copy-ready prompts, and downloadable templates; this repository is the source behind it.",
      status: "Published",
      date: "September 2026",
      url: "https://ethical-tech-colab.github.io/project-startup-guide/",
      repo: "https://github.com/Ethical-Tech-CoLab/project-startup-guide",
    },
    {
      // Also a public tool rather than an internal guide: no
      // access: "internal", and it sits on the Guidelines shelf because it is
      // reference material you consult while building.
      index: "31",
      area: "Guidelines",
      topic: "Guidelines",
      question:
        "What does that term mean, and where do you get open data for the thing you are building?",
      title: "The Cyber Dictionary and Database Library",
      summary:
        "Two rooms and a casebook. The dictionary defines 1,219 technology, cybersecurity and investigation terms across 15 domains in a sentence or two of plain English, written for the moment you actually looked the term up — including the agencies that investigate cybercrime, the legal process they work under, and the classification and personal-data categories that decide who may see what. The database library is 119 open data sources and open-source technologies across 12 shelves, from satellite imagery and city portals to conflict and rights data, each with what it gives you, how to reach its API, and what it costs. Twenty-four case studies — Stuxnet to the 2026 AI sandbox escapes — carry four checked references each. Search the live edition, or read the whole thing as a printed dictionary.",
      status: "Published",
      date: "September 2026",
      // Internal route (starts with "/") — rendered on-site, see the card logic.
      url: "/publications/cyber-dictionary",
      repo: "https://github.com/Ethical-Tech-CoLab/cyber-dictionary",
    },
    // The CoLab's how-to material, written for people arriving without the
    // background rather than for readers of the research. These live in the
    // Getting-Going and CloudGPU repos, both of which are PRIVATE — hence
    // access: "internal" on each, so the card says so instead of advertising
    // a link that 404s for anyone outside the org. Make those repos public
    // (or transcribe the guides on-site) and these become ordinary entries.
    // Dates are each guide's own commit date in its repo (July 2026), so the
    // cards carry a date like every other entry rather than falling back to
    // the status line.
    {
      index: "20",
      area: "Guidelines",
      topic: "Guidelines",
      question: "How does someone with no Git background start contributing?",
      title: "GitHub 101: Getting Started with Git and GitHub",
      summary:
        "A beginner's reference for Git and GitHub from day one — what the two actually are and how they differ, the key concepts, setting up, and the handful of commands that cover almost everything you will do in the first months.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/docs/github-101.md",
    },
    {
      index: "21",
      area: "Guidelines",
      topic: "Guidelines",
      question: "How does a team actually collaborate in a shared repository?",
      title: "GitHub Workflow: Branching, Pull Requests and Code Review",
      summary:
        "The collaborative loop, step by step: the GitHub flow at a glance, creating and managing branches, opening a pull request that can be reviewed, and what to look for when reviewing someone else's.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/docs/github-workflow.md",
    },
    {
      index: "22",
      area: "Guidelines",
      topic: "Guidelines",
      question: "How do you put a project on the web without paying for hosting?",
      title: "GitHub Pages 101",
      summary:
        "Publishing a free site straight from a repository, written for first-time users — no server to rent, nothing to install. Includes an honest account of what GitHub Pages can and cannot do, which is where most first attempts come unstuck.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/docs/github-pages-101.md",
    },
    {
      index: "23",
      area: "Guidelines",
      topic: "Guidelines",
      question:
        "How do you build and test a data product before you have real data?",
      title: "Creating Synthetic Data and Seeding Models: A Beginner's Guide",
      summary:
        "Generating data algorithmically rather than collecting it: why you would (developing before real data exists, forcing edge cases, sharing something realistic without privacy exposure, reproducing a dataset from a seed), and how to do it without fooling yourself about what the results mean.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/synthetic-data/SYNTHETIC_DATA_GUIDE.md",
    },
    {
      index: "24",
      area: "Guidelines",
      topic: "Guidelines",
      question:
        "How do you teach synthetic-data generation to a room of beginners?",
      title: "Synthetic Data: Training Deck",
      summary:
        "The companion training material to the synthetic-data guide — a self-contained walkthrough for running the topic as a session rather than reading it alone.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/synthetic-data/synthetic-data-training.html",
    },
    {
      index: "25",
      area: "Guidelines",
      topic: "Guidelines",
      question:
        "How can an agent do live web research from any runtime, including locked-down ones?",
      title: "tavily-research: A Portable Agent Skill for Live Web Research",
      summary:
        "A cross-agent skill wrapping the Tavily REST API — search, extract, crawl and map — with a dependency-free client in both Python and Node. It calls the API directly, so it still works where a Tavily MCP server cannot be launched, such as under IT policy that blocks local npx.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-Going/tree/main/tavily-research",
    },
    {
      index: "26",
      area: "Guidelines",
      topic: "Guidelines",
      question: "How do you get a terminal on the CoLab's GPU machine?",
      title: "Getting Started on Cloud GPU: SSH Access to the B3IQ Machine",
      summary:
        "One-time setup, about five minutes: installing cloudflared for the secure tunnel, creating an SSH key if you do not have one, and connecting from macOS, Windows or Linux.",
      status: "Internal guide",
      date: "July 2026",
      access: "internal",
      url: "https://github.com/Ethical-Tech-CoLab/Getting-started-on-CloudGPU-/blob/main/remote-gpu-how-to-guide.md",
    },
  ] as Publication[],
};

/** A single labelled link (e.g. a live demo). */
export interface DemoLink {
  label: string;
  href: string;
}

/** The deployed Avatar Storytelling kiosk, shared by the Spring 2025 cohort
 * card, the portfolio archive, and the Live Demos page so they never drift.
 *
 * This used to be a list: the kiosk plus four D-ID share links and a recorded
 * dashboard walkthrough. The share links were dropped on 2026-08-08 now that
 * the code is deployed — Many Voices is the project, and the individual D-ID
 * pieces were the way to show it before there was anything to run. Three of
 * the four are still to be folded into the kiosk's own `stories.json`; that is
 * tracked in BACKLOG §4, not by keeping the raw links on the site.
 *
 * Kept as a plain URL rather than a `demos` list so the runner frames it: it
 * is a browser kiosk, and GitHub Pages sets no X-Frame-Options, so it plays
 * in place like every other hosted demo. */
export const avatarStorytellingDemo =
  "https://ethical-tech-colab.github.io/Avatar-Impact-Stories/";

/** Past projects from earlier cohorts — the portfolio archive. */
export interface ArchivedProject {
  name: string;
  term: string;
  summary: string;
  tags: string[];
  /** Source repo URL — renders a "View code" link when expanded. */
  repo?: string;
  /** Single live-demo URL — renders a "Launch live demo" button when expanded. */
  demo?: string;
  /** Several live demos (e.g. shared videos) — rendered as links when expanded. */
  demos?: DemoLink[];
  /**
   * Route of this project's written-up report, e.g. "/publications/ercf".
   * Archived work is the most likely to be looked up for its writing rather
   * than its demo, so the report gets a link of its own here too.
   */
  publication?: string;
}

export const archivedProjects: ArchivedProject[] = [
  {
    name: "Online Grooming Prevention",
    term: "Spring 2025",
    summary:
      "Repurposing existing detection technology to identify and interrupt grooming behavior in online spaces, protecting minors on platforms where predators operate.",
    tags: ["Online safety", "Child protection", "NLP"],
  },
  {
    name: "ESG Labels & Certificates Transparency",
    term: "Spring 2025",
    summary:
      "Standardizing ESG certificates and labels into a comparable, trustworthy signal so consumers can steer their behavior toward genuinely sustainable products.",
    tags: ["Sustainability", "Consumer trust", "Standardization"],
  },
  {
    name: "AI's Carbon Footprint",
    term: "Spring 2025",
    summary:
      "Measuring the energy and carbon cost of AI systems, with guidance for lower-impact, more accountable deployment.",
    tags: ["Sustainability", "AI impact", "Policy"],
    repo: "https://github.com/Ethical-Tech-CoLab/ai-carbon-footprint",
    demo: "https://ethical-tech-colab.github.io/ai-carbon-footprint/",
    publication: "/publications/ai-carbon-footprint",
  },
  {
    name: "Generative AI for Good — Avatar Storytelling",
    term: "Spring 2025",
    summary:
      "Human-condition storytelling with culturally grounded digital-human avatars — short pieces produced with generative media.",
    tags: ["Generative AI", "Storytelling", "Media"],
    repo: "https://github.com/Ethical-Tech-CoLab/Avatar-Impact-Stories",
    demo: avatarStorytellingDemo,
  },
  {
    name: "Forced Labor Structural Risk Index",
    term: "Fall 2025",
    summary:
      "An interactive index mapping the structural conditions that enable forced labor across 184 countries on a 0–1 risk scale, with national and sub-national layers.",
    tags: ["Traceability", "Human rights", "Data"],
    repo: "https://github.com/Ethical-Tech-CoLab/forced-labor-structural-risk-index",
    demo: "https://ethical-tech-colab.github.io/forced-labor-structural-risk-index/",
    publication: "/publications/forced-labor-structural-risk-index",
  },
  {
    name: "AI Research Question Assistant",
    term: "Fall 2025",
    summary:
      "A survey and toolkit for how AI helps researchers formulate rigorous, original research questions — finding gaps, generating candidate questions, summarizing the state of the art, and flagging contradictions, with guardrails against hallucinated citations. Ships with a reusable Copilot 'Researcher' prompt and a journal-credibility rubric.",
    tags: ["LLM", "Research", "Tooling"],
    repo: "https://github.com/Ethical-Tech-CoLab/ai-research-question-assistant",
    demo: "https://ethical-tech-colab.github.io/ai-research-question-assistant/",
    publication: "/publications/ai-research-assistant",
  },
];

/** A shipped repository/product, shown on the Repositories page. */
export interface Product {
  name: string;
  repoName: string;
  /** Source repo URL. Optional — some demos (e.g. shared videos) have no repo. */
  repo?: string;
  /** Live deployed URL, if the product is running somewhere embeddable. */
  demo?: string;
  /** A set of live demos shown as links (used when there are several, or when
   * the demo isn't embeddable as an iframe). */
  demos?: DemoLink[];
  blurb: string;
  language: string;
  theme: string;
  /** Cohort term this demo came out of, e.g. "Summer 2026". Used by the
   * per-semester filter on the Live Demos page. */
  term: string;
  featured?: boolean;
  /**
   * Route of this project's written-up report, e.g. "/publications/ercf".
   * The runner links to it under the demo, so someone who has just played
   * with a tool can go straight to the research behind it.
   */
  publication?: string;
  /**
   * Set on entries whose source lives in a private CoLab repo. The poster then
   * reads "CoLab only" instead of "Live", and the runner labels its link as
   * needing sign-in, rather than offering a link that 404s for the public.
   * Mirrors the same field on Publication.
   */
  access?: "internal";
}

/** Subject rails on the Live Demos page, in the order they stack. A theme not
 *  listed here renders no rail, so a product carrying one would vanish from the
 *  catalogue — add the theme here whenever you add the first product using it. */
export const productThemes = [
  "Evacuation",
  "Cultural heritage",
  "Traceability",
  "Early warning",
  "Diplomacy",
  "Research",
  "Storytelling",
  "Urban infrastructure",
];

/** Semesters shown in the Live Demos filter, newest first. */
export const productTerms = ["Summer 2026", "Fall 2025", "Spring 2025"];

/** The research question each subject rail answers, shown above the rail's
 *  title on the Portfolio page. The first four restate the questions in
 *  `researchAreas`; the last three cover subjects that have no research area
 *  of their own. A theme with no entry here simply renders no question. */
export const productThemeQuestions: Record<string, string> = {
  Evacuation: "How can AI inform evacuation decisions?",
  "Cultural heritage":
    "How can technology support the ethical return of cultural artifacts?",
  Traceability: "How can ethical claims in supply chains be made verifiable?",
  "Early warning":
    "How can a community be warned early enough to act on the warning?",
  Diplomacy: "How can AI help practitioners rehearse high-stakes diplomacy?",
  Research:
    "How do new researchers learn to build this work, and share it openly?",
  Storytelling:
    "How can a story carry a technical risk to the people it affects?",
  "Urban infrastructure":
    "How can open evidence make infrastructure noise accountable?",
};

export const products: Product[] = [
  {
    name: "Silencing the Span",
    repoName: "manhattan-bridge-noise-dumbo",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/manhattan-bridge-noise-dumbo",
    demo: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/",
    demos: [
      {
        label: "Open the project site",
        href: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/",
      },
      {
        label: "Hear a train pass at the measured level",
        href: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/visual-review/acoustic-demo.html",
      },
      {
        label: "Train crossings and exposure by hour",
        href: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/visual-review/frequency-dashboard.html",
      },
      {
        label: "The noise canyon, drawn from open data",
        href: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/visual-review/noise-canyon.html",
      },
      {
        label: "The evidence underneath",
        href: "https://ethical-tech-colab.github.io/manhattan-bridge-noise-dumbo/research.html",
      },
    ],
    blurb:
      "The rail noise of the Manhattan Bridge, received in DUMBO, defined well enough to be procured against. Hear a train pass the Brooklyn Bridge Park dog run at the MTA\u2019s own measured levels and watch the running average settle onto the published 87.50 dB(A). Explore every B, D, N and Q crossing by hour, 1,073 on a weekday, against how many people are underneath, and find that exposure peaks at two in the afternoon, not at the morning train peak the programme had first claimed. Then read why three of the city\u2019s instruments for recording noise have no category for rail at all.",
    language: "Python",
    theme: "Urban infrastructure",
    publication: "/publications/silencing-the-span",
  },
  {
    name: "Manhattan Bridge Digital Twin",
    repoName: "manhattan-bridge-3d",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/manhattan-bridge-3d",
    demo: "https://ethical-tech-colab.github.io/manhattan-bridge-3d/",
    blurb:
      "A browser model of the Manhattan Bridge in which every dimension traces to a registered source with an explicit confidence grade. No existing 3-D model is treated as authoritative: official dimensions and archival drawings are the control geometry, and anything without a source is named as a placeholder and tied to the open question that would retire it. Rebuilt from the geometry-control document on every push, with the deploy gated on the regression suite.",
    language: "HTML",
    theme: "Urban infrastructure",
  },
  {
    name: "DUMBO District Digital Twin",
    repoName: "dumbo-district-3d",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/dumbo-district-3d",
    demo: "https://ethical-tech-colab.github.io/dumbo-district-3d/",
    blurb:
      "Walk the neighbourhood under the bridge in a browser. 381 buildings from NYC footprints joined to PLUTO, a 4,346-node pedestrian network from OpenStreetMap, 1,252 street trees from the forestry census, ferries on real routes, and the Manhattan skyline across the river, all in 446 KB of tiles. Every asset is traceable to a registered source, and 537 openly licensed photographs were reviewed by a person to prove the pipeline.",
    language: "Python",
    theme: "Urban infrastructure",
  },
  {
    name: "Agentic Language Development",
    repoName: "agentic-language-development",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/agentic-language-development",
    demo: "https://ethical-tech-colab.github.io/agentic-language-development/",
    demos: [
      {
        label: "Open the project site",
        href: "https://ethical-tech-colab.github.io/agentic-language-development/",
      },
      {
        label: "The concept in full",
        href: "https://github.com/Ethical-Tech-CoLab/agentic-language-development/blob/main/CONCEPT-IDEA.md",
      },
      {
        label: "Ledger integrity design",
        href: "https://github.com/Ethical-Tech-CoLab/agentic-language-development/blob/main/LEDGER-INTEGRITY-DESIGN.md",
      },
      {
        label: "Experiment notebook",
        href: "https://github.com/Ethical-Tech-CoLab/agentic-language-development/blob/main/EXPERIMENT-NOTEBOOK.md",
      },
    ],
    blurb:
      "Two isolated agents, one channel that carries no human language, and shared tasks neither can finish alone. Each keeps its own chronological ledger of what it believes a symbol means, hash-chained and anchored so an outsider can prove nothing was edited afterwards. Concept phase: nineteen experiments are pre-registered and none has been run, which the site says on its own front page.",
    language: "HTML",
    theme: "Research",
    publication: "/publications/agentic-language-development",
  },
  {
    name: "Agentic Behavior Observatory",
    repoName: "agentic-behavior-observatory",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/agentic-behavior-observatory",
    demo: "https://ethical-tech-colab.github.io/agentic-behavior-observatory/",
    blurb:
      "Paste a GitHub repository URL and watch it get read: six axes of agentic behaviour scored from the code itself, including whether it keeps one agent's context out of another's, every point linked to the file and line where its signal fired. The analysis runs in your browser against the public GitHub API, so nothing is uploaded and no token is needed. The population lab shows which demographic dimensions the analysed corpus models, and which nobody models at all.",
    language: "Python",
    theme: "Research",
    publication: "/publications/agentic-behavior-observatory",
  },
  {
    name: "Cyber Dictionary and Database Library",
    repoName: "cyber-dictionary",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/cyber-dictionary",
    demo: "https://ethical-tech-colab.github.io/cyber-dictionary/",
    blurb:
      "Two rooms and a casebook. A dictionary of 1,219 technology, cybersecurity and investigation terms across 15 domains, each defined in a sentence or two of plain English, a database library of 119 open data sources and open-source technologies across 12 shelves, each with what it gives you, how to reach its API, and what it costs. The search forgives typos, spacing and acronyms, and the whole collection is typeset as printed volumes you can turn the pages of.",
    language: "JavaScript",
    theme: "Research",
    publication: "/publications/cyber-dictionary",
  },
  {
    name: "Diplomatic Simulator",
    repoName: "diplomatic-simulator",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/diplomatic-simulator",
    demo: "https://ethical-tech-colab.github.io/diplomatic-simulator/live.html",
    demos: [
      {
        label: "Watch a live negotiation",
        href: "https://ethical-tech-colab.github.io/diplomatic-simulator/live.html",
      },
      {
        label: "Interactive dashboard",
        href: "https://ethical-tech-colab.github.io/diplomatic-simulator/dashboard.html",
      },
      {
        label: "Monte Carlo analysis",
        href: "https://ethical-tech-colab.github.io/diplomatic-simulator/montecarlo.html",
      },
      {
        label: "Methodology & AI use",
        href: "https://ethical-tech-colab.github.io/diplomatic-simulator/methodology.html",
      },
    ],
    blurb:
      "A multi-party AI negotiation table where each delegation argues from its own confidential 'privileged instructions.' Five crises — Arctic, Central Asia, Cyprus, South China Sea, and Iran–US Strait of Hormuz — each with a live-negotiation replay, an interactive analysis dashboard (parties' strategy, proposals, detector hits), and Monte Carlo runs over randomized conditions.",
    language: "HTML",
    theme: "Diplomacy",
    featured: true,
    publication: "/publications/diplomatic-simulator",
  },
  {
    name: "AI Models Research",
    repoName: "AI-Models-Research",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/AI-Models-Research",
    demo: "https://ethical-tech-colab.github.io/AI-Models-Research/",
    demos: [
      {
        label: "Read the handbook",
        href: "https://ethical-tech-colab.github.io/AI-Models-Research/",
      },
      {
        label: "Cost-per-accepted-task calculator",
        href: "https://ethical-tech-colab.github.io/AI-Models-Research/interactive/",
      },
    ],
    blurb:
      "A comparative review of frontier, open-weight, and efficient model families across benchmark performance, factual accuracy, latency, token economics, and energy use. Three evidence grades separate independently verified measurement from institutional research and from provider marketing, and every figure names the party that produced it. Ships with a live cost-per-accepted-task calculator over a validated data layer.",
    language: "Python",
    theme: "Research",
    featured: true,
    publication: "/publications/ai-models-research",
  },
  {
    name: "Exodus — Civilian Evacuation Risk Platform",
    repoName: "Exodus",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/Exodus",
    demo: "https://exodus-ruddy.vercel.app",
    blurb:
      "Three civilian-evacuation risk tools behind one backend and design language: a crisis map of the INFORM Severity Index with live news and conflict timelines, a seven-dimension scenario risk model, and an endangerment-and-feasibility assessment.",
    language: "TypeScript",
    theme: "Evacuation",
    featured: true,
  },
  {
    name: "Evacuation Inform Index",
    repoName: "evacuation-inform-index-carolina",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/evacuation-inform-index-carolina",
    demo: "https://ethical-tech-colab.github.io/evacuation-inform-index-carolina/",
    blurb:
      "A composite index scoring 104 active crises on the risk of staying and the risk of leaving, side by side, so the comparison between them can be argued with. Built on INFORM Severity data with live news and an ACLED conflict timeline, filterable by crisis type, and with every one of its thirteen legal citations explained — including how far each one is actually justified.",
    language: "HTML",
    theme: "Evacuation",
    featured: true,
    publication: "/publications/evacuation-inform-index",
  },
  {
    name: "Evacuation Routing Simulator",
    repoName: "India-EvacSimulation",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/India-EvacSimulation",
    demo: "https://ethical-tech-colab.github.io/India-EvacSimulation/",
    blurb:
      "An interactive simulator modeling how routing and assignment choices shape who reaches safety, with shareable scenario state and a built-in explainer walkthrough.",
    language: "HTML",
    theme: "Evacuation",
    publication: "/publications/erus",
  },
  {
    name: "Mariupol 2022 — Corridor Severity Model",
    repoName: "mariupol-evacuation-model",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/mariupol-evacuation-model",
    demo: "https://ethical-tech-colab.github.io/mariupol-evacuation-model/",
    blurb:
      "A corridor-severity model reconstructing the 2022 Mariupol evacuation, scoring the risk and viability of humanitarian corridors under siege conditions.",
    language: "HTML",
    theme: "Evacuation",
    publication: "/publications/mariupol-severity-model",
  },
  {
    name: "3D Agentic Evacuation Simulation",
    repoName: "3d-agentic-evacuation-simulation",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/3d-agentic-evacuation-simulation",
    demo: "https://ethical-tech-colab.github.io/3d-agentic-evacuation-simulation/",
    blurb:
      "Four 3-D cities you can fly through, each with a synthetic population trying to leave: Mariupol under siege, Lower Manhattan in a storm surge, the Las Vegas Strip, hurricane-zone Miami. The geography is real \u2014 OpenStreetMap buildings, each city\u2019s road network, four or five evacuation routes traced over it rather than drawn by hand, and in Lower Manhattan the subway, PATH and ferry stations, which a gale or a pre-storm shutdown can close. Agents are classified by who they are, who they travel with, and how they behave, then run a full lifecycle from unwarned to out. Institutional groups take nearly twice as long as people travelling alone; raise the hazard and the reluctant finally leave, which makes the median clearance time worse, not better.",
    language: "JavaScript",
    theme: "Evacuation",
  },
  {
    name: "Evacuation Behavior Simulator",
    repoName: "Evac-Sim-Melanie",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/Evac-Sim-Melanie",
    demo: "https://ethical-tech-colab.github.io/Evac-Sim-Melanie/",
    blurb:
      "An agent-based model of community evacuation behavior — family clusters, information-seeking, neighbor influence, and elder and child delays across an UNAWARE → SEEKING → MILLING → EVACUATING → DONE lifecycle.",
    language: "JavaScript",
    theme: "Evacuation",
    publication: "/publications/evacuation-simulation",
  },
  {
    name: "Digital Art Passport (VANGO)",
    repoName: "VANGO",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/VANGO",
    demo: "https://ethical-tech-colab.github.io/VANGO/",
    blurb:
      "A digital provenance passport for cultural artifacts, pairing verifiable credentials with collaborative cataloguing to support repatriation, attribution, and ethical stewardship.",
    language: "HTML",
    theme: "Cultural heritage",
    publication: "/publications/vango",
  },
  {
    name: "ERCF — Evacuation Risk & Cost Framework",
    repoName: "ercf",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/ercf",
    demo: "https://ercf-production.up.railway.app",
    blurb:
      "A decision-support framework estimating the human and financial cost of civilian evacuation in armed conflict, scoring scenarios across seven risk dimensions and comparing evacuating against staying.",
    language: "Python",
    theme: "Evacuation",
    publication: "/publications/ercf",
  },
  {
    name: "CERAI — Civilian Evacuation Risk Anticipation Index",
    repoName: "CERAI_AR",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/CERAI_AR",
    demo: "https://ethical-tech-colab.github.io/CERAI_AR/",
    blurb:
      "A composite index anticipating civilian risk during evacuation operations, scoring weighted categories — hazards, infrastructure, population vulnerability, information environment, and weather — with Monte Carlo sensitivity analysis, ACLED conflict-event lookup, and source-credibility tagging on every indicator, so evacuation-risk reasoning stays auditable for IHL compliance review. Built by Alana Robertson in the Summer 2026 cohort, on Teresa Cantero's doctoral research into AI and the protection and evacuation of civilians under IHL.",
    language: "HTML",
    theme: "Evacuation",
    publication: "/publications/cerai",
  },
  {
    name: "Arts Provenance Agent",
    repoName: "arts-provenance-agent",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/arts-provenance-agent",
    demo: "https://ethical-tech-colab.github.io/arts-provenance-agent/",
    blurb:
      "An x402-native agent that traces artwork provenance, flags looting and repatriation risk, and issues a signed, tamper-evident Passport for each object. This live demo runs on mock data — catalog dashboards, passport issue/verify, and a replayed agent trace.",
    language: "TypeScript",
    theme: "Cultural heritage",
    featured: true,
    publication: "/publications/digital-provenance-passport",
  },
  {
    name: "Provenance Search — Arts & Artifacts",
    repoName: "provenance-search",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/provenance-search",
    // The Pages URL is a meta-refresh stub pointing here. Framing the stub
    // would redirect inside the iframe, so link the app the redirect lands on.
    demo: "https://provenance-search-production.up.railway.app",
    blurb:
      "Traces the ownership chain of an artwork across museum collections, cultural archives and loss registries, then issues a provenance passport carrying a rule-based confidence score you can inspect rather than a verdict you have to trust. Seven sources checked, three ways to search, no sign-up.",
    language: "HTML",
    theme: "Cultural heritage",
    publication: "/publications/provenance-search",
  },
  {
    name: "Digital Passport for Artworks",
    repoName: "digital-passport-artworks",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/digital-passport-artworks",
    demo: "https://ethical-tech-colab.github.io/digital-passport-artworks/",
    blurb:
      "Upload one photograph and watch the whole chain run in order: fingerprint the image, search for a prior record, score it for forgery risk, and only once it clears — or a reviewer overrides — sign and issue the passport. Real ECDSA cryptography, entirely in the browser. Originally by Christine Lumen.",
    language: "HTML",
    theme: "Cultural heritage",
  },
  {
    name: "Forced Labor Structural Risk Index",
    repoName: "forced-labor-structural-risk-index",
    term: "Fall 2025",
    repo: "https://github.com/Ethical-Tech-CoLab/forced-labor-structural-risk-index",
    demo: "https://ethical-tech-colab.github.io/forced-labor-structural-risk-index/",
    blurb:
      "An interactive index mapping the structural conditions that enable forced labor across 184 countries on a 0–1 risk scale — with a choropleth world map, national and sub-national layers, rankings, and sources. Built by Amanda Lindsey in the Fall 2025 cohort.",
    language: "HTML",
    theme: "Traceability",
    featured: true,
    publication: "/publications/forced-labor-structural-risk-index",
  },
  {
    name: "AI Research Question Assistant",
    repoName: "ai-research-question-assistant",
    term: "Fall 2025",
    repo: "https://github.com/Ethical-Tech-CoLab/ai-research-question-assistant",
    demo: "https://ethical-tech-colab.github.io/ai-research-question-assistant/",
    blurb:
      "A survey and toolkit for how AI helps researchers move from a broad interest to a well-formed research question — finding gaps, generating candidate questions, summarizing the state of the art, and flagging contradictions, with guardrails against hallucinated citations. Ships with a reusable Copilot 'Researcher' prompt and a journal-credibility rubric. Built by the Fall 2025 cohort.",
    language: "HTML",
    theme: "Research",
    publication: "/publications/ai-research-assistant",
  },
  {
    name: "AI's Carbon Footprint",
    repoName: "ai-carbon-footprint",
    term: "Spring 2025",
    repo: "https://github.com/Ethical-Tech-CoLab/ai-carbon-footprint",
    demo: "https://ethical-tech-colab.github.io/ai-carbon-footprint/",
    blurb:
      "A report on what artificial intelligence costs the environment: energy drawn across training and inference, the data-center and hardware toll behind it, and the mitigations, regulations and policies that could bend the curve. 1,287 MWh went into training GPT-3 alone — roughly what 130 US households use in a year.",
    language: "HTML",
    theme: "Research",
    publication: "/publications/ai-carbon-footprint",
  },

  // ── Practice guides ──────────────────────────────────────────────────
  // The CoLab's how-to material, alongside the research on the Research
  // rail. These are documents rather than running demos, so the poster is
  // the guide itself rendered, and each is marked access: "internal"
  // because both source repos are private: the poster reads "CoLab only"
  // and the link says sign-in is needed rather than 404ing the public.
  // Same seven entries appear under Guidelines on the publications page.
  {
    name: "GitHub 101",
    repoName: "github-101",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/docs/github-101.md",
    blurb:
      "A beginner's reference for Git and GitHub from day one: what the two actually are and how they differ, the key concepts, setting up, and the handful of commands that cover almost everything you will do in the first months.",
    language: "Markdown",
    theme: "Research",
  },
  {
    name: "GitHub Workflow",
    repoName: "github-workflow",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/docs/github-workflow.md",
    blurb:
      "The collaborative loop, step by step: the GitHub flow at a glance, creating and managing branches, opening a pull request that can actually be reviewed, and what to look for when reviewing someone else's.",
    language: "Markdown",
    theme: "Research",
  },
  {
    name: "GitHub Pages 101",
    repoName: "github-pages-101",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/docs/github-pages-101.md",
    blurb:
      "Publishing a free site straight from a repository, for first-time users — no server to rent, nothing to install. Includes an honest account of what GitHub Pages can and cannot do, which is where most first attempts come unstuck.",
    language: "Markdown",
    theme: "Research",
  },
  {
    name: "Synthetic Data Guide",
    repoName: "synthetic-data-guide",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/synthetic-data/SYNTHETIC_DATA_GUIDE.md",
    blurb:
      "Generating data algorithmically rather than collecting it: why you would — developing before real data exists, forcing edge cases, sharing something realistic without privacy exposure, reproducing a dataset from a seed — and how to do it without fooling yourself about what the results mean.",
    language: "Markdown",
    theme: "Research",
  },
  {
    name: "Synthetic Data — Training Deck",
    repoName: "synthetic-data-training",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-Going/blob/main/synthetic-data/synthetic-data-training.html",
    blurb:
      "The companion training material to the synthetic-data guide — a self-contained walkthrough for running the topic as a session rather than reading it alone.",
    language: "HTML",
    theme: "Research",
  },
  {
    name: "tavily-research",
    repoName: "tavily-research",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-Going/tree/main/tavily-research",
    blurb:
      "A cross-agent skill wrapping the Tavily REST API — search, extract, crawl and map — with a dependency-free client in both Python and Node. It calls the API directly, so it still works where a Tavily MCP server cannot be launched, such as under IT policy that blocks local npx.",
    language: "Python · Node",
    theme: "Research",
  },
  {
    name: "Getting Started on Cloud GPU",
    repoName: "cloud-gpu-guide",
    term: "Summer 2026",
    access: "internal",
    repo: "https://github.com/Ethical-Tech-CoLab/Getting-started-on-CloudGPU-/blob/main/remote-gpu-how-to-guide.md",
    blurb:
      "Getting a terminal on the CoLab's B3IQ machine over SSH. One-time setup, about five minutes: installing cloudflared for the secure tunnel, creating an SSH key if you do not have one, and connecting from macOS, Windows or Linux.",
    language: "Markdown",
    theme: "Research",
  },
  {
    name: "War Games",
    repoName: "War-Games",
    term: "Summer 2026",
    repo: "https://github.com/Ethical-Tech-CoLab/War-Games",
    demo: "https://ethical-tech-colab.github.io/War-Games/",
    blurb:
      "A terminal thriller in the shape of WarGames (1983), reframed around a modern AI agent: the only winning move is to understand the machine. Ships with a Monte Carlo simulation harness and a written case study behind the fiction.",
    language: "JavaScript",
    theme: "Diplomacy",
    publication: "/publications/war-games",
  },
  {
    name: "Malawi Prevention Platform (MVDC)",
    repoName: "MVDC",
    term: "Summer 2026",
    repo: "https://github.com/carolina-moron/MVDC",
    demo: "https://hilarious-llama-c8e989.netlify.app",
    blurb:
      "Gathers publicly reported conflict and human-rights incidents across Malawi, classifies each against a rights-based taxonomy, traces it to a likely root cause, and matches it to the Malawian organisation best placed to respond. 258 incidents across 26 of 28 districts, with 46 response actors. The working half of the Malawi Voice Data Commons, which aims to let someone report by voice, in Chichewa, from a basic phone.",
    language: "TypeScript",
    theme: "Early warning",
    access: "internal",
  },
  {
    name: "Generative AI for Good — Avatar Storytelling",
    repoName: "avatar-storytelling",
    term: "Spring 2025",
    repo: "https://github.com/Ethical-Tech-CoLab/Avatar-Impact-Stories",
    demo: avatarStorytellingDemo,
    blurb:
      "Human-condition storytelling with culturally grounded digital-human avatars — short pieces produced with generative media, now gathered into Many Voices, a browser kiosk where a scattered grid of faces plays each survivor testimony in place. The stories are written from real-world human-trafficking and child-labour cases; the avatars are built with D-ID.",
    language: "D-ID",
    theme: "Storytelling",
  },
];

/** A cohort highlight. A plain string is a static bullet; an object with an
 * href renders as a single link; an object with `links` renders a labelled
 * group with an indented list of sub-links (e.g. a project and its demos). */
export type CohortItem =
  | string
  | DemoLink
  | { label: string; links: DemoLink[] };

export interface Cohort {
  index: string;
  term: string;
  current?: boolean;
  title: string;
  body: string;
  items: CohortItem[];
  archive?: string;
}

export const cohorts: Cohort[] = [
  {
    index: "01",
    term: "Spring 2025",
    title: "First applied research projects.",
    body: "The lab's first applied research projects, spanning online safety, sustainability, AI's footprint, and generative storytelling.",
    items: [
      "8 researchers",
      "Online Grooming Prevention",
      "ESG Labels & Certificates Transparency",
      "AI's Carbon Footprint",
      "Generative AI for Good — Avatar Storytelling",
    ],
    archive: "Full archive coming soon",
  },
  {
    index: "02",
    term: "Fall 2025",
    title: "Prototyping and partner pilots.",
    body: "Technical spikes (multi-agent harnesses, verifiable credentials, geospatial pipelines) tested against real partner needs.",
    items: [
      "8 researchers",
      "Forced Labor Structural Risk Index",
      "AI Research Question Assistant",
    ],
    archive: "Full archive coming soon",
  },
  {
    index: "03",
    term: "Summer 2026",
    current: true,
    title: "Four projects, one frontier.",
    body: "The current cohort takes four research projects from question to fielded prototype.",
    items: [
      "7 researchers",
      "Evacuation Inform Index",
      "Digital Art Passport",
      "Ethical Supply Chain & Traceability",
      "Diplomatic Simulator",
      "AI Models Research",
      {
        label: "Publications",
        links: [
          {
            label: "After the Corridor — synthesis report",
            href: "/publications/after-the-corridor",
          },
          { label: "All publications", href: "/publications" },
        ],
      },
    ],
  },
];

/** A client, collaborator, or founding partner org shown on the About page. */
export interface PartnerOrg {
  name: string;
  about?: string;
  url?: string;
  /** Path under /public (e.g. "/nyu-sps-cga-logo.jpg"); empty falls back to a monogram. */
  logo?: string;
  /**
   * Tile the logo sits on. Defaults to white, which suits most marks. Set to
   * "dark" for brands that only publish a white/light logo, which would
   * otherwise be invisible.
   */
  logoTile?: "dark";
}

export const about = {
  eyebrow: "About",
  heading:
    "Exploring technology to improve the human condition.",
  intro:
    "The NYU Center for Global Affairs launched the Ethical Tech CoLab to focus on interventions in the human condition using emerging technologies, through interdisciplinary applied research that draws on students, faculty, and partners from across NYU and industry.",
  mission: {
    label: "Mission",
    heading:
      "Achieving full human potential through technology.",
    body: "We change the conversation on how people are informed and how emerging technology is used for good — translating frontier research into working tools that institutions and communities can actually use, from speculative possibility to deployable intervention on migration, forced labor, and the rights of displaced people.",
  },
  vision: {
    label: "Vision",
    heading:
      "Technology shaped by the people it affects, not the other way around.",
    body: "Humans should be able to own their digital identity and credentials regardless of regime change, and emerging tech, used well, can measurably reduce the volume of forced labor and the precarity of refugees and IDPs.",
  },
  director: {
    label: "Lab Director",
    name: "Prof. Yorke E. Rhodes III",
    summary:
      "NYU CGA Global Economy · Cofounder of Blockchain at Microsoft · Teaching at NYU for 12 years.",
    paragraphs: [
      'Professor Rhodes currently teaches "Beyond the Brand: Harnessing Emerging Technology in Ethical Sourcing" at CGA, and works on traceability for forced labor compliance.',
      "Earlier in his career, he was an initial funding partner of ID2020, an NGO focused on decentralized humanitarian identity for refugees and displaced people in partnership with UNHCR and the World Food Program, founded during the first Syrian refugee crisis on the premise that people should be able to prove their skills, history, and education across borders.",
      "The CoLab brings together his cross-organizational work in Forced Labor and Human Trafficking with Microsoft Tech for Fundamental Rights, and collaborations with Microsoft on proof-of-human, AI, web3, censorship-resistant security, and privacy-preserving technologies such as zero-knowledge proofs.",
    ],
  },
  whatWeDo: {
    label: "What we do",
    heading: "Research, prototypes, publication.",
    items: [
      {
        index: "01",
        title: "Research & investigation design",
        body: "Papers and proposals on using AI and emerging tech for preventative interventions and awareness of forced labor.",
      },
      {
        index: "02",
        title: "Source evaluation",
        body: "Investigate and prepare data sources for interventions: job postings, online game streams, chat rooms, supply-chain signals.",
      },
      {
        index: "03",
        title: "Proofs of concept",
        body: "Build PoCs that test the effectiveness of data sources, intervention tactics, and awareness campaigns.",
      },
      {
        index: "04",
        title: "Publish & scale",
        body: "Document interventions and propose scaled-up tests with the goal of meaningfully reducing the volume of forced labor.",
      },
    ],
  },
  principles: {
    label: "Principles",
    heading: "How we work.",
    items: [
      {
        index: "01",
        title: "Field-grounded",
        body: "Every project begins with the practitioners and communities who will live with the outcome.",
      },
      {
        index: "02",
        title: "Prototype-first",
        body: "We ship working systems, not white papers, and we measure them in real conditions.",
      },
      {
        index: "03",
        title: "Open by default",
        body: "Methods, evaluations, and lessons are shared so others can extend the work.",
      },
    ],
  },
  stack: {
    label: "Stack",
    heading: "The technologies we work with.",
    body: "We compose proven infrastructure with frontier capabilities, staying curious about what's new and rigorous about what's reliable.",
    groups: [
      {
        name: "AI & ML",
        items: [
          "Large Language Models",
          "Multi-agent systems",
          "Retrieval-augmented generation",
          "Evaluation harnesses",
        ],
      },
      {
        name: "Data & Infra",
        items: [
          "Knowledge graphs",
          "Geospatial pipelines",
          "Vector databases",
          "Event streaming",
        ],
      },
      {
        name: "Trust Layer",
        items: [
          "Verifiable credentials",
          "Zero-knowledge proofs",
          "Ledger anchoring",
          "Open standards (GS1, IIIF)",
        ],
      },
      {
        name: "Product",
        items: ["React / TanStack", "TypeScript", "Design systems", "Realtime dashboards"],
      },
    ],
  },
  clients: {
    label: "Clients",
    heading: "Clients & collaborators.",
    note: "Confirmed · Spring 2025",
    // `logo` is a path under /public (drop real logo files in and set it);
    // empty logo falls back to a monogram. Add real URLs as they're confirmed.
    items: [
      {
        name: "Generative AI for Good",
        about:
          "Uses generative media for human-condition storytelling — making lived experience legible to audiences and decision-makers.",
        url: "",
        logo: "/logos/generative-ai-for-good.jpg",
      },
      {
        name: "D_ID",
        about:
          "Avatars and digital-human tooling for synthetic media, used to prototype human-condition storytelling.",
        url: "https://www.d-id.com",
        logo: "/logos/d-id.jpg",
      },
      {
        name: "Tradeverifyd",
        about:
          "Ask your supply chain anything — agentic AI that resolves suppliers across 200+ global data sources, maps ownership through tier three, and monitors exposure to forced labor and sanctions regimes. Founded as Mesur.io in 2016; rebranded in 2025.",
        url: "https://tradeverifyd.com",
        logo: "/logos/tradeverifyd.svg",
      },
      {
        name: "Rivr",
        about:
          "Twitch livestreams, keyword tags, and chat-room activity as a real-time data source for detecting at-risk behavior online.",
        url: "",
        logo: "/logos/rivr.jpg",
      },
    ] as PartnerOrg[],
  },
  summit: {
    label: "Each semester",
    heading:
      "NYU Ethical Tech Summit: collaborator talks, CoLab reviews, and new partnerships.",
  },
  foundingPartners: [
    {
      name: "NYU School of Professional Studies",
      about:
        "The NYU school that houses the Center for Global Affairs and the Ethical Tech CoLab.",
      url: "https://www.sps.nyu.edu",
      // Its own SPS lockup. This used to point at the CGA logo below, so the
      // school and the centre showed the same mark.
      logo: "/logos/nyu-sps.jpg",
    },
    {
      name: "Center for Global Affairs (CGA)",
      about:
        "NYU SPS's Center for Global Affairs — the CoLab's academic home, focused on global policy and the human condition.",
      url: "https://www.sps.nyu.edu/homepage/academics/divisions-and-departments/center-for-global-affairs.html",
      logo: "/nyu-sps-cga-logo.jpg",
    },
    {
      name: "Microsoft",
      about:
        "Technology partner across proof-of-human, AI, web3, and privacy-preserving systems such as zero-knowledge proofs.",
      url: "https://www.microsoft.com",
      logo: "/logos/microsoft.svg",
    },
  ] as PartnerOrg[],
  partners: {
    label: "Partners",
    heading: "Partners & supporters.",
    note: "Click a partner to see their logo and details.",
    // Logos auto-load from /public/logos/<slug>.<ext> (see public/logos/README).
    // `about`/`url` left blank until confirmed — the modal shows the logo + name.
    items: [
      { name: "100x", about: "", url: "", logo: "/logos/100x.jpg" },
      {
        name: "Apne Aap Women Worldwide",
        about: "",
        url: "https://apneaap.org",
        logo: "/logos/apne-aap-women-worldwide.png",
      },
      { name: "Gaia", about: "", url: "", logo: "/logos/gaia.png" },
      {
        name: "OSCE / ODIHR Anti-Trafficking",
        about:
          "Multilateral partner on anti-trafficking, platform safety, and human rights — a recurring voice at the Ethical Tech Summit.",
        url: "https://www.osce.org/odihr",
        logo: "",
      },
      // Split from a single "Coinbase & x402 Foundation" entry so each carries
      // its own mark. They remain one relationship, engaged together.
      {
        name: "Coinbase",
        about:
          "Industry partner on agentic commerce and micropayment rails, engaged through the Ethical Tech Summit.",
        url: "https://www.coinbase.com",
        logo: "/logos/coinbase.png",
      },
      {
        name: "x402 Foundation",
        about:
          "Stewards the x402 payment standard behind the CoLab's agentic-commerce and micropayment work, engaged through the Ethical Tech Summit.",
        url: "https://www.x402.org",
        logo: "/logos/x402-foundation.jpg",
      },
      // Added 2026-07-23. `about` describes what each organisation does, taken
      // from its own site — not what it does *with* the CoLab, which is not
      // confirmed yet. See BACKLOG §3 before presenting these as collaborations.
      {
        name: "Sayari",
        about:
          "Maps global corporate ownership and supply-chain relationships across more than 250 jurisdictions, surfacing hidden counterparty and compliance risk.",
        url: "https://sayari.com",
        logo: "/logos/sayari.jpg",
      },
      {
        name: "B3IQ",
        about:
          "US-based AI infrastructure: NVIDIA-powered GPU servers that buyers own, racked and run in a data center in Eugene, Oregon. B3IQ hosts the CoLab's GPU machine, which the cohort reaches over SSH for model work.",
        url: "https://b3iq.org",
        logo: "/logos/b3iq.png",
        // B3IQ only publishes a white wordmark, which the default white tile
        // would swallow.
        logoTile: "dark",
      },
      {
        name: "Art & Antiquities Blockchain Consortium",
        about:
          "A consortium working on cultural-heritage ownership and repatriation, bringing stakeholders, technologies, and cultural artifacts together.",
        url: "https://aabconsortium.org",
        logo: "/logos/art-antiquities-blockchain-consortium.png",
      },
      {
        name: "Blockchain for Social Impact",
        about:
          "A not-for-profit coalition that incubates and develops blockchain solutions addressing environmental and social challenges, convening nonprofits, governments, investors, and technologists.",
        url: "https://blockchainforsocialimpact.com",
        logo: "/logos/blockchain-for-social-impact.png",
      },
      {
        name: "The Microsoft Garage",
        about:
          "Microsoft's worldwide innovation program — local Garage sites, the Global Hackathon, and the Innovation Studio platform — where employees and customers turn experimental ideas into working projects.",
        url: "https://www.microsoft.com/en-us/garage/",
        logo: "/logos/microsoft-garage.png",
      },
      {
        name: "Tavily",
        about:
          "A web search and extraction API built for AI agents rather than people, returning clean extracted text with the source address of every result. The CoLab uses it as the restricted research engine behind the provenance work and the tavily-research agent skill.",
        url: "https://tavily.com",
        logo: "/logos/tavily.svg",
      },
    ] as PartnerOrg[],
  },
};

/** A Google Slides deck shown on the Media page. `id` is the Slides file ID
 *  from its URL; the deck must be shared "anyone with the link can view". */
export interface SummitDeck {
  id: string;
  term: string;
  title: string;
  blurb?: string;
}

/** Ethical Tech Summit — media, past events, and moments (Portfolio › Media). */
export const media = {
  eyebrow: "Media and Events · Ethical Tech Summit",
  heading: "The Summit, in the room.",
  intro:
    "Each semester the Ethical Tech CoLab convenes students, technologists, and policy practitioners for a Summit and Hackathon on the live boundary between emerging technology and global affairs.",
  threads:
    "Recurring threads: agentic systems and the future of work; verifiable supply chains under UFLPA / NDAA; online grooming and platform safety; forced labor and human trafficking; and micropayment rails for vulnerable populations and creator economies.",
  pastEvents: [
    { term: "Spring 2026 · NYC", title: "Agentic Commerce & the Human Condition", blurb: "Student-led applied work on x402, agent-to-agent micropayments, and downstream effects on vulnerable populations and creator economies. Industry roundtable on responsible deployment.", tags: ["x402", "Agentic Commerce"] },
    { term: "Fall 2025 · NYC", title: "Verifiable Supply Chains: From Compliance to Trust", blurb: "UFLPA / NDAA practitioner panel; demos of attestation patterns over the Supplychain Graph; student briefs on traceability gaps in critical-mineral pathways.", tags: ["UFLPA", "Traceability"] },
    { term: "Sept 2025 · NYC", title: "NY UN Climate Week Side Event", blurb: "Ethical Tech CoLab side event during NY UN Climate Week, connecting the CoLab's emerging-technology and human-rights work to the climate agenda.", tags: ["Climate Week", "Side Event"] },
    { term: "June 2025 · NYC", title: "NY Tech Week Side Event", blurb: "Ethical Tech CoLab gathering during NY Tech Week, convening technologists, students, and partners across the CoLab's emerging-technology and ethical-sourcing work.", tags: ["NY Tech Week", "Side Event"] },
    { term: "Spring 2025 · NYC", title: "Online Grooming, Platform Safety & Policy", blurb: "Joint session with multilateral and civil-society partners; student demos on detection patterns and trauma-informed design; closing panel on platform accountability.", tags: ["Platform Safety", "OSCE/ODIHR"] },
    { term: "Fall 2024 · NYC", title: "Forced Labor, Structural Risk & Applied Research", blurb: "Launch of student-led applied-research projects on forced-labor structural risk; introduction of the Forced Labor Structural Risk Index methodology.", tags: ["Human Rights", "FLSRI"] },
    { term: "Sept 2024 · NYC", title: "NY UN Climate Week Side Event", blurb: "Ethical Tech CoLab side event during NY UN Climate Week, bringing the CoLab's technologists and policy practitioners into the climate conversation.", tags: ["Climate Week", "Side Event"] },
    { term: "June 2024 · NYC", title: "NY Tech Week Side Event", blurb: "Ethical Tech CoLab gathering during NY Tech Week, bringing students and partners together around the CoLab's emerging-technology and human-rights work.", tags: ["NY Tech Week", "Side Event"] },
    { term: "Spring 2024 · NYC", title: "Inaugural Summit, Emerging Tech & Ethical Sourcing", blurb: "First convening of the Ethical Tech CoLab; framing session on how engineering practice can inform sourcing policy, and how policy can inform engineering boundaries.", tags: ["Inaugural", "Curriculum"] },
  ],
  decks: [] as SummitDeck[],
  gallery: [
    {
      src: "/summit/avatar-storytelling-dashboard.jpg",
      caption: "Avatar Storytelling demo dashboard",
      href: avatarStorytellingDemo,
    },
    { src: "/summit/speaker-amanda-lindsey.jpg", caption: "Speaker · Amanda Lindsey" },
    { src: "/summit/speaker-deborah-berebichez.jpg", caption: "Speaker · Deborah Berebichez" },
    { src: "/summit/speaker-ruchira-gupta.jpg", caption: "Speaker · Ruchira Gupta" },
    { src: "/summit/ai-researcher.jpg", caption: "AI Researcher track" },
    { src: "/summit/summit-floor.jpg", caption: "Summit floor" },
    { src: "/summit/working-session.jpg", caption: "Working session" },
    { src: "/summit/panel.jpg", caption: "Panel discussion" },
    { src: "/summit/student-demo.jpg", caption: "Student demo" },
    { src: "/summit/hackathon.jpg", caption: "Hackathon" },
    { src: "/summit/convening.jpg", caption: "Convening" },
    { src: "/summit/moment-1.jpg", caption: "Summit moment" },
    { src: "/summit/moment-2.jpg", caption: "Summit moment" },
  ],
};

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  /** Full LinkedIn profile URL. Shown as a link under the name. */
  linkedin?: string;
  /** An external profile/faculty page. Shown as a "Website ↗" link. */
  website?: string;
  org?: string;
  /** Path under /public, e.g. "/team/carolina.jpg". Falls back to initials. */
  photo?: string;
  /** One- or two-sentence bio shown under the name. */
  bio?: string;
  /** Cohort term this researcher belongs to, e.g. "Summer 2026". Defaults to the current cohort. */
  term?: string;
  /** URL slug for this person's /team/[slug] detail page. Omit to keep a card non-clickable (e.g. the founder). */
  slug?: string;
}

/** Cohort terms shown in the researchers dropdown, oldest first. */
export const cohortTerms = ["Spring 2025", "Fall 2025", "Summer 2026"];

export const team = {
  eyebrow: "Team",
  heading: "The people building this.",
  intro:
    "A small, selected team of graduate students working at the intersection of the human condition and emerging technology. Alongside them, faculty advisors, industry partners, and collaborators mentor, guide, and build the work together.",
  // Closing band on /team: the organisations the CoLab works with, shown as
  // logo cards. The org data itself (and the logos) lives in `about` — this is
  // only the framing copy, so the two stay in step if `about` is restored.
  //
  // Presented as one list. The `about` object still keeps founding partners,
  // clients, and partners as separate arrays (the hidden /about page renders
  // them that way), but /team draws them into a single "Partners &
  // collaborators" grid — the client/partner split was not a distinction worth
  // making to a visitor.
  orgs: {
    eyebrow: "Partners & collaborators",
    heading: "The organisations behind the work.",
    note: "Click any organisation to see their logo and details.",
  },
  founder: {
    initials: "YR",
    name: "Yorke E Rhodes III",
    role: "Founder · Lab Director",
    org: "Microsoft Director of Traceability · Cofounder, Blockchain at Microsoft",
    linkedin: "https://www.linkedin.com/in/yorkerhodes/",
    photo: "/team/yorke.jpg",
    slug: "yorke-rhodes",
    bio: "Professor Yorke Rhodes is the Microsoft Director of Traceability, Cofounder of Blockchain at Microsoft, and Cofounder of the NYU Ethical Tech CoLab. A visionary technologist and strategic leader at the intersection of blockchain innovation, artificial intelligence, and ethical systems design. As Director of Traceability, he drives transformative initiatives that enhance traceability, transparency, and trust across global ecosystems. Yorke's work spans enterprise architecture, compliance frameworks, and humanitarian tech, with a focus on applying emerging technologies to real-world challenges, from forced labor mitigation to responsible AI deployment. He is also an educator and speaker, shaping the next generation of ethical technologists through hands-on learning and thought leadership.",
  } as TeamMember,
  advisorsLabel: "Advisors",
  advisors: [
    {
      initials: "TC",
      name: "Teresa Cantero",
      role: "Advisor · Civilian Protection & IHL",
      org: "PhD Candidate, UC3M · Adjunct Professor, IE University",
      linkedin: "https://www.linkedin.com/in/teresacantero/",
      photo: "/team/teresa.jpg",
      slug: "teresa-cantero",
      bio: "Teresa Cantero is a PhD Candidate at Universidad Carlos III de Madrid, where her doctoral research is based at the Human Rights Institute “Gregorio Peces-Barba.” She is also an Adjunct Professor at IE University and a Visiting Scholar at NYU's Center for Global Affairs, and she holds an M.S. in Global Affairs from New York University. Earlier in her career she worked at Human Rights Watch in Washington, DC, and in journalism and editing.\n\nHer doctoral research examines how artificial intelligence can and should be used to enhance the protection and evacuation of civilians during armed conflict — and how such tools support or challenge existing obligations under International Humanitarian Law (IHL). The work is deliberately multidisciplinary, bridging technical AI capabilities, IHL and legal obligations, and humanitarian operational practice, and draws on evacuation case studies from Srebrenica (1995) to the siege of Mariupol (2022).\n\nAt the Ethical Tech CoLab she advises on civilian protection, forced displacement, and the responsible use of AI for the human condition — work that sits directly alongside the lab's research on evacuation, migration, and internally displaced people.",
    },
    {
      initials: "SM",
      name: "Sylvia G. Maier",
      role: "Advisor · Principal Investigator, Refugee Project",
      org: "Clinical Professor, NYU SPS Center for Global Affairs",
      linkedin: "https://www.linkedin.com/in/sylvia-maier-9b395a8/",
      website:
        "https://www.sps.nyu.edu/faculty-directory/12308-sylvia-g-maier.html",
      photo: "/team/sylvia.jpg",
      slug: "sylvia-maier",
      bio: "Dr. Sylvia G. Maier is a Clinical Professor at NYU's Center for Global Affairs (SPS), where she serves as Academic Director of the MS in Global Affairs concentration in Global Gender Studies. She holds a PhD in Political Science and an MA from the University of Southern California.\n\nHer research and teaching center on women's rights and gender equality, LGBT rights, and gender-inclusive urban planning and design, with fieldwork spanning Western Europe, Latin America, the UAE and the GCC, Iraqi Kurdistan, and Afghanistan. She has examined the politics of gendered integration and multiculturalism in Western Europe, including legal responses to honor-based violence against women. She is co-founder and deputy editor-in-chief of Women Across Frontiers, has served as VP and Director of Education Programs for The Peace Project, and previously chaired the SPS Faculty Council.\n\nAt the Ethical Tech CoLab she is Principal Investigator (PI) for the refugee project, guiding its research on displacement and the human condition.",
    },
    {
      initials: "BG",
      name: "Brianna Gabaldon",
      role: "Advisor",
      org: "Product Manager, Microsoft · NYU CGA alum",
      linkedin: "https://www.linkedin.com/in/brianna-gabaldon-328011149/",
      photo: "/team/brianna.jpg",
      slug: "brianna-gabaldon",
      bio: "Brianna Gabaldon is a Product Manager at Microsoft and an alum of NYU's Center for Global Affairs. Her work sits at the intersection of one of the most scaled-up user experiences in the world and the human condition.",
    },
    {
      initials: "NF",
      name: "Nathaniel Fossella",
      role: "Advisor",
      org: "Financial Crime Investigations Analyst, Barclays · CoLab alum",
      linkedin: "https://www.linkedin.com/in/nathaniel-fossella-2a8488249/",
      photo: "/team/nate.jpg",
      slug: "nathaniel-fossella",
      bio: "Nathaniel Fossella is a Financial Crime Investigations Analyst at Barclays and a former Ethical Tech CoLab researcher.",
    },
  ] as TeamMember[],
  residentFellowsLabel: "Staff",
  residentFellows: [
    {
      initials: "AD",
      name: "Alex Du",
      role: "Marketing & Community Lead",
      linkedin: "https://www.linkedin.com/in/alexandra-x-du/",
      photo: "/team/alex.jpg",
      slug: "alex-du",
    },
    {
      initials: "CM",
      name: "Carolina de Almeida Pernambuco Moron",
      role: "Grant Assistant",
      linkedin: "https://www.linkedin.com/in/carolina-pernambuco-moron/",
      photo: "/team/carolina.jpg",
      slug: "carolina-moron",
    },
  ] as TeamMember[],
  researchersLabel: "The Cohort",
  researchersCount: "7 researchers",
  researchers: [
    {
      initials: "CM",
      name: "Carolina de Almeida Pernambuco Moron",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/carolina-pernambuco-moron/",
      photo: "/team/carolina.jpg",
      slug: "carolina-moron",
      bio: "Carolina is a graduate student at NYU Center for Global Affairs with a concentration in Global Economy and specialization in Data Analysis and the United Nations. Highlights in her professional experience include cross-sector project and partnership management, writing English, Portuguese, and Spanish risk reports in consultancy, and redesigning strategic planning for non-profits.\n\nShe has various field experiences under diverse environments. In 2018 and 2019, Carolina lived in Nairobi, Kenya, working at a grassroots organization called Mama Africa, where she managed micro financing of 30 women entrepreneurs and led a business workshop with techniques to solve social issues. More recently, she has been working to co-develop the MVDC project, the first AI voice-based system to improve early-warning systems embedded in a human-centered approach for data governance, ethically sourced data, and bias mitigation. While she was on the ground in Malawi, she established partnerships with the government, academia, civil society, and private sector.",
    },
    {
      initials: "CL",
      name: "Christine Lumen",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/christinelumen/",
      photo: "/team/christine.jpg",
      slug: "christine-lumen",
      bio: "Christine Lumen studies the gap between how AI systems are governed on paper and how accountability actually functions in practice. Her work combines NLP, sentiment analysis, and spatial methods to measure where governance frameworks succeed or fail in real-world, often high-stakes settings: humanitarian crises, multilingual populations, and public perception of AI.\n\nHer research includes ForesightHub, a deployed early-warning pipeline for conflict and displacement signals, which she has presented at United Nations headquarters on two occasions. Other work includes a study of AI regulatory frameworks across the US, EU, and China, and research on consumer trust in autonomous vehicles. She has published in International Journal of Organizational Analysis (Emerald) and Journal of Advanced Artificial Intelligence, and will present her NLP and LLM research at an AI conference in Paris. She has also collaborated with Yale University on agricultural policy research.\n\nShe is currently pursuing an MS in Management of Technology at NYU Tandon School of Engineering, following degrees in data analytics (NYU), computer science (Miami Dade College), and international law and relations (Tallinn University of Technology).\n\nOriginally from Estonia, Christine has since lived in 12 countries, including Singapore, Australia, and Canada, and founded the nonprofit EducationX MTÜ, which raised over €100,000 to fund educational access and content in Ukraine.",
    },
    {
      initials: "AR",
      name: "Alana Robertson",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/alana-robertson-55a3b4256/",
      photo: "/team/alana.jpg",
      slug: "alana-robertson",
      bio: "Alana is currently completing her Master's at NYU Center for Global Affairs in Human Rights and International Law. She earned her undergraduate degree from the University of Edinburgh with Politics (MA). She is particularly interested in gender and sexuality issues, international humanitarian law, and the introduction of AI into the humanitarian sector.\n\nBefore joining NYU, Alana worked at the Legal Resources Centre, the oldest public interest law firm in South Africa, where she conducted extensive legal research and drafted memoranda on international human rights law spanning numerous focus areas, including anti-homosexuality legislation and sex worker rights. She co-authored an article for the Sur International Journal of Human Rights examining Big Tech's role in fuelling far-right extremism in the Global South, and contributed to two UN submissions on the impact of disinformation on the realisation of human rights in South Africa. She also prepared in-depth country of origin research to support the claims of asylum seeker clients.\n\nAlana has further legal experience in London, having worked at Peters and Peters Solicitors, where she supported casework on complex matters including a high-profile tax investigation, and most recently at Cape Law Chambers, where she gained exposure to barrister work during a multi-day arbitration involving a R25 million loan dispute.",
    },
    {
      initials: "MM",
      name: "Melanie MacKew",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/melanie-mackew",
      photo: "/team/melanie.jpg",
      slug: "melanie-mackew",
      bio: "Melanie is currently working to complete her M.S. in Global Affairs at NYU. Melanie earned her B.A. in Global and International Studies from Western Michigan University in 2021. She is particularly interested in forced migration and refugee integration. Her prior work experience includes facilitating an art program for children in Moria Refugee Camp, working with unaccompanied refugee minors in Michigan, and serving as a community liaison for a refugee employment program. Apart from school and work, Melanie has been a part of the board of a nonprofit concerned with refugee integration in Michigan and volunteered with the Literacy Center of West Michigan, where she worked with an English-learner to improve his literacy skills.",
    },
    {
      initials: "CR",
      name: "Carlos D. Ruiz",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/carlos-d-ruiz-b4b26a197/",
      photo: "/team/carlos.jpg",
      slug: "carlos-ruiz",
      bio: "Carlos D. Ruiz is a Venezuelan-born U.S. Air Force veteran who holds a Master of Science in Global Affairs with a concentration in Global Economy from New York University and a Bachelor of Arts in Economics from Fordham University.",
    },
    {
      initials: "IC",
      name: "India Clarke",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/indiaaclarke",
      photo: "/team/india.jpg",
      slug: "india-clarke",
      bio: "India is a graduate student NYU Center for Global Affairs with a concentration in Global Economy and specialization in Data Analysis. She holds a Bachelor of Arts in International Relations and Political Science from Boston University.\n\nHer professional experience includes an internship at Talis Capital in London, where she conducted due diligence and ESG analysis on early stage startups across fintech, healthtech and consumer sectors. Earlier this year, she served as a graduate consultant to the Strong Cities Network, which included conducting interdisciplinary research on violent extremism prevention, and producing a guide for practitioners and policymakers on how law enforcement and mental health professionals can collaborate in secondary violence prevention.",
    },
    {
      initials: "YR",
      name: "Yago Rocha",
      role: "Applied AI Graduate Researcher",
      term: "Summer 2026",
      linkedin: "https://www.linkedin.com/in/yagodrocha/",
      photo: "/team/yago.jpg",
      slug: "yago-rocha",
      bio: "Yago is a graduate student at NYU's Center for Global Affairs, concentrating in International Development and Humanitarian Assistance. His professional background spans both the private and international development sectors, with experience in project management, stakeholder engagement, strategic planning, and data-driven decision-making.\n\nBefore joining NYU, Yago held leadership positions in Brazil's financial sector, where he managed investment portfolios, led commercial teams, and developed strategic solutions for clients and organizations. His interest in global development led him to transition into the humanitarian field, gaining field experience in Dzaleka Refugee Camp, Malawi, where he supported initiatives focused on refugee livelihoods and financial inclusion.\n\nYago has also contributed to United Nations initiatives as a UN Volunteer and currently serves as an intern at the United Nations Development Programme (UNDP) in New York. His work and research focus on humanitarian assistance, refugee economic inclusion, international development, and the use of data and technology to support evidence-based policymaking and strengthen cross-sector collaboration. He is particularly interested in how artificial intelligence and innovative digital solutions can improve humanitarian response and sustainable development outcomes.",
    },
    {
      initials: "AS",
      name: "Alexa Shamie",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/alexa-shamie-9576591b7/",
      photo: "/team/alexa.jpeg",
      slug: "alexa-shamie",
      bio: "Alexa Shamie completed the MS in Global Security, Conflict, and Cybercrime at NYU's School of Professional Studies in December 2025, and is now a cybersecurity production analyst at Drawbridge in New York. In the Fall 2025 cohort she worked as an Ethical Tech Lab consultant and co-authored AI-Powered Research Questions, the cohort's study of AI assistance across the researcher's workflow.",
    },
    {
      initials: "MT",
      name: "Mohagani Townsend",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/mohagani-townsend-526764202/",
      photo: "/team/mohagani.jpg",
      slug: "mohagani-townsend",
      bio: "Mohagani Townsend earned a master's degree in cybercrime from New York University, having moved to New York to study, and is an emerging technology analyst at Triantha. Her research spans cyber-enabled threats, emerging technologies, and the intersection of cybersecurity, policy, and national security, with a focus on turning complex technical, legal, and operational questions into clear analysis. In the Fall 2025 cohort she co-authored AI-Powered Research Questions.",
    },
    {
      initials: "AL",
      name: "Amanda Lindsey",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/amanda-m-lindsey/",
      photo: "/team/amanda.jpg",
      slug: "amanda-lindsey",
      bio: "Amanda Lindsey works at the intersection of AI, ethical technology, and cybersecurity. In the Fall 2025 cohort she built the Forced Labor Structural Risk Index, an interactive index that scores the structural conditions enabling forced labor across 184 countries on a 0–1 scale, with national and sub-national layers, rankings, and sources. She presented the model — quantitative and geospatial methods for measuring country-level risk — at the Ethical Tech Summit, and co-authored AI-Powered Research Questions.",
    },
    {
      initials: "TB",
      name: "Taylor Badt",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/taylor-badt-57251a1b6/",
      photo: "/team/taylor.jpg",
      slug: "taylor-badt",
      bio: "Taylor Badt studied international affairs at the University of Colorado Boulder, with minors in Spanish, sociology, and political science, before graduate study at New York University. She is an analyst at JPMorganChase in New York. In the Fall 2025 cohort she worked as an Ethical Tech Lab consultant and co-authored AI-Powered Research Questions.",
    },
    {
      initials: "VJ",
      name: "Vedant Jain",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/vedantjain-vj/",
      photo: "/team/vedant.png",
      slug: "vedant-jain",
      bio: "Vedant Jain is the founding president of the NYU SPS Consulting and Business Strategy Society, which he helped build from the ground up in 2025. Through it he brought Apexon's AI Industry Day to NYU in partnership with the Wasserman Center for Career Development. In the Fall 2025 cohort he worked as an Ethical Tech consultant and co-authored AI-Powered Research Questions.",
    },
    {
      initials: "GD",
      name: "Grace Driscoll",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/grace-driscoll-5620481a8/",
      photo: "/team/grace.jpg",
      slug: "grace-driscoll",
      bio: "Grace Driscoll graduated from the College of the Holy Cross before joining New York University for the MS in Global Security, Conflict, and Cybercrime. In the Fall 2025 cohort she worked as an Ethical Tech Lab consultant and co-authored AI-Powered Research Questions, the cohort's study of AI assistance across the researcher's workflow.",
    },
    {
      initials: "PB",
      name: "Pegi Bracaj",
      role: "Applied AI Graduate Researcher",
      term: "Fall 2025",
      linkedin: "https://www.linkedin.com/in/pegi-bracaj/",
      // photo: "/team/pegi.jpg", // TODO: headshot not yet supplied
      slug: "pegi-bracaj",
      bio: "Pegi Bracaj joined the Ethical Tech CoLab with the Fall 2025 cohort, and is a co-author of AI-Powered Research Questions, the cohort's study of AI assistance across the researcher's workflow.",
    },
    {
      initials: "SS",
      name: "Smita Samanta",
      role: "Applied AI Graduate Researcher",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/smitasamanta/",
      photo: "/team/smita.jpg",
      slug: "smita-samanta",
      bio: "Smita Samanta is an MS in Global Affairs '25 (Global Economy) from New Delhi, India. In the Spring 2025 cohort she worked on Online Grooming Prevention, and her interests span venture capital, climate tech, AI, and emerging markets.",
    },
    {
      initials: "EM",
      name: "Elizabeth Matthews",
      role: "Applied AI Graduate Researcher",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/elizabethrmatthews/",
      photo: "/team/elizabeth.jpg",
      slug: "elizabeth-matthews",
      bio: "Elizabeth Matthews is an MS in Global Affairs '25 (International Relations) from Omaha, Nebraska. In the Spring 2025 cohort she led the AI's Carbon Footprint research paper and contributed to Online Grooming Prevention, focused on ethical technology policy and digital development.",
    },
    {
      initials: "RG",
      name: "Renata Gladkikh",
      role: "Applied AI Graduate Researcher",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/renatagladkikh/",
      photo: "/team/renata.jpg",
      slug: "renata-gladkikh",
      bio: "Renata Gladkikh is an MS in Global Affairs '25 (Global Economy) from Dubai, UAE. In the Spring 2025 cohort she led the AI's Carbon Footprint paper and contributed to ESG Labels & Certificates Transparency, focusing on ESG, sustainability, and the energy transition.",
    },
    {
      initials: "JH",
      name: "Jennifer Hofmann",
      role: "Applied AI Graduate Researcher",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/jennifer-hofmann-17233416b/",
      photo: "/team/jennifer.jpg",
      slug: "jennifer-hofmann",
      bio: "Jennifer Hofmann is an MS in Global Affairs '26 (Global Economy) from Marburg, Germany. In the Spring 2025 cohort she led the Online Grooming Prevention project, with interests in policy, public relations, and the global economy.",
    },
    {
      initials: "EH",
      name: "Emily Harrington",
      role: "Applied AI Graduate Researcher",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/emilyharrington22/",
      photo: "/team/emily.jpg",
      slug: "emily-harrington",
      bio: "Emily Harrington is an MS in Global Security, Conflict, and Cybercrime '25 from Rockville, MD. In the Spring 2025 cohort she contributed to Online Grooming Prevention and ESG Labels & Certificates Transparency, focused on national security, cyber threat intelligence, and OSINT.",
    },
    {
      initials: "NN",
      name: "Natasha Nagarajan",
      role: "Applied AI Graduate Researcher",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/natashanagarajan/",
      photo: "/team/natasha.jpg",
      slug: "natasha-nagarajan",
      bio: "Natasha Nagarajan is an MS in Global Security, Conflict, and Cybercrime '25 from Atlanta, Georgia. In the Spring 2025 cohort she contributed to Online Grooming Prevention, with interests in intelligence, space policy, and responsible innovation.",
    },
    {
      initials: "HZ",
      name: "Hannah Zhao",
      role: "3D Creative Designer",
      term: "Spring 2025",
      org: "Ethical Tech CoLab",
      linkedin: "https://www.linkedin.com/in/hannah-zhao-314901339/",
      photo: "/team/hannah.jpg",
      slug: "hannah-zhao",
      bio: "Artist and engineer. She uses multi-media installations and infrastructures to highlight and explore human conditions and interaction immersion.",
    },
    {
      initials: "KC",
      name: "Kirsten Co",
      role: "Strategic Advisor",
      term: "Fall 2025",
      org: "Ethical Tech CoLab",
      linkedin: "https://www.linkedin.com/in/kirsten-co/",
      photo: "/team/kirsten.jpeg",
      slug: "kirsten-co",
      bio: "Kirsten Co (MS, MBA) is a Strategic Advisor to the Ethical Tech CoLab and an alumna of the NYU SPS Center for Global Affairs, where she completed the MS in Global Security, Conflict, and Cybercrime. She also holds an MBA, awarded with distinction by Sydney Business School, and works at Microsoft in New York.\n\nShe joined the lab with the Fall 2025 cohort and is a co-author of AI-Powered Research Questions, its study of AI assistance across the researcher's workflow. She co-hosted the Ethical Tech Summit at the Microsoft Garage with Yorke Rhodes III, convening practitioners from the Enterprise Ethereum Alliance, the NYU SPS Center for Global Affairs, and the CoLab around ethical AI, cybersecurity, and responsible enterprise technology.",
    },
    {
      initials: "AD",
      name: "Alex Du",
      role: "Marketing & Community Lead",
      term: "Spring 2025",
      linkedin: "https://www.linkedin.com/in/alexandra-x-du/",
      photo: "/team/alex.jpg",
      slug: "alex-du",
      bio: "Alex Du is the Ethical Tech CoLab's Marketing & Community Lead, and joined the lab with the Spring 2025 cohort. She co-authored AI's Carbon Footprint, the cohort's report on the environmental cost of building and running large AI models, which weighs data-center energy use, cooling, and hardware against the efficiency practices and policy interventions that could reduce AI's ecological footprint.",
    },
  ] as TeamMember[],
  collaboratorsLabel: "Other Members",
  collaborators: [
    {
      initials: "AD",
      name: "Adeline Daab",
      role: "Collaborator",
      org: "NYU Gallatin",
      // No public LinkedIn profile found (searched 2026-08-08); the NYU Gallatin
      // "My Gallatin Story" feature below is the authoritative public profile.
      website:
        "https://www.facebook.com/nyugallatin/posts/my-gallatin-story-adeline-daab-ba-28-what-is-your-concentrationmy-concentration-/1436765148221804/",
      photo: "/team/adeline.jpg",
      slug: "adeline-daab",
      bio: "Adeline Daab is an undergraduate at NYU's Gallatin School of Individualized Study (BA '28). Her concentration explores the intersection of human and labor exploitation with environmental resource exploitation, and how both interact with and emerge from broader social and economic systems.\n\nShe works with Empowerment Collective, a survivor-led organization focused on ending modern slavery. She first encountered it on a gap year after high school, living and working in its fair-trade clothing shop in Kathmandu, Nepal, and joined the team after being drawn to its circular survivor-leadership framework and person-to-person, community-based model of aid. Gallatin's emphasis on collaborative learning has since moved her research and writing toward a more community-based practice, and her work has helped convene survivor leaders, business leaders, academics, and activists around modern slavery and its ties to the climate crisis, gender hierarchies, economic systems, and consumption culture.",
    },
    {
      initials: "SD",
      name: "Susan deMenil",
      role: "Collaborator",
      org: "AABC Co-Founder · Cultural Heritage Thought Leader",
      linkedin: "https://www.linkedin.com/in/susan-de-menil-8b083498/",
      photo: "/team/susan.jpg",
      slug: "susan-deminil",
      bio: "Susan de Menil is currently the founding co-president of the Art, Antiquities, and Blockchain Consortium (AABC), a nonprofit 501(c)3 that uses blockchain-based infrastructure to guide the future of cultural heritage repatriation. Since 1991, Susan has worked as the director of marketing, administration, and interior design for Francois de Menil, Architect, P.C. From 1999-2012, she served as the president and executive director of the Byzantine Fresco Foundation, the nonprofit organization that oversaw the acquisition, conservation, exhibition, stewardship, and return of frescoes that had been taken from the Church at Lysi in Cyprus. During that time, de Menil conducted in-depth ethnographic interviews with the many stakeholders in a complex international negotiation over the frescoes. Susan is the director of the forthcoming documentary on this project, 38 Pieces.\n\nIn her research and curatorial work, de Menil co-curated Angels & Franciscans: Innovative Architecture from Los Angeles and San Francisco, an exhibition which was awarded Best Architecture show by the International Association of Art Critics. The catalogue (with Bill Lacey) was published by Rizzoli. She is also co-editor of the book Sanctuary: The Spirit In/Of Architecture based on a symposium at the Menil Collection organized in conjunction with the exhibition Sanctuaries: The Last Works of John Hejduk.",
    },
  ] as TeamMember[],
};

/**
 * Display order for the single organisation grid on /team.
 *
 * `about` keeps founding partners, clients, and partners as separate arrays,
 * because /contact lists the founding partners and the preserved /about page
 * renders all three groups separately. /team flattens them into one grid, and
 * the order the CoLab wants there does not follow those groups — Tavily and
 * The Microsoft Garage are partners but sit next to a client, D_ID is a client
 * but sits after a partner.
 *
 * Rather than move organisations between the arrays (which would change what
 * /about and /contact claim about each relationship), the flat order is
 * declared here by name. Anything not listed keeps its existing relative
 * position and is appended, so adding an organisation without touching this
 * list still renders.
 */
const teamOrgOrder = [
  "NYU School of Professional Studies",
  "Center for Global Affairs (CGA)",
  "Microsoft",
  "Generative AI for Good",
  "The Microsoft Garage",
  "Tavily",
  "Tradeverifyd",
  "Sayari",
  "B3IQ",
  "Art & Antiquities Blockchain Consortium",
  "100x",
  "D_ID",
  "Apne Aap Women Worldwide",
  "Gaia",
  "OSCE / ODIHR Anti-Trafficking",
  "Coinbase",
  "Rivr",
  "x402 Foundation",
  "Blockchain for Social Impact",
];

/** Every organisation shown on /team, in the order above. */
export const teamOrgs: PartnerOrg[] = [
  ...about.foundingPartners,
  ...about.clients.items,
  ...about.partners.items,
].sort((a, b) => {
  const ia = teamOrgOrder.indexOf(a.name);
  const ib = teamOrgOrder.indexOf(b.name);
  // Unlisted organisations sort to the end, keeping their relative order.
  return (ia === -1 ? Number.MAX_SAFE_INTEGER : ia) -
    (ib === -1 ? Number.MAX_SAFE_INTEGER : ib);
});
