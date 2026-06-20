import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, BarChart3, Clock, ChefHat, MessageSquare, Briefcase, ThumbsUp, Heart, Lightbulb, MapPin } from "lucide-react";
import ExecutiveOverview from "./components/ExecutiveOverview";
import TimelineRoadmap from "./components/TimelineRoadmap";
import SuccessMetrics from "./components/SuccessMetrics";
import ChatSimulator from "./components/ChatSimulator";

export default function App() {
  const [activeTab, setActiveTab] = useState<"bot" | "strategy" | "delivery" | "metrics">("bot");

  const tabs = [
    { id: "bot", label: "Interactive MVP Simulator", icon: MessageSquare, desc: "Test the live chatbot" },
    { id: "strategy", label: "Executive Strategy", icon: Briefcase, desc: "What 3 features to build first" },
    { id: "delivery", label: "10-Week Delivery Path", icon: Clock, desc: "Sprint timeline & 4-person squad" },
    { id: "metrics", label: "KPIs & Success Metric telemetry", icon: BarChart3, desc: "How to measure success" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans antialiased selection:bg-red-500 selection:text-white" id="main-zomato-workspace">
      {/* Upper Navigation Indicator Bar */}
      <div className="bg-red-600 text-white text-[11px] font-semibold text-center py-2 px-4 flex items-center justify-center gap-1.5 border-b border-red-700 select-none">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>Zomato Executive AI Proposal: Launched Prototype Simulator Ready inside Dev Sandbox</span>
      </div>

      {/* Main Workspace Frame */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Title Brand Panel */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-gray-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold tracking-tight font-sans text-red-600">
                zomato
              </span>
              <span className="text-xl font-medium tracking-tight text-gray-400 font-sans">
                | AI FoodLabs
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black font-sans text-gray-900 tracking-tight">
              AI Mood-to-Dish Recommendation Strategy
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 max-w-3xl leading-relaxed">
              Below is Zomato’s official launcher package containing the interactive chatbot prototype along with comprehensive strategic, operational plans describing the 10-week, 4-person delivery timeline.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 bg-white px-3 py-2 rounded-xl border border-gray-150 shadow-3xs self-stretch sm:self-auto justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>Dev Container Alive</span>
            </div>
            <span className="text-gray-300">|</span>
            <span className="font-semibold">Port 3000 Node</span>
          </div>
        </div>

        {/* Dynamic Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  isActive
                    ? "bg-white border-red-500 shadow-md ring-1 ring-red-500/15"
                    : "bg-white/60 border-gray-150 hover:bg-white hover:border-gray-200 shadow-3xs"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg ${
                    isActive ? "bg-red-500 text-white" : "bg-gray-150 text-gray-600"
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-xs font-mono uppercase tracking-widest font-bold ${
                    isActive ? "text-red-600" : "text-gray-400"
                  }`}>
                    {tab.id}
                  </span>
                </div>
                <h3 className="font-bold text-gray-800 text-xs sm:text-sm mt-3">{tab.label}</h3>
                <p className="text-[10px] text-gray-400 mt-1">{tab.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Main Tab View Contents */}
        <div className="transition-all duration-200">
          {activeTab === "bot" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: The actual Live Simulator Chat */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-red-500" />
                    Zomato Chatbot Live MVP Simulator
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Interact directly with the prototype! Try typing "I want something super spicy", "I am craving nostalgic cozy food" or "I need healthy vitamins" to test behavior.
                  </p>
                </div>
                <ChatSimulator />
              </div>

              {/* Right Column: Mini Sticky FAQ Prompting Advice */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-8">
                <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-3xs space-y-4">
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    How to evaluate this MVP Prototype:
                  </h4>
                  
                  <div className="space-y-3.5 text-xs text-gray-600 leading-relaxed">
                    <p>
                      This interactive prototype is powered dynamically by a live <strong>Gemini 3.5-flash backend generator wrapper</strong>. It demonstrates the structural logic of our proposed launch plan:
                    </p>
                    
                    <ul className="space-y-2.5 ml-1 pt-1">
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                        <span>
                          <strong>Semantic Parser:</strong> Notice how entering fuzzy feelings generates detailed descriptions describing why specific Indian herbs and spices match your mental status.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                        <span>
                          <strong>Delivery Matcher:</strong> The bot matches flavor profiles safely to active, accessible local Indian restaurants, ratings, and budgets.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 font-bold shrink-0 mt-0.5">•</span>
                        <span>
                          <strong>Taste Tuning Slider:</strong> Click the <strong>"Taste Tuning"</strong> toggle button in the chat header to test dynamic vegetarian-only filters or slide the budget limits.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-red-50/50 rounded-xl p-3 border border-red-50 text-[11px] text-red-800">
                    <strong>Note about API Keys:</strong> If no local Gemini key is active in AI Studio, this prototype self-directs gracefully to simulated local semantic dictionaries, preventing crashes and keeping latency under 1.5 seconds.
                  </div>
                </div>

                <div className="bg-gray-900 text-white rounded-2xl p-6 border border-gray-800 space-y-4 shadow-md">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-red-400 tracking-wider font-semibold uppercase block">MVP Scope Constraints</span>
                    <h4 className="font-bold text-gray-100 text-sm">Strict 10-Week Guardrails</h4>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    By limiting functional scopes (no voice input, no group swiping, and skipping detailed chef cooking recipe text), our team of 4 stays entirely focused on high-speed delivery transaction paths.
                  </p>
                  <button 
                    onClick={() => setActiveTab("delivery")}
                    className="text-xs font-semibold text-rose-300 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    View Gantt Milestones & Staff details →
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "strategy" && (
            <ExecutiveOverview />
          )}

          {activeTab === "delivery" && (
            <TimelineRoadmap />
          )}

          {activeTab === "metrics" && (
            <SuccessMetrics />
          )}
        </div>

        {/* Workspace Footer */}
        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div className="flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>Zomato FoodLabs Experimental Group, 2026</span>
          </div>
          <div className="flex items-center gap-3">
            <span>MVP Stage: APPROVED FOR BETA</span>
            <span>•</span>
            <span>Target Launch: Q3 2026</span>
          </div>
        </div>

      </div>
    </div>
  );
}
