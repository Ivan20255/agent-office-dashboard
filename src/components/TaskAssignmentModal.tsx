import { useState } from 'react';
import { X, Briefcase, ChevronDown } from 'lucide-react';
import type { Agent, Task } from '../types';

interface TaskAssignmentModalProps {
  agents: Agent[];
  onClose: () => void;
  onAssign: (agentId: string, task: Task) => void;
}

const taskPresets = [
  { title: 'Code Review', description: 'Review pull request for bugs and style' },
  { title: 'Write Tests', description: 'Add unit tests for new feature' },
  { title: 'Debug Issue', description: 'Investigate and fix reported bug' },
  { title: 'Documentation', description: 'Update API documentation' },
  { title: 'Research', description: 'Research new technology or approach' },
  { title: 'Optimize', description: 'Improve performance of existing code' },
];

export function TaskAssignmentModal({ agents, onClose, onAssign }: TaskAssignmentModalProps) {
  const [selectedAgent, setSelectedAgent] = useState<string>('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [showPresets, setShowPresets] = useState(false);

  const handleSubmit = () => {
    if (!selectedAgent || !taskTitle) return;

    const task: Task = {
      id: `task-${Date.now()}`,
      title: taskTitle,
      description: taskDescription,
      status: 'pending',
      startTime: new Date(),
    };

    onAssign(selectedAgent, task);
  };

  const selectPreset = (preset: typeof taskPresets[0]) => {
    setTaskTitle(preset.title);
    setTaskDescription(preset.description);
    setShowPresets(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-gray-800 rounded-2xl border border-gray-700 w-full max-w-lg">
        {/* Header */}
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Assign New Task</h2>
              <p className="text-sm text-gray-400">Delegate work to your team</p>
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
          {/* Agent Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Select Agent
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {agents.map(agent => (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent.id)}
                  className={`
                    flex items-center gap-3 p-3 rounded-xl border-2 transition-all
                    ${selectedAgent === agent.id
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-gray-700 bg-gray-700/30 hover:border-gray-600'
                    }
                  `}
                >
                  <img 
                    src={agent.avatar} 
                    alt={agent.name}
                    className="w-10 h-10 rounded-lg bg-gray-600"
                  />
                  <div className="text-left">
                    <p className="font-medium text-white text-sm">{agent.name}</p>
                    <p className="text-xs text-gray-400">{agent.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Task Details */}
          <div className="space-y-4">
            {/* Task Presets */}
            <div className="relative">
              <button
                onClick={() => setShowPresets(!showPresets)}
                className="w-full flex items-center justify-between px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-left hover:bg-gray-700 transition-colors"
              >
                <span className="text-gray-300">Quick Select Task Type</span>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showPresets ? 'rotate-180' : ''}`} />
              </button>
              
              {showPresets && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-gray-700 border border-gray-600 rounded-xl overflow-hidden z-10">
                  {taskPresets.map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => selectPreset(preset)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-600 transition-colors border-b border-gray-600 last:border-0"
                    >
                      <p className="font-medium text-white">{preset.title}</p>
                      <p className="text-sm text-gray-400">{preset.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Task Title */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Task Title
              </label>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Enter task title..."
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Task Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                placeholder="Describe the task..."
                rows={3}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={!selectedAgent || !taskTitle}
            className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-medium transition-colors"
          >
            Assign Task
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
