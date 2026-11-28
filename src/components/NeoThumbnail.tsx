import React, { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Code2,
  Megaphone,
  Palette,
  Zap,
  Mic,
  Presentation,
  Search,
  Sparkles,
  FileText,
  Cloud,
  Database,
  GraduationCap,
  HeartPulse,
  Bot,
} from 'lucide-react';

interface NeoThumbnailProps {
  title: string;
  badgeLeft: string;
  badgeRight?: string;
  variantKey: string;
  imageUrl?: string;
  aspect?: 'video' | 'compact';
}

const PALETTE_MAP: Record<string, { bg: string; accent: string; pattern: string }> = {
  // Providers
  OpenAI: { bg: '#DCFCE7', accent: '#34D399', pattern: '#000000' },
  Anthropic: { bg: '#FEF3C7', accent: '#FACC15', pattern: '#000000' },
  Google: { bg: '#E0F2FE', accent: '#38BDF8', pattern: '#000000' },
  Microsoft: { bg: '#FCE7F3', accent: '#E11D48', pattern: '#000000' },
  IBM: { bg: '#EDE9FE', accent: '#38BDF8', pattern: '#000000' },
  AWS: { bg: '#FFEDD5', accent: '#FACC15', pattern: '#000000' },
  'DeepLearning.AI': { bg: '#FFE4E6', accent: '#E11D48', pattern: '#000000' },
  'University of Helsinki': { bg: '#DBEAFE', accent: '#38BDF8', pattern: '#000000' },
  'Hugging Face': { bg: '#FEF9C3', accent: '#FACC15', pattern: '#000000' },
  Kaggle: { bg: '#CFFAFE', accent: '#38BDF8', pattern: '#000000' },
  'Kaggle & Google': { bg: '#D1FAE5', accent: '#34D399', pattern: '#000000' },
  Cisco: { bg: '#E0F2FE', accent: '#38BDF8', pattern: '#000000' },
  'HubSpot Academy': { bg: '#FFEDD5', accent: '#E11D48', pattern: '#000000' },
  'HP LIFE': { bg: '#E0E7FF', accent: '#38BDF8', pattern: '#000000' },
  'Salesforce Trailhead': { bg: '#CCFBF1', accent: '#34D399', pattern: '#000000' },
  'Semrush Academy': { bg: '#FEF3C7', accent: '#E11D48', pattern: '#000000' },
  Canva: { bg: '#F3E8FF', accent: '#38BDF8', pattern: '#000000' },
  'IBM & Adobe': { bg: '#FFE4E6', accent: '#FACC15', pattern: '#000000' },
  // Sectors & Tool Categories
  'General AI & Prompting': { bg: '#FEF9C3', accent: '#FACC15', pattern: '#000000' },
  'Coding & AI Agents': { bg: '#E0F2FE', accent: '#38BDF8', pattern: '#000000' },
  'Data Science & ML': { bg: '#DCFCE7', accent: '#34D399', pattern: '#000000' },
  'Business & Marketing': { bg: '#FFE4E6', accent: '#E11D48', pattern: '#000000' },
  'Cloud & Infrastructure': { bg: '#EDE9FE', accent: '#38BDF8', pattern: '#000000' },
  'Design & Creative AI': { bg: '#FFEDD5', accent: '#FACC15', pattern: '#000000' },
  'Education & Students': { bg: '#CCFBF1', accent: '#34D399', pattern: '#000000' },
  'Healthcare & Specialized': { bg: '#FCE7F3', accent: '#E11D48', pattern: '#000000' },
  // Tool Sectors
  'General AI & Research': { bg: '#FEF9C3', accent: '#FACC15', pattern: '#000000' },
  'Coding & Developer AI': { bg: '#E0F2FE', accent: '#38BDF8', pattern: '#000000' },
  'Design & Visual AI': { bg: '#FFE4E6', accent: '#E11D48', pattern: '#000000' },
  'Video, Audio & Voice AI': { bg: '#FFEDD5', accent: '#FACC15', pattern: '#000000' },
  'Business, Productivity & Edu': { bg: '#CCFBF1', accent: '#34D399', pattern: '#000000' },
  'Cloud, Security & Specialized': { bg: '#EDE9FE', accent: '#38BDF8', pattern: '#000000' },
  Writing: { bg: '#FEF9C3', accent: '#FACC15', pattern: '#000000' },
  'Image & Design': { bg: '#FFE4E6', accent: '#E11D48', pattern: '#000000' },
  'Video & Audio': { bg: '#E0F2FE', accent: '#38BDF8', pattern: '#000000' },
  Presentations: { bg: '#D1FAE5', accent: '#34D399', pattern: '#000000' },
  'Data & Research': { bg: '#DBEAFE', accent: '#38BDF8', pattern: '#000000' },
  'Voice & Tamil': { bg: '#FEF08A', accent: '#FACC15', pattern: '#000000' },
  Sponsor: { bg: '#FFE4E6', accent: '#E11D48', pattern: '#000000' },
};

function getVariantIcon(variantKey: string) {
  switch (variantKey) {
    case 'Business & Marketing':
    case 'HubSpot Academy':
    case 'Semrush Academy':
      return Megaphone;
    case 'Design & Creative AI':
    case 'Design & Visual AI':
    case 'Image & Design':
    case 'Canva':
    case 'IBM & Adobe':
      return Palette;
    case 'Coding & AI Agents':
    case 'Coding & Developer AI':
    case 'Hugging Face':
    case 'DeepLearning.AI':
      return Code2;
    case 'Data Science & ML':
    case 'Kaggle':
    case 'Kaggle & Google':
    case 'Cisco':
      return Database;
    case 'Cloud & Infrastructure':
    case 'Cloud, Security & Specialized':
    case 'AWS':
      return Cloud;
    case 'Education & Students':
    case 'University of Helsinki':
      return GraduationCap;
    case 'Healthcare & Specialized':
      return HeartPulse;
    case 'HP LIFE':
    case 'Salesforce Trailhead':
    case 'Business, Productivity & Edu':
      return Briefcase;
    case 'General AI & Prompting':
    case 'General AI & Research':
    case 'OpenAI':
    case 'Anthropic':
      return Bot;
    case 'Presentations':
      return Presentation;
    case 'Data & Research':
      return Search;
    case 'Voice & Tamil':
    case 'Video, Audio & Voice AI':
      return Mic;
    case 'Writing':
      return FileText;
    case 'Sponsor':
      return Sparkles;
    case 'Microsoft':
    case 'Google':
    case 'IBM':
      return Zap;
    default:
      return BookOpen;
  }
}

export const NeoThumbnail: React.FC<NeoThumbnailProps> = ({
  title,
  badgeLeft,
  badgeRight = '100% FREE',
  variantKey,
  imageUrl,
  aspect = 'video',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const colors = PALETTE_MAP[variantKey] || { bg: '#FEF9C3', accent: '#FACC15', pattern: '#000000' };
  const IconComponent = getVariantIcon(variantKey);
  const heightClass = aspect === 'compact' ? 'h-32' : 'aspect-video';
  const patternId = `dots-${variantKey.replace(/[^a-zA-Z0-9]/g, '')}`;

  const hasValidImage = Boolean(imageUrl && imageUrl.trim().length > 4 && !imgFailed);

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden border-b-2 border-black select-none`}
      style={{ backgroundColor: colors.bg }}
    >
      {hasValidImage ? (
        <>
          <img
            src={imageUrl}
            alt={title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        </>
      ) : (
        <div className="relative h-full w-full p-4 flex flex-col justify-between">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.5" fill={colors.pattern} />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 border-2 border-black rotate-12"
            style={{ backgroundColor: colors.accent }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-2.5 py-1 text-xs font-extrabold tracking-tight shadow-[2px_2px_0px_0px_#000000] whitespace-nowrap max-w-[65%] truncate">
              <IconComponent className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{badgeLeft}</span>
            </span>
            {badgeRight && (
              <span className="inline-flex items-center bg-[#E11D48] text-white border-2 border-black px-2.5 py-1 text-[11px] font-extrabold tracking-wide shadow-[2px_2px_0px_0px_#000000] whitespace-nowrap shrink-0">
                {badgeRight}
              </span>
            )}
          </div>

          <div className="relative z-10 max-w-[88%]">
            <p className="font-display text-base sm:text-lg font-extrabold leading-tight text-black line-clamp-2">
              {title}
            </p>
          </div>
        </div>
      )}

      {hasValidImage && (
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 bg-white border-2 border-black px-2.5 py-1 text-xs font-extrabold text-black shadow-[2px_2px_0px_0px_#000000] whitespace-nowrap truncate max-w-[65%]">
            {badgeLeft}
          </span>
          {badgeRight && (
            <span className="inline-flex items-center bg-[#E11D48] text-white border-2 border-black px-2.5 py-1 text-[11px] font-extrabold shadow-[2px_2px_0px_0px_#000000] whitespace-nowrap shrink-0">
              {badgeRight}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
