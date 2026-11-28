import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Wrench,
  Video,
  Sparkles,
  MessageSquare,
  RotateCcw,
  Plus,
  Pencil,
  Trash2,
  Pin,
  Save,
  Inbox,
  CheckCircle2,
  PlayCircle,
  ShieldCheck,
  LogOut,
  UserPlus,
  Ban,
  Copy,
  Check,
  History,
} from 'lucide-react';
import {
  AITool,
  Course,
  CourseLevel,
  CourseProvider,
  CourseSector,
  FreeTierTag,
  HiringListing,
  HubState,
  ListingType,
  PocketTime,
  SponsorConfig,
  ToolCategory,
  ToolPricingModel,
  VideoCategory,
  VideoLanguage,
  YouTubeVideo,
  ZoomConfig,
} from '../types/hub';
import { NeoThumbnail } from './NeoThumbnail';
import { ALL_COURSE_PROVIDERS, COURSE_SECTORS_META } from '../data/coursesDirectory';
import { TOOL_SECTORS_META } from '../data/toolsDirectory';
import { extractYouTubeVideoId, getYouTubeThumbnailUrl } from '../utils/youtube';
import { useAdminAuth } from '../context/AdminAuthContext';

interface AdminDashboardProps {
  state: HubState;
  onAddCourse: (course: Omit<Course, 'id'>) => void;
  onUpdateCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;
  onAddTool: (tool: Omit<AITool, 'id'>) => void;
  onUpdateTool: (tool: AITool) => void;
  onDeleteTool: (id: string) => void;
  onAddVideo: (video: Omit<YouTubeVideo, 'id'>) => void;
  onUpdateVideo: (video: YouTubeVideo) => void;
  onDeleteVideo: (id: string) => void;
  onUpdateZoom: (zoom: ZoomConfig) => void;
  onUpdateSponsor: (sponsor: SponsorConfig) => void;
  onAddListing: (listing: Omit<HiringListing, 'id'>) => void;
  onUpdateListing: (listing: HiringListing) => void;
  onDeleteListing: (id: string) => void;
  onTogglePinListing: (id: string) => void;
  onTogglePinPost: (id: string) => void;
  onDeletePost: (id: string) => void;
  onResetDemoData: () => void;
  onSignedOut: () => void;
}

type AdminTab =
  | 'courses'
  | 'tools'
  | 'videos'
  | 'zoom'
  | 'monetization'
  | 'moderation'
  | 'inquiries'
  | 'security';

const EMPTY_COURSE: Omit<Course, 'id'> = {
  title: '',
  provider: 'OpenAI',
  sector: 'General AI & Prompting',
  pocketTime: '30 Mins',
  duration: '30 mins',
  level: 'Beginner',
  summary: '',
  officialUrl: 'https://academy.openai.com/',
  thumbnailUrl: '',
  skills: ['Prompting', 'AI Basics'],
  beginnerScore: 9,
  bestFor: 'Beginners looking for quick practical AI skills',
};

const EMPTY_TOOL: Omit<AITool, 'id'> = {
  name: '',
  category: 'General AI & Research',
  pricingModel: 'Free & Open-Source',
  freeTierTag: 'Completely Free',
  description: '',
  realityCheck: '',
  toolUrl: 'https://',
  thumbnailUrl: '',
  beginnerScore: 9,
  bestFor: 'Everyday AI productivity and workflows',
  freeLimitSummary: 'Free tier with generous daily usage',
  prompts: [
    { title: 'Prompt 1', prompt: '' },
    { title: 'Prompt 2', prompt: '' },
    { title: 'Prompt 3', prompt: '' },
  ],
};

const EMPTY_VIDEO: Omit<YouTubeVideo, 'id'> = {
  title: '',
  channelName: '',
  channelUrl: '',
  youtubeUrl: '',
  videoId: '',
  category: 'AI Coding & Tools',
  language: 'Tamil',
  summary: '',
  keyTakeaways: [],
  isNew: true,
};

const EMPTY_LISTING: Omit<HiringListing, 'id'> = {
  title: '',
  organization: '',
  location: 'Chennai',
  type: 'Hiring',
  dateOrSalary: '₹4.0 LPA',
  applyUrl: 'https://example.com',
  pinned: false,
  sponsoredLabel: 'Pinned Partner',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  state,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
  onAddTool,
  onUpdateTool,
  onDeleteTool,
  onAddVideo,
  onUpdateVideo,
  onDeleteVideo,
  onUpdateZoom,
  onUpdateSponsor,
  onAddListing,
  onUpdateListing,
  onDeleteListing,
  onTogglePinListing,
  onTogglePinPost,
  onDeletePost,
  onResetDemoData,
  onSignedOut,
}) => {
  const {
    user,
    isOwner,
    adminRole,
    adminProfile,
    adminTeam,
    auditLogs,
    authLoading,
    signOutAdmin,
    grantCoAdmin,
    toggleCoAdminStatus,
    deleteCoAdmin,
  } = useAdminAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('courses');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Co-Admin Security form state
  const [coAdminUid, setCoAdminUid] = useState('');
  const [coAdminName, setCoAdminName] = useState('');
  const [coAdminEmail, setCoAdminEmail] = useState('');
  const [securityError, setSecurityError] = useState('');
  const [securitySaving, setSecuritySaving] = useState(false);
  const [copiedOwnUid, setCopiedOwnUid] = useState(false);

  // Course form state
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseForm, setCourseForm] = useState<Omit<Course, 'id'>>(EMPTY_COURSE);
  const [adminCourseQuery, setAdminCourseQuery] = useState('');
  const [adminCourseSector, setAdminCourseSector] = useState<'All' | CourseSector>('All');

  // Tool form state
  const [editingToolId, setEditingToolId] = useState<string | null>(null);
  const [toolForm, setToolForm] = useState<Omit<AITool, 'id'>>(EMPTY_TOOL);
  const [adminToolQuery, setAdminToolQuery] = useState('');
  const [adminToolSector, setAdminToolSector] = useState<'All' | ToolCategory>('All');
  const [adminToolPricing, setAdminToolPricing] = useState<'All' | ToolPricingModel>('All');

  // YouTube Video form state
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoForm, setVideoForm] = useState<Omit<YouTubeVideo, 'id'>>(EMPTY_VIDEO);
  const [videoTakeawaysText, setVideoTakeawaysText] = useState('');
  const [videoUrlError, setVideoUrlError] = useState('');

  // Zoom form state
  const [zoomForm, setZoomForm] = useState<ZoomConfig>(state.zoomConfig);
  const [agendaText, setAgendaText] = useState(state.zoomConfig.agenda.join('\n'));

  // Sponsor form state
  const [sponsorForm, setSponsorForm] = useState<SponsorConfig>(state.sponsorConfig);

  useEffect(() => {
    setZoomForm(state.zoomConfig);
    setAgendaText(state.zoomConfig.agenda.join('\n'));
  }, [state.zoomConfig]);

  useEffect(() => {
    setSponsorForm(state.sponsorConfig);
  }, [state.sponsorConfig]);

  // Listing form state
  const [editingListingId, setEditingListingId] = useState<string | null>(null);
  const [listingForm, setListingForm] = useState<Omit<HiringListing, 'id'>>(EMPTY_LISTING);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((curr) => (curr === msg ? null : curr)), 2400);
  };

  // Courses handlers
  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseForm.title.trim() || !courseForm.officialUrl.trim()) return;
    if (editingCourseId) {
      onUpdateCourse({ ...courseForm, id: editingCourseId });
      showToast('Course updated & live in Public Hub!');
    } else {
      onAddCourse(courseForm);
      showToast('New free official course published!');
    }
    setEditingCourseId(null);
    setCourseForm(EMPTY_COURSE);
  };

  const startEditCourse = (c: Course) => {
    setEditingCourseId(c.id);
    const { id: _id, ...rest } = c;
    setCourseForm(rest);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tools handlers
  const handleSaveTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toolForm.name.trim() || !toolForm.toolUrl.trim()) return;
    if (editingToolId) {
      onUpdateTool({ ...toolForm, id: editingToolId });
      showToast('AI Tool & Prompt Vault updated!');
    } else {
      onAddTool(toolForm);
      showToast('New free AI Tool published!');
    }
    setEditingToolId(null);
    setToolForm(EMPTY_TOOL);
  };

  const startEditTool = (t: AITool) => {
    setEditingToolId(t.id);
    const { id: _id, ...rest } = t;
    setToolForm({
      ...rest,
      description: rest.description || rest.bestFor || '',
      pricingModel: rest.pricingModel || 'Free & Open-Source',
      prompts: [
        { ...rest.prompts[0] },
        { ...rest.prompts[1] },
        { ...rest.prompts[2] },
      ],
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateToolPrompt = (index: 0 | 1 | 2, field: 'title' | 'prompt', value: string) => {
    setToolForm((prev) => {
      const nextPrompts: [AITool['prompts'][0], AITool['prompts'][1], AITool['prompts'][2]] = [
        { ...prev.prompts[0] },
        { ...prev.prompts[1] },
        { ...prev.prompts[2] },
      ];
      nextPrompts[index][field] = value;
      return { ...prev, prompts: nextPrompts };
    });
  };

  // YouTube Videos handlers
  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedId = extractYouTubeVideoId(videoForm.youtubeUrl);
    if (!parsedId) {
      setVideoUrlError('Please paste a valid YouTube link (youtu.be/... or youtube.com/watch?v=...).');
      return;
    }
    if (!videoForm.title.trim()) return;
    setVideoUrlError('');
    const takeaways = videoTakeawaysText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const payload: Omit<YouTubeVideo, 'id'> = {
      ...videoForm,
      videoId: parsedId,
      channelName: videoForm.channelName.trim() || 'AI Hub Curated Creator',
      keyTakeaways: takeaways,
    };
    if (editingVideoId) {
      onUpdateVideo({ ...payload, id: editingVideoId });
      showToast('Free YouTube Video session updated!');
    } else {
      onAddVideo(payload);
      showToast('New Free YouTube Video session published!');
    }
    setEditingVideoId(null);
    setVideoForm(EMPTY_VIDEO);
    setVideoTakeawaysText('');
  };

  const startEditVideo = (v: YouTubeVideo) => {
    setEditingVideoId(v.id);
    const { id: _id, ...rest } = v;
    setVideoForm(rest);
    setVideoTakeawaysText(v.keyTakeaways.join('\n'));
    setVideoUrlError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Zoom save
  const handleSaveZoom = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedAgenda = agendaText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onUpdateZoom({ ...zoomForm, agenda: cleanedAgenda });
    showToast('Free Live Zoom Meet details updated!');
  };

  // Sponsor save
  const handleSaveSponsor = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSponsor(sponsorForm);
    showToast('Sponsored Spotlight Card updated!');
  };

  // Listing save
  const handleSaveListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listingForm.title.trim() || !listingForm.organization.trim()) return;
    if (editingListingId) {
      onUpdateListing({ ...listingForm, id: editingListingId });
      showToast('Hiring / Workshop listing updated!');
    } else {
      onAddListing(listingForm);
      showToast('New listing published to TN Board!');
    }
    setEditingListingId(null);
    setListingForm(EMPTY_LISTING);
  };

  const startEditListing = (l: HiringListing) => {
    setEditingListingId(l.id);
    const { id: _id, ...rest } = l;
    setListingForm(rest);
  };

  const handleConfirmReset = () => {
    onResetDemoData();
    setConfirmReset(false);
    setEditingCourseId(null);
    setCourseForm(EMPTY_COURSE);
    setEditingToolId(null);
    setToolForm(EMPTY_TOOL);
    setEditingVideoId(null);
    setVideoForm(EMPTY_VIDEO);
    setVideoTakeawaysText('');
    setEditingListingId(null);
    setListingForm(EMPTY_LISTING);
    showToast('Demo data restored to defaults!');
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    onSignedOut();
  };

  const handleGrantCoAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError('');
    setSecuritySaving(true);
    try {
      await grantCoAdmin({
        uid: coAdminUid,
        email: coAdminEmail,
        displayName: coAdminName,
      });
      setCoAdminUid('');
      setCoAdminName('');
      setCoAdminEmail('');
      showToast('Co-Admin authorized & logged in security audit trail!');
    } catch (err) {
      setSecurityError(err instanceof Error ? err.message : 'Unable to authorize Co-Admin.');
    } finally {
      setSecuritySaving(false);
    }
  };

  const handleCopyOwnUid = async (uid: string) => {
    try {
      await navigator.clipboard.writeText(uid);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = uid;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedOwnUid(true);
    window.setTimeout(() => setCopiedOwnUid(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Header & Authenticated Admin Session Bar */}
      <div className="neo-card-lg bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 bg-[#34D399] border-2 border-black px-2 py-0.5 text-[11px] font-extrabold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified {adminRole === 'owner' ? 'Platform Owner' : 'Co-Admin'}
              </span>
              {user?.email && (
                <span className="font-mono text-xs font-bold bg-[#FFFDF9] border border-black px-2 py-0.5">
                  {user.email}
                </span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-black">
              AI Hub — Owner Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm font-medium text-neutral-700 mt-0.5">
              Authenticated via Firebase Google Auth with RBAC &amp; live security audit logging.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="neo-btn-sm bg-[#FFE4E6] text-black px-3.5 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Demo Data</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-[#FFE4E6] border-2 border-black px-3 py-1.5">
                <span className="text-xs font-extrabold">Reset all data?</span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="bg-[#E11D48] text-white border border-black px-2.5 py-1 text-xs font-extrabold cursor-pointer"
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="bg-white border border-black px-2.5 py-1 text-xs font-extrabold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleSignOut()}
              disabled={authLoading}
              className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-4 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Save Toast */}
      {toastMsg && (
        <div className="bg-[#34D399] border-2 border-black px-4 py-3 shadow-[4px_4px_0px_0px_#000000] flex items-center gap-2 text-sm font-extrabold text-black">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'courses', label: `Courses (${state.courses.length})`, icon: BookOpen },
            { id: 'tools', label: `AI Tools (${state.tools.length})`, icon: Wrench },
            { id: 'videos', label: `YouTube (${state.videos.length})`, icon: PlayCircle },
            { id: 'zoom', label: 'Live Zoom Meet', icon: Video },
            { id: 'monetization', label: 'Sponsor & Listings', icon: Sparkles },
            { id: 'moderation', label: `Open Board (${state.posts.length})`, icon: MessageSquare },
            { id: 'inquiries', label: `Inquiries (${state.inquiries.length})`, icon: Inbox },
            { id: 'security', label: `Access & Security (${adminTeam.length})`, icon: ShieldCheck },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-extrabold border-2 border-black inline-flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#FACC15] text-black shadow-[3px_3px_0px_0px_#000000]'
                  : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: COURSES CRUD */}
      {activeTab === 'courses' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleSaveCourse} className="lg:col-span-5 neo-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">
                {editingCourseId ? 'Edit Official Course' : 'Add Official Free Course'}
              </h2>
              {editingCourseId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCourseId(null);
                    setCourseForm(EMPTY_COURSE);
                  }}
                  className="text-xs font-extrabold underline text-[#E11D48] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {/* Live Thumbnail Preview */}
            <div className="border-2 border-black overflow-hidden">
              <NeoThumbnail
                title={courseForm.title || 'Course Title Preview'}
                badgeLeft={courseForm.provider}
                badgeRight="100% FREE"
                variantKey={courseForm.provider}
                imageUrl={courseForm.thumbnailUrl}
                aspect="compact"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Course Title *</label>
              <input
                type="text"
                required
                value={courseForm.title}
                onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                placeholder="e.g., Google Gemini for Office Productivity"
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Official Provider</label>
                <select
                  value={courseForm.provider}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, provider: e.target.value as CourseProvider })
                  }
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                >
                  {ALL_COURSE_PROVIDERS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Sector</label>
                <select
                  value={courseForm.sector}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, sector: e.target.value as CourseSector })
                  }
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                >
                  {COURSE_SECTORS_META.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.indexLabel}. {s.id}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Pocket-Time</label>
                <select
                  value={courseForm.pocketTime}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, pocketTime: e.target.value as PocketTime })
                  }
                  className="neo-input w-full px-2 py-2 text-xs font-bold"
                >
                  {(['10 Mins', '30 Mins', '1 Hour', 'Weekend'] as PocketTime[]).map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Level</label>
                <select
                  value={courseForm.level}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, level: e.target.value as CourseLevel })
                  }
                  className="neo-input w-full px-2 py-2 text-xs font-bold"
                >
                  {(['Beginner', 'Intermediate', 'All Levels'] as CourseLevel[]).map((lv) => (
                    <option key={lv} value={lv}>
                      {lv}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Duration</label>
                <input
                  type="text"
                  value={courseForm.duration}
                  onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })}
                  placeholder="45 mins"
                  className="neo-input w-full px-2.5 py-2 text-xs font-bold"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">TL;DR Summary *</label>
              <textarea
                rows={3}
                required
                value={courseForm.summary}
                onChange={(e) => setCourseForm({ ...courseForm, summary: e.target.value })}
                placeholder="Crisp summary of what learners get..."
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Official Course URL *</label>
              <input
                type="url"
                required
                value={courseForm.officialUrl}
                onChange={(e) => setCourseForm({ ...courseForm, officialUrl: e.target.value })}
                placeholder="https://academy.openai.com/"
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">
                Custom Thumbnail URL (Optional — auto-generates branded cover if blank)
              </label>
              <input
                type="text"
                value={courseForm.thumbnailUrl || ''}
                onChange={(e) => setCourseForm({ ...courseForm, thumbnailUrl: e.target.value })}
                placeholder="https://... or leave blank for Neo-Brutalist cover"
                className="neo-input w-full px-3 py-2 text-xs font-semibold"
              />
            </div>

            <button
              type="submit"
              className="neo-btn w-full bg-[#E11D48] text-white py-2.5 px-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {editingCourseId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingCourseId ? 'Save Course Changes' : 'Publish Free Course'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <div className="neo-card p-3 grid sm:grid-cols-12 gap-2.5">
              <input
                type="text"
                value={adminCourseQuery}
                onChange={(e) => setAdminCourseQuery(e.target.value)}
                placeholder="Search 100 courses by title or provider..."
                className="sm:col-span-7 neo-input px-3 py-2 text-xs sm:text-sm font-semibold"
              />
              <select
                value={adminCourseSector}
                onChange={(e) => setAdminCourseSector(e.target.value as 'All' | CourseSector)}
                className="sm:col-span-5 neo-input px-2.5 py-2 text-xs font-bold"
              >
                <option value="All">All 8 Sectors ({state.courses.length})</option>
                {COURSE_SECTORS_META.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.indexLabel}. {sec.id}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3 max-h-[760px] overflow-y-auto pr-1">
              {state.courses
                .filter((c) => {
                  if (adminCourseSector !== 'All' && c.sector !== adminCourseSector) return false;
                  const q = adminCourseQuery.trim().toLowerCase();
                  if (
                    q &&
                    !c.title.toLowerCase().includes(q) &&
                    !c.provider.toLowerCase().includes(q) &&
                    !c.officialUrl.toLowerCase().includes(q)
                  ) {
                    return false;
                  }
                  return true;
                })
                .map((course) => (
                  <div
                    key={course.id}
                    className="neo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                        {course.catalogNumber && (
                          <span className="bg-black text-white px-1.5 py-0.5 font-mono">
                            #{String(course.catalogNumber).padStart(2, '0')}
                          </span>
                        )}
                        <span className="bg-[#FEF3C7] border border-black px-2 py-0.5">
                          {course.provider}
                        </span>
                        <span className="bg-[#E0F2FE] border border-black px-2 py-0.5">
                          {course.sector}
                        </span>
                        <span className="font-mono">{course.pocketTime}</span>
                      </div>
                      <h3 className="font-display text-base font-extrabold truncate">
                        {course.title}
                      </h3>
                      <p className="text-xs font-mono text-neutral-600 truncate">
                        {course.officialUrl}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditCourse(course)}
                        className="neo-btn-sm bg-white hover:bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteCourse(course.id);
                          showToast('Course deleted.');
                        }}
                        className="neo-btn-sm bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TOOLS CRUD */}
      {activeTab === 'tools' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleSaveTool} className="lg:col-span-5 neo-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">
                {editingToolId ? 'Edit AI Tool & Vault' : 'Add AI Tool & Prompt Vault'}
              </h2>
              {editingToolId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingToolId(null);
                    setToolForm(EMPTY_TOOL);
                  }}
                  className="text-xs font-extrabold underline text-[#E11D48] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="border-2 border-black overflow-hidden">
              <NeoThumbnail
                title={toolForm.name || 'AI Tool Preview'}
                badgeLeft={toolForm.category}
                badgeRight={toolForm.pricingModel === 'Freemium' ? 'FREEMIUM' : '100% FREE'}
                variantKey={toolForm.category}
                imageUrl={toolForm.thumbnailUrl}
                aspect="compact"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Tool Name *</label>
              <input
                type="text"
                required
                value={toolForm.name}
                onChange={(e) => setToolForm({ ...toolForm, name: e.target.value })}
                placeholder="e.g., DeepSeek Chat or NotebookLM"
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Sector / Category</label>
              <select
                value={toolForm.category}
                onChange={(e) =>
                  setToolForm({ ...toolForm, category: e.target.value as ToolCategory })
                }
                className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
              >
                {TOOL_SECTORS_META.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.indexLabel}. {s.id}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Pricing Model</label>
                <select
                  value={toolForm.pricingModel}
                  onChange={(e) =>
                    setToolForm({
                      ...toolForm,
                      pricingModel: e.target.value as ToolPricingModel,
                    })
                  }
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                >
                  <option value="Free & Open-Source">Free &amp; Open-Source</option>
                  <option value="Freemium">Freemium</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Free Tier Tag</label>
                <select
                  value={toolForm.freeTierTag}
                  onChange={(e) =>
                    setToolForm({ ...toolForm, freeTierTag: e.target.value as FreeTierTag })
                  }
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                >
                  {(
                    ['Completely Free', 'Daily Free Credits', 'No Card Needed'] as FreeTierTag[]
                  ).map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Description / Primary Use Case *</label>
              <textarea
                rows={2}
                required
                value={toolForm.description}
                onChange={(e) =>
                  setToolForm({
                    ...toolForm,
                    description: e.target.value,
                    bestFor: e.target.value,
                  })
                }
                placeholder="Clear description of what the AI tool does and its main use case..."
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">No-Hype Reality Check *</label>
              <textarea
                rows={2}
                required
                value={toolForm.realityCheck}
                onChange={(e) => setToolForm({ ...toolForm, realityCheck: e.target.value })}
                placeholder="Honest strengths and free-tier limits..."
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Official Tool URL *</label>
                <input
                  type="url"
                  required
                  value={toolForm.toolUrl}
                  onChange={(e) => setToolForm({ ...toolForm, toolUrl: e.target.value })}
                  className="neo-input w-full px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Thumbnail URL (Optional)</label>
                <input
                  type="text"
                  value={toolForm.thumbnailUrl || ''}
                  onChange={(e) => setToolForm({ ...toolForm, thumbnailUrl: e.target.value })}
                  placeholder="Optional image URL"
                  className="neo-input w-full px-3 py-2 text-xs font-semibold"
                />
              </div>
            </div>

            {/* 3 Copy-Paste Prompts */}
            <div className="space-y-2.5 pt-2 border-t-2 border-black">
              <span className="block text-xs font-extrabold">Prompt Vault (3 Copy-Paste Prompts)</span>
              {([0, 1, 2] as const).map((idx) => (
                <div key={idx} className="bg-[#FFFDF9] border-2 border-black p-2.5 space-y-1.5">
                  <input
                    type="text"
                    value={toolForm.prompts[idx].title}
                    onChange={(e) => updateToolPrompt(idx, 'title', e.target.value)}
                    placeholder={`Prompt ${idx + 1} Title`}
                    className="w-full bg-white border border-black px-2 py-1 text-xs font-extrabold"
                  />
                  <textarea
                    rows={2}
                    value={toolForm.prompts[idx].prompt}
                    onChange={(e) => updateToolPrompt(idx, 'prompt', e.target.value)}
                    placeholder={`Enter ready-to-copy prompt #${idx + 1}`}
                    className="w-full bg-white border border-black px-2 py-1 text-xs font-mono"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="neo-btn w-full bg-[#E11D48] text-white py-2.5 px-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {editingToolId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingToolId ? 'Save Tool Changes' : 'Publish AI Tool'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {/* Admin Tools Filter Bar */}
            <div className="neo-card p-3 grid sm:grid-cols-12 gap-2.5">
              <input
                type="text"
                value={adminToolQuery}
                onChange={(e) => setAdminToolQuery(e.target.value)}
                placeholder="Search 150 tools by name, description or URL..."
                className="sm:col-span-5 neo-input px-3 py-2 text-xs sm:text-sm font-semibold"
              />
              <select
                value={adminToolSector}
                onChange={(e) => setAdminToolSector(e.target.value as 'All' | ToolCategory)}
                className="sm:col-span-4 neo-input px-2.5 py-2 text-xs font-bold"
              >
                <option value="All">All 7 Sectors ({state.tools.length})</option>
                {TOOL_SECTORS_META.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.indexLabel}. {sec.id}
                  </option>
                ))}
              </select>
              <select
                value={adminToolPricing}
                onChange={(e) =>
                  setAdminToolPricing(e.target.value as 'All' | ToolPricingModel)
                }
                className="sm:col-span-3 neo-input px-2.5 py-2 text-xs font-bold"
              >
                <option value="All">All Models</option>
                <option value="Free & Open-Source">Free &amp; OSS</option>
                <option value="Freemium">Freemium</option>
              </select>
            </div>

            <div className="space-y-3 max-h-[760px] overflow-y-auto pr-1">
              {state.tools
                .filter((t) => {
                  if (adminToolSector !== 'All' && t.category !== adminToolSector) return false;
                  if (adminToolPricing !== 'All' && t.pricingModel !== adminToolPricing)
                    return false;
                  const q = adminToolQuery.trim().toLowerCase();
                  if (
                    q &&
                    !t.name.toLowerCase().includes(q) &&
                    !t.description.toLowerCase().includes(q) &&
                    !t.toolUrl.toLowerCase().includes(q)
                  ) {
                    return false;
                  }
                  return true;
                })
                .map((tool) => (
                  <div
                    key={tool.id}
                    className="neo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                        {tool.catalogNumber && (
                          <span className="bg-black text-white px-1.5 py-0.5 font-mono">
                            #{String(tool.catalogNumber).padStart(3, '0')}
                          </span>
                        )}
                        <span
                          className={`border border-black px-2 py-0.5 ${
                            tool.pricingModel === 'Freemium' ? 'bg-[#FACC15]' : 'bg-[#34D399]'
                          }`}
                        >
                          {tool.pricingModel}
                        </span>
                        <span className="bg-[#E0F2FE] border border-black px-2 py-0.5">
                          {tool.category}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-extrabold truncate">{tool.name}</h3>
                      <p className="text-xs font-medium text-neutral-700 line-clamp-1">
                        {tool.description}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-600 truncate">
                        {tool.toolUrl}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditTool(tool)}
                        className="neo-btn-sm bg-white hover:bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteTool(tool.id);
                          showToast('AI Tool deleted.');
                        }}
                        className="neo-btn-sm bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2B: YOUTUBE VIDEOS CRUD */}
      {activeTab === 'videos' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form onSubmit={handleSaveVideo} className="lg:col-span-5 neo-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold">
                {editingVideoId ? 'Edit YouTube Session' : 'Add Free YouTube Session'}
              </h2>
              {editingVideoId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingVideoId(null);
                    setVideoForm(EMPTY_VIDEO);
                    setVideoTakeawaysText('');
                    setVideoUrlError('');
                  }}
                  className="text-xs font-extrabold underline text-[#E11D48] cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {/* Live YouTube Thumbnail Preview */}
            {(() => {
              const previewId = extractYouTubeVideoId(videoForm.youtubeUrl);
              return previewId ? (
                <div className="border-2 border-black overflow-hidden bg-black aspect-video relative">
                  <img
                    src={getYouTubeThumbnailUrl(previewId)}
                    alt="YouTube preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-[#34D399] border border-black px-2 py-0.5 text-[10px] font-extrabold">
                    Video ID Detected: {previewId}
                  </span>
                </div>
              ) : (
                <div className="border-2 border-dashed border-black bg-[#FFFDF9] p-4 text-center text-xs font-bold text-neutral-600">
                  Paste any YouTube URL below to preview the thumbnail &amp; embed automatically.
                </div>
              );
            })()}

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">YouTube Video URL *</label>
              <input
                type="url"
                required
                value={videoForm.youtubeUrl}
                onChange={(e) => {
                  setVideoForm({ ...videoForm, youtubeUrl: e.target.value });
                  if (videoUrlError) setVideoUrlError('');
                }}
                placeholder="https://youtu.be/... or https://www.youtube.com/watch?v=..."
                className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-semibold"
              />
              {videoUrlError && (
                <p className="text-xs font-extrabold text-[#E11D48]">{videoUrlError}</p>
              )}
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Session Title *</label>
              <input
                type="text"
                required
                value={videoForm.title}
                onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                placeholder="e.g., Claude Code for ₹0 | Use This Method"
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Channel / Creator Name</label>
                <input
                  type="text"
                  value={videoForm.channelName}
                  onChange={(e) => setVideoForm({ ...videoForm, channelName: e.target.value })}
                  placeholder="e.g., AI with Thiru"
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-semibold"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Language</label>
                <select
                  value={videoForm.language}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, language: e.target.value as VideoLanguage })
                  }
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                >
                  <option value="Tamil">Tamil</option>
                  <option value="English">English</option>
                  <option value="Tamil + English">Tamil + English</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-extrabold">Topic Category</label>
                <select
                  value={videoForm.category}
                  onChange={(e) =>
                    setVideoForm({ ...videoForm, category: e.target.value as VideoCategory })
                  }
                  className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                >
                  {(
                    [
                      'AI Coding & Tools',
                      'AI News & Updates',
                      'Tutorials & Guides',
                      'Career & Productivity',
                      'Tamil AI Deep-Dive',
                    ] as VideoCategory[]
                  ).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1 flex flex-col justify-end">
                <label className="flex items-center gap-2 text-xs font-extrabold cursor-pointer bg-[#FFFDF9] border-2 border-black px-3 py-2">
                  <input
                    type="checkbox"
                    checked={Boolean(videoForm.isNew)}
                    onChange={(e) => setVideoForm({ ...videoForm, isNew: e.target.checked })}
                    className="h-4 w-4 accent-[#E11D48]"
                  />
                  <span>Mark as NEW</span>
                </label>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Session Description *</label>
              <textarea
                rows={2}
                required
                value={videoForm.summary}
                onChange={(e) => setVideoForm({ ...videoForm, summary: e.target.value })}
                placeholder="Brief explanation of what learners gain from watching this video..."
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Key Takeaways (One per line)</label>
              <textarea
                rows={3}
                value={videoTakeawaysText}
                onChange={(e) => setVideoTakeawaysText(e.target.value)}
                placeholder={'First takeaway...\nSecond takeaway...\nThird takeaway...'}
                className="neo-input w-full px-3 py-2 text-xs font-semibold"
              />
            </div>

            <button
              type="submit"
              className="neo-btn w-full bg-[#E11D48] text-white py-2.5 px-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {editingVideoId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingVideoId ? 'Save Video Changes' : 'Publish YouTube Session'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {state.videos.map((video) => (
              <div
                key={video.id}
                className="neo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <img
                    src={getYouTubeThumbnailUrl(video.videoId)}
                    alt={video.title}
                    className="w-24 h-14 object-cover border-2 border-black shrink-0 bg-black"
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                      {video.isNew && (
                        <span className="bg-[#FACC15] border border-black px-1.5 py-0.5">NEW</span>
                      )}
                      <span className="bg-[#DCFCE7] border border-black px-2 py-0.5">
                        {video.category}
                      </span>
                      <span className="bg-[#E0F2FE] border border-black px-2 py-0.5">
                        {video.language}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-extrabold truncate">
                      {video.title}
                    </h3>
                    <p className="text-xs font-bold text-neutral-700 truncate">
                      {video.channelName} ·{' '}
                      <span className="font-mono font-normal">{video.youtubeUrl}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditVideo(video)}
                    className="neo-btn-sm bg-white hover:bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteVideo(video.id);
                      showToast('YouTube session deleted.');
                    }}
                    className="neo-btn-sm bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LIVE ZOOM MEET MANAGER */}
      {activeTab === 'zoom' && (
        <form onSubmit={handleSaveZoom} className="neo-card p-5 sm:p-6 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-extrabold">
              Free Live Zoom Meet Configuration
            </h2>
            <button
              type="button"
              onClick={() =>
                setZoomForm((prev) => ({
                  ...prev,
                  status: prev.status === 'Live Now' ? 'Upcoming' : 'Live Now',
                }))
              }
              className={`px-3.5 py-1.5 text-xs font-extrabold border-2 border-black cursor-pointer ${
                zoomForm.status === 'Live Now'
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-[#34D399] text-black'
              }`}
            >
              Status: {zoomForm.status} (Click to Toggle)
            </button>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-extrabold">Session Topic *</label>
            <input
              type="text"
              required
              value={zoomForm.topic}
              onChange={(e) => setZoomForm({ ...zoomForm, topic: e.target.value })}
              className="neo-input w-full px-3 py-2 text-sm font-semibold"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-extrabold">Subtitle</label>
            <input
              type="text"
              value={zoomForm.subtitle}
              onChange={(e) => setZoomForm({ ...zoomForm, subtitle: e.target.value })}
              className="neo-input w-full px-3 py-2 text-sm font-semibold"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Date Label</label>
              <input
                type="text"
                value={zoomForm.dateLabel}
                onChange={(e) => setZoomForm({ ...zoomForm, dateLabel: e.target.value })}
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Time (IST)</label>
              <input
                type="text"
                value={zoomForm.timeIST}
                onChange={(e) => setZoomForm({ ...zoomForm, timeIST: e.target.value })}
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Zoom Join URL *</label>
              <input
                type="url"
                required
                value={zoomForm.joinUrl}
                onChange={(e) => setZoomForm({ ...zoomForm, joinUrl: e.target.value })}
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-extrabold">Host Name</label>
              <input
                type="text"
                value={zoomForm.hostName}
                onChange={(e) => setZoomForm({ ...zoomForm, hostName: e.target.value })}
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-extrabold">
              Countdown Target ISO Date (IST format: YYYY-MM-DDTHH:MM:00+05:30)
            </label>
            <input
              type="text"
              value={zoomForm.targetIso}
              onChange={(e) => setZoomForm({ ...zoomForm, targetIso: e.target.value })}
              className="neo-input w-full px-3 py-2 text-xs font-mono font-bold"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-extrabold">Agenda Bullets (One per line)</label>
            <textarea
              rows={3}
              value={agendaText}
              onChange={(e) => setAgendaText(e.target.value)}
              className="neo-input w-full px-3 py-2 text-sm font-semibold"
            />
          </div>

          <button
            type="submit"
            className="neo-btn bg-[#E11D48] text-white px-6 py-2.5 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Update Zoom Meet Banner</span>
          </button>
        </form>
      )}

      {/* TAB 4: MONETIZATION — SPONSORED SPOTLIGHT + PINNED LISTINGS */}
      {activeTab === 'monetization' && (
        <div className="space-y-8">
          {/* Sponsored Spotlight Card */}
          <form onSubmit={handleSaveSponsor} className="neo-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold">Sponsored Spotlight Card</h2>
                <p className="text-xs font-medium text-neutral-700">
                  Displayed inside the main Official Courses grid with transparent partner badge.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSponsorForm((prev) => ({ ...prev, enabled: !prev.enabled }))
                }
                className={`px-4 py-2 text-xs sm:text-sm font-extrabold border-2 border-black cursor-pointer ${
                  sponsorForm.enabled ? 'bg-[#34D399] text-black' : 'bg-neutral-200 text-black'
                }`}
              >
                Spotlight: {sponsorForm.enabled ? 'ON (Visible)' : 'OFF (Hidden)'}
              </button>
            </div>

            <div className="grid md:grid-cols-12 gap-5 items-start">
              <div className="md:col-span-7 space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">Badge Text</label>
                    <input
                      type="text"
                      value={sponsorForm.badgeText}
                      onChange={(e) =>
                        setSponsorForm({ ...sponsorForm, badgeText: e.target.value })
                      }
                      className="neo-input w-full px-3 py-2 text-sm font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">CTA Button Label</label>
                    <input
                      type="text"
                      value={sponsorForm.ctaLabel}
                      onChange={(e) =>
                        setSponsorForm({ ...sponsorForm, ctaLabel: e.target.value })
                      }
                      className="neo-input w-full px-3 py-2 text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-extrabold">Sponsor Headline</label>
                  <input
                    type="text"
                    value={sponsorForm.title}
                    onChange={(e) => setSponsorForm({ ...sponsorForm, title: e.target.value })}
                    className="neo-input w-full px-3 py-2 text-sm font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-extrabold">Description</label>
                  <textarea
                    rows={2}
                    value={sponsorForm.description}
                    onChange={(e) =>
                      setSponsorForm({ ...sponsorForm, description: e.target.value })
                    }
                    className="neo-input w-full px-3 py-2 text-sm font-semibold"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">CTA Link URL</label>
                    <input
                      type="url"
                      value={sponsorForm.ctaLink}
                      onChange={(e) => setSponsorForm({ ...sponsorForm, ctaLink: e.target.value })}
                      className="neo-input w-full px-3 py-2 text-xs font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">Thumbnail URL (Optional)</label>
                    <input
                      type="text"
                      value={sponsorForm.thumbnailUrl || ''}
                      onChange={(e) =>
                        setSponsorForm({ ...sponsorForm, thumbnailUrl: e.target.value })
                      }
                      placeholder="Optional image URL"
                      className="neo-input w-full px-3 py-2 text-xs font-semibold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="neo-btn bg-[#E11D48] text-white px-5 py-2.5 text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Sponsor Settings</span>
                </button>
              </div>

              <div className="md:col-span-5">
                <div className="border-2 border-black bg-[#FEF9C3] overflow-hidden shadow-[4px_4px_0px_0px_#000000]">
                  <NeoThumbnail
                    title={sponsorForm.title || 'Sponsor Title'}
                    badgeLeft={sponsorForm.badgeText || 'Sponsored'}
                    badgeRight="PARTNER"
                    variantKey="Sponsor"
                    imageUrl={sponsorForm.thumbnailUrl}
                    aspect="compact"
                  />
                  <div className="p-4 space-y-1.5">
                    <p className="font-display font-extrabold text-base">{sponsorForm.title}</p>
                    <p className="text-xs font-medium text-neutral-800 line-clamp-2">
                      {sponsorForm.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* Pinned Hiring & Workshop Board Manager */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <form onSubmit={handleSaveListing} className="lg:col-span-5 neo-card p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-extrabold">
                  {editingListingId ? 'Edit Listing' : 'Add Hiring / Workshop Listing'}
                </h3>
                {editingListingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingListingId(null);
                      setListingForm(EMPTY_LISTING);
                    }}
                    className="text-xs font-extrabold underline text-[#E11D48] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={listingForm.title}
                onChange={(e) => setListingForm({ ...listingForm, title: e.target.value })}
                placeholder="Role or Workshop Title *"
                className="neo-input w-full px-3 py-2 text-sm font-semibold"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={listingForm.organization}
                  onChange={(e) => setListingForm({ ...listingForm, organization: e.target.value })}
                  placeholder="Company / Organizer *"
                  className="neo-input w-full px-3 py-2 text-sm font-semibold"
                />
                <input
                  type="text"
                  value={listingForm.location}
                  onChange={(e) => setListingForm({ ...listingForm, location: e.target.value })}
                  placeholder="City / Hybrid"
                  className="neo-input w-full px-3 py-2 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={listingForm.type}
                  onChange={(e) =>
                    setListingForm({ ...listingForm, type: e.target.value as ListingType })
                  }
                  className="neo-input w-full px-3 py-2 text-sm font-bold"
                >
                  <option value="Hiring">Hiring</option>
                  <option value="Free Workshop">Free Workshop</option>
                  <option value="Internship">Internship</option>
                </select>
                <input
                  type="text"
                  value={listingForm.dateOrSalary}
                  onChange={(e) => setListingForm({ ...listingForm, dateOrSalary: e.target.value })}
                  placeholder="₹4.5 LPA or Dec 12"
                  className="neo-input w-full px-3 py-2 text-sm font-semibold"
                />
              </div>

              <input
                type="url"
                required
                value={listingForm.applyUrl}
                onChange={(e) => setListingForm({ ...listingForm, applyUrl: e.target.value })}
                placeholder="Apply / Register URL"
                className="neo-input w-full px-3 py-2 text-xs font-semibold"
              />

              <label className="flex items-center gap-2 text-xs font-extrabold cursor-pointer">
                <input
                  type="checkbox"
                  checked={listingForm.pinned}
                  onChange={(e) => setListingForm({ ...listingForm, pinned: e.target.checked })}
                  className="h-4 w-4 accent-[#E11D48]"
                />
                Pin at top as Promoted / Partner Listing
              </label>

              <button
                type="submit"
                className="neo-btn w-full bg-black text-white hover:bg-[#E11D48] py-2.5 px-4 text-sm font-extrabold cursor-pointer"
              >
                {editingListingId ? 'Save Listing' : 'Add Listing to Board'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {state.listings.map((item) => (
                <div
                  key={item.id}
                  className={`neo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    item.pinned ? 'bg-[#FEF9C3]' : 'bg-white'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                      {item.pinned && (
                        <span className="bg-[#E11D48] text-white border border-black px-2 py-0.5">
                          Pinned Top
                        </span>
                      )}
                      <span className="bg-white border border-black px-2 py-0.5">{item.type}</span>
                      <span>{item.dateOrSalary}</span>
                    </div>
                    <h4 className="font-display text-base font-extrabold truncate">{item.title}</h4>
                    <p className="text-xs font-bold text-neutral-700">
                      {item.organization} · {item.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onTogglePinListing(item.id);
                        showToast(item.pinned ? 'Unpinned listing.' : 'Pinned listing to top!');
                      }}
                      className={`neo-btn-sm px-2.5 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                        item.pinned ? 'bg-[#FACC15]' : 'bg-white'
                      }`}
                    >
                      <Pin className="w-3.5 h-3.5" />
                      {item.pinned ? 'Unpin' : 'Pin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditListing(item)}
                      className="neo-btn-sm bg-white px-2.5 py-1.5 text-xs font-extrabold cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteListing(item.id);
                        showToast('Listing removed.');
                      }}
                      className="neo-btn-sm bg-[#FFE4E6] px-2.5 py-1.5 text-xs font-extrabold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: COMMUNITY MODERATION */}
      {activeTab === 'moderation' && (
        <div className="space-y-3">
          {state.posts.length === 0 ? (
            <div className="neo-card p-8 text-center font-bold text-sm">
              No community posts yet.
            </div>
          ) : (
            state.posts.map((post) => (
              <div
                key={post.id}
                className={`neo-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  post.pinned ? 'bg-[#FEF9C3]' : 'bg-white'
                }`}
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                    {post.pinned && (
                      <span className="bg-[#E11D48] text-white border border-black px-2 py-0.5">
                        Pinned
                      </span>
                    )}
                    <span className="bg-[#E0F2FE] border border-black px-2 py-0.5">
                      {post.topic}
                    </span>
                    <span>
                      {post.authorName}
                      {post.authorTag ? ` · ${post.authorTag}` : ''}
                    </span>
                    <span className="text-neutral-600">{post.createdAt}</span>
                  </div>
                  <p className="text-sm font-medium text-black">{post.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onTogglePinPost(post.id);
                      showToast(post.pinned ? 'Post unpinned.' : 'Post pinned to top of board!');
                    }}
                    className={`neo-btn-sm px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                      post.pinned ? 'bg-[#FACC15]' : 'bg-white'
                    }`}
                  >
                    <Pin className="w-3.5 h-3.5" />
                    {post.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDeletePost(post.id);
                      showToast('Post deleted.');
                    }}
                    className="neo-btn-sm bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 6: INBOUND INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="space-y-3">
          {state.inquiries.length === 0 ? (
            <div className="neo-card p-8 text-center space-y-2">
              <p className="font-display text-lg font-extrabold">No inbound inquiries yet.</p>
              <p className="text-xs font-medium text-neutral-700">
                Submissions from “Partner With Us” and “Request 1-on-1 Custom AI Setup” appear here.
              </p>
            </div>
          ) : (
            state.inquiries.map((inq) => (
              <div key={inq.id} className="neo-card p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`border-2 border-black px-2.5 py-0.5 text-xs font-extrabold ${
                      inq.kind === 'partner' ? 'bg-[#FACC15]' : 'bg-[#38BDF8]'
                    }`}
                  >
                    {inq.kind === 'partner' ? 'Partner Inquiry' : '1-on-1 Custom Setup'}
                  </span>
                  <span className="text-xs font-mono font-bold text-neutral-600">
                    {inq.createdAt}
                  </span>
                </div>
                <p className="font-display text-base font-extrabold">
                  {inq.name} · <span className="text-neutral-700">{inq.orgOrRole}</span>
                </p>
                <p className="text-xs font-mono font-bold text-[#E11D48]">Contact: {inq.contact}</p>
                {inq.notes && <p className="text-sm font-medium text-neutral-800">{inq.notes}</p>}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 7: ACCESS & SECURITY (FIREBASE RBAC + AUDIT TRAIL) */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          {/* Active Session Card */}
          <div className="neo-card bg-[#FFFDF9] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={adminProfile?.displayName || 'Admin'}
                  className="h-14 w-14 border-2 border-black shadow-[3px_3px_0px_0px_#000000] object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-14 w-14 bg-[#FACC15] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center font-display text-2xl font-extrabold shrink-0">
                  {(adminProfile?.displayName || user?.email || 'A').charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl font-extrabold text-black truncate">
                    {adminProfile?.displayName || user?.displayName || 'Verified Admin'}
                  </h2>
                  <span className="bg-black text-white px-2 py-0.5 text-[11px] font-extrabold uppercase">
                    {adminRole === 'owner' ? 'OWNER' : 'CO-ADMIN'}
                  </span>
                  <span className="bg-[#34D399] border border-black px-2 py-0.5 text-[11px] font-extrabold">
                    Google Verified
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-neutral-700 truncate">
                  {user?.email}
                </p>
                {user?.uid && (
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className="text-[11px] font-mono text-neutral-600 truncate">
                      UID: {user.uid}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopyOwnUid(user.uid)}
                      className="text-[11px] font-extrabold underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedOwnUid ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              disabled={authLoading}
              className="neo-btn-sm bg-[#E11D48] text-white px-5 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out Session</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Authorize Co-Admin Form (Owner-Only) */}
            <div className="lg:col-span-5 neo-card p-5 space-y-4">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#E11D48]" />
                <h3 className="font-display text-xl font-extrabold">Authorize Co-Admin</h3>
              </div>

              {isOwner ? (
                <form onSubmit={(e) => void handleGrantCoAdmin(e)} className="space-y-3.5">
                  <p className="text-xs font-medium text-neutral-700 leading-relaxed">
                    Have your collaborator sign in on the Owner Admin gate to copy their{' '}
                    <strong>Firebase User ID (UID)</strong>, then add them below to grant instant
                    Co-Admin access.
                  </p>

                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">Collaborator Firebase UID *</label>
                    <input
                      type="text"
                      required
                      value={coAdminUid}
                      onChange={(e) => setCoAdminUid(e.target.value)}
                      placeholder="Paste Firebase UID (e.g., xY9k...)"
                      className="neo-input w-full px-3 py-2 text-xs font-mono font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">Display Name *</label>
                    <input
                      type="text"
                      required
                      value={coAdminName}
                      onChange={(e) => setCoAdminName(e.target.value)}
                      placeholder="e.g., Karthik (Content Moderator)"
                      className="neo-input w-full px-3 py-2 text-sm font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-extrabold">Verified Google Email *</label>
                    <input
                      type="email"
                      required
                      value={coAdminEmail}
                      onChange={(e) => setCoAdminEmail(e.target.value)}
                      placeholder="collaborator@gmail.com"
                      className="neo-input w-full px-3 py-2 text-sm font-semibold"
                    />
                  </div>

                  {securityError && (
                    <div className="bg-[#FFE4E6] border-2 border-black p-2.5 text-xs font-extrabold text-black">
                      {securityError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={securitySaving}
                    className="neo-btn w-full bg-[#E11D48] text-white py-2.5 px-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{securitySaving ? 'Authorizing...' : 'Grant Co-Admin Access'}</span>
                  </button>
                </form>
              ) : (
                <div className="bg-[#FEF9C3] border-2 border-black p-4 text-xs font-bold text-neutral-900">
                  Only the verified Platform Owner can add, suspend, or remove Co-Admin accounts.
                </div>
              )}
            </div>

            {/* Authorized Admin Team Registry */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-extrabold">Authorized Admin Team</h3>
                <span className="font-mono text-xs font-extrabold bg-white border-2 border-black px-2.5 py-1">
                  {adminTeam.length} {adminTeam.length === 1 ? 'Account' : 'Accounts'}
                </span>
              </div>

              {adminTeam.length === 0 ? (
                <div className="neo-card p-6 text-center text-xs font-bold text-neutral-700">
                  Syncing authorized admin registry from Firestore...
                </div>
              ) : (
                adminTeam.map((member) => {
                  const isSelfOwner = member.role === 'owner' || member.uid === user?.uid;
                  return (
                    <div
                      key={member.uid}
                      className={`neo-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        member.status === 'revoked' ? 'bg-neutral-100 opacity-80' : 'bg-white'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                          <span
                            className={`border border-black px-2 py-0.5 uppercase ${
                              member.role === 'owner'
                                ? 'bg-black text-white'
                                : 'bg-[#38BDF8] text-black'
                            }`}
                          >
                            {member.role === 'owner' ? 'Owner' : 'Co-Admin'}
                          </span>
                          <span
                            className={`border border-black px-2 py-0.5 uppercase ${
                              member.status === 'active'
                                ? 'bg-[#34D399] text-black'
                                : 'bg-[#FFE4E6] text-black'
                            }`}
                          >
                            {member.status}
                          </span>
                        </div>
                        <p className="font-display text-base font-extrabold truncate">
                          {member.displayName}
                        </p>
                        <p className="text-xs font-mono text-neutral-700 truncate">
                          {member.email} · UID: {member.uid}
                        </p>
                      </div>

                      {isOwner && !isSelfOwner && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              await toggleCoAdminStatus(member);
                              showToast(
                                member.status === 'active'
                                  ? `Revoked access for ${member.displayName}.`
                                  : `Reactivated access for ${member.displayName}.`
                              );
                            }}
                            className={`neo-btn-sm px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer ${
                              member.status === 'active'
                                ? 'bg-[#FEF9C3] hover:bg-[#FACC15]'
                                : 'bg-[#DCFCE7] hover:bg-[#34D399]'
                            }`}
                          >
                            <Ban className="w-3.5 h-3.5" />
                            <span>{member.status === 'active' ? 'Suspend' : 'Reactivate'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={async () => {
                              await deleteCoAdmin(member);
                              showToast(`Removed ${member.displayName} from Admin Team.`);
                            }}
                            className="neo-btn-sm bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white px-2.5 py-1.5 text-xs font-extrabold cursor-pointer"
                            title="Permanently remove Co-Admin"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Immutable Firestore Security Audit Log */}
          <div className="neo-card overflow-hidden">
            <div className="bg-[#FFFDF9] border-b-2 border-black px-5 py-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#E11D48]" />
                <h3 className="font-display text-lg font-extrabold">
                  Immutable Security Audit Trail
                </h3>
              </div>
              <span className="text-[11px] font-mono font-extrabold bg-white border border-black px-2 py-0.5">
                Append-Only · Firestore
              </span>
            </div>

            {auditLogs.length === 0 ? (
              <div className="p-6 text-center text-xs font-bold text-neutral-700">
                No security events recorded yet. Sign-ins and role changes appear here automatically.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b-2 border-black bg-[#FFFDF9] font-extrabold uppercase tracking-wide">
                      <th className="py-2.5 px-4 border-r-2 border-black">Event</th>
                      <th className="py-2.5 px-4 border-r-2 border-black">Admin Actor</th>
                      <th className="py-2.5 px-4 border-r-2 border-black">Target / Details</th>
                      <th className="py-2.5 px-4 text-right">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-black bg-white">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-[#FFFDF9]">
                        <td className="py-2.5 px-4 border-r-2 border-black whitespace-nowrap">
                          <span
                            className={`border border-black px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                              log.action === 'ADMIN_SIGN_IN' || log.action === 'ADMIN_GRANTED'
                                ? 'bg-[#DCFCE7]'
                                : log.action === 'ADMIN_REVOKED' || log.action === 'ADMIN_DELETED'
                                ? 'bg-[#FFE4E6]'
                                : 'bg-[#FEF9C3]'
                            }`}
                          >
                            {log.action}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 border-r-2 border-black">
                          <div className="font-extrabold text-black">{log.actorName}</div>
                          <div className="font-mono text-[11px] text-neutral-600">
                            {log.actorEmail}
                          </div>
                        </td>
                        <td className="py-2.5 px-4 border-r-2 border-black font-semibold text-neutral-800">
                          {log.target}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono text-[11px] text-neutral-700 whitespace-nowrap">
                          {new Date(log.createdAtMs).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
