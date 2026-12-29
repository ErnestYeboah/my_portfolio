export type Service = {
  number: string;
  title: string;
  summary: string;
  skills: string[];
};

export const serviceGroups: Service[] = [
  {
    number: "01",
    title: "Frontend Development",
    summary:
      "Responsive, accessible interfaces built to feel clear and natural on every screen.",
    skills: [
      "React",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML & CSS",
      "Core Web Vitals",
      "Lazy Loading",
      "Code Splitting",
      "Redux/Redux Toolkit",
      "MUI",
      "Zod",
      "Antd",
      "Vitest & Testing Library",
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    summary:
      "Reliable server-side features and APIs that connect your product to its data and services.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Rate Limiting",
      "Session Auth",
    ],
  },
  {
    number: "03",
    title: "DevOps & Delivery",
    summary:
      "Practical tooling to package applications and keep builds and deployments moving smoothly.",
    skills: ["Docker", "CI/CD"],
  },
];
