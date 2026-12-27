export const employment = [
  {
    company: "Control Risks",
    role: "Software Engineer (Mid-Level)",
    period: "March 2023 — October 2026",
    summary: "Enterprise screening and due-diligence software, built with C#/.NET, React, TypeScript and Azure.",
    contributions: [
      { title: "React interfaces", detail: "Built React and TypeScript screens from Figma designs, and refactored a large page into smaller components that were easier to change." },
      { title: "APIs & data migration", detail: "Moved API endpoints from a monolith to Azure Functions and migrated SQL Server data to Cosmos DB, preserving the business rules." },
      { title: "Service integration", detail: "Helped connect two products through Azure Service Bus, and updated screens, APIs and data mappings for a LexisNexis integration upgrade." },
      { title: "Production issues", detail: "Fixed wrong screening match counts by tracing the business rules and testing the alert endpoints. No new cases appeared in about a month of follow-up." },
      { title: "Testing & delivery", detail: "Reached 60% unit-test coverage in assigned modules with xUnit and Jest, reviewed pull requests and followed changes through QA and production." },
    ],
  },
  {
    company: "Live And Invest Overseas",
    role: "Web Specialist (Web Development)",
    period: "September 2020 — October 2022",
    summary: "Responsive websites, performance investigation and day-to-day reliability.",
    contributions: [
      { title: "Responsive delivery", detail: "Maintained WordPress websites and promotional pages, and modified existing themes and internal plugins." },
      { title: "Performance & maintenance", detail: "Simplified CSS and JavaScript to improve load times." },
    ],
  },
];

export const education = [
  { degree: "Master’s Degree in Software Engineering", institution: "Technological University of Panama", period: "2023–2025" },
  { degree: "Mechatronic Engineering", institution: "University of Panama", period: "2015–2021" },
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "Portuguese", level: "Native" },
  { name: "English", level: "Professional" },
];

export const capabilities = [
  { title: "Interfaces with care", detail: "React workflows with validation, preserved drafts and recoverable uploads." },
  { title: "APIs that hold together", detail: "Asynchronous services, data migrations and server-enforced permissions." },
  { title: "Follow the issue through", detail: "Trace failures across services and verify fixes with focused tests." },
];

export const technologyGroups = [
  { title: "Interfaces", tools: ["React", "TypeScript", "React Native", "JavaScript", "HTML & CSS", "Tailwind CSS"] },
  { title: "APIs & services", tools: ["C#/.NET", "ASP.NET Core", "REST", "GraphQL", "Node.js & NestJS (personal projects)"] },
  { title: "Data & cloud", tools: ["SQL Server", "PostgreSQL", "Azure Cosmos DB", "Microsoft Azure", "Service Bus", "Blob Storage"] },
  { title: "Quality & delivery", tools: ["xUnit", "Jest", "Git", "Azure DevOps", "OpenAPI"] },
];
