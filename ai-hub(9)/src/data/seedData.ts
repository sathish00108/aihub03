import { HubState, YouTubeVideo, ZoomConfig } from '../types/hub';
import { OFFICIAL_100_COURSES } from './coursesDirectory';
import { OFFICIAL_150_TOOLS } from './toolsDirectory';

export const INITIAL_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'yt-1',
    title: 'Claude Code for ₹0 | Use This Method',
    channelName: 'AI with Thiru',
    channelUrl: 'https://www.youtube.com/@AI_with_Thiru',
    youtubeUrl: 'https://youtu.be/6sE10Oldl6w?si=oC8aABPQlE0k4dOD',
    videoId: '6sE10Oldl6w',
    category: 'AI Coding & Tools',
    language: 'Tamil',
    summary:
      'Practical step-by-step walkthrough showing how students, indie builders, and developers can unlock Claude Code-style AI coding workflows for ₹0 without paid subscriptions.',
    keyTakeaways: [
      'How to set up a ₹0 AI coding workflow using free tiers and open routing',
      'Live terminal demonstration for generating, editing, and debugging real projects',
      'Tips to avoid hitting API rate limits while building faster',
    ],
    isNew: true,
  },
  {
    id: 'yt-2',
    title: 'Google Gemini Is BACK with 2 BIG Surprises! (தமிழில்)',
    channelName: 'The AI Dude - Tamil',
    channelUrl: 'https://www.youtube.com/@TheAIDude-Tamil',
    youtubeUrl: 'https://youtu.be/vdOC5QqIIFo?si=MDNm3Y6DUH2rlVQZ',
    videoId: 'vdOC5QqIIFo',
    category: 'AI News & Updates',
    language: 'Tamil',
    summary:
      'Clear Tamil breakdown of Google Gemini’s latest comeback updates, exploring two major new capabilities and how everyday learners and creators can use them right away for free.',
    keyTakeaways: [
      'Deep look at the 2 biggest new Google Gemini upgrades explained in simple Tamil',
      'Live demos showing where Gemini outperforms competing free AI assistants',
      'Actionable workflows for students, creators, and daily office tasks',
    ],
    isNew: true,
  },
];

export const LIVE_WORKSHOP_CONFIG: ZoomConfig = {
  topic: 'Zero-to-Confident AI Live Workshop: Build Your First Free AI Workflow in 60 Mins',
  subtitle: '100% Free Interactive Session • No Upsell • Live Q&A',
  dateLabel: 'Every Friday • Next Live: Dec 5, 2026',
  timeIST: '5:30 PM – 7:30 PM IST',
  targetIso: '2026-12-05T17:30:00+05:30',
  joinUrl: 'https://zoom.us/join',
  status: 'Upcoming',
  hostName: 'Karthik & AI Hub Community Mentors (Chennai)',
  agenda: [
    'Live demo: Combining ChatGPT + Gamma + NotebookLM for zero-cost work output',
    'How students & office staff protect their jobs from automation fear',
    '15-minute open mic Q&A — ask your career or small business AI doubt live',
  ],
};

export const INITIAL_HUB_STATE: HubState = {
  courses: OFFICIAL_100_COURSES,
  tools: OFFICIAL_150_TOOLS,
  videos: INITIAL_YOUTUBE_VIDEOS,
  zoomConfig: LIVE_WORKSHOP_CONFIG,
  sponsorConfig: {
    enabled: true,
    badgeText: 'Sponsored Partner',
    title: 'Guindy Tech & AI Career Bootcamp — Weekend Portfolio Clinic',
    description:
      'Want structured weekend mentorship with live resume reviews and mock interviews for Chennai & Bengaluru hiring drives? Explore our partner cohort.',
    ctaLabel: 'Explore 01 Partner Clinic',
    ctaLink: 'https://example.com/partner-clinic',
  },
  listings: [
    {
      id: 'list-1',
      title: 'AI-Assisted Operations & Growth Intern (Paid Stipend)',
      organization: 'Kovai D2C Collective',
      location: 'Coimbatore / Hybrid',
      type: 'Internship',
      dateOrSalary: '₹15,000 / month',
      applyUrl: 'https://example.com/apply-kovai',
      pinned: true,
      sponsoredLabel: 'Pinned Partner',
    },
    {
      id: 'list-2',
      title: 'Free Saturday Hands-On Prompting Camp for Final-Year Students',
      organization: 'Madurai Open Tech Guild',
      location: 'Madurai + Live Stream',
      type: 'Free Workshop',
      dateOrSalary: 'Nov 28 • Free Entry',
      applyUrl: 'https://example.com/madurai-camp',
      pinned: true,
      sponsoredLabel: 'Featured Workshop',
    },
    {
      id: 'list-3',
      title: 'Junior Digital Marketing Executive (AI Content Workflow)',
      organization: 'Marina Studio Works',
      location: 'Chennai (T. Nagar)',
      type: 'Hiring',
      dateOrSalary: '₹3.6 – ₹4.8 LPA',
      applyUrl: 'https://example.com/marina-hiring',
      pinned: false,
    },
    {
      id: 'list-4',
      title: 'Logistics & Supply Chain Data Coordinator (Excel + AI)',
      organization: 'Southern Freight Hub',
      location: 'Sriperumbudur / Chennai',
      type: 'Hiring',
      dateOrSalary: '₹4.2 LPA',
      applyUrl: 'https://example.com/southern-freight',
      pinned: false,
    },
    {
      id: 'list-5',
      title: 'Small Business WhatsApp & Canva AI Free Meetup',
      organization: 'Trichy Entrepreneurs Circle',
      location: 'Trichy (Thillai Nagar)',
      type: 'Free Workshop',
      dateOrSalary: 'Dec 5 • 10:30 AM IST',
      applyUrl: 'https://example.com/trichy-meetup',
      pinned: false,
    },
  ],
  posts: [
    {
      id: 'post-1',
      authorName: 'Sathish Kumar',
      authorTag: 'Founder • AI Hub',
      topic: 'AI Doubts',
      message:
        'Welcome to AI Hub! Zero login needed here. Drop any doubt about official free courses, layoff prep, or small business AI workflows—our community replies with zero jargon.',
      createdAt: '2 hours ago',
      pinned: true,
      helpfulCount: 34,
    },
    {
      id: 'post-2',
      authorName: 'Priya Dharshini',
      authorTag: 'B.Com Final Year • Coimbatore',
      topic: 'Job & Layoff Prep',
      message:
        'Used NotebookLM on my 4 semester PDFs and built my seminar slides in Gamma in 20 minutes! Also completed the Microsoft Excel AI module before my campus interview.',
      createdAt: '5 hours ago',
      pinned: false,
      helpfulCount: 19,
    },
    {
      id: 'post-3',
      authorName: 'Vigneshwaran R.',
      authorTag: 'Logistics Coordinator • Chennai',
      topic: 'Job & Layoff Prep',
      message:
        'I was stressed about automation in dispatch reporting. The Job Safety Simulator showed me to focus on exception handling + Gemini Sheets formulas. Cut my daily MIS report from 2 hours to 25 minutes.',
      createdAt: '1 day ago',
      pinned: false,
      helpfulCount: 27,
    },
    {
      id: 'post-4',
      authorName: 'Meenakshi Sundaram',
      authorTag: 'Home Bakery Owner • Madurai',
      topic: 'Small Business AI',
      message:
        'Spoke in Tamil to draft my Diwali gift hamper WhatsApp catalog and created clean posters in Canva Free. Got 18 repeat orders without paying an agency!',
      createdAt: '1 day ago',
      pinned: false,
      helpfulCount: 41,
    },
    {
      id: 'post-5',
      authorName: 'Aravindh M.',
      authorTag: 'ECE Fresher • Trichy',
      topic: 'Tool Recommendations',
      message:
        'Between ChatGPT Free and Claude Free for debugging Python scripts, Claude gave much cleaner explanations without cutting off mid-file. Worth checking Battle Mode!',
      createdAt: '2 days ago',
      pinned: false,
      helpfulCount: 15,
    },
  ],
  completedDays: [1, 2],
  inquiries: [],
};

export interface GoalCombo {
  id: string;
  label: string;
  tagline: string;
  timeNeeded: string;
  courseId: string;
  toolIds: string[];
  steps: string[];
}

export const GOAL_COMBOS: GoalCombo[] = [
  {
    id: 'goal-reel',
    label: 'Create a 1-Min Reel',
    tagline: 'Hook script + visual slides + captions without paid editors',
    timeNeeded: '30 Mins',
    courseId: 'course-091',
    toolIds: ['tool-101', 'tool-121', 'tool-134'],
    steps: [
      'Use ChatGPT Reel Script prompt to draft a 45-second Tanglish/English hook + 3 value points.',
      'Generate crisp cover frames & text overlays in Canva Free (avoid crown icons).',
      'Record voiceover on phone and add bold captions before posting.',
    ],
  },
  {
    id: 'goal-ppt',
    label: 'Build a College PPT',
    tagline: 'Turn messy syllabus PDFs into a clean 10-slide seminar deck',
    timeNeeded: '20 Mins',
    courseId: 'course-094',
    toolIds: ['tool-002', 'tool-144'],
    steps: [
      'Upload your chapter PDF or lecture notes into Google NotebookLM to extract exact key points.',
      'Paste the crisp 8-slide outline into Gamma App to generate layout and visuals.',
      'Practice 5 expected viva questions using Claude’s Viva Coach prompt.',
    ],
  },
  {
    id: 'goal-office',
    label: 'Automate Office Reports',
    tagline: 'Slash repetitive Excel formulas, MIS updates & manager emails',
    timeNeeded: '45 Mins',
    courseId: 'course-074',
    toolIds: ['tool-103', 'tool-102'],
    steps: [
      'Describe your raw Excel/Sheets columns to Gemini to get ready-to-paste SUMIFS / XLOOKUP formulas.',
      'Paste weekly bullet numbers into Claude to generate an executive 4-line summary.',
      'Save both prompts in a desktop note so next Monday takes 5 minutes instead of 90.',
    ],
  },
  {
    id: 'goal-business',
    label: 'Launch a Small Business',
    tagline: 'Validate demand, brand identity & WhatsApp catalog for ₹0',
    timeNeeded: '1 Hour',
    courseId: 'course-072',
    toolIds: ['tool-104', 'tool-121', 'tool-009'],
    steps: [
      'Run the Perplexity Competitor & MSME prompt to check local demand and pricing.',
      'Use Google Translate + ChatGPT to craft friendly Tamil + English WhatsApp catalog copy.',
      'Design a clean logo badge & offer flyer in Canva Free and test with 20 local contacts.',
    ],
  },
  {
    id: 'goal-interview',
    label: 'Ace Job Interviews',
    tagline: 'Upgrade resume bullets & run mock HR/technical rounds',
    timeNeeded: '1 Hour',
    courseId: 'course-009',
    toolIds: ['tool-101', 'tool-104'],
    steps: [
      'Research the target company’s latest products and challenges in Perplexity AI.',
      'Polish your resume project bullets with ChatGPT’s Recruiter prompt.',
      'Run a 15-minute mock interview Q&A focusing on clear STAR-format stories.',
    ],
  },
  {
    id: 'goal-coding',
    label: 'Build & Debug Faster',
    tagline: 'Learn clean AI-assisted coding without blind copy-pasting',
    timeNeeded: 'Weekend',
    courseId: 'course-028',
    toolIds: ['tool-001', 'tool-102', 'tool-111'],
    steps: [
      'Complete Anthropic’s free Claude Code 101 track.',
      'Ask Claude to explain bugs line-by-line and write unit tests before touching code.',
      'Document your mini-project README clearly for GitHub recruiters.',
    ],
  },
];

export interface StarterDay {
  day: number;
  title: string;
  time: string;
  mission: string;
  toolHint: string;
}

export const SEVEN_DAY_PLAN: StarterDay[] = [
  {
    day: 1,
    title: 'Break the Fear Barrier',
    time: '10 Mins',
    mission: 'Open ChatGPT or Gemini Free and ask it to explain your toughest work or study task in simple Tamil/English.',
    toolHint: 'ChatGPT / Gemini',
  },
  {
    day: 2,
    title: 'Master the 4-Part Prompt Formula',
    time: '20 Mins',
    mission: 'Practice Role + Context + Task + Format on one real email, resume bullet, or assignment.',
    toolHint: 'OpenAI Academy Free Course',
  },
  {
    day: 3,
    title: 'Turn PDFs into Instant Revision',
    time: '20 Mins',
    mission: 'Upload one college chapter or office policy PDF into NotebookLM and generate a 5-point summary.',
    toolHint: 'Google NotebookLM',
  },
  {
    day: 4,
    title: 'Ship a Visual Deliverable',
    time: '30 Mins',
    mission: 'Create one clean poster in Canva Free or one 6-slide presentation in Gamma App.',
    toolHint: 'Canva Free / Gamma',
  },
  {
    day: 5,
    title: 'Fact-Check Like a Pro',
    time: '15 Mins',
    mission: 'Use Perplexity AI to research salary trends or business competitors and verify 3 source citations.',
    toolHint: 'Perplexity AI',
  },
  {
    day: 6,
    title: 'Build Your First 3-Tool Recipe',
    time: '30 Mins',
    mission: 'Chain Research → Draft → Visual Export on one real project you can show a manager or customer.',
    toolHint: 'Roadmaps & Recipes Tab',
  },
  {
    day: 7,
    title: 'Join Live & Share Your Win',
    time: '45 Mins',
    mission: 'Attend the Sunday Free Live Zoom Meet or post your 7-day result on the Open Conversation Board.',
    toolHint: 'Live Zoom & Open Board',
  },
];

export interface JobRoleProfile {
  id: string;
  label: string;
  summary: string;
  recommendedCourseIds: string[];
  recommendedToolIds: string[];
  superpowerAdvice: string[];
  tasks: {
    id: string;
    label: string;
    automationWeight: number; // higher = more automatable routine
  }[];
}

export const JOB_SAFETY_ROLES: JobRoleProfile[] = [
  {
    id: 'student',
    label: 'College Student / Fresher',
    summary: 'Students who only memorize theory face tougher hiring—students who ship real AI-assisted portfolios stand out 3x faster.',
    recommendedCourseIds: ['course-094', 'course-095', 'course-038'],
    recommendedToolIds: ['tool-002', 'tool-144', 'tool-101'],
    superpowerAdvice: [
      'Convert every semester subject into a visual case study or working mini-project.',
      'Use NotebookLM to revise faster, then spend saved hours on mock interviews & communication.',
      'Earn at least 2 free official vendor badges (Google / IBM / Microsoft) to show initiative.',
    ],
    tasks: [
      { id: 'st-1', label: 'Copy-pasting notes & making manual seminar PPTs', automationWeight: 22 },
      { id: 'st-2', label: 'Memorizing textbook definitions without building projects', automationWeight: 24 },
      { id: 'st-3', label: 'Writing generic cover letters & same resume for every job', automationWeight: 20 },
      { id: 'st-4', label: 'Manually formatting lab reports and bibliography tables', automationWeight: 18 },
      { id: 'st-5', label: 'Searching 20 tabs for basic coding/assignment doubts', automationWeight: 16 },
      { id: 'st-6', label: 'Leading live group discussions & presenting original ideas', automationWeight: 5 },
    ],
  },
  {
    id: 'admin',
    label: 'Admin / Data Entry',
    summary: 'Pure copy-paste data entry is highly exposed—upgrading into an AI-powered Operations Coordinator makes you indispensable.',
    recommendedCourseIds: ['course-074', 'course-006', 'course-009'],
    recommendedToolIds: ['tool-103', 'tool-102', 'tool-002'],
    superpowerAdvice: [
      'Learn Excel/Sheets AI formulas so you clean 1,000 rows in minutes instead of hours.',
      'Own SOP documentation and cross-team exception resolution—AI cannot chase vendors or handle office nuance.',
      'Become the go-to "AI Workflows Champion" in your department.',
    ],
    tasks: [
      { id: 'ad-1', label: 'Manually typing invoice or form data into Excel sheets', automationWeight: 26 },
      { id: 'ad-2', label: 'Writing repetitive reminder and scheduling emails daily', automationWeight: 22 },
      { id: 'ad-3', label: 'Compiling weekly copy-paste attendance or MIS summaries', automationWeight: 22 },
      { id: 'ad-4', label: 'Formatting Word documents and basic meeting minutes', automationWeight: 18 },
      { id: 'ad-5', label: 'Sorting and renaming files into shared folders', automationWeight: 14 },
      { id: 'ad-6', label: 'Negotiating with local vendors & resolving urgent escalations', automationWeight: 4 },
    ],
  },
  {
    id: 'logistics',
    label: 'Logistics / Operations',
    summary: 'Routine tracking updates are automating fast, while exception management, supplier coordination, and demand planning are growing.',
    recommendedCourseIds: ['course-064', 'course-017', 'course-069'],
    recommendedToolIds: ['tool-103', 'tool-079', 'tool-104'],
    superpowerAdvice: [
      'Automate daily dispatch status tables and delay alert drafts with Gemini + Sheets.',
      'Build skill in root-cause delay analysis and supplier SLA scorecards.',
      'Use IBM SkillsBuild AI Fundamentals & Cisco Data Analytics to bridge ground operations with data literacy.',
    ],
    tasks: [
      { id: 'lg-1', label: 'Manually updating shipment tracking statuses in spreadsheets', automationWeight: 24 },
      { id: 'lg-2', label: 'Drafting standard delay notifications to clients/drivers', automationWeight: 20 },
      { id: 'lg-3', label: 'Checking basic invoice vs. delivery challan mismatches', automationWeight: 22 },
      { id: 'lg-4', label: 'Preparing daily warehouse inward/outward stock summaries', automationWeight: 20 },
      { id: 'lg-5', label: 'Translating SOPs between English and Tamil for ground staff', automationWeight: 14 },
      { id: 'lg-6', label: 'Handling urgent port/fleet rerouting & live crisis decisions', automationWeight: 4 },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing / Content',
    summary: 'Generic captions and stock posts are now commodity—strategy, local cultural taste, and fast AI-assisted experimentation win big.',
    recommendedCourseIds: ['course-067', 'course-080', 'course-091'],
    recommendedToolIds: ['tool-101', 'tool-121', 'tool-104'],
    superpowerAdvice: [
      'Use AI to test 10 hooks and visual variations in the time it used to take for 1.',
      'Double down on local Tamil Nadu audience psychology, storytelling, and real customer proof.',
      'Combine Perplexity trend research with Canva Free to ship faster campaigns.',
    ],
    tasks: [
      { id: 'mk-1', label: 'Writing generic social media captions and hashtag lists', automationWeight: 25 },
      { id: 'mk-2', label: 'Resizing basic promotional banners across platforms', automationWeight: 20 },
      { id: 'mk-3', label: 'Summarizing competitor websites and ad copy manually', automationWeight: 20 },
      { id: 'mk-4', label: 'Drafting routine newsletter blasts and product descriptions', automationWeight: 22 },
      { id: 'mk-5', label: 'Pulling weekly engagement numbers into slide decks', automationWeight: 16 },
      { id: 'mk-6', label: 'Shooting authentic founder/customer stories & brand strategy', automationWeight: 4 },
    ],
  },
  {
    id: 'support',
    label: 'Customer Support',
    summary: 'Tier-1 FAQ replies are shifting to AI bots—empathetic troubleshooting, retention, and building AI knowledge bases are high-value roles.',
    recommendedCourseIds: ['course-077', 'course-078', 'course-011'],
    recommendedToolIds: ['tool-102', 'tool-009', 'tool-002'],
    superpowerAdvice: [
      'Turn recurring ticket solutions into clean help-center articles using Claude.',
      'Use bilingual Tamil + English AI phrasing to resolve tricky regional escalations warmly.',
      'Move from "ticket closer" to Customer Success & Feedback Analyst.',
    ],
    tasks: [
      { id: 'cs-1', label: 'Answering repeated order status, refund policy, or FAQ queries', automationWeight: 26 },
      { id: 'cs-2', label: 'Copy-pasting canned WhatsApp and email response templates', automationWeight: 24 },
      { id: 'cs-3', label: 'Tagging and categorizing support tickets manually', automationWeight: 20 },
      { id: 'cs-4', label: 'Summarizing long customer complaint threads for managers', automationWeight: 18 },
      { id: 'cs-5', label: 'Translating regional language messages into English logs', automationWeight: 16 },
      { id: 'cs-6', label: 'Calming frustrated VIP customers & saving churn accounts', automationWeight: 4 },
    ],
  },
  {
    id: 'accounts',
    label: 'Accounts & Billing',
    summary: 'Manual voucher entry is automating—financial review, GST compliance judgment, and cashflow advisory powered by AI tools command higher pay.',
    recommendedCourseIds: ['course-070', 'course-064', 'course-074'],
    recommendedToolIds: ['tool-103', 'tool-079', 'tool-002'],
    superpowerAdvice: [
      'Use Gemini to write error-free reconciliation and aging-bucket Excel formulas.',
      'Load GST/compliance circulars into NotebookLM for instant cited clause checks.',
      'Focus on cashflow forecasting and management insights rather than raw data typing.',
    ],
    tasks: [
      { id: 'ac-1', label: 'Manually keying bill numbers and totals into spreadsheets', automationWeight: 25 },
      { id: 'ac-2', label: 'Sending routine payment follow-up reminders to clients', automationWeight: 22 },
      { id: 'ac-3', label: 'Cross-checking basic expense receipts against policy limits', automationWeight: 20 },
      { id: 'ac-4', label: 'Preparing standard monthly P&L summary paragraphs', automationWeight: 18 },
      { id: 'ac-5', label: 'Searching PDFs for tax/compliance circular updates', automationWeight: 16 },
      { id: 'ac-6', label: 'Advising founders on working capital & audit negotiations', automationWeight: 4 },
    ],
  },
];

export interface RoleRoadmap {
  id: string;
  role: string;
  tagline: string;
  stages: {
    level: 'Beginner' | 'Intermediate' | 'Pro';
    goal: string;
    duration: string;
    deliverable: string;
    courseId: string;
    toolId: string;
  }[];
}

export const ROLE_ROADMAPS: RoleRoadmap[] = [
  {
    id: 'rm-marketing',
    role: 'Digital Marketing & Creator',
    tagline: 'From zero design skills to running full AI-powered campaigns',
    stages: [
      {
        level: 'Beginner',
        goal: 'Prompt hooks, ad copy & clean brand posters',
        duration: 'Week 1',
        deliverable: '5 Instagram Reels scripts + 3 Canva offer posters',
        courseId: 'course-091',
        toolId: 'tool-121',
      },
      {
        level: 'Intermediate',
        goal: 'Competitor research & monthly content calendars',
        duration: 'Week 2–3',
        deliverable: '30-day multi-channel campaign calendar with research citations',
        courseId: 'course-067',
        toolId: 'tool-104',
      },
      {
        level: 'Pro',
        goal: 'Client proposals, SEO strategy & local brand audits',
        duration: 'Week 4+',
        deliverable: '10-slide client pitch deck ready to close local retainers',
        courseId: 'course-080',
        toolId: 'tool-144',
      },
    ],
  },
  {
    id: 'rm-office',
    role: 'Office, Admin & Accounts Pro',
    tagline: 'Save 8+ hours weekly on spreadsheets, reports, and documentation',
    stages: [
      {
        level: 'Beginner',
        goal: 'Clean emails, meeting minutes & daily prompt templates',
        duration: 'Week 1',
        deliverable: 'Personal library of 10 reusable office prompts',
        courseId: 'course-006',
        toolId: 'tool-101',
      },
      {
        level: 'Intermediate',
        goal: 'Automated Excel formulas & policy PDF lookup',
        duration: 'Week 2–3',
        deliverable: 'Automated weekly MIS sheet + NotebookLM policy binder',
        courseId: 'course-074',
        toolId: 'tool-103',
      },
      {
        level: 'Pro',
        goal: 'Department SOP playbooks & executive review decks',
        duration: 'Week 4+',
        deliverable: 'Complete team onboarding SOP + monthly leadership deck',
        courseId: 'course-070',
        toolId: 'tool-102',
      },
    ],
  },
  {
    id: 'rm-coding',
    role: 'Tech Fresher & Developer',
    tagline: 'Ship real portfolio projects faster without blind copy-paste',
    stages: [
      {
        level: 'Beginner',
        goal: 'Master AI Python & build real prototypes fast',
        duration: 'Week 1',
        deliverable: 'Interactive study notes + first Python AI scripts',
        courseId: 'course-038',
        toolId: 'tool-002',
      },
      {
        level: 'Intermediate',
        goal: 'Agentic coding, Claude API, MCP & clean Git commits',
        duration: 'Week 2–3',
        deliverable: '1 deployed full-stack mini-project with unit tests',
        courseId: 'course-023',
        toolId: 'tool-102',
      },
      {
        level: 'Pro',
        goal: 'Build Agentic RAG systems & production AI agents',
        duration: 'Week 4+',
        deliverable: 'Recruiter-ready GitHub AI agent portfolio + showcase deck',
        courseId: 'course-047',
        toolId: 'tool-017',
      },
    ],
  },
  {
    id: 'rm-business',
    role: 'Small Business & Solo Founder',
    tagline: 'Launch and market a Tamil Nadu local business on ₹0 software spend',
    stages: [
      {
        level: 'Beginner',
        goal: 'Validate local demand & competitor pricing in 1 hour',
        duration: 'Day 1–3',
        deliverable: '1-page competitor & customer pain-point scorecard',
        courseId: 'course-069',
        toolId: 'tool-104',
      },
      {
        level: 'Intermediate',
        goal: 'Bilingual Tamil/English WhatsApp catalog & promo flyers',
        duration: 'Week 2',
        deliverable: 'Ready-to-share WhatsApp catalog + 5 festival posters',
        courseId: 'course-072',
        toolId: 'tool-009',
      },
      {
        level: 'Pro',
        goal: 'Automated customer replies, sales outreach & cashflow tracker',
        duration: 'Week 3–4',
        deliverable: 'Repeatable sales + operations system running in 30 mins/day',
        courseId: 'course-068',
        toolId: 'tool-148',
      },
    ],
  },
];

export interface WorkflowRecipe {
  id: string;
  title: string;
  outcome: string;
  totalTime: string;
  audience: string;
  steps: {
    stepNumber: number;
    toolName: string;
    action: string;
  }[];
}

export const WORKFLOW_RECIPES: WorkflowRecipe[] = [
  {
    id: 'rec-1',
    title: 'Zero-Budget Viral Reel Factory',
    outcome: 'Publish a sharp 45-sec educational or shop promo Reel',
    totalTime: '25 Mins',
    audience: 'Creators & Small Shops',
    steps: [
      { stepNumber: 1, toolName: 'Perplexity AI', action: 'Find 3 trending customer questions in your niche this week.' },
      { stepNumber: 2, toolName: 'ChatGPT Free', action: 'Turn the top question into a punchy 45-sec Tanglish hook + script.' },
      { stepNumber: 3, toolName: 'Canva Free', action: 'Create bold Neo-Brutalist cover art & visual cue cards for the video.' },
    ],
  },
  {
    id: 'rec-2',
    title: '15-Minute College Seminar & Viva Kit',
    outcome: 'Clean 10-slide PPT + high-probability viva Q&A prep',
    totalTime: '15 Mins',
    audience: 'College Students',
    steps: [
      { stepNumber: 1, toolName: 'Google NotebookLM', action: 'Upload textbook PDF & extract exact 8-slide bullet structure.' },
      { stepNumber: 2, toolName: 'Gamma App', action: 'Generate formatted slides and export directly to PowerPoint/PDF.' },
      { stepNumber: 3, toolName: 'Claude Free', action: 'Simulate a 5-question professor viva to lock in your confidence.' },
    ],
  },
  {
    id: 'rec-3',
    title: 'Monday MIS & Manager Update Automator',
    outcome: 'Clean Excel numbers + crisp executive email in 10 mins',
    totalTime: '10 Mins',
    audience: 'Office & Logistics Staff',
    steps: [
      { stepNumber: 1, toolName: 'Google Gemini', action: 'Generate clean XLOOKUP / SUMIFS formulas for raw weekly data.' },
      { stepNumber: 2, toolName: 'Claude Free', action: 'Convert key table highlights into a crisp 4-bullet manager summary.' },
      { stepNumber: 3, toolName: 'Gamma App', action: 'Auto-build a 4-slide visual snapshot for the Monday team standup.' },
    ],
  },
  {
    id: 'rec-4',
    title: 'Small Shop WhatsApp Marketing Engine',
    outcome: 'Bilingual Tamil + English offer broadcast & customer replies',
    totalTime: '20 Mins',
    audience: 'TN Small Business Owners',
    steps: [
      { stepNumber: 1, toolName: 'Bhashini Voice AI', action: 'Speak your new product & price details naturally in Tamil.' },
      { stepNumber: 2, toolName: 'ChatGPT Free', action: 'Format into clean Tamil + English WhatsApp catalog & FAQ replies.' },
      { stepNumber: 3, toolName: 'Canva Free', action: 'Export a crisp vertical WhatsApp Status poster with your contact.' },
    ],
  },
];

export interface SuccessStory {
  id: string;
  name: string;
  roleAndCity: string;
  before: string;
  change: string;
  outcome: string;
  toolsUsed: string;
}

export const TN_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'ss-1',
    name: 'Karthikeyan V.',
    roleAndCity: 'Dispatch Executive • Sriperumbudur, Chennai',
    before: 'Spent 2.5 hours daily fixing broken Excel VLOOKUP sheets and typing delay emails.',
    change: 'Completed the 12-min Microsoft AI Productivity module and adopted Gemini formula prompts.',
    outcome: 'Cut daily reporting time to 30 minutes and earned a Senior Operations Coordinator promotion in 4 months.',
    toolsUsed: 'Google Gemini + Microsoft Learn',
  },
  {
    id: 'ss-2',
    name: 'Nandhini Selvam',
    roleAndCity: 'Handmade Boutique Founder • Madurai',
    before: 'Hesitated to market online due to English writing anxiety and ₹12,000/month agency quotes.',
    change: 'Used Bhashini Tamil voice prompts + Canva Free posters to launch weekly WhatsApp catalogs.',
    outcome: 'Grew repeat local & Chennai orders by 2.4x within 60 days on zero software budget.',
    toolsUsed: 'Bhashini + ChatGPT Free + Canva',
  },
  {
    id: 'ss-3',
    name: 'Deepak Rajendran',
    roleAndCity: 'Final-Year B.Sc CS Student • Coimbatore',
    before: 'Struggled to clear technical screening rounds and felt overwhelmed by paid AI bootcamp ads.',
    change: 'Finished Anthropic’s free Claude coding track and built 2 documented GitHub portfolio apps.',
    outcome: 'Landed a ₹5.2 LPA junior developer offer during off-campus hiring without paying for a single course.',
    toolsUsed: 'Anthropic Academy + Claude Free + Perplexity',
  },
];
