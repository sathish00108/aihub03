import React, { useMemo, useState } from 'react';
import {
  Target,
  Clock,
  ExternalLink,
  CheckSquare,
  Square,
  ArrowRight,
  Award,
} from 'lucide-react';
import { AITool, Course, PocketTime } from '../types/hub';
import { GOAL_COMBOS, SEVEN_DAY_PLAN } from '../data/seedData';

interface GoalFinderSectionProps {
  courses: Course[];
  tools: AITool[];
  completedDays: number[];
  onToggleDay: (day: number) => void;
}

const POCKET_CHIPS: PocketTime[] = ['10 Mins', '30 Mins', '1 Hour', 'Weekend'];

export const GoalFinderSection: React.FC<GoalFinderSectionProps> = ({
  courses,
  tools,
  completedDays,
  onToggleDay,
}) => {
  const [selectedGoalId, setSelectedGoalId] = useState<string>(GOAL_COMBOS[0].id);
  const [selectedPocket, setSelectedPocket] = useState<PocketTime>('10 Mins');

  const activeGoal = useMemo(
    () => GOAL_COMBOS.find((g) => g.id === selectedGoalId) || GOAL_COMBOS[0],
    [selectedGoalId]
  );

  const pairedCourse = useMemo(
    () => courses.find((c) => c.id === activeGoal.courseId) || courses[0],
    [courses, activeGoal]
  );

  const pairedTools = useMemo(() => {
    const matched = activeGoal.toolIds
      .map((id) => tools.find((t) => t.id === id))
      .filter((t): t is AITool => Boolean(t));
    return matched.length > 0 ? matched : tools.slice(0, 2);
  }, [tools, activeGoal]);

  const pocketCourses = useMemo(
    () => courses.filter((c) => c.pocketTime === selectedPocket),
    [courses, selectedPocket]
  );

  const progressPct = Math.round((completedDays.length / SEVEN_DAY_PLAN.length) * 100);

  return (
    <div className="space-y-10">
      {/* Part 1: Interactive "I Want To..." Goal Selector */}
      <section className="space-y-5">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
            Smart Goal &amp; Pocket-Time Finder
          </h1>
          <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1 max-w-2xl">
            Stop wondering where to start. Pick your immediate goal below to get an instant{' '}
            <strong>Free Course + Free Tool Combo</strong>.
          </p>
        </div>

        <div className="neo-card-lg p-5 sm:p-7 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#E11D48]" />
              <h2 className="font-display text-xl font-extrabold">I Want To...</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {GOAL_COMBOS.map((goal) => {
                const isSelected = goal.id === activeGoal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoalId(goal.id)}
                    className={`p-4 text-left border-2 border-black cursor-pointer transition-transform active:translate-x-[2px] active:translate-y-[2px] ${
                      isSelected
                        ? 'bg-[#FACC15] shadow-[4px_4px_0px_0px_#000000]'
                        : 'bg-[#FFFDF9] hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-extrabold text-base text-black">
                        {goal.label}
                      </span>
                      <span className="font-mono text-[11px] font-bold bg-white border border-black px-1.5 py-0.5 shrink-0">
                        {goal.timeNeeded}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-neutral-800 mt-1.5">{goal.tagline}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Combo Output */}
          <div className="pt-6 border-t-2 border-black grid lg:grid-cols-12 gap-6 items-start">
            {/* Step-by-step action plan */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-[#E11D48] text-white border-2 border-black px-3 py-1 text-xs font-extrabold">
                Recommended Action Stack
              </div>
              <h3 className="font-display text-2xl font-extrabold text-black">
                {activeGoal.label}
              </h3>
              <ol className="space-y-3">
                {activeGoal.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="h-6 w-6 shrink-0 bg-black text-white font-mono text-xs font-extrabold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm font-semibold text-neutral-900 leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Paired Course + Tools */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {pairedCourse && (
                <div className="bg-[#DCFCE7] border-2 border-black p-4 shadow-[4px_4px_0px_0px_#000000] flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block bg-white border-2 border-black px-2 py-0.5 text-[11px] font-extrabold">
                      Paired Official Course • {pairedCourse.provider}
                    </span>
                    <h4 className="font-display text-lg font-extrabold leading-snug">
                      {pairedCourse.title}
                    </h4>
                    <p className="text-xs font-bold text-neutral-800">
                      {pairedCourse.duration} · {pairedCourse.level}
                    </p>
                  </div>
                  <a
                    href={pairedCourse.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] py-2 px-3 text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Start Free Course</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="bg-[#E0F2FE] border-2 border-black p-4 shadow-[4px_4px_0px_0px_#000000] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="inline-block bg-white border-2 border-black px-2 py-0.5 text-[11px] font-extrabold">
                    Paired Free Tools ({pairedTools.length})
                  </span>
                  <div className="space-y-2.5">
                    {pairedTools.map((t) => (
                      <div
                        key={t.id}
                        className="bg-white border-2 border-black p-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold truncate">{t.name}</p>
                          <p className="text-[11px] font-bold text-neutral-700">{t.freeTierTag}</p>
                        </div>
                        <a
                          href={t.toolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 bg-[#FACC15] border-2 border-black text-xs font-extrabold inline-flex items-center gap-1 shrink-0 hover:bg-black hover:text-white transition-colors"
                        >
                          Open
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: Pocket-Time Study Filter Chips */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-black flex items-center gap-2">
              <Clock className="w-6 h-6 text-[#E11D48]" />
              <span>Pocket-Time Study Finder</span>
            </h2>
            <p className="text-sm font-medium text-neutral-700">
              Only have a bus ride or tea break? Filter official free courses by exact time
              available.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {POCKET_CHIPS.map((chip) => {
              const active = selectedPocket === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSelectedPocket(chip)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold border-2 border-black cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#E11D48] text-white shadow-[3px_3px_0px_0px_#000000]'
                      : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pocketCourses.length === 0 ? (
            <div className="neo-card p-6 md:col-span-3 text-center font-bold text-sm">
              No courses currently tagged for {selectedPocket}. Add one anytime in Admin Dashboard!
            </div>
          ) : (
            pocketCourses.map((course) => (
              <div
                key={course.id}
                className="neo-card p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="bg-[#FEF3C7] border border-black px-2 py-0.5">
                      {course.provider}
                    </span>
                    <span className="font-mono">{course.duration}</span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs font-medium text-neutral-700 leading-relaxed">
                    {course.summary}
                  </p>
                </div>
                <a
                  href={course.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] py-2 px-3 text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                >
                  <span>Launch Official Course</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Part 3: 7-Day Fear-to-Skill Starter Plan */}
      <section className="neo-card-lg p-5 sm:p-7 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#34D399] border-2 border-black px-2.5 py-0.5 text-xs font-extrabold mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>Interactive Checklist • Auto-Saved Locally</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-black">
              7-Day “Fear-to-Skill” Starter Plan
            </h2>
            <p className="text-sm font-medium text-neutral-700 mt-1">
              Tick off one small 15-minute mission each day. Zero technical jargon.
            </p>
          </div>

          <div className="w-full md:w-64 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold font-mono tabular-nums">
              <span>PROGRESS</span>
              <span>
                {completedDays.length} / {SEVEN_DAY_PLAN.length} DAYS ({progressPct}%)
              </span>
            </div>
            <div className="h-5 w-full bg-[#FFFDF9] border-2 border-black overflow-hidden">
              <div
                className="h-full bg-[#34D399] border-r-2 border-black transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {SEVEN_DAY_PLAN.map((item) => {
            const done = completedDays.includes(item.day);
            return (
              <button
                key={item.day}
                type="button"
                onClick={() => onToggleDay(item.day)}
                className={`p-4 text-left border-2 border-black flex items-start gap-3.5 cursor-pointer transition-colors ${
                  done
                    ? 'bg-[#DCFCE7] shadow-[2px_2px_0px_0px_#000000]'
                    : 'bg-white hover:bg-[#FFFDF9] shadow-[4px_4px_0px_0px_#000000]'
                }`}
              >
                <span className="mt-0.5 shrink-0 text-black">
                  {done ? (
                    <CheckSquare className="w-5 h-5 text-black fill-[#34D399]" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </span>
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display font-extrabold text-base ${
                        done ? 'line-through text-neutral-700' : 'text-black'
                      }`}
                    >
                      Day {item.day}: {item.title}
                    </span>
                    <span className="font-mono text-[11px] font-bold bg-white border border-black px-1.5 py-0.5 shrink-0">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed">
                    {item.mission}
                  </p>
                  <p className="text-[11px] font-extrabold text-neutral-700">
                    Suggested: {item.toolHint}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
