"use client";

import { Bot, ChevronRight, Zap } from "lucide-react";

const alerts = [
  {
    agent: "Procurement Agent",
    message: "High-confidence match found: 340m³ Crusher Run, 3.2km away",
    score: 0.87,
    time: "2 mins ago",
    action: "Review match",
  },
  {
    agent: "Disposal Agent",
    message: "Developer in Green Point is paying R120/m3 for fill soil",
    score: 0.81,
    time: "18 mins ago",
    action: "View listing",
  },
];

export default function AgentAlerts() {
  return (
    <div className="card h-full">
      <h2 className="font-bold text-navy text-base mb-4">AI Agent Alerts</h2>
      <div className="space-y-3">
        {alerts.map((a, i) => (
          <div key={i} className="p-3.5 bg-gray-50 rounded-xl">
            <div className="flex justify-between mb-1">
              <span className="text-xs font-semibold text-navy">{a.agent}</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-600">{a.score}</span>
            </div>
            <p className="text-xs text-gray-600">{a.message}</p>
            <a href="#" className="text-xs font-semibold text-orange-600 mt-2 inline-block">{a.action} -></a>
          </div>
        ))}
      </div>
    </div>
  );
}
