// ─────────────────────────────────────────────────────────────────────────
// "Annual Review 2026": the CoLab's year-end summary.
//
// Rendered three ways from this one module:
//   /publications/year-in-review-2026   the post, on a paper sheet, with
//                                       copy-for-email and the share kit
//   /print/year-in-review-2026          the printable edition; the PDF and
//                                       the "Read as book" pages are printed
//                                       from it by scripts/render-report-books.mjs
//   /print/year-in-review-2026/social-card
//                                       the 1200x630 social preview, captured
//                                       by scripts/render-social-card.mjs
//
// Sources, all as of the compile date below: the CoLab's public repositories
// (Ethical-Tech-CoLab and six selected repositories in yorkerhodes3), the
// publications catalogue in src/content/site.ts, and the July, August and
// September 2026 newsletters in public/newsletter/. Repository metrics come
// from the GitHub API. Correct a figure at its source first, then here.
//
// House style, as for every report: no em dashes, no dash ranges, no inline
// bold. Emphasis is carried by `lead` labels and by ==highlight== marks, which
// render as the lab's lime highlighter (the ::selection colour) on paper.
// ─────────────────────────────────────────────────────────────────────────

import type { TableData } from "./types";

export const YEAR_IN_REVIEW_SLUG = "year-in-review-2026";

/** The deployed site. Absolute, because the sheet is copied into email and
 *  printed to PDF, and a relative link means nothing in either. */
export const SITE_URL = "https://ethical-tech-colab.github.io/website";
export const yearInReviewUrl = `${SITE_URL}/publications/${YEAR_IN_REVIEW_SLUG}/`;

const pub = (slug: string) => `${SITE_URL}/publications/${slug}/`;
const gh = (repo: string) => `https://github.com/Ethical-Tech-CoLab/${repo}`;
const pages = (repo: string) => `https://ethical-tech-colab.github.io/${repo}/`;
const yr = (repo: string) => `https://github.com/yorkerhodes3/${repo}`;
const yrPages = (repo: string) => `https://yorkerhodes3.github.io/${repo}/`;

/** Preview art lives under public/. Paths here are public paths; the sheet
 *  prefixes the base path for the site and the full URL for email. */
const PREVIEWS = `/publications/${YEAR_IN_REVIEW_SLUG}/previews`;

// ── Types ────────────────────────────────────────────────────────────────

export interface YirImage {
  /** Public path, e.g. "/repos/CERAI_AR.jpg". */
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface YirLink {
  label: string;
  href: string;
}

/** A project told at length: its social preview, what it does, what it
 *  found, and the caveat it has to carry. A feature without a preview gets a
 *  typographic card in the poster style instead of an empty frame. */
export interface YirFeature {
  kicker: string;
  title: string;
  credit?: string;
  preview?: YirImage;
  /** Lime border and a larger title: the one feature a section leads with. */
  highlight?: boolean;
  body: string[];
  findingsLabel?: string;
  findings?: string[];
  note?: string;
  links: YirLink[];
}

export interface YirThumb extends YirImage {
  label: string;
  href: string;
}

export type YirBlock =
  | string
  | { lead: string; text: string }
  | { list: string[]; intro?: string }
  | { table: TableData }
  | { quote: string; cite?: string }
  | { feature: YirFeature }
  | { gallery: YirThumb[]; caption?: string }
  | { note: string };

export interface YirSection {
  id: string;
  number: string;
  title: string;
  /** The partner the section is written with, set under its title. */
  partner?: string;
  blocks: YirBlock[];
}

// ── The report ───────────────────────────────────────────────────────────

export const yearInReview2026 = {
  slug: YEAR_IN_REVIEW_SLUG,
  url: yearInReviewUrl,
  /** Edition label. Started at v0.4; raise it as the review is revised. */
  version: "v0.4",
  eyebrow: "Publications · Annual review",
  kicker: "NYU Ethical Tech CoLab",
  title: "Annual Review 2026",
  /** The word of the title set in the accent. */
  titleEm: "2026",
  subtitle:
    "Research, prototypes, and partnerships at the intersection of emerging technology and the human condition",
  org: "NYU SPS Center for Global Affairs × Microsoft",
  date: "November 2026",
  compiled: "29 November 2026",
  authors:
    "Prepared by the Ethical Tech CoLab. Lab Director: Prof. Yorke E. Rhodes III.",

  abstract:
    "This review records the research, prototypes, publications, and partnerships of the NYU Ethical Tech CoLab in 2026, the year the lab opened its GitHub organisation and launched its first website. Since June the lab has opened 55 public repositories, published 48 live project sites from them, added 20 reports to its publications catalogue, and placed 21 live demonstrations from its Summer 2026 cohort before the public. We organise the account around four third-party collaborations: civilian evacuation under international humanitarian law with Teresa Cantero of Universidad Carlos III de Madrid, whose evaluation framework now drives a 3D agentic evacuation simulation of four cities; digital provenance for cultural objects with the Art & Antiquities Blockchain Consortium and SDA Bocconi; femicide and gender-based violence with the Coalition Against Trafficking in Women; and, newly, an initiative with Genocide Watch to detect online hate speech and genocidal incitement and answer it with counter-speech in real time. We then describe the method the lab uses to bring graduate students onto new tools and concepts every month, survey the agent, supply-chain, and infrastructure research around the partnerships, and list the data partners the lab now relies on. As in every CoLab report, we state what has been validated and what has not.",

  stats: [
    {
      value: "55",
      label:
        "public repositories in the CoLab's GitHub organisation, founded 17 June 2026",
    },
    {
      value: "48",
      label: "live project sites published from those repositories",
    },
    {
      value: "2,320",
      label: "commits across the public repositories since June",
    },
    {
      value: "393",
      label:
        "deployments of the CoLab's first website since it went live on 29 June",
    },
    {
      value: "20",
      label: "reports added to the publications catalogue in 2026",
    },
    {
      value: "21",
      label: "live demonstrations from the seven-person Summer 2026 cohort",
    },
  ],

  sections: [
    // ── 01 ────────────────────────────────────────────────────────────
    {
      id: "introduction",
      number: "01",
      title: "The year at a glance",
      blocks: [
        "The CoLab's working method did not change in 2026: take one question about the human condition, build the smallest instrument that can answer part of it, and write down plainly what the instrument shows and what it cannot. What changed was scale and reach. The Summer 2026 cohort of seven applied researchers took four research questions to fielded prototypes, the publications catalogue grew into a library, and partner organisations began to set the questions rather than only receive the answers.",
        "The year opened with the Spring 2026 Ethical Tech Summit on agentic commerce and the human condition. It ran through a summer of evacuation, provenance, and diplomacy prototypes, a September of convenings around the 81st UN General Assembly and Climate Week NYC, and an autumn of new work on gender-based violence, supply chains, and the accountability of AI agents, closing with the start of an initiative against online genocidal incitement. The lab's monthly newsletter launched in July.",
        {
          lead: "How this review was compiled.",
          text: "Every figure here is taken, on 29 November 2026, from the CoLab's public repositories and the GitHub API, its publications catalogue, and its newsletter, and carries the caveats those sources carry. Work held in private repositories is not described. Six repositories in the Lab Director's own account are included at his selection and are marked as such.",
        },
      ],
    },

    // ── 02 ────────────────────────────────────────────────────────────
    {
      id: "numbers",
      number: "02",
      title: "The year in numbers",
      blocks: [
        "2026 is the year the CoLab put its work in the open. The Ethical-Tech-CoLab organisation was created on GitHub on 17 June; the first project repository followed on 22 June; and the lab's first website, the one this review is published on, went live on 29 June. Everything since has been built, reviewed, and published in public, which is what makes the following counts possible.",
        {
          table: {
            caption:
              "Repository and website metrics, 29 November 2026. Commit counts are for each repository's default branch; catalogue counts exclude this review.",
            headers: ["Measure", "2026"],
            rows: [
              ["GitHub organisation created", "17 June 2026"],
              ["First website live on GitHub Pages", "29 June 2026"],
              ["Website deployments since launch", "393"],
              ["Website commits and merged pull requests", "370 commits, 41 pull requests"],
              ["Public repositories (original and forks)", "55 (51 and 4)"],
              ["Live project sites published from them", "48"],
              ["Commits across public repositories", "2,320"],
              ["Primary languages", "HTML 22, JavaScript 12, Python 10, TypeScript 7, Jupyter 1"],
              ["Reports in the publications catalogue", "23, of which 20 added in 2026"],
              ["Reports readable as a book or downloadable as PDF", "22"],
              ["Live demonstrations in the catalogue", "25, of which 21 from Summer 2026"],
              ["Applied researchers, Summer 2026 cohort", "7, with two capstones defended in August"],
            ],
          },
        },
        {
          note: "Counts exclude the six repositories in the Lab Director's personal account, which together add 126 commits and six further live sites.",
        },
      ],
    },

    // ── 03 ────────────────────────────────────────────────────────────
    {
      id: "evacuation",
      number: "03",
      title: "Evacuation under international humanitarian law",
      partner: "With Teresa Cantero, Universidad Carlos III de Madrid",
      blocks: [
        "The CoLab's largest body of 2026 work answers a question posed by Teresa Cantero's doctoral research at the Human Rights Institute Gregorio Peces-Barba, Universidad Carlos III de Madrid: how can and should artificial intelligence be used to enhance the protection and evacuation of civilians during armed conflict, and in what ways does it support or challenge obligations under international humanitarian law? Teresa, an Adjunct Professor at IE University and a Visiting Scholar at the NYU Center for Global Affairs, advised the cohort's evacuation work throughout the summer.",
        "Six instruments came out of that question, each written up as a report. The Evacuation Inform Index scores 104 active crises on the risk of staying and the risk of leaving separately. The Civilian Evacuation Risk Anticipation Index keeps danger and feasibility apart, because the legal duty to protect arises from danger, not from operational convenience. The Evacuation Risk and Cost Framework is calibrated against 31 documented historical operations. A readiness and uncertainty simulator shows how poor field information degrades a decision, an agent-based model traces how households decide to leave, and a daily severity model scores all 77 days of the siege of Mariupol. Exodus joins three of the tools behind one platform, and After the Corridor, the cohort's synthesis report, carries the question past the corridor into protracted displacement at Dzaleka Refugee Camp, Malawi.",
        {
          gallery: [
            {
              src: "/repos/evacuation-inform-index-carolina.jpg",
              width: 600,
              height: 375,
              alt: "Evacuation Inform Index: a world map of active crises shaded by severity, with a crisis list and filters.",
              label: "Evacuation Inform Index",
              href: pub("evacuation-inform-index"),
            },
            {
              src: "/repos/CERAI_AR.jpg",
              width: 600,
              height: 375,
              alt: "CERAI: a composite civilian evacuation risk gauge with weighted indicator categories.",
              label: "CERAI",
              href: pub("cerai"),
            },
            {
              src: "/repos/mariupol-evacuation-model.jpg",
              width: 600,
              height: 375,
              alt: "Mariupol Corridor Severity Model: a daily severity timeline for the 2022 siege with a map of the city.",
              label: "Mariupol Severity Model",
              href: pub("mariupol-severity-model"),
            },
          ],
          caption: "Social previews from the evacuation portfolio.",
        },
        {
          feature: {
            kicker: "Highlight · Agentic simulation",
            title: "3D Agentic Evacuation Simulation",
            credit:
              "Built on Teresa Cantero's evacuation framework and the CoLab's Mariupol severity model",
            highlight: true,
            preview: {
              src: "/repos/3d-agentic-evacuation-simulation.jpg",
              width: 600,
              height: 375,
              alt: "The 3D Agentic Evacuation Simulation over downtown Miami and Brickell: thousands of coloured agents moving along four traced evacuation routes, with population, route, and condition controls in the side panels.",
            },
            body: [
              "The year's most consequential evacuation instrument is also its most agentic. Browser 3D twins of four cities, Mariupol under siege, Lower Manhattan in a storm surge, the Las Vegas Strip, and hurricane-zone Miami, each carry a synthetic population that has to get out, choosing between four or five evacuation routes traced over the city's real OpenStreetMap road network. Lower Manhattan adds its subway, PATH, and ferry stations as transit exits that weather or a pre-storm shutdown can close.",
              "Every agent is classified on three axes: who they are, who they travel with (alone, family, an ad hoc group, or an institution that cannot self-evacuate), and how they behave (prompt, information-seeking, wait-and-see, reluctant, or a returner who goes back). The question it answers is not how many people got out, but how long until most of them did, who is still inside when a route closes, and what happens when everyone picks the same road.",
              "Its intellectual frame is Teresa Cantero's six-part evacuation checklist: civilian population, actors, transportation, threats and challenges, political, and destination. The project's own explainer maps every item on that checklist to what the model represents, simplifies, or leaves out, so a reader can see exactly where the simulation stops and the legal and humanitarian questions continue.",
            ],
            findingsLabel: "What the model shows",
            findings: [
              "==Institutional groups that cannot self-evacuate take nearly twice as long to clear as people travelling alone.==",
              "Raise the hazard and the reluctant finally leave, which makes median clearance time worse, not better.",
              "On the Las Vegas Strip, modelling visitors rather than county residents moves the vulnerable share from 45.4 percent to 21.0 percent, and median clearance from 3.03 hours to 2.68 hours.",
              "Mariupol carries real inputs: 45,544 building locations, 783 UNITAR/UNOSAT verified damage points, and five emergency-zone cohorts covering 37,663 people.",
            ],
            note: "Open data and non-operational: a planning and teaching artifact. No agent corresponds to a real person, and nothing in it is an evacuation plan for any of these cities. The agent model descends from Google Cloud's open-source Race Condition, adapted through the CoLab fork race-condition-mod.",
            links: [
              { label: "Run the simulation", href: pages("3d-agentic-evacuation-simulation") },
              {
                label: "Evacuation, explained simply",
                href: `${gh("3d-agentic-evacuation-simulation")}/blob/main/docs/EVACUATION_EXPLAINER.md`,
              },
              { label: "After the Corridor", href: pub("after-the-corridor") },
            ],
          },
        },
        { quote: "A route is only fast until everyone picks it.", cite: "3D Agentic Evacuation Simulation" },
      ],
    },

    // ── 04 ────────────────────────────────────────────────────────────
    {
      id: "provenance",
      number: "04",
      title: "Provenance for cultural objects",
      partner:
        "With the Art & Antiquities Blockchain Consortium and SDA Bocconi",
      blocks: [
        "The second research question asks how technology can support the ethical return of cultural artifacts. The CoLab pursues it with the Art & Antiquities Blockchain Consortium (AABC), whose co-founder Susan de Menil collaborates with the lab, and through the Digital Passport for Artworks research programme that AABC runs with SDA Bocconi.",
        "Four prototypes came out of the summer cohort. The Arts Provenance Agent traces an object's ownership history, flags looting, repatriation, and valuation risk, and issues a signed, tamper-evident passport as a verifiable credential, grounding every claim in an allowlist of authoritative sources. Provenance Search checks seven free public sources and scores confidence with a fixed, inspectable algorithm rather than a model's judgement. Christine Lumen's Digital Passport for Artworks runs fingerprinting, prior-record search, forgery-risk scoring, and real ECDSA signing entirely in the browser. VANGO records visits to works of art and, as its report insists, proves nothing about ownership.",
        {
          gallery: [
            {
              src: "/repos/arts-provenance-agent.jpg",
              width: 600,
              height: 375,
              alt: "Arts Provenance Agent: tracked objects including the Euphronios Krater, the Benin Bronze Plaque, and the Rosetta Stone, each with a risk score and repatriation status.",
              label: "Arts Provenance Agent",
              href: pub("digital-provenance-passport"),
            },
            {
              src: `${PREVIEWS}/provenance-search.jpg`,
              width: 600,
              height: 375,
              alt: "Provenance Search: the headline 'Every artwork carries its history. We make it visible.' on a cream page.",
              label: "Provenance Search",
              href: pub("provenance-search"),
            },
            {
              src: `${PREVIEWS}/digital-passport-artworks.jpg`,
              width: 600,
              height: 375,
              alt: "Digital Passport for Artworks: a prototype page describing one upload running through fingerprints, similarity search, and signing.",
              label: "Digital Passport for Artworks",
              href: pages("digital-passport-artworks"),
            },
          ],
          caption: "Social previews from the provenance portfolio.",
        },
        {
          feature: {
            kicker: "Consolidation · AABC × SDA Bocconi",
            title: "DPA: one passport, one score, one disclosure model",
            preview: {
              src: `${PREVIEWS}/dpa.jpg`,
              width: 1200,
              height: 600,
              alt: "DPA social preview: the title Digital Passport for Artworks beside its five role chips (public, source community, museum, enforcement, holder) and two score cards. The Bura askos scores 58 and is structurally uncovered; the Getty Bronze scores 28 and is well covered.",
            },
            body: [
              "In August the lab consolidated five separate prototypes from the AABC and SDA Bocconi programme into a single working monorepo, with 342 tests passing across ten packages and a live site. A passport here is neither a certificate of authenticity nor a title deed. It is one signed record that can be shown to five different roles, from the public and museums to enforcement and source communities, without trusting anyone downstream to redact it correctly.",
              "Its central finding is counterintuitive: ==a score of 58 can be worse than a score of 28.== The Getty Bronze scores 28 and is well covered, because the registers that ought to hold it looked and found consistent records. The Bura askos scores 58 and is structurally uncovered, because no register could ever have named an object from an unrecorded excavation. A score shown without its coverage class does not merely lose information; it inverts.",
            ],
            note: "Everything on the site runs on committed fixtures: the scores are computed by the real scorer over real cited sources, but no live register is queried and nothing is written to any chain. A capture stage was added at AABC's request and is not yet wired into the pipeline.",
            links: [
              { label: "Open DPA", href: pages("DPA") },
              { label: "Source", href: gh("DPA") },
            ],
          },
        },
        {
          lead: "Turnstone.",
          text: "Where DPA finds that an object was never recorded, capture is the only stage that can create a record. Turnstone, begun in August, guides photogrammetry of statues, vessels, and fragments with a quality rubric transcribed from DPA's ten dimensions, so a 3D model carries a machine-readable statement of what it may be relied upon for. Every number is computed from actual pixels, and its research pass ran 92 Tavily queries with licences verified at source.",
        },
      ],
    },

    // ── 05 ────────────────────────────────────────────────────────────
    {
      id: "gender-based-violence",
      number: "05",
      title: "Femicide and gender-based violence",
      partner: "With the Coalition Against Trafficking in Women (CATW)",
      blocks: [
        {
          feature: {
            kicker: "Partner platform · CATW",
            title: "GBV Patterns",
            highlight: true,
            preview: {
              src: `${PREVIEWS}/gbv-patterns.jpg`,
              width: 1200,
              height: 600,
              alt: "GBV Patterns social preview: the headline Femicide in New York State over a dark field of drawn silhouettes of women and men around a globe of points, with the Ethical Tech CoLab and Coalition Against Trafficking in Women logos.",
            },
            body: [
              "Many countries now name femicide in criminal law. No US state does. GBV Patterns, built by the CoLab with the Coalition Against Trafficking in Women, is an advocacy and research platform that looks at the world and lands on New York, which has the data, the courts, and the advocates to become the first US state to name femicide in law, including the killing of women in the sex trade.",
              "New York counts domestic-violence homicides by borough and relationship, but a woman killed by a buyer, a pimp, or a trafficker has no category to be counted in. ==The number of such deaths is unknown, not zero.==",
              "The platform puts the surrounding evidence on one screen: live charts from NYPD domestic-violence records on NYC Open Data, about 484,000 incidents in 2020 and 2021; CATW's 2022 map of 141 geolocated sex-buyer reviews across ten regions, rebuilt as an open layer with review text and images excluded; a statewide enforcement record; the German Invisible Men method adapted to New York, under a collection protocol CATW signs before any forum is read; and CATW's five desired outcomes, each scored built, partial, or not started.",
            ],
            findingsLabel: "Principles the platform holds to",
            findings: [
              "Every number traces to a public source, and the sources page says which.",
              "Patterns, not profiles: no victim or perpetrator is named, and case-level data appears only through its owner's own views.",
              "Unknown is not zero. Where no count exists, the platform says so.",
              "Nothing asked for is dropped: everything not yet built stays on the backlog with what it needs.",
            ],
            note: "First shown at the Ethical Tech Summit on 20 November 2026. If you or someone you know needs help: New York City 24-hour HOPE hotline 1-800-621-4673; National Domestic Violence Hotline 1-800-799-7233.",
            links: [
              { label: "Open GBV Patterns", href: pages("GBV-patterns") },
              { label: "About CATW", href: "https://catwinternational.org/" },
            ],
          },
        },
      ],
    },

    // ── 06 ────────────────────────────────────────────────────────────
    // The initiative's aim is as described by the Lab Director (29 Nov 2026).
    // Nothing has been built or evaluated yet; keep every sentence here at
    // that level until a concept document exists to cite.
    {
      id: "genocide-watch",
      number: "06",
      title: "Beginning: AI against genocidal incitement",
      partner: "With Genocide Watch",
      blocks: [
        {
          feature: {
            kicker: "New initiative · Genocide Watch",
            title: "Detect incitement, answer it in real time",
            credit: "Beginning as 2026 closes",
            highlight: true,
            body: [
              "With Genocide Watch, the CoLab is beginning an initiative to develop artificial intelligence tools that ==detect online hate speech and genocidal incitement and respond with counter-speech in real time.==",
              "Genocide Watch was founded by Gregory H. Stanton, whose Ten Stages of Genocide model is widely used to recognise the processes that precede mass atrocity. In that model, dehumanising hate propaganda and polarising speech come early, which is why speech is where prevention can begin, and why it now has to watch the places that speech travels fastest.",
            ],
            findingsLabel: "Questions the work has to answer first",
            findings: [
              "How often a detector is wrong, in which languages and dialects, and about whom. A false accusation of incitement is itself a harm.",
              "Who decides before anything is said in reply. In the CoLab's Mawu referral design, a human decides every referral.",
              "Whether counter-speech reduces harm, measured rather than assumed, and how a reply avoids amplifying what it answers.",
              "How the system itself could be turned to surveillance or censorship, assessed before it is built.",
            ],
            note: "Beginning. No tool has been built or evaluated, and this review makes no claim about accuracy or effect.",
            links: [
              { label: "Genocide Watch", href: "https://www.genocidewatch.com/" },
            ],
          },
        },
        "The lab brings method already in hand. Mawu, from the Malawi Voice Data Commons, routes reported incidents to responders with consent gates and a human decision on every referral. Energy Cyber Society runs a town of language-model agents that verify the day's news against primary sources and argue about it. NameBridge, in the Fraternity programme, began with a threat model, a data-protection pre-assessment, data rules, and an ethics-review analysis rather than code. And the Ariane 501 lab is a standing reminder for any detector: a million green tests of the wrong world can all pass.",
      ],
    },

    // ── 07 ────────────────────────────────────────────────────────────
    {
      id: "method",
      number: "07",
      title: "A method for getting started, every month",
      blocks: [
        "The CoLab's researchers are graduate students in global affairs, not software engineers. Most arrive without Git, without a terminal, and without the statistical vocabulary the work needs. In 2026 the lab built a repeatable way to bring them up to speed: a short helper guide for each tool, a hands-on lab for each new concept, and one written method for starting any project, released ==roughly once a month==, so that each cohort meets a new idea while it is building rather than before.",
        {
          table: {
            caption: "The 2026 teaching cadence.",
            headers: ["Month", "Tooling", "Concept"],
            rows: [
              [
                "July",
                "GitHub 101, GitHub Workflow, and GitHub Pages 101; SSH access to the CoLab's GPU machine at B3IQ; the tavily-research agent skill",
                "Synthetic data and seeding, with a training deck",
              ],
              [
                "August",
                "usage-calc, which measures what an AI-assisted project actually cost in requests, tokens, money, and time",
                "The Cyber Dictionary and Database Library, a plain-English vocabulary with a catalogue of open data sources",
              ],
              [
                "September",
                "Model Context Protocol servers, taught live at Trace the Unseen",
                "The Project Startup Guide: think in documents, review with a human, then build",
              ],
              [
                "October",
                "The 37-Second Blind Spot, a research site and hands-on lab on Ariane 501",
                "Monte Carlo testing, and the limits of AI evaluation",
              ],
              [
                "November",
                "The Resilience Atlas, a teaching edition with a lab and discussion questions",
                "Reverse stress testing",
              ],
            ],
          },
        },
        {
          lead: "Project Startup Guide.",
          text: "Four Markdown documents before any code: a concept and idea, a specification, a plan, and a backlog, each gated by a human review before work moves on. The guide codified a practice the lab was already using: Agentic Language Development and the Sovereign Agent Trust Mesh were written concept-first in August, before it was published. Frontier Half-Life, Wayfinder, and Neocloud Supply OS have followed it explicitly since, and the first two start at version 0.4, so the version says honestly how far the work has come.",
        },
        {
          lead: "Monte Carlo simulation.",
          text: "Running a model thousands of times over randomised inputs, to see the spread of outcomes rather than a single answer, is now standard across at least eight CoLab repositories: CERAI's sensitivity analysis, the Evacuation Readiness and Uncertainty Simulator, the Diplomatic Simulator's randomised crisis runs, the War Games harness, the Forced Labor Structural Risk Index, Silencing the Span, Commons Collective, and the Ariane 501 lab. The Ariane lab, which ran 1,600,000 seeded synthetic test opportunities, teaches the method's limit as well as its power: ==a million tests of the wrong world can all pass.==",
        },
        {
          lead: "Reverse stress testing.",
          text: "The Resilience Atlas teaches the inverse of forecasting: start with an outcome that must not fail, work backward to the disruptions that could cause that failure, then test whether proposed recovery actions actually help. It is teaching material rather than a validated operational tool, and says so. The idea already appears in the working documents of Fraternity, Frontier Half-Life, and Neocloud Supply OS.",
        },
        {
          lead: "Does it work?",
          text: "At Trace the Unseen in September, around sixty people who had never touched a Model Context Protocol server in the morning were demonstrating working supply-chain risk tools by the afternoon. Across the year a cohort of seven graduate researchers shipped 21 live demonstrations and wrote each one up, and two members defended capstones built on CoLab projects.",
        },
      ],
    },

    // ── 08 ────────────────────────────────────────────────────────────
    {
      id: "portfolio",
      number: "08",
      title: "Across the wider portfolio",
      blocks: [
        {
          lead: "What ethical AI means.",
          text: "What Is Ethical AI?, published in July, is the lab's foundational paper. It traces ethics from the earliest civilisations through international affairs and human rights law to the responsible AI movement, and defends an institutional answer: ethical AI is artificial intelligence whose whole lifecycle stays accountable to ethical deliberation, a human rights floor, the do no harm obligation, and the participation of those it affects.",
        },
        {
          lead: "Reading what agents model.",
          text: "The Agentic Behavior Observatory reads how a repository models agentic behaviour, scoring six axes with every point linked to the file and line where its signal fired. Across 22 repositories it found children modelled in 19 and income in 3, an evaluation layer strongest exactly where the subject matter is weakest, and eight repositories whose behavioural findings rest on a model version they never name.",
        },
        {
          lead: "Agents that must agree.",
          text: "The Diplomatic Simulator sets AI delegations, each with confidential instructions, to negotiate five crises; across every Monte Carlo trial, no comprehensive settlement was reached. The Only Winning Move rebuilt WarGames (1983) around a real language model and found structured output effectively solved, while the models' reluctance to escalate stalled a quarter of games.",
        },
        {
          lead: "Can Agents Develop Their Own Language?",
          text: "Agentic Language Development asks whether two isolated agents can invent a grounded, auditable language through shared experience, using a controlled non-human symbol channel and independently maintained language ledgers. It sets out nineteen planned experiments and is in foundation implementation; no experiment results are claimed. For pretrained language models, the question concerns a new shared external protocol, not language acquisition by language-naive agents.",
        },
        {
          lead: "Agents in a town.",
          text: "Energy Cyber Society, launched in November, is a virtual town of fifteen language-model residents who read the day's energy-sector cybersecurity news, verify it against primary sources, and argue about it, producing a ten-line executive brief, a broadsheet, or a risk check for the reader's own organisation.",
        },
        {
          lead: "The economics of the frontier.",
          text: "AI Models Research separates independently verified measurement from provider marketing and ships a cost-per-accepted-task calculator. Frontier Half-Life, a v0.4 review draft published in November, tests the six-month open-model equivalency hypothesis and its consequences for frontier labs, neoclouds, and energy demand. Commons Collective, a September discussion draft, proposes collective bargaining institutions for the AI data commons.",
        },
        {
          lead: "Supply chains.",
          text: "Felementum, launched in November, is a 3D explorer for N-tier supply chains, following materials from manufacturers through integrators, component makers, and refiners down to the mines, surfacing systemic suppliers and single-country dependencies on synthetic company data. The Forced Labor Structural Risk Index, which scores 184 countries across 43 indicators, remains the lab's reference measure. Neocloud Supply OS, independent work from the Director's account, extends these themes into a proposed agent-first supply chain for AI infrastructure; its demonstration is simulated and no production system is claimed.",
        },
        {
          lead: "The public realm.",
          text: "Silencing the Span defines the Manhattan Bridge rail-noise problem in DUMBO well enough to be procured against: trains cross about every 76 seconds, the MTA measured 84.65 dB(A) at a public library, and the 1982 state statute covering elevated structures left their sound level blank. Source-governed digital twins of the Manhattan, Brooklyn, and Williamsburg bridges and the DUMBO district, and Plumb, for measured and verifiable photographs of landmarks, sit alongside it.",
        },
        {
          gallery: [
            {
              src: `${PREVIEWS}/energy-cyber-society-thumb.jpg`,
              width: 600,
              height: 375,
              alt: "Energy Cyber Society: a pixel-art town of labelled buildings, including a newsroom, threat lab, and press review, with resident agents walking between them.",
              label: "Energy Cyber Society",
              href: pages("energy-cyber-society"),
            },
            {
              src: `${PREVIEWS}/felementum-thumb.jpg`,
              width: 600,
              height: 375,
              alt: "Felementum: a 3D cloud of coloured supply-chain nodes in tiers, with the tagline 'See the whole supply chain, from finished product to the mine'.",
              label: "Felementum",
              href: pages("felementum"),
            },
            {
              src: `${PREVIEWS}/silencing-the-span-thumb.jpg`,
              width: 600,
              height: 375,
              alt: "Silencing the Span: a black and white photograph of the Manhattan Bridge overlaid with a wireframe of its structure.",
              label: "Silencing the Span",
              href: pub("silencing-the-span"),
            },
          ],
          caption: "Social previews from across the portfolio.",
        },
      ],
    },

    // ── 09 ────────────────────────────────────────────────────────────
    {
      id: "directors-workbench",
      number: "09",
      title: "From the Director's workbench",
      blocks: [
        "Six repositories in the Lab Director's own GitHub account extend CoLab threads into agent trust, publishing, and AI infrastructure. They are independent work informed by the lab rather than cohort output, and several were built with the CoLab's design system and its Project Startup Guide.",
        {
          feature: {
            kicker: "Concept approved · November 2026",
            title: "Wayfinder: your agent, your rules",
            preview: {
              src: `${PREVIEWS}/wayfinder.jpg`,
              width: 1200,
              height: 630,
              alt: "Wayfinder social preview: 'Your agent. Your rules.' beside a small ontology graph linking a person to a lease, a mandate, a passport, and a consent rule through a gate marked 'ledger before action'.",
            },
            body: [
              "A personal AI agent that acts for its person from a small, typed model of their world, an ontology, and writes every step to a personal ledger, so the person can see what it believed, what it shared, what it did, and why. Its concept, specification, and plan were approved through the Project Startup Guide in November; it is designed to run on the open-source TrustGraph runtime and is now building its first milestone. A simulation dashboard and a two-sided negotiation screen are synthetic and deterministic.",
            ],
            links: [
              { label: "Open Wayfinder", href: yrPages("agentic-ontology") },
              { label: "Source", href: yr("agentic-ontology") },
            ],
          },
        },
        {
          feature: {
            kicker: "Fork · AI infrastructure",
            title: "teardown-3D: a Lenovo AI rack you can take apart",
            preview: {
              src: `${PREVIEWS}/teardown-lenovo-rack.jpg`,
              width: 1200,
              height: 675,
              alt: "teardown-3D: a closed 42U AI rack in the centre, with a rack elevation, power draw, bill of materials, and risk-signal panels around it.",
            },
            body: [
              "teardown, by elvarofficial, is a Claude Code skill that turns any machine into a 3D simulator you can take apart. The Director's fork adds a BOM-driven Lenovo AI rack teardown: a 42U rack that explodes down to GPUs, memory, fans, and power supplies, with a swappable bill of materials, a view of an adjacent rack row, and external risk signals that highlight the affected parts.",
            ],
            note: "Risk signals in the demo are fictional and rack presets are illustrative, not certified order BOMs. Lenovo is a trademark of Lenovo; no affiliation or endorsement is implied.",
            links: [
              { label: "Open the teardown", href: yrPages("teardown-3D") },
              { label: "Source", href: yr("teardown-3D") },
            ],
          },
        },
        {
          lead: "The Human Choice.",
          text: "An AI, power, and dignity field guide, published in August, written for the CoLab, AI-2040 discussions, public salons, and briefings around the UN General Assembly. It is built on DAPPR, an interpretive framework of dignity, agency, plurality, power, and reversibility, and includes a fourteen-week course studio.",
        },
        {
          lead: "Sovereign Agent Trust Mesh.",
          text: "A prototype, begun in August, that joins Google's SAM mesh transport with the ERC-8004 agent registry and ERC-8226 mandates, so that agents can establish across organisational boundaries who owns an agent, what authority it holds, and what proof exists. Its first two phases are complete, with call attestation covered by 41 tests.",
        },
        {
          lead: "Neocloud Supply OS.",
          text: "An agent-first operating-system concept for a neocloud's entire supply chain, signed off at concept stage in November with its specification awaiting review. Its static demo includes an agentic simulation modelled on the CoLab's 3D evacuation simulation, running an agent-native and a legacy operation side by side through 16 disruptions.",
        },
        {
          lead: "PageTurn Book.",
          text: "A framework-neutral book reader that keeps text as native HTML, using CoLab publications such as What Is Ethical AI? and After the Corridor as its reference fixtures.",
        },
      ],
    },

    // ── 10 ────────────────────────────────────────────────────────────
    {
      id: "convenings",
      number: "10",
      title: "Convenings: the work leaves the building",
      blocks: [
        {
          table: {
            headers: ["When", "Convening", "What happened"],
            rows: [
              [
                "Spring",
                "Ethical Tech Summit: Agentic Commerce and the Human Condition",
                "Student-led work on x402 and agent-to-agent micropayments, and their effects on vulnerable populations and creator economies.",
              ],
              [
                "July",
                "Newsletter launch",
                "The first monthly edition, featuring HASTE, the Microsoft AI for Good Lab's newly open-sourced satellite damage-assessment platform.",
              ],
              [
                "August",
                "Two capstones defended",
                "Carolina de Almeida Pernambuco Moron on Mawu, an early-warning and referral framework for Malawi with 267 verified incidents across 27 of 28 districts; Alex Du on human rights due diligence and the limits of good-level transparency.",
              ],
              [
                "9 September",
                "Institutions for the Intelligence Age",
                "The opening reading salon, with Microsoft Research and the RadicalxChange Foundation.",
              ],
              [
                "14 and 15 September",
                "Microsoft Global Hackathon",
                "A selected NYU group built alongside Microsoft employees at the Microsoft Garage in New York.",
              ],
              [
                "23 September",
                "Centering Human Dignity in the Age of AI",
                "A full-day side event on the margins of the 81st UN General Assembly at Microsoft's New York office, hosted by the Lab Director and co-sponsored by the CoLab.",
              ],
              [
                "25 September",
                "Trace the Unseen: Climate Intelligence Build Day",
                "Around sixty builders at the Microsoft Garage in Soho with The AI Collective, for Climate Week NYC. First place: Follow the Public Dollar, by CoLab researchers India Clarke and Lola Crane-Flores.",
              ],
              [
                "20 November",
                "Ethical Tech Summit",
                "GBV Patterns shown for the first time.",
              ],
            ],
          },
        },
      ],
    },

    // ── 11 ────────────────────────────────────────────────────────────
    {
      id: "partners",
      number: "11",
      title: "Partners we work with",
      blocks: [
        "The CoLab's founding partners are the NYU School of Professional Studies, its Center for Global Affairs, and Microsoft. In 2026 the work also depended on research partners who set questions and data partners the lab now uses every week.",
        {
          table: {
            headers: ["Partner", "Relationship", "Where it shows in 2026"],
            rows: [
              [
                "Teresa Cantero, Universidad Carlos III de Madrid",
                "Advisor, civilian protection and IHL",
                "The evacuation portfolio, After the Corridor, and the 3D Agentic Evacuation Simulation",
              ],
              [
                "Art & Antiquities Blockchain Consortium, with SDA Bocconi",
                "Research partner, cultural heritage",
                "The provenance prototypes, the DPA consolidation, and Turnstone",
              ],
              [
                "Coalition Against Trafficking in Women",
                "Partner, gender-based violence",
                "GBV Patterns",
              ],
              [
                "Ruchira Gupta, Apne Aap Women Worldwide",
                "Collaborator, human dignity",
                "Speaker at Centering Human Dignity in the Age of AI, organised with Apne Aap and co-sponsored by the CoLab",
              ],
              [
                "Genocide Watch",
                "New initiative, beginning",
                "AI tools to detect online hate speech and genocidal incitement and respond with counter-speech in real time",
              ],
              [
                "Sayari",
                "Data partner, used regularly",
                "Entity and beneficial-ownership graph for supply-chain and forced-labour research, and at Trace the Unseen",
              ],
              [
                "Tradeverifyd",
                "Data partner, used regularly",
                "Trade-relationship data and agentic supply-chain intelligence for forced-labour and sanctions research, and at Trace the Unseen",
              ],
              [
                "Tavily",
                "Research infrastructure, used regularly",
                "Restricted web search and extraction behind the provenance work, Turnstone, the tavily-research skill, and Trace the Unseen",
              ],
              [
                "Microsoft",
                "Founding partner",
                "The Garage, the Global Hackathon, the UN General Assembly side event, the AI for Good Lab, and Fabric at Trace the Unseen",
              ],
              ["B3IQ", "Infrastructure", "Hosts the CoLab's GPU machine"],
            ],
          },
        },
      ],
    },

    // ── 12 ────────────────────────────────────────────────────────────
    {
      id: "limitations",
      number: "12",
      title: "What this review does not claim",
      blocks: [
        {
          list: [
            "Most prototypes described here are research artifacts, not operational tools. Several run on synthetic data or committed fixtures, including the 3D simulation's modelled populations outside Mariupol, Felementum's company network, and DPA's register lookups.",
            "Validation varies. After the Corridor states which evacuation prototypes are validated, which are built but unvalidated, and which are proposed; consult it before relying on any of them.",
            "Figures are as reported in the cited repositories and publications on 29 November 2026, and inherit their caveats. Repository metrics are counts of activity, not of quality.",
            "The initiative with Genocide Watch is beginning. No detection or counter-speech tool has been built or evaluated, and nothing is claimed about its accuracy or effect.",
            "Work held in private repositories, and partners' own work outside the CoLab's repositories, is not described.",
            "Repositories in the Lab Director's personal account are independent work informed by the lab, not cohort output.",
          ],
        },
      ],
    },

    // ── 13 ────────────────────────────────────────────────────────────
    {
      id: "ahead",
      number: "13",
      title: "Looking ahead to 2027",
      blocks: [
        "The next steps are already written down. NameBridge's first phase runs to the end of the fall semester. GBV Patterns' backlog holds everything CATW has asked for that is not yet built. DPA's capture stage waits to be wired into its pipeline. Wayfinder is building its first milestone, Frontier Half-Life is out for review, and the initiative with Genocide Watch begins the way the lab's projects do, concept first, with the evaluation designed before any model is trained. The teaching cadence will keep its monthly rhythm.",
        "The question remains the one the lab was founded on: how emerging technology can measurably improve the human condition, and how to say honestly when it does not.",
      ],
    },
  ] as YirSection[],

  acknowledgements:
    "With thanks to the Summer 2026 cohort, Carolina de Almeida Pernambuco Moron, Christine Lumen, Alana Robertson, Melanie MacKew, Carlos D. Ruiz, India Clarke, and Yago Rocha; to our advisors Teresa Cantero, Sylvia G. Maier, Brianna Gabaldon, and Nathaniel Fossella; to resident fellows Alex Du and Carolina de Almeida Pernambuco Moron; to collaborators Susan de Menil, Adeline Daab, and Ruchira Gupta; to our colleagues at CATW, AABC, SDA Bocconi, and Genocide Watch; to Sayari, Tradeverifyd, and Tavily; to NYU School of Professional Studies Dean Angie Kamath; and to Microsoft, our founding partner.",

  disclaimer:
    "The Ethical Tech CoLab is a research initiative of the NYU School of Professional Studies Center for Global Affairs, conducted in collaboration with Microsoft. Views and findings are those of the researchers and do not represent the official positions of New York University, Microsoft, or any partner institution. Projects and prototypes are experimental applied research, provided as is. Third-party names and trademarks are the property of their owners.",

  references: [
    { ref: "Ethical Tech CoLab. 3D Agentic Evacuation Simulation: source, data notes, and explainer.", url: gh("3d-agentic-evacuation-simulation") },
    { ref: "Ethical Tech CoLab (2026). After the Corridor: From AI-Informed Evacuation to Digital Public Goods for Refugee Economic Inclusion.", url: pub("after-the-corridor") },
    { ref: "Ethical Tech CoLab (2026). The Evacuation Inform Index.", url: pub("evacuation-inform-index") },
    { ref: "Ethical Tech CoLab (2026). The Civilian Evacuation Risk Anticipation Index.", url: pub("cerai") },
    { ref: "Ethical Tech CoLab (2026). The Evacuation Risk and Cost Framework.", url: pub("ercf") },
    { ref: "Ethical Tech CoLab (2026). The Mariupol Corridor Severity Model.", url: pub("mariupol-severity-model") },
    { ref: "Ethical Tech CoLab (2026). The Digital Provenance Passport.", url: pub("digital-provenance-passport") },
    { ref: "Ethical Tech CoLab (2026). Provenance Search.", url: pub("provenance-search") },
    { ref: "Ethical Tech CoLab. DPA: Digital Passport for Artworks, consolidated monorepo.", url: gh("DPA") },
    { ref: "Ethical Tech CoLab. Turnstone: 3D records of cultural objects.", url: gh("turnstone") },
    { ref: "Ethical Tech CoLab with the Coalition Against Trafficking in Women. GBV Patterns.", url: gh("GBV-patterns") },
    { ref: "Coalition Against Trafficking in Women.", url: "https://catwinternational.org/" },
    { ref: "Genocide Watch.", url: "https://www.genocidewatch.com/" },
    { ref: "Ethical Tech CoLab. Fraternity and NameBridge.", url: gh("Fraternity") },
    { ref: "Ethical Tech CoLab (2026). Project Startup Guide.", url: gh("project-startup-guide") },
    { ref: "Ethical Tech CoLab (2026). The 37-Second Blind Spot: Ariane 501, Monte Carlo testing, and the limits of AI evaluations.", url: gh("ariane-501-blind-spot-lab") },
    { ref: "Ethical Tech CoLab (2026). Resilience Atlas: public teaching edition.", url: gh("reverse-stress") },
    { ref: "Ethical Tech CoLab (2026). The Cyber Dictionary and Database Library.", url: pub("cyber-dictionary") },
    { ref: "Ethical Tech CoLab. usage-calc.", url: gh("usage-calc") },
    { ref: "Ethical Tech CoLab (2026). What Is Ethical AI?", url: pub("what-is-ethical-ai") },
    { ref: "Ethical Tech CoLab (2026). The Agentic Behavior Observatory.", url: pub("agentic-behavior-observatory") },
    { ref: "Ethical Tech CoLab (2026). The Diplomatic Simulator.", url: pub("diplomatic-simulator") },
    { ref: "Ethical Tech CoLab (2026). The Only Winning Move.", url: pub("war-games") },
    { ref: "Ethical Tech CoLab (2026). Can Agents Develop Their Own Language? Agentic Language Development.", url: gh("agentic-language-development") },
    { ref: "Ethical Tech CoLab. Energy Cyber Society.", url: gh("energy-cyber-society") },
    { ref: "Ethical Tech CoLab (2026). AI Model Performance.", url: pub("ai-models-research") },
    { ref: "Ethical Tech CoLab (2026). Frontier Half-Life, v0.4 review draft.", url: gh("frontier-half-life") },
    { ref: "Ethical Tech CoLab (2026). Commons Collective.", url: gh("commons-collective") },
    { ref: "Ethical Tech CoLab. Felementum.", url: gh("felementum") },
    { ref: "Ethical Tech CoLab (2026). Silencing the Span.", url: pub("silencing-the-span") },
    { ref: "Rhodes, Y. E. Wayfinder: agentic ontology.", url: yr("agentic-ontology") },
    { ref: "Rhodes, Y. E. teardown-3D, a fork of elvarofficial/teardown.", url: yr("teardown-3D") },
    { ref: "Rhodes, Y. E. The Human Choice: AI, Power and Dignity Field Guide.", url: yr("ethical-ai-field-guide") },
    { ref: "Rhodes, Y. E. Sovereign Agent Trust Mesh.", url: yr("sovereign-agent-trust-mesh") },
    { ref: "Rhodes, Y. E. Neocloud Supply OS.", url: yr("neocloud-supply-os") },
    { ref: "Rhodes, Y. E. PageTurn Book.", url: yr("pageturn-book") },
    { ref: "Ethical Tech CoLab. Monthly Intelligence Brief, July, August, and September 2026 editions.", url: `${SITE_URL}/newsletter/` },
    { ref: "Ethical Tech CoLab. GitHub organisation.", url: "https://github.com/Ethical-Tech-CoLab" },
  ],

  // ── Sharing ────────────────────────────────────────────────────────────

  social: {
    title: "Annual Review 2026 · NYU Ethical Tech CoLab",
    description:
      "Four cities evacuated by AI agents, a passport for artworks of uncertain origin, the femicides New York cannot count, and a new initiative with Genocide Watch against online genocidal incitement. The CoLab's 2026, in review.",
    image: {
      src: `/publications/${YEAR_IN_REVIEW_SLUG}/social-preview.png`,
      width: 1200,
      height: 630,
      alt: "Social card: NYU Ethical Tech CoLab, Annual Review 2026. Preview images of the 3D Agentic Evacuation Simulation, the Arts Provenance Agent, and Felementum, with the figures 55 public repositories, 48 live sites, and 20 reports, and the line: with Teresa Cantero, AABC, CATW, and Genocide Watch.",
    },
  },

  linkedin: {
    blurb: `Our 2026 Annual Review is out. AI agents evacuating four cities, built on Teresa Cantero's IHL research. Provenance passports with the Art & Antiquities Blockchain Consortium. A femicide evidence platform with CATW. And a new initiative with Genocide Watch: AI that detects online hate speech and genocidal incitement and answers it with counter-speech. All on 55 open repositories behind it all. Read, copy, or download: ${yearInReviewUrl}`,

    post: `2026 at the NYU Ethical Tech CoLab, in one read.

This was the year we put the work in the open. We created our GitHub organisation in June and launched our first website days later. Since then: 55 public repositories, 48 live project sites, 2,320 commits, 20 new reports, and 21 live demos from a Summer cohort of seven graduate researchers.

Our Annual Review tells that story through the partners who set the questions.

Evacuation under international humanitarian law, with Teresa Cantero (Universidad Carlos III de Madrid)
Six instruments and a synthesis report, led by our highlight: the 3D Agentic Evacuation Simulation. Mariupol, Lower Manhattan, the Las Vegas Strip and Miami, each with a synthetic population choosing between real routes. One finding: institutions that cannot self-evacuate take nearly twice as long to clear as people travelling alone. A route is only fast until everyone picks it.

Provenance for cultural objects, with the Art & Antiquities Blockchain Consortium and SDA Bocconi
Five prototypes consolidated into one passport and one disclosure model, with 342 tests passing. The lesson: a risk score shown without its coverage can invert. 58 can be worse than 28.

Femicide and gender-based violence, with the Coalition Against Trafficking in Women
GBV Patterns asks why no US state names femicide in law. In New York, a woman killed in the sex trade has no category to be counted in. Unknown is not zero.

Beginning: AI against genocidal incitement, with Genocide Watch
A new initiative to develop AI tools that detect online hate speech and genocidal incitement and respond with counter-speech in real time. It starts where all our work does: concept first, with the hard questions up front. How often is a detector wrong, and about whom? Who decides before anything is said in reply? Does counter-speech actually reduce harm?

How students get up to speed
A helper guide for each tool and a hands-on lab for each new concept, about once a month: GitHub and Pages in July, our Project Startup Guide in September, Monte Carlo testing in October, reverse stress testing in November. At our Climate Week build day, around sixty people learned MCP servers in a morning and demoed working tools by the afternoon.

Partners we rely on every week: Sayari, Tradeverifyd and Tavily.

Thank you to our researchers, advisors and partners, and to our founding partners NYU SPS, the Center for Global Affairs and Microsoft.

Read it, copy it into an email, or download the PDF:
${yearInReviewUrl}

#EthicalTech #ResponsibleAI #HumanRights #InternationalHumanitarianLaw #CulturalHeritage #EndGBV #OpenSource`,

    imageAlt:
      "NYU Ethical Tech CoLab Annual Review 2026 card, showing previews of the 3D Agentic Evacuation Simulation, the Arts Provenance Agent, and Felementum, with the figures 55 public repositories, 48 live sites, and 20 reports.",

    mentions: [
      "Teresa Cantero",
      "Coalition Against Trafficking in Women (CATW)",
      "Art & Antiquities Blockchain Consortium",
      "SDA Bocconi School of Management",
      "Genocide Watch",
      "Sayari",
      "Tradeverifyd",
      "Tavily",
      "NYU School of Professional Studies",
      "Microsoft",
    ],
  },
};

export type YearInReview = typeof yearInReview2026;
