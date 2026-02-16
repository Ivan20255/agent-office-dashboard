import { 
  Monitor, 
  Coffee, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Activity
} from 'lucide-react';
import type { Agent } from '../types';

interface AgentCardProps {
  agent: Agent;
  onClick: () => void;
  isSelected: boolean;
}

const statusConfig = {
  idle: { color: 'bg-gray-500', icon: Coffee, label: 'Idle' },
  working: { color: 'bg-blue-500', icon: Monitor, label: 'Working' },
  completed: { color: 'bg-green-500', icon: CheckCircle2, label: 'Done' },
  error: { color: 'bg-red-500', icon: AlertCircle, label: 'Error' },
  meeting: { color: 'bg-purple-500', icon: Clock, label: 'Meeting' },
};

export function AgentCard({ agent, onClick, isSelected }: AgentCardProps) {
  const config = statusConfig[agent.status];
  const StatusIcon = config.icon;

  return (
    <div
      onClick={onClick}
      className={`
        p-4 rounded-xl cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'bg-blue-500/20 border-2 border-blue-500' 
          : 'bg-gray-700/50 border-2 border-transparent hover:bg-gray-700 hover:border-gray-600'
        }
      `}
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative">
          <img 
            src={agent.avatar} 
            alt={agent.name}
            className="w-12 h-12 rounded-xl bg-gray-600"
          />
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ${config.color} border-2 border-gray-800`} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white truncate">{agent.name}</h3>
            <StatusIcon className={`w-4 h-4 ${config.color.replace('bg-', 'text-')}`} />
          </div>
          <p className="text-sm text-gray-400 truncate">{agent.role}</p>
          
          {agent.currentTask && (
            <p className="text-xs text-gray-500 truncate mt-1">
              {agent.currentTask.title}
            </p>
          )}
        </div>
      </div>

      {/* Efficiency Bar */}
      <div className="mt-3 flex items-center gap-2">
        <Activity className="w-3 h-3 text-gray-500" />
        <div className="flex-1 h-1.5 bg-gray-600 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-500"
            style={{ width: `${agent.efficiency}%` }}
          />
        </div>
        <span className="text-xs text-gray-400">{agent.efficiency}%</span>
      </div>
    </div>
  );
}
