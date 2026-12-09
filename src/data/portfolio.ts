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
  readonly community: readonly {
    readonly role: string;
    readonly organization: string;
    readonly period: string;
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
 * @description Public career content reconciled with the English Google Doc and
 * LinkedIn profile on 11 November 2026; the author confirmed June 2026 for the ALTEN
 * role transition. Academic foundations remain separate from professional work;
 * private contact details and the source document's access URL are omitted.
 */
export const portfolio = {
  experiences: [
    {
      id: "alten-solutions",
      employer: "ALTEN",
      role: "Solutions Engineer · Sisal Cross Factory",
      period: "Dec 2026 — Present",
      location: "Rome, Italy · Fully remote",
      focus: ["systems", "data", "business"],
      summary:
        "Sisal's area for accounting, regulatory compliance and enterprise integration within the Flutter Entertainment group (terminal lifecycle across the retail network, retailer identity and access, regulatory reporting, partner integration).",
      contributions: [
        "Group ERP migration for revenue accounting in a multi-party programme with Flutter and a Big Four consulting firm across the UK, India and Italy.",
        "Working sessions with accounting, compliance and business teams.",
        "Adapters, data mappings and re-engineered flows aligned with the group standard.",
        "Revenue reconciliation across systems with traceability for financial controls, audits and regulatory obligations.",
      ],
      tools: ["Java", "Spring Boot", "Oracle Cloud Infrastructure", "Kafka"],
    },
    {
      id: "alten-lead",
      employer: "ALTEN",
      role: "Technical Lead · Sisal Community",
      period: "Jun 2026 — Dec 2026",
      location: "Rome, Italy · Fully remote",
      focus: ["leadership", "systems", "business"],
      summary:
        "Client-facing ownership of a fixed-price project: scope negotiation with the client and vendor coordination, connected to architecture and delivery.",
      contributions: [
        "Translate business requirements into technical solutions, negotiate scope and delivery trade-offs, and coordinate vendors and stakeholders across the UK, Thailand and Albania.",
        "Lead solution architecture, feasibility studies, engineering standards, team coordination and release planning within budget constraints.",
        "Drive distributed systems integrations and migrations across Oracle Cloud and Azure.",
        "Manage integrations and migrations involving Tipster and Social Plus, aligning technical choices with vendor capabilities and delivery priorities.",
        "Oversee security and data governance, supporting GDPR-related compliance, technical audits and delivery quality.",
        "Led delivery of the agreed scope on time and within budget, contributing to negotiations for a one-year extension into 2027 and additional feature purchases, with further releases scheduled.",
        "Conduct technical interviews for ALTEN Italy and Switzerland.",
      ],
      tools: ["Java", "Kafka", "Kubernetes", "Oracle Cloud", "Azure"],
    },
    {
      id: "alten-backend",
      employer: "ALTEN",
      role: "Backend Engineer · Sisal PAM",
      period: "May 2025 — Jun 2026",
      location: "Rome, Italy · Fully remote",
      focus: ["systems", "data"],
      summary:
        "Modernization of player account services, from a complex PL/SQL codebase to modular Java services.",
      contributions: [
        "Contributed, under the team lead’s coordination, to decomposing a PL/SQL codebase into approximately eight Java/Spring Boot microservices, streamlining development, testing and deployment within a time-and-materials engagement.",
        "Worked with event-driven services using Kafka, transactional outbox and CQRS patterns to support distributed data processing and integration.",
        "Developed integration and batch components with Spring Data, Spring Batch, Spring Kafka, Spring Security and Spring Cloud, using SQL databases, Oracle Cloud Infrastructure and Kubernetes.",
        "Supported observability, reliability and continuous modernization in collaboration with distributed engineering teams, including Sisal Albania.",
        "Participated in architecture discussions and technology evaluations, including experimentation with emerging Java releases.",
      ],
      tools: ["Java", "Spring Boot", "Kafka", "Oracle Cloud", "Kubernetes"],
    },
    {
      id: "discovery-reply",
      employer: "Discovery Reply",
      role: "Software & Solutions Engineer",
      period: "Jul 2023 — May 2025",
      location: "Rome, Italy · Fully remote",
      focus: ["systems", "business"],
      summary:
        "Enterprise integration, digital platforms and solution discovery across media and other client environments.",
      contributions: [
        "Developed contract-first microservices for Sky Italy with OpenAPI, Java/Spring Boot and Kong, contributing to enterprise integration with Kubernetes, Terraform and Jenkins.",
        "Customized a Digital Asset Management platform with Java, PHP and React, and contributed to image-editing and authentication features through AWS serverless modernization with Lambda, DynamoDB and Cognito.",
        "Joined an on-site consulting engagement for Sky Deutschland in Munich, interviewing stakeholders and documenting use cases for the replacement of ScheduALL.",
        "Delivered and maintained web solutions for Italgas, BAPS and Mediaset using WordPress, PHP and Figma, developed custom plugins and mentored a junior colleague.",
        "Explored Camunda workflow orchestration and experimented with AI-assisted development, including Cline and internal Reply tools.",
      ],
      tools: ["Java", "Spring Boot", "OpenAPI", "AWS", "Terraform"],
    },
    {
      id: "gig",
      employer: "Gaming Innovation Group",
      role: "Big Data Solutions Engineer",
      period: "Jan 2022 — Jul 2023",
      location: "Saint Julian, Malta · Fully remote",
      focus: ["systems", "data"],
      summary:
        "Event-driven data platforms supporting international products, regulatory reporting and downstream analytics.",
      contributions: [
        "Engineered microservices and distributed data pipelines supporting up to 5,000 messages per second across Lottery, Sports and Casino products.",
        "Designed and implemented ETL and data warehousing workflows with RabbitMQ, NiFi, Avro, Kafka and ClickHouse within a Lambda Architecture.",
        "Developed data reconciliation, validation and governance solutions for reporting requirements in markets including Serbia, Argentina, Croatia and Maryland, USA.",
        "Owned assigned projects from solution design through deployment, monitoring and troubleshooting, working with internal teams and external regulatory stakeholders.",
        "Implemented monitoring and alerting to detect processing failures and notify the relevant teams through Slack and email.",
        "Supported BI, Data Science and QA teams, with exposure to FastAPI-based machine learning deployment workflows.",
      ],
      tools: ["Kafka", "RabbitMQ", "NiFi", "ClickHouse", "Python"],
    },
    {
      id: "evolution",
      employer: "Evolution Gaming",
      role: "Commercial & Business Intelligence Analyst",
      period: "Jan 2021 — Jun 2021",
      location: "Saint Julian’s, Malta · Hybrid",
      focus: ["data", "business"],
      summary:
        "KPI analysis for Key Account Managers and commercial leadership, including support for an expansion into newly regulated US markets.",
      contributions: [
        "Designed and presented BI dashboards for Key Account Managers, supporting customer portfolio analysis and product performance evaluation across GGR, wagering, player activity, churn and retention, with month-on-month and year-on-year reporting.",
        "Supported US commercial teams in newly regulated markets and reporting for the integrated NetEnt and Red Tiger brands.",
        "Built analytical sources with Apache Hive and tailored Excel reports for commercial requirements and performance investigations.",
        "Collaborated with Commercial Directors and Business Strategy leadership, occasionally engaging with C-level stakeholders, to connect analysis with commercial delivery planning.",
      ],
      tools: ["Tableau", "Hive", "SQL", "Excel", "Jira"],
    },
    {
      id: "oney",
      employer: "Oney Insurance",
      role: "Business & Data Solutions Analyst",
      period: "Feb 2020 — Sep 2020",
      location: "Sliema, Malta · Hybrid",
      focus: ["data", "business"],
      summary:
        "Business reconciliation, data integration and feasibility analysis for insurance operations serving European markets within the French Oney Group.",
      contributions: [
        "Analyzed commercial and operational data to investigate discrepancies and support consistency across insurance systems.",
        "Worked with business stakeholders to translate requirements into data transformation and integration workflows.",
        "Contributed to feasibility analysis and machine learning proofs of concept for potential business applications.",
        "Connected analytics and data engineering with the operational requirements of European insurance products, working directly with business stakeholders.",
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
  community: [],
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
      title: "Programming & frameworks",
      tools: "Java, Spring Boot, Python, SQL, JavaScript",
    },
    {
      title: "Cloud & infrastructure",
      tools:
        "AWS, Oracle Cloud, Azure, Kubernetes/OpenShift, Docker, Terraform, Argo CD, GitOps, CI/CD",
    },
    {
      title: "Data & integration",
      tools:
        "Kafka, RabbitMQ, NiFi, Avro, ClickHouse, PostgreSQL, Oracle, MySQL, Redis, Hive, DynamoDB",
    },
  ],
} as const satisfies Portfolio;
