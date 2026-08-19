import React, { useState } from 'react';
import {
  Zap,
  Play,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  RefreshCw,
  Sparkles,
  ChevronRight,
  Terminal,
  Layers,
  ArrowRight,
  Loader2,
  X
} from 'lucide-react';
import { Workflow, WorkflowStep } from '../types';

interface WorkflowsViewProps {
  workflows: Workflow[];
  onRunWorkflow: (workflowId: string) => Promise<void>;
  onAddWorkflow: (workflow: Workflow) => void;
  isExecutingWorkflowId: string | null;
}

export const WorkflowsView: React.FC<WorkflowsViewProps> = ({
  workflows,
  onRunWorkflow,
  onAddWorkflow,
  isExecutingWorkflowId,
}) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow>(workflows[0] || null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isNewWorkflowModalOpen, setIsNewWorkflowModalOpen] = useState(false);

  // New Workflow State
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState<'Data Processing' | 'Security & Audit' | 'Reporting' | 'Automation'>('Automation');
  const [newTrigger, setNewTrigger] = useState('');
  const [newSteps, setNewSteps] = useState<{ label: string; tool: string; description: string }[]>([
    { label: 'Read Source Workspace Data', tool: 'File Browser', description: 'Parse target input document' },
    { label: 'Synthesize & Apply Rules with AI', tool: 'Gemini Engine', description: 'Generate structured findings' },
  ]);

  const categories = ['All', 'Reporting', 'Security & Audit', 'Data Processing', 'Automation'];

  const filteredWorkflows = workflows.filter((wf) =>
    activeCategory === 'All' ? true : wf.category === activeCategory
  );

  const handleRun = async (wf: Workflow) => {
    setSelectedWorkflow(wf);
    await onRunWorkflow(wf.id);
  };

  const handleAddStepField = () => {
    setNewSteps([
      ...newSteps,
      { label: `Step ${newSteps.length + 1}`, tool: 'Gemini Assistant', description: 'Automated workflow step' }
    ]);
  };

  const handleCreateWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: Workflow = {
      id: `wf_${Date.now()}`,
      title: newTitle,
      description: newDescription || 'Automated desktop operating workflow.',
      category: newCategory,
      trigger: newTrigger || 'Manual Trigger',
      status: 'idle',
      executionCount: 0,
      steps: newSteps.map((s, idx) => ({
        id: `s_${Date.now()}_${idx}`,
        label: s.label,
        tool: s.tool,
        description: s.description,
        status: 'idle'
      }))
    };

    onAddWorkflow(created);
    setSelectedWorkflow(created);
    setIsNewWorkflowModalOpen(false);
    setNewTitle('');
    setNewDescription('');
  };

  return (
    <div className="flex-1 flex h-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* Left List Pane */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-xs tracking-wider uppercase text-slate-900">
              Workflows ({workflows.length})
            </span>
          </div>
          <button
            onClick={() => setIsNewWorkflowModalOpen(true)}
            className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shadow-2xs"
            title="Create Custom Workflow"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-1.5 p-2 overflow-x-auto border-b border-slate-200 bg-slate-50">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] font-mono px-2.5 py-1 rounded-lg transition whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Workflows List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {filteredWorkflows.map((wf) => {
            const isSelected = selectedWorkflow?.id === wf.id;
            const isRunning = isExecutingWorkflowId === wf.id;
            return (
              <div
                key={wf.id}
                onClick={() => setSelectedWorkflow(wf)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-50/60 border-indigo-300 shadow-2xs ring-1 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono uppercase bg-indigo-100/80 text-indigo-700 px-2 py-0.5 rounded-md font-semibold">
                      {wf.category}
                    </span>
                    {isRunning ? (
                      <span className="flex items-center gap-1 text-[10px] text-amber-700 font-mono font-bold animate-pulse">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Running
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-mono">
                        {wf.steps.length} steps
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-xs text-slate-900 mb-1">
                    {wf.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {wf.description}
                  </p>
                </div>

                <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>Runs: {wf.executionCount}</span>
                  <span>{wf.lastRun || 'Ready'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Pipeline Graph & Details Pane */}
      {selectedWorkflow ? (
        <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6">
          {/* Header Action Bar */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-wrap items-start justify-between gap-4 shadow-2xs">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono uppercase bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md border border-indigo-200 font-semibold">
                  {selectedWorkflow.category}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  Trigger: {selectedWorkflow.trigger}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{selectedWorkflow.title}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{selectedWorkflow.description}</p>
            </div>

            <button
              onClick={() => handleRun(selectedWorkflow)}
              disabled={isExecutingWorkflowId === selectedWorkflow.id}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-sm transition shrink-0"
            >
              {isExecutingWorkflowId === selectedWorkflow.id ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Executing Pipeline...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Execute Workflow Now</span>
                </>
              )}
            </button>
          </div>

          {/* Workflow Pipeline Steps (Interactive Node Flow) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Pipeline Step Architecture</span>
              </h3>
              <span className="text-xs font-mono text-slate-500 font-medium">
                {selectedWorkflow.steps.filter((s) => s.status === 'completed').length} / {selectedWorkflow.steps.length} Completed
              </span>
            </div>

            <div className="space-y-4">
              {selectedWorkflow.steps.map((step, idx) => (
                <div
                  key={step.id}
                  className={`bg-white border p-5 rounded-2xl transition-all space-y-2 shadow-2xs ${
                    step.status === 'running'
                      ? 'border-amber-400 ring-2 ring-amber-200 bg-amber-50/30'
                      : step.status === 'completed'
                      ? 'border-emerald-200 bg-emerald-50/20'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                        step.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : step.status === 'running'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {idx + 1}
                      </div>

                      <div>
                        <h4 className="font-bold text-xs text-slate-900 flex items-center gap-2">
                          <span>{step.label}</span>
                          <span className="text-[10px] font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                            {step.tool}
                          </span>
                        </h4>
                        <p className="text-[11px] text-slate-600">{step.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      {step.status === 'completed' && (
                        <span className="flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Complete ({step.durationMs || 320}ms)</span>
                        </span>
                      )}
                      {step.status === 'running' && (
                        <span className="flex items-center gap-1 text-amber-700 font-bold animate-pulse">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Processing...</span>
                        </span>
                      )}
                      {step.status === 'idle' && (
                        <span className="text-slate-400">Idle</span>
                      )}
                    </div>
                  </div>

                  {/* Step AI Generated Log Output */}
                  {step.output && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <div className="text-[10px] font-mono text-slate-500 mb-1 flex items-center gap-1">
                        <Terminal className="w-3 h-3 text-indigo-600" />
                        <span>Step Output Artifact Log</span>
                      </div>
                      <pre className="p-3.5 bg-slate-900 rounded-xl text-[11px] font-mono text-slate-200 leading-relaxed overflow-x-auto border border-slate-800 whitespace-pre-wrap">
                        {step.output}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-400">
          Select a workflow from the sidebar to inspect execution steps.
        </div>
      )}

      {/* Custom Workflow Creator Modal */}
      {isNewWorkflowModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-xl rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span>Build Automated Operating Workflow</span>
              </h3>
              <button
                onClick={() => setIsNewWorkflowModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateWorkflow} className="space-y-4">
              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Workflow Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Weekly Slack Summary & Backup Sync"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 px-3 py-2 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3 py-2 rounded-xl focus:outline-none"
                  >
                    <option value="Reporting">Reporting</option>
                    <option value="Security & Audit">Security & Audit</option>
                    <option value="Data Processing">Data Processing</option>
                    <option value="Automation">Automation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">
                    Trigger Mechanism
                  </label>
                  <input
                    type="text"
                    value={newTrigger}
                    onChange={(e) => setNewTrigger(e.target.value)}
                    placeholder="e.g. Daily at 09:00 AM"
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3 py-2 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Description
                </label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Explain what this automated sequence performs..."
                  className="w-full h-20 bg-slate-50 border border-slate-200 text-xs text-slate-900 p-2.5 rounded-xl focus:outline-none resize-none"
                />
              </div>

              {/* Step Editor */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-slate-600 font-medium">
                    Pipeline Steps ({newSteps.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddStepField}
                    className="text-[11px] text-indigo-600 hover:underline font-semibold"
                  >
                    + Add Step
                  </button>
                </div>

                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {newSteps.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 text-xs">
                      <span className="font-mono text-slate-400">{i + 1}.</span>
                      <input
                        type="text"
                        value={s.label}
                        onChange={(e) => {
                          const updated = [...newSteps];
                          updated[i].label = e.target.value;
                          setNewSteps(updated);
                        }}
                        className="bg-transparent border-b border-slate-300 text-slate-900 text-xs focus:outline-none flex-1"
                        placeholder="Step Label"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewWorkflowModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-sm"
                >
                  Save Workflow
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
