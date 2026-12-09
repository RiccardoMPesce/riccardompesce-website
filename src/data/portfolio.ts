import { education } from "./education";

type Focus = "leadership" | "systems" | "data" | "business";

type Experience = {
  readonly id: string;
  readonly employer: string;
  readonly role: string;
  readonly period: string;
  readonly location: string;
  readonly focus: readonly Focus[];
  readonly summary: string;
  readonly contributions: readonly string[];
  readonly tools: readonly string[];
};

type Portfolio = {
  readonly experiences: readonly Experience[];
  readonly projects: readonly {
    readonly name: string;
    readonly role: string;
    readonly description: string;
    readonly url: string;
    readonly tools: readonly string[];
  }[];
  readonly credentials: readonly {
    readonly name: string;
    readonly issuer: string;
    readonly issued: string;
  }[];
  readonly capabilities: readonly {
    readonly title: string;
    readonly description: string;
    readonly items: readonly string[];
  }[];
  readonly education: typeof education;
  readonly toolkit: readonly {
    readonly title: string;
    readonly tools: string;
  }[];
};

/**
 * @description Public career content aligned with the author's master CV on
 * 9 December 2026. Academic foundations remain separate from professional work;
 * private contact details are omitted.
 */
export const portfolio = {
  experiences: [
    {
      id: "alten-solutions",
      employer: "ALTEN Italia",
      role: "Solutions Engineer – Sisal Cross Factory",
      period: "Dec 2026 – Present",
      location: "Rome, Italy · Fully remote",
      focus: ["systems", "data", "business"],
      summary:
        "Cross Factory is Sisal's area for accounting, regulatory compliance and enterprise integration, within the Flutter Entertainment group: terminal lifecycle across the retail network, retailer identity and access, regulatory reporting and integration with partner systems.",
      contributions: [
        "Group ERP migration for revenue accounting, in a multi-party programme with Flutter and a Big Four consulting firm across the UK, India and Italy.",
        "Working sessions with accounting, compliance and business departments, group stakeholders and external consultants, turning reporting needs, data sources and controls into tailored integration solutions.",
        "Adapters, data mappings and re-engineered flows between the player account management platform and retail and online business platforms, aligned with the group standard.",
        "Revenue reconciliation across systems, with traceability for financial controls, audits and regulatory obligations.",
        "Integration and production operations on business-critical services.",
      ],
      tools: ["Java", "Spring Boot", "Oracle Cloud Infrastructure", "Kafka"],
    },
    {
      id: "alten-lead",
      employer: "ALTEN Italia",
      role: "Technical Lead – Sisal Community",
      period: "Jun 2026 – Dec 2026",
      location: "Rome, Italy · Fully remote",
      focus: ["leadership", "systems", "business"],
      summary:
        "Technical delivery of Sisal Community, a fixed-price digital platform, in a client-facing solutions role.",
      contributions: [
        "Led end-to-end delivery: solution architecture, engineering standards, feasibility studies, team coordination and release planning within budget constraints.",
        "Translated business requirements into technical solutions and negotiated feature scope and delivery trade-offs with the client.",
        "Coordinated international vendors and stakeholders across the UK, Thailand and Albania.",
        "Drove high-availability, event-driven distributed systems architecture, integrations and migrations.",
        "Oversaw security, data governance and GDPR-related compliance, supporting technical audits and delivery quality.",
        "Delivered the agreed scope on time and within budget, contributing to negotiations for a one-year extension into 2027 and the client's purchase of additional features beyond the original fixed-price scope.",
        "Conducted technical interviews for ALTEN Italy and Switzerland.",
      ],
      tools: ["Java", "Spring Boot", "Kafka", "Azure Pub/Sub", "Kubernetes"],
    },
    {
      id: "alten-pam",
      employer: "ALTEN Italia",
      role: "Software Engineer – Sisal PAM",
      period: "May 2025 – Jun 2026",
      location: "Rome, Italy · Fully remote",
      focus: ["systems", "data"],
      summary:
        "Modernization of Sisal's Player Account Management platform, supporting player account operations in a regulated gaming environment.",
      contributions: [
        "Contributed to decomposing a legacy PL/SQL platform into approximately eight modular, event-driven services, streamlining development, testing and deployment.",
        "Supported reliability, observability and continuous modernization of production services, collaborating with distributed teams in Italy and Albania.",
      ],
      tools: [
        "Java",
        "Spring Boot",
        "Oracle Cloud Infrastructure",
        "Kubernetes",
        "Argo CD",
      ],
    },
    {
      id: "discovery-reply",
      employer: "Discovery Reply",
      role: "Solutions Engineer",
      period: "Jul 2023 – May 2025",
      location: "Rome, Italy · Fully remote",
      focus: ["systems", "business"],
      summary:
        "Enterprise projects for Sky Deutschland, Sky Italy, Italgas, BAPS and Mediaset, combining solution discovery, systems integration and technical delivery.",
      contributions: [
        "Sky Deutschland, Munich (on-site): cross-departmental stakeholder interviews and use-case documentation for the replacement of ScheduALL, a legacy broadcast resource management platform.",
        "Sky Italy, Enterprise Integration: contract-first services with OpenAPI and Kong API Gateway for enterprise systems integration on Kubernetes.",
        "Sky Italy, Digital Asset Management: platform customization and AWS serverless modernization, accelerating image editing and authentication features.",
        "Italgas (gas distribution utility), BAPS and Mediaset: delivery and maintenance of digital solutions, technical coordination and mentoring of a junior colleague.",
        "Early adoption of AI-assisted and agentic development tools.",
      ],
      tools: ["Java", "Spring Boot", "OpenAPI", "Kong", "AWS"],
    },
    {
      id: "gig",
      employer: "Gaming Innovation Group",
      role: "Big Data Engineer",
      period: "Jan 2022 – Jul 2023",
      location: "Saint Julian, Malta · Fully remote",
      focus: ["systems", "data"],
      summary:
        "Distributed data platforms for international Lottery, Sports and Casino products in regulated markets.",
      contributions: [
        "Data reconciliation, validation and governance supporting regulatory reporting in Serbia, Argentina, Croatia and Maryland (USA), working with internal teams and external regulatory stakeholders.",
        "Event-driven services and real-time data pipelines handling up to 5,000 messages per second.",
        "Technical ownership of assigned projects, from solution design to deployment, monitoring, alerting and troubleshooting.",
        "Reliable data integration for Business Intelligence, Data Science and Quality Assurance teams, with exposure to ML deployment workflows.",
      ],
      tools: [
        "Kafka",
        "RabbitMQ",
        "NiFi",
        "ClickHouse",
        "Kubernetes/OpenShift",
      ],
    },
    {
      id: "evolution",
      employer: "Evolution",
      role: "Commercial Analyst",
      period: "Jan 2021 – Jun 2021",
      location: "Saint Julian’s, Malta · Hybrid",
      focus: ["data", "business"],
      summary:
        "Commercial analysis within Evolution's international B2B gaming business, during the expansion and integration of the NetEnt and Red Tiger brands.",
      contributions: [
        "BI dashboards designed, developed and presented to Key Account Managers, supporting commercial discussions and customer portfolio analysis.",
        "KPI monitoring (GGR, wagering volumes, active players, retention, churn) with Month-over-Month and Year-over-Year analysis.",
        "Support to US-based Key Account Managers in newly regulated American markets, and commercial reporting for NetEnt and Red Tiger.",
        "Collaboration with Commercial Directors and Business Strategy leadership, occasionally in C-level discussions, on performance reviews and commercial delivery planning.",
      ],
      tools: ["Tableau", "Hive", "SQL", "Excel", "Jira"],
    },
    {
      id: "oney",
      employer: "Oney Insurance",
      role: "Business Solutions Engineer",
      period: "Feb 2020 – Sep 2020",
      location: "Sliema, Malta · Hybrid",
      focus: ["data", "business"],
      summary:
        "Business Solutions team within the IT department of Oney Insurance (Oney Group), supporting insurance products for European markets.",
      contributions: [
        "Translated business requirements into technical and functional specifications, taking part in business analysis with operational stakeholders.",
        "Analyzed commercial and operational data to support reconciliation, discrepancy investigation and consistency across insurance systems.",
        "Designed and developed data transformation and integration workflows.",
        "Contributed to feasibility assessments and Machine Learning Proofs of Concept for business applications.",
      ],
      tools: ["Java", "Groovy", "SQL", "Python", "Excel"],
    },
  ],
  projects: [
    {
      name: "CMD Call Graph",
      role: "Open-source contribution",
      description:
        "Contributed to a Python tool that turns calls within Windows CMD scripts into Graphviz visualizations, making legacy script structure easier to inspect. The project is hosted in Microsoft’s public GitHub organization.",
      url: "https://github.com/microsoft/cmd-call-graph",
      tools: ["Python", "Graphviz", "Static analysis", "Windows CMD"],
    },
  ],
  credentials: [
    {
      name: "First Certificate in English · Grade A, score 180",
      issuer: "Cambridge English",
      issued: "Mar 2022",
    },
  ],
  capabilities: [
    {
      title: "Engineering leadership",
      description:
        "From feasibility to delivery, with responsibility for the decisions in between.",
      items: [
        "Technical ownership",
        "Architecture and feasibility studies",
        "Team coordination",
        "Release planning and engineering standards",
      ],
    },
    {
      title: "Business & commercial engagement",
      description:
        "Connecting technical choices to the people, priorities and constraints behind them.",
      items: [
        "Requirements and stakeholder analysis",
        "International clients and vendors",
        "Scope negotiation",
        "Commercial intelligence and KPI analysis",
      ],
    },
    {
      title: "Systems & integration",
      description:
        "Making services, platforms and data flows work together in enterprise environments.",
      items: [
        "Distributed and event-driven systems",
        "Enterprise integration",
        "Cloud infrastructure",
        "Reliability and observability",
      ],
    },
    {
      title: "Data & governance",
      description:
        "Building the paths from operational data to reporting and business decisions.",
      items: [
        "Data engineering and BI",
        "Reconciliation and validation",
        "Regulatory reporting",
        "Data governance and information security",
      ],
    },
  ],
  education,
  toolkit: [
    {
      title: "Industrial (academic and lab)",
      tools:
        "PLC (Siemens TIA Portal, IEC 61131-3), OPC UA, Modbus, PROFINET, MATLAB, OMNeT++",
    },
    {
      title: "Programming & Frameworks",
      tools: "Java, Spring Boot, Python, SQL, C/C++",
    },
    {
      title: "Cloud & Infrastructure",
      tools:
        "Kubernetes/OpenShift, Docker, AWS, Azure, Oracle Cloud Infrastructure, Terraform, Argo CD",
    },
    {
      title: "Data & Integration",
      tools: "Kafka, RabbitMQ, NiFi, ClickHouse, PostgreSQL, Oracle",
    },
    {
      title: "Languages",
      tools: "Italian (native), English (C1)",
    },
  ],
} as const satisfies Portfolio;
