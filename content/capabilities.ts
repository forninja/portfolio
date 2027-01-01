export type Capability = { title: string; blurb: string; tools: string[]; where: string };
export const capabilities: Capability[] = [
  {
    title: "Data and business intelligence",
    blurb: "Turning raw tables into dashboards a manager can read in one glance: cleaning, modelling, and framing the metric that matters.",
    tools: ["Power BI", "SQL / MySQL", "Excel", "Python"],
    where: "See it in the Uber dashboard and the grocery sales model.",
  },
  {
    title: "Product and UI/UX design",
    blurb: "Research-led interface design, from flows and wireframes to a polished, accessible screen.",
    tools: ["Figma", "Prototyping", "User research"],
    where: "See it in the Huddle mental-health app.",
  },
  {
    title: "Web development",
    blurb: "Building and shipping working web apps, front to back.",
    tools: ["Laravel", "HTML / CSS", "JavaScript"],
    where: "See it in Tiketin, the concert-ticketing site.",
  },
  {
    title: "Leading a team",
    blurb: "Keeping people in sync and on schedule, whether that is an orientation cohort or a stage of performers.",
    tools: ["Mentoring", "Event coordination", "Community"],
    where: "See it in the Experience timeline.",
  },
  {
    title: "Drums and percussion",
    blurb: "Keeping time for a band and a crowd, with three regional titles in a row.",
    tools: ["Live performance", "Percussion", "Rehearsal direction"],
    where: "See it in the Side quest.",
  },
];
