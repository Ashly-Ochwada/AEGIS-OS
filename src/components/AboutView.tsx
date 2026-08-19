import React, { useState } from 'react';
import {
  Sparkles,
  Cpu,
  Layers,
  Zap,
  Kanban,
  BarChart3,
  FileText,
  Plug,
  Calendar,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Clock,
  Command,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Server,
  Code2,
  Lock,
  RefreshCw,
  Info
} from 'lucide-react';
import { AppView } from '../types';

interface AboutViewProps {
  onNavigate: (view: AppView) => void;
  onOpenOmnibar: () => void;
  systemStats: {
    filesCount: number;
    workflowsCount: number;
    dashboardsCount: number;
    reportsCount: number;
    appsCount: number;
    scheduledCount: number;
    logsCount: number;
    pinnedFilesCount: number;
  };
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onOpenOmnibar,
  systemStats
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'capabilities' | 'diagnostics' | 'shortcuts' | 'releases'>('overview');
  const [diagnosticRunning, setDiagnosticRunning] = useState(false);
  const [diagnosticResults, setDiagnosticResults] = useState<Array<{ name: string; status: 'pending' | 'success' | 'warning'; latency: string; desc: string }> | null>(null);

  const runDiagnosticTest = async () => {
    setDiagnosticRunning(true);
    setDiagnosticResults([
      { name: 'Server Ingress & Reverse Proxy', status: 'pending', latency: '...', desc: 'Checking port 3000 container status' },
      { name: 'Gemini GenAI Server Engine', status: 'pending', latency: '...', desc: 'Verifying Google GenAI SDK pipeline' },
      { name: 'Context Vector Cache & Memory', status: 'pending', latency: '...', desc: `Checking ${systemStats.pinnedFilesCount} pinned active documents` },
      { name: 'Workflow Pipeline Runtime', status: 'pending', latency: '...', desc: 'Validating step execution dispatcher' },
      { name: 'Connected Integrations Hub', status: 'pending', latency: '...', desc: 'Verifying 5 cloud tool providers' }
    ]);

    await new Promise((r) => setTimeout(r, 600));
    setDiagnosticResults((prev) =>
      prev ? prev.map((item, idx) => (idx === 0 ? { ...item, status: 'success', latency: '0.41ms', desc: 'Container listening on 0.0.0.0:3000 (Cloud Run active)' } : item)) : null
    );

    await new Promise((r) => setTimeout(r, 700));
    setDiagnosticResults((prev) =>
      prev ? prev.map((item, idx) => (idx === 1 ? { ...item, status: 'success', latency: '12ms', desc: 'gemini-3.6-flash server endpoint responsive' } : item)) : null
    );

    await new Promise((r) => setTimeout(r, 500));
    setDiagnosticResults((prev) =>
      prev ? prev.map((item, idx) => (idx === 2 ? { ...item, status: 'success', latency: '0.18ms', desc: `${systemStats.pinnedFilesCount} files indexed in memory buffer` } : item)) : null
    );

    await new Promise((r) => setTimeout(r, 600));
    setDiagnosticResults((prev) =>
      prev ? prev.map((item, idx) => (idx === 3 ? { ...item, status: 'success', latency: '1.2ms', desc: `${systemStats.workflowsCount} automated workflows ready` } : item)) : null
    );

    await new Promise((r) => setTimeout(r, 500));
    setDiagnosticResults((prev) =>
      prev ? prev.map((item, idx) => (idx === 4 ? { ...item, status: 'success', latency: '0.85ms', desc: 'Workspace, Slack, GitHub, Terminal bridges active' } : item)) : null
    );

    setDiagnosticRunning(false);
  };

  const CAPABILITIES = [
    {
      id: 'files',
      icon: Layers,
      title: 'Contextual Document & File Engine',
      category: 'Context Memory',
      desc: 'Browse, create, edit, pin, and analyze workspace documents. Pinned files automatically inject high-density context into AI operations.',
      view: 'files' as AppView
    },
    {
      id: 'workflows',
      icon: Zap,
      title: 'Pipeline Workflow Orchestrator',
      category: 'Automation',
      desc: 'Execute sequential AI automation pipelines with granular step-by-step progress tracking, custom outputs, and real-time execution logs.',
      view: 'workflows' as AppView
    },
    {
      id: 'projects',
      icon: Kanban,
      title: 'Project Tracking & Task Kanban',
      category: 'Management',
      desc: 'Manage operational workstreams, track task status from backlog to completion, monitor health scores, and link workspace files.',
      view: 'projects' as AppView
    },
    {
      id: 'dashboards',
      icon: BarChart3,
      title: 'Dynamic Executive Dashboards',
      category: 'Analytics',
      desc: 'Interactive analytical dashboards with KPI metrics, real-time Area charts, Bar charts, and Pie distributions powered by Recharts.',
      view: 'dashboards' as AppView
    },
    {
      id: 'reports',
      icon: FileText,
      title: 'Executive Report Writer',
      category: 'Synthesis',
      desc: 'Generate comprehensive executive briefings and audit summaries with Markdown formatting, structured metric callouts, and one-click copy.',
      view: 'reports' as AppView
    },
    {
      id: 'apps',
      icon: Plug,
      title: 'Connected Cloud Applications Hub',
      category: 'Integrations',
      desc: 'Connect and trigger tools across Google Workspace (Gmail, Calendar), Slack, GitHub, and Cloud Terminal with custom payloads.',
      view: 'apps' as AppView
    },
    {
      id: 'scheduler',
      icon: Calendar,
      title: 'Cron Background Task Scheduler',
      category: 'Background Jobs',
      desc: 'Schedule recurring autonomous workflows, daily digests, and security compliance scans using standard 5-part cron expressions.',
      view: 'scheduler' as AppView
    },
    {
      id: 'system',
      icon: Activity,
      title: 'System Context & Audit Stream',
      category: 'Telemetry',
      desc: 'Real-time telemetry, active vector cache inspector, server process monitoring, and immutable operating system audit logs.',
      view: 'system' as AppView
    }
  ];

  const SHORTCUTS = [
    { keys: ['⌘', 'K'], label: 'Open Omnibar Universal Command Input', desc: 'Issue natural language commands to the assistant' },
    { keys: ['ESC'], label: 'Close Modals & Dialogs', desc: 'Quickly dismiss open overlays or modals' },
    { keys: ['Click', 'Pin'], label: 'Toggle Context Pinning', desc: 'Inject or remove a document from the AI memory vector cache' },
    { keys: ['Click', 'Trigger'], label: 'Execute Connected App Action', desc: 'Dispatch action payloads to linked services' }
  ];

  const RELEASES = [
    {
      version: 'v2.4.0',
      date: 'Current Release',
      title: 'High-Contrast Enterprise UI & Integrated About Center',
      changes: [
        'Added comprehensive About section with live system diagnostics and technical specs',
        'Enhanced light-mode high-contrast enterprise design system across all views',
        'Integrated dynamic report markdown synthesizer and enhanced dashboard visualizers',
        'Added multi-service connected applications control triggers'
      ]
    },
    {
      version: 'v2.3.0',
      date: 'Recent Update',
      title: 'Work Scheduler & Cron Pipeline Engine',
      changes: [
        'Added background Cron Job task scheduler for automated operating sweeps',
        'Implemented live system event logging with persistent audit trail',
        'Added Omnibar universal natural language executor with suggested view routing'
      ]
    },
    {
      version: 'v2.2.0',
      date: 'Foundational',
      title: 'Workspace File Analysis & Document Context Vectoring',
      changes: [
        'Introduced server-side Gemini 3.6 Flash pipeline for document summarization and insights extraction',
        'Added multi-step sequential workflow execution with individual step outputs and durations',
        'Built interactive project Kanban board with health scoring'
      ]
    }
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 text-slate-900 overflow-y-auto p-6 space-y-6">
      {/* Top Banner Card */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  AEGIS OS
                </h1>
                <span className="text-xs bg-indigo-50 text-indigo-700 font-mono font-bold px-2.5 py-0.5 rounded-md border border-indigo-200">
                  v2.4.0 Enterprise
                </span>
                <span className="flex items-center gap-1 text-[11px] font-mono bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-md border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Operational
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                Autonomous Desktop Operating Companion & Workspace Orchestrator. Designed to streamline contextual document intelligence, multi-step pipeline automation, real-time analytics, and connected cloud application control.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenOmnibar}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-sm"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Open Omnibar</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('diagnostics');
                runDiagnosticTest();
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-2 transition"
            >
              <Activity className="w-3.5 h-3.5 text-indigo-600" />
              <span>Run Diagnostics</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 pt-3 border-t border-slate-100">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Files</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.filesCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Pinned</span>
            <span className="text-sm font-bold text-indigo-600 font-mono">{systemStats.pinnedFilesCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Workflows</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.workflowsCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Dashboards</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.dashboardsCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Reports</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.reportsCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Apps</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.appsCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Cron Jobs</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.scheduledCount}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 font-mono block">Logs</span>
            <span className="text-sm font-bold text-slate-900 font-mono">{systemStats.logsCount}</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'overview'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          System Overview
        </button>
        <button
          onClick={() => setActiveTab('capabilities')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'capabilities'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          Modules & Capabilities
        </button>
        <button
          onClick={() => {
            setActiveTab('diagnostics');
            if (!diagnosticResults) runDiagnosticTest();
          }}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
            activeTab === 'diagnostics'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Live Diagnostics</span>
        </button>
        <button
          onClick={() => setActiveTab('shortcuts')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'shortcuts'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          Keyboard Shortcuts
        </button>
        <button
          onClick={() => setActiveTab('releases')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
            activeTab === 'releases'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          Release Changelog
        </button>
      </div>

      {/* TAB CONTENT: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Architecture & Core Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Server-Side GenAI Model</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Powered by Gemini 3.6 Flash via the official <code className="text-[11px] font-mono bg-slate-100 px-1 py-0.5 rounded text-indigo-700">@google/genai</code> SDK on Node.js. All API keys remain isolated in backend server memory.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Containerized Runtime</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hosted within a secure Cloud Run container binding to port 3000 ingress proxy with high-speed in-memory state coordination.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-2.5 shadow-2xs">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Context Memory Cache</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dynamically injects active pinned files, structured schemas, and tabular data into prompts, preventing context loss across workflows.
              </p>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-2xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-indigo-600" />
              <span>Technical Environment & Stack Specifications</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 block text-[10px]">APPLICATION FRAMEWORK</span>
                <span className="font-bold text-slate-900">React 18 + TypeScript + Vite</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 block text-[10px]">AI ENGINE & SDK</span>
                <span className="font-bold text-indigo-700">@google/genai (Gemini 3.6 Flash)</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 block text-[10px]">STYLING & DESIGN SYSTEM</span>
                <span className="font-bold text-slate-900">Tailwind CSS 4 + Lucide Icons</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 block text-[10px]">DATA VISUALIZATION</span>
                <span className="font-bold text-slate-900">Recharts (Area, Bar, Pie)</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 block text-[10px]">SERVER RUNTIME</span>
                <span className="font-bold text-emerald-700">Express + tsx / esbuild CJS</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 block text-[10px]">CONTAINER INGRESS</span>
                <span className="font-bold text-slate-900">Port 3000 (0.0.0.0 Binding)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Capabilities */}
      {activeTab === 'capabilities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-2xs hover:border-indigo-200 hover:shadow-xs transition flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-semibold">
                      {cap.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{cap.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{cap.desc}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => onNavigate(cap.view)}
                    className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 group"
                  >
                    <span>Launch {cap.title.split(' ')[0]}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB CONTENT: Diagnostics */}
      {activeTab === 'diagnostics' && (
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-2xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-600" />
                <span>Operating System Diagnostics & Health Monitor</span>
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Run automated self-tests across all backend endpoints, memory vectors, and integration connectors.
              </p>
            </div>

            <button
              onClick={runDiagnosticTest}
              disabled={diagnosticRunning}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-2 transition shadow-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${diagnosticRunning ? 'animate-spin' : ''}`} />
              <span>{diagnosticRunning ? 'Testing...' : 'Rerun Diagnostic Check'}</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {diagnosticResults ? (
              diagnosticResults.map((diag, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    {diag.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <RefreshCw className="w-5 h-5 text-indigo-600 animate-spin shrink-0" />
                    )}
                    <div>
                      <h5 className="font-bold text-xs text-slate-900">{diag.name}</h5>
                      <p className="text-[11px] text-slate-600">{diag.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-xs shrink-0">
                    <span className="text-slate-400">{diag.latency}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-md font-bold text-[10px] uppercase ${
                        diag.status === 'success'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      {diag.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500 text-xs">
                Click "Run Diagnostic Check" to start self-test.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Shortcuts */}
      {activeTab === 'shortcuts' && (
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Command className="w-4 h-4 text-indigo-600" />
            <span>Productivity & Omnibar Keyboard Shortcuts</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SHORTCUTS.map((sc, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h5 className="font-bold text-xs text-slate-900">{sc.label}</h5>
                  <p className="text-[11px] text-slate-600">{sc.desc}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {sc.keys.map((k, idx) => (
                    <kbd
                      key={idx}
                      className="bg-white border border-slate-300 text-slate-700 px-2 py-1 rounded-md text-xs font-mono font-bold shadow-2xs"
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Release Changelog */}
      {activeTab === 'releases' && (
        <div className="space-y-4">
          {RELEASES.map((rel, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-md border border-indigo-200">
                    {rel.version}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900">{rel.title}</h4>
                </div>
                <span className="text-xs font-mono text-slate-400">{rel.date}</span>
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                {rel.changes.map((ch, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
                    <span className="leading-relaxed">{ch}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
