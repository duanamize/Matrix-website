import type { Discipline } from "./schemas";

// "scope" is what Matrix Techno Consulting offers (Matrix details.pdf).
// "experience" is the founder's work in previous roles (profile.pdf) and is labelled as such on the page.
export const disciplines: Discipline[] = [
  {
    slug: "electrical-power",
    code: "E",
    title: "Electrical and power",
    shortTitle: "Electrical and power",
    system: "power",
    summary:
      "From the utility feeder to the rack: HT and LT distribution, transformers, generators, UPS and earthing.",
    body: [
      "Power is the first constraint on any data center site. We start with what the utility can supply and by when, then work down the power train to the rack.",
      "At concept stage this produces a single line diagram with concurrently maintainable A and B power paths. In detailed design it becomes tender drawings, specifications and quantities. On site it is HT and LT works, distribution and load validation.",
    ],
    scope: [
      "Power demand and supply: utility availability against Phase 1 and Phase 2 IT loads",
      "Basic load calculations against customer baselines",
      "Concept single line diagram with concurrently maintainable A and B power paths",
      "Block diagram of the HT and LT power distribution scheme",
      "Master plan of backup power: DG sets, fuel yard, UPS and battery rooms",
      "Power distribution scheme to server and network racks",
      "Earth pit layouts for equipment earthing, and lightning protection systems",
      "Concept electrical room equipment plans",
    ],
    experience: [
      "HT power procurement and commissioning, including integration of 33 kV / 11 kV power into HT panels",
      "Commissioning of HT and LT distribution panels",
      "Transformer installation, termination, power-up and commissioning",
      "Bus bar trunking installation and equipment termination across critical power paths",
      "DG yard and HSD (fuel) works for backup power",
    ],
    services: ["data-center-build-design-pmc", "infrastructure-system-requirements"],
    seoDescription:
      "Data center electrical consulting: utility feasibility, single line diagrams with A and B paths, HT/LT distribution, DG, UPS and earthing.",
  },
  {
    slug: "hvac-cooling",
    code: "M",
    title: "HVAC and cooling",
    shortTitle: "HVAC and cooling",
    system: "cooling",
    summary:
      "Cooling strategy by zone, chilled water and CDU sizing, and the plant that serves it.",
    body: [
      "Rack density decides the cooling method. We set density zone by zone and recommend air, rear-door or direct-to-chip cooling for each, which matters most where GPU racks sit beside conventional ones.",
      "From there we size chilled water plant and coolant distribution units at a high level, plan chilled water circulation across the floors, and evaluate the design for an efficient PUE.",
    ],
    scope: [
      "Rack density and cooling strategy by zone: air, rear-door or direct-to-chip",
      "Chilled water and CDU sizing against baselined requirements",
      "Chilled water circulation across the floors of the data center",
      "Block diagrams of mechanical power and cooling distribution",
      "Cooling distribution scheme to server and network racks",
      "Preliminary PUE: evaluation of the design for efficiency",
      "Execution of chillers, PAHU, CDU, pumps and low-side mechanical works",
    ],
    experience: [
      "HVAC erection and commissioning on colocation and customer data center builds",
      "Infrastructure for hyperscale and HPC requirements",
    ],
    services: ["data-center-build-design-pmc", "infrastructure-system-requirements"],
    seoDescription:
      "Data center cooling consulting: rack density by zone, air, rear-door and direct-to-chip strategies, chilled water and CDU sizing, PUE.",
  },
  {
    slug: "civil-structural",
    code: "C",
    title: "Civil and structural",
    shortTitle: "Civil and structural",
    system: "civil",
    summary:
      "Master plan, building stack, structural concept and the construction that carries the load.",
    body: [
      "A data center building is planned around equipment: how it arrives, where it sits and what the floor must carry. The site master plan is drawn for the end-state capacity, so yards, roads and risers do not have to move when Phase 2 arrives.",
      "The structural concept sets the column grid, floor loading for data center areas and GPU zones, and foundation type. Construction is RCC or structural steel.",
    ],
    scope: [
      "Site master plan for the end-state development, with ancillary areas",
      "Access and egress, vehicle and material movement, and equipment delivery routes",
      "Transformer, DG and chiller yards, fuel and water systems, parking and fire tender access",
      "Block floor plans with technical areas, building stack and sections",
      "AAI height check, area and FSI statement against local body regulations",
      "Structural concept: column grid, floor loading for DC areas and GPU zones, foundation type",
      "Dedicated service shafts, space and riser plans",
      "Approximate construction cost for the data center building",
      "Excavation, foundations, RCC or structural steel construction, external roads",
    ],
    experience: [
      "Design management and execution of structural strengthening of a core-and-shell RCC frame (columns, beams, slabs) to meet floor load criteria, with load testing for verification",
      "Civil structure for electrical duct trenches on a 500-rack national data center",
      "Roads and major-span bridges for Central and Western Railways, and infrastructure for State MIDC",
    ],
    services: ["data-center-build-design-pmc"],
    seoDescription:
      "Data center civil and structural consulting: master plan, building stack, FSI and height checks, floor loading for GPU zones.",
  },
  {
    slug: "elv-bms-security",
    code: "ELV",
    title: "ELV, BMS and security",
    shortTitle: "ELV, BMS and security",
    system: "elv",
    summary:
      "Access control, CCTV, building management and DCIM monitoring, planned around security zones.",
    body: [
      "Security in a data center is zoned. Areas are identified and demarcated by the criticality of the infrastructure inside, operational requirements, who is authorised to enter and the risks involved.",
      "On that zoning sit the electronic systems: access control and CCTV architecture, the building management system and DCIM monitoring. The same stage plans fibre entry: diverse routes and two building entries.",
    ],
    scope: [
      "Security zoning by infrastructure criticality, personnel authorisation and risk",
      "Access control and CCTV architecture",
      "Electronic and physical security",
      "BMS and DCIM monitoring",
      "Fibre connectivity: carrier points of presence, diverse routes and two building entries",
      "Detailed design of safety and security services",
      "ELV, safety and security services implementation",
    ],
    experience: [
      "Structured cabling, cage-level and rack-level security, and video surveillance on colocation builds",
      "Automation and building management systems",
    ],
    services: ["data-center-build-design-pmc", "infrastructure-system-requirements"],
    seoDescription:
      "Data center ELV consulting: security zoning, access control, CCTV architecture, BMS and DCIM monitoring, diverse fibre entries.",
  },
  {
    slug: "fire-protection",
    code: "F",
    title: "Fire protection",
    shortTitle: "Fire protection",
    system: "fire",
    summary: "Building fire protection systems proposed and designed to NBC 2016.",
    body: [
      "Fire protection is proposed at concept stage alongside the MEP design, compliant with the National Building Code of India 2016, and carried through detailed design into fire fighting works on site.",
      "The site master plan reserves fire tender access from the outset.",
    ],
    scope: [
      "Building fire protection systems proposed at concept stage",
      "Compliance with NBC 2016",
      "Fire tender access in the site master plan",
      "Detailed MEPF design, specifications and tender documents",
      "Fire fighting works during implementation",
    ],
    experience: [],
    services: ["data-center-build-design-pmc", "infrastructure-system-requirements"],
    seoDescription:
      "Data center fire protection consulting: systems proposed and designed to NBC 2016, from concept through fire fighting works.",
  },
  {
    slug: "testing-commissioning",
    code: "T&C",
    title: "Testing and commissioning",
    shortTitle: "Testing and commissioning",
    summary:
      "Site acceptance, integrated system tests, load validation and redundancy simulation before the facility takes live load.",
    body: [
      "A facility is proven by testing it. The commissioning phase runs integrated site acceptance tests, validates the design under load and simulates the loss of redundant paths to confirm the building behaves as drawn.",
      "For facilities seeking Uptime Institute certification, we carry out a preliminary study of design compliance with Tier III standards at concept stage, so gaps are found before they are built.",
    ],
    scope: [
      "Testing and commissioning phase planning",
      "Integrated site acceptance tests",
      "Load validation",
      "Redundancy simulation and test phases",
      "Preliminary study of design compliance with Tier III standards",
      "Evaluation and recommendation of third-party quality, testing and commissioning agencies",
      "Validation for stage-wise delivery (ready for service)",
    ],
    experience: [
      "SAT, UAT and IST conduction",
      "Participation in Integrated System Testing during a Tier IV Uptime certification",
      "Uptime Institute Tier Certification of Design Documents (TCDD) on a Tier IV captive data center",
      "Uptime Institute Tier Certification of Constructed Facility (TCCF) on a Tier IV colocation facility",
    ],
    services: ["data-center-build-design-pmc", "assessments-audits"],
    seoDescription:
      "Data center testing and commissioning: integrated site acceptance tests, load validation, redundancy simulation and Tier III review.",
  },
  {
    slug: "health-capacity-audits",
    code: "AUD",
    title: "Health and capacity audits",
    shortTitle: "Health and capacity audits",
    summary:
      "Where an operating facility stands today, how much headroom it has, and when its technology will need refreshing.",
    body: [
      "Infrastructure health and capacity analysis assesses a facility and predicts its technology refresh. It is the starting point for augmentation, consolidation and upgrade decisions.",
      "During a build, audits compare what is on site with the project specification, and enforce corrective measures where they differ.",
    ],
    scope: [
      "Infrastructure health and capacity analysis",
      "Technology refresh assessment and prediction",
      "Audit scope and parameters: environmental, health, safety, financial and project deliverables",
      "Reporting and escalation procedures",
      "Periodic site visits: progress, quality controls and EHS adherence",
      "Pre-project and post-project audits against project specifications",
      "Audit reports and liaison with contractors and clients through handover",
    ],
    experience: [
      "Peer review, audit and PMC for data center projects of telecom, utility and enterprise clients",
      "Consolidation of multiple data centers and capacity enhancement of a captive facility",
    ],
    services: ["assessments-audits", "lifecycle-management"],
    seoDescription:
      "Data center audits: infrastructure health and capacity analysis, technology refresh prediction, EHS and project deliverable audits.",
  },
  {
    slug: "site-viability-tvra",
    code: "SV",
    title: "Site viability and TVRA",
    shortTitle: "Site viability and TVRA",
    summary:
      "Survey, soil, environment, power, fibre and threat assessment, brought together in a go or no-go recommendation.",
    body: [
      "Site due diligence answers one question: should a data center be built here? Each study removes an unknown: what the ground can carry, what the air will do to electronics, how much power the grid can spare, and how fibre reaches the building.",
      "The Threat, Vulnerability and Risk Assessment (TVRA) identifies what could disrupt or damage the facility, natural or man-made. Each threat is scored for likelihood and impact, with the controls needed to bring the risk to an acceptable level.",
    ],
    scope: [
      "Definition of customer baseline requirements",
      "Site and land survey with levels and boundaries on a CAD grid, and contour survey",
      "Soil investigation and geotechnical services: test specification, agency shortlisting, site supervision and interpretation of results",
      "Seismic zone classification",
      "Environment tests: 30-day corrosion coupons to ISA 71.04, air and water quality",
      "TVRA: natural and man-made hazards, security, drainage and flood risk, scored with mitigations",
      "Power and grid feasibility: nearest substations, spare capacity, voltage, dual-feeder route and connection timeline",
      "Fibre connectivity: carrier points of presence, diverse routes and two building entries",
      "Site suitability report with a go or no-go recommendation",
    ],
    experience: [
      "Site studies, feasibility analyses and detailed engineering compilations",
      "Site design validation",
    ],
    services: ["data-center-build-design-pmc", "business-development-occupancy"],
    seoDescription:
      "Data center site due diligence: land and soil surveys, corrosion tests, power and fibre feasibility, TVRA and a go or no-go report.",
  },
];
