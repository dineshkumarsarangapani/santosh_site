// Single source of truth for every word on the site.
// Edit text here; components only display it.
//
// PLACEHOLDERS: any value wrapped in [square brackets] is not confirmed yet.
// It shows on the page with a dashed outline, and the build prints a warning,
// so it is never published by accident. Replace it with Santosh's own words.

export const site = {
  url: 'https://drsantoshkumar.com',

  profile: {
    name: 'Dr Santosh Kumar Sarangapani',
    alternateNames: ['Santosh Kumar Sarangapani', 'Dr Santosh Kumar S', 'Santosh Kumar S', 'Sandy'],
    title: 'Business-led Actuarial Professional',
    subtitle: 'Dentist (BDS) · MSc Actuarial Management, Distinction · 11 of 13 IFoA exams',
    statement:
      'I’m a calm, curious actuarial professional with eight years in health insurance. I love building pricing models, finding the story behind the data and seeing a business problem through from start to finish.',
    // Summary paragraph at the top of the CV.
    cvSummary:
      'Eight years in health insurance, rising from trainee to head of a 25-person pricing division at Star Health, then National Head of Investigation and Fraud Mitigation at Cholamandalam MS. I came to actuarial work from the inside: underwriting, claims, provider pricing and fraud, with a clinical background as a dentist. I combine that operational and clinical view with actuarial methods to turn models into decisions that cut claim costs.',
    pitch:
      'I came to actuarial work from the inside of health insurance: underwriting, claims, provider pricing and fraud. I bring the business, clinical and leadership view that turns models into decisions.',
    photo: { src: '/photos/blazer.jpg', alt: 'Dr Santosh Kumar Sarangapani in a grey blazer', width: 640, height: 800 },
    location: 'London, United Kingdom',
    // Shown under the label "Work status". Run `npm run cv:pdf` after changing it.
    rightToWork: 'Graduate visa, valid until December 2028',
    focus: ['Actuarial analysis', 'Health insurance pricing', 'Health insurance subject matter expert', 'Insurance strategy'],
  },

  // Photo stack in the header; the first one shows first.
  photos: [
    { src: '/photos/casual.jpg', alt: 'Santosh smiling on a boat trip' },
    { src: '/photos/blazer.jpg', alt: 'Dr Santosh Kumar Sarangapani in a grey blazer' },
    { src: '/photos/bayes.jpg', alt: 'Santosh at Bayes Business School, London' },
  ],

  // The four numbers under the header. Figures match `impact` below.
  proof: [
    { value: '£10.6M', label: 'fraud savings in one year', detail: '₹115 crore, FY24-25, Cholamandalam MS, with BCG' },
    { value: '28%', label: 'fewer fraudulent claims', detail: 'FY24-25 against the year before' },
    { value: '7.3 ms', label: 'claim decision, down from 6–8 hours', detail: 'Star Health with Vitraya, across 15,000 hospitals: 16% of claims approved automatically, 99.2% matching a human reviewer' },
    { value: '11 of 13', label: 'IFoA actuarial exams passed', detail: 'CM2 and CB3 in April 2027' },
  ],

  lookingFor: {
    roles: [
      'Actuarial Analyst',
      'Actuarial Associate',
      'R&D Actuarial Analyst',
      'Pricing Actuarial Analyst',
      'Insurance Strategist',
      'PMI Specialist',
    ],
    // One line under the heading, in plain words.
    summary: 'Actuarial analyst and associate roles in health and protection insurance: pricing, research and development, PMI and insurance strategy.',
    where: 'London, hybrid or on-site',
    sectors: 'Health and PMI insurers, life and protection insurers, TPAs and MGAs, brokers, reinsurers and actuarial research organisations',
    // Leave null to hide the line.
    availability: "Two weeks' notice",
  },

  about: {
    paragraphs: [
      'I trained as a dentist in Chennai and spent four years in clinical practice. I always liked numbers and patterns more than procedures, and in the clinic I saw how much claims and pricing decisions affect patients. So I moved into health insurance: first as a medical advisor at a TPA, then at Star Health, where I joined as a trainee and rose to Division Head of Pricing. Most recently I led investigation and fraud mitigation nationally at Cholamandalam MS.',
      'The work I’m proudest of is bringing straight-through processing to Star Health. Claims that took 6–8 hours to decide now get an answer in milliseconds, across 15,000 hospitals, and it put the company in the spotlight.',
      'Most of my decisions were really pricing decisions, so I came to London to learn the actuarial side properly. I finished an MSc in Actuarial Management at Bayes Business School with Distinction, and I have passed 11 of the 13 IFoA exams. Now I want to bring my clinical, business and actuarial views together in a UK actuarial team.',
    ],
    // One line about life outside work. Leave null to hide it.
    outsideWork: 'Outside work you’ll find me cooking biryani, exploring London on foot, or watching a feel-good film or a good thriller.',
    photo: { src: '/photos/bayes.jpg', alt: 'Santosh at Bayes Business School, London', width: 640, height: 800 },
  },

  credentials: [
    '11 of 13 IFoA exams',
    'MSc Actuarial Management (Distinction)',
    '8 yrs health & accident insurance',
    'Led national teams',
  ],

  // "What I bring" tiles in the hero: one headline figure, then short tags.
  tiles: [
    {
      title: 'Technical',
      stat: '11/13', statLabel: 'IFoA exams, MSc Distinction',
      items: ['R', 'Python', 'SQL', 'Excel', 'Power BI', 'Tableau', 'GLMs', 'GBMs', 'GAMs'],
    },
    {
      title: 'Commercial',
      stat: '40%', statLabel: 'fewer payment disputes from hospital pricing',
      items: ['Pricing strategy', 'Loss ratio', 'Claims leakage', 'Hospital networks', 'Demand-gap analysis'],
    },
    {
      title: 'Clinical',
      stat: '4 yrs', statLabel: 'as a dentist before insurance',
      items: ['Dentist (BDS)', 'Reads medical evidence', 'Underwriting judgement'],
    },
    {
      title: 'Leadership',
      stat: '25', statLabel: 'people led as Division Head, Pricing',
      items: ['National Head', 'Trainee to Division Head', 'Police and courts liaison'],
    },
    {
      title: 'UK market',
      stat: 'SME', statLabel: 'health insurance subject matter expert',
      items: ['PMI', 'Health cash plans', 'Dental plans', 'Critical illness', 'FCA Consumer Duty', 'UK GDPR'],
    },
  ],

  logos: [
    { src: '/star_health_new_logo_4a65bab316.svg', alt: 'Star Health and Allied Insurance', href: '#work-star-health' },
    { src: '/chola_ms.webp', alt: 'Cholamandalam MS General Insurance', href: '#work-chola' },
    { src: '/vidal_health.png', alt: 'Vidal Health TPA', href: '#work-vidal' },
    { src: '/bayes-logo.svg', alt: 'Bayes Business School', href: '#study-bayes' },
    { src: '/bits-pillani-2-1.webp', alt: 'BITS Pilani', href: '#study-bits' },
    { src: '/institute_of_actuaries_of_india.png', alt: 'Institute of Actuaries of India', href: '#study-iai' },
    { src: '/james-lind-institute-logo.png', alt: 'James Lind Institute', href: '#study-jli' },
  ],

  // Career results first, pricing leading, then UK study projects.
  projects: [
    {
      id: 'provider-pricing',
      group: 'career',
      title: 'Provider pricing',
      org: 'Star Health and Allied Insurance',
      problem: 'Hospital and lab tariffs varied widely, causing disputes and high claim costs.',
      did: 'Designed a data-driven pricing strategy for hospitals and labs that balanced fair pay with cost control.',
      result: '40% fewer payment disputes and at least 14% lower claim severity.',
    },
    {
      id: 'fraud',
      group: 'career',
      title: 'Fraud predictive modelling',
      org: 'Cholamandalam MS General Insurance',
      partner: 'BCG',
      problem: 'Fraudulent health, accident and travel claims were driving up loss ratios.',
      did: 'Set the fraud strategy. BCG built a predictive model from claim patterns and provider behaviour; I analysed its parameters, validated it and signed it off.',
      result: '28% fewer fraudulent claims than the year before; savings grew from about £0.8M (₹80 million, FY23-24) to about £10.6M (₹115 crore, FY24-25).',
    },
    {
      id: 'auto-adjudication',
      group: 'career',
      title: 'Claims auto-adjudication',
      org: 'Star Health and Allied Insurance',
      partner: 'Vitraya Technologies',
      problem: 'Manual claim approval took hours and slowed patients and hospitals.',
      did: 'Designed and rolled out an automated claims approval workflow with standard adjudication rules.',
      result: '16% of claims now approved automatically (straight-through processing), with decision time cut from 6–8 hours to 7.3 milliseconds across 15,000 hospitals. 99.2% of automatic decisions matched a human reviewer.',
    },
    {
      id: 'gad',
      group: 'study',
      title: 'Healthy life expectancy research',
      org: "Sponsored by the Government Actuary's Department",
      problem: 'Two common ways of measuring how long people live in good health give different answers.',
      did: 'Compared the two measures for England and explained where and why they differ, as my MSc research project.',
      result: 'A clear reconciliation of the two measures, with uses for public health and benefits planning.',
    },
    {
      id: 'pmi',
      group: 'study',
      title: 'PMI pricing model',
      org: 'Independent project',
      problem: 'Price a UK private medical insurance product with core cover and add-ons.',
      did: 'Built a frequency-severity pricing model in R and Python, from claim assumptions to an office premium.',
      result: 'A working model calibrated against a real market quote.',
    },
  ],

  impact: {
    fraud: [
      { label: 'FY23-24', value: 0.8 },
      { label: 'FY24-25', value: 10.6 },
    ],
    turnaround: { before: '6–8 hours', after: '7.3 ms' },
    disputes: 40,
    severity: 14,
    ifoa: { done: 11, total: 13 },
  },

  experience: [
    {
      anchor: 'work-bayes',
      logo: '/bayes-logo.svg',
      org: 'Bayes Business School, London',
      period: '2025 – 2026',
      roles: [{ title: 'Full-time MSc Actuarial Management (Distinction)' }],
      bullets: ["Research project on healthy life expectancy, sponsored by the Government Actuary's Department."],
    },
    {
      anchor: 'work-chola',
      logo: '/chola_ms.webp',
      org: 'Cholamandalam MS General Insurance',
      period: 'Mar 2023 – Aug 2025',
      roles: [{ title: 'National Head – Investigation & Fraud Mitigation (Health, Accident & Travel)' }],
      bullets: [
        'Led 5 regional fraud managers covering every Indian state, about 10,000 claims a year and a budget of about £0.5M (₹50–60 million), coordinating internal analysts and outsourced investigation teams.',
        'Set the fraud strategy, and validated and signed off a predictive model built by BCG: 28% fewer fraudulent claims than the year before, about £10.6M (₹115 crore) saved in FY24-25.',
        'Directed field investigations with police, lawyers, courts and forensic experts on deterrence action.',
        'Built a company-wide fraud prevention strategy using predictive analytics: 40% faster fraud identification.',
        'Reported national fraud trends and insights to C-suite to shape underwriting and product decisions.',
        'Received the company Excellence Award for the fraud detection work.',
        'Left in August 2025 to study full time in London.',
      ],
    },
    {
      anchor: 'work-star-health',
      logo: '/star_health_new_logo_4a65bab316.svg',
      org: 'Star Health and Allied Insurance',
      period: 'Sep 2018 – Feb 2023',
      climb: 'Trainee to Division Head in under 4 years',
      roles: [
        { title: 'Division Head, Pricing (Assistant General Manager), team of 25 across India, budget of about £1.8M (₹200 million)', period: 'Jun 2022 – Feb 2023' },
        { title: 'Deputy Head of Department, team of 8 across India', period: 'Oct 2020 – Jun 2022' },
        { title: 'Manager, team of 2, southern India', period: 'Apr 2019 – Sep 2020' },
        { title: 'Trainee – Medical Underwriting & Claims', period: 'Sep 2018 – Feb 2019' },
      ],
      bullets: [
        'Claims auto-adjudication with Vitraya Technologies: 16% of claims approved automatically, decision time from 6–8 hours to 7.3 ms across 15,000 hospitals, 99.2% matching a human reviewer.',
        'Hospital and lab pricing strategy: 40% fewer payment disputes, at least 14% lower claim severity.',
        'Monitored loss ratio by agent, broker and location against targets and reported gaps to top management.',
        'Medical underwriting: assessed proposals, requested tests and advised products from lab findings; recommended new products from demand-gap analysis.',
      ],
    },
    {
      anchor: 'work-vidal',
      logo: '/vidal_health.png',
      org: 'Vidal Health TPA',
      period: 'Sep 2017 – Aug 2018',
      roles: [{ title: 'Senior Medical Advisor' }],
      bullets: [
        'Assessed medical necessity for high-value claim authorisations.',
        'Audited network providers against service and quality standards.',
      ],
    },
    {
      anchor: 'work-dental',
      org: 'Mother Dental Care, Chennai',
      period: 'Nov 2013 – Aug 2017',
      roles: [{ title: 'Assistant Dental Surgeon' }],
      bullets: ['Diagnosis, treatment planning and patient care across general dentistry.'],
    },
  ],

  qualifications: [
    { anchor: 'study-bayes', icon: 'degree', title: 'MSc Actuarial Management — Distinction', detail: 'Bayes Business School, City St George’s, University of London (2026)' },
    { icon: 'exams', title: 'IFoA: 11 of 13 exams', detail: 'CM2 and CB3 in April 2027' },
    { anchor: 'study-iai', icon: 'exams', title: 'Institute of Actuaries of India', detail: 'CB3 passed' },
    { anchor: 'study-bits', icon: 'mba', title: 'MBA, Health Care Management', detail: 'BITS Pilani' },
    { icon: 'Clinical', title: 'Bachelor of Dental Surgery (BDS)', detail: 'Tamil Nadu Government Dental College and Hospital' },
    { icon: 'award', title: 'Fellowship, Insurance Institute of India', detail: 'Health and general insurance' },
    { icon: 'book', title: 'Chartered Insurance Institute (CII) units', detail: 'Healthcare Insurance Products (IF7), Award in General Insurance (W01), Introduction to Risk Management (I11)' },
    { anchor: 'study-jli', icon: 'research', title: 'PG Diploma, Clinical Research & Pharmacovigilance', detail: 'James Lind Institute' },
    { icon: 'volunteer', title: 'IFoA volunteer', detail: 'Health and Care Lifelong Learning Committee' },
  ],

  testimonials: [
    {
      name: 'Subbiah M',
      role: 'National Head – Motor Third Party',
      org: 'Cholamandalam MS General Insurance',
      quote:
        'His ability to integrate financial, medical, and IT insights with innovative approaches makes him uniquely effective in navigating complex challenges.',
      pdf: '/references/subbiah.pdf',
    },
    {
      name: 'Mrinal Sinha',
      role: 'CEO',
      org: 'Vitraya Technologies',
      quote:
        'I witnessed Santosh’s exceptional ability to combine his medical knowledge with data analysis, to drive technology development.',
      pdf: '/references/mrinal-sinha.pdf',
    },
    {
      name: 'Dr S. Guru Mageswaran',
      role: 'Joint Vice President',
      org: 'Star Health and Allied Insurance',
      quote:
        'He has a natural talent for leadership, analysis and strategic management and he always strives to produce the best results.',
      pdf: '/references/guru-mageswaran.pdf',
    },
    {
      name: 'Dr U. Hari Hara Sudan',
      role: 'Senior General Manager',
      org: 'Star Health and Allied Insurance',
      quote:
        'He has consistently exceeded my expectations and demonstrated exceptional abilities in Insurance Analysis, Claims Management and Networking of Hospitals.',
      pdf: '/references/hari-hara-sudan.pdf',
    },
  ],

  clinical: {
    heading: 'Clinical background',
    lines: [
      'Bachelor of Dental Surgery (BDS)',
      'Four years in clinical practice in Chennai before moving into insurance',
    ],
    note: 'My clinical training is why I read claims, medical evidence and provider behaviour differently.',
  },

  // "Bringing it to the UK" section on the home page.
  ukFit: {
    title: 'Bringing it to the UK',
    paragraphs: [
      'Indian health insurers run cashless hospital networks with agreed tariffs. UK private medical insurers work in a similar way, with recognised provider networks and fee schedules. Pricing those networks, auditing them and finding provider fraud is the work I led at Star Health and Cholamandalam MS.',
      "In the UK I would build pricing and fraud controls around fair customer outcomes under the FCA's Consumer Duty, work with industry intelligence through the Insurance Fraud Bureau, and handle health data under UK GDPR.",
    ],
  },

  businessIdeas: [],

  contact: {
    email: 'santosh.sarangan@gmail.com',
    linkedin: 'https://www.linkedin.com/in/dr-santosh-kumar-s-229898159',
    location: 'London, United Kingdom · Open to London & hybrid roles',
    cvLine: 'Read my CV online, or save it as a PDF.',
    // Made from the /cv page by `npm run cv:pdf`. Run it again after any change to this file.
    // Set to null to hide the download links.
    cvPdf: '/cv/santosh-sarangapani-cv.pdf',
  },

  features: { businessIdeas: false },

  seo: {
    title: 'Dr Santosh Kumar Sarangapani — Actuarial Analyst, Health Insurance Pricing and PMI, London',
    description:
      'Actuarial analyst in London seeking actuarial analyst, associate, pricing and health insurance roles. MSc Actuarial Management (Distinction), 11 of 13 IFoA exams, eight years in health insurance pricing, claims and fraud.',
    image: '/og-image.jpg',
    // Paste the codes from Google Search Console and Bing Webmaster Tools (HTML tag method).
    verification: { google: null, bing: null },
    knowsAbout: [
      'Health insurance pricing',
      'Private medical insurance (PMI)',
      'Counter fraud and fraud analytics',
      'Claims analytics',
      'Claims auto-adjudication',
      'Medical underwriting',
      'Provider network pricing',
      'Loss ratio monitoring',
      'Claims leakage',
      'Special investigations units (SIU)',
      'FCA Consumer Duty',
      'UK GDPR',
      'Power BI',
      'Tableau',
      'Actuarial analysis',
      'Generalised linear models (GLMs)',
      'Gradient boosting (GBMs)',
      'R',
      'Python',
      'SQL',
    ],
    keywords: [
      'Actuarial Analyst',
      'Actuarial Associate',
      'R&D Actuarial Analyst',
      'Pricing Actuarial Analyst',
      'Health Pricing Analyst',
      'Insurance Strategist',
      'PMI Specialist',
      'Private Medical Insurance',
      'Health and Protection Actuarial',
    ],
  },
};
