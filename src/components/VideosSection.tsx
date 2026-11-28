import React, { useMemo, useRef, useState } from 'react';
import {
  Play,
  ExternalLink,
  Search,
  Copy,
  Check,
  Sparkles,
  Tv,
  CheckCircle2,
  X,
  Globe,
  UserCheck,
} from 'lucide-react';
import { VideoCategory, VideoLanguage, YouTubeVideo } from '../types/hub';
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from '../utils/youtube';

interface VideosSectionProps {
  videos: YouTubeVideo[];
}

const CATEGORIES: ('All' | VideoCategory)[] = [
  'All',
  'AI Coding & Tools',
  'AI News & Updates',
  'Tutorials & Guides',
  'Career & Productivity',
  'Tamil AI Deep-Dive',
];

const LANGUAGES: ('All' | VideoLanguage)[] = ['All', 'Tamil', 'English', 'Tamil + English'];

function getCategoryAccent(category: VideoCategory): string {
  switch (category) {
    case 'AI Coding & Tools':
      return 'bg-[#34D399] text-black';
    case 'AI News & Updates':
      return 'bg-[#FACC15] text-black';
    case 'Tutorials & Guides':
      return 'bg-[#38BDF8] text-black';
    case 'Career & Productivity':
      return 'bg-[#FDE68A] text-black';
    case 'Tamil AI Deep-Dive':
      return 'bg-[#F9A8D4] text-black';
  }
}

export const VideosSection: React.FC<VideosSectionProps> = ({ videos }) => {
  const [selectedVideoId, setSelectedVideoId] = useState<string>(videos[0]?.id || '');
  const [autoplay, setAutoplay] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | VideoCategory>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<'All' | VideoLanguage>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const theaterRef = useRef<HTMLDivElement | null>(null);

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === selectedVideoId) || videos[0],
    [videos, selectedVideoId]
  );

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return videos.filter((v) => {
      if (selectedCategory !== 'All' && v.category !== selectedCategory) return false;
      if (selectedLanguage !== 'All' && v.language !== selectedLanguage) return false;
      if (
        q &&
        !v.title.toLowerCase().includes(q) &&
        !v.channelName.toLowerCase().includes(q) &&
        !v.summary.toLowerCase().includes(q) &&
        !v.category.toLowerCase().includes(q) &&
        !v.keyTakeaways.some((k) => k.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [videos, selectedCategory, selectedLanguage, searchQuery]);

  const hasFilters =
    selectedCategory !== 'All' || selectedLanguage !== 'All' || searchQuery.trim() !== '';

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedLanguage('All');
    setSearchQuery('');
  };

  const handlePlayVideo = (video: YouTubeVideo) => {
    setSelectedVideoId(video.id);
    setAutoplay(true);
    theaterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyLink = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="neo-card-lg bg-white p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="inline-flex items-center gap-1 bg-[#E11D48] text-white border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
            <Sparkles className="w-3.5 h-3.5" />
            NEW VIDEO SESSIONS
          </span>
          <span className="bg-[#34D399] text-black border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
            100% Free to Watch
          </span>
          <span className="bg-[#FACC15] text-black border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
            Curated Practical AI Walkthroughs
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black leading-tight">
              Free YouTube Video Sessions
            </h1>
            <p className="text-sm sm:text-base font-medium text-neutral-700 max-w-3xl leading-relaxed">
              Watch handpicked, no-fluff AI tutorials, ₹0 tool hacks, and Tamil + English AI
              breakdowns directly inside AI Hub or jump straight to YouTube.
            </p>
          </div>

          <div className="text-xs sm:text-sm font-extrabold font-mono tabular-nums bg-[#FFFDF9] border-2 border-black px-3.5 py-2 shadow-[3px_3px_0px_0px_#000000] self-start lg:self-auto whitespace-nowrap">
            {videos.length} Free {videos.length === 1 ? 'Session' : 'Sessions'} Ready
          </div>
        </div>
      </div>

      {/* Featured Inline YouTube Theater Player */}
      {activeVideo && (
        <div ref={theaterRef} className="neo-card-lg bg-white overflow-hidden scroll-mt-6">
          <div className="bg-[#FFFDF9] border-b-[3px] border-black px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center bg-[#E11D48] text-white border-2 border-black">
                <Tv className="w-4 h-4" />
              </span>
              <span className="font-display text-sm sm:text-base font-extrabold text-black">
                Now Playing Session
              </span>
              {activeVideo.isNew && (
                <span className="bg-[#FACC15] border-2 border-black px-2 py-0.5 text-[10px] font-extrabold uppercase">
                  NEW
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopyLink(activeVideo.id, activeVideo.youtubeUrl)}
                className={`neo-btn-sm px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                  copiedId === activeVideo.id
                    ? 'bg-[#34D399] text-black'
                    : 'bg-white text-black hover:bg-[#FACC15]'
                }`}
              >
                {copiedId === activeVideo.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Video Link</span>
                  </>
                )}
              </button>

              <a
                href={activeVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn-sm bg-[#E11D48] text-white px-3.5 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid xl:grid-cols-12">
            {/* Responsive 16:9 YouTube Embed */}
            <div className="xl:col-span-8 bg-black border-b-[3px] xl:border-b-0 xl:border-r-[3px] border-black">
              <div className="relative w-full aspect-video">
                <iframe
                  key={`${activeVideo.videoId}-${autoplay ? 'play' : 'idle'}`}
                  src={getYouTubeEmbedUrl(activeVideo.videoId, autoplay)}
                  title={activeVideo.title}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Session Details & Key Takeaways */}
            <div className="xl:col-span-4 p-5 sm:p-6 bg-[#FFFDF9] flex flex-col justify-between gap-5">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                  <span
                    className={`border-2 border-black px-2 py-0.5 ${getCategoryAccent(
                      activeVideo.category
                    )}`}
                  >
                    {activeVideo.category}
                  </span>
                  <span className="bg-white border-2 border-black px-2 py-0.5 inline-flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    {activeVideo.language}
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-black leading-snug">
                  {activeVideo.title}
                </h2>

                <div className="flex items-center gap-2 text-xs font-extrabold text-neutral-800">
                  <UserCheck className="w-4 h-4 text-[#E11D48] shrink-0" />
                  <span>Creator:</span>
                  {activeVideo.channelUrl ? (
                    <a
                      href={activeVideo.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black underline decoration-2 underline-offset-2 hover:text-[#E11D48]"
                    >
                      {activeVideo.channelName}
                    </a>
                  ) : (
                    <span className="text-black">{activeVideo.channelName}</span>
                  )}
                </div>

                <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                  {activeVideo.summary}
                </p>

                {activeVideo.keyTakeaways.length > 0 && (
                  <div className="bg-white border-2 border-black p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-black uppercase tracking-wide">
                      What You Will Learn
                    </div>
                    <ul className="space-y-1.5">
                      {activeVideo.keyTakeaways.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs font-semibold text-neutral-900 leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Quick Switcher for All Sessions */}
              {videos.length > 1 && (
                <div className="pt-3 border-t-2 border-black space-y-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-neutral-600">
                    Quick Switch Session
                  </div>
                  <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
                    {videos.map((vid, idx) => {
                      const isCurrent = vid.id === activeVideo.id;
                      return (
                        <button
                          key={vid.id}
                          type="button"
                          onClick={() => {
                            setSelectedVideoId(vid.id);
                            setAutoplay(true);
                          }}
                          className={`text-left px-3 py-2 border-2 border-black text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors ${
                            isCurrent
                              ? 'bg-[#FACC15] text-black shadow-[2px_2px_0px_0px_#000000]'
                              : 'bg-white text-black hover:bg-[#FEF9C3]'
                          }`}
                        >
                          <span className="font-mono text-[11px] bg-black text-white px-1.5 py-0.5 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate">{vid.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search & Category Filters */}
      <div className="neo-card p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-black" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Claude Code, Google Gemini, Tamil AI tutorials, creator names..."
              className="neo-input w-full pl-10 pr-4 py-2.5 text-sm font-semibold placeholder:text-neutral-500"
            />
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filter by Language"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value as 'All' | VideoLanguage)}
              className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'All Languages' : lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
                  active
                    ? 'bg-black text-white shadow-[2px_2px_0px_0px_#E11D48]'
                    : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                }`}
              >
                {cat === 'All' ? `All Sessions (${videos.length})` : cat}
              </button>
            );
          })}

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-extrabold text-[#E11D48] underline underline-offset-4 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Video Session Cards Grid */}
      {filteredVideos.length === 0 ? (
        <div className="neo-card p-10 text-center space-y-3">
          <p className="font-display text-xl font-extrabold">
            No YouTube sessions match your filter.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="neo-btn-sm bg-[#FACC15] px-4 py-2 text-sm font-extrabold cursor-pointer"
          >
            Show All {videos.length} Video Sessions
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredVideos.map((video, index) => {
            const isPlaying = activeVideo?.id === video.id;
            const isCopied = copiedId === `card-${video.id}`;
            return (
              <article
                key={video.id}
                className={`neo-card flex flex-col justify-between overflow-hidden ${
                  isPlaying ? 'ring-2 ring-[#E11D48] ring-offset-2' : ''
                }`}
              >
                <div>
                  {/* YouTube Thumbnail with Neo-Brutalist Play Trigger */}
                  <div className="relative aspect-video bg-black border-b-2 border-black overflow-hidden group">
                    <img
                      src={getYouTubeThumbnailUrl(video.videoId)}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handlePlayVideo(video)}
                        aria-label={`Play ${video.title}`}
                        className="h-14 w-14 bg-[#E11D48] text-white border-[3px] border-black shadow-[4px_4px_0px_0px_#000000] flex items-center justify-center cursor-pointer transition-transform group-hover:scale-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                      >
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      </button>
                    </div>

                    {/* Top Corner Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                      <span className="bg-black text-white border-2 border-white/80 px-2 py-0.5 font-mono text-[11px] font-extrabold">
                        SESSION #{String(index + 1).padStart(2, '0')}
                      </span>
                      {video.isNew && (
                        <span className="bg-[#FACC15] text-black border-2 border-black px-2 py-0.5 text-[11px] font-extrabold shadow-[2px_2px_0px_0px_#000000]">
                          NEW
                        </span>
                      )}
                    </div>

                    {isPlaying && (
                      <div className="absolute bottom-3 left-3 bg-[#34D399] text-black border-2 border-black px-2.5 py-0.5 text-[11px] font-extrabold shadow-[2px_2px_0px_0px_#000000]">
                        Loaded in Player Above
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                      <span
                        className={`border-2 border-black px-2 py-0.5 ${getCategoryAccent(
                          video.category
                        )}`}
                      >
                        {video.category}
                      </span>
                      <span className="bg-[#FFFDF9] border-2 border-black px-2 py-0.5">
                        {video.language}
                      </span>
                      <span className="bg-[#DCFCE7] border-2 border-black px-2 py-0.5">
                        100% Free
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold text-black leading-snug">
                      {video.title}
                    </h3>

                    <p className="text-xs font-extrabold text-neutral-700">
                      Channel:{' '}
                      <span className="text-black">{video.channelName}</span>
                    </p>

                    <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                      {video.summary}
                    </p>

                    {video.keyTakeaways.length > 0 && (
                      <ul className="space-y-1 pt-1">
                        {video.keyTakeaways.slice(0, 3).map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs font-semibold text-neutral-800"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-5 pb-5 pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handlePlayVideo(video)}
                    className={`neo-btn-sm flex-1 py-2.5 px-4 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                      isPlaying
                        ? 'bg-[#FACC15] text-black'
                        : 'bg-[#E11D48] text-white'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current shrink-0" />
                    <span>{isPlaying ? 'Playing Above' : 'Watch Session Here'}</span>
                  </button>

                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn-sm bg-black text-white hover:bg-[#38BDF8] hover:text-black py-2.5 px-3.5 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyLink(`card-${video.id}`, video.youtubeUrl)}
                    title="Copy YouTube link"
                    aria-label="Copy YouTube link"
                    className={`neo-btn-sm h-10 w-10 flex items-center justify-center cursor-pointer ${
                      isCopied ? 'bg-[#34D399] text-black' : 'bg-white text-black hover:bg-[#FACC15]'
                    }`}
                  >
                    {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
