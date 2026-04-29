"use client";

import { useSimulation } from "@/lib/simulation/SimulationProvider";
import { AgentTile } from "@/components/agents/AgentTile";
import { CentralCorePanel } from "./CentralCorePanel";

export function AgentEcosystem() {
  const { agents, setSelectedAgentId } = useSimulation();

  // Split into left/right groups for an orbit-style layout
  const leftAgents = agents.slice(0, 4);
  const rightAgents = agents.slice(4);

  return (
    <div className="relative">
      {/* Connection SVG overlay (decorative) — rendered behind grid */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-50 xl:block"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="line1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* Curves from left tiles to core */}
        {[120, 260, 400, 540].map((y, i) => (
          <path
            key={`l-${i}`}
            d={`M 280 ${y} Q 480 ${y - 20}, 600 350`}
            stroke="url(#line1)"
            strokeWidth="1"
            fill="none"
            className="line-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
        {[120, 260, 400, 540].map((y, i) => (
          <path
            key={`r-${i}`}
            d={`M 920 ${y} Q 720 ${y - 20}, 600 350`}
            stroke="url(#line1)"
            strokeWidth="1"
            fill="none"
            className="line-pulse"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}
      </svg>

      <div className="relative grid grid-cols-1 gap-4 xl:grid-cols-[1fr_minmax(420px,560px)_1fr]">
        {/* Left agents */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
          {leftAgents.map((agent) => (
            <AgentTile
              key={agent.id}
              agent={agent}
              onClick={() => setSelectedAgentId(agent.id)}
            />
          ))}
        </div>

        {/* Center core */}
        <div className="order-first xl:order-none">
          <CentralCorePanel />
        </div>

        {/* Right agents */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
          {rightAgents.map((agent) => (
            <AgentTile
              key={agent.id}
              agent={agent}
              onClick={() => setSelectedAgentId(agent.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
