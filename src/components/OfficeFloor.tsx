import { useState } from 'react';
import { 
  Monitor, 
  Coffee, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  MessageSquare,
  Eye
} from 'lucide-react';
import type { Agent } from '../types';

interface OfficeFloorProps {
  agents: Agent[];
  onSelectAgent: (agent: Agent) => void;
  onCheckIn: (agentId: string) => void;
}

const statusConfig = {
  idle: { color: 'bg-gray-500', glow: 'agent-glow-idle', icon: Coffee },
  working: { color: 'bg-blue-500', glow: 'agent-glow-working', icon: Monitor },
  completed: { color: 'bg-green-500', glow: 'agent-glow-completed', icon: CheckCircle2 },
  error: { color: 'bg-red-500', glow: '', icon: AlertCircle },
  meeting: { color: 'bg-purple-500', glow: '', icon: Clock },
};

export function OfficeFloor({ agents, onSelectAgent, onCheckIn }: OfficeFloorProps) {
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full min-h-[600px] overflow-auto">
      {/* Floor Background */}
      <div className="absolute inset-0 floor-pattern bg-office-floor">
        {/* Room Boundaries */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-office-wall" />
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-office-wall" />
        <div className="absolute top-0 left-0 bottom-0 w-4 bg-office-wall" />
        <div className="absolute top-0 right-0 bottom-0 w-4 bg-office-wall" />

        {/* Boss Office (Top Right) */}
        <div className="absolute top-8 right-8 w-48 h-64 bg-gray-800/50 border-2 border-gray-600 rounded-xl flex flex-col items-center justify-center">
          <div className="text-gray-500 text-sm font-semibold mb-2">BOSS OFFICE</div>
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <span className="text-2xl">👔</span>
          </div>
          <div className="mt-2 text-gray-400 text-xs">Eva (You)</div>
        </div>

        {/* Meeting Room (Top Left) */}
        <div className="absolute top-8 left-8 w-56 h-48 bg-gray-800/50 border-2 border-gray-600 rounded-xl flex flex-col items-center justify-center">
          <div className="text-gray-500 text-sm font-semibold mb-2">MEETING ROOM</div>
          <div className="flex gap-2">
            <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center">🪑</div>
            <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center">🪑</div>
            <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center">🪑</div>
          </div>
          <div className="w-32 h-16 mt-2 rounded-lg bg-gray-700 flex items-center justify-center text-2xl">📊</div>
        </div>

        {/* Coffee Station (Bottom Left) */}
        <div className="absolute bottom-8 left-8 w-32 h-24 bg-gray-800/50 border-2 border-gray-600 rounded-xl flex flex-col items-center justify-center">
          <span className="text-3xl">☕</span>
          <span className="text-gray-500 text-xs mt-1">Coffee Bar</span>
        </div>

        {/* Agent Desks */}
        {agents.map((agent) => {
          const config = statusConfig[agent.status];
          const StatusIcon = config.icon;
          const isHovered = hoveredAgent === agent.id;

          return (
            <div
              key={agent.id}
              className="absolute transition-all duration-300"
              style={{
                left: `${agent.deskPosition.x}px`,
                top: `${agent.deskPosition.y}px`,
                transform: `rotate(${agent.deskPosition.rotation}deg)`,
              }}
              onMouseEnter={() => setHoveredAgent(agent.id)}
              onMouseLeave={() => setHoveredAgent(null)}
            >
              {/* Desk */}
              <div 
                className="relative cursor-pointer group"
                onClick={() => onSelectAgent(agent)}
              >
                {/* Desk Surface */}
                <div className="w-32 h-20 bg-office-desk rounded-lg desk-shadow relative">
                  {/* Computer Monitor */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-10 bg-gray-800 rounded border-2 border-gray-600">
                    <div className={`w-full h-full rounded ${config.color} opacity-30`} />
                    {/* Screen Content */}
                    <div className="absolute inset-1 bg-gray-900 rounded flex items-center justify-center">
                      <StatusIcon className={`w-4 h-4 ${config.color.replace('bg-', 'text-')}`} />
                    </div>
                  </div>

                  {/* Keyboard */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-2 bg-gray-700 rounded" />

                  {/* Chair */}
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-8 bg-gray-700 rounded-lg border-2 border-gray-600">
                    {/* Agent Avatar on Chair */}
                    <div className={`
                      absolute -top-8 left-1/2 -translate-x-1/2 
                      w-10 h-10 rounded-full overflow-hidden
                      border-2 border-gray-600
                      ${config.glow}
                      transition-all duration-300
                      ${isHovered ? 'scale-125 z-50' : ''}
                    `}>
                      <img 
                        src={agent.avatar} 
                        alt={agent.name}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 ${config.color} opacity-20`} />
                    </div>
                  </div>
                </div>

                {/* Agent Name Label */}
                <div className={`
                  absolute -top-12 left-1/2 -translate-x-1/2
                  px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap
                  transition-all duration-200
                  ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                  glass-panel text-white
                `}>
                  {agent.name}
                  {agent.currentTask && (
                    <div className="text-gray-400 text-[10px]">{agent.currentTask.title}</div>
                  )}
                </div>

                {/* Status Indicator */}
                <div className={`
                  absolute -top-2 -right-2 w-4 h-4 rounded-full ${config.color}
                  border-2 border-gray-800
                  ${agent.status === 'working' ? 'animate-pulse' : ''}
                `} />

                {/* Quick Actions (on hover) */}
                <div className={`
                  absolute -right-24 top-0 flex flex-col gap-1
                  transition-all duration-200
                  ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}
                `}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCheckIn(agent.id);
                    }}
                    className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg shadow-lg"
                    title="Check In"
                  >
                    <MessageSquare className="w-3 h-3 text-white" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectAgent(agent);
                    }}
                    className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg shadow-lg"
                    title="View Details"
                  >
                    <Eye className="w-3 h-3 text-white" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Decorative Plants */}
        <div className="absolute bottom-8 right-8 text-4xl">🪴</div>
        <div className="absolute top-1/2 left-4 text-3xl">🌿</div>
        <div className="absolute bottom-1/3 right-1/4 text-3xl">🌱</div>
      </div>
    </div>
  );
}
