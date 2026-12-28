// Everything the site says lives here. Edit this file to change text, links or projects.

export const profile = {
  name: 'Abhishek Ekre',
  role: 'Machine learning and full stack developer, currently a Technical Analyst at Deloitte',
  email: 'abhishek.ekre10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhishek-ekre-8b5873267/',
  github: 'https://github.com/ABHISHEKEKRE',
  // Put the PDF in the public folder and set this to '/resume.pdf' to show the link.
  resume: null,
  location: 'Based in India and open to moving to any major city.',
}

// The network's input nodes, top to bottom. A project's `uses` must match these names.
export const skills = [
  'Python',
  'JavaScript',
  'SQL',
  'Node.js',
  'Express.js',
  'FastAPI',
  'MongoDB',
  'AWS',
  'YOLOv8',
  'TensorFlow',
  'NLTK',
  'pandas',
]

// A reelWord can be at most 9 letters. `site` is the live website: while it is null,
// only the code link shows. Demos that are part of this site live in public/demos. ServeHive's address, https://servehive.onrender.com/, was not
// responding in December 2026, so add it back once it loads.
export const projects = {
  betyg: {
    name: 'Betyg',
    reelWord: 'BETYG',
    category: 'Machine learning, full stack website',
    site: 'https://betyg.onrender.com/',
    code: 'https://github.com/ABHISHEKEKRE/Betyg-Personalized-and-Group-Rating',
    extension:
      'https://chromewebstore.google.com/detail/betyg-movie-rating-extens/ochdgpffhpclhfellpahkeollhpaeekj',
    short: 'Rate 10 films and it predicts how you would rate the rest.',
    text: 'A movie site that learns your taste from 10 ratings. It predicts the score you would give other films, then picks a top 10 for you or for a whole group.',
    details: [
      'Ratings come from kernel ridge regression on transformer (MiniLM) film embeddings. The top 10 blends truncated SVD, NMF and a popularity prior.',
      'I also built its Chrome extension and published it on the Chrome Web Store.',
      'I moved it from AWS to Render to cut infrastructure and maintenance costs.',
    ],
    results: [
      {
        figure: '13%',
        text: "lower rating error than using each film's average score (MAE 1.42 to 1.23 on a 10-point scale)",
      },
      {
        figure: '30%',
        text: 'more films people liked in the top 10 than a list of popular films (4.57 against 3.51)',
      },
      {
        figure: '7.5% to 4.4%',
        text: 'drop in the share of disliked picks when choosing for a group of five',
      },
    ],
    resultsNote: 'Measured offline on MovieLens ratings, with simulated groups.',
    uses: ['Python', 'JavaScript', 'Node.js', 'Express.js', 'FastAPI', 'MongoDB'],
    image: { src: '/projects/betyg.jpg', alt: 'Betyg home page', width: 1300, height: 714 },
  },
  valo: {
    name: 'Valorant agent detection',
    reelWord: 'VALORANT',
    category: 'Computer vision model',
    site: '/demos/valorant/index.html',
    code: 'https://github.com/ABHISHEKEKRE/Valorant-Agent-Detection-Model',
    short: 'A model that spots 8 different agents in game footage.',
    text: 'An object detection model that finds 8 different agents in game footage. I labelled the training images myself.',
    uses: ['Python', 'YOLOv8'],
    image: {
      src: '/projects/valo.jpg',
      alt: 'Game footage with three detected agents boxed',
      width: 1300,
      height: 731,
    },
  },
  hive: {
    name: 'ServeHive',
    reelWord: 'SERVEHIVE',
    category: 'Full stack website',
    site: null,
    code: 'https://github.com/ABHISHEKEKRE/ServeHive',
    short: 'A freelancing platform where companies post work and freelancers bid on it.',
    text: 'A freelancing platform where companies post work, freelancers bid, and both sides chat and rate each other.',
    uses: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    image: {
      src: '/projects/servehive.jpg',
      alt: 'ServeHive home page',
      width: 1300,
      height: 625,
    },
  },
  retail: {
    name: 'Online retail customer analysis',
    shortName: 'Online retail',
    reelWord: 'RETAIL',
    category: 'Data analysis project',
    site: '/demos/retail/index.html',
    code: 'https://github.com/ABHISHEKEKRE/Market-Analysis-Tata-Retail',
    short: 'Sales analysis of a public online retail dataset.',
    text: 'Sales analysis of the public UCI Online Retail dataset. The interactive web dashboard groups customers by how recently and how often they buy.',
    uses: ['Python', 'pandas'],
    image: {
      src: '/projects/retail.jpg',
      alt: 'Retail dashboard with revenue, orders and a monthly sales chart',
      width: 1300,
      height: 731,
    },
  },
}

// The network's output nodes, top to bottom.
export const outputs = ['betyg', 'valo', 'hive', 'retail']

// What each press of Spin lands on, in order, then round again.
export const spinOrder = ['attention', 'betyg', 'valo', 'hive', 'attention', 'retail']

export const ranking = {
  ml: ['betyg', 'valo', 'retail', 'hive'],
  web: ['hive', 'betyg', 'valo', 'retail'],
}

export const jobs = [
  {
    company: 'Deloitte',
    title: 'Technical Analyst',
    dates: 'September 2026 to now',
    points: [
      'I build Excel tools in VBA and Python that pull, check and fill in audit workpapers for investment fund audits.',
      'I test journal entries to find unusual transactions, possible misstatements and signs of fraud.',
      'I work with audit teams and fund managers to turn their reporting needs into automation.',
    ],
    timeSaved: {
      title: "Time to prepare one client's workpapers, before and after a tool I built",
      before: 12,
      after: 2,
    },
  },
  {
    company: 'ClearTax',
    title: 'Business Analyst Intern',
    dates: 'June to August 2026',
    points: [
      'I ran the reporting and monitoring for an AI calling system that phones customers.',
      'I ran a Hugging Face sentiment model on SalesTrail call transcripts, with automatic alerts for abrasive language and an archive of calls in Amazon S3.',
      'I wrote SQL in Metabase and built QuickSight dashboards that track revenue, lead conversion and productivity for a sales floor of over 100 agents.',
      'I automated more than 20 recurring reports, plus WhatsApp alerts, with GitHub Actions, Playwright and Twilio.',
    ],
  },
  {
    company: 'ClearTax',
    title: 'Sales Intern',
    dates: 'May 2026',
    points: [
      'I brought in ₹1.54 lakh in revenue in one month.',
      'I made more than 150 calls a day and managed my leads in LeadSquared CRM.',
    ],
  },
]

export const responsibilities = [
  {
    company: 'Riviera 2025',
    title: 'Coordinator, VIT Vellore cultural festival',
    dates: '2025',
    points: [
      'I contacted over 200 local vendors and brought in ₹3.54 lakh in stall rentals for the festival.',
    ],
  },
]

export const education = {
  degree: 'B.Tech in Computer Science and Business Systems',
  school: 'Vellore Institute of Technology',
  details: 'Graduated 2026, CGPA 8.22',
}

export const certifications = [
  {
    name: 'AWS Certified Solutions Architect, Associate',
    issuer: 'Amazon Web Services',
    url: 'https://www.credly.com/badges/954c8044-7f23-4ee0-8cc2-46a2aaf91b52/public_url',
  },
  { name: 'Salesforce Certified AI Specialist', issuer: 'Salesforce' },
]

export const toolkit = [
  ['Programming', 'Python, JavaScript, SQL, C, C++, R, HTML, CSS'],
  ['Machine learning', 'Deep learning, computer vision, NLP, TensorFlow, Hugging Face, YOLOv8, NLTK, spaCy'],
  ['Web development', 'Node.js, Express.js, FastAPI, MongoDB'],
  ['Data analysis', 'pandas, Excel, Power BI, QuickSight, Metabase'],
  ['Automation', 'VBA, GitHub Actions, Playwright, Twilio WhatsApp API'],
  ['Cloud and CRM', 'AWS, Salesforce, LeadSquared'],
  ['Foundations', 'Data structures and algorithms, DBMS, operating systems, computer networks, Linux'],
]
