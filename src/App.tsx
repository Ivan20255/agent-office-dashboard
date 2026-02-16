import { useState, useEffect, useCallback } from 'react';
import { 
  CheckCircle2, 
  Users, 
  Zap,
  MessageSquare,
  Briefcase,
  Plus,
  Bot,
  Send,
  Loader2
} from 'lucide-react';
import type { Agent, AgentStatus, Task } from './types';
import { generateMockAgents, updateAgentStatus, queryClaude } from './data/agents';
import { AgentCard } from './components/AgentCard';
import { AgentDetailModal } from './components/AgentDetailModal';
import { TaskAssignmentModal } from './components/TaskAssignmentModal';
import { OfficeFloor } from './components/OfficeFloor';

function App() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [bossMessage, setBossMessage] = useState("Good morning team! Let's make today productive. 💪");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState<string[]>([]);
  const [claudeMessage, setClaudeMessage] = useState('');
  const [claudeResponse, setClaudeResponse] = useState('');
  const [isClaudeLoading, setIsClaudeLoading] = useState(false);
  const [showClaudeChat, setShowClaudeChat] = useState(false);

  // Initialize agents
  useEffect(() => {
    setAgents(generateMockAgents());
  }, []);

  // Update clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate agent activity
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prevAgents => 
        prevAgents.map(agent => updateAgentStatus(agent))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAssignTask = useCallback((agentId: string, task: Task) => {
    setAgents(prevAgents =>
      prevAgents.map(agent =>
        agent.id === agentId
          ? {
              ...agent,
              status: 'working' as AgentStatus,
              currentTask: task,
              taskHistory: [task, ...agent.taskHistory]
            }
          : agent
      )
    );
    setNotifications(prev => [`Task assigned to ${agents.find(a => a.id === agentId)?.name}`, ...prev].slice(0, 5));
    setShowTaskModal(false);
  }, [agents]);

  const handleCheckIn = useCallback((agentId: string) => {
    const agent = agents.find(a => a.id === agentId);
    if (agent) {
      setBossMessage(`Checking in with ${agent.name}... How's the ${agent.currentTask?.title || 'current work'} going?`);
      setTimeout(() => {
        setBossMessage("Great progress team! Keep it up. 🚀");
      }, 3000);
    }
  }, [agents]);

  const handleClaudeQuery = useCallback(async () => {
    if (!claudeMessage.trim()) return;
    
    setIsClaudeLoading(true);
    setClaudeResponse('');
    
    const response = await queryClaude(claudeMessage);
    setClaudeResponse(response);
    setIsClaudeLoading(false);
    
    // Update boss message
    setBossMessage(`Claude processed a request: "${claudeMessage.substring(0, 50)}..."`);
    
    // Update Claude agent status
    setAgents(prevAgents =>
      prevAgents.map(agent =>
        agent.id === 'claude-real'
          ? {
              ...agent,
              status: 'working' as AgentStatus,
              currentTask: {
                id: `task-${Date.now()}`,
                title: 'Processing API Query',
                description: claudeMessage.substring(0, 100),
                status: 'completed',
                startTime: new Date(),
                endTime: new Date(),
                duration: 1
              }
            }
          : agent
      )
    );
  }, [claudeMessage]);

  const stats = {
    total: agents.length,
    working: agents.filter(a => a.status === 'working').length,
    idle: agents.filter(a => a.status === 'idle').length,
    completed: agents.filter(a => a.status === 'completed').length,
    totalTasks: agents.reduce((acc, a) => acc + a.tasksCompletedToday, 0),
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 overflow-hidden">
      {/* Header - Boss Bar */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Agent Office</h1>
            <p className="text-sm text-gray-400">Boss Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          {/* Stats */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-gray-400">Agents:</span>
              <span className="font-semibold text-white">{stats.total}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-400">Working:</span>
              <span className="font-semibold text-white">{stats.working}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span className="text-gray-400">Completed:</span>
              <span className="font-semibold text-white">{stats.totalTasks}</span>
            </div>
          </div>

          {/* Time */}
          <div className="text-right">
            <div className="text-2xl font-mono font-bold text-white">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-xs text-gray-400">
              {currentTime.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
      </header>

      {/* Boss Message Bar */}
      <div className="bg-gradient-to-r from-purple-900/50 via-gray-800 to-pink-900/50 border-b border-gray-700 px-6 py-3 flex items-center gap-3 shrink-0">
        <MessageSquare className="w-5 h-5 text-purple-400" />
        <span className="text-gray-200">{bossMessage}</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Office Floor Plan */}
        <div className="flex-1 relative overflow-auto bg-gray-950">
          <OfficeFloor 
            agents={agents}
            onSelectAgent={setSelectedAgent}
            onCheckIn={handleCheckIn}
          />
        </div>

        {/* Sidebar - Agent List */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col shrink-0">
          <div className="p-4 border-b border-gray-700 flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <Users className="w-4 h-4" />
              Team Members
            </h2>
            <button
              onClick={() => setShowTaskModal(true)}
              className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {agents.map(agent => (
              <AgentCard
                key={agent.id}
                agent={agent}
                onClick={() => setSelectedAgent(agent)}
                isSelected={selectedAgent?.id === agent.id}
              />
            ))}
          </div>

          {/* Claude Chat Panel */}
          <div className="border-t border-gray-700">
            <button
              onClick={() => setShowClaudeChat(!showClaudeChat)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-orange-400" />
                <span className="font-semibold text-white">Chat with Claude</span>
              </div>
              <span className="text-xs text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full">Live API</span>
            </button>

            {showClaudeChat && (
              <div className="p-4 space-y-3 bg-gray-700/30">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={claudeMessage}
                    onChange={(e) => setClaudeMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleClaudeQuery()}
                    placeholder="Ask Claude anything..."
                    className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  />
                  <button
                    onClick={handleClaudeQuery}
                    disabled={isClaudeLoading || !claudeMessage.trim()}
                    className="p-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
                  >
                    {isClaudeLoading ? (
                      <Loader2 className="w-4 h-4 text-white animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>

                {claudeResponse && (
                  <div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300 max-h-40 overflow-y-auto">
                    <p className="text-orange-400 font-semibold text-xs mb-1">Claude:</p>
                    {claudeResponse}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Notifications */}
          {notifications.length > 0 && (
            <div className="p-4 border-t border-gray-700 space-y-2">
              <h3 className="text-xs font-semibold text-gray-500 uppercase">Recent Activity</h3>
              {notifications.map((notif, i) => (
                <div key={i} className="text-sm text-gray-300 bg-gray-700/50 px-3 py-2 rounded-lg">
                  {notif}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {selectedAgent && (
        <AgentDetailModal 
          agent={selectedAgent}
          onClose={() => setSelectedAgent(null)}
          onCheckIn={() => handleCheckIn(selectedAgent.id)}
        />
      )}

      {showTaskModal && (
        <TaskAssignmentModal 
          agents={agents}
          onClose={() => setShowTaskModal(false)}
          onAssign={handleAssignTask}
        />
      )}
    </div>
  );
}

export default App;
