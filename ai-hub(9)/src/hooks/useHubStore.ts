import { useState, useEffect, useCallback } from 'react';
import {
  HubState,
  Course,
  AITool,
  YouTubeVideo,
  ZoomConfig,
  SponsorConfig,
  HiringListing,
  CommunityPost,
  InquiryRecord,
} from '../types/hub';
import { INITIAL_HUB_STATE } from '../data/seedData';

const STORAGE_KEY = 'ai_hub_state_v4';
const LEGACY_V3_KEY = 'ai_hub_state_v3';
const LEGACY_V2_KEY = 'ai_hub_state_v2';
const LEGACY_V1_KEY = 'ai_hub_state_v1';

function loadInitialState(): HubState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyRaw =
        window.localStorage.getItem(LEGACY_V3_KEY) ||
        window.localStorage.getItem(LEGACY_V2_KEY) ||
        window.localStorage.getItem(LEGACY_V1_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw) as Partial<HubState>;
        return {
          ...INITIAL_HUB_STATE,
          courses:
            Array.isArray(legacy.courses) && legacy.courses.length >= 50
              ? legacy.courses
              : INITIAL_HUB_STATE.courses,
          tools:
            Array.isArray(legacy.tools) && legacy.tools.length >= 100
              ? legacy.tools
              : INITIAL_HUB_STATE.tools,
          videos:
            Array.isArray(legacy.videos) && legacy.videos.length > 0
              ? legacy.videos
              : INITIAL_HUB_STATE.videos,
          zoomConfig: legacy.zoomConfig
            ? { ...INITIAL_HUB_STATE.zoomConfig, ...legacy.zoomConfig }
            : INITIAL_HUB_STATE.zoomConfig,
          sponsorConfig: legacy.sponsorConfig
            ? { ...INITIAL_HUB_STATE.sponsorConfig, ...legacy.sponsorConfig }
            : INITIAL_HUB_STATE.sponsorConfig,
          listings: Array.isArray(legacy.listings) ? legacy.listings : INITIAL_HUB_STATE.listings,
          posts:
            Array.isArray(legacy.posts) && legacy.posts.length > 0
              ? legacy.posts
              : INITIAL_HUB_STATE.posts,
          completedDays: Array.isArray(legacy.completedDays)
            ? legacy.completedDays
            : INITIAL_HUB_STATE.completedDays,
          inquiries: Array.isArray(legacy.inquiries) ? legacy.inquiries : [],
        };
      }
      return INITIAL_HUB_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<HubState>;
    return {
      courses: Array.isArray(parsed.courses) && parsed.courses.length > 0 ? parsed.courses : INITIAL_HUB_STATE.courses,
      tools: Array.isArray(parsed.tools) && parsed.tools.length > 0 ? parsed.tools : INITIAL_HUB_STATE.tools,
      videos: Array.isArray(parsed.videos) && parsed.videos.length > 0 ? parsed.videos : INITIAL_HUB_STATE.videos,
      zoomConfig: parsed.zoomConfig ? { ...INITIAL_HUB_STATE.zoomConfig, ...parsed.zoomConfig } : INITIAL_HUB_STATE.zoomConfig,
      sponsorConfig: parsed.sponsorConfig
        ? { ...INITIAL_HUB_STATE.sponsorConfig, ...parsed.sponsorConfig }
        : INITIAL_HUB_STATE.sponsorConfig,
      listings: Array.isArray(parsed.listings) ? parsed.listings : INITIAL_HUB_STATE.listings,
      posts: Array.isArray(parsed.posts) ? parsed.posts : INITIAL_HUB_STATE.posts,
      completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : INITIAL_HUB_STATE.completedDays,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return INITIAL_HUB_STATE;
  }
}

export function useHubStore() {
  const [state, setState] = useState<HubState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  // Courses CRUD
  const addCourse = useCallback((course: Omit<Course, 'id'>) => {
    const newCourse: Course = { ...course, id: `course-${Date.now()}` };
    setState((prev) => ({ ...prev, courses: [newCourse, ...prev.courses] }));
  }, []);

  const updateCourse = useCallback((course: Course) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === course.id ? course : c)),
    }));
  }, []);

  const deleteCourse = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== id),
    }));
  }, []);

  // Tools CRUD
  const addTool = useCallback((tool: Omit<AITool, 'id'>) => {
    const newTool: AITool = { ...tool, id: `tool-${Date.now()}` };
    setState((prev) => ({ ...prev, tools: [newTool, ...prev.tools] }));
  }, []);

  const updateTool = useCallback((tool: AITool) => {
    setState((prev) => ({
      ...prev,
      tools: prev.tools.map((t) => (t.id === tool.id ? tool : t)),
    }));
  }, []);

  const deleteTool = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tools: prev.tools.filter((t) => t.id !== id),
    }));
  }, []);

  // YouTube Videos CRUD
  const addVideo = useCallback((video: Omit<YouTubeVideo, 'id'>) => {
    const newVideo: YouTubeVideo = { ...video, id: `yt-${Date.now()}` };
    setState((prev) => ({ ...prev, videos: [newVideo, ...prev.videos] }));
  }, []);

  const updateVideo = useCallback((video: YouTubeVideo) => {
    setState((prev) => ({
      ...prev,
      videos: prev.videos.map((v) => (v.id === video.id ? video : v)),
    }));
  }, []);

  const deleteVideo = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      videos: prev.videos.filter((v) => v.id !== id),
    }));
  }, []);

  // Zoom Config
  const updateZoomConfig = useCallback((zoomConfig: ZoomConfig) => {
    setState((prev) => ({ ...prev, zoomConfig }));
  }, []);

  // Sponsor Config
  const updateSponsorConfig = useCallback((sponsorConfig: SponsorConfig) => {
    setState((prev) => ({ ...prev, sponsorConfig }));
  }, []);

  // Listings CRUD
  const addListing = useCallback((listing: Omit<HiringListing, 'id'>) => {
    const newListing: HiringListing = { ...listing, id: `list-${Date.now()}` };
    setState((prev) => ({ ...prev, listings: [newListing, ...prev.listings] }));
  }, []);

  const updateListing = useCallback((listing: HiringListing) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((l) => (l.id === listing.id ? listing : l)),
    }));
  }, []);

  const deleteListing = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.filter((l) => l.id !== id),
    }));
  }, []);

  const togglePinListing = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((l) =>
        l.id === id
          ? { ...l, pinned: !l.pinned, sponsoredLabel: !l.pinned ? l.sponsoredLabel || 'Pinned Partner' : undefined }
          : l
      ),
    }));
  }, []);

  // Community Posts CRUD
  const addPost = useCallback((post: Omit<CommunityPost, 'id' | 'createdAt' | 'pinned' | 'helpfulCount'>) => {
    const newPost: CommunityPost = {
      ...post,
      id: `post-${Date.now()}`,
      createdAt: 'Just now',
      pinned: false,
      helpfulCount: 1,
    };
    setState((prev) => ({ ...prev, posts: [newPost, ...prev.posts] }));
  }, []);

  const togglePinPost = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p)),
    }));
  }, []);

  const deletePost = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== id),
    }));
  }, []);

  const upvotePost = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === id ? { ...p, helpfulCount: p.helpfulCount + 1 } : p)),
    }));
  }, []);

  // 7-Day Plan Toggle
  const toggleDayComplete = useCallback((day: number) => {
    setState((prev) => {
      const exists = prev.completedDays.includes(day);
      return {
        ...prev,
        completedDays: exists
          ? prev.completedDays.filter((d) => d !== day)
          : [...prev.completedDays, day].sort((a, b) => a - b),
      };
    });
  }, []);

  // Inquiries
  const addInquiry = useCallback((inquiry: Omit<InquiryRecord, 'id' | 'createdAt'>) => {
    const record: InquiryRecord = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    };
    setState((prev) => ({ ...prev, inquiries: [record, ...prev.inquiries] }));
  }, []);

  // Reset Demo Data
  const resetDemoData = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_HUB_STATE);
  }, []);

  return {
    state,
    addCourse,
    updateCourse,
    deleteCourse,
    addTool,
    updateTool,
    deleteTool,
    addVideo,
    updateVideo,
    deleteVideo,
    updateZoomConfig,
    updateSponsorConfig,
    addListing,
    updateListing,
    deleteListing,
    togglePinListing,
    addPost,
    togglePinPost,
    deletePost,
    upvotePost,
    toggleDayComplete,
    addInquiry,
    resetDemoData,
  };
}
