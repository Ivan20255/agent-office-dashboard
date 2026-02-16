export type AgentStatus = 'idle' | 'working' | 'completed' | 'error' | 'meeting';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'failed';
  startTime: Date;
  endTime?: Date;
  duration?: number; // in minutes
}

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  role: string;
  status: AgentStatus;
  currentTask?: Task;
  taskHistory: Task[];
  deskPosition: {
    x: number;
    y: number;
    rotation: number;
  };
  efficiency: number; // 0-100
  tasksCompletedToday: number;
}

export interface OfficeState {
  agents: Agent[];
  bossStatus: 'in-office' | 'away' | 'in-meeting';
  lastChecked: Date;
}
