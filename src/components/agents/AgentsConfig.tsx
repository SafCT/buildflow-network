"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Bot, Zap, Bell, ChevronRight, Settings, ToggleLeft, ToggleRight } from "lucide-react";
import type { AgentConfig, AgentMode } from "@/types";

const AGENT_TYPES = [
  {
    type: "procurement",
    label: "Procurement Agent",
    emoji: "🛒",
    description: "Monitors supply listings matching your material needs. Sends alerts or books automatically when score exceeds your threshold.",
    who: "Contractors, Developers",
  },
  {
    type: "disposal",
    label: "Disposal Agent",
    emoji: "📦",
    description: "Watches for nearby demand listings and recycler intake. Converts your surplus material into revenue in real time.",
    who: "Contractors, Recyclers",
  },
  {
    type: "truck_dispatch",
    label: "Truck Dispatch Agent",
    emoji: "🚛",
    description: "Finds loads within your operating radius. Prioritises by distance, rate, and return-load availability to maximise utilisation.",
    who: "Truck Operators",
  },
  {
    type: "recycling_intake",
    label: "Recycling Intake Agent",
    emoji: "♻️",
    description: "Auto-accepts rubble and waste material listings that match your processing capacity. Zero manual intake review.",
    who: "Recyclers",
  },
  {
    type: "developer_planning",
    label: "Developer Planning Agent",
    emoji: "📋",
    description: "Forecasts material needs across your project portfolio. Suggests optimal timing to minimise transport costs.",
    who: "Property Developers",
  },
];

const MODE_OPTIONS: { value: AgentMode; label: string; desc: string }[] = [
  { value: "alert_only", label: "Alert Only", desc: "Notify me via email/WhatsApp — I decide" },
  { value: "recommend", label: "Recommend", desc: "Show top recommendations in dashboard — I approve" },
  { value: "autonomous", label: "Autonomous", desc: "Book automatically above your score threshold" },
];

export default function AgentsConfig() {
  const [selectedType, setSelectedType] = useState("procurement");
  const [mode, setMode] = useState<AgentMode>("alert_only");
  const [threshold, setThreshold] = useState(0.75);
  const [enabled, setEnabled] = useState(true);
  const [maxDistance, setMaxDistance] = useState(25);
  const [saving, setSaving] = useState(false);

  const selected = AGENT_TYPES.find((a) => a.type === selectedType)!;

  const handleSave = async () => {
    setSaving(true);
    // TODO: save to Supabase agent_configs table
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
      {/* Agent selector */}
      <div className="xl:col-span-2 space-y-3">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wide px-1">Select Agent</h2>
        {AGENT_TYPES.map((agent) => (
          <button
            key={agent.type}
            onClick={() => setSelectedType(agent.type)}
            className={clsx(
              "w-full text-left p-4 rounded-2xl border transition-all",
              selectedType === agent.type
                ? "bg-navy border-navy text-white shadow-card-lg"
                : "bg-white border-gray-200 hover:border-navy/30 text-navy"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{agent.emoji}</span>
              <div className="flex-1">
                <div className={clsx("font-bold text-sm", selectedType === agent.type ? "text-white" : "text-navy")}>
                  {agent.label}
                </div>
                <div className={clsx("text-xs mt-0.5", selectedType === agent.type ? "text-white/50" : "text-gray-400")}>
                  For: {agent.who}
                </div>
              </div>
              <ChevronRight size={16} className={clsx("shrink-0", selectedType === agent.type ? "text-white/50" : "text-gray-300")} />
            </div>
          </button>
        ))}
      </div>

      {/* Config panel */}
      <div className="xl:col-span-3">
        <div className="card space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{selected.emoji}</div>
              <div>
                <h2 className="font-bold text-navy">{selected.label}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{selected.description}</p>
              </div>
            </div>
            <button
              onClick={() => setEnabled(!enabled)}
              className="flex items-center gap-2 text-sm font-medium"
            >
              {enabled ? (
                <><ToggleRight size={28} className="text-teal-500" /><span className="text-teal-600">Active</span></>
              ) : (
                <><ToggleLeft size={28} className="text-gray-400" /><span className="text-gray-400">Inactive</span></>
              )}
            </button>
          </div>

          <hr className="border-gray-100" />

          {/* Mode */}
          <div>
            <label className="label">Agent Mode</label>
            <div className="grid grid-cols-3 gap-3">
              {MODE_OPTIONS.map((m) => (
                <button
                  key={m.value}
                  onClick={() => setMode(m.value)}
                  className={clsx(
                    "text-left p-3 rounded-xl border transition-all",
                    mode === m.value
                      ? "border-navy bg-navy/5 text-navy"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  )}
                >
                  <div className="font-semibold text-sm mb-1">{m.label}</div>
                  <div className="text-xs text-gray-400 leading-relaxed">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Score threshold */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="label mb-0">Minimum Match Score</label>
              <span className="text-lg font-bold text-teal-600">{threshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="0.99"
              step="0.01"
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="w-full accent-navy"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0.50 — More matches</span>
              <span>0.99 — Only perfect</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Agent will only act on opportunities scoring above {threshold.toFixed(2)}.
              {mode === "autonomous" && ` Bookings will be made automatically above this threshold.`}
            </p>
          </div>

          {/* Max distance */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="label mb-0">Maximum Distance</label>
              <span className="text-lg font-bold text-navy">{maxDistance}km</span>
            </div>
            <input
              type="range"
              min="5"
              max="100"
              step="5"
              value={maxDistance}
              onChange={(e) => setMaxDistance(parseInt(e.target.value))}
              className="w-full accent-navy"
            />
          </div>

          {/* Notifications */}
          <div>
            <label className="label">Notifications</label>
            <div className="flex gap-3">
              {["Email", "WhatsApp", "Push"].map((n) => (
                <label key={n} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-navy rounded" />
                  <span className="text-sm text-gray-700">{n}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Save */}
          <div className="flex justify-end pt-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary text-sm"
            >
              {saving ? "Saving…" : "Save Agent Configuration"}
            </button>
          </div>
        </div>

        {/* Activity log */}
        <div className="card mt-4">
          <h3 className="font-bold text-navy text-sm mb-4 flex items-center gap-2">
            <Zap size={15} className="text-teal-500" /> Recent Agent Activity
          </h3>
          <div className="space-y-2">
            {[
              { action: "Match scored", detail: "Crusher Run 340m³ · score 0.87", time: "2m ago" },
              { action: "Alert sent", detail: "Email sent — procurement opportunity", time: "18m ago" },
              { action: "Match scored", detail: "Fill Soil 500m³ · score 0.72 (below threshold)", time: "1h ago" },
              { action: "Market scan", detail: "52 active listings evaluated", time: "2h ago" },
            ].map((ev, i) => (
              <div key={i} className="flex items-center justify-between py-2 text-sm border-b border-gray-50 last:border-0">
                <div>
                  <span className="font-medium text-navy">{ev.action}</span>
                  <span className="text-gray-400 mx-2">·</span>
                  <span className="text-gray-500">{ev.detail}</span>
                </div>
                <span className="text-xs text-gray-400 shrink-0 ml-4">{ev.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
