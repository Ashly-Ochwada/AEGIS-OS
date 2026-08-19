import {
  WorkspaceFile,
  Workflow,
  Project,
  Dashboard,
  Report,
  ConnectedApp,
  ScheduledJob,
  SystemLog,
} from '../types';

export const INITIAL_FILES: WorkspaceFile[] = [
  {
    id: 'f1',
    name: 'financial_summary_q3.csv',
    path: '/workspace/finance/financial_summary_q3.csv',
    type: 'csv',
    size: '14.2 KB',
    lastModified: 'Today, 09:15 AM',
    tags: ['finance', 'revenue', 'q3', 'metrics'],
    pinned: true,
    content: `Month,Revenue,MRR,CAC,LTV,ChurnRate,OperatingCost
Jul 2026,142000,138000,420,4800,2.1,68000
Aug 2026,158000,154000,390,5100,1.8,71000
Sep 2026,176000,172000,365,5400,1.5,73000
Oct 2026,191000,188000,340,5800,1.4,75000
Nov 2026,210000,205000,310,6100,1.2,78000`,
    analysis: {
      summary: 'Q3 & Q4 Financial Performance shows sustained exponential MRR growth with dropping customer acquisition cost (CAC) and record-low churn at 1.2%.',
      keyInsights: [
        'Revenue grew by +47.8% from July ($142k) to November ($210k).',
        'Customer Acquisition Cost dropped -26.2% from $420 to $310.',
        'Gross Operating Margin expanded to 62.8% in November.',
        'Monthly Churn decreased steadily from 2.1% to 1.2%.'
      ],
      metrics: [
        { label: 'Nov Revenue', value: '$210,000', trend: 'up' },
        { label: 'Current MRR', value: '$205,000', trend: 'up' },
        { label: 'Avg CAC', value: '$310', trend: 'down' },
        { label: 'Nov Churn', value: '1.2%', trend: 'down' }
      ],
      suggestedActions: [
        'Generate Q3/Q4 Financial Digest Report for Board.',
        'Export Churn metrics to Executive Dashboard.',
        'Schedule monthly CAC tracking workflow.'
      ]
    }
  },
  {
    id: 'f2',
    name: 'system_architecture_spec.md',
    path: '/workspace/engineering/system_architecture_spec.md',
    type: 'md',
    size: '8.7 KB',
    lastModified: 'Yesterday, 04:30 PM',
    tags: ['architecture', 'cloud', 'security', 'v2'],
    pinned: true,
    content: `# Aegis OS System Architecture v2.4

## Overview
Aegis OS is a distributed desktop operating companion designed for context-aware workflow automation, autonomous file document intelligence, and multi-service orchestration.

## Core Modules
1. **Context Memory Engine**: Hybrid vector & symbolic graph indexing workspace documents in real-time.
2. **Workflow Pipeline Controller**: Non-blocking asynchronous step execution with fallback nodes.
3. **Dynamic Synthetic Dashboard Generator**: Converts unstructured system metrics and tabular document context into interactive reactive charts.
4. **App Connector Relay**: OAuth-secured IPC bridge connecting Google Workspace, Slack, Cloud Drive, and Shell.

## Security & Compliance
- AES-256 encrypted payload transit
- Role-Based Access Control (RBAC) on all virtual system calls
- Immutable audit logging for autonomous action triggers`
  },
  {
    id: 'f3',
    name: 'customer_feedback_sentiment.json',
    path: '/workspace/product/customer_feedback_sentiment.json',
    type: 'json',
    size: '22.1 KB',
    lastModified: 'Aug 2, 2026',
    tags: ['product', 'feedback', 'nlp', 'sentiment'],
    pinned: false,
    content: `{
  "survey_period": "Q3 2026",
  "total_respondents": 482,
  "overall_nps": 68,
  "sentiment_breakdown": {
    "positive": 78,
    "neutral": 14,
    "negative": 8
  },
  "top_requested_features": [
    "Native Google Calendar & Meet integration",
    "Automated Slack digest scheduling",
    "Export reports directly to PDF/Docx",
    "Custom drag-and-drop workflow nodes"
  ],
  "sample_quotes": [
    {
      "user": "Enterprise Lead @ Acme Corp",
      "text": "The AI Operating Assistant replaced 4 separate automation tools for our engineering team.",
      "sentiment": "Very Positive"
    },
    {
      "user": "Product Manager @ FinTech",
      "text": "The document analysis and automated dashboard generation is insanely fast.",
      "sentiment": "Positive"
    }
  ]
}`
  },
  {
    id: 'f4',
    name: 'security_compliance_audit_2026.txt',
    path: '/workspace/security/security_compliance_audit_2026.txt',
    type: 'txt',
    size: '5.3 KB',
    lastModified: 'Jul 28, 2026',
    tags: ['security', 'audit', 'compliance', 'iso27001'],
    pinned: false,
    content: `AUDIT REPORT: Aegis OS Platform Security Scan
Date: July 28, 2026
Inspector: Automated Aegis Security Sentinel

Findings Summary:
- Threat Level: LOW
- Vulnerabilities Detected: 0 High, 1 Medium (Stale API Token in dev sandbox), 3 Informational
- SOC 2 Type II Compliance Status: PASSED (99.4% controls satisfied)
- ISO 27001 Audit Status: PASSED

Recommended Remediation:
1. Revoke dev sandbox API token created on June 12.
2. Enable 2FA mandate for all external workspace connectors.
3. Schedule weekly automated security workflow.`
  }
];

export const INITIAL_WORKFLOWS: Workflow[] = [
  {
    id: 'wf1',
    title: 'Automated Executive Performance Digest',
    description: 'Reads financial CSV files, synthesizes KPI changes, generates a markdown report, and drafts a email digest for stakeholders.',
    category: 'Reporting',
    trigger: 'On File Created in /workspace/finance or Manual Trigger',
    status: 'idle',
    executionCount: 14,
    lastRun: 'Today, 08:00 AM',
    steps: [
      {
        id: 's1',
        label: 'Scan & Parse Financial Data',
        tool: 'File Browser & CSV Parser',
        description: 'Read /workspace/finance/financial_summary_q3.csv and extract monthly trends.',
        status: 'idle'
      },
      {
        id: 's2',
        label: 'AI Trend & Anomaly Synthesis',
        tool: 'Gemini Context Engine',
        description: 'Analyze MRR velocity, CAC reduction, and profitability margins.',
        status: 'idle'
      },
      {
        id: 's3',
        label: 'Build Executive Dashboard',
        tool: 'Dashboard Synthesizer',
        description: 'Update Executive Revenue & Usage Overview widgets.',
        status: 'idle'
      },
      {
        id: 's4',
        label: 'Draft Stakeholder Briefing Email',
        tool: 'Connected App: Email Client',
        description: 'Prepare clean email draft with key takeaways.',
        status: 'idle'
      }
    ]
  },
  {
    id: 'wf2',
    title: 'Security Compliance & Vulnerability Audit',
    description: 'Scans system audit logs, inspects config files, checks API credential hygiene, and logs compliance scores.',
    category: 'Security & Audit',
    trigger: 'Scheduled Cron (Every Monday at 06:00 AM)',
    status: 'idle',
    executionCount: 28,
    lastRun: 'Yesterday, 06:00 AM',
    steps: [
      {
        id: 's21',
        label: 'Inspect Environment & Key Hygiene',
        tool: 'Security Inspector',
        description: 'Check active API keys, token expiration dates, and permission scopes.',
        status: 'idle'
      },
      {
        id: 's22',
        label: 'Analyze Audit Logs with AI',
        tool: 'Gemini Threat Analyzer',
        description: 'Scan system logs for anomaly signatures or unexpected access spikes.',
        status: 'idle'
      },
      {
        id: 's23',
        label: 'Publish Compliance Report',
        tool: 'Report Engine',
        description: 'Generate /workspace/security/audit_report_latest.md.',
        status: 'idle'
      },
      {
        id: 's24',
        label: 'Dispatch Slack Alert to #devops-security',
        tool: 'Connected App: Slack Connector',
        description: 'Send high-level pass status to security channel.',
        status: 'idle'
      }
    ]
  },
  {
    id: 'wf3',
    title: 'Customer Feedback & Sentiment Router',
    description: 'Ingests survey JSON data, categorizes feature requests into Jira/Project tasks, and alerts product managers.',
    category: 'Data Processing',
    trigger: 'On File Created in /workspace/product',
    status: 'idle',
    executionCount: 9,
    lastRun: 'Aug 2, 2026',
    steps: [
      {
        id: 's31',
        label: 'Parse Feedback JSON',
        tool: 'JSON Stream Ingestor',
        description: 'Extract respondent scores, NPS breakdown, and verbatim quotes.',
        status: 'idle'
      },
      {
        id: 's32',
        label: 'Extract Actionable Features',
        tool: 'Gemini NLP Classifier',
        description: 'Group unstructured feedback into feature categories with priority tags.',
        status: 'idle'
      },
      {
        id: 's33',
        label: 'Sync to Project Task Board',
        tool: 'Project Manager Tool',
        description: 'Create new project tasks under Aegis Core v2.4 backlog.',
        status: 'idle'
      }
    ]
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Aegis Core v2.4 Operating Release',
    description: 'Next-generation desktop companion core engine with contextual workflow execution and connected app bridges.',
    progress: 82,
    status: 'on_track',
    priority: 'Critical',
    lead: 'Sarah Jenkins (Principal Architect)',
    dueDate: 'Aug 20, 2026',
    healthScore: 96,
    linkedFileIds: ['f2', 'f4'],
    tasks: [
      {
        id: 'pt1',
        title: 'Optimize context memory index lookup latency below 50ms',
        status: 'in_progress',
        priority: 'high',
        assignee: 'David Chen',
        dueDate: 'Aug 8'
      },
      {
        id: 'pt2',
        title: 'Implement Google Workspace OAuth 2.0 PKCE Relay',
        status: 'done',
        priority: 'high',
        assignee: 'Sarah Jenkins',
        dueDate: 'Aug 2'
      },
      {
        id: 'pt3',
        title: 'Finalize Recharts synthetic dashboard rendering engine',
        status: 'done',
        priority: 'medium',
        assignee: 'Elena Rostova',
        dueDate: 'Aug 4'
      },
      {
        id: 'pt4',
        title: 'User Acceptance Testing on cron workflow scheduler',
        status: 'todo',
        priority: 'medium',
        assignee: 'Marcus Vance',
        dueDate: 'Aug 12'
      }
    ]
  },
  {
    id: 'p2',
    name: 'Cloud Infrastructure & Security Hardening',
    description: 'SOC 2 Type II compliance audit preparation and multi-region failover cluster verification.',
    progress: 92,
    status: 'active',
    priority: 'High',
    lead: 'Alex Rivera (DevOps Lead)',
    dueDate: 'Aug 30, 2026',
    healthScore: 98,
    linkedFileIds: ['f4'],
    tasks: [
      {
        id: 'pt21',
        title: 'Audit dev sandbox credentials and purge stale tokens',
        status: 'done',
        priority: 'high',
        assignee: 'Alex Rivera',
        dueDate: 'Jul 30'
      },
      {
        id: 'pt22',
        title: 'Enable automated weekly vulnerability workflow',
        status: 'in_progress',
        priority: 'medium',
        assignee: 'Alex Rivera',
        dueDate: 'Aug 10'
      }
    ]
  }
];

export const INITIAL_DASHBOARDS: Dashboard[] = [
  {
    id: 'd1',
    title: 'Executive Revenue & Operational Overview',
    description: 'Real-time financial performance, MRR growth trajectory, customer acquisition cost, and churn metrics.',
    category: 'Finance & Growth',
    lastUpdated: 'Just now',
    widgets: [
      {
        id: 'w1',
        type: 'kpi',
        title: 'Monthly Recurring Revenue',
        value: '$205,000',
        change: '+8.9% vs prev month',
        changeType: 'positive'
      },
      {
        id: 'w2',
        type: 'kpi',
        title: 'Customer Acquisition Cost (CAC)',
        value: '$310',
        change: '-8.8% improvement',
        changeType: 'positive'
      },
      {
        id: 'w3',
        type: 'kpi',
        title: 'Net Monthly Churn',
        value: '1.2%',
        change: '-0.2% drop',
        changeType: 'positive'
      },
      {
        id: 'w4',
        type: 'kpi',
        title: 'Active Workflow Executions',
        value: '1,420',
        change: '+24.5% activity',
        changeType: 'positive'
      },
      {
        id: 'w5',
        type: 'area',
        title: 'Revenue & Operating Cost Trajectory ($)',
        description: 'Monthly comparison between total revenue and operating expenditure',
        dataKey: 'Revenue',
        categoryKey: 'Month',
        color: '#10b981',
        data: [
          { Month: 'Jul', Revenue: 142000, OperatingCost: 68000, NetProfit: 74000 },
          { Month: 'Aug', Revenue: 158000, OperatingCost: 71000, NetProfit: 87000 },
          { Month: 'Sep', Revenue: 176000, OperatingCost: 73000, NetProfit: 103000 },
          { Month: 'Oct', Revenue: 191000, OperatingCost: 75000, NetProfit: 116000 },
          { Month: 'Nov', Revenue: 210000, OperatingCost: 78000, NetProfit: 132000 }
        ]
      },
      {
        id: 'w6',
        type: 'bar',
        title: 'CAC vs. LTV Expansion ($)',
        description: 'Unit economics progression across recent quarters',
        dataKey: 'LTV',
        categoryKey: 'Month',
        color: '#3b82f6',
        data: [
          { Month: 'Jul', CAC: 420, LTV: 4800 },
          { Month: 'Aug', CAC: 390, LTV: 5100 },
          { Month: 'Sep', CAC: 365, LTV: 5400 },
          { Month: 'Oct', CAC: 340, LTV: 5800 },
          { Month: 'Nov', CAC: 310, LTV: 6100 }
        ]
      },
      {
        id: 'w7',
        type: 'pie',
        title: 'Customer Feedback Sentiment',
        description: 'NPS distribution from Q3 feedback survey',
        data: [
          { name: 'Positive (Promoters)', value: 78, color: '#10b981' },
          { name: 'Neutral (Passives)', value: 14, color: '#f59e0b' },
          { name: 'Negative (Detractors)', value: 8, color: '#ef4444' }
        ]
      }
    ]
  }
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: 'r1',
    title: 'Q3 Operational Efficiency & System Briefing',
    subtitle: 'Comprehensive analysis of financial growth, infrastructure health, and customer satisfaction metrics.',
    author: 'AI Operating Assistant (Aegis Core)',
    date: 'August 4, 2026',
    category: 'Executive Brief',
    status: 'published',
    referencedFileIds: ['f1', 'f2', 'f3'],
    sections: [
      {
        id: 'rs1',
        title: '1. Executive Summary',
        type: 'text',
        content: `Over the third quarter of 2026, the platform demonstrated exceptional growth and operational maturity. Monthly Recurring Revenue (MRR) climbed to **$205,000**, representing an overall **+47.8% increase** since July.

Key driver metrics:
- **Unit Economics Optimization**: Customer Acquisition Cost (CAC) dropped from **$420** to **$310**, while Customer Lifetime Value (LTV) expanded to **$6,100**.
- **Customer Retention**: Churn reached an all-time low of **1.2%**, driven by platform stability and new workflow automation capabilities.
- **System Reliability**: Cloud infrastructure uptime averaged **99.98%**, with ZERO high-severity security incidents.`
      },
      {
        id: 'rs2',
        title: '2. Financial Key Performance Indicators',
        type: 'metrics',
        metrics: [
          { label: 'Current MRR', value: '$205,000 (+8.9%)' },
          { label: 'Operating Profit Margin', value: '62.8%' },
          { label: 'LTV : CAC Ratio', value: '19.6x' },
          { label: 'Net NPS Score', value: '68' }
        ],
        content: `The financial trajectory reflects high operating leverage. Incremental revenue expansion is outpacing operating cost growth by 3.4x.`
      },
      {
        id: 'rs3',
        title: '3. Strategic Recommendations',
        type: 'callout',
        content: `**Immediate Actions for Q4:**
1. **Expand Connected App Ecosystem**: Roll out Google Workspace & Slack automated triggers natively.
2. **Double down on Automated Workflows**: Customer feedback indicates 78% of enterprise customers request custom drag-and-drop workflow steps.
3. **Maintain Compliance Vigilance**: Keep weekly automated security audit workflow active.`
      }
    ]
  }
];

export const INITIAL_CONNECTED_APPS: ConnectedApp[] = [
  {
    id: 'app1',
    name: 'Google Workspace (Gmail & Drive)',
    iconName: 'Mail',
    category: 'Productivity',
    connected: true,
    status: 'active',
    lastSync: '2 mins ago',
    stats: '14 drafts sent • 2.4 GB synced',
    capabilities: ['Read/Write Gmail Drafts', 'Sync Cloud Files', 'Auto-attach Reports']
  },
  {
    id: 'app2',
    name: 'Google Calendar & Scheduler',
    iconName: 'Calendar',
    category: 'Productivity',
    connected: true,
    status: 'active',
    lastSync: '10 mins ago',
    stats: '8 events synced',
    capabilities: ['Create Smart Events', 'Reserve Focus Time', 'Schedule Cron Workflows']
  },
  {
    id: 'app3',
    name: 'Slack Operating Channel',
    iconName: 'MessageSquare',
    category: 'Communication',
    connected: true,
    status: 'active',
    lastSync: 'Just now',
    stats: '34 alerts sent',
    capabilities: ['Send #devops-alerts', 'Post Executive Briefs', 'Listen to Slash Commands']
  },
  {
    id: 'app4',
    name: 'GitHub / Code Repository Bridge',
    iconName: 'GitBranch',
    category: 'Developer',
    connected: true,
    status: 'active',
    lastSync: '1 hour ago',
    stats: '12 commits indexed',
    capabilities: ['Parse System Docs', 'Track Issue Status', 'Trigger Deployment Pipelines']
  },
  {
    id: 'app5',
    name: 'Local Desktop Terminal / Shell',
    iconName: 'Terminal',
    category: 'Developer',
    connected: true,
    status: 'active',
    lastSync: 'Real-time',
    stats: 'Active Subprocess',
    capabilities: ['Run Security Scripts', 'Execute Data Pipelines', 'Monitor System Resources']
  }
];

export const INITIAL_SCHEDULED_JOBS: ScheduledJob[] = [
  {
    id: 'sj1',
    name: 'Daily 08:00 AM Executive Digest Generation',
    cron: '0 8 * * *',
    humanSchedule: 'Every day at 8:00 AM',
    targetWorkflowId: 'wf1',
    targetWorkflowName: 'Automated Executive Performance Digest',
    enabled: true,
    nextRun: 'Tomorrow at 08:00 AM',
    lastRunStatus: 'success'
  },
  {
    id: 'sj2',
    name: 'Weekly Security Compliance & Vulnerability Audit',
    cron: '0 6 * * 1',
    humanSchedule: 'Every Monday at 6:00 AM',
    targetWorkflowId: 'wf2',
    targetWorkflowName: 'Security Compliance & Vulnerability Audit',
    enabled: true,
    nextRun: 'Next Monday at 06:00 AM',
    lastRunStatus: 'success'
  }
];

export const INITIAL_SYSTEM_LOGS: SystemLog[] = [
  {
    id: 'log1',
    timestamp: '09:15:02 AM',
    source: 'Context Engine',
    message: 'Indexed workspace document: /workspace/finance/financial_summary_q3.csv (14.2 KB)',
    type: 'info'
  },
  {
    id: 'log2',
    timestamp: '09:15:05 AM',
    source: 'Gemini AI Assistant',
    message: 'Generated Q3 Document Analysis & KPI summary in 320ms',
    type: 'success'
  },
  {
    id: 'log3',
    timestamp: '08:00:00 AM',
    source: 'Scheduler Engine',
    message: 'Triggered cron job "Daily Executive Digest Generation"',
    type: 'info'
  },
  {
    id: 'log4',
    timestamp: '08:00:12 AM',
    source: 'Workflow Manager',
    message: 'Workflow "Automated Executive Performance Digest" completed with status 200 OK',
    type: 'success'
  }
];
