import type { Agent, AgentStatus, Task } from '../types';

const agentNames = [
  'Eva', 'Kimi', 'Claude', 'GPT-4', 'Gemini', 'Llama', 'Copilot', 'Cursor',
  'Perplexity', 'Jasper', 'Copy.ai', 'Midjourney', 'DALL-E', 'Stable Diffusion'
];

// Claude API configuration - set VITE_CLAUDE_API_KEY in your .env file
const CLAUDE_API_KEY = import.meta.env.VITE_CLAUDE_API_KEY || '';

export async function queryClaude(prompt: string): Promise<string> {
  if (!CLAUDE_API_KEY) {
    return 'Error: Claude API key not configured. Add VITE_CLAUDE_API_KEY to your .env file.';
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('Claude API error:', error);
    return 'Error: Could not reach Claude API';
  }
}

const roles = [
  'Code Assistant', 'Researcher', 'Writer', 'Designer', 'Analyst', 
  'Debugger', 'Reviewer', 'Planner', 'Optimizer', 'Tester'
];

const taskTemplates = [
  { title: 'Review Code PR', description: 'Reviewing pull request #234' },
  { title: 'Write Documentation', description: 'Updating API docs' },
  { title: 'Debug Error', description: 'Investigating production bug' },
  { title: 'Research Topic', description: 'Gathering information on new tech' },
  { title: 'Optimize Query', description: 'Improving database performance' },
  { title: 'Design UI', description: 'Creating mockups for new feature' },
  { title: 'Write Tests', description: 'Adding unit test coverage' },
  { title: 'Analyze Data', description: 'Processing analytics reports' },
  { title: 'Refactor Module', description: 'Cleaning up legacy code' },
  { title: 'Meeting Notes', description: 'Summarizing team meeting' },
];

export function generateMockAgents(): Agent[] {
  const agents: Agent[] = agentNames.slice(0, 8).map((name, index) => {
    const isWorking = Math.random() > 0.3;
    const currentTask = isWorking ? generateNewTask() : undefined;

    return {
      id: `agent-${index}`,
      name,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
      role: roles[index % roles.length],
      status: (isWorking ? 'working' : 'idle') as AgentStatus,
      currentTask,
      taskHistory: Array.from({ length: Math.floor(Math.random() * 5) + 1 }, generateNewTask),
      deskPosition: calculateDeskPosition(index),
      efficiency: Math.floor(Math.random() * 30) + 70, // 70-100%
      tasksCompletedToday: Math.floor(Math.random() * 10) + 1,
    };
  });

  // Replace the mock Claude with the real API-powered Claude
  const claudeIndex = agents.findIndex(a => a.name === 'Claude');
  if (claudeIndex >= 0) {
    agents[claudeIndex] = {
      ...agents[claudeIndex],
      id: 'claude-real',
      name: 'Claude (Live)',
      role: 'AI Assistant (API Connected)',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ClaudeReal',
      efficiency: 95,
    };
  }

  return agents;
}

export function generateNewTask(): Task {
  const template = taskTemplates[Math.floor(Math.random() * taskTemplates.length)];
  return {
    id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    title: template.title,
    description: template.description,
    status: Math.random() > 0.5 ? 'in-progress' : 'pending',
    startTime: new Date(),
  };
}

export function updateAgentStatus(agent: Agent): Agent {
  // Simulate agent state changes
  const rand = Math.random();
  
  if (agent.status === 'working' && rand > 0.7) {
    // Task completed
    return {
      ...agent,
      status: 'completed',
      currentTask: agent.currentTask ? {
        ...agent.currentTask,
        status: 'completed',
        endTime: new Date(),
        duration: Math.floor(Math.random() * 60) + 10,
      } : undefined,
      tasksCompletedToday: agent.tasksCompletedToday + 1,
    };
  }
  
  if (agent.status === 'completed' && rand > 0.6) {
    // Back to idle or new task
    const newTask = Math.random() > 0.5 ? generateNewTask() : undefined;
    return {
      ...agent,
      status: newTask ? 'working' : 'idle',
      currentTask: newTask,
    };
  }
  
  if (agent.status === 'idle' && rand > 0.8) {
    // New task assigned
    return {
      ...agent,
      status: 'working',
      currentTask: generateNewTask(),
    };
  }
  
  return agent;
}

function calculateDeskPosition(index: number): { x: number; y: number; rotation: number } {
  // Create a grid layout for desks
  const columns = 4;
  const spacingX = 200;
  const spacingY = 150;
  const startX = 100;
  const startY = 100;
  
  const row = Math.floor(index / columns);
  const col = index % columns;
  
  // Add some variation to make it look more natural
  const offsetX = (Math.random() - 0.5) * 20;
  const offsetY = (Math.random() - 0.5) * 20;
  
  return {
    x: startX + col * spacingX + offsetX,
    y: startY + row * spacingY + offsetY,
    rotation: (Math.random() - 0.5) * 10, // Slight random rotation
  };
}
