export const site = {
  name: "Romain Seiller",
  tagline: "Software and ML engineer",
  schools: "UC Berkeley · Arts et Métiers · Dauphine PSL",
  specializations: "Backend · ML · Data infrastructure",
  /** A dated note that reads like an update, not a slogan. */
  now: {
    date: "December 2026",
    // TODO(romain): add your availability date and visa status (OPT/CPT) to this note.
    note: "MEng at UC Berkeley.",
  },
  /** Facts from the experience entries, shown under the Now note. */
  highlights: [
    "2× founding engineer (Cirkles, geste)",
    "Zero to production with paying clients",
    "Seed round raised at Cirkles",
  ],
  /** One plain line in the header; each links to its project's poster page. */
  /** From the resume. */
  education: [
    { school: "UC Berkeley", degree: "M.Eng., Applied Science and Technology (Data Science, ML Tools)", when: "May 2027" },
    { school: "Arts et Métiers (ENSAM)", degree: "M.Sc. Computer Science and Simulation, GPA 4.0/4.0", when: "2026" },
    { school: "Université Paris-Dauphine PSL", degree: "B.Sc. Applied Economics, selective dual degree, GPA 3.9/4.0", when: "2024" },
    { school: "Lycée Newton", degree: "CPGE Mathematics, Physics and Computer Science", when: "2022" },
  ],
  awards: [
    { label: "1st place, Most Creative, B@BHacks 2.0", projectSlug: "geste" },
    { label: "Top 25, Enedis Challenge Data", projectSlug: "enedis-data-challenge" },
  ],
  about:
    "I'm a software and ML engineer, and most of my work sits around the model: the backend, the data pipelines and the infrastructure that keep it honest in production. I've done that in fraud scoring at Cirkles, where every score had to be explainable to a bank, and in market finance at CM-CIC and ODDO BHF, on execution and market impact. Right now it's robot-learning data, with geste.",
  /** TODO(romain): send a small photo of yourself (square, ~400 px), put it under public/ and set its path here. */
  photo: undefined as string | undefined,
  lastUpdated: "December 2026",
  quote: {
    text: "Truth is lived, not taught.",
    source: "Hermann Hesse, The Glass Bead Game",
  },
  email: "romain_seiller@berkeley.edu",
  github: "https://github.com/Rsllr150",
  linkedin: "https://www.linkedin.com/in/romain-seiller-891420257/",
  resume: "resume-romain-seiller.pdf",
  posterCredit: "Romain Seiller · UC Berkeley · Arts et Métiers · Dauphine PSL",
  description:
    "Romain Seiller, software and ML engineer. Backend, ML and data infrastructure: fraud scoring in production at Cirkles, market finance at CM-CIC and ODDO BHF, robot-learning data at geste. MEng at UC Berkeley.",
}
