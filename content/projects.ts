export type Project = {
  slug: string;
  title: string;
  tag: string;
  stack: string[];
  summary: string;
  /** Numeric KPI strip. Quantitative case studies only — leave undefined otherwise. */
  stats?: { value: string; label: string }[];
  /** Hairline metadata row. Used when a project has no numeric KPIs. */
  meta?: { k: string; v: string }[];
  notes: string[];
  images: string[];
  cover: string;
};

export const projects: Project[] = [
  {
    slug: "uber-dashboard",
    title: "Uber dataset dashboard",
    tag: "Data visualization",
    stack: ["Power BI", "Data modelling", "Excel"],
    summary:
      "An interactive dashboard that reads a year of corporate travel: how many trips, how far, how long and what for. Filters by category and quarter let a manager check one team or one quarter at a time.",
    stats: [
      { value: "1,224", label: "Trips recorded" },
      { value: "9,084", label: "Miles travelled" },
      { value: "18", label: "Average minutes" },
      { value: "Oct", label: "Busiest month" },
    ],
    notes: [
      "Mileage holds steady all year, spikes in October, then drops in November.",
      "Longer trips take longer, with a clear positive correlation.",
      "After uncategorized trips, meetings and meals lead the purpose chart.",
      "Almost every ride is business; personal use is a thin slice.",
    ],
    images: ["/img/uber-1.png", "/img/uber-2.png"],
    cover: "/img/uber-1.png",
  },
  {
    slug: "huddle",
    title: "Huddle",
    tag: "Mobile app design",
    stack: ["Figma", "UI/UX", "User research"],
    summary:
      "A mental-health companion app: daily mood check-ins, gentle prompts, and a calm home that never overwhelms. Designed from user research through to a polished, accessible prototype.",
    meta: [
      { k: "Role", v: "Product designer" },
      { k: "Scope", v: "Research to prototype" },
      { k: "Screens", v: "4 core flows" },
    ],
    notes: [
      "A home screen that leads with one clear action, not a wall of features.",
      "Mood check-ins kept to a few taps so the habit sticks.",
      "A soft, legible palette chosen for calm and contrast.",
    ],
    images: ["/img/huddle-cover.png", "/img/huddle-1.png", "/img/huddle-2.png", "/img/huddle-3.png", "/img/huddle-4.png"],
    cover: "/img/huddle-cover.png",
  },
  {
    slug: "tiketin",
    title: "Tiketin",
    tag: "Web app",
    stack: ["Laravel", "PHP", "MySQL"],
    summary:
      "A concert-ticketing web app: browse events, pick seats and check out. Built front to back with Laravel, with a clean flow from listing to confirmation.",
    meta: [
      { k: "Role", v: "Full-stack build" },
      { k: "Scope", v: "Listing to checkout" },
      { k: "Data", v: "Relational schema" },
    ],
    notes: [
      "A listing page that makes the next show easy to find.",
      "A checkout kept short so people finish it.",
      "Server-rendered pages backed by a relational schema.",
    ],
    images: ["/img/tiketin-1.png", "/img/tiketin-2.png", "/img/tiketin-3.png"],
    cover: "/img/tiketin-1.png",
  },
  {
    slug: "grocery-model",
    title: "Grocery sales model",
    tag: "Data modelling",
    stack: ["Excel", "Forecasting", "Data modelling"],
    summary:
      "A spreadsheet model that turns raw grocery sales into a readable forecast: trends, category breakdowns and a dashboard a store owner can act on.",
    meta: [
      { k: "Role", v: "Data modelling" },
      { k: "Scope", v: "Raw sales to forecast" },
      { k: "Delivery", v: "Dashboard sheet" },
    ],
    notes: [
      "Raw sales cleaned and shaped into one tidy model.",
      "Trends and seasonality surfaced for planning.",
      "A dashboard sheet that answers the owner's first questions.",
    ],
    images: ["/img/grocery-dashboard.png", "/img/grocery-data.png"],
    cover: "/img/grocery-dashboard.png",
  },
];
