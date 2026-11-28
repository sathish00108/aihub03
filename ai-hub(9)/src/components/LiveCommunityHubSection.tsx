import React, { useEffect, useMemo, useState } from 'react';
import {
  Video,
  Calendar,
  Clock,
  ExternalLink,
  HeartHandshake,
  Briefcase,
  Pin,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { HiringListing, ListingType, ZoomConfig } from '../types/hub';
import { TN_SUCCESS_STORIES } from '../data/seedData';

interface LiveCommunityHubSectionProps {
  zoomConfig: ZoomConfig;
  listings: HiringListing[];
  onOpenCustomSetup: () => void;
  onOpenParentsGuide: () => void;
}

function computeCountdown(targetIso: string) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, mins: 0, secs: 0, passed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs, passed: false };
}

export const LiveCommunityHubSection: React.FC<LiveCommunityHubSectionProps> = ({
  zoomConfig,
  listings,
  onOpenCustomSetup,
  onOpenParentsGuide,
}) => {
  const [countdown, setCountdown] = useState(() => computeCountdown(zoomConfig.targetIso));
  const [listingFilter, setListingFilter] = useState<'All' | ListingType>('All');

  useEffect(() => {
    setCountdown(computeCountdown(zoomConfig.targetIso));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(zoomConfig.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [zoomConfig.targetIso]);

  const sortedListings = useMemo(() => {
    const filtered =
      listingFilter === 'All'
        ? listings
        : listings.filter((l) => l.type === listingFilter);
    return [...filtered].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [listings, listingFilter]);

  return (
    <div className="space-y-10">
      {/* 1. Free Live Zoom Meet Hub */}
      <section className="space-y-4">
        <div className="neo-card-lg bg-[#FEF9C3] p-6 sm:p-8">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`border-2 border-black px-3 py-1 text-xs font-extrabold inline-flex items-center gap-1.5 ${
                    zoomConfig.status === 'Live Now'
                      ? 'bg-[#E11D48] text-white'
                      : 'bg-[#34D399] text-black'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  {zoomConfig.status === 'Live Now' ? 'LIVE NOW ON ZOOM' : 'UPCOMING FREE LIVE MEET'}
                </span>
                <span className="bg-white border-2 border-black px-2.5 py-1 text-xs font-extrabold">
                  100% Free • Zero Signup
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight text-black">
                {zoomConfig.topic}
              </h1>

              <p className="text-sm sm:text-base font-bold text-neutral-900">
                {zoomConfig.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-extrabold text-black">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#E11D48]" />
                  {zoomConfig.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#E11D48]" />
                  {zoomConfig.timeIST}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#E11D48]" />
                  Host: {zoomConfig.hostName}
                </span>
              </div>

              {zoomConfig.agenda.length > 0 && (
                <ul className="space-y-1.5 pt-2">
                  {zoomConfig.agenda.map((item, idx) => (
                    <li key={idx} className="text-xs sm:text-sm font-semibold text-neutral-900 flex items-start gap-2">
                      <span className="font-mono font-extrabold text-[#E11D48]">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-4 bg-white border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000000] space-y-4">
              <div className="text-center space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-neutral-700">
                  {zoomConfig.status === 'Live Now'
                    ? 'Session Room Is Open'
                    : 'Next Session Countdown'}
                </span>
                <div className="grid grid-cols-4 gap-2 font-mono tabular-nums">
                  {[
                    { label: 'DAYS', val: countdown.days },
                    { label: 'HRS', val: countdown.hours },
                    { label: 'MIN', val: countdown.mins },
                    { label: 'SEC', val: countdown.secs },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="bg-[#FFFDF9] border-2 border-black py-2 px-1 text-center"
                    >
                      <div className="text-xl font-extrabold text-black">
                        {String(unit.val).padStart(2, '0')}
                      </div>
                      <div className="text-[10px] font-bold text-neutral-600">{unit.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={zoomConfig.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn w-full bg-[#E11D48] text-white py-3 px-4 text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4" />
                <span>One-Tap Join Zoom</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-[11px] font-bold text-center text-neutral-600">
                Opens official Zoom room directly. No email registration needed.
              </p>
            </div>
          </div>
        </div>

        {/* Optional Custom AI Setup CTA directly below Zoom Card */}
        <div className="neo-card bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 shrink-0 bg-[#E0F2FE] border-2 border-black flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <div>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-black">
                Need 1-on-1 AI Workflow Setup for Your Business or Career?
              </h2>
              <p className="text-xs sm:text-sm font-medium text-neutral-700">
                Optional personalized setup for local business owners, resume/portfolio audits, and
                team training.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCustomSetup}
            className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-4 py-2.5 text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Custom Setup
          </button>
        </div>
      </section>

      {/* 2. TN Local Success Wall + Parents & Family Guide */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black">
              Tamil Nadu Local Success Wall
            </h2>
            <p className="text-sm font-medium text-neutral-700 mt-1">
              Real before → change → outcome journeys using 100% free AI courses and tools.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenParentsGuide}
            className="neo-btn-sm bg-[#34D399] text-black px-4 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Parents &amp; Family AI Awareness Guide</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TN_SUCCESS_STORIES.map((story) => (
            <article key={story.id} className="neo-card p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-black">{story.name}</h3>
                  <p className="text-xs font-bold text-neutral-700">{story.roleAndCity}</p>
                </div>

                <div className="space-y-2 text-xs sm:text-sm">
                  <p className="font-medium text-neutral-800">
                    <strong className="text-black">Before:</strong> {story.before}
                  </p>
                  <p className="font-medium text-neutral-800">
                    <strong className="text-black">Change:</strong> {story.change}
                  </p>
                  <div className="bg-[#DCFCE7] border-2 border-black p-2.5 font-bold text-black">
                    Outcome: {story.outcome}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t-2 border-black text-xs font-extrabold text-neutral-700">
                Stack: <span className="text-black">{story.toolsUsed}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. TN Hiring & Workshop Board */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-[#E11D48]" />
              <span>TN Hiring &amp; Free Workshop Board</span>
            </h2>
            <p className="text-sm font-medium text-neutral-700 mt-1">
              Fresher jobs, paid internships, and free weekend AI workshops across Tamil Nadu.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Hiring', 'Free Workshop', 'Internship'] as const).map((type) => {
              const active = listingFilter === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setListingFilter(type)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-extrabold border-2 border-black cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-black text-white shadow-[2px_2px_0px_0px_#E11D48]'
                      : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3.5">
          {sortedListings.length === 0 ? (
            <div className="neo-card p-8 text-center font-bold text-sm">
              No listings in this category yet.
            </div>
          ) : (
            sortedListings.map((item) => (
              <article
                key={item.id}
                className={`neo-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  item.pinned ? 'bg-[#FEF9C3]' : 'bg-white'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.pinned && (
                      <span className="inline-flex items-center gap-1 bg-[#E11D48] text-white border-2 border-black px-2 py-0.5 text-[11px] font-extrabold">
                        <Pin className="w-3 h-3" />
                        {item.sponsoredLabel || 'Pinned Partner'}
                      </span>
                    )}
                    <span className="bg-white border-2 border-black px-2 py-0.5 text-[11px] font-extrabold">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-black">
                      {item.dateOrSalary}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-black">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-neutral-700">
                    <span>{item.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <a
                  href={item.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-4 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>{item.type === 'Free Workshop' ? 'Register Free' : 'Apply Now'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
