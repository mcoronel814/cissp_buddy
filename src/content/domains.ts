import type { Domain } from "../types";

export const DOMAINS: Domain[] = [
  {
    id: 1,
    slug: "security-and-risk-management",
    name: "Security and Risk Management",
    shortName: "Risk",
    weight: 16,
    summary:
      "Governance, risk treatment, legal duties, and the decisions that set security direction.",
  },
  {
    id: 2,
    slug: "asset-security",
    name: "Asset Security",
    shortName: "Assets",
    weight: 10,
    summary:
      "Classification, ownership, retention, and how data is handled through its life.",
  },
  {
    id: 3,
    slug: "security-architecture-and-engineering",
    name: "Security Architecture and Engineering",
    shortName: "Architecture",
    weight: 13,
    summary:
      "Design principles, models, cryptography concepts, and physical security tradeoffs.",
  },
  {
    id: 4,
    slug: "communication-and-network-security",
    name: "Communication and Network Security",
    shortName: "Network",
    weight: 13,
    summary:
      "Trust boundaries, secure channels, and where network controls actually sit.",
  },
  {
    id: 5,
    slug: "identity-and-access-management",
    name: "Identity and Access Management",
    shortName: "IAM",
    weight: 13,
    summary:
      "Who is asking, what they may do, and how access is granted and removed.",
  },
  {
    id: 6,
    slug: "security-assessment-and-testing",
    name: "Security Assessment and Testing",
    shortName: "Assessment",
    weight: 12,
    summary:
      "How you find out whether controls work, and what you do with the findings.",
  },
  {
    id: 7,
    slug: "security-operations",
    name: "Security Operations",
    shortName: "Operations",
    weight: 13,
    summary:
      "Incidents, monitoring, change, recovery, and the day-to-day running of security.",
  },
  {
    id: 8,
    slug: "software-development-security",
    name: "Software Development Security",
    shortName: "Software",
    weight: 10,
    summary:
      "Building and buying software without treating security as a final gate.",
  },
];

export function domainById(id: number) {
  return DOMAINS.find((domain) => domain.id === id) ?? null;
}

export function domainBySlug(slug: string) {
  return DOMAINS.find((domain) => domain.slug === slug) ?? null;
}
