// Shared content for all three design options. Edit text here once.
window.SITE = {
  name: "Zahid Ali",
  role: "BIM Coordinator · Architect",
  reg: "Saudi Council of Engineers (SCE) registered architect",
  location: "Riyadh, Saudi Arabia",
  email: "shamicreators488@gmail.com",
  phone: "+966 59 531 4060",
  linkedin: "https://www.linkedin.com/in/zahid-ali-34036021b",
  cv: "assets/Zahid_Ali_CV.pdf",
  portfolio: "assets/Zahid_Ali_Portfolio.pdf",
  // GoatCounter site code (e.g. "zahidali"); leave empty for no analytics
  analytics: "zahid-ali488",
  summary: "I coordinate architectural, structural, MEP, facade and interior models on Saudi giga-projects at Qiddiya and Red Sea Global. I run clash detection in Navisworks and Revizto, manage model information against client requirements, and take models through consultant and client review to approval. I also build my own Revit and Navisworks tools to make coordination faster.",
  stats: [
    ["+5", "years of BIM experience"],
    ["+3.5", "years on Saudi giga-projects"],
    ["+2000", "clashes resolved across projects"],
    ["+300", "coordinated shop drawings"],
    ["100%", "on-time BIM submissions"],
    ["25%", "time saved with own automation"]
  ],
  projects: [
    {
      id: "aquarabia", title: "Aquarabia Water Park Hotel", place: "Qiddiya City, Riyadh",
      firm: "Atelier 21", role: "BIM Coordinator", period: "2025 – present",
      scope: "Interior fit-out and back-of-house finishes",
      about: "A 400-room hotel at the centre of the Qiddiya masterplan, with villas set on a parking and back-of-house podium. Concept design by OMTO Architects.",
      facts: [["Type", "Hospitality"], ["Client", "Qiddiya"], ["Size", "25,000 sqm GFA"], ["My services", "BIM coordination, fit-out and BOH finishes"], ["Stage", "Ongoing"]],
      link: ["https://www.omtoarchitects.com/qiddiya", "Project page (OMTO Architects)"],
      did: [
        "Coordinate architecture, structure, MEP and interior models in Navisworks and ACC",
        "Populate the client's Asset Information Requirements with automated workflows",
        "Take models and shop drawings through consultant and client review to approval",
        "Lead a 10+ person BIM and project team on weekly and monthly submissions"
      ],
      figs: [["+200", "clashes resolved"], ["100%", "on-time submissions"], ["30%", "fewer coordination RFIs"]],
      imgs: [["aqua-model.jpg", "Federated hotel model"], ["aqua-boh.jpg", "Back-of-house architectural model"], ["aqua-clash.jpg", "Clash isolated in Navisworks"]]
    },
    {
      id: "motorsport", title: "Motorsport Hotel Complex", place: "Qiddiya City, Riyadh",
      firm: "Atelier 21", role: "BIM Coordinator", period: "Late 2025 – present",
      scope: "Back-of-house finishes",
      about: "A hotel and residential complex overlooking the Speed Park circuit in Qiddiya, with a main tower rising to 136 m. Opening is planned for 2034.",
      facts: [["Type", "Hospitality and residential"], ["Client", "Qiddiya"], ["Size", "65,000+ sqm"], ["Keys", "257 rooms + 65 apartments"], ["My services", "BIM coordination, BOH finishes"], ["Stage", "Ongoing"]],
      link: ["https://www.hoteliermiddleeast.com/saudi-arabia/qiddiya-reveals-257-room-motorsport-hotel-near-formula-one-venue", "Project news (Hotelier Middle East)"],
      did: [
        "Coordinate architecture, structure, MEP and back-of-house finishes models in Navisworks and ACC",
        "Populate the client's Asset Information Requirements with automated workflows",
        "Take models and shop drawings through consultant and client review to approval",
        "Run weekly and monthly BIM submissions alongside the Aquarabia team"
      ],
      figs: [],
      imgs: [["motor-render.jpg", "Motorsport hotel complex visualisation"], ["motor-federated.jpg", "Federated complex model in ACC"], ["motor-site.jpg", "Hotel towers and podium model"], ["motor-blocks.jpg", "Hotel blocks with roof structure and MEP"], ["motor-hotel.jpg", "Hotel block model"], ["motor-tower.jpg", "Tower model"]]
    },
    {
      id: "amaala", title: "Four Seasons AMAALA", place: "Red Sea Global, Al Wajh",
      firm: "IKK Group", role: "BIM Architect / Coordinator", period: "2024 – 2025",
      scope: "Facade package: screens, canopies and cladding (RSG approved)",
      about: "A five-star resort and residences at Triple Bay, AMAALA, on the Red Sea coast, with rooms, suites and private pool villas.",
      facts: [["Type", "Luxury resort and residences"], ["Client", "Red Sea Global (AMAALA)"], ["My services", "BIM coordination, facade package"], ["Stage", "Open"]],
      link: ["https://www.amaala.com/en/resorts/four-seasons-resort-and-residences-amaala", "Resort page (AMAALA)"],
      did: [
        "Led multidisciplinary coordination to a construction-ready facade model",
        "Prepared and managed the BIM Execution Plan to ISO 19650",
        "Modelled facade screens, canopies and cladding to LOD 400",
        "Produced 300+ RSG-approved shop drawings and trained project teams"
      ],
      figs: [["+300", "shop drawings"], ["LOD 400", "facade models"], ["15%", "fewer estimation errors"]],
      imgs: [["amaala-resort.jpg", "Resort federated model in Revizto"], ["amaala-villa.jpg", "Villa facade model"], ["amaala-screen.jpg", "Circular screen model"], ["amaala-pavilion.jpg", "Pavilion cladding and frame"], ["amaala-canopy.jpg", "Canopy slat detail"]],
      sheets: [["amaala-sd1.jpg", "Hotel wing facade screen"], ["amaala-sd2.jpg", "Hotel balcony screen"], ["amaala-sd3.jpg", "Villa wall cladding"], ["amaala-sd4.jpg", "Hotel entrance canopy"]]
    },
    {
      id: "souq7", title: "SOUQ 7", place: "Jeddah",
      firm: "East Delta Saudi", role: "BIM Architect", period: "2023 – 2024",
      scope: "Open-air mall: architecture for tender and construction",
      about: "A shopping, dining and entertainment destination in Jeddah's Al Jamiah district, with over 3,000 shops, restaurants and entertainment zones and parking for over 7,000 cars.",
      facts: [["Type", "Retail and leisure"], ["Client", "Azad Properties"], ["Size", "3,000+ shops and outlets"], ["My services", "BIM architecture, tender and construction"], ["Stage", "Open"]],
      link: ["https://souq7.sa/en/home/", "Project website (SOUQ 7)"],
      did: [
        "Built high-LOD architectural models: shell, shopfronts, atrium and canopies",
        "Federated architecture, structure and MEP for weekly coordination",
        "Delivered a clash-free federated model for tender",
        "Produced shop drawings, schedules and quantity take-offs for the BOQ"
      ],
      figs: [["0", "open clashes at tender"], ["3", "disciplines federated weekly"]],
      imgs: [["souq-render.jpg", "SOUQ 7 visualisation"], ["souq-clash.jpg", "Walkway and pipe clash in Navisworks"]]
    }
  ],
  tools: {
    // short screen recording, e.g. "assets/quicktools.mp4"; leave empty to hide
    video: "assets/quicktools.mp4",
    intro: "Quick Tools is my own add-in suite for Revit and Navisworks Manage, built on the .NET API. It puts the set-up, data and clash-review steps I repeat on every project one click away.",
    items: [
      ["Clash section box", "Fits a section box around a clash or selection in Navisworks and saves the viewpoint."],
      ["Colour-coded clashes", "Highlights item 1 and item 2 for fast review in coordination meetings."],
      ["5D BOQ Coder", "Assigns BOQ codes to Revit elements for quantity take-off and client AIR."],
      ["Find link element", "Jumps to an element inside a linked model by ID, straight from a clash report."],
      ["Batch load links", "Loads many Revit links in one step and repaths them to ACC."],
      ["Door and window library", "Inserts approved standard families from a central library."]
    ],
    imgs: [["qt-navis-section.jpg", "One-click clash section box in Navisworks"], ["qt-revit-ribbon.jpg", "Quick Tools ribbon in Revit"]]
  },
  design: [
    ["design-commercial-plaza.jpg", "Commercial plaza", "Matta, Swat"],
    ["design-landscape-resort.jpg", "Landscape and resort", "Kalam Valley, Swat"],
    ["design-madrasa.jpg", "Madrasa", "Matta, Swat"],
    ["design-mixed-use.jpg", "Commercial and residential", "Swat"],
    ["design-villa-swat.jpg", "Villa", "Swat"],
    ["design-villa-modern.jpg", "Modern villa", "Matta, Swat"],
    ["design-villa-residential.jpg", "Residential villa", "Upper Swat"],
    ["design-villa-classical.jpg", "Classical villa", "Swat"]
  ],
  career: [
    ["2025 – now", "BIM Coordinator", "Atelier 21", "Qiddiya, Riyadh"],
    ["2024 – 2025", "BIM Architect / Coordinator", "IKK Group", "Al Wajh and Jeddah"],
    ["2023 – 2024", "BIM Architect", "East Delta Saudi", "Jeddah"],
    ["2021 – 2023", "BIM Modeler", "Naqsh Associates", "Islamabad"],
    ["2016 – 2021", "B.Arch", "UET Peshawar", "Pakistan"]
  ],
  software: ["Revit", "Navisworks Manage", "ACC / BIM 360", "Revizto", "Aconex", "Dynamo", ".NET API", "AutoCAD", "Photoshop"],
  certs: [
    ["SCE registered architect", "Saudi Council of Engineers"],
    ["Approved BIM Architect / Coordinator", "Red Sea Global"],
    ["Revizto Level 3: Elite Expert", "Revizto, 2025"],
    ["Certified Information Manager L1 (ISO 19650)", "Plannerly, 2025"],
    ["Certified architect, Reg. A-08546", "PCATP, 2022"]
  ],
  skills: ["Clash detection and resolution", "Federated model management", "BEP, EIR and ISO 19650", "CDE workflows (ACC, Aconex)", "Model QA/QC and audits", "AIR parameter automation", "Shop drawing coordination", "Quantity take-off and BOQ", "LOD 300–400 modelling", "Team training"]
};
