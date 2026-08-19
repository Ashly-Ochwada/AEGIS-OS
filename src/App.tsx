import React, { useState } from 'react';
import { HeaderNavbar } from './components/HeaderNavbar';
import { SidebarDock } from './components/SidebarDock';
import { OmnibarModal } from './components/OmnibarModal';
import { FileBrowserView } from './components/FileBrowserView';
import { WorkflowsView } from './components/WorkflowsView';
import { ProjectsView } from './components/ProjectsView';
import { DashboardsView } from './components/DashboardsView';
import { ReportsView } from './components/ReportsView';
import { ConnectedAppsView } from './components/ConnectedAppsView';
import { SchedulerView } from './components/SchedulerView';
import { SystemContextPanel } from './components/SystemContextPanel';
import { AboutView } from './components/AboutView';

import {
  INITIAL_FILES,
  INITIAL_WORKFLOWS,
  INITIAL_PROJECTS,
  INITIAL_DASHBOARDS,
  INITIAL_REPORTS,
  INITIAL_CONNECTED_APPS,
  INITIAL_SCHEDULED_JOBS,
  INITIAL_SYSTEM_LOGS
} from './data/initialData';

import {
  AppView,
  WorkspaceFile,
  Workflow,
  Project,
  Dashboard,
  Report,
  ConnectedApp,
  ScheduledJob,
  SystemLog,
  DocumentAnalysis,
  AssistantCommandResponse
} from './types';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('files');
  const [files, setFiles] = useState<WorkspaceFile[]>(INITIAL_FILES);
  const [workflows, setWorkflows] = useState<Workflow[]>(INITIAL_WORKFLOWS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [dashboards, setDashboards] = useState<Dashboard[]>(INITIAL_DASHBOARDS);
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [apps, setApps] = useState<ConnectedApp[]>(INITIAL_CONNECTED_APPS);
  const [scheduledJobs, setScheduledJobs] = useState<ScheduledJob[]>(INITIAL_SCHEDULED_JOBS);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>(INITIAL_SYSTEM_LOGS);

  const [isOmnibarOpen, setIsOmnibarOpen] = useState<boolean>(false);
  const [executingWorkflowId, setExecutingWorkflowId] = useState<string | null>(null);

  const pinnedFiles = files.filter((f) => f.pinned);

  const addLog = (source: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const newLog: SystemLog = {
      id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      source,
      message,
      type
    };
    setSystemLogs((prev) => [newLog, ...prev]);
  };

  // 1. Omnibar Natural Language Executor
  const handleExecuteCommand = async (command: string): Promise<AssistantCommandResponse | void> => {
    addLog('Omnibar Input', `Issued command: "${command}"`);

    try {
      const res = await fetch('/api/assistant/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command,
          activeContextFiles: pinnedFiles.map((f) => f.name),
          contextSummary: `Active Workspace: ${files.length} files, ${workflows.length} workflows, ${reports.length} reports.`
        })
      });

      if (res.ok) {
        const data: AssistantCommandResponse = await res.json();

        // Handle created artifacts
        if (data.createdArtifact) {
          const { type, data: artifactData } = data.createdArtifact;
          if (type === 'report' && artifactData) {
            setReports((prev) => [artifactData as Report, ...prev]);
            addLog('Artifact Engine', `Generated Report: "${artifactData.title || 'New Report'}"`, 'success');
          } else if (type === 'dashboard' && artifactData) {
            setDashboards((prev) => [artifactData as Dashboard, ...prev]);
            addLog('Artifact Engine', `Generated Dashboard: "${artifactData.title || 'New Dashboard'}"`, 'success');
          } else if (type === 'workflow' && artifactData) {
            setWorkflows((prev) => [artifactData as Workflow, ...prev]);
            addLog('Artifact Engine', `Created Workflow: "${artifactData.title || 'New Workflow'}"`, 'success');
          } else if (type === 'file' && artifactData) {
            setFiles((prev) => [artifactData as WorkspaceFile, ...prev]);
            addLog('Artifact Engine', `Created Workspace File: "${artifactData.name || 'New File'}"`, 'success');
          }
        }

        if (data.systemLogs) {
          data.systemLogs.forEach((logStr) => addLog('Aegis AI Engine', logStr, 'success'));
        }

        return data;
      }
    } catch (err: any) {
      console.error(err);
      addLog('Omnibar Error', err.message || 'Execution error', 'error');
    }
  };

  // 2. Document Analysis Handler
  const handleAnalyzeFile = async (fileId: string): Promise<DocumentAnalysis | void> => {
    const targetFile = files.find((f) => f.id === fileId);
    if (!targetFile) return;

    addLog('Document Analyzer', `Analyzing file "${targetFile.name}"...`);

    try {
      const res = await fetch('/api/documents/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: targetFile.name,
          content: targetFile.content
        })
      });

      if (res.ok) {
        const analysis: DocumentAnalysis = await res.json();
        setFiles((prev) =>
          prev.map((f) => (f.id === fileId ? { ...f, analysis } : f))
        );
        addLog('Document Analyzer', `Analysis ready for "${targetFile.name}"`, 'success');
        return analysis;
      }
    } catch (err: any) {
      console.error(err);
      addLog('Document Analyzer', `Analysis failed: ${err.message}`, 'error');
    }
  };

  // 3. Workflow Step-by-Step Pipeline Execution
  const handleRunWorkflow = async (workflowId: string) => {
    const wf = workflows.find((w) => w.id === workflowId);
    if (!wf || executingWorkflowId) return;

    setExecutingWorkflowId(workflowId);
    addLog('Workflow Engine', `Started workflow pipeline: "${wf.title}"`, 'info');

    // Set status running
    setWorkflows((prev) =>
      prev.map((w) => (w.id === workflowId ? { ...w, status: 'running' } : w))
    );

    for (let i = 0; i < wf.steps.length; i++) {
      const step = wf.steps[i];

      // Mark current step as running
      setWorkflows((prev) =>
        prev.map((w) => {
          if (w.id !== workflowId) return w;
          const updatedSteps = w.steps.map((s, idx) =>
            idx === i ? { ...s, status: 'running' as const } : s
          );
          return { ...w, steps: updatedSteps };
        })
      );

      try {
        const res = await fetch('/api/workflows/execute-step', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            workflowTitle: wf.title,
            stepLabel: step.label,
            stepDescription: step.description,
            context: pinnedFiles.map((f) => `${f.name}: ${f.content.slice(0, 500)}`).join('\n')
          })
        });

        const data = await res.json();

        // Mark current step as completed
        setWorkflows((prev) =>
          prev.map((w) => {
            if (w.id !== workflowId) return w;
            const updatedSteps = w.steps.map((s, idx) =>
              idx === i
                ? {
                    ...s,
                    status: 'completed' as const,
                    output: data.output || `Step completed OK.`,
                    durationMs: data.durationMs || 300
                  }
                : s
            );
            return { ...w, steps: updatedSteps };
          })
        );

        addLog('Pipeline Execution', `Step ${i + 1}/${wf.steps.length} "${step.label}" completed`, 'success');
      } catch (err) {
        console.error(err);
      }
    }

    // Finalize workflow status
    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === workflowId
          ? {
              ...w,
              status: 'completed',
              executionCount: w.executionCount + 1,
              lastRun: 'Just now'
            }
          : w
      )
    );

    setExecutingWorkflowId(null);
    addLog('Workflow Engine', `Pipeline "${wf.title}" finished successfully.`, 'success');
  };

  // File Handlers
  const handleTogglePin = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, pinned: !f.pinned } : f))
    );
  };

  const handleAddFile = (file: WorkspaceFile) => {
    setFiles((prev) => [file, ...prev]);
    addLog('File System', `Created document "${file.name}"`, 'success');
  };

  const handleDeleteFile = (id: string) => {
    const f = files.find((item) => item.id === id);
    setFiles((prev) => prev.filter((item) => item.id !== id));
    if (f) addLog('File System', `Deleted document "${f.name}"`, 'info');
  };

  const handleUpdateFileContent = (id: string, content: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, content, lastModified: 'Just now' } : f))
    );
    addLog('File System', `Updated content for file ID ${id}`, 'info');
  };

  // App & Task Handlers
  const handleTriggerAppAction = (appName: string, actionName: string, payload?: string) => {
    addLog(appName, `Executed action "${actionName}" ${payload ? `(${payload})` : ''}`, 'success');
  };

  const handleAddTaskToProject = (projectId: string, task: any) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, tasks: [...p.tasks, task] } : p))
    );
    addLog('Project Board', `Added task "${task.title}" to project`, 'success');
  };

  const handleUpdateTaskStatus = (projectId: string, taskId: string, status: any) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const updatedTasks = p.tasks.map((t) => (t.id === taskId ? { ...t, status } : t));
        return { ...p, tasks: updatedTasks };
      })
    );
    addLog('Project Board', `Updated task status to "${status}"`, 'info');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 font-sans antialiased text-slate-100 overflow-hidden selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <HeaderNavbar
        onOpenOmnibar={() => setIsOmnibarOpen(true)}
        pinnedFiles={pinnedFiles}
        activeView={activeView}
        setActiveView={setActiveView}
        systemLogsCount={systemLogs.length}
      />

      {/* Main OS Body: Sidebar Dock + Main Canvas */}
      <div className="flex-1 flex overflow-hidden">
        <SidebarDock
          activeView={activeView}
          setActiveView={setActiveView}
          scheduledCount={scheduledJobs.filter((j) => j.enabled).length}
        />

        <main className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950">
          {activeView === 'files' && (
            <FileBrowserView
              files={files}
              onTogglePin={handleTogglePin}
              onAddFile={handleAddFile}
              onDeleteFile={handleDeleteFile}
              onUpdateFileContent={handleUpdateFileContent}
              onAnalyzeFile={handleAnalyzeFile}
            />
          )}

          {activeView === 'workflows' && (
            <WorkflowsView
              workflows={workflows}
              onRunWorkflow={handleRunWorkflow}
              onAddWorkflow={(wf) => {
                setWorkflows((prev) => [wf, ...prev]);
                addLog('Workflow Engine', `Created workflow "${wf.title}"`, 'success');
              }}
              isExecutingWorkflowId={executingWorkflowId}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView
              projects={projects}
              workspaceFiles={files}
              onAddTask={handleAddTaskToProject}
              onUpdateTaskStatus={handleUpdateTaskStatus}
            />
          )}

          {activeView === 'dashboards' && (
            <DashboardsView
              dashboards={dashboards}
              onAddDashboard={(dash) => {
                setDashboards((prev) => [dash, ...prev]);
                addLog('Dashboard Engine', `Added dashboard "${dash.title}"`, 'success');
              }}
              workspaceFiles={files}
            />
          )}

          {activeView === 'reports' && (
            <ReportsView
              reports={reports}
              onAddReport={(rep) => {
                setReports((prev) => [rep, ...prev]);
                addLog('Report Writer', `Created report "${rep.title}"`, 'success');
              }}
              workspaceFiles={files}
            />
          )}

          {activeView === 'apps' && (
            <ConnectedAppsView
              apps={apps}
              onTriggerAppAction={handleTriggerAppAction}
            />
          )}

          {activeView === 'scheduler' && (
            <SchedulerView
              jobs={scheduledJobs}
              workflows={workflows}
              onToggleJob={(id) => {
                setScheduledJobs((prev) =>
                  prev.map((j) => (j.id === id ? { ...j, enabled: !j.enabled } : j))
                );
              }}
              onAddJob={(job) => {
                setScheduledJobs((prev) => [job, ...prev]);
                addLog('Scheduler', `Scheduled job "${job.name}"`, 'success');
              }}
            />
          )}

          {activeView === 'system' && (
            <SystemContextPanel
              logs={systemLogs}
              pinnedFiles={pinnedFiles}
            />
          )}

          {activeView === 'about' && (
            <AboutView
              onNavigate={(view) => setActiveView(view)}
              onOpenOmnibar={() => setIsOmnibarOpen(true)}
              systemStats={{
                filesCount: files.length,
                workflowsCount: workflows.length,
                dashboardsCount: dashboards.length,
                reportsCount: reports.length,
                appsCount: apps.length,
                scheduledCount: scheduledJobs.length,
                logsCount: systemLogs.length,
                pinnedFilesCount: pinnedFiles.length
              }}
            />
          )}
        </main>
      </div>

      {/* Omnibar Modal */}
      <OmnibarModal
        isOpen={isOmnibarOpen}
        onClose={() => setIsOmnibarOpen(false)}
        onExecuteCommand={handleExecuteCommand}
        activeFiles={pinnedFiles}
        onNavigateView={(view) => setActiveView(view)}
      />
    </div>
  );
}
