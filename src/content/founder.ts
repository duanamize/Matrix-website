import type { z } from "zod";
import type { founderSchema } from "./schemas";

// Source: profile.pdf. Personal details in that document are deliberately not reproduced here.
export const founder: z.input<typeof founderSchema> = {
  name: "Haresh Lalchandani",
  role: "Founder",
  descriptors: ["Technical advisory", "DC build practice", "Solution engineering"],
  photo: {
    src: "/brand/haresh-lalchandani.jpg",
    alt: "Haresh Lalchandani",
    width: 200,
    height: 200,
  },
  linkedin: "https://www.linkedin.com/in/haresh-lalchandani-79a0661a2/",
  summary:
    "37+ years on large multidisciplinary engineering projects, specialising in data center physical infrastructure, MEP, and civil and structural works. Previously with Yotta, Hewlett Packard Enterprise and Reliance Communications. Also Principal Technical Advisor to Cemindia Projects on a 1 GW hyperscale complex.",
  bio: [
    "Haresh Lalchandani has spent more than 37 years on large-scale, multidisciplinary engineering projects. His specialism is data center physical infrastructure: MEP, civil and structural works, and the project management that ties them together.",
    "He has worked on greenfield and brownfield data center development, presales solution engineering and business pursuit, and has led cross-functional teams, secured regulatory approvals and delivered Tier III and Tier IV certified facilities.",
    "He advises across the development lifecycle, from site feasibility and planning through conceptual design, detailed design management and implementation, to delivery and commissioning. His wider engineering work includes MEP infrastructure, major-span bridges and civil works.",
  ],
  career: [
    {
      period: "Jul 2025 onwards",
      organisation:
        "Cemindia Projects Ltd (formerly ITD Cementation India Ltd), an Adani Group company",
      role: "Principal Technical Advisor, Data Center Practice",
      summary:
        "Strategic and technical leadership across the lifecycle of a 1 GW hyperscale data center complex at Ghansoli, Navi Mumbai, and direction on creating a data center business unit within an EPC organisation.",
      current: true,
    },
    {
      period: "Jul 2019 to Jul 2025",
      organisation: "Yotta Infrastructure Solutions (Hiranandani Group)",
      role: "Vice President and Director, Customer DC Build Projects; Head, Solution Engineering, Colocation Business",
      summary:
        "Directed the phased growth of a 50 MW data center portfolio, led execution of a 12.5 MW first phase through Tier IV certification testing, and won and delivered the National Data Center at Guwahati.",
    },
    {
      period: "Sep 2010 to Jul 2019",
      organisation: "Hewlett Packard India Sales and Hewlett Packard Enterprise India",
      role: "Solution Architect and Senior Consultant: projects, presales and business development",
      summary:
        "Directed presales engineering and business pursuit, and managed delivery of data center projects for RailTel, NIC, Vodafone, Bank of Baroda and others.",
    },
    {
      period: "Mar 2010 to Sep 2010",
      organisation: "Netmagic Solutions Pvt Ltd",
      role: "General Manager, Projects",
      summary: "Project delivery for a data center services provider.",
    },
    {
      period: "Mar 2007 to Mar 2010",
      organisation: "Reliance Communications Ltd",
      role: "Project Manager, Data Centre Facilities",
      summary:
        "Core group member: project management, solution architecture and presales engineering for critical infrastructure and enterprise-scale deployments.",
    },
    {
      period: "Sep 1996 to Feb 2007",
      organisation: "Oceanic Constructions",
      role: "Owner, family construction enterprise",
      summary:
        "Civil engineering assignments for government and semi-government organisations, including roads and major-span bridges for Central and Western Railways and infrastructure for State MIDC.",
    },
    {
      period: "Mar 1986 to Sep 1996",
      organisation: "Reliance Industries Ltd",
      role: "Trainee Engineer to Engineering Superintendent",
      summary:
        "PSF projects, and operation and maintenance of Polyester Staple Fibre plants, with a focus on instrumentation and power electronics.",
    },
  ],
  competencies: [
    {
      title: "Key competencies",
      items: [
        "Business pursuit and presales",
        "Client-side solution engineering and architecture",
        "Project management consultancy",
        "Cross-functional coordination for large-scale data centers",
        "Infrastructure health and capacity analysis",
        "Build quality assurance",
        "Cost modelling, budgeting, and tender and contract administration",
      ],
    },
    {
      title: "Technical experience",
      items: [
        "Electrical, instrumentation, HVAC and ELV",
        "Automation and building management",
        "Civil and structural construction management",
        "SAT, UAT and IST conduction",
        "Site design validation",
        "BOT project management",
        "Environment, health and safety analysis and audit services",
      ],
    },
  ],
  credentials: [
    {
      code: "TCCF",
      name: "Uptime Institute Tier Certification of Constructed Facility",
      detail: "Tier IV design and construction certification of a Yotta data center",
    },
    {
      code: "TCDD",
      name: "Uptime Institute Tier Certification of Design Documents",
      detail: "Vodafone project, at Hewlett Packard",
    },
    { code: "UI", name: "White Belt", detail: "The Uptime Institute" },
    { code: "CDCP", name: "Certified Data Center Professional", detail: "EPI" },
    { code: "CDCS", name: "Certified Data Center Specialist", detail: "EPI" },
    { code: "PMP", name: "Project Management Professional training", detail: "Hewlett Packard" },
    {
      code: "M.Sc.",
      name: "Master of Science, Physics (Electronics and Instrumentation)",
      detail: "University of Bombay, 1986",
    },
    {
      code: "B.Sc.",
      name: "Bachelor of Science, Physics (Electronics and Instrumentation)",
      detail: "University of Bombay, 1983",
    },
  ],
};
