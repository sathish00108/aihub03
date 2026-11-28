export type CourseProvider =
  | 'Google'
  | 'OpenAI'
  | 'Anthropic'
  | 'Microsoft'
  | 'IBM'
  | 'AWS'
  | 'DeepLearning.AI'
  | 'University of Helsinki'
  | 'Hugging Face'
  | 'Kaggle'
  | 'Kaggle & Google'
  | 'Cisco'
  | 'HubSpot Academy'
  | 'HP LIFE'
  | 'Salesforce Trailhead'
  | 'Semrush Academy'
  | 'Canva'
  | 'IBM & Adobe';

export type CourseSector =
  | 'General AI & Prompting'
  | 'Coding & AI Agents'
  | 'Data Science & ML'
  | 'Business & Marketing'
  | 'Cloud & Infrastructure'
  | 'Design & Creative AI'
  | 'Education & Students'
  | 'Healthcare & Specialized';

export type PocketTime = '10 Mins' | '30 Mins' | '1 Hour' | 'Weekend';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'All Levels';

export interface Course {
  id: string;
  catalogNumber?: number;
  title: string;
  provider: CourseProvider;
  sector: CourseSector;
  pocketTime: PocketTime;
  duration: string;
  level: CourseLevel;
  summary: string;
  officialUrl: string;
  thumbnailUrl?: string;
  skills: string[];
  beginnerScore: number; // 1 to 10
  bestFor: string;
}

export type ToolCategory =
  | 'General AI & Research'
  | 'Coding & Developer AI'
  | 'Data Science & ML'
  | 'Design & Visual AI'
  | 'Video, Audio & Voice AI'
  | 'Business, Productivity & Edu'
  | 'Cloud, Security & Specialized';

export type ToolPricingModel = 'Free & Open-Source' | 'Freemium';

export type FreeTierTag = 'Completely Free' | 'Daily Free Credits' | 'No Card Needed';

export interface PromptItem {
  title: string;
  prompt: string;
}

export interface AITool {
  id: string;
  catalogNumber?: number;
  name: string;
  description: string;
  category: ToolCategory;
  pricingModel: ToolPricingModel;
  freeTierTag: FreeTierTag;
  realityCheck: string;
  toolUrl: string;
  thumbnailUrl?: string;
  prompts: [PromptItem, PromptItem, PromptItem];
  beginnerScore: number; // 1 to 10
  bestFor: string;
  freeLimitSummary: string;
}

export interface ZoomConfig {
  topic: string;
  subtitle: string;
  dateLabel: string;
  timeIST: string;
  targetIso: string;
  joinUrl: string;
  status: 'Live Now' | 'Upcoming';
  hostName: string;
  agenda: string[];
}

export interface SponsorConfig {
  enabled: boolean;
  badgeText: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
  thumbnailUrl?: string;
}

export type ListingType = 'Hiring' | 'Free Workshop' | 'Internship';

export interface HiringListing {
  id: string;
  title: string;
  organization: string;
  location: string;
  type: ListingType;
  dateOrSalary: string;
  applyUrl: string;
  pinned: boolean;
  sponsoredLabel?: string;
}

export type CommunityTopic =
  | 'AI Doubts'
  | 'Job & Layoff Prep'
  | 'Small Business AI'
  | 'Tool Recommendations';

export interface CommunityPost {
  id: string;
  authorName: string;
  authorTag?: string;
  topic: CommunityTopic;
  message: string;
  createdAt: string;
  pinned: boolean;
  helpfulCount: number;
}

export interface InquiryRecord {
  id: string;
  kind: 'partner' | 'custom_setup';
  name: string;
  contact: string;
  orgOrRole: string;
  notes: string;
  createdAt: string;
}

export type VideoCategory =
  | 'AI Coding & Tools'
  | 'AI News & Updates'
  | 'Tutorials & Guides'
  | 'Career & Productivity'
  | 'Tamil AI Deep-Dive';

export type VideoLanguage = 'Tamil' | 'English' | 'Tamil + English';

export interface YouTubeVideo {
  id: string;
  title: string;
  channelName: string;
  channelUrl?: string;
  youtubeUrl: string;
  videoId: string;
  category: VideoCategory;
  language: VideoLanguage;
  summary: string;
  keyTakeaways: string[];
  isNew?: boolean;
}

export interface HubState {
  courses: Course[];
  tools: AITool[];
  videos: YouTubeVideo[];
  zoomConfig: ZoomConfig;
  sponsorConfig: SponsorConfig;
  listings: HiringListing[];
  posts: CommunityPost[];
  completedDays: number[];
  inquiries: InquiryRecord[];
}

export type ActiveTab =
  | 'courses'
  | 'tools'
  | 'videos'
  | 'planner'
  | 'compare'
  | 'simulator'
  | 'roadmaps'
  | 'live'
  | 'community';
