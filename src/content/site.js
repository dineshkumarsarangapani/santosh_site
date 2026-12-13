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
    subtitle: 'Health & Life Insurance Strategist · Clinician',
    statement:
      'Seven years in health insurance, from trainee to national head of fraud. I bring operational leadership, clinical training and actuarial methods to cutting claim costs.',
    // Summary paragraph at the top of the CV.
    cvSummary:
      'Seven years in health insurance, rising from trainee to National Head of Investigation and Fraud Mitigation. I came to actuarial work from the inside: underwriting, claims, provider pricing and fraud, with a clinical background as a dentist. I combine that operational and clinical view with actuarial methods to turn models into decisions that cut claim costs.',
    pitch:
      'I came to actuarial work from the inside of health insurance: underwriting, claims, provider pricing and fraud. I bring the business, clinical and leadership view that turns models into decisions.',
    photo: { src: '/photos/blazer.jpg', alt: 'Dr Santosh Kumar Sarangapani in a grey blazer', width: 640, height: 800 },
    location: 'London, United Kingdom',
    // Ask Santosh: exact visa type and end date. Shown after the label "Right to work:",
    // so write it like 'Full right to work in the UK (Graduate visa) until March 2029'.
    // Then run `npm run cv:pdf` so the PDF matches.
    rightToWork: '[Right to work: visa type and end date to be confirmed]',
    focus: ['Counter fraud', 'Claims analytics', 'Pricing', 'Medical underwriting'],
  },

  // The four numbers under the header. Figures match `impact` below.
  proof: [
    { value: '£12.2M', label: 'fraud savings in one year', detail: 'FY24-25, Cholamandalam MS, with BCG' },
    { value: '28%', label: 'fewer fraudulent claims', detail: 'AI-driven fraud detection' },
    { value: '190 ms', label: 'claim approval, down from 4 hours', detail: 'Star Health, with Vitraya, at 99.2% accuracy' },
    { value: '11 of 13', label: 'IFoA actuarial exams passed', detail: 'Remaining: CM2 and CB3' },
  ],

  lookingFor: {
    roles: [
      'Counter Fraud Manager',
      'Claims Analytics Manager',
      'Pricing Manager – Health Insurance',
      'Medical Underwriting Manager',
      'Provider Network Manager',
      'Senior Pricing or Actuarial Analyst (Health / PMI)',
    ],
    where: 'London, hybrid or on-site',
    sectors: 'Health and protection insurers, PMI providers, TPAs and insurance consultancies',
    // Ask Santosh, e.g. 'Available now' or 'One month's notice'. Leave null to hide the line.
    availability: null,
  },

  about: {
    paragraphs: [
      'I trained as a dentist in Chennai and spent four years in clinical practice. I moved into health insurance as a medical advisor at a TPA, then joined Star Health as a trainee in underwriting and claims and rose to Division Head. Most recently I led investigation and fraud mitigation nationally at Cholamandalam MS.',
      'Most of the decisions I made were really pricing decisions, so I came to London to learn the actuarial side properly. I finished an MSc in Actuarial Management at Bayes Business School with Distinction, and I have passed 11 of the 13 IFoA exams.',
      'My clinical training is why I read claims, medical evidence and provider behaviour differently. I now want to bring all three views, clinical, operational and actuarial, to a UK insurer.',
    ],
    // Ask Santosh for one line about life outside work. Leave null to hide it.
    outsideWork: null,
    photo: { src: '/photos/bayes.jpg', alt: 'Santosh at Bayes Business School, London', width: 640, height: 800 },
  },

  credentials: [
    '11 of 13 IFoA exams',
    'MSc Actuarial Management (Distinction)',
    '7 yrs health & accident insurance',
    'Led national teams',
  ],

  tiles: [
    {
      title: 'Technical',
      items: ['IFoA 11/13 · MSc Distinction', 'R, Python, SQL, Excel', 'GLMs, GBMs, GAMs'],
    },
    {
      title: 'Commercial',
      items: ['Product and pricing strategy', 'Loss-ratio monitoring by channel', 'Demand-gap analysis'],
    },
    {
      title: 'Clinical',
      items: ['Dentist (BDS)', 'Reads claims and medical evidence', 'Medical underwriting judgement'],
    },
    {
      title: 'Leadership',
      items: ['National Head of Investigations', 'Worked with police, courts and senior management', 'Rose from trainee to Division Head'],
    },
  ],

  logos: [
    { src: '/star_health_new_logo_4a65bab316.svg', alt: 'Star Health and Allied Insurance' },
    { src: '/chola_ms.webp', alt: 'Cholamandalam MS General Insurance' },
    { src: '/vidal_health.png', alt: 'Vidal Health TPA' },
    { src: '/bayes-logo.svg', alt: 'Bayes Business School' },
    { src: '/bits-pillani-2-1.webp', alt: 'BITS Pilani' },
    { src: '/institute_of_actuaries_of_india.png', alt: 'Institute of Actuaries of India' },
    { src: '/james-lind-institute-logo.png', alt: 'James Lind Institute' },
  ],

  // Career results first (manager roles), then UK study projects.
  projects: [
    {
      id: 'fraud',
      group: 'career',
      title: 'Fraud predictive modelling',
      org: 'Cholamandalam MS General Insurance',
      partner: 'BCG',
      problem: 'Fraudulent health, accident and travel claims were driving up loss ratios.',
      did: 'Led the build and rollout of an AI-driven fraud detection model using claim patterns and provider behaviour.',
      result: '28% fewer fraudulent claims; savings of about £9.6M (FY23-24) and £12.2M (FY24-25).',
    },
    {
      id: 'auto-adjudication',
      group: 'career',
      title: 'Claims auto-adjudication',
      org: 'Star Health and Allied Insurance',
      partner: 'Vitraya Technologies',
      problem: 'Manual claim approval took hours and slowed patients and hospitals.',
      did: 'Designed and rolled out an automated claims approval workflow with standard adjudication rules.',
      result: 'Turnaround cut from 4 hours to 190 ms, at 99.2% accuracy.',
    },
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
      { label: 'FY23-24', value: 9.6 },
      { label: 'FY24-25', value: 12.2 },
    ],
    turnaround: { before: '4 hours', after: '190 ms', factor: '~75,000×' },
    disputes: 40,
    severity: 14,
    ifoa: { done: 11, total: 13 },
  },

  experience: [
    {
      org: 'Cholamandalam MS General Insurance',
      period: 'Mar 2023 – Aug 2025',
      roles: [{ title: 'National Head – Investigation & Fraud Mitigation (Health, Accident & Travel)' }],
      bullets: [
        'AI-driven fraud detection with BCG: 28% fewer fraudulent claims, ~£12.2M saved in FY24-25.',
        'Led a field investigation team working with police, lawyers, courts and forensic experts on deterrence action.',
        'Built a company-wide fraud prevention strategy using predictive analytics: 40% faster fraud identification.',
        'Reported national fraud trends and insights to C-suite to shape underwriting and product decisions.',
      ],
    },
    {
      org: 'Star Health and Allied Insurance',
      period: 'Sep 2018 – Feb 2023',
      roles: [
        { title: 'Division Head (Assistant General Manager)', period: 'Jun 2022 – Feb 2023' },
        { title: 'Deputy Head of Department', period: 'Oct 2020 – Jun 2022' },
        { title: 'Manager', period: 'Apr 2019 – Sep 2020' },
        { title: 'Trainee – Medical Underwriting & Claims', period: 'Sep 2018 – Feb 2019' },
      ],
      bullets: [
        'Claims auto-adjudication with Vitraya Technologies: 4 hours to 190 ms at 99.2% accuracy.',
        'Hospital and lab pricing strategy: 40% fewer payment disputes, at least 14% lower claim severity.',
        'Monitored loss ratio by agent, broker and location against targets and reported gaps to top management.',
        'Medical underwriting: assessed proposals, requested tests and advised products from lab findings; recommended new products from demand-gap analysis.',
      ],
    },
    {
      org: 'Vidal Health TPA',
      period: 'Sep 2017 – Aug 2018',
      roles: [{ title: 'Senior Medical Advisor' }],
      bullets: [
        'Assessed medical necessity for high-value claim authorisations.',
        'Audited network providers against service and quality standards.',
      ],
    },
    {
      org: 'Dental practice, Chennai',
      period: 'Nov 2013 – Aug 2017',
      roles: [{ title: 'Assistant Dental Surgeon' }],
      bullets: ['Diagnosis, treatment planning and patient care across general dentistry.'],
    },
  ],

  qualifications: [
    { title: 'MSc Actuarial Management — Distinction', detail: 'Bayes Business School, City St George’s, University of London (2026)' },
    { title: 'IFoA: 11 of 13 exams', detail: 'Remaining: CM2 and CB3' },
    { title: 'MBA, Health Care Management', detail: 'BITS Pilani' },
    { title: 'Bachelor of Dental Surgery (BDS)', detail: 'Tamil Nadu Government Dental College and Hospital' },
    { title: 'Fellowship, Insurance Institute of India', detail: 'Health and general insurance' },
    { title: 'CII certificates', detail: 'W01, IF7, I11' },
    { title: 'PG Diploma, Clinical Research & Pharmacovigilance', detail: 'James Lind Institute' },
    { title: 'IFoA volunteer', detail: 'Health and Care Lifelong Learning Committee' },
  ],

  testimonials: [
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
      'Working as an assistant to dentists and implantologists in the UK',
      'Working towards UK GDC registration as a dentist',
    ],
    note: 'My clinical training is why I read claims, medical evidence and provider behaviour differently.',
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
    title: 'Dr Santosh Kumar Sarangapani — Health Insurance Fraud, Claims & Pricing Leader, London',
    description:
      'Business-led actuarial professional in London. Seven years in health insurance: national head of fraud, claims automation and provider pricing. MSc Actuarial Management (Distinction), 11 of 13 IFoA exams.',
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
      'Actuarial analysis',
      'Generalised linear models (GLMs)',
      'Gradient boosting (GBMs)',
      'R',
      'Python',
      'SQL',
    ],
    keywords: [
      'Actuarial Analyst (Health/PMI)',
      'Senior Pricing Analyst',
      'Pricing Manager – Health Insurance',
      'Claims Analytics Manager',
      'Counter Fraud Manager',
      'Fraud Analytics Lead',
      'Medical Underwriting Manager',
      'Insurance Business Analyst',
      'Health Insurance Product Manager',
      'Provider Network Manager',
    ],
  },
};
