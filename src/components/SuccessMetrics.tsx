import React from "react";
import { CheckCircle2, TrendingUp, Zap, Clock, Users, BarChart3, Target } from "lucide-react";
import { KPIIndicator } from "../types";

export default function SuccessMetrics() {
  const kpis: KPIIndicator[] = [
    {
      name: "1. Chat-to-Order Conversion Rate",
      measureType: "Primary (Direct Revenue)",
      targetMetric: "> 18.0%",
      benchmarks: "Standard text search is 12%",
      trackingMethod: "Conversion rate calculated as (Completed checkout orders initiated from chatbot links) / (Total unique user chat sessions containing suggestions).",
      impactLevel: "Core",
      description: "Measures commercial viability. If users talk to the bot but do not complete delicious transactions, the bot acts as a distraction instead of an engine."
    },
    {
      name: "2. Prompt Intent-Alignment Match Score",
      measureType: "Quality Assurance (NLP Metric)",
      targetMetric: "> 92.5%",
      benchmarks: "Industry typical standard is 80%",
      trackingMethod: "Daily evaluation of 1,000 randomized logs where Gemini rates user session alignment or sentiment is marked as satisfied (Thumbs up / order placed).",
      impactLevel: "High",
      description: "Measures whether the dishes accurately matched the user's emotional and nutritional intent (e.g., not recommending fried food to a diet prompt)."
    },
    {
      name: "3. End-to-End Chat Response Latency",
      measureType: "Technical Performance",
      targetMetric: "< 1.8s",
      benchmarks: "Standard API cost is ~3.2s",
      trackingMethod: "Server-side telemetry tracing the duration between consumer input socket submit and final structured JSON delivery in browser.",
      impactLevel: "High",
      description: "Critical for food ordering. Low latencies directly prevent cart abandonment. We run semantic caching of repeated mood queries."
    },
    {
      name: "4. User Session CSAT / Sentiment Score",
      measureType: "Engagement Retentiveness",
      targetMetric: "> 4.4 / 5.0",
      benchmarks: "Zomato search rating is 4.1",
      trackingMethod: "Simple non-intrusive micro feedback thumbs/rating on recommendation cards + 7-day repeat session engagement levels.",
      impactLevel: "Medium",
      description: "Captures user enjoyability and visual satisfaction. Determines if mood-based browsing becomes a recurring daily dining habit."
    }
  ];

  return (
    <div className="space-y-8" id="success-metrics-section">
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-gray-950 flex items-center gap-2">
          <Target className="w-5 h-5 text-red-500" />
          Measuring success: Live Telemetry Blueprint
        </h3>
        <p className="text-xs text-gray-500">
          How we define, track, and guarantee the MVP meets commercial and cognitive benchmarks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {kpis.map((kpi, idx) => (
          <div 
            key={idx} 
            className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xs transition-shadow flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest leading-none">
                    {kpi.measureType}
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-snug">
                    {kpi.name}
                  </h4>
                </div>
                <div className="bg-red-50 text-red-600 px-2.5 py-1 rounded-lg text-xs font-mono font-bold shrink-0 border border-red-100/50">
                  Target: {kpi.targetMetric}
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                {kpi.description}
              </p>
            </div>

            <div className="pt-4 border-t border-gray-50 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-400">Baseline Benchmark:</span>
                <span className="text-gray-700 italic font-medium">{kpi.benchmarks}</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-2.5 text-[11px] text-gray-500 leading-normal border border-gray-100/50">
                <strong className="text-gray-700 font-mono text-[10px] block mb-0.5 uppercase">Tracking Pipeline:</strong>
                {kpi.trackingMethod}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Structured Dashboard Graphic with CSS */}
      <div className="bg-gray-950 text-white rounded-2xl p-6 border border-gray-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold flex items-center gap-1.5 text-gray-100">
              <BarChart3 className="w-4 h-4 text-red-500" />
              Zomato AI Labs: Simulated Operational dashboard
            </h4>
            <p className="text-[11px] text-gray-400">
              Interactive strategic dashboard visualising early alpha cohort tests.
            </p>
          </div>
          <span className="text-[10px] font-mono text-green-400 bg-green-950 px-2.5 py-0.5 rounded-full border border-green-800 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> LIVE TELEMETRY
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3.5 space-y-1 text-center sm:text-left">
            <div className="text-[10px] text-gray-400 font-mono">CONVERSION BOOST</div>
            <div className="text-2xl font-bold text-red-400 tracking-tight">+6.2%</div>
            <div className="text-[9px] text-gray-500">vs Standard Search Filter</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3.5 space-y-1 text-center sm:text-left">
            <div className="text-[10px] text-gray-400 font-mono">AVG API LATENCY</div>
            <div className="text-2xl font-bold text-yellow-400 tracking-tight">1.62s</div>
            <div className="text-[9px] text-gray-500">Gemini 3.5 cached</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3.5 space-y-1 text-center sm:text-left">
            <div className="text-[10px] text-gray-400 font-mono">USER CSAT</div>
            <div className="text-2xl font-bold text-emerald-400 tracking-tight">4.62</div>
            <div className="text-[9px] text-gray-500">Based on 1.2K sample</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-3.5 space-y-1 text-center sm:text-left">
            <div className="text-[10px] text-gray-400 font-mono">FALLBACK RATE</div>
            <div className="text-2xl font-semibold text-slate-400 tracking-tight">0.82%</div>
            <div className="text-[9px] text-gray-500">Local vocabulary hit</div>
          </div>
        </div>
      </div>
    </div>
  );
}
