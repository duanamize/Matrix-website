// Page-level copy. Components receive this as props; nothing here is hard-coded in the UI.

export const home = {
  meta: {
    title: "Data center consulting, Mumbai: site viability to handover",
    description:
      "Matrix Techno Consulting is a Mumbai data center consultancy: site viability, MEP design, PMC, Tier III and Tier IV commissioning, and lifecycle operations.",
  },
  hero: {
    eyebrow: "Data center consultancy, Mumbai",
    title: "Data center consulting, from site viability to handover.",
    lede: "Matrix Techno Consulting plans, designs and manages the delivery of data centers: site due diligence, MEP design, project management, Tier III and Tier IV commissioning, and operational handover. One accountable partner from the first survey to final acceptance.",
    secondaryCta: { label: "See the services", href: "/services" },
    drawing: {
      sheet: "E-101",
      title: "Concept single line diagram",
      caption:
        "Two utility feeders and two concurrently maintainable power paths: the concept diagram produced in Stage 1.",
      labels: {
        title: "Concept single line diagram",
        description:
          "Two utility feeders, A and B. Each passes through an HT breaker and transformer to an LT board that is also fed by a diesel generator, then through a UPS with batteries and a PDU to one cord of a dual-corded rack. A normally open bus tie links the two LT boards.",
        utilityA: "UTILITY A",
        utilityB: "UTILITY B",
        ht: "HT",
        tx: "TX",
        dg: "DG",
        lt: "LT",
        ups: "UPS",
        pdu: "PDU",
        rack: "DUAL-CORDED RACK",
        pathA: "PATH A ——",
        pathB: "PATH B – –",
        tie: "BUS TIE (N.O.)",
      },
    },
  },
  proof: {
    label: "Founder's record",
    note: "Figures describe programmes led by our founder, Haresh Lalchandani, in previous roles.",
    items: [
      { value: "37+", unit: "years", text: "On large multidisciplinary engineering projects" },
      {
        value: "1",
        unit: "GW",
        text: "Hyperscale complex under technical advisory at Ghansoli, Navi Mumbai",
      },
      {
        value: "12.5",
        unit: "MW",
        text: "Colocation phase led from commencement to commissioning, with IST for Tier IV certification",
      },
      {
        value: "₹217",
        unit: "crore",
        text: "National data center won by QCBS tender: 9 MW, 450 racks",
      },
    ],
  },
  clients: {
    label: "Organisations our founder has delivered for, in previous roles",
  },
  lifecycle: {
    sheet: "A-201",
    title: "One building, four stages",
    lede: "Select a stage to see what happens to each system: power, cooling, structure, fire protection and building controls.",
  },
  services: {
    sheet: "S-100",
    label: "Services",
    title: "Six service lines",
    lede: "Appoint us for one stage or for the whole programme. Each scope is written for your site, vertical and market, in India or abroad.",
    allLabel: "All services",
    disciplinesTitle: "Eight technical disciplines",
    disciplinesLede: "The engineering behind every service line.",
  },
  programmes: {
    sheet: "P-300",
    label: "Programmes",
    title: "Featured programmes",
    lede: "Led by our founder in previous roles at Cemindia Projects, Yotta Infrastructure Solutions and Hewlett Packard Enterprise.",
    allLabel: "All 15 programmes",
  },
  why: {
    sheet: "G-001",
    title: "Why Matrix",
    lede: "Many projects are handed between separate design, build and operations teams. We keep one technical view across the whole lifecycle.",
    notesLabel: "General notes",
    points: [
      {
        title: "One accountable partner",
        text: "The people who assess the site also write the design basis, review the tender and stand at the commissioning tests.",
      },
      {
        title: "Hyperscale and colocation experience",
        text: "From technical advisory on a 1 GW campus to a 450-rack turnkey national data center.",
      },
      {
        title: "Tier III and Tier IV track record",
        text: "First-hand experience of Uptime Institute design (TCDD) and constructed facility (TCCF) certification.",
      },
      {
        title: "Techno-commercial balance",
        text: "Engineering judgement alongside cost modelling, QCBS tendering and contract administration.",
      },
      {
        title: "Parallel, modular delivery",
        text: "MEP service line-ups prefabricated off site under an integrated quality plan and installed once the civil structure is ready.",
      },
    ],
  },
  founder: {
    sheet: "G-002",
    label: "Leadership",
    title: "Led by an engineer",
    profileLabel: "Full profile and career",
  },
};

export const servicesPage = {
  meta: {
    title: "Data center consulting services",
    description:
      "Six service lines and eight technical disciplines: data center design and PMC, OEM alignment, occupancy, infrastructure requirements, lifecycle and audits.",
  },
  sheet: "S-100",
  title: "Data center consulting across the full lifecycle",
  lede: "Six service lines, supported by eight technical disciplines. Each is scoped to your site, business vertical and market.",
  titleBlock: [
    { label: "Service lines", value: "06" },
    { label: "Disciplines", value: "08" },
    { label: "Markets", value: "Domestic and international" },
  ],
  servicesLabel: "Service lines",
  disciplines: {
    title: "Technical disciplines",
    lede: "Each discipline has its own page with the scope we offer and the relevant experience of our founder.",
  },
  detail: {
    scopeTitle: "Scope",
    stagesTitle: "Where it sits in the lifecycle",
    disciplinesTitle: "Disciplines involved",
    servicesTitle: "Related service lines",
    experienceTitle: "Relevant experience",
    experienceNote: "From our founder's previous roles.",
    otherServices: "Other service lines",
    otherDisciplines: "Other disciplines",
    serviceLabel: "Service line",
    disciplineLabel: "Discipline",
    itemsLabel: "Scope items",
  },
  stageOneLink: "See a full Stage 1 deliverables list",
};

export const processPage = {
  meta: {
    title: "Process: four stages from feasibility to final acceptance",
    description:
      "How Matrix Techno Consulting delivers a data center: site viability, detailed design, implementation and handover, with a sign-off gate after each stage.",
  },
  sheet: "A-200",
  crumb: "Process",
  scheduleHead: ["Particulars", "Deliverables"] as [string, string],
  title: "From feasibility to final acceptance",
  lede: "A four-stage delivery framework with defined deliverables and a sign-off gate at the end of every stage.",
  titleBlock: [
    { label: "Stages", value: "04" },
    { label: "Sign-off gates", value: "04" },
    { label: "Stage 1 report", value: "Typically 4 weeks" },
  ],
  engage: {
    title: "How an engagement starts",
    steps: [
      {
        title: "Discover",
        text: "We meet to understand your business goals, the site and your baseline requirements.",
      },
      {
        title: "Propose",
        text: "We write a scope of services based on our framework, tailored to your vertical and market.",
      },
      {
        title: "Mobilise",
        text: "Work starts on receipt of the work order or letter of appointment, with the project information.",
      },
      {
        title: "Deliver and sign off",
        text: "Milestone deliverables, review rounds and a formal sign-off before the next stage begins.",
      },
    ],
  },
  stages: {
    title: "The four stages",
    gateLabel: "Gate",
    activitiesLabel: "Activities",
  },
  terms: {
    title: "Engagement terms",
    lede: "Engagements are scoped stage by stage, so you know what you will receive and when.",
    rows: [
      {
        label: "Commencement",
        value:
          "On a formal work order or letter of appointment, with the project information and the agreed advance.",
      },
      {
        label: "Stage 1 timeline",
        value: "A site feasibility report, typically within four weeks of a confirmed order.",
      },
      {
        label: "Fees",
        value: "A lump-sum professional fee per stage, paid against milestones.",
      },
      {
        label: "Milestones",
        value: "An advance, a payment on the preliminary report and a payment on sign-off.",
      },
      {
        label: "Expenses",
        value: "Taxes, travel, accommodation and out-of-pocket expenses are charged at actuals.",
      },
      {
        label: "Third-party tests",
        value:
          "Testing agencies, such as soil investigation firms, are appointed and paid by the client.",
      },
    ],
  },
};

export const projectsPage = {
  meta: {
    title: "Projects: hyperscale, colocation and government data centers",
    description:
      "Data center programmes led by Matrix Techno Consulting's founder in previous roles: a 1 GW campus, a Tier IV colocation facility, national data centers and more.",
  },
  sheet: "P-300",
  crumb: "Projects",
  title: "Programme record",
  lede: "Hyperscale campuses, colocation facilities, government data centers and captive enterprise builds.",
  attribution: {
    title: "Whose projects these are",
    text: "Every programme on this page was led by our founder, Haresh Lalchandani, in leadership roles at Cemindia Projects, Yotta Infrastructure Solutions and Hewlett Packard Enterprise. They are listed to show experience. They are not engagements of Matrix Techno Consulting, and client names do not imply endorsement.",
  },
  titleBlock: [
    { label: "Programmes", value: "15" },
    { label: "Largest campus", value: "1 GW" },
    { label: "Highest tier", value: "Tier IV" },
  ],
  filter: {
    label: "Filter by sector",
    all: "All",
    count: { one: "programme", other: "programmes" },
  },
  columns: {
    programme: "Programme",
    capacity: "Capacity",
    racks: "Racks",
    tier: "Tier",
    role: "Founder's role",
  },
  caseStudyLabel: "Case study",
  detail: {
    attributionLabel: "Attribution",
    attributionText:
      "Led by Haresh Lalchandani in a previous role. Not a Matrix Techno Consulting engagement.",
    employerLabel: "Organisation",
    roleLabel: "Role",
    locationLabel: "Location",
    back: "All programmes",
  },
};

export const aboutPage = {
  meta: {
    title: "About and leadership",
    description:
      "Matrix Techno Consulting is a Mumbai data center consultancy founded by Haresh Lalchandani, with 37+ years in data center infrastructure, MEP and civil works.",
  },
  sheet: "G-000",
  crumb: "About",
  title: "A consultancy built on four decades of critical infrastructure",
  lede: "We bring first-hand hyperscale, colocation and enterprise data center experience to organisations entering or expanding in the industry.",
  titleBlock: [
    { label: "Base", value: "Mumbai, India" },
    { label: "Founder", value: "Haresh Lalchandani" },
    { label: "Scope", value: "Site viability to operations" },
  ],
  who: {
    title: "Who we are",
    paragraphs: [
      "Matrix Techno Consulting has the expertise, industry experience and skilled people to address the challenges of building a data center business, and to deliver within defined timelines. Our team comprises professionals who have implemented and managed large-scale projects, including greenfield data center facilities and their integration into business operations.",
      "Our capabilities run from data center setup and infrastructure planning to an executable Annual Operating Plan, the team structure to deliver it, and the expertise to run the business efficiently, in domestic and international markets.",
    ],
  },
  purpose: [
    {
      label: "Mission",
      text: "To give data center owners and investors sound advice on technology and cost, so that every facility is available, scalable, secure, efficient and compliant from day one.",
    },
    {
      label: "Vision",
      text: "To be the trusted advisory partner behind the next generation of Indian and international digital infrastructure, from edge sites to gigawatt campuses.",
    },
  ],
  values: {
    title: "How we work",
    items: [
      {
        title: "Thought leadership",
        text: "We advise on what is coming, from cooling for GPU densities to modular MEP, as well as on what works today.",
      },
      {
        title: "Resilience",
        text: "Concurrently maintainable designs and tested redundancy.",
      },
      {
        title: "Innovation",
        text: "Prefabrication, parallel execution and design choices that improve PUE.",
      },
      {
        title: "Collaboration",
        text: "We coordinate clients, OEMs, contractors and authorities towards the same outcome.",
      },
    ],
  },
  founder: {
    title: "Founder",
    careerTitle: "Career",
    careerNote:
      "Roles held before and alongside Matrix Techno Consulting. Work done in these roles belongs to those organisations.",
    currentLabel: "Current",
    credentialsTitle: "Education and certifications",
    columns: { period: "Period", organisation: "Organisation and role", summary: "Work" },
  },
};

export const contactPage = {
  meta: {
    title: "Contact: request a data center consultation",
    description:
      "Tell Matrix Techno Consulting about your site, target IT load and tier. Call +91 80808 89900 or send an enquiry. We usually reply within one business day.",
  },
  sheet: "G-900",
  crumb: "Contact",
  title: "Request a consultation",
  lede: "Site feasibility, MEP design consultancy, project implementation support or an operational audit: tell us what you need.",
  response: "We usually reply within one business day. For urgent matters, please call.",
  detailsTitle: "Direct lines",
  mapLabel: "Open in Google Maps",
  form: {
    title: "Send an enquiry",
    requiredNote: "Fields marked with an asterisk are required.",
    fields: {
      name: { label: "Full name", placeholder: "" },
      email: { label: "Work email", placeholder: "" },
      phone: { label: "Phone", hint: "Optional" },
      company: { label: "Organisation", hint: "Optional" },
      interest: { label: "Area of interest" },
      message: {
        label: "Project details",
        hint: "Site location, target IT capacity in MW, tier level and timeline help us reply with something useful.",
      },
      consent: {
        before:
          "I agree that Matrix Techno Consulting may use these details to respond to my enquiry, as described in the ",
        link: "privacy policy",
        after: ".",
      },
      honeypot: "Leave this field empty",
    },
    interests: [
      "Data center build: design and PMC",
      "Site viability assessment (Stage 1)",
      "OEM alignment and service portfolio",
      "Business development and occupancy",
      "Infrastructure requirement advisory",
      "Lifecycle management",
      "Assessments and audits",
      "Other or not sure",
    ],
    submit: "Send enquiry",
    submitting: "Sending",
    success: {
      title: "Enquiry sent",
      text: "Thank you. Your enquiry has reached us and we will reply to the email address you gave.",
    },
    errors: {
      summary: "Please correct the highlighted fields.",
      name: "Enter your name.",
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number, or leave it empty.",
      message: "Tell us a little about the project (at least 20 characters).",
      messageTooLong: "Please keep the message under 4,000 characters.",
      consent: "Please confirm that we may use these details to reply.",
      interest: "Choose an area of interest.",
      rateLimited:
        "Too many enquiries from this connection. Please try again in a few minutes, or call or email us.",
      spam: "We could not accept this submission. Please call or email us instead.",
      notConfigured: {
        title: "The form could not send your enquiry",
        text: "Email delivery is not available on this site at the moment, so your message has not been sent. Please reach us directly:",
      },
      sendFailed: {
        title: "Your enquiry was not sent",
        text: "Something went wrong while sending. Nothing has been lost on your side; please try again, or reach us directly:",
      },
    },
  },
  faq: {
    title: "Questions we are often asked",
    items: [
      {
        q: "How long does a site viability assessment take?",
        a: "A site feasibility report is typically delivered within four weeks of a confirmed order, depending on access to the site and to project information.",
      },
      {
        q: "Do you work on both greenfield and brownfield projects?",
        a: "Yes. Our founder's experience covers greenfield campuses and national data centers, and brownfield work such as structural strengthening, capacity augmentation, consolidation and high-performance compute upgrades.",
      },
      {
        q: "Can you help with Uptime Institute Tier certification?",
        a: "Yes. We review designs against Tier III requirements from concept stage. Our founder has first-hand experience of Uptime TCDD (design documents) and TCCF (constructed facility) certification, including Integrated System Testing for Tier IV.",
      },
      {
        q: "Do you only advise, or can you manage execution too?",
        a: "Both. You can appoint us for design and project management consultancy, for implementation services, or across the full lifecycle through to handover, SOPs and operational readiness.",
      },
      {
        q: "Do you take on projects outside India?",
        a: "Yes. Our scope framework can be customised for domestic and international markets.",
      },
      {
        q: "How is an engagement priced?",
        a: "Usually as a lump-sum professional fee per stage, with milestone payments: an advance, then on the preliminary report and on sign-off. Taxes, travel and out-of-pocket expenses are charged at actuals.",
      },
    ],
  },
};

export const privacyPage = {
  meta: {
    title: "Privacy policy",
    description:
      "How Matrix Techno Consulting handles information you share through this website, the contact form, email or phone.",
  },
  sheet: "G-950",
  title: "Privacy policy",
  lede: "How we handle information you share with us through this website.",
};

export const notFoundPage = {
  sheet: "X-404",
  title: "This sheet is not in the set",
  lede: "The page you asked for does not exist or has moved. These are the pages people usually want:",
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
};

export const insightsPage = {
  meta: {
    title: "Insights",
    description: "Notes on data center site selection, design, commissioning and operations.",
  },
  sheet: "N-500",
  title: "Insights",
  lede: "Notes on data center site selection, design, commissioning and operations.",
  byLabel: "By",
  dateLabel: "Date",
  back: "All insights",
};

// Interface and drawing annotations for the interactive lifecycle cutaway.
export const cutaway = {
  tabsLabel: "Lifecycle stage",
  stageLabel: "Stage",
  gateLabel: "Sign-off gate",
  systemsLabel: "Systems at this stage",
  hint: "Select a system to highlight it in the drawing.",
  disciplineLink: "Discipline page",
  serviceLink: "Related service",
  showAll: "Show all systems",
  drawing: {
    title: "Section through a data center site",
    description:
      "Schematic cross-section: two utility feeders and a transformer and generator yard on the left, a three-storey data center building with electrical rooms on the ground floor, two floors of data halls and chillers on the roof, and a fire water tank and fibre entries on the right.",
    notToScale: "Schematic section. Not to scale.",
    labels: {
      feederA: "FEEDER A",
      feederB: "FEEDER B",
      tx: "TX",
      dg: "DG",
      fuel: "HSD TANK",
      htlt: "HT / LT",
      ups: "UPS + BATT",
      mmr: "MMR",
      bms: "BMS",
      chillers: "CHILLERS",
      fireTank: "FIRE TANK",
      fibre1: "FIBRE 1",
      fibre2: "FIBRE 2",
      borehole: "BH",
      boundary: "SITE BOUNDARY",
      ground: "GL",
    },
  },
};
