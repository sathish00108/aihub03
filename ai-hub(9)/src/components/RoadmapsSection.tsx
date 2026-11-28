import React, { useMemo, useState } from 'react';
import {
  Map,
  Layers,
  Store,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Mic,
  Lightbulb,
} from 'lucide-react';
import { AITool, Course } from '../types/hub';
import { ROLE_ROADMAPS, WORKFLOW_RECIPES } from '../data/seedData';

interface RoadmapsSectionProps {
  courses: Course[];
  tools: AITool[];
  onOpenCustomSetup: () => void;
}

type SubTab = 'roadmaps' | 'recipes' | 'business';

export const RoadmapsSection: React.FC<RoadmapsSectionProps> = ({
  courses,
  tools,
  onOpenCustomSetup,
}) => {
  const [subTab, setSubTab] = useState<SubTab>('roadmaps');
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string>(ROLE_ROADMAPS[0].id);
  const [bizIdeaInput, setBizIdeaInput] = useState('Homemade Millet Snacks & Gift Boxes');
  const [bizCityInput, setBizCityInput] = useState('Coimbatore');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeRoadmap = useMemo(
    () => ROLE_ROADMAPS.find((r) => r.id === selectedRoadmapId) || ROLE_ROADMAPS[0],
    [selectedRoadmapId]
  );

  const validatorPrompt = `Act as a practical Tamil Nadu small business advisor. I want to test this business idea in ${
    bizCityInput || 'Chennai'
  }: "${bizIdeaInput || 'My Business Idea'}".
Give me a 1-hour zero-budget validation checklist:
1. Top 3 real customer pain points in ${bizCityInput || 'my city'}
2. Suggested starter INR price range & profit margin reality check
3. 5 honest questions to ask 10 local buyers on WhatsApp before investing ₹1
4. A 1-week free Instagram + WhatsApp test launch plan.`;

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
            Career Roadmaps &amp; Workflow “Recipes”
          </h1>
          <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1 max-w-2xl">
            Step-by-step progression paths, 3-tool real-world recipes, and dedicated Tamil Nadu
            Small Business &amp; Voice AI packs.
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="inline-flex flex-wrap bg-white border-2 border-black p-1 shadow-[3px_3px_0px_0px_#000000] self-start lg:self-auto gap-1">
          <button
            type="button"
            onClick={() => setSubTab('roadmaps')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              subTab === 'roadmaps'
                ? 'bg-[#FACC15] border-2 border-black'
                : 'border-2 border-transparent hover:bg-neutral-100'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>Role Roadmaps</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('recipes')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              subTab === 'recipes'
                ? 'bg-[#38BDF8] border-2 border-black'
                : 'border-2 border-transparent hover:bg-neutral-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>3-Tool Recipes</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('business')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              subTab === 'business'
                ? 'bg-[#34D399] border-2 border-black'
                : 'border-2 border-transparent hover:bg-neutral-100'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Small Biz &amp; Tamil AI</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: Role Roadmaps */}
      {subTab === 'roadmaps' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {ROLE_ROADMAPS.map((rm) => {
              const active = rm.id === activeRoadmap.id;
              return (
                <button
                  key={rm.id}
                  type="button"
                  onClick={() => setSelectedRoadmapId(rm.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-extrabold border-2 border-black cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-black text-white shadow-[3px_3px_0px_0px_#E11D48]'
                      : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                  }`}
                >
                  {rm.role}
                </button>
              );
            })}
          </div>

          <div className="neo-card-lg p-5 sm:p-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold">{activeRoadmap.role}</h2>
              <p className="text-sm font-medium text-neutral-700 mt-1">{activeRoadmap.tagline}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {activeRoadmap.stages.map((stage, idx) => {
                const course = courses.find((c) => c.id === stage.courseId) || courses[idx % courses.length];
                const tool = tools.find((t) => t.id === stage.toolId) || tools[idx % tools.length];
                const bg =
                  stage.level === 'Beginner'
                    ? 'bg-[#DCFCE7]'
                    : stage.level === 'Intermediate'
                    ? 'bg-[#FEF9C3]'
                    : 'bg-[#E0F2FE]';

                return (
                  <div
                    key={stage.level}
                    className={`${bg} border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000000] flex flex-col justify-between space-y-4`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="bg-black text-white px-2.5 py-0.5 text-xs font-extrabold">
                          Stage {idx + 1} · {stage.level}
                        </span>
                        <span className="font-mono text-xs font-extrabold">{stage.duration}</span>
                      </div>

                      <h3 className="font-display text-lg font-extrabold leading-snug text-black">
                        {stage.goal}
                      </h3>

                      <div className="bg-white border-2 border-black p-3 space-y-1">
                        <span className="text-[11px] font-extrabold uppercase text-neutral-600">
                          Target Deliverable
                        </span>
                        <p className="text-xs font-bold text-black">{stage.deliverable}</p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      {course && (
                        <a
                          href={course.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-white hover:bg-black hover:text-white border-2 border-black px-3 py-2 text-xs font-extrabold flex items-center justify-between gap-2 transition-colors"
                        >
                          <span className="truncate">Course: {course.provider}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      )}
                      {tool && (
                        <a
                          href={tool.toolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-black text-white hover:bg-[#E11D48] border-2 border-black px-3 py-2 text-xs font-extrabold flex items-center justify-between gap-2 transition-colors"
                        >
                          <span className="truncate">Tool: {tool.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: 3-Tool Workflow Recipes */}
      {subTab === 'recipes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {WORKFLOW_RECIPES.map((recipe) => (
            <article key={recipe.id} className="neo-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="inline-block bg-[#FEF3C7] border border-black px-2 py-0.5 text-[11px] font-extrabold mb-1.5">
                    {recipe.audience}
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-black">
                    {recipe.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-neutral-700 mt-0.5">
                    Outcome: <strong className="text-black">{recipe.outcome}</strong>
                  </p>
                </div>
                <span className="font-mono text-xs font-extrabold bg-[#34D399] border-2 border-black px-2.5 py-1 shrink-0">
                  {recipe.totalTime}
                </span>
              </div>

              <div className="space-y-3">
                {recipe.steps.map((step, i) => (
                  <div key={step.stepNumber} className="flex items-start gap-3">
                    <div className="flex flex-col items-center shrink-0">
                      <span className="h-7 w-7 bg-black text-white font-mono text-xs font-extrabold flex items-center justify-center">
                        {step.stepNumber}
                      </span>
                      {i < recipe.steps.length - 1 && (
                        <div className="w-0.5 h-6 bg-black my-1" />
                      )}
                    </div>
                    <div className="flex-1 bg-[#FFFDF9] border-2 border-black p-3">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#E11D48]">
                        <span>{step.toolName}</span>
                        <ArrowRight className="w-3 h-3 text-black" />
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-black mt-0.5">
                        {step.action}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* SUB-TAB 3: Small Business & Tamil/Voice Corner */}
      {subTab === 'business' && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Card 1: AI Small Business Starter Kit */}
            <article className="neo-card p-5 sm:p-6 flex flex-col justify-between space-y-4 bg-[#FFFDF9]">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 bg-[#FACC15] border-2 border-black px-2.5 py-1 text-xs font-extrabold">
                  <Store className="w-3.5 h-3.5" />
                  Zero-Budget Launch Pack
                </span>
                <h2 className="font-display text-2xl font-extrabold">
                  AI Small Business Starter Kit
                </h2>
                <p className="text-sm font-medium text-neutral-800 leading-relaxed">
                  Built for home bakers, boutiques, tuition centers, textile shops, and local
                  service founders across Tamil Nadu.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm font-bold text-black pt-1">
                  <li>1. Brand Logo &amp; Shop Board → Canva Free</li>
                  <li>2. Tamil + English WhatsApp Catalog → ChatGPT + Bhashini</li>
                  <li>3. Daily Offer &amp; Festival Flyers → Canva Magic Tools</li>
                  <li>4. Simple Expense &amp; Margin Sheet → Google Gemini + Sheets</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={onOpenCustomSetup}
                className="neo-btn-sm w-full bg-[#E11D48] text-white py-2.5 px-4 text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                Need 1-on-1 Business AI Setup?
              </button>
            </article>

            {/* Card 2: Interactive 1-Hour Business Idea Validator */}
            <article className="neo-card p-5 sm:p-6 flex flex-col justify-between space-y-4 bg-white">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 bg-[#38BDF8] border-2 border-black px-2.5 py-1 text-xs font-extrabold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Interactive Validator
                </span>
                <h2 className="font-display text-2xl font-extrabold">
                  1-Hour Business Idea Validator
                </h2>
                <p className="text-xs sm:text-sm font-medium text-neutral-700">
                  Enter your idea &amp; city to generate a ready-to-paste market test prompt for
                  Perplexity or ChatGPT before spending ₹1.
                </p>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={bizIdeaInput}
                    onChange={(e) => setBizIdeaInput(e.target.value)}
                    placeholder="e.g., Cold-Pressed Oil Delivery"
                    className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={bizCityInput}
                    onChange={(e) => setBizCityInput(e.target.value)}
                    placeholder="City (e.g., Madurai, Salem, Chennai)"
                    className="neo-input w-full px-3 py-2 text-xs sm:text-sm font-bold"
                  />
                </div>

                <div className="bg-[#FFFDF9] border-2 border-black p-3 font-mono text-[11px] leading-relaxed text-neutral-800 whitespace-pre-wrap max-h-36 overflow-y-auto">
                  {validatorPrompt}
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyText('biz-validator', validatorPrompt)}
                className={`neo-btn-sm w-full py-2.5 px-4 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  copiedId === 'biz-validator' ? 'bg-[#34D399] text-black' : 'bg-black text-white'
                }`}
              >
                {copiedId === 'biz-validator' ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied! Paste into Perplexity or ChatGPT</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Custom Validator Prompt</span>
                  </>
                )}
              </button>
            </article>

            {/* Card 3: Tamil & Voice AI Corner */}
            <article className="neo-card p-5 sm:p-6 flex flex-col justify-between space-y-4 bg-[#DCFCE7]">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 bg-white border-2 border-black px-2.5 py-1 text-xs font-extrabold">
                  <Mic className="w-3.5 h-3.5 text-[#E11D48]" />
                  Tamil &amp; Tanglish Friendly
                </span>
                <h2 className="font-display text-2xl font-extrabold">
                  Tamil &amp; Voice AI Corner
                </h2>
                <p className="text-sm font-medium text-neutral-900 leading-relaxed">
                  Not comfortable typing long English prompts? Speak naturally in Tamil and let
                  free AI tools write professional English &amp; Tamil messages for you.
                </p>

                <div className="bg-white border-2 border-black p-3 space-y-2">
                  <p className="text-xs font-extrabold">Copy-Paste Tanglish Helper Prompt:</p>
                  <p className="font-mono text-[11px] text-neutral-800 leading-relaxed">
                    “Naan solra point-a clean professional English email-aa maathi kudu, plus short
                    Tamil WhatsApp version-um kudu. Tone polite-aa irukkanum:”
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'tanglish-prompt',
                      'Naan solra point-a clean professional English email-aa maathi kudu, plus short Tamil WhatsApp version-um kudu. Tone polite-aa irukkanum:'
                    )
                  }
                  className="neo-btn-sm w-full bg-[#FACC15] text-black py-2 px-3 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'tanglish-prompt' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied Tanglish Prompt!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Tanglish Prompt</span>
                    </>
                  )}
                </button>
                <a
                  href="https://bhashini.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-sm w-full bg-black text-white py-2 px-3 text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                >
                  <span>Open Bhashini Voice AI (Free)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
};
