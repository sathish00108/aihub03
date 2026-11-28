import React, { useMemo, useState } from 'react';
import {
  ShieldAlert,
  CheckSquare,
  Square,
  Zap,
  ExternalLink,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import { AITool, Course } from '../types/hub';
import { JOB_SAFETY_ROLES } from '../data/seedData';

interface JobSafetySectionProps {
  courses: Course[];
  tools: AITool[];
}

export const JobSafetySection: React.FC<JobSafetySectionProps> = ({ courses, tools }) => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(JOB_SAFETY_ROLES[1].id);
  const [checkedTaskIds, setCheckedTaskIds] = useState<string[]>(['ad-1', 'ad-2', 'ad-3']);

  const activeRole = useMemo(
    () => JOB_SAFETY_ROLES.find((r) => r.id === selectedRoleId) || JOB_SAFETY_ROLES[0],
    [selectedRoleId]
  );

  const handleSelectRole = (roleId: string) => {
    setSelectedRoleId(roleId);
    const role = JOB_SAFETY_ROLES.find((r) => r.id === roleId);
    if (role) {
      setCheckedTaskIds(role.tasks.slice(0, 3).map((t) => t.id));
    }
  };

  const toggleTask = (taskId: string) => {
    setCheckedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const { exposureScore, superpowerScore, riskBand } = useMemo(() => {
    const selectedTasks = activeRole.tasks.filter((t) => checkedTaskIds.includes(t.id));
    const maxWeight = activeRole.tasks.reduce((sum, t) => sum + t.automationWeight, 0);
    const currentWeight = selectedTasks.reduce((sum, t) => sum + t.automationWeight, 0);
    const exposure = maxWeight > 0 ? Math.min(96, Math.round((currentWeight / maxWeight) * 100)) : 0;
    const superpower = selectedTasks.length === 0 ? 45 : Math.min(98, Math.round(52 + exposure * 0.45));

    let band: { label: string; bg: string; note: string };
    if (exposure >= 65) {
      band = {
        label: 'HIGH ROUTINE EXPOSURE',
        bg: 'bg-[#FFE4E6]',
        note: 'Over half your routine tasks can already be drafted by free AI tools. Shifting from manual execution to AI-assisted review puts you ahead of 80% of peers.',
      };
    } else if (exposure >= 35) {
      band = {
        label: 'MODERATE WORKFLOW SHIFT',
        bg: 'bg-[#FEF3C7]',
        note: 'Your core role is safe, but adopting free AI tools now will save 5–8 hours weekly and position you for faster promotions.',
      };
    } else {
      band = {
        label: 'LOW AUTOMATION EXPOSURE',
        bg: 'bg-[#DCFCE7]',
        note: 'Your day relies heavily on human judgment and coordination. Use AI as a quiet speed multiplier for prep and follow-ups.',
      };
    }

    return { exposureScore: exposure, superpowerScore: superpower, riskBand: band };
  }, [activeRole, checkedTaskIds]);

  const matchedCourses = useMemo(() => {
    const picked = activeRole.recommendedCourseIds
      .map((id) => courses.find((c) => c.id === id))
      .filter((c): c is Course => Boolean(c));
    return picked.length > 0 ? picked : courses.slice(0, 2);
  }, [activeRole, courses]);

  const matchedTools = useMemo(() => {
    const picked = activeRole.recommendedToolIds
      .map((id) => tools.find((t) => t.id === id))
      .filter((t): t is AITool => Boolean(t));
    return picked.length > 0 ? picked : tools.slice(0, 3);
  }, [activeRole, tools]);

  return (
    <section className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 bg-[#FACC15] border-2 border-black px-2.5 py-0.5 text-xs font-extrabold mb-2">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Interactive Career Readiness Simulator</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
          AI Job Safety &amp; Skill Upgrade Simulator
        </h1>
        <p className="text-sm sm:text-base font-medium text-neutral-700 mt-1 max-w-2xl">
          AI rarely replaces whole jobs—it automates repetitive tasks. Select your role and tick
          your daily work below to see your real exposure and personalized free upgrade plan.
        </p>
      </div>

      {/* Role Selector */}
      <div className="neo-card p-4 sm:p-5 space-y-3">
        <span className="block text-xs font-extrabold uppercase tracking-wide text-black">
          Step 1: Choose Your Current Role
        </span>
        <div className="flex flex-wrap gap-2">
          {JOB_SAFETY_ROLES.map((role) => {
            const active = role.id === activeRole.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => handleSelectRole(role.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-extrabold border-2 border-black whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#E11D48] text-white shadow-[3px_3px_0px_0px_#000000]'
                    : 'bg-white text-black hover:bg-[#FEF3C7] shadow-[2px_2px_0px_0px_#000000]'
                }`}
              >
                {role.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Interactive Sandbox */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Interactive Daily Routine Tasks */}
        <div className="lg:col-span-6 neo-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-extrabold">
                Step 2: Tick Your Daily Tasks
              </h2>
              <p className="text-xs font-medium text-neutral-700 mt-0.5">{activeRole.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => setCheckedTaskIds([])}
              className="inline-flex items-center gap-1 text-xs font-extrabold underline underline-offset-4 shrink-0 cursor-pointer hover:text-[#E11D48]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>

          <div className="space-y-2.5">
            {activeRole.tasks.map((task) => {
              const checked = checkedTaskIds.includes(task.id);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className={`w-full p-3.5 text-left border-2 border-black flex items-start gap-3 cursor-pointer transition-colors ${
                    checked
                      ? 'bg-[#FEF9C3] shadow-[3px_3px_0px_0px_#000000]'
                      : 'bg-white hover:bg-[#FFFDF9]'
                  }`}
                >
                  <span className="mt-0.5 shrink-0">
                    {checked ? (
                      <CheckSquare className="w-5 h-5 fill-[#FACC15]" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-bold text-black leading-snug block">
                      {task.label}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-neutral-700">
                      {task.automationWeight >= 20
                        ? 'High AI Assistance Potential'
                        : task.automationWeight >= 14
                        ? 'Moderate AI Speed-Up'
                        : 'Human-First Core Skill'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Zone: Live Dynamic Simulation Readout + Personalized Upgrade Plan */}
        <div className="lg:col-span-6 space-y-5">
          {/* Meters Card */}
          <div className="neo-card-lg p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-extrabold">Live Simulation Result</h2>
              <span
                className={`border-2 border-black px-2.5 py-1 text-xs font-extrabold ${riskBand.bg}`}
              >
                {riskBand.label}
              </span>
            </div>

            {/* Meter 1: Routine Automation Exposure */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold">
                <span>Routine Automation Exposure</span>
                <span className="font-mono text-base tabular-nums">{exposureScore}%</span>
              </div>
              <div className="h-6 w-full bg-[#FFFDF9] border-2 border-black overflow-hidden">
                <div
                  className="h-full bg-[#E11D48] border-r-2 border-black transition-all duration-200"
                  style={{ width: `${exposureScore}%` }}
                />
              </div>
            </div>

            {/* Meter 2: Human + AI Superpower Potential */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-700" />
                  Human + AI Superpower Potential
                </span>
                <span className="font-mono text-base tabular-nums">{superpowerScore}%</span>
              </div>
              <div className="h-6 w-full bg-[#FFFDF9] border-2 border-black overflow-hidden">
                <div
                  className="h-full bg-[#34D399] border-r-2 border-black transition-all duration-200"
                  style={{ width: `${superpowerScore}%` }}
                />
              </div>
            </div>

            <div className={`border-2 border-black p-3.5 text-sm font-semibold ${riskBand.bg}`}>
              {riskBand.note}
            </div>
          </div>

          {/* Personalized AI Superpower Upgrade Plan */}
          <div className="neo-card p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#E11D48]" />
              <h3 className="font-display text-xl font-extrabold">
                Your AI Superpower Upgrade Plan
              </h3>
            </div>

            <ul className="space-y-2">
              {activeRole.superpowerAdvice.map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm font-semibold text-neutral-900">
                  <span className="font-mono text-xs font-extrabold bg-[#FACC15] border border-black px-1.5 py-0.5 mt-0.5 shrink-0">
                    0{i + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            {/* Direct Free Courses */}
            <div className="space-y-2.5 pt-3 border-t-2 border-black">
              <span className="block text-xs font-extrabold uppercase tracking-wide text-neutral-700">
                Start These Free Official Courses Now
              </span>
              <div className="space-y-2">
                {matchedCourses.slice(0, 3).map((course) => (
                  <div
                    key={course.id}
                    className="bg-[#FFFDF9] border-2 border-black p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold truncate">{course.title}</p>
                      <p className="text-xs font-bold text-neutral-700">
                        {course.provider} · {course.duration} · 100% Free
                      </p>
                    </div>
                    <a
                      href={course.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-sm bg-black text-white hover:bg-[#E11D48] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Start</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Free Tools */}
            <div className="space-y-2 pt-2">
              <span className="block text-xs font-extrabold uppercase tracking-wide text-neutral-700">
                Recommended Free Tools for {activeRole.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {matchedTools.map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.toolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn-sm bg-[#E0F2FE] hover:bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold inline-flex items-center gap-1.5"
                  >
                    <span>{tool.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
