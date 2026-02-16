import { X, CheckCircle2, Clock, Calendar, Activity, MessageSquare, Briefcase } from 'lucide-react';
import type { Agent } from '../types';
import { formatDistanceToNow } from 'date-fns';

interface AgentDetailModalProps {
  agent: Agent;
  onClose: () => void;
  onCheckIn: () => void;
}

const statusColors = {
  idle: 'text-gray-400',
  working: 'text-blue-400',
  completed: 'text-green-400',
  error: 'text-red-400',
  meeting: 'text-purple-400',
};

export function AgentDetailModal({ agent, onClose, onCheckIn }: AgentDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-gray-800 rounded-2xl border border-gray-700 w-full max-w-2xl max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-700 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img 
              src={agent.avatar} 
              alt={agent.name}
              className="w-20 h-20 rounded-2xl bg-gray-700"
            />
            <div>
              <h2 className="text-2xl font-bold text-white">{agent.name}</h2>
              <p className="text-gray-400">{agent.role}</p>
              <div className={`inline-flex items-center gap-2 mt-2 ${statusColors[agent.status]}`}>
                <div className={`w-2 h-2 rounded-full bg-current ${agent.status === 'working' ? 'animate-pulse' : ''}`} />
                <span className="text-sm font-medium capitalize">{agent.status}</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-1">
                <Activity className="w-4 h-4" />
                <span className="text-sm">Efficiency</span>
              </div>
              <div className="text-2xl font-bold text-white">{agent.efficiency}%</div>
              <div className="mt-2 h-2 bg-gray-600 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                  style={{ width: `${agent.efficiency}%` }}
                />
              </div>
            </div>
            <div className="bg-gray-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm">Tasks Today</span>
              </div>
              <div className="text-2xl font-bold text-white">{agent.tasksCompletedToday}</div>
            </div>
            <div className="bg-gray-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 text-gray-400 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Total History</span>
              </div>
              <div className="text-2xl font-bold text-white">{agent.taskHistory.length}</div>
            </div>
          </div>

          {/* Current Task */}
          {agent.currentTask && (
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <Briefcase className="w-4 h-4" />
                <span className="font-medium">Current Task</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{agent.currentTask.title}</h3>
              <p className="text-gray-400 mt-1">{agent.currentTask.description}</p>
              <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Started {formatDistanceToNow(agent.currentTask.startTime)} ago</span>
              </div>
            </div>
          )}

          {/* Task History */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Recent Task History</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {agent.taskHistory.slice(0, 5).map((task) => (
                <div 
                  key={task.id}
                  className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`
                      w-2 h-2 rounded-full
                      ${task.status === 'completed' ? 'bg-green-500' : 
                        task.status === 'failed' ? 'bg-red-500' : 'bg-blue-500'}
                    `} />
                    <div>
                      <p className="text-white font-medium">{task.title}</p>
                      <p className="text-sm text-gray-500">{task.description}</p>
                    </div>
                  </div>
                  {task.duration && (
                    <span className="text-sm text-gray-400">{task.duration}m</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-700 flex gap-3">
          <button
            onClick={onCheckIn}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Check In with {agent.name}
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
