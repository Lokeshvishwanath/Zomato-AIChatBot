import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Compass, Sliders, CheckCircle2, ChevronRight, HelpCircle, Utensils, Heart, ArrowRight } from "lucide-react";
import { StrategicTopic } from "../types";

export default function ExecutiveOverview() {
  const [activeTopic, setActiveTopic] = useState<number>(0);

  const keyFeatures: StrategicTopic[] = [
    {
      title: "1. Semantic Mood-to-Dish Parser",
      summary: "Translates natural human emotions ('I'm crying over exams', 'Need high-energy gym fuel') into accurate ingredient, texture, and spice properties.",
      rationale: "Rigid keywords cause chat drop-offs. By capturing fuzzy human colloquialisms with advanced contextual models, we keep the experience highly personal.",
      details: [
        "Captures indirect emotional cues (stress, celebration, lethargy, rain)",
        "Generates multi-attribute food properties (temperature, texture, spices)",
        "Accommodates cultural idioms (e.g., 'teekha comfort food' / 'comfort on a budget')",
        "Lightweight tokenizer to preserve backend performance with maximum speed"
      ],
      iconName: "Sparkles"
    },
    {
      title: "2. Real-Time Delivery Matcher",
      summary: "Bridges parsed feelings directly to live restaurant menus, ratings, locations, and instant delivery operating statuses.",
      rationale: "Suggesting a dish that a user cannot buy immediately is a critical UX failure. Recommends items ready to order right now.",
      details: [
        "Filters by hyper-local geo-fencing for delivery within 30 minutes",
        "Validates restaurant active status and currently active kitchen menus",
        "Dynamically weights recommendations based on ratings and average cost preference",
        "Supports immediate 'One-Tap ADD TO CART' transaction loops"
      ],
      iconName: "Compass"
    },
    {
      title: "3. Direct Taste-Tuning Dialect",
      summary: "A crisp interactive card dialog interface letting users tune suggestions instantly ('Make it Veg', 'Lighter alternate', 'Under ₹200').",
      rationale: "Users hate re-typing long paragraphs. Micro-adjustments make navigation conversational yet lightning-fast.",
      details: [
        "Instant dietary switches (Veg / Non-Veg / Vegan toggles)",
        "Budget-constraint slider integration (under ₹150, ₹300, or premium limits)",
        "One-click 'Swap' to recommend alternative flavor bases",
        "Persistent user preferences saved locally for subsequent chatbot turns"
      ],
      iconName: "Sliders"
    }
  ];

  const businessRationales = [
    {
      title: "Transaction-First Focus (Maximizing Order Conversions)",
      desc: "Standard LLM chatbots act as temporary gimmicks. By hard-wiring the recommendations to actionable local restaurant menus and providing immediate add-to-cart friction-busters, we convert casual conversations into real company revenue within 45 seconds."
    },
    {
      title: "Frugal Resource Allocation (Lean Team Productivity)",
      desc: "With 4 people and 10 weeks, custom model vertical training is suicidal. By utilizing standard, optimized pre-trained server-side models (Gemini 3.5-flash) and returning highly-structured JSON responses, the team spends 90% of development refining application performance and UX loops instead of debugging base models."
    },
    {
      title: "Incremental Habit Loop Creation",
      desc: "We focus heavily on fast response latencies (<1.8s) and lightweight follow-ups. If a user receives instant high-quality relief for their craving, they form a positive brand trigger, associating the chatbot with reliable relief during acute mood states."
    }
  ];

  return (
    <div className="space-y-8" id="executive-overview-section">
      {/* Header Panel */}
      <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-100 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">
            <Utensils className="w-3.5 h-3.5 animate-pulse" />
            Zomato AI Labs Proposal
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-gray-900 tracking-tight">
            AI Mood Chatbot Product Blueprint
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            A surgical strategic approach targeting the launch of an emotional dish recommendation MVP within 10 weeks, using a lean development pod of 4 specialists.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white px-5 py-4 rounded-xl border border-rose-100 shadow-xs self-stretch md:self-auto justify-center">
          <div className="text-center">
            <div className="text-xs text-gray-400 font-mono">MVP BUDGET</div>
            <div className="text-lg font-bold font-sans text-red-600">10 Weeks</div>
          </div>
          <div className="h-8 w-px bg-rose-100 mx-2" />
          <div className="text-center">
            <div className="text-xs text-gray-400 font-mono">STAFF</div>
            <div className="text-lg font-bold font-sans text-red-600">4 People</div>
          </div>
        </div>
      </div>

      {/* Strategic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: The 3 Priority Features */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5">3</span>
              The Core MVP Launch Features (Week 1 to 10)
            </h3>
            <p className="text-xs text-gray-500">
              Hover or click each box to examine the technical structure and strategic rationale.
            </p>
          </div>

          <div className="space-y-4">
            {keyFeatures.map((feat, idx) => (
              <motion.div
                key={idx}
                className={`p-5 rounded-xl border transition-all cursor-pointer text-left ${
                  activeTopic === idx
                    ? "bg-white border-red-500 shadow-md ring-1 ring-red-500/10"
                    : "bg-white/80 border-gray-100 hover:border-gray-300 hover:bg-white shadow-xs"
                }`}
                onClick={() => setActiveTopic(idx)}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.15 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg ${
                      activeTopic === idx ? "bg-red-500 text-white" : "bg-gray-100 text-gray-500"
                    }`}>
                      {idx === 0 && <Sparkles className="w-5 h-5" />}
                      {idx === 1 && <Compass className="w-5 h-5" />}
                      {idx === 2 && <Sliders className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-base">{feat.title}</h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                        {feat.summary}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${
                    activeTopic === idx ? "rotate-90 text-red-500" : ""
                  }`} />
                </div>

                {activeTopic === idx && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 pt-4 border-t border-gray-100 space-y-4"
                  >
                    <div>
                      <div className="text-xs font-bold text-red-600 font-mono uppercase tracking-wider mb-2">Why It's Non-Negotiable:</div>
                      <p className="text-xs text-gray-600 italic leading-relaxed bg-red-50/50 p-2.5 rounded-lg border border-red-50">
                        "{feat.rationale}"
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-700 font-mono uppercase tracking-wider mb-2">Technical Implementation Plan:</div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {feat.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2 text-xs text-gray-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-red-500 minimize-shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Rationale Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gray-900 text-white rounded-2xl p-6 shadow-lg space-y-6 border border-gray-800">
            <div className="space-y-1">
              <span className="text-xs font-mono text-red-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                <Heart className="w-3 h-3 text-red-500 fill-red-500" /> Executive Philosophy
              </span>
              <h3 className="text-lg font-bold font-sans">Why We Prioritize This Way</h3>
            </div>

            <div className="space-y-4 divide-y divide-gray-800">
              {businessRationales.map((rat, rIdx) => (
                <div key={rIdx} className={`pt-4 ${rIdx === 0 ? "pt-0 border-t-0" : ""}`}>
                  <h4 className="text-sm font-semibold text-rose-300 flex items-center gap-2">
                    <ArrowRight className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    {rat.title}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed mt-1.5 pl-5">
                    {rat.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-gray-800/80 rounded-xl p-4 border border-gray-700 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-gray-200">The 4-Person Lean Advantage</h5>
                <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                  Avoiding bulk organizational overhead allows for immediate decisions, daily design loops, and instant prototype reviews. Less coordinate meetings = faster, higher-quality delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
