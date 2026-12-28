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
        text: 'fewer disliked picks when choosing for a group of five',
      },
    ],
    resultsNote: 'Measured offline on MovieLens ratings, with simulated groups.',
    uses: ['Python', 'JavaScript', 'Node.js', 'Express.js', 'FastAPI', 'MongoDB'],
    image: { src: '/projects/betyg.jpg', alt: 'Betyg home page', width: 1300, height: 714 },
  },
  valo: {
    name: 'Valorant agent detection',
    phoneName: 'Valorant',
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
    text: 'A freelancing platform where companies post projects, freelancers bid on them, and both sides chat and rate each other. It has secure login (JWT) and CSRF protection.',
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
    phoneName: 'Retail',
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
      'Develop Excel-based automation utilities using VBA and Python to streamline audit procedures and generate standardized audit workpapers for fund management engagements, including Cayman-based funds.',
      "Engineered an audit automation solution that reduced a client's workpaper preparation time from 12 hours to 2 hours, achieving an 83.3% reduction in audit effort.",
      'Build and optimize Excel macros to automate data extraction, transformation, validation and population of audit workpapers, minimizing manual intervention and improving accuracy.',
      'Perform Journal Entry Testing (JET) to identify unusual transactions, assess potential misstatements and evaluate the appropriateness of journal entries.',
      'Assist in assessing Management Override of Controls, examining journal entries and other adjustments to identify potential fraud risks and irregularities.',
      'Collaborate with audit teams and fund managers to understand reporting requirements and develop automation solutions aligned with audit procedures.',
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
      'Oversaw and maintained the AI-powered outbound calling pipeline, monitoring call performance, agent interactions, operational metrics and reporting to ensure consistent execution.',
      'Automated a call intelligence and sentiment monitoring pipeline that captures SalesTrail call transcripts, analyses conversational sentiment with a Hugging Face model, sends email and message alerts when an agent uses abrasive language, and stores transcripts and call recordings in Amazon S3 for escalation and review.',
      'Developed automated monitoring mechanisms to identify deviations in agent communication, enabling early detection of customer dissatisfaction, policy violations and potential escalation scenarios.',
      'Automated 20+ recurring business reports covering agent productivity, login activity, break analysis, revenue and team leader performance, improving reporting efficiency and operational visibility.',
      'Developed complex SQL queries using Metabase to extract, transform and analyse operational datasets, tracking revenue, lead conversion, agent productivity and calling performance.',
      'Built interactive AWS QuickSight dashboards to visualize operational KPIs for a sales floor of 100+ agents and provide management with actionable business insights.',
      'Implemented scheduled workflow automation using GitHub Actions and browser automation using Playwright to streamline repetitive data collection and reporting processes.',
      'Integrated Twilio WhatsApp APIs to automate WhatsApp-based notifications and communication workflows.',
      'Analysed data from LeadSquared CRM and Ozonetel telephony systems to evaluate sales funnels, customer interactions and call-centre performance.',
    ],
  },
  {
    company: 'ClearTax',
    title: 'Sales Intern',
    dates: 'May 2026',
    points: [
      'Generated ₹1.54 lakh in revenue within one month through customer acquisition, lead conversion and consultative sales.',
      'Conducted 150+ outbound calls daily to engage prospective customers, understand business requirements and communicate relevant product offerings.',
      'Managed sales pipelines, lead dispositions, customer interactions and follow-up activities using LeadSquared CRM.',
      'Qualified prospective customers, nurtured sales leads and collaborated with internal teams to drive customer acquisition and revenue generation.',
    ],
  },
]

export const responsibilities = [
  {
    company: 'Riviera 2025',
    title: 'Coordinator, VIT Vellore cultural festival',
    dates: '2025',
    points: ['Contacted over 200 local vendors and brought in ₹3.54 lakh in stall rentals for the festival.'],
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
