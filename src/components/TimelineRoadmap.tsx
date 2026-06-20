import React, { useState } from "react";
import { motion } from "motion/react";
import { Clock, Users, Ban, Sparkles, UserCheck, ShieldAlert, CheckCircle, ChevronDown } from "lucide-react";
import { Milestone } from "../types";

export default function TimelineRoadmap() {
  const [activeTab, setActiveTab ] = useState<"team" | "postponed" | "release">("release");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const milestones: Milestone[] = [
    {
      weekRange: "Weeks 1 - 2",
      phase: "Sprint 1: Base API Foundations",
      deliverables: [
        "Initialize Express backend & local cache structure",
        "Set up Gemini 3.5-flash standard client wrapper",
        "Design robust fallback response dictionaries for offline resiliency",
        "Finalize JSON schema payloads & test basic parsed food prompts"
      ],
      staffingFocus: "AI Specialist + Backend Engineer establish baseline architecture"
    },
    {
      weekRange: "Weeks 3 - 4",
      phase: "Sprint 2: Intent-to-Dish Parser Integration",
      deliverables: [
        "Connect the parser with Zomato local restaurant database fields",
        "Refine prompt instructions to capture emotional stress levels reliably",
        "Map food responses automatically with pricing lists and delivery tags",
        "Run unit tests checking output formats against structural schemas"
      ],
      staffingFocus: "Backend Engineer + PM calibrate Gemini prompt fidelity"
    },
    {
      weekRange: "Weeks 5 - 6",
      phase: "Sprint 3: High-Fidelity UI & Interaction Design",
      deliverables: [
        "Implement single-screen interactive chat container matching brand red identity",
        "Construct rich responsive adaptive cards with motion effects for dish matches",
        "Implement Direct Tune controls (Veg/Non-veg tabs, cost-cutoff selectors)",
        "Write local storage adapters to persist chat logs across refreshes"
      ],
      staffingFocus: "Frontend Engineer + UI Designer assemble live UI prototype"
    },
    {
      weekRange: "Weeks 7 - 8",
      phase: "Sprint 4: Performance & Latency Tuning",
      deliverables: [
        "Implement pre-fetching for predicted mood keywords",
        "Optimize Gemini API configurations to clamp latency below 1.8 seconds",
        "Fix touch targets to adhere to minimum 44px boundaries on mobile layouts",
        "Run alpha stress mock order flows to check memory leaks in long chats"
      ],
      staffingFocus: "Frontend Engineer + Backend Engineer co-optimize end-to-end paths"
    },
    {
      weekRange: "Weeks 9 - 10",
      phase: "Sprint 5: Beta Launch, Feedback Tuning & Live",
      deliverables: [
        "Deploy the MVP chat service behind experimental feature flag on core app",
        "Verify full telemetry metrics stream accurately to the success dashboard",
        "Refine prompt parameters based on live user rating scores (Thumbs up/down)",
        "Final launch of the Zomato AI Mood Chatbot to 1.5% selected beta audience"
      ],
      staffingFocus: "All 4 members perform release audit and telemetry check"
    }
  ];

  const squad = [
    {
      role: "Lead PM & AI Prompt Engineer",
      allocation: "100%",
      initials: "AP",
      focus: "Owns the prompt design, semantic tag mappings, instruction iterations, and success metrics metrics.",
    },
    {
      role: "Senior Backend Developer",
      allocation: "100%",
      initials: "SB",
      focus: "Connects Express routes, proxies requests to Gemini server-side safely, integrates delivery availability, and caches fallback data.",
    },
    {
      role: "Senior Frontend Developer",
      allocation: "100%",
      initials: "SF",
      focus: "Fleshes out pixel-perfect interactive chat interfaces, animations, card renders, input behaviors, and mobile responsive states.",
    },
    {
      role: "Full-Stack & Brand Designer",
      allocation: "100%",
      initials: "FD",
      focus: "Crafts beautiful design systems, color schemes, typography, touch triggers, macro layouts, and creates a cohesive user journey.",
    }
  ];

  const scopeCuts = [
    {
      title: "Voice Notes & Audio Speech Input",
      status: "Postponed",
      timeline: "Target: Q4 (Week 12+)",
      impact: "High Cost, Low Initial Return",
      rationale: "Prone to severe environmental background noise inside busy food stalls, offices, or streets. Voice compression and translation APIs require complex multi-second audio pipeline streams. Postponed to minimize latency."
    },
    {
      title: "Multi-User Group Food Swipe Sync",
      status: "Postponed",
      timeline: "Target: Q1 Next Year (Week 16+)",
      impact: "High Architecture Sync Cost",
      rationale: "Allows dinner groups/families to reconcile disparate moods together. Requires constant real-time socket sessions, authority server handshakes, and fallback voters. Out of range of 4 people in 10 weeks."
    },
    {
      title: "Apple Health & Sleep Tracker Integration",
      status: "Postponed",
      timeline: "Target: Future R&D (Week 24+)",
      impact: "Regulatory & Compliance Risk",
      rationale: "Auto-detecting mood based on user physical metrics (sleep latency, blood sugar logs, stress indexes). Posited profound HIPAA security compliance, API credential bottlenecks, and slow user onboarding."
    },
    {
      title: "Detailed Kitchen Cooking Recipe Instructions",
      status: "Removed Completely",
      timeline: "Out of Scope",
      impact: "Strategic Misalignment",
      rationale: "Providing automated cooking instructions directly inside Zomato. We are fundamentally an aggregator and transaction delivery platform, not a cooking academy. Adding this dilutes our core value and lowers sales conversion rates."
    }
  ];

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs space-y-6" id="timeline-roadmap-section">
      {/* Tab Selectors */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-red-500" />
            10-Week Execution & Scope Blueprint
          </h3>
          <p className="text-xs text-gray-500">
            A surgical roadmap mapping workload, team allocation, and deliberate scoping cuts under a strict budget.
          </p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-xl self-stretch sm:self-auto">
          <button
            onClick={() => setActiveTab("release")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 ${
              activeTab === "release"
                ? "bg-white text-red-600 shadow-xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            10-Week Gantt
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 ${
              activeTab === "team"
                ? "bg-white text-red-600 shadow-xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Squad Allocation
          </button>
          <button
            onClick={() => setActiveTab("postponed")}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold tracking-tight transition-all duration-150 ${
              activeTab === "postponed"
                ? "bg-white text-red-600 shadow-xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            Postponed & Removed
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      <div className="min-h-[320px]">
        {/* RELEASE PLAN */}
        {activeTab === "release" && (
          <div className="space-y-4">
            <div className="text-xs font-bold text-gray-400 font-mono tracking-wider uppercase mb-1">Interactive Development Sprints:</div>
            <div className="space-y-3">
              {milestones.map((mil, idx) => (
                <div 
                  key={idx}
                  className="group rounded-xl border border-gray-100 hover:border-gray-200 transition-colors bg-white hover:bg-gray-50/50 p-4"
                >
                  <div 
                    onClick={() => toggleExpand(idx)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="px-2.5 py-1 text-xs font-mono font-bold bg-red-50 text-red-600 rounded-lg shrink-0 border border-red-100">
                        {mil.weekRange}
                      </div>
                      <h4 className="text-sm font-bold text-gray-800 group-hover:text-red-600 transition-colors">
                        {mil.phase}
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-2 self-start sm:self-auto justify-between w-full sm:w-auto">
                      <span className="text-[11px] text-gray-400 font-medium">
                        Focus: {mil.staffingFocus.split("establish")[0].split("calibrate")[0].split("assemble")[0].split("co-optimize")[0].split("perform")[0].trim()}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                        expandedIndex === idx ? "rotate-180 text-red-500" : ""
                      }`} />
                    </div>
                  </div>

                  {expandedIndex === idx && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-dashed border-gray-100 space-y-3"
                    >
                      <div className="text-[11px] font-bold text-gray-400 font-mono uppercase tracking-wider">Sprint Deliverables Checklist:</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {mil.deliverables.map((del, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100/50">
                            <span className="flex items-center justify-center bg-green-100 text-green-700 rounded-full w-4 h-4 shrink-0 text-[10px] font-bold mt-0.5">
                              ✓
                            </span>
                            <span className="text-xs text-gray-600 leading-relaxed">{del}</span>
                          </div>
                        ))}
                      </div>
                      <div className="bg-red-50/30 border border-red-50/50 rounded-lg p-2.5 flex items-center justify-between">
                        <span className="text-[11px] text-gray-500">Resource Assignment: <strong className="text-gray-700">{mil.staffingFocus}</strong></span>
                        <span className="text-[10px] font-mono font-bold text-red-500 bg-red-100/30 px-1.5 py-0.5 rounded">WEEKEND GATE</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TEAM WORKLOAD */}
        {activeTab === "team" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {squad.map((member, sIdx) => (
                <div key={sIdx} className="bg-gray-50 border border-gray-100/80 rounded-xl p-5 space-y-3 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-500 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs border-2 border-white ring-2 ring-red-100">
                    {member.initials}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 justify-between">
                      <h4 className="font-bold text-gray-900 text-sm leading-none">{member.role}</h4>
                      <span className="text-[10px] font-mono font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded-sm">
                        {member.allocation} Alloc
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed pt-1.5 border-t border-gray-200/50">
                      {member.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex items-start gap-3">
              <UserCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-amber-900">Why a Small Team of 4 Succeeds in 10 Weeks</h5>
                <p className="text-[11px] text-amber-700 leading-relaxed mt-1">
                  Massive teams slow down due to high communication grids. Our design keeps roles strictly partitioned: DB, Prompt tuning, FE controls, and visual designs are executed parallelly, skipping bulky daily synchronization meet-ups.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* POSTPONED & REMOVED */}
        {activeTab === "postponed" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scopeCuts.map((cut, cIdx) => (
                <div key={cIdx} className="bg-white border border-gray-150 rounded-xl p-5 flex flex-col justify-between space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 transform translate-x-12 -translate-y-12 bg-gray-50 rounded-full -z-10" />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded ${
                        cut.status === "Postponed" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                      }`}>
                        {cut.status}
                      </span>
                      <span className="text-xs text-gray-400 font-mono">{cut.timeline}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">{cut.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {cut.rationale}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px]">
                    <span className="text-gray-400">Bottleneck Impact:</span>
                    <strong className="text-gray-700">{cut.impact}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
