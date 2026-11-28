import React, { useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  Clock,
  ShieldAlert,
  Compass,
  Radio,
  Sparkles,
  CheckCircle2,
  X,
  LayoutGrid,
  List,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  ActiveTab,
  Course,
  CourseLevel,
  CourseProvider,
  CourseSector,
  PocketTime,
  SponsorConfig,
  ZoomConfig,
} from '../types/hub';
import { ALL_COURSE_PROVIDERS, COURSE_SECTORS_META } from '../data/coursesDirectory';
import { NeoThumbnail } from './NeoThumbnail';

interface CoursesSectionProps {
  courses: Course[];
  sponsorConfig: SponsorConfig;
  zoomConfig: ZoomConfig;
  onNavigateTab: (tab: ActiveTab) => void;
}

const POCKET_TIMES: ('All' | PocketTime)[] = ['All', '10 Mins', '30 Mins', '1 Hour', 'Weekend'];
const LEVELS: ('All' | CourseLevel)[] = ['All', 'Beginner', 'Intermediate', 'All Levels'];

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  courses,
  sponsorConfig,
  zoomConfig,
  onNavigateTab,
}) => {
  const [selectedSector, setSelectedSector] = useState<'All' | CourseSector>('All');
  const [selectedProvider, setSelectedProvider] = useState<'All' | CourseProvider>('All');
  const [selectedTime, setSelectedTime] = useState<'All' | PocketTime>('All');
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'directory'>('cards');
  const [expandedSectors, setExpandedSectors] = useState<Record<string, boolean>>({});

  // Count per sector across full dataset for crisp sector tabs
  const sectorCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of courses) {
      counts[c.sector] = (counts[c.sector] || 0) + 1;
    }
    return counts;
  }, [courses]);

  // Dynamically include any custom provider added via Admin
  const availableProviders = useMemo(() => {
    const set = new Set<CourseProvider>(ALL_COURSE_PROVIDERS);
    for (const c of courses) set.add(c.provider);
    return Array.from(set);
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((c) => {
      if (selectedSector !== 'All' && c.sector !== selectedSector) return false;
      if (selectedProvider !== 'All' && c.provider !== selectedProvider) return false;
      if (selectedTime !== 'All' && c.pocketTime !== selectedTime) return false;
      if (selectedLevel !== 'All' && c.level !== selectedLevel) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.summary.toLowerCase().includes(q) &&
        !c.provider.toLowerCase().includes(q) &&
        !c.sector.toLowerCase().includes(q) &&
        !c.skills.some((s) => s.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [courses, selectedSector, selectedProvider, selectedTime, selectedLevel, searchQuery]);

  // Group filtered courses professionally by Sector
  const groupedBySector = useMemo(() => {
    return COURSE_SECTORS_META.map((meta) => ({
      meta,
      items: filteredCourses.filter((c) => c.sector === meta.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredCourses]);

  const hasFilters =
    selectedSector !== 'All' ||
    selectedProvider !== 'All' ||
    selectedTime !== 'All' ||
    selectedLevel !== 'All' ||
    searchQuery.trim() !== '';

  const clearFilters = () => {
    setSelectedSector('All');
    setSelectedProvider('All');
    setSelectedTime('All');
    setSelectedLevel('All');
    setSearchQuery('');
  };

  const toggleExpandSector = (sectorId: string) => {
    setExpandedSectors((prev) => ({ ...prev, [sectorId]: !prev[sectorId] }));
  };

  // Show all courses inside a sector if user filtered specifically, switched to directory table, or clicked expand
  const shouldShowAllInSector = (sectorId: string) =>
    selectedSector !== 'All' ||
    searchQuery.trim() !== '' ||
    selectedProvider !== 'All' ||
    selectedTime !== 'All' ||
    selectedLevel !== 'All' ||
    viewMode === 'directory' ||
    Boolean(expandedSectors[sectorId]);

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="neo-card-lg bg-white p-6 sm:p-8 relative overflow-hidden">
        <div className="grid xl:grid-cols-12 gap-7 items-stretch">
          <div className="xl:col-span-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold">
                <span className="bg-[#34D399] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
                  {courses.length} Official Free Courses
                </span>
                <span className="bg-[#FACC15] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
                  No Free Trials • No Audit Locks
                </span>
                <span className="text-neutral-700 font-bold">
                  8 Professional Sectors · Direct Login &amp; Learn
                </span>
              </div>

              <h1
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-black"
                style={{ textWrap: 'balance' }}
              >
                100 Official Free AI Courses — Curated Sector by Sector.
              </h1>

              <p className="text-base sm:text-lg text-neutral-800 max-w-2xl leading-relaxed font-medium">
                Direct verified links to free official academies from{' '}
                <strong>
                  Google, OpenAI, Anthropic, Microsoft, AWS, IBM, DeepLearning.AI, Kaggle, Cisco,
                  HubSpot, Hugging Face &amp; Salesforce
                </strong>
                . Zero paywalls, zero login required on AI Hub.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#official-courses"
                className="neo-btn bg-[#E11D48] text-white px-5 py-3 text-sm sm:text-base font-extrabold inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Browse All {courses.length} Courses</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigateTab('simulator')}
                className="neo-btn bg-[#FACC15] text-black px-5 py-3 text-sm sm:text-base font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Check AI Job Safety</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('planner')}
                className="neo-btn bg-white text-black px-5 py-3 text-sm sm:text-base font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer hover:bg-[#E0F2FE]"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Smart Goal Finder</span>
              </button>
            </div>
          </div>

          {/* Right Quick Spotlight Panel */}
          <div className="xl:col-span-4 flex flex-col justify-between bg-[#FFFDF9] border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000000]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#E11D48] text-white border-2 border-black px-2.5 py-0.5 text-xs font-extrabold">
                  <Radio className="w-3.5 h-3.5" />
                  {zoomConfig.status}
                </span>
                <span className="text-xs font-extrabold font-mono">{zoomConfig.timeIST}</span>
              </div>

              <h2 className="font-display text-xl font-extrabold leading-snug text-black">
                Free Live Sunday Zoom Meet
              </h2>
              <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                {zoomConfig.topic}
              </p>
              <p className="text-xs font-bold text-neutral-700">{zoomConfig.dateLabel}</p>
            </div>

            <div className="pt-4 mt-4 border-t-2 border-black flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('live')}
                className="neo-btn-sm w-full bg-[#38BDF8] text-black py-2.5 px-4 text-sm font-extrabold text-center cursor-pointer"
              >
                View Agenda &amp; Join Zoom
              </button>
              <div className="flex items-center justify-between text-xs font-bold text-neutral-700 pt-1">
                <span>Verified Partners</span>
                <span className="font-mono tabular-nums">18 Official Academies</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 1: Sector-Wise Official Free AI Courses Directory */}
      <section id="official-courses" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black">
              Official Free AI Courses Directory (Sector-Wise)
            </h2>
            <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1">
              Direct Login &amp; Learn on official tech portals · No Free Trials · No Audit
              Restrictions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="text-xs sm:text-sm font-extrabold font-mono tabular-nums bg-white border-2 border-black px-3 py-2 shadow-[3px_3px_0px_0px_#000000]">
              Showing {filteredCourses.length} of {courses.length} Courses
            </div>

            {/* Cards vs Directory Table View Toggle */}
            <div className="inline-flex bg-white border-2 border-black p-1 shadow-[3px_3px_0px_0px_#000000]">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  viewMode === 'cards'
                    ? 'bg-[#FACC15] text-black border-2 border-black'
                    : 'text-black border-2 border-transparent hover:bg-neutral-100'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('directory')}
                className={`px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  viewMode === 'directory'
                    ? 'bg-[#38BDF8] text-black border-2 border-black'
                    : 'text-black border-2 border-transparent hover:bg-neutral-100'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Directory Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* Professional Filter & Sector Selector Bar */}
        <div className="neo-card p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-black" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search MCP, RAG, Python, Kaggle, HubSpot, Azure, Canva..."
                className="neo-input w-full pl-10 pr-4 py-2.5 text-sm font-semibold placeholder:text-neutral-500"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by Official Provider"
                value={selectedProvider}
                onChange={(e) => setSelectedProvider(e.target.value as 'All' | CourseProvider)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                <option value="All">All Providers ({availableProviders.length})</option>
                {availableProviders.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by Pocket-Time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value as 'All' | PocketTime)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {POCKET_TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'Any Time' : t}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by Difficulty Level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value as 'All' | CourseLevel)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {LEVELS.map((lv) => (
                  <option key={lv} value={lv}>
                    {lv === 'All' ? 'All Levels' : lv}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 8 Sector Filter Buttons with Live Counts */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSelectedSector('All')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
                selectedSector === 'All'
                  ? 'bg-black text-white shadow-[2px_2px_0px_0px_#E11D48]'
                  : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
              }`}
            >
              All Sectors ({courses.length})
            </button>

            {COURSE_SECTORS_META.map((sec) => {
              const active = selectedSector === sec.id;
              const count = sectorCounts[sec.id] || 0;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setSelectedSector(sec.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
                    active
                      ? 'bg-[#E11D48] text-white shadow-[2px_2px_0px_0px_#000000]'
                      : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                  }`}
                >
                  {sec.indexLabel}. {sec.id} ({count})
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

        {/* Sponsored Partner Spotlight Banner (when enabled in Admin) */}
        {sponsorConfig.enabled && (
          <div className="neo-card bg-[#FEF9C3] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-2.5 py-0.5 text-[11px] font-extrabold text-black">
                <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" />
                <span>{sponsorConfig.badgeText || 'Sponsored Partner'}</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-black">
                {sponsorConfig.title}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-neutral-900 max-w-3xl">
                {sponsorConfig.description}
              </p>
            </div>
            <a
              href={sponsorConfig.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn-sm bg-[#E11D48] text-white px-5 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>{sponsorConfig.ctaLabel || 'Learn More'}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        )}

        {/* Sector-Wise Course Groups */}
        {groupedBySector.length === 0 ? (
          <div className="neo-card p-10 text-center space-y-3">
            <p className="font-display text-xl font-extrabold">
              No courses match your exact filter combination.
            </p>
            <p className="text-sm font-medium text-neutral-700">
              Try clearing one filter or switching back to All Sectors.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="neo-btn-sm bg-[#FACC15] px-4 py-2 text-sm font-extrabold cursor-pointer"
            >
              Show All {courses.length} Free Courses
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedBySector.map(({ meta, items }) => {
              const showAll = shouldShowAllInSector(meta.id);
              const visibleItems = showAll ? items : items.slice(0, 6);
              const hiddenCount = items.length - visibleItems.length;

              return (
                <div key={meta.id} className="space-y-5">
                  {/* Professional Editorial Sector Header */}
                  <div
                    className="border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_0px_#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{ backgroundColor: meta.accentBg }}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-extrabold bg-black text-white px-2 py-0.5 tabular-nums">
                          SECTOR {meta.indexLabel}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-black leading-tight">
                          {meta.fullTitle}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-neutral-800 max-w-3xl">
                        {meta.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
                      <span className="font-mono text-xs font-extrabold bg-white border-2 border-black px-3 py-1 tabular-nums whitespace-nowrap">
                        {items.length} {items.length === 1 ? 'Course' : 'Courses'}
                      </span>
                      {selectedSector === 'All' && (
                        <button
                          type="button"
                          onClick={() => setSelectedSector(meta.id)}
                          className="neo-btn-sm bg-white hover:bg-black hover:text-white px-3 py-1 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                        >
                          Focus Sector
                        </button>
                      )}
                    </div>
                  </div>

                  {/* VIEW MODE A: Neo-Brutalist Cards Grid */}
                  {viewMode === 'cards' ? (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {visibleItems.map((course) => (
                          <article
                            key={course.id}
                            className="neo-card flex flex-col justify-between overflow-hidden"
                          >
                            <div>
                              <NeoThumbnail
                                title={course.title}
                                badgeLeft={course.provider}
                                badgeRight={
                                  course.catalogNumber
                                    ? `#${String(course.catalogNumber).padStart(2, '0')} · FREE`
                                    : '100% FREE'
                                }
                                variantKey={course.provider}
                                imageUrl={course.thumbnailUrl}
                                aspect="compact"
                              />
                              <div className="p-5 space-y-3">
                                <div className="inline-flex items-center gap-1.5 bg-[#DCFCE7] border-2 border-black px-2.5 py-0.5 text-[11px] font-extrabold text-black">
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                  <span>100% Free • Direct Official Link</span>
                                </div>

                                <h4 className="font-display text-lg font-extrabold leading-snug text-black">
                                  {course.title}
                                </h4>

                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-neutral-700">
                                  <span className="text-black">{course.provider}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    {course.duration}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{course.level}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono text-black">{course.pocketTime}</span>
                                </div>

                                <p className="text-sm text-neutral-800 leading-relaxed font-medium">
                                  {course.summary}
                                </p>
                              </div>
                            </div>

                            <div className="px-5 pb-5 pt-2">
                              <a
                                href={course.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="neo-btn-sm w-full bg-black text-white hover:bg-[#E11D48] py-2.5 px-4 text-sm font-extrabold inline-flex items-center justify-center gap-2"
                              >
                                <span>Start Free Course</span>
                                <ExternalLink className="w-4 h-4 shrink-0" />
                              </a>
                            </div>
                          </article>
                        ))}
                      </div>

                      {hiddenCount > 0 && (
                        <div className="flex justify-center pt-1">
                          <button
                            type="button"
                            onClick={() => toggleExpandSector(meta.id)}
                            className="neo-btn-sm bg-white hover:bg-[#FACC15] px-5 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                          >
                            <ChevronDown className="w-4 h-4" />
                            <span>
                              Show {hiddenCount} More Courses in {meta.id}
                            </span>
                          </button>
                        </div>
                      )}

                      {selectedSector === 'All' &&
                        !hasFilters &&
                        items.length > 6 &&
                        expandedSectors[meta.id] && (
                          <div className="flex justify-center pt-1">
                            <button
                              type="button"
                              onClick={() => toggleExpandSector(meta.id)}
                              className="neo-btn-sm bg-[#FFFDF9] hover:bg-neutral-100 px-4 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <ChevronUp className="w-4 h-4" />
                              <span>Collapse {meta.id} to Top 6</span>
                            </button>
                          </div>
                        )}
                    </>
                  ) : (
                    /* VIEW MODE B: Professional Directory Table for Fast Direct-Link Scanning */
                    <div className="neo-card overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr className="border-b-2 border-black bg-[#FFFDF9] text-xs font-extrabold uppercase tracking-wide text-black">
                              <th className="py-3 px-4 w-14 border-r-2 border-black">#</th>
                              <th className="py-3 px-4 w-44 border-r-2 border-black">
                                Official Provider
                              </th>
                              <th className="py-3 px-4 border-r-2 border-black">
                                Course Title &amp; Overview
                              </th>
                              <th className="py-3 px-4 w-36 border-r-2 border-black hidden md:table-cell">
                                Level &amp; Time
                              </th>
                              <th className="py-3 px-4 w-40 text-right">Official Link</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y-2 divide-black text-sm">
                            {items.map((course, idx) => (
                              <tr
                                key={course.id}
                                className="bg-white hover:bg-[#FFFDF9] transition-colors"
                              >
                                <td className="py-3.5 px-4 font-mono text-xs font-extrabold tabular-nums border-r-2 border-black">
                                  {course.catalogNumber
                                    ? String(course.catalogNumber).padStart(2, '0')
                                    : String(idx + 1).padStart(2, '0')}
                                </td>
                                <td className="py-3.5 px-4 font-extrabold text-xs sm:text-sm text-black border-r-2 border-black whitespace-nowrap">
                                  {course.provider}
                                </td>
                                <td className="py-3.5 px-4 border-r-2 border-black">
                                  <div className="font-display font-extrabold text-sm sm:text-base text-black">
                                    {course.title}
                                  </div>
                                  <p className="text-xs font-medium text-neutral-700 mt-0.5 line-clamp-1">
                                    {course.summary}
                                  </p>
                                </td>
                                <td className="py-3.5 px-4 text-xs font-bold text-neutral-800 border-r-2 border-black hidden md:table-cell whitespace-nowrap">
                                  <div>{course.level}</div>
                                  <div className="font-mono text-neutral-600">{course.duration}</div>
                                </td>
                                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                  <a
                                    href={course.officialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5"
                                  >
                                    <span>Launch Free</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
