import React, { useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  AlertTriangle,
  KeyRound,
  LayoutGrid,
  List,
  X,
  Globe,
  Sparkles,
} from 'lucide-react';
import { AITool, FreeTierTag, ToolCategory, ToolPricingModel } from '../types/hub';
import { TOOL_SECTORS_META } from '../data/toolsDirectory';
import { NeoThumbnail } from './NeoThumbnail';

interface ToolsSectionProps {
  tools: AITool[];
}

const TIER_TAGS: ('All' | FreeTierTag)[] = [
  'All',
  'Completely Free',
  'Daily Free Credits',
  'No Card Needed',
];

function getTierBadgeStyle(tag: FreeTierTag): string {
  switch (tag) {
    case 'Completely Free':
      return 'bg-[#DCFCE7] text-black';
    case 'Daily Free Credits':
      return 'bg-[#FEF9C3] text-black';
    case 'No Card Needed':
      return 'bg-[#E0F2FE] text-black';
  }
}

function getPricingBadgeStyle(model: ToolPricingModel): string {
  return model === 'Free & Open-Source'
    ? 'bg-[#34D399] text-black'
    : 'bg-[#FACC15] text-black';
}

function formatHost(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export const ToolsSection: React.FC<ToolsSectionProps> = ({ tools }) => {
  const [selectedPricing, setSelectedPricing] = useState<'All' | ToolPricingModel>('All');
  const [selectedSector, setSelectedSector] = useState<'All' | ToolCategory>('All');
  const [selectedTier, setSelectedTier] = useState<'All' | FreeTierTag>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'directory'>('cards');
  const [expandedSectors, setExpandedSectors] = useState<Record<string, boolean>>({});
  const [openVaultIds, setOpenVaultIds] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const pricingCounts = useMemo(() => {
    let freeCount = 0;
    let freemiumCount = 0;
    for (const t of tools) {
      if (t.pricingModel === 'Freemium') freemiumCount += 1;
      else freeCount += 1;
    }
    return { total: tools.length, free: freeCount, freemium: freemiumCount };
  }, [tools]);

  // Sector counts dynamically reflect the active Pricing Part selection
  const sectorCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of tools) {
      if (selectedPricing !== 'All' && t.pricingModel !== selectedPricing) continue;
      counts[t.category] = (counts[t.category] || 0) + 1;
    }
    return counts;
  }, [tools, selectedPricing]);

  const activePartTotal = useMemo(() => {
    if (selectedPricing === 'All') return pricingCounts.total;
    if (selectedPricing === 'Free & Open-Source') return pricingCounts.free;
    return pricingCounts.freemium;
  }, [selectedPricing, pricingCounts]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (selectedPricing !== 'All' && t.pricingModel !== selectedPricing) return false;
      if (selectedSector !== 'All' && t.category !== selectedSector) return false;
      if (selectedTier !== 'All' && t.freeTierTag !== selectedTier) return false;
      if (
        q &&
        !t.name.toLowerCase().includes(q) &&
        !t.description.toLowerCase().includes(q) &&
        !t.realityCheck.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q) &&
        !t.bestFor.toLowerCase().includes(q) &&
        !t.freeLimitSummary.toLowerCase().includes(q) &&
        !t.toolUrl.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tools, selectedPricing, selectedSector, selectedTier, query]);

  const groupedBySector = useMemo(() => {
    return TOOL_SECTORS_META.map((meta) => ({
      meta,
      items: filteredTools.filter((t) => t.category === meta.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredTools]);

  const hasFilters =
    selectedPricing !== 'All' ||
    selectedSector !== 'All' ||
    selectedTier !== 'All' ||
    query.trim() !== '';

  const clearFilters = () => {
    setSelectedPricing('All');
    setSelectedSector('All');
    setSelectedTier('All');
    setQuery('');
  };

  const toggleExpandSector = (sectorId: string) => {
    setExpandedSectors((prev) => ({ ...prev, [sectorId]: !prev[sectorId] }));
  };

  const toggleVault = (id: string) => {
    setOpenVaultIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const shouldShowAllInSector = (sectorId: string) =>
    selectedSector !== 'All' ||
    selectedPricing !== 'All' ||
    selectedTier !== 'All' ||
    query.trim() !== '' ||
    viewMode === 'directory' ||
    Boolean(expandedSectors[sectorId]);

  const handleCopyPrompt = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  };

  const renderPromptVaultDrawer = (tool: AITool, compact = false) => (
    <div className={`${compact ? 'p-4 bg-[#FFFDF9]' : 'pt-4 border-t-2 border-black'} space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-extrabold text-neutral-800 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
          <span>
            Prompt Vault for {tool.name} — replace bracketed [ ] fields &amp; paste directly:
          </span>
        </p>
        <a
          href={tool.toolUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-extrabold text-[#E11D48] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
        >
          <span>Launch {tool.name}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className={compact ? 'grid md:grid-cols-3 gap-3' : 'space-y-2.5'}>
        {tool.prompts.map((item, idx) => {
          const copyId = `${tool.id}-${idx}`;
          const isCopied = copiedKey === copyId;
          return (
            <div
              key={copyId}
              className="bg-white border-2 border-black p-3 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs sm:text-sm font-extrabold text-black leading-snug">
                    {idx + 1}. {item.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(copyId, item.prompt)}
                    className={`px-2.5 py-1 text-xs font-extrabold border-2 border-black inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      isCopied
                        ? 'bg-[#34D399] text-black'
                        : 'bg-[#FFFDF9] hover:bg-[#FACC15] text-black'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono text-xs text-neutral-800 leading-relaxed whitespace-pre-wrap">
                  {item.prompt}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="space-y-7">
      {/* Header Banner */}
      <div className="neo-card-lg bg-white p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="bg-[#34D399] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
            Part 1: {pricingCounts.free} Free &amp; Open-Source
          </span>
          <span className="bg-[#FACC15] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
            Part 2: {pricingCounts.freemium} Freemium
          </span>
          <span className="bg-[#E0F2FE] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_0px_#000000]">
            {tools.length * 3} Ready-to-Copy Vault Prompts
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black leading-tight">
              {tools.length} AI Tools Directory &amp; Prompt Vault (Sector-Wise)
            </h1>
            <p className="text-sm sm:text-base font-medium text-neutral-700 max-w-3xl leading-relaxed">
              Every tool verified with its direct official link, clear use-case description, honest
              no-hype reality check, and an expandable <strong>Prompt Vault</strong> with 3
              copy-paste prompts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="text-xs sm:text-sm font-extrabold font-mono tabular-nums bg-[#FFFDF9] border-2 border-black px-3 py-2 shadow-[3px_3px_0px_0px_#000000]">
              Showing {filteredTools.length} of {tools.length} Tools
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
      </div>

      {/* Professional Filter & Sector Bar */}
      <div className="neo-card p-4 sm:p-5 space-y-4">
        {/* Row 1: Part 1 / Part 2 Pricing Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedPricing('All')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
              selectedPricing === 'All'
                ? 'bg-black text-white shadow-[3px_3px_0px_0px_#E11D48]'
                : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
            }`}
          >
            All AI Tools ({pricingCounts.total})
          </button>

          <button
            type="button"
            onClick={() => setSelectedPricing('Free & Open-Source')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
              selectedPricing === 'Free & Open-Source'
                ? 'bg-[#34D399] text-black shadow-[3px_3px_0px_0px_#000000]'
                : 'bg-white text-black hover:bg-[#DCFCE7] shadow-[2px_2px_0px_0px_#000000]'
            }`}
          >
            Part 1: 100% Free &amp; Open-Source ({pricingCounts.free})
          </button>

          <button
            type="button"
            onClick={() => setSelectedPricing('Freemium')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
              selectedPricing === 'Freemium'
                ? 'bg-[#FACC15] text-black shadow-[3px_3px_0px_0px_#000000]'
                : 'bg-white text-black hover:bg-[#FEF9C3] shadow-[2px_2px_0px_0px_#000000]'
            }`}
          >
            Part 2: Freemium — Free Tier + Paid ({pricingCounts.freemium})
          </button>
        </div>

        {/* Row 2: Search + Free Tier Tag Dropdown */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-black" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search DeepSeek, NotebookLM, Cursor, Canva, Whisper, Ollama, ComfyUI, ElevenLabs..."
              className="neo-input w-full pl-10 pr-4 py-2.5 text-sm font-semibold placeholder:text-neutral-500"
            />
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filter by Free Access Tag"
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value as 'All' | FreeTierTag)}
              className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
            >
              {TIER_TAGS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier === 'All' ? 'All Free Access Types' : tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 3: 7 Numbered Sector Filter Buttons with Live Counts */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSelectedSector('All')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer transition-transform active:translate-x-[1px] active:translate-y-[1px] ${
              selectedSector === 'All'
                ? 'bg-black text-white shadow-[2px_2px_0px_0px_#E11D48]'
                : 'bg-white text-black hover:bg-[#E0F2FE] shadow-[2px_2px_0px_0px_#000000]'
            }`}
          >
            All 7 Sectors ({activePartTotal})
          </button>

          {TOOL_SECTORS_META.map((sec) => {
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
                    : count === 0
                    ? 'bg-neutral-100 text-neutral-500 border-neutral-400'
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

      {/* Sector-Wise Tools Directory */}
      {groupedBySector.length === 0 ? (
        <div className="neo-card p-10 text-center space-y-3">
          <p className="font-display text-xl font-extrabold">
            No AI tools match your current filter combination.
          </p>
          <p className="text-sm font-medium text-neutral-700">
            Try switching back to All AI Tools or clearing a filter to explore all {tools.length}{' '}
            verified tools.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="neo-btn-sm bg-[#FACC15] px-4 py-2 text-sm font-extrabold cursor-pointer"
          >
            Show All {tools.length} AI Tools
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
                {/* Editorial Sector Header */}
                <div
                  className="border-2 border-black p-4 sm:p-5 shadow-[4px_4px_0px_0px_#000000] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  style={{ backgroundColor: meta.accentBg }}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-extrabold bg-black text-white px-2 py-0.5 tabular-nums">
                        SECTOR {meta.indexLabel}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-black leading-tight">
                        {meta.fullTitle}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-neutral-800 max-w-3xl">
                      {meta.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
                    <span className="font-mono text-xs font-extrabold bg-white border-2 border-black px-3 py-1 tabular-nums whitespace-nowrap">
                      {items.length} {items.length === 1 ? 'Tool' : 'Tools'}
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

                {/* VIEW MODE A: Neo-Brutalist Cards Grid with Prompt Vault */}
                {viewMode === 'cards' ? (
                  <>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
                      {visibleItems.map((tool) => {
                        const vaultOpen = Boolean(openVaultIds[tool.id]);
                        const catalogLabel = tool.catalogNumber
                          ? `#${String(tool.catalogNumber).padStart(3, '0')}`
                          : 'TOOL';
                        const badgeRight = `${catalogLabel} · ${
                          tool.pricingModel === 'Freemium' ? 'FREEMIUM' : 'FREE'
                        }`;

                        return (
                          <article key={tool.id} className="neo-card overflow-hidden">
                            <NeoThumbnail
                              title={tool.name}
                              badgeLeft={tool.category}
                              badgeRight={badgeRight}
                              variantKey={tool.category}
                              imageUrl={tool.thumbnailUrl}
                              aspect="compact"
                            />

                            <div className="p-5 space-y-3.5">
                              {/* Badges & Title */}
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`border-2 border-black px-2 py-0.5 text-[11px] font-extrabold whitespace-nowrap ${getPricingBadgeStyle(
                                      tool.pricingModel
                                    )}`}
                                  >
                                    {tool.pricingModel}
                                  </span>
                                  <span
                                    className={`border-2 border-black px-2 py-0.5 text-[11px] font-extrabold whitespace-nowrap ${getTierBadgeStyle(
                                      tool.freeTierTag
                                    )}`}
                                  >
                                    {tool.freeTierTag}
                                  </span>
                                  <a
                                    href={tool.toolUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-neutral-700 hover:text-[#E11D48] ml-auto truncate max-w-[180px]"
                                    title={tool.toolUrl}
                                  >
                                    <Globe className="w-3 h-3 shrink-0" />
                                    <span className="truncate">{formatHost(tool.toolUrl)}</span>
                                  </a>
                                </div>

                                <h3 className="font-display text-xl font-extrabold text-black leading-snug">
                                  {tool.name}
                                </h3>
                              </div>

                              {/* Clear Description / Use Case */}
                              <p className="text-sm font-semibold text-neutral-900 leading-relaxed">
                                {tool.description}
                              </p>

                              <p className="text-xs font-bold text-neutral-700">
                                Free access: <span className="text-black">{tool.freeLimitSummary}</span>
                              </p>

                              {/* No-Hype Reality Check */}
                              <div className="bg-[#FFFBEB] border-2 border-black p-3 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-extrabold text-black">
                                  <AlertTriangle className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
                                  <span>No-Hype Reality Check</span>
                                </div>
                                <p className="text-xs sm:text-sm font-medium text-neutral-900 leading-relaxed">
                                  {tool.realityCheck}
                                </p>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                                <button
                                  type="button"
                                  onClick={() => toggleVault(tool.id)}
                                  className={`neo-btn-sm flex-1 py-2.5 px-4 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                                    vaultOpen
                                      ? 'bg-[#FACC15] text-black'
                                      : 'bg-white text-black hover:bg-[#FEF9C3]'
                                  }`}
                                >
                                  <KeyRound className="w-4 h-4 shrink-0" />
                                  <span>Prompt Vault ({tool.prompts.length})</span>
                                  {vaultOpen ? (
                                    <ChevronUp className="w-4 h-4 shrink-0" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 shrink-0" />
                                  )}
                                </button>

                                <a
                                  href={tool.toolUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] py-2.5 px-4 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                                >
                                  <span>Open Tool</span>
                                  <ExternalLink className="w-4 h-4 shrink-0" />
                                </a>
                              </div>

                              {/* Expandable Prompt Vault Drawer */}
                              {vaultOpen && renderPromptVaultDrawer(tool, false)}
                            </div>
                          </article>
                        );
                      })}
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
                            Show {hiddenCount} More Tools in {meta.id}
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
                  /* VIEW MODE B: Professional Directory Table with Inline Expandable Prompt Vault */
                  <div className="neo-card overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b-2 border-black bg-[#FFFDF9] text-xs font-extrabold uppercase tracking-wide text-black">
                            <th className="py-3 px-4 w-16 border-r-2 border-black">#</th>
                            <th className="py-3 px-4 w-56 border-r-2 border-black">
                              AI Tool &amp; Model
                            </th>
                            <th className="py-3 px-4 border-r-2 border-black">
                              Description &amp; Use Case
                            </th>
                            <th className="py-3 px-4 w-40 border-r-2 border-black text-center">
                              Prompt Vault
                            </th>
                            <th className="py-3 px-4 w-40 text-right">Official Link</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-black text-sm">
                          {items.map((tool, idx) => {
                            const vaultOpen = Boolean(openVaultIds[tool.id]);
                            return (
                              <React.Fragment key={tool.id}>
                                <tr className="bg-white hover:bg-[#FFFDF9] transition-colors">
                                  <td className="py-3.5 px-4 font-mono text-xs font-extrabold tabular-nums border-r-2 border-black align-top">
                                    {tool.catalogNumber
                                      ? String(tool.catalogNumber).padStart(3, '0')
                                      : String(idx + 1).padStart(3, '0')}
                                  </td>
                                  <td className="py-3.5 px-4 border-r-2 border-black align-top">
                                    <div className="font-display font-extrabold text-sm sm:text-base text-black">
                                      {tool.name}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1 mt-1.5">
                                      <span
                                        className={`border border-black px-1.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap ${getPricingBadgeStyle(
                                          tool.pricingModel
                                        )}`}
                                      >
                                        {tool.pricingModel === 'Freemium'
                                          ? 'Freemium'
                                          : '100% Free'}
                                      </span>
                                      <span
                                        className={`border border-black px-1.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap ${getTierBadgeStyle(
                                          tool.freeTierTag
                                        )}`}
                                      >
                                        {tool.freeTierTag}
                                      </span>
                                    </div>
                                  </td>
                                  <td className="py-3.5 px-4 border-r-2 border-black align-top">
                                    <p className="text-xs sm:text-sm font-semibold text-neutral-900 leading-snug">
                                      {tool.description}
                                    </p>
                                    <p className="text-xs font-medium text-neutral-600 mt-1">
                                      {tool.realityCheck}
                                    </p>
                                  </td>
                                  <td className="py-3.5 px-4 border-r-2 border-black text-center align-top whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => toggleVault(tool.id)}
                                      className={`neo-btn-sm px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                                        vaultOpen
                                          ? 'bg-[#FACC15] text-black'
                                          : 'bg-white text-black hover:bg-[#FEF9C3]'
                                      }`}
                                    >
                                      <KeyRound className="w-3.5 h-3.5" />
                                      <span>{vaultOpen ? 'Hide Vault' : 'Vault (3)'}</span>
                                    </button>
                                  </td>
                                  <td className="py-3.5 px-4 text-right align-top whitespace-nowrap">
                                    <a
                                      href={tool.toolUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5"
                                    >
                                      <span>Open Tool</span>
                                      <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                  </td>
                                </tr>
                                {vaultOpen && (
                                  <tr className="bg-[#FFFDF9]">
                                    <td colSpan={5} className="p-0">
                                      {renderPromptVaultDrawer(tool, true)}
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })}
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
  );
};
