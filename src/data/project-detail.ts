/** New poster page: add `projects/<slug>/index.html`, then append slug to `project-poster-build.ts`. */

export type ProjectGalleryItem = {
  id: string
  caption: string
  /**
   * Image under `public/images/projects/<this-project-slug>/` (no leading slash), e.g.
   * `images/projects/enedis-data-challenge/1.png`. One folder per project; use `1.png`, `2.png`, … to match figure order.
   * Omit to show the dashed placeholder until you add the file.
   */
  imageHref?: string
}

export type ProjectDetail = {
  slug: string
  title: string
  subtitle: string
  year: string
  venue: string
  /** Prize or ranking, shown as a badge on the card and the poster. Omit when there is none. */
  award?: string
  /** One sentence for the home card. */
  summary: string
  /** false: the poster page exists but the project is not listed on the home page. */
  listed?: boolean
  /** One line at the top of the card and the poster, pointing to what the project became. */
  followUp?: { label: string; href: string }
  tags: string[]
  /** Site-relative path (e.g. papers/foo.pdf) or https URL; files live under `public/` when relative */
  paperHref?: string
  posterHref?: string
  repoHref?: string
  abstract: string
  problem: string
  approach: string
  outcome: string
  gallery: ProjectGalleryItem[]
}

/** Resolve a `public/` asset URL (PDFs, images). Relative paths use Vite `base` (e.g. /). */
export function resolveProjectAssetHref(href: string): string {
  if (/^https?:\/\//i.test(href.trim())) return href.trim()
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/")
  const path = href.replace(/^\//, "")
  return `${base}${path}`
}

export const projectDetails: ProjectDetail[] = [
  {
    slug: "geste",
    summary: "A craftsperson's phone video, turned into a dataset a robotics lab can buy.",
    listed: false,
    title: "geste",
    followUp: { label: "This became geste, the data checker →", href: "experience/geste/" },
    subtitle: "A craftsperson films their workbench on a phone, and a robotics lab can buy the result as a dataset.",
    year: "2026",
    venue: "B@BHacks 2.0, Blockchain at Berkeley and Berkeley Haas, 11 October 2026",
    award: "1st place, Most Creative track, B@BHacks 2.0",
    tags: ["TypeScript", "React", "Gemini", "ElevenLabs"],
    abstract:
      "We built it in about six hours at B@BHacks 2.0, four of us: Romain Seiller, Willem Larras, Adnan Ahali and Julius Graf. A pastry chef or a butcher films their workbench and talks through what they're doing. Geste cuts that video into gesture clips with provenance and consent attached, prices them live per trade, and lets a lab's AI agent buy them. I did the deployment, the frontend, the demo video and the submission.",
    problem:
      "A robotics lab wants recordings of skilled hands at work, cut gesture by gesture and labelled. The people with those skills have a phone, not a data pipeline. And a clip bought off the internet says nothing about who recorded it, or whether they agreed to sell it.",
    approach:
      "The pipeline splits the video into timestamped gestures, lines each one up with the transcript and cuts one clip per gesture. Every clip is hashed into a manifest the craftsperson signs with EIP-712, so anyone can check provenance and consent. Each trade has a live price, driven by supply, demand and a web signal. The lab's AI agent pays in AUSD over HTTP 402 (gasless, x402 on Base), and it can't go over its budget.",
    outcome:
      "We won 1st place in the Most Creative track at B@BHacks 2.0 (Blockchain at Berkeley, Berkeley Haas, 11 October 2026). It was my first hackathon. 70% of every sale goes to the craftsperson. The code and the demo stay private while we keep building.",
    gallery: [
      { id: "ge0", caption: "The live app: the artisan films on a phone, the lab buys on a crypto market", imageHref: "images/projects/geste/app.png" },
      { id: "ge1", caption: "From the workbench to the lab: film, segment, align, clip, sign", imageHref: "images/projects/geste/1.svg" },
      { id: "ge2", caption: "Lab side: a live price per trade, paid over HTTP 402 in AUSD (x402 on Base)", imageHref: "images/projects/geste/2.svg" },
    ],
  },
  {
    slug: "enedis-data-challenge",
    summary: "Filling gaps in industrial load curves, ranked on a public leaderboard by MAE.",
    title: "Enedis, Challenge Data (ENS)",
    subtitle: "Filling gaps in industrial load curves. Public leaderboard, one metric: MAE.",
    year: "2025",
    venue: "Challenge Data, École Normale Supérieure and Enedis",
    award: "Top 25 on the public leaderboard",
    tags: ["Time Series", "KNN", "XGBoost", "Python"],
    posterHref: "papers/enedis-data-challenge-poster.pdf",
    abstract:
      "Challenge Data is the ENS platform for real industrial problems: weeks of work, a public leaderboard, one number. Enedis needs to fill holes in Linky load curves without touching real customers (GDPR). The data was ~69k synthetic series, 1k of them with artificial gaps, at 48 points a day. I rebuilt the missing 30-minute measurements from the other series only. I tried statistical, gradient-boosted and deep models. The submission that ranked is a hybrid with two regimes.",
    problem:
      "Gap length is heavy-tailed. Most holes are 1 to 2 steps (30 to 60 min), but the rare multi-hour ones hold most of the missing volume. Mean correlation between series is 0.066, so global factorizations don't work. Load is skewed too (μ = 354 kW, median = 173 kW, skewness = 2.13). On raw amplitudes, distance methods chase the biggest clients instead of the shape of the curve.",
    approach:
      "I z-scored each series so neighbors match on shape, and trained on self-supervised masks that mimic the test holes. KNN (k = 4, inverse-distance) is a strong baseline on cyclic residential profiles. XGBoost with iterative MICE, cyclic hour encodings and lags at 30 min, 24 h and 7 days landed at MAE 105 to 130. Short holes are close to linear. Boosting adds noise there, and the next lag inherits the error. So I split by gap length: interpolate if L ≤ τ, otherwise KNN. A grid search gave τ* = 3 steps (1h30).",
    outcome:
      "Public MAE 81.15, top 25, as team Romain-Seyf. My internal KNN at k = 4 scored 79.13, but the hybrid is what held up on the public set. The more complex models didn't win. Interpolation handles the micro-cuts, neighbors handle the long gaps. Next I'd add weather data and replace the hard threshold with a learned stack.",
    gallery: [
      { id: "en1", caption: "Load-curve archetypes, 30 min steps over three weeks", imageHref: "images/projects/enedis-data-challenge/1.png" },
      { id: "en2", caption: "MAE by gap length for interpolation, KNN and XGBoost", imageHref: "images/projects/enedis-data-challenge/2.png" },
      { id: "en3", caption: "Hybrid threshold τ* = 3 steps (1h30)", imageHref: "images/projects/enedis-data-challenge/3.png" },
    ],
  },
  {
    slug: "maskon",
    summary: "Finds and masks personal data in French formats, with every match confirmed by a checksum.",
    title: "MaskON",
    subtitle: "Finds and masks personal data in French formats. Every match is checksum-validated, and the error rate is measured.",
    year: "2026",
    venue: "Personal systems project",
    tags: ["Python", "FastAPI", "PII", "Property Testing"],
    repoHref: "https://github.com/Rsllr150/maskON",
    abstract:
      "You send MaskON some text. It sends back the same text with the personal data masked, plus a report of what it found. It's meant for scrubbing logs, LLM prompts or shared datasets before anything leaks in clear. It has eleven detectors for French formats: IBAN, SIREN, SIRET, VAT, NIR, tax number, bank card, email, phone, passport and licence plate. Every structured type is a regex plus a checksum, never a regex alone.",
    problem:
      "Homemade regexes are the usual answer and the usual failure. An invoice number shaped like a SIREN gets masked, a lowercase IBAN slips through, and nobody measures either error. Two harder problems come after that. If you stream a huge log file naively, an IBAN can get cut across a chunk boundary, and both halves survive in clear. And a masked dataset still has to be joinable: the same customer must give the same token, without revealing the value.",
    approach:
      "Each structured detector finds a shape, then asks for proof. A regex locates a candidate and a checksum confirms it: Luhn for cards and SIREN, mod 97 for IBANs, the control key for NIR, mod 511 for the tax number. Each finding carries a confidence (1.0 for a checksum match, lower for shape-only). Overlapping spans are merged, and the most confident one wins. There are three masking strategies: a label, partial masking, and an HMAC-SHA256 keyed hash for deterministic tokens. Streaming works chunk by chunk with a sliding overlap buffer, so a split IBAN still gets caught. The detection core has no HTTP dependency at all, which is what makes it easy to test. Hypothesis property tests, mypy --strict, Ruff, and four CI gates on every push.",
    outcome:
      "98% precision, 93% recall, F1 0.95. That's exact span matching on a hand-annotated corpus of 99 examples, including lowercase IBANs, phones in parentheses and order numbers that look like phones. The checksum types are close to perfect. The remaining errors are on the shape-only detectors, and the corpus keeps them visible. Throughput is ~10 MB/s. An earlier redaction rebuilt the whole string for every finding (O(n²)) and was 130× slower; the benchmark caught it. A property test found the IBAN and card regexes merging two neighbouring PII into one span. And a ReDoS test caught an email regex that took ~45 min on 1 MB of hostile input. It now takes ~10 ms.",
    gallery: [
      { id: "mk1", caption: "Shape, then proof: detect, confirm, merge, mask", imageHref: "images/projects/maskon/1.svg" },
      { id: "mk2", caption: "Streaming: a 64-char overlap buffer catches an IBAN split across chunks", imageHref: "images/projects/maskon/2.svg" },
    ],
  },
  {
    slug: "high-order-acoustics",
    summary: "A 7th-order finite-difference solver for acoustic waves in heterogeneous media, in 1D and 2D.",
    title: "High-Order Acoustic Solver",
    subtitle: "A 7th-order linearized Euler solver for heterogeneous media, in 2D with Strang splitting.",
    year: "2025–2026",
    venue: "Arts et Métiers, numerical methods in fluid mechanics",
    tags: ["Numba", "Finite Differences", "Acoustics", "Python"],
    paperHref: "papers/high-order-acoustics-paper.pdf",
    abstract:
      "I built a 7th-order one-step finite-difference solver for linearized Euler acoustics. First I validated the flux on 1D advection. Then I extended it to heterogeneous 1D through Riemann invariants plus conservative corrections, and to 2D by alternating-direction Strang splitting. The kernel runs under Numba.",
    problem:
      "Long-range acoustics doesn't survive first-order Roe. Truncation error acts like fake viscosity: after 50 m a wave packet has lost more than 80% of its amplitude, and after 500 m it's gone. OS7 keeps the energy but rings (Gibbs) on discontinuities. Variable density ρ_m(x) makes the system non-conservative, so there's no single global flux. And a naive 2D 7×7 stencil costs too much.",
    approach:
      "Conservative update, with Roe as the baseline against OS7 flux corrections (recursive C2 to C7, stencil ±3, ghost cells). For heterogeneous 1D, I transport the Riemann invariants w = p′ ± Z u′ at ±c and add conservative OS7 corrections. Interface density is an arithmetic mean, which removes spurious reflections. In 2D, I compose Lx and Ly and swap their order on even and odd steps (Strang). Test cases: Attenborough refraction, a solid-wall cavity, and a moving-source Doppler on a 1501² grid at CFL 0.8. Numba on the flux kernel gives about 10× over plain Python.",
    outcome:
      "OS7 amplitude stays flat at 1.0 over 500 m, while Roe decays exponentially. In a ρ = 4 slab the wavelength halves, as λ = c/f predicts. In 2D it reproduces refraction toward the ground, interference in the cavity, and Doppler compression ahead of a moving source. The model is linear, so no shocks. Next would be full Euler, and PML instead of simple outflow ghost cells.",
    gallery: [
      { id: "ac1", caption: "Wave packet after one lap: Roe dissipates, OS7 holds its amplitude", imageHref: "images/projects/high-order-acoustics/1.png" },
      { id: "ac2", caption: "Peak amplitude over 500 m, N = 200", imageHref: "images/projects/high-order-acoustics/2.png" },
      { id: "ac3", caption: "Moving source: Doppler compression of the wavefronts", imageHref: "images/projects/high-order-acoustics/3.png" },
    ],
  },
  {
    slug: "botbot",
    summary: "A browser-worker fleet that runs hundreds of isolated sessions inside a window of a few minutes.",
    title: "BotBot",
    subtitle: "A browser-worker fleet that runs hundreds of isolated sessions inside a window of a few minutes, and survives its own failures.",
    year: "2025–2026",
    venue: "Personal systems project",
    tags: ["Playwright", "asyncio", "Azure", "FastAPI"],
    abstract:
      "A concurrent worker fleet that turns a job queue into isolated browser sessions, sorts every failure into a class, and leaves something you can replay when a job fails. CPU isn't the scarce resource here. A worker inside a window that closes in minutes is, so most of the work went into not wasting one.",
    problem:
      "Under burst load, ordinary choices get expensive. Hundreds of jobs share a few minutes, and a worker spent on the wrong retry is gone for the rest of the window. Failures aren't all alike. A page that will never load and a timeout that would pass on a second try need opposite policies, and treating them the same burns the fleet either way. Concurrency adds two more problems. Parallel browser sessions can't share one network path without interfering. And some targets don't exist until the window opens, so the queue has to accept a job whose required parameter isn't known yet.",
    approach:
      "Python 3.11 and Playwright. An asyncio semaphore sets the concurrency bound, and asyncio.gather(return_exceptions=True) means one crashed worker never takes the batch down. Each worker owns exactly one session and one network path, so isolation is built into the structure. Failures fall into three classes. Terminal: write the artifact and move on. Transient: a bounded number of retries on a fresh path. Fast-recovery: short backoff, keep the worker warm. The retry budget is capped in config. Late binding has its own 507-line listener that holds PENDING jobs and binds their target the moment the window opens. When a job fails, it leaves the HTML (capped at 2 MB so a huge page can't fill the disk), a screenshot and a DOM inventory. Every config value goes through a helper that clamps it to a valid range. It ships as Docker on Azure Container Instances, with a private registry, mounted storage for the queue and artifacts, 1 GiB of shm for Chromium and a 60 s graceful stop.",
    outcome:
      "21 modules and roughly 5,700 lines of Python behind one CLI. The 8 test suites go after the parts that actually break: retry logic, config bounds, session selection, URL handling. Runs are repeatable, and every failed job leaves something you can open after the window has closed. What carries over to other systems is the control plane. That means an explicit concurrency bound, retry policies that depend on the failure class, late binding of a required parameter, and forensics treated as a real output.",
    gallery: [
      { id: "bb1", caption: "Control plane: fan-out, workers, sinks", imageHref: "images/projects/botbot/1.png" },
      { id: "bb2", caption: "Failure classes: terminal, transient, fast-recovery", imageHref: "images/projects/botbot/2.png" },
      { id: "bb3", caption: "Azure deploy: ACR, ACI, Files", imageHref: "images/projects/botbot/3.png" },
    ],
  },
  {
    slug: "agentic-wave",
    summary: "agentic-wave, my own harness for coding agents: a planner writes the spec, coders run in a tmux mosaic, and a pass/fail gate decides what gets in.",
    title: "How I work",
    subtitle: "This one isn't a product. It's how I build: I plan, write the spec, then let coding agents implement it, and nothing gets in without passing a check. It runs as a harness for Claude Code and Cursor.",
    year: "2026",
    venue: "Working method, a harness for Claude Code and Cursor, built with Nael Ghoundale",
    tags: ["Claude Code", "Cursor", "Hooks", "CI"],
    abstract:
      "This is how I work, packed as a harness for Claude Code and Cursor. I built it with Nael Ghoundale. I plan and write the spec, coding agents implement it, and nothing is accepted until it passes a pass/fail check. One planner session writes briefs and never touches the code. The coder agents run in a tmux mosaic you can watch. Hooks, exit codes and a gate command hold the rules, instead of the wording of a prompt. It's what a month of measured use settled on, packed so it can be installed.",
    problem:
      "Every rule that lived only in a prompt got broken eventually, late in a long session, at the worst moment. An agent edits a file nobody declared. A piped test command hides a failing suite. Two sessions on one laptop share a lot pointer, and a review runs git diff in the wrong checkout. Agents spend 63% of their wall time exploring and 3.7% writing. The code is cheap; the coordination around it is where the time goes.",
    approach:
      "The rules that matter are enforced by the machine. A declared perimeter is passed as a flag, so an edit outside it is refused by the guard and fails the gate. wave gate runs the slice's own command under pipefail, ignores what was already dirty, and fails a manifest that changed without its lock. Briefs carry file:line anchors, and the spawner refuses one without them. Failures are routed by type: a failing test goes back once with the verdict, and a perimeter violation goes back to the planner. My part: the animated flow diagrams (drawn from one JSON file and checked in CI so they can't drift), the agent-side guard rules, review staleness and incident filing, per-lot usage accounting, the opt-in OS sandbox for Claude agents, and the eval CI matrix across Linux, macOS, Python 3.9 and 3.13.",
    outcome:
      "I've used it on real lots, MaskON among them, and the trials and their evidence are in the repo. A suite of evals covers the mechanism: guards, lot rules, confinement, providers. What's missing is an eval of the method itself. So far there's one n=1 comparison, where the reviewed arm caught a real defect the other missed, and took 6.6× as long. The repo is private.",
    gallery: [
      { id: "aw1", caption: "The whole workflow, from idea to merge, with a machine verdict at every step", imageHref: "images/projects/agentic-wave/1.svg" },
      { id: "aw2", caption: "Guards: what happens to a tool call", imageHref: "images/projects/agentic-wave/2.svg" },
      { id: "aw3", caption: "Slice states, as the machine derives them", imageHref: "images/projects/agentic-wave/3.svg" },
    ],
  },
]

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projectDetails.find((p) => p.slug === slug)
}
