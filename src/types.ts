export type AppView = 
  | 'files'
  | 'workflows'
  | 'projects'
  | 'dashboards'
  | 'reports'
  | 'apps'
  | 'scheduler'
  | 'system'
  | 'about';

export interface WorkspaceFile {
  id: string;
  name: string;
  path: string;
  type: 'md' | 'csv' | 'json' | 'code' | 'txt' | 'pdf';
  size: string;
  lastModified: string;
  content: string;
  tags: string[];
  pinned?: boolean;
  analysis?: DocumentAnalysis;
}

export interface DocumentAnalysis {
  summary: string;
  keyInsights: string[];
  metrics: { label: string; value: string; trend?: 'up' | 'down' | 'neutral' }[];
  suggestedActions: string[];
  tableData?: Record<string, any>[];
}

export interface WorkflowStep {
  id: string;
  label: string;
  tool: string;
  description: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  output?: string;
  durationMs?: number;
}

export interface Workflow {
  id: string;
  title: string;
  description: string;
  category: 'Data Processing' | 'Security & Audit' | 'Reporting' | 'Automation';
  trigger: string;
  steps: WorkflowStep[];
  status: 'idle' | 'running' | 'completed' | 'failed';
  lastRun?: string;
  executionCount: number;
}

export interface ProjectTask {
  id: string;
  title: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'high' | 'medium' | 'low';
  assignee: string;
  dueDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'active' | 'on_track' | 'at_risk' | 'completed';
  priority: 'High' | 'Critical' | 'Medium';
  lead: string;
  dueDate: string;
  tasks: ProjectTask[];
  linkedFileIds: string[];
  healthScore: number;
}

export interface ChartWidget {
  id: string;
  type: 'kpi' | 'bar' | 'area' | 'pie' | 'table';
  title: string;
  description?: string;
  value?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  dataKey?: string;
  categoryKey?: string;
  data?: Record<string, any>[];
  color?: string;
}

export interface Dashboard {
  id: string;
  title: string;
  description: string;
  category: string;
  lastUpdated: string;
  widgets: ChartWidget[];
}

export interface ReportSection {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'callout' | 'table' | 'metrics';
  metrics?: { label: string; value: string }[];
}

export interface Report {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  category: string;
  status: 'draft' | 'published' | 'archived';
  sections: ReportSection[];
  referencedFileIds: string[];
}

export interface ConnectedApp {
  id: string;
  name: string;
  iconName: string;
  category: 'Communication' | 'Productivity' | 'Storage' | 'Developer' | 'Analytics';
  connected: boolean;
  status: 'active' | 'idle' | 'error' | 'disconnected';
  lastSync: string;
  stats: string;
  capabilities: string[];
}

export interface ScheduledJob {
  id: string;
  name: string;
  cron: string;
  humanSchedule: string;
  targetWorkflowId: string;
  targetWorkflowName: string;
  enabled: boolean;
  nextRun: string;
  lastRunStatus: 'success' | 'failed' | 'pending' | 'none';
}

export interface SystemLog {
  id: string;
  timestamp: string;
  source: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  details?: string;
}

export interface AssistantCommandResponse {
  message: string;
  suggestedView?: AppView;
  createdArtifact?: {
    type: 'report' | 'dashboard' | 'workflow' | 'file';
    data: any;
  };
  systemLogs?: string[];
  activeContextFiles?: string[];
}
