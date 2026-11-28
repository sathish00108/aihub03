import React, { useMemo, useState } from 'react';
import { Swords, Trophy, ExternalLink, ArrowLeftRight } from 'lucide-react';
import { AITool, Course } from '../types/hub';

interface CompareSectionProps {
  courses: Course[];
  tools: AITool[];
}

export const CompareSection: React.FC<CompareSectionProps> = ({ courses, tools }) => {
  const [mode, setMode] = useState<'courses' | 'tools'>('courses');
  const [leftCourseId, setLeftCourseId] = useState<string>(courses[0]?.id || '');
  const [rightCourseId, setRightCourseId] = useState<string>(courses[1]?.id || courses[0]?.id || '');
  const [leftToolId, setLeftToolId] = useState<string>(tools[0]?.id || '');
  const [rightToolId, setRightToolId] = useState<string>(tools[1]?.id || tools[0]?.id || '');

  const leftCourse = useMemo(
    () => courses.find((c) => c.id === leftCourseId) || courses[0],
    [courses, leftCourseId]
  );
  const rightCourse = useMemo(
    () => courses.find((c) => c.id === rightCourseId) || courses[1] || courses[0],
    [courses, rightCourseId]
  );

  const leftTool = useMemo(
    () => tools.find((t) => t.id === leftToolId) || tools[0],
    [tools, leftToolId]
  );
  const rightTool = useMemo(
    () => tools.find((t) => t.id === rightToolId) || tools[1] || tools[0],
    [tools, rightToolId]
  );

  const handleSwap = () => {
    if (mode === 'courses') {
      setLeftCourseId(rightCourse?.id || '');
      setRightCourseId(leftCourse?.id || '');
    } else {
      setLeftToolId(rightTool?.id || '');
      setRightToolId(leftTool?.id || '');
    }
  };

  const courseVerdict = useMemo(() => {
    if (!leftCourse || !rightCourse) return null;
    if (leftCourse.id === rightCourse.id) {
      return {
        headline: 'Same Course Selected — Pick Two Different Courses to Battle!',
        detail: 'Choose a different official course on the right dropdown to compare skills, time, and beginner friendliness.',
      };
    }
    const easier = leftCourse.beginnerScore >= rightCourse.beginnerScore ? leftCourse : rightCourse;
    const other = easier.id === leftCourse.id ? rightCourse : leftCourse;
    return {
      headline: `Start with ${easier.provider} (${easier.pocketTime}) if you want the fastest win`,
      detail: `Choose "${easier.title}" for ${easier.bestFor.toLowerCase()}. Pick "${other.title}" instead when you specifically need ${other.sector.toLowerCase()} depth (${other.duration}). Both are 100% free official courses!`,
    };
  }, [leftCourse, rightCourse]);

  const toolVerdict = useMemo(() => {
    if (!leftTool || !rightTool) return null;
    if (leftTool.id === rightTool.id) {
      return {
        headline: 'Same Tool Selected — Pick Two Different AI Tools to Compare!',
        detail: 'Select another free AI tool on the right dropdown to compare free limits, reality checks, and ideal use cases.',
      };
    }
    const freeWinner =
      leftTool.freeTierTag === 'Completely Free' && rightTool.freeTierTag !== 'Completely Free'
        ? leftTool
        : rightTool.freeTierTag === 'Completely Free' && leftTool.freeTierTag !== 'Completely Free'
        ? rightTool
        : leftTool.beginnerScore >= rightTool.beginnerScore
        ? leftTool
        : rightTool;
    const runner = freeWinner.id === leftTool.id ? rightTool : leftTool;
    return {
      headline: `${freeWinner.name} leads for zero-friction starter value`,
      detail: `Pick ${freeWinner.name} (${freeWinner.freeTierTag}) for ${freeWinner.bestFor.toLowerCase()}. Pair it with ${runner.name} when you need ${runner.bestFor.toLowerCase()}—most power users combine both for ₹0.`,
    };
  }, [leftTool, rightTool]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-[#E11D48] text-white border-2 border-black px-2.5 py-0.5 text-xs font-extrabold mb-2">
            <Swords className="w-3.5 h-3.5" />
            <span>Battle Mode Comparator</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
            AI Skill &amp; Course Comparator
          </h1>
          <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1 max-w-2xl">
            Confused between two official courses or two AI tools? Put them head-to-head and get a
            clear, no-fluff verdict.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex bg-white border-2 border-black p-1 shadow-[3px_3px_0px_0px_#000000] self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMode('courses')}
            className={`px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap transition-colors ${
              mode === 'courses' ? 'bg-[#FACC15] text-black border-2 border-black' : 'text-black border-2 border-transparent hover:bg-neutral-100'
            }`}
          >
            Compare Courses
          </button>
          <button
            type="button"
            onClick={() => setMode('tools')}
            className={`px-4 py-2 text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap transition-colors ${
              mode === 'tools' ? 'bg-[#38BDF8] text-black border-2 border-black' : 'text-black border-2 border-transparent hover:bg-neutral-100'
            }`}
          >
            Compare AI Tools
          </button>
        </div>
      </div>

      {/* Selector Bar */}
      <div className="neo-card p-4 sm:p-5">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-extrabold text-black">
              Contender A ({mode === 'courses' ? 'Course 1' : 'Tool 1'})
            </label>
            {mode === 'courses' ? (
              <select
                value={leftCourse?.id || ''}
                onChange={(e) => setLeftCourseId(e.target.value)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.provider}: {c.title}
                  </option>
                ))}
              </select>
            ) : (
              <select
                value={leftTool?.id || ''}
                onChange={(e) => setLeftToolId(e.target.value)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {tools.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.category})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              title="Swap contenders"
              className="neo-btn-sm h-10 w-10 bg-[#FACC15] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-extrabold text-black">
              Contender B ({mode === 'courses' ? 'Course 2' : 'Tool 2'})
            </label>
            {mode === 'courses' ? (
              <select
                value={rightCourse?.id || ''}
                onChange={(e) => setRightCourseId(e.target.value)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.provider}: {c.title}
                  </option>
                ))}
              </select>
            ) : (
              <select
                value={rightTool?.id || ''}
                onChange={(e) => setRightToolId(e.target.value)}
                className="neo-input w-full px-3 py-2.5 text-sm font-bold cursor-pointer"
              >
                {tools.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.category})
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Comparison Matrix */}
      {mode === 'courses' && leftCourse && rightCourse && (
        <div className="neo-card-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-[3px] border-black bg-[#FFFDF9]">
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider w-1/5 border-r-2 border-black">
                    Criteria
                  </th>
                  <th className="p-4 w-2/5 border-r-2 border-black bg-[#FEF9C3]">
                    <span className="inline-block bg-white border border-black px-2 py-0.5 text-[11px] font-extrabold mb-1">
                      {leftCourse.provider}
                    </span>
                    <div className="font-display text-lg font-extrabold text-black leading-snug">
                      {leftCourse.title}
                    </div>
                  </th>
                  <th className="p-4 w-2/5 bg-[#E0F2FE]">
                    <span className="inline-block bg-white border border-black px-2 py-0.5 text-[11px] font-extrabold mb-1">
                      {rightCourse.provider}
                    </span>
                    <div className="font-display text-lg font-extrabold text-black leading-snug">
                      {rightCourse.title}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black text-sm">
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Sector &amp; Level
                  </td>
                  <td className="p-4 font-semibold border-r-2 border-black">
                    {leftCourse.sector} · {leftCourse.level}
                  </td>
                  <td className="p-4 font-semibold">
                    {rightCourse.sector} · {rightCourse.level}
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Time Commitment
                  </td>
                  <td className="p-4 font-mono font-bold tabular-nums border-r-2 border-black">
                    {leftCourse.duration} ({leftCourse.pocketTime})
                  </td>
                  <td className="p-4 font-mono font-bold tabular-nums">
                    {rightCourse.duration} ({rightCourse.pocketTime})
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Beginner Friendliness
                  </td>
                  <td className="p-4 border-r-2 border-black">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-4 bg-neutral-100 border-2 border-black">
                        <div
                          className="h-full bg-[#34D399]"
                          style={{ width: `${leftCourse.beginnerScore * 10}%` }}
                        />
                      </div>
                      <span className="font-mono font-extrabold tabular-nums">
                        {leftCourse.beginnerScore}/10
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-4 bg-neutral-100 border-2 border-black">
                        <div
                          className="h-full bg-[#38BDF8]"
                          style={{ width: `${rightCourse.beginnerScore * 10}%` }}
                        />
                      </div>
                      <span className="font-mono font-extrabold tabular-nums">
                        {rightCourse.beginnerScore}/10
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Core Skills Learned
                  </td>
                  <td className="p-4 font-medium border-r-2 border-black">
                    {leftCourse.skills.join(' · ')}
                  </td>
                  <td className="p-4 font-medium">{rightCourse.skills.join(' · ')}</td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Best Use Case
                  </td>
                  <td className="p-4 font-medium border-r-2 border-black">{leftCourse.bestFor}</td>
                  <td className="p-4 font-medium">{rightCourse.bestFor}</td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Cost &amp; Access
                  </td>
                  <td className="p-4 font-extrabold text-emerald-900 border-r-2 border-black">
                    100% Free • Login on Official Site
                  </td>
                  <td className="p-4 font-extrabold text-emerald-900">
                    100% Free • Login on Official Site
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">Launch</td>
                  <td className="p-4 border-r-2 border-black">
                    <a
                      href={leftCourse.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-sm inline-flex items-center gap-1.5 bg-black text-white hover:bg-[#E11D48] px-4 py-2 text-xs font-extrabold"
                    >
                      <span>Start {leftCourse.provider} Course</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-4">
                    <a
                      href={rightCourse.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-sm inline-flex items-center gap-1.5 bg-black text-white hover:bg-[#E11D48] px-4 py-2 text-xs font-extrabold"
                    >
                      <span>Start {rightCourse.provider} Course</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {courseVerdict && (
            <div className="bg-[#DCFCE7] border-t-[3px] border-black p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
              <div className="h-11 w-11 shrink-0 bg-[#FACC15] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center">
                <Trophy className="w-6 h-6 text-black" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wide text-black">
                  Best Choice Verdict
                </span>
                <h3 className="font-display text-xl font-extrabold text-black">
                  {courseVerdict.headline}
                </h3>
                <p className="text-sm font-medium text-neutral-900 leading-relaxed">
                  {courseVerdict.detail}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'tools' && leftTool && rightTool && (
        <div className="neo-card-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-[3px] border-black bg-[#FFFDF9]">
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider w-1/5 border-r-2 border-black">
                    Criteria
                  </th>
                  <th className="p-4 w-2/5 border-r-2 border-black bg-[#FEF9C3]">
                    <span className="inline-block bg-white border border-black px-2 py-0.5 text-[11px] font-extrabold mb-1">
                      {leftTool.category}
                    </span>
                    <div className="font-display text-lg font-extrabold text-black">
                      {leftTool.name}
                    </div>
                  </th>
                  <th className="p-4 w-2/5 bg-[#E0F2FE]">
                    <span className="inline-block bg-white border border-black px-2 py-0.5 text-[11px] font-extrabold mb-1">
                      {rightTool.category}
                    </span>
                    <div className="font-display text-lg font-extrabold text-black">
                      {rightTool.name}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-black text-sm">
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Free Tier Tag
                  </td>
                  <td className="p-4 font-extrabold border-r-2 border-black">
                    {leftTool.freeTierTag}
                  </td>
                  <td className="p-4 font-extrabold">{rightTool.freeTierTag}</td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Free Tier Limits
                  </td>
                  <td className="p-4 font-medium border-r-2 border-black">
                    {leftTool.freeLimitSummary}
                  </td>
                  <td className="p-4 font-medium">{rightTool.freeLimitSummary}</td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Beginner Friendliness
                  </td>
                  <td className="p-4 border-r-2 border-black">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-4 bg-neutral-100 border-2 border-black">
                        <div
                          className="h-full bg-[#34D399]"
                          style={{ width: `${leftTool.beginnerScore * 10}%` }}
                        />
                      </div>
                      <span className="font-mono font-extrabold tabular-nums">
                        {leftTool.beginnerScore}/10
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-4 bg-neutral-100 border-2 border-black">
                        <div
                          className="h-full bg-[#38BDF8]"
                          style={{ width: `${rightTool.beginnerScore * 10}%` }}
                        />
                      </div>
                      <span className="font-mono font-extrabold tabular-nums">
                        {rightTool.beginnerScore}/10
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    No-Hype Reality Check
                  </td>
                  <td className="p-4 font-medium border-r-2 border-black">
                    {leftTool.realityCheck}
                  </td>
                  <td className="p-4 font-medium">{rightTool.realityCheck}</td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Best Use Case
                  </td>
                  <td className="p-4 font-medium border-r-2 border-black">{leftTool.bestFor}</td>
                  <td className="p-4 font-medium">{rightTool.bestFor}</td>
                </tr>
                <tr>
                  <td className="p-4 font-extrabold bg-[#FFFDF9] border-r-2 border-black">
                    Try Free
                  </td>
                  <td className="p-4 border-r-2 border-black">
                    <a
                      href={leftTool.toolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-sm inline-flex items-center gap-1.5 bg-black text-white hover:bg-[#E11D48] px-4 py-2 text-xs font-extrabold"
                    >
                      <span>Open {leftTool.name}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-4">
                    <a
                      href={rightTool.toolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-sm inline-flex items-center gap-1.5 bg-black text-white hover:bg-[#E11D48] px-4 py-2 text-xs font-extrabold"
                    >
                      <span>Open {rightTool.name}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {toolVerdict && (
            <div className="bg-[#DCFCE7] border-t-[3px] border-black p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
              <div className="h-11 w-11 shrink-0 bg-[#FACC15] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center">
                <Trophy className="w-6 h-6 text-black" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wide text-black">
                  Best Choice Verdict
                </span>
                <h3 className="font-display text-xl font-extrabold text-black">
                  {toolVerdict.headline}
                </h3>
                <p className="text-sm font-medium text-neutral-900 leading-relaxed">
                  {toolVerdict.detail}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
