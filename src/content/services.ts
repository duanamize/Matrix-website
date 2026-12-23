import type { Service } from "./schemas";

// Source: "Matrix details.pdf" (scope of work), with wording from the previous website.
export const services: Service[] = [
  {
    slug: "data-center-build-design-pmc",
    number: "01",
    title: "Data center build: design and project management consultancy",
    shortTitle: "Data center build: design and PMC",
    summary:
      "Design management, project management consultancy and implementation services for greenfield and brownfield data centers.",
    body: [
      "This is the core of what Matrix Techno Consulting does. We take a facility from a parcel of land and a target IT load to an accepted, documented building, in four stages with a sign-off at the end of each.",
      "Stage 1 establishes whether the site works and fixes the design basis. Stage 2 turns the signed-off Design Basis Report into tender drawings, specifications and a bill of quantities, and selects partners and OEMs. Stage 3 covers civil, structural and MEP execution through to integrated site acceptance tests. Stage 4 closes out documentation, training and operational readiness.",
      "You can appoint us for a single stage, or for the whole programme. Each module is assessed, documented and scoped to your business vertical and market.",
    ],
    scope: [
      "Site viability assessment and concept design",
      "Design Basis Report (DBR) for MEP, frozen and signed off before detailed design",
      "Site master plan, architecture and structure study",
      "Detailed design engineering, tender drawings and item specifications",
      "Bill of materials and BOQ quantification",
      "Bid invitation, comparison and partner or OEM selection",
      "Detailed project schedule, site supervision and control of execution",
      "Testing and commissioning, integrated site acceptance tests and load validation",
      "Preliminary review of design compliance with Tier III standards",
      "Documentation sign-off, SOPs and final handover",
    ],
    disciplines: [
      "electrical-power",
      "hvac-cooling",
      "civil-structural",
      "fire-protection",
      "elv-bms-security",
      "testing-commissioning",
    ],
    stages: ["site-viability", "detailed-design", "implementation", "handover"],
    seoDescription:
      "Design management, PMC and implementation services for greenfield and brownfield data centers, delivered in four signed-off stages.",
  },
  {
    slug: "oem-alignment-service-portfolio",
    number: "02",
    title: "OEM alignment and service portfolio design and delivery",
    shortTitle: "OEM alignment and service portfolio",
    summary:
      "Technology evaluation, OEM and execution-partner selection, and a service portfolio that the facility can deliver.",
    body: [
      "Equipment and partner choices decide what a facility can sell and what it costs to run. We evaluate technologies, write the technical RFP documents, compare bids and recommend OEMs and execution partners.",
      "On the commercial side we design the service portfolio the facility will offer, including supplementary MEP, automation and security solutions that sit on top of colocation space and power.",
    ],
    scope: [
      "Technology evaluation and selection",
      "Technical RFP documents",
      "Vendor and OEM evaluation and selection",
      "Bid comparison and partner selection",
      "Evaluation of third-party quality, testing and commissioning agencies",
      "Supplementary solutions in MEP and automation",
      "Advanced security solution offerings",
      "Service portfolio design and delivery",
    ],
    disciplines: ["electrical-power", "hvac-cooling", "elv-bms-security", "testing-commissioning"],
    stages: ["detailed-design", "implementation"],
    seoDescription:
      "Technology evaluation, technical RFPs, OEM and partner selection, and service portfolio design for data center operators.",
  },
  {
    slug: "business-development-occupancy",
    number: "03",
    title: "Business development for data center occupancy and usage",
    shortTitle: "Business development and occupancy",
    summary:
      "Presales solution engineering, techno-commercial proposals and tender support that bring customers into the facility.",
    body: [
      "A data center earns its return when the racks are occupied. We support the pursuit side of the business: understanding customer requirements, engineering the solution, estimating and pricing it, and presenting a proposal that stands up technically and commercially.",
      "For government and PSU opportunities, this includes early engagement, technical qualification and Quality-cum-Cost Based Selection (QCBS) tender preparation.",
    ],
    scope: [
      "Presales solution engineering for colocation services",
      "Customer requirement analysis",
      "Estimation, budgeting and cost modelling",
      "Techno-commercial proposals",
      "Specifications, scope of work and SLA drafting",
      "Tender and bid preparation, including QCBS processes",
      "Negotiations and executive presentations",
      "Lead management, sales and presales support",
    ],
    disciplines: ["site-viability-tvra", "health-capacity-audits"],
    stages: ["handover"],
    seoDescription:
      "Colocation presales engineering, cost modelling, techno-commercial proposals and QCBS tender support to fill data center capacity.",
  },
  {
    slug: "infrastructure-system-requirements",
    number: "04",
    title: "Infrastructure and system requirement recommendations",
    shortTitle: "Infrastructure and system requirements",
    summary:
      "Power, cooling, space and building-system recommendations sized to your baseline requirements, from Phase 1 load to end-state capacity.",
    body: [
      "Before a design can be drawn, someone has to decide what the facility needs. Starting from your baseline requirements, we calculate loads, set rack density by zone and recommend the power and cooling schemes that serve it.",
      "The output is a capacity plan that shows how civil, structural and MEPF infrastructure builds up from the first phase to the end state, with a preliminary PUE evaluation and high-level package costs.",
    ],
    scope: [
      "Basic load calculations against customer baselines",
      "Utility power availability for Phase 1 and scaled Phase 2 IT loads",
      "Block diagram of the HT and LT power distribution scheme",
      "Rack density and cooling strategy by zone: air, rear-door or direct-to-chip",
      "Chilled water and CDU sizing",
      "Fire protection systems compliant with NBC 2016",
      "Access control, CCTV architecture, BMS and DCIM monitoring",
      "Phase 1 and Phase 2 capacity plans for CSA and MEPF infrastructure",
      "Preliminary PUE evaluation",
      "High-level infrastructure package costs",
    ],
    disciplines: ["electrical-power", "hvac-cooling", "fire-protection", "elv-bms-security"],
    stages: ["site-viability", "detailed-design"],
    seoDescription:
      "Load calculations, rack density, power and cooling schemes, capacity plans and preliminary PUE for new data center facilities.",
  },
  {
    slug: "lifecycle-management",
    number: "05",
    title: "Complete data center lifecycle management",
    shortTitle: "Lifecycle management",
    summary:
      "The processes, partners and people a facility needs to run as a business after handover.",
    body: [
      "A commissioned building is not yet an operating business. We set up the frameworks around it: onboarding OEM and execution partners, managing contracts, enabling training, and supporting sales and presales.",
      "Our capabilities extend to developing an executable Annual Operating Plan (AOP) and structuring the teams required, so the facility can scale while attracting, developing and retaining people at every level.",
    ],
    scope: [
      "Partner onboarding: OEMs and execution partners",
      "Contract management",
      "Training enablement",
      "Lead management",
      "Sales and presales support",
      "Commission structure",
      "Customer SLA management",
      "Billing and payment processing",
      "Executable Annual Operating Plan (AOP)",
      "Team structure and staffing plans",
    ],
    disciplines: ["health-capacity-audits", "testing-commissioning"],
    stages: ["handover"],
    seoDescription:
      "Partner onboarding, contract and SLA management, training, billing and an Annual Operating Plan for data center operators.",
  },
  {
    slug: "assessments-audits",
    number: "06",
    title: "Assessments, audits and quality assurance",
    shortTitle: "Assessments and audits",
    summary:
      "Independent reviews of health, capacity, quality and safety before, during and after a build.",
    body: [
      "An outside review finds problems while they are still cheap to fix. We define the audit scope and parameters, inspect the site at intervals, and report deviations against the project specification.",
      "For operating facilities, infrastructure health and capacity analysis assesses the current state and predicts when technology will need to be refreshed.",
    ],
    scope: [
      "Infrastructure health and capacity analysis",
      "Technology refresh prediction for the facility",
      "Scope and audit parameters for environmental, health, safety, financial and project deliverables",
      "Reporting and escalation procedures",
      "Periodic site visits to inspect progress and quality controls",
      "Pre-project and post-project audits against project specifications",
      "Peer review and design review",
      "Audit reports and liaison with contractors and clients to close deviations",
    ],
    disciplines: ["health-capacity-audits", "testing-commissioning"],
    stages: ["implementation", "handover"],
    seoDescription:
      "Infrastructure health and capacity analysis, EHS and project audits, peer review and design review for data center facilities.",
  },
];
