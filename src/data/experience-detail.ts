export type ExperienceGalleryItem = {
  id: string
  caption: string
  /**
   * Image under `public/`, e.g. `images/experience/cirkles/c1.webp`.
   * Omit for placeholder.
   */
  imageHref?: string
}

export type ChartTone = "brand" | "outline" | "faint" | "muted"

export type ExperienceChart =
  | {
      kind: "waffle"
      /** Brand art direction to borrow, when the company has one. */
      theme?: "cirkles" | "geste"
      headline: string
      title: string
      groups: { label: string; count: number; tone: ChartTone }[]
      note: string
    }
  | {
      kind: "bars"
      theme?: "cirkles" | "geste"
      headline: string
      title: string
      bars: { label: string; value: number; tone: ChartTone }[]
      note: string
    }

export type ExperienceDetail = {
  slug: string
  title: string
  org: string
  location: string
  duration: string
  /** One line on the home card: outcome, not duties. */
  blurb: string
  /** One or two sentences of context for the home page. */
  context: string
  /** Results for the home page, numbers in **bold**. Only facts stated in the description. */
  impact: string[]
  /** The company's public site. */
  site?: string
  /** One small chart built only from figures in the description. */
  chart?: ExperienceChart
  /** The constraint that made the job hard (what recruiters remember). */
  constraint: string
  owned: string[]
  description: string
  tags: string[]
  gallery: ExperienceGalleryItem[]
}

export const experienceDetails: ExperienceDetail[] = [
  {
    slug: "geste",
    site: "https://geste.dev/",
    title: "Cofounder & Engineering Lead",
    org: "geste",
    location: "Berkeley, CA",
    duration: "October 2026 — Present",
    context: "Carfax for robot training data: an independent check of robot datasets, before anyone buys or trains on them.",
    impact: [
      "Indexed **87,755 public LeRobot datasets** on the Hugging Face Hub: about **18 million files** fingerprinted (SHA-256) to catch copies and resold data.",
      "Pilot audit for a robot-data marketplace: **5 of 5 findings** confirmed by its own review, **2 of them invisible** to its existing quality tool.",
      "Built the production API and infrastructure: FastAPI on GCP in the EU, an isolated check engine, signed webhooks, about **3,200 tests** across two repos.",
    ],
    blurb:
      "geste checks robot training datasets before anyone buys or trains on them. It is in production with a robot-data marketplace, integrated through an API.",
    constraint:
      "Robot data is sold by the hour. A buyer can't open hundreds of hours before paying, so the decision rests on a demo and a listing. And a bad episode doesn't fail loudly: it quietly makes the robot worse.",
    owned: [
      "The REST API (FastAPI) that serves cards to the marketplace: API keys per environment (test and live) stored only as hashes, HMAC-signed webhooks, strict input validation, usage records, and a closed JSON Schema for the card so the marketplace can render it safely",
      "Production infrastructure on GCP, in the EU for data residency: no public IP on the VM, TLS terminated by a regional load balancer, egress firewall limited by domain name, secrets in Secret Manager loaded into memory only, operator access through IAP only",
      "An isolated run pipeline: the check engine runs in a read-only, capability-dropped container pinned by image digest. Customer files come in through short-lived signed links, are never kept beyond the check, and the signed URLs are redacted from every log and terminal output",
      "A human review step before any card is published, and an append-only journal of every data access",
      "The checks themselves, with my cofounder: LeRobot v2.1 and v3.0 structure and counts, action and state vectors, timestamp gaps, video decode on a seeded random sample with ffmpeg, declared versus measured (hours, episodes, cameras, frame rate, tasks), and exact-copy detection against the Hub index",
      "About 3,200 tests across two repositories, mypy strict, CI on every pull request, and a cross-review between the two founders before every merge",
    ],
    description:
      "geste is an independent check of robot training datasets. It neither sells nor buys data. It reads a dataset's files where they live and returns a card: what is really in the files versus what the listing claims. Every finding points to the file, the episode and the second where a buyer can verify it.\n\n" +
      "I cofounded it in October 2026 with Willem Larras. We are two engineers from UC Berkeley's MEng program. It started at B@BHacks, where it won the Most Creative track, and it is now in production with a robot-data marketplace, integrated through an API.\n\n" +
      "To catch copies, we indexed **87,755 public LeRobot datasets** on the Hugging Face Hub and fingerprinted about **18 million** data and video files with SHA-256. On a pilot audit for the marketplace, the card had five findings and the marketplace's own review confirmed **all 5**. Two of them were invisible to its existing quality tool: empty action vectors on 37 of 62 episodes, and depth streams nobody had declared. On one public dataset, the check found that **156 of 479 minutes** were usable as delivered.\n\n" +
      "The flow is short. The marketplace calls the API, and the check engine runs in an isolated container. A person reviews the findings before anything goes out. Then a signed webhook tells the marketplace the card is ready, and the card appears on the listing.\n\n" +
      "My part is the engine's integration and the production API. The checks were not the hardest part. The trust around them was. Data residency: everything runs on GCP in the EU, with no public IP on the VM. Secrets: they live in Secret Manager and are only ever loaded into memory. Leakage: customer files arrive through short-lived signed links, and one leaked link is one leaked dataset, so those URLs are redacted from every log and terminal output. Reproducibility: the engine is pinned by image digest and video decode runs on a seeded sample, so the same files always give the same card.\n\n" +
      "Next is research, not a result yet: measuring which training data actually improves a robot policy. For now that only shows up in simulation, and results vary between runs.",
    tags: ["Python", "FastAPI", "GCP", "Docker", "ffmpeg", "LeRobot"],
    gallery: [],
  },
  {
    slug: "cirkles",
    site: "https://www.cirkles.ai/",
    title: "Founding Engineer",
    org: "Cirkles.ai",
    location: "Paris, France (Remote)",
    duration: "June 2025 — November 2026",
    context: "Seed-funded RegTech, fraud detection for lenders.",
    impact: [
      "Built a B2B fraud-scoring platform **from 0 to 1** on a 3-person team, in production with paying clients: **500,000+ company checks** scored.",
      "Designed the scoring engine (Explainable Boosting Machine + 76 rules): **35% more accurate** than the incumbent, every score auditable by compliance.",
      "Built document forensics for forged payslips and IDs: **5 of 7** known forgeries caught on a client audit, **zero false positives**.",
      "Owned Kubernetes (Helm, Terraform, ArgoCD) for **20+ tenants**, and built the **Cirkles MCP server**.",
    ],
    chart: {
      "kind": "waffle",
      "theme": "cirkles",
      "headline": "5 of 7 caught, 0 false alarms",
      "title": "Client audit, 57 payslips",
      "groups": [
        {
          "label": "forgeries caught",
          "count": 5,
          "tone": "brand"
        },
        {
          "label": "forgeries missed",
          "count": 2,
          "tone": "outline"
        },
        {
          "label": "genuine, none flagged",
          "count": 50,
          "tone": "faint"
        }
      ],
      "note": "Forensics alone. Zero false positives."
    } as ExperienceChart,
    blurb:
      "Founding engineer at a seed-funded RegTech. I took a B2B fraud-scoring platform from nothing to production, scoring for paying clients in European equipment leasing.",
    constraint:
      "A bank can't act on a score it can't explain. Every point of risk has to trace back to a fact a compliance officer can read and push back on. That ruled out the model that would have been easiest to ship.",
    owned: [
      "The scoring engine: an Explainable Boosting Machine plus declarative rules. It beat the incumbent on accuracy, and every score carries a per-feature decision trace compliance can audit",
      "The multi-tenant FastAPI and MongoDB backend, with real-time scoring APIs fed by async ETL over OSINT and corporate registries",
      "The infrastructure: Kubernetes with Helm, Terraform and ArgoCD on OVHcloud, under bank-grade constraints",
      "A document-forensics engine for forged payslips and IDs. It reads the PDF internals, redoes the payslip arithmetic and checks the employer against the company registry",
      "An offline sandbox that simulated our external data providers, so every fraud rule could be tested deterministically",
      "An MCP (Model Context Protocol) tool inside the main platform",
      "Client calls, and turning what a leasing risk team complained about into what we built next",
    ],
    description:
      "We were three engineers with no product. The bet was that leasing and banking risk teams would pay for a fraud score they could defend. They did: it went to production with paying clients in European equipment leasing, scored **500,000+ companies**, and the company raised a seed round.\n\n" +
      "The constraint shaped the model. A gradient-boosted black box would have been faster to build and impossible to sell. When a leasing company turns down an application, someone has to say why, to the applicant and sometimes to a regulator. So I built the engine as an Explainable Boosting Machine with declarative rules on top. It is additive by construction, so each feature's contribution is a number you read off the model, not an approximation computed afterwards. It beat the incumbent by **35%** on accuracy, and it showed its work.\n\n" +
      "Some fraud isn't in the company data at all. It's in the documents. I wrote a forensics engine for forged payslips and IDs that reads the PDF internals, redoes the payslip arithmetic and checks the employer against the company registry. On a client audit of 57 payslips it caught **5 of the 7** known forgeries on its own, with no false positives.\n\n" +
      "Under all of it sat a multi-tenant FastAPI and MongoDB backend. Async ETL pulled from OSINT sources and corporate registries, which are slow, rate-limited, inconsistently formatted and sometimes just wrong. Most of the accuracy came from that pipeline, not from the model. To test fraud rules without hitting real providers, I built an offline sandbox that simulated all 7 of them.\n\n" +
      "By the end, the platform pulled from 26 data sources (company registries, sanctions lists, tax, identity and banking checks), covered both companies and individuals, and every case came out as a risk level from 0 to 100 with a recommendation: approve, review or reject. Behind it, a backend suite of more than **2,800 tests**, Keycloak for access, and an audit log with pseudonymised personal data.\n\n" +
      "I ran the infrastructure too (Kubernetes, Helm, Terraform and ArgoCD on OVHcloud), with **20+ tenants** in production. Being there from day one meant the whole surface was mine. When a client called with a problem, I had to figure out whether it was the model, the pipeline or the cluster.",
    tags: ["Python", "FastAPI", "Kubernetes", "Explainable ML"],
    gallery: [
      {
        id: "c1",
        caption: "A loan file goes through forensics, 76 rules and the registries, and comes out as a score with its trace",
        imageHref: "images/experience/cirkles/1.svg",
      },
    ],
  },
  {
    slug: "cm-cic",
    title: "Junior Data Scientist, Buy-Side",
    org: "CM-CIC",
    location: "Paris, France",
    duration: "January 2025 — June 2025",
    context: "Buy-side, between research and execution.",
    impact: [
      "Bayesian neural network on 4 years of equity and fixed-income flows: **R² 0.68**, **25% lower NLL** than deterministic baselines.",
      "Pacing trades on its uncertainty cut execution shortfall by **1.8 bps**. The desk runs it daily.",
    ],
    chart: {
      "kind": "bars",
      "headline": "25% lower NLL",
      "title": "Negative log-likelihood, baselines = 100",
      "bars": [
        {
          "label": "Deterministic baselines",
          "value": 100,
          "tone": "muted"
        },
        {
          "label": "Bayesian network",
          "value": 75,
          "tone": "brand"
        }
      ],
      "note": "Lower is better: the uncertainty is calibrated."
    } as ExperienceChart,
    blurb:
      "A Bayesian market-impact model in production, at R² 0.68 out-of-sample. Its predictive variance sets the execution pace.",
    constraint:
      "A point forecast tells the desk what to expect. It can't tell the desk when to stop trusting it. On a large meta-order, that second number is the one that costs money.",
    owned: [
      "A Bayesian neural network forecasting permanent and temporary market impact, trained on four years of equity and fixed-income flow",
      "An execution-pacing model that reads the predictive variance and cuts participation when epistemic uncertainty is high",
      "Production Python the desk runs daily. The model ships as a function the equity process imports, not a notebook handed over at the end",
      "A cross-desk fixed-income automation tool built on Bloomberg API grey-market data, which improved execution on the FI side",
    ],
    description:
      "I sat on the buy-side, between research and execution. The brief wasn't “try Bayesian methods.” It was to make the posterior something the equity process could call.\n\n" +
      "The model forecasts market impact in two parts, from four years of equity and fixed-income flow. The temporary part is what you pay for taking liquidity now. The permanent part is what the market keeps. Out-of-sample it reaches **R² 0.68** and 1.4 bps MAE, with a negative log-likelihood 25% below the deterministic baselines it replaced. I care most about that last one, because it says the uncertainty is calibrated, and the mean is only half of it.\n\n" +
      "The variance is what the desk actually uses. A schedule that only knows the expected impact overtrades exactly when the model is furthest from anything it was trained on. So pacing reads the predictive variance and cuts participation when epistemic uncertainty is high. On large meta-orders that brought mean implementation shortfall down by **1.8 bps**.\n\n" +
      "On fixed income I built a cross-desk automation tool on Bloomberg API grey-market data. The desk still runs it without me around.",
    tags: ["PyTorch", "Bayesian ML", "Python", "Market Impact"],
    gallery: [
      {
        id: "m1",
        caption: "Impact with its uncertainty: the posterior sets the pace",
        imageHref: "images/experience/cm-cic/1.svg",
      },
    ],
  },
  {
    slug: "oddo-bhf",
    title: "Data & Execution Analyst",
    org: "ODDO BHF",
    location: "Paris, France",
    duration: "June 2024 — December 2024",
    context: "Front office, between the traders and IT.",
    impact: [
      "Led the front-office data pipeline overhaul: **400+ parameters**, **20,000+ daily trades**.",
      "Shipped **12 FastAPI/React tools** used daily for P&L and TCA, feeding fill quality back into algo selection.",
    ],
    blurb:
      "I rebuilt the front-office pipeline and shipped 12 desk tools on top of it. Then I compared VWAP, dark and liquidity-seeker algos, and fed the TCA back into the choice.",
    constraint: "Traders won't wait for an end-of-day batch. Compliance won't accept a number it can't trace.",
    owned: [
      "The front-office pipeline between traders and IT: 400+ parameters, 20k+ trades a day",
      "12 FastAPI and React tools, so the desk gets daily P&L and TCA without waiting for a batch",
      "Algo trading optimization across VWAP, dark and liquidity-seeker, with fill quality fed back into how the desk picks an algo",
    ],
    description:
      "The desk already had its trades. What it didn't have was a path it trusted from fill to P&L and TCA on the same day.\n\n" +
      "I rebuilt that path and shipped twelve tools on top of it. The research part was about choosing between existing algos, not writing a new one. I compared VWAP, dark and liquidity-seeker to see which venue and tactic actually moved cost, and fed that back into how the desk executes.",
    tags: ["FastAPI", "React", "Python", "TCA"],
    gallery: [
      {
        id: "o1",
        caption: "Fill to P&L and TCA the same day, and back into the algo choice",
        imageHref: "images/experience/oddo-bhf/1.svg",
      },
    ],
  },
]

export function getExperienceBySlug(slug: string): ExperienceDetail | undefined {
  return experienceDetails.find((e) => e.slug === slug)
}
