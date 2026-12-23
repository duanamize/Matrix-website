import type { z } from "zod";
import type { lifecycleSchema } from "./schemas";

// Source: "Matrix details.pdf", stages A to D. The Stage 1 example omits client and commercial details.
export const lifecycle: z.input<typeof lifecycleSchema> = {
  systems: [
    { id: "power", code: "E", label: "Power", discipline: "electrical-power" },
    { id: "cooling", code: "M", label: "Cooling", discipline: "hvac-cooling" },
    { id: "civil", code: "C", label: "Civil and structure", discipline: "civil-structural" },
    { id: "fire", code: "F", label: "Fire protection", discipline: "fire-protection" },
    { id: "elv", code: "ELV", label: "ELV and BMS", discipline: "elv-bms-security" },
  ],
  stages: [
    {
      id: "site-viability",
      number: "01",
      title: "Ascertain site viability and development",
      shortTitle: "Site viability",
      summary:
        "Site due diligence, MEP concept design and an architecture and structure study. It ends with a go or no-go recommendation and a frozen Design Basis Report.",
      activities: [
        "Define the customer's baseline requirements",
        "Site and land survey with levels and boundaries on a CAD grid",
        "Site feasibility study and TVRA report",
        "Soil investigation and geotechnical services",
        "Environment tests: 30-day corrosion coupons to ISA 71.04, air and water quality",
        "Power and grid feasibility, dual-feeder route and connection timeline",
        "Fibre connectivity: carrier points of presence, diverse routes and two building entries",
        "MEP concept design and Design Basis Report",
        "Site master plan, floor stack, FSI statement and structural concept",
        "Site suitability report with a go or no-go recommendation",
      ],
      gate: "Design Basis Report frozen and signed off",
      link: { label: "Site viability and TVRA", href: "/services/disciplines/site-viability-tvra" },
      systems: {
        power:
          "Grid feasibility: nearest substations, spare capacity, voltage and a dual-feeder route. Concept single line diagram with A and B paths.",
        cooling:
          "Rack density and cooling strategy by zone: air, rear-door or direct-to-chip. High-level chilled water and CDU sizing.",
        civil:
          "Land and contour survey, soil investigation, site master plan and structural concept: column grid, floor loading, foundation type.",
        fire: "Fire protection systems proposed to NBC 2016. Fire tender access reserved in the master plan.",
        elv: "Security zoning, access control and CCTV architecture. Diverse fibre routes with two building entries.",
      },
    },
    {
      id: "detailed-design",
      number: "02",
      title: "Detailed design engineering",
      shortTitle: "Detailed design",
      summary:
        "The signed-off concept becomes tender-ready engineering: design basis for every discipline, drawings, specifications, quantities and partner selection.",
      activities: [
        "Vetting of load calculations",
        "Detailed design basis for architectural, structural, MEPF, safety and security services",
        "Standards and codes defined for each engineering discipline",
        "Technology selection, equipment sizing and client approvals",
        "Bill of materials and BOQ quantification",
        "Tender drawings (AutoCAD)",
        "Item specifications",
        "Technical tender documentation",
        "Release of tender bids",
        "Bid invitation, comparison and partner or OEM selection",
      ],
      gate: "Partners and OEMs selected",
      link: {
        label: "Infrastructure and system requirements",
        href: "/services/infrastructure-system-requirements",
      },
      systems: {
        power:
          "Load calculations vetted and equipment sized. HT and LT tender drawings, item specifications and BOQ.",
        cooling:
          "Cooling technology selected and equipment sized for client approval. Specifications and quantities for tender.",
        civil: "Detailed architectural and structural design basis, and tender drawings.",
        fire: "Detailed MEPF design to the standards and codes defined for the project.",
        elv: "Detailed design of safety and security services. Tender documents, bid comparison and OEM selection.",
      },
    },
    {
      id: "implementation",
      number: "03",
      title: "Project implementation",
      shortTitle: "Implementation",
      summary:
        "Execution from site preparation to integrated testing: civil and structural works, MEP installation, supervision and commissioning.",
      activities: [
        "Detailed project schedule",
        "Site preparation to the finalised tender drawings",
        "Area demarcation and allocation of services",
        "Excavation and foundations",
        "Civil and structural works: RCC or structural steel construction",
        "External roads and ancillary area development",
        "MEP execution: HT, LT, power distribution, chillers, PAHU, CDU, pumps and low-side works",
        "ELV, fire fighting, safety and security services",
        "Supervision and control of the complete execution",
        "Integrated site acceptance tests, load validation and redundancy simulation",
      ],
      gate: "Integrated site acceptance tests complete",
      link: {
        label: "Data center build: design and PMC",
        href: "/services/data-center-build-design-pmc",
      },
      systems: {
        power:
          "HT and LT works and power distribution, then load validation and redundancy simulation.",
        cooling: "Chillers, PAHU, CDU, pumps and low-side mechanical works.",
        civil:
          "Excavation, foundations and RCC or structural steel construction. External roads and ancillary areas.",
        fire: "Fire fighting works installed.",
        elv: "ELV, safety and security services implemented and included in integrated site acceptance tests.",
      },
    },
    {
      id: "handover",
      number: "04",
      title: "Project handover and operations",
      shortTitle: "Handover and ops",
      summary:
        "Documentation, warranties, training and procedures are closed out, operational readiness is assessed and the facility is formally accepted.",
      activities: [
        "Documentation sign-off",
        "Records and drawings",
        "Warranty certifications",
        "CAMC or AMC contract initiation",
        "Spares availability",
        "Asset register",
        "OEM training",
        "Standard Operating Procedures (SOPs)",
        "Operational readiness assessment",
        "Final acceptance and handover",
      ],
      gate: "Final acceptance and handover",
      link: { label: "Lifecycle management", href: "/services/lifecycle-management" },
      systems: {
        power:
          "Warranty certifications, spares and AMC or CAMC contracts in place for the power train.",
        cooling: "OEM training and Standard Operating Procedures for the cooling plant.",
        civil: "Records and drawings signed off.",
        fire: "Fire systems covered by the operational readiness assessment.",
        elv: "Asset register complete. BMS and DCIM monitoring in use by the operations team.",
      },
    },
  ],
  stageOneExample: {
    title: "What a Stage 1 engagement delivers",
    intro:
      "An example scope: Phase 1 of 5 MW IT at Tier III, with the site and civil structure planned for 10 MW. Each workstream ends in documents ready for sign-off.",
    groups: [
      {
        title: "A. Site due diligence",
        summary: "Survey, soil, environment, TVRA, power, fibre and the site suitability report.",
        rows: [
          {
            item: "Land survey",
            deliverable:
              "Physical measurement of the land with all boundaries verified and demarcated, and a contour survey.",
          },
          {
            item: "Soil investigation",
            deliverable:
              "Geotechnical survey, seismic zone classification and a soil investigation report from boreholes and trial pits: grain size, moisture content, density, shear strength, water table height and chemical analysis.",
          },
          {
            item: "Environment tests",
            deliverable:
              "Air quality sampling by coupon test, water quality, contaminants and pollutants, annual temperature and humidity.",
          },
          {
            item: "Threat and risk assessment (TVRA)",
            deliverable:
              "Natural and man-made hazards, security, drainage and flood risk. Each threat scored for likelihood and impact, with mitigation.",
          },
          {
            item: "Power and grid feasibility",
            deliverable:
              "On-site study of the feeders the utility companies can offer for the data center's power supply.",
          },
          {
            item: "Fibre and ISP",
            deliverable: "Recommended diverse fibre connectivity paths for the land parcel.",
          },
          {
            item: "Site suitability report",
            deliverable:
              "A good-to-go report recommending site suitability from the soil, TVRA, fibre, power and water findings.",
          },
        ],
      },
      {
        title: "B. MEP concept design",
        summary:
          "Power, cooling, fire, security, PUE, Tier III review and the Design Basis Report.",
        rows: [
          {
            item: "Power demand and supply",
            deliverable:
              "Utility power availability for the Phase 1 and scaled Phase 2 IT loads, with basic load calculations to customer baselines.",
          },
          {
            item: "Concept single line diagram",
            deliverable:
              "Block diagram of the basic HT and LT power distribution scheme, with concurrently maintainable A and B power paths.",
          },
          {
            item: "Generators, UPS and fuel yard",
            deliverable:
              "Master plan showing backup power with DG sets, the fuel yard, and UPS and battery rooms.",
          },
          {
            item: "Distribution to racks",
            deliverable: "Power and cooling distribution scheme to server and network racks.",
          },
          {
            item: "Earthing and lightning",
            deliverable:
              "Proposed earth pit layouts for equipment earthing, and lightning protection systems.",
          },
          {
            item: "Rack density and cooling strategy",
            deliverable:
              "Capacity plan with rack density and a suggested cooling strategy by zone: air, rear-door or direct-to-chip.",
          },
          {
            item: "Chilled water and CDU sizing",
            deliverable: "High-level equipment sizing to the baselined requirements.",
          },
          { item: "Data hall layout", deliverable: "Proposed server hall layouts with racks." },
          {
            item: "Fire protection",
            deliverable: "Building fire protection systems, compliant with NBC 2016.",
          },
          {
            item: "Building systems and security",
            deliverable:
              "Access control and CCTV architecture, electronic and physical security, BMS and DCIM monitoring.",
          },
          {
            item: "Capacity plan",
            deliverable:
              "Phase 1 and Phase 2 plans outlining the CSA and MEPF infrastructure build-up.",
          },
          {
            item: "Preliminary PUE",
            deliverable: "Evaluation of the design for an efficient PUE.",
          },
          {
            item: "Tier III review",
            deliverable: "Preliminary study of design compliance with Tier III standards.",
          },
          { item: "MEP cost estimate", deliverable: "High-level infrastructure package costs." },
          {
            item: "Design Basis Report",
            deliverable:
              "DBR for MEP, frozen and signed off at the end of Stage 1 for detailed design in Stage 2.",
          },
        ],
      },
      {
        title: "C. Architecture and structure study",
        summary: "Master plan, floor plans, FSI, security zoning and structural concept.",
        rows: [
          {
            item: "Site master plan",
            deliverable:
              "Campus plan for the end-state development: access and egress, security zoning, vehicle and equipment routes, transformer, DG and chiller yards, fuel and water systems, parking, fire tender access and future expansion.",
          },
          {
            item: "Floor plans and stack",
            deliverable:
              "Block floor plans with proposed technical areas, AAI height check, and area and FSI statement.",
          },
          {
            item: "Sections and height",
            deliverable:
              "Building stack and sections, floor and area allocations, rack layout and headroom.",
          },
          {
            item: "Circulation areas",
            deliverable: "Circulation and equipment movement paths, ancillary areas and roads.",
          },
          {
            item: "Security zoning",
            deliverable:
              "Security areas demarcated by infrastructure criticality, operational requirements, personnel authorisation and risk.",
          },
          {
            item: "Structure concept",
            deliverable:
              "Column grid, floor loading for DC areas and GPU zones, and foundation type.",
          },
          {
            item: "Civil estimate",
            deliverable: "Approximate construction cost of the data center building.",
          },
          {
            item: "Architecture sign-off",
            deliverable: "Architecture review rounds and sign-off of plans.",
          },
        ],
      },
    ],
  },
};
