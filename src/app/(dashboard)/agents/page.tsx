import type { Metadata } from "next";
import AgentsConfig from "@/components/agents/AgentsConfig";

export const metadata: Metadata = { title: "AI Agents" };

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy tracking-tight">AI Agents</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Configure your AI agents to monitor, match, and act on the exchange automatically
        </p>
      </div>
      <AgentsConfig />
    </div>
  );
}
