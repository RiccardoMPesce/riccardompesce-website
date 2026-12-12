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
        "Cross Factory is Sisal's area for regulatory compliance, enterprise integration and accounting within the Flutter Entertainment group: terminal lifecycle across the retail network, retailer identity and access, regulatory reporting and integration with partner systems.",
      contributions: [
        "Integration and production operations of business-critical, high-availability services in a regulated environment.",
        "Adapters, data mappings and re-engineered event-driven flows between the player account management platform and the retail and online platforms, aligned with the group standard.",
        "Reconciliation across systems with end-to-end traceability for controls, audits and regulatory obligations.",
        "Working sessions with compliance and business departments, group stakeholders and external consultants, turning requirements, data sources and controls into tailored integration solutions.",
        "Group ERP migration in a multi-party programme with Flutter and a Big Four consulting firm across the UK, India and Italy.",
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
        "End-to-end technical delivery of Sisal Community, a fixed-price digital platform, in a client-facing solutions role.",
      contributions: [
        "Owned delivery from feasibility studies, solution architecture and engineering standards to release planning and production, within budget constraints.",
        "Translated business requirements into technical solutions and negotiated feature scope and delivery trade-offs with the client.",
        "Coordinated international vendors and stakeholders across the UK, Thailand and Albania.",
        "Drove high-availability, event-driven distributed architecture, integrations and migrations.",
        "Owned security, data governance and GDPR compliance, supporting technical audits.",
        "Delivered the agreed scope on time and within budget; the client extended the programme into 2027 and purchased features beyond the original fixed-price scope.",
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
        "Modernization of Sisal's Player Account Management platform, a 24/7 production system in a regulated environment.",
      contributions: [
        "Contributed to decomposing a legacy PL/SQL platform into approximately eight modular, event-driven services, streamlining development, testing and deployment.",
        "Supported reliability, observability and continuous modernization of production services, with distributed teams in Italy and Albania.",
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
        "Enterprise projects across broadcasting, media and gas distribution for Sky Deutschland, Sky Italy, Italgas, BAPS and Mediaset: on-site discovery, systems integration and technical delivery.",
      contributions: [
        "Sky Deutschland, Munich (on-site): cross-departmental stakeholder interviews and use-case documentation for the replacement of ScheduALL, the legacy platform scheduling broadcast facilities, equipment and crews.",
        "Italgas, Italy's main gas distribution operator: delivery and maintenance of digital solutions.",
        "Sky Italy, Enterprise Integration: contract-first services with OpenAPI and Kong API Gateway for enterprise systems integration on Kubernetes.",
        "Sky Italy: AWS serverless modernization of the Digital Asset Management platform.",
        "BAPS and Mediaset: delivery and technical coordination, mentoring a junior colleague.",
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
        "Real-time, distributed data platforms for lottery, sports and casino products in regulated markets across Europe, Latin America and the US.",
      contributions: [
        "Event-driven services and real-time data pipelines handling up to 5,000 messages per second.",
        "Data reconciliation, validation and governance behind regulatory reporting in Serbia, Argentina, Croatia and Maryland (USA), investigating anomalies with internal teams and external regulators.",
        "Technical ownership of assigned projects, from solution design to deployment, monitoring, alerting and troubleshooting in production.",
        "Reliable data integration for Business Intelligence, Data Science and Quality Assurance teams, with exposure to ML model deployment workflows.",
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
        "Commercial analysis within Evolution's international B2B business, during the integration of the NetEnt and Red Tiger brands.",
      contributions: [
        "KPI analysis and dashboards for Key Account Managers, supporting B2B customer reviews.",
        "Support to US-based Key Account Managers in newly regulated American markets.",
        "Performance reviews with Commercial Directors and Business Strategy leadership.",
      ],
      tools: ["SQL", "Hive", "Tableau"],
    },
    {
      id: "oney",
      employer: "Oney Insurance",
      role: "Business Solutions Engineer",
      period: "Feb 2020 – Sep 2020",
      location: "Sliema, Malta · Hybrid",
      focus: ["data", "business"],
      summary:
        "Business Solutions team within the IT department of Oney Insurance (Oney Group), serving European markets.",
      contributions: [
        "Translated business requirements into technical and functional specifications with operational stakeholders.",
        "Data transformation and integration workflows, with reconciliation and discrepancy investigation across systems.",
        "Feasibility assessments and machine learning proofs of concept.",
      ],
      tools: ["Java", "Groovy", "SQL", "Python"],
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
      title: "Solutions engineering & delivery",
      description:
        "From discovery with the client to a system running in production, with responsibility for the decisions in between.",
      items: [
        "On-site requirements discovery",
        "Feasibility, architecture and scope negotiation",
        "Technical leadership of fixed-price delivery",
        "International clients, vendors and stakeholders",
      ],
    },
    {
      title: "Critical systems & integration",
      description:
        "Keeping business-critical services available, integrated and auditable.",
      items: [
        "High-availability, event-driven systems",
        "Enterprise and partner integration",
        "Production operations, monitoring and alerting",
        "Legacy modernization",
      ],
    },
    {
      title: "Real-time data, security & compliance",
      description: "Data that operators, auditors and regulators can rely on.",
      items: [
        "Streaming pipelines up to 5,000 messages per second",
        "Reconciliation, validation and anomaly investigation",
        "Regulatory reporting and audits",
        "Security, data governance and GDPR",
      ],
    },
    {
      title: "Industrial automation & OT (academic and lab)",
      description:
        "The engineering foundation of my M.Sc., and the direction of my work.",
      items: [
        "PLC programming (IEC 61131-3) and PID control",
        "Industrial networks: PROFINET, EtherCAT, OPC UA, Modbus, TSN",
        "IoT and cyber-physical systems",
        "Network security and deep learning on signals",
      ],
    },
  ],
  education,
  toolkit: [
    {
      title: "Industrial & IoT (academic and lab)",
      tools:
        "PLC (Siemens TIA Portal, IEC 61131-3), PID control, PROFINET, EtherCAT, OPC UA, Modbus, TSN, MQTT, CoAP, MATLAB, OMNeT++",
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
