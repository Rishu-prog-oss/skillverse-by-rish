export type CategoryKey = "data" | "marketing" | "design" | "ai";

export interface Category {
  key: CategoryKey;
  idx: string;
  name: string;
  color: string; // hex
  colorNum: number; // for three.js
  desc: string;
  skills: string[];
}

export const CATEGORIES: Record<CategoryKey, Category> = {
  data: {
    key: "data",
    idx: "01",
    name: "Data Analytics",
    color: "#4fd8ff",
    colorNum: 0x4fd8ff,
    desc: "Turn raw numbers into clear, confident decisions.",
    skills: ["Excel", "SQL", "Power BI", "Data Visualization"],
  },
  marketing: {
    key: "marketing",
    idx: "02",
    name: "Digital Marketing",
    color: "#ff9d5c",
    colorNum: 0xff9d5c,
    desc: "Grow brands and reach the right audience, on purpose.",
    skills: ["SEO", "Content", "Social Media", "Analytics"],
  },
  design: {
    key: "design",
    idx: "03",
    name: "Design",
    color: "#b48bff",
    colorNum: 0xb48bff,
    desc: "Shape how products look, feel, and work.",
    skills: ["UI/UX", "Figma", "Canva", "Branding"],
  },
  ai: {
    key: "ai",
    idx: "04",
    name: "AI & Technology",
    color: "#5cffc2",
    colorNum: 0x5cffc2,
    desc: "Build the systems and tools driving what's next.",
    skills: ["AI", "Prompt Engineering", "Web", "Automation"],
  },
};

export interface CaseStudy {
  category: CategoryKey;
  title: string;
  summary: string;
  outcomes: string[];
  tools: string[];
  href: string;
}

// Placeholder case studies — swap in real project details, links and
// screenshots as they become available.
export const CASE_STUDIES: CaseStudy[] = [
  {
    category: "data",
    title: "Retail Sales Dashboard",
    summary:
      "Built an Excel and Power BI dashboard that tracked monthly sales across regions, flagging underperforming categories before month-end.",
    outcomes: [
      "Consolidated 6 scattered sheets into one live model",
      "Cut reporting time from hours to minutes",
      "Surfaced 3 underperforming SKUs the team hadn't noticed",
    ],
    tools: ["Excel", "Power BI", "Pivot Tables"],
    href: "#",
  },
  {
    category: "marketing",
    title: "SEO Growth Sprint",
    summary:
      "Ran a 6-week on-page SEO and content pass for a small business site — keyword mapping, metadata cleanup, and a content calendar.",
    outcomes: [
      "Organic sessions up over a quarter",
      "12 pages re-optimized around search intent",
      "New content calendar adopted going forward",
    ],
    tools: ["SEO", "Content Strategy", "Analytics"],
    href: "#",
  },
  {
    category: "design",
    title: "Portfolio UI Redesign",
    summary:
      "Redesigned a cluttered personal portfolio in Figma — clearer hierarchy, a real type scale, and a consistent component set.",
    outcomes: [
      "Reduced visual noise across every section",
      "Built a reusable component library in Figma",
      "Improved on mobile-first responsiveness",
    ],
    tools: ["Figma", "UI/UX", "Design Systems"],
    href: "#",
  },
  {
    category: "ai",
    title: "AI Workflow Automation",
    summary:
      "Used prompt engineering to automate a repetitive research and summarization task, turning a manual weekly chore into a 10-minute step.",
    outcomes: [
      "Cut a weekly 3-hour task to under 15 minutes",
      "Documented a reusable prompt library",
      "Rolled out to a small automation pipeline",
    ],
    tools: ["AI", "Prompt Engineering", "Automation"],
    href: "#",
  },
];
