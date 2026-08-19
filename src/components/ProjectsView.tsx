import React, { useState } from 'react';
import {
  Kanban,
  CheckSquare,
  Clock,
  AlertTriangle,
  User,
  Plus,
  FileText,
  Activity,
  CheckCircle2,
  ListTodo,
  TrendingUp,
  X
} from 'lucide-react';
import { Project, ProjectTask, WorkspaceFile } from '../types';

interface ProjectsViewProps {
  projects: Project[];
  workspaceFiles: WorkspaceFile[];
  onAddTask: (projectId: string, task: ProjectTask) => void;
  onUpdateTaskStatus: (projectId: string, taskId: string, status: ProjectTask['status']) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  workspaceFiles,
  onAddTask,
  onUpdateTaskStatus,
}) => {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0] || null);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('AI Assistant');
  const [newTaskPriority, setNewTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !selectedProject) return;

    const task: ProjectTask = {
      id: `pt_${Date.now()}`,
      title: newTaskTitle,
      status: 'todo',
      priority: newTaskPriority,
      assignee: newTaskAssignee,
      dueDate: 'Aug 15'
    };

    onAddTask(selectedProject.id, task);
    setIsAddTaskModalOpen(false);
    setNewTaskTitle('');
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
      case 'Critical':
      case 'High':
        return 'bg-rose-50 text-rose-700 border-rose-200 font-semibold';
      case 'medium':
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200 font-semibold';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200 font-semibold';
    }
  };

  return (
    <div className="flex-1 flex h-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* Left Project Selector */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Kanban className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-xs tracking-wider uppercase text-slate-900">
              Active Projects ({projects.length})
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {projects.map((proj) => {
            const isSelected = selectedProject?.id === proj.id;
            return (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className={`p-4 rounded-2xl border transition cursor-pointer space-y-2.5 ${
                  isSelected
                    ? 'bg-indigo-50/60 border-indigo-300 shadow-2xs ring-1 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${getPriorityBadge(proj.priority)}`}>
                    {proj.priority}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 font-bold">
                    Health: {proj.healthScore}%
                  </span>
                </div>

                <h4 className="font-bold text-xs text-slate-900">{proj.name}</h4>
                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">{proj.description}</p>

                {/* Progress Bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>Progress</span>
                    <span className="text-indigo-600 font-bold">{proj.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className="h-full bg-indigo-600 rounded-full"
                      style={{ width: `${proj.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Board Pane */}
      {selectedProject ? (
        <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6">
          {/* Project Header */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-2xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-mono px-2.5 py-0.5 rounded-md border ${getPriorityBadge(selectedProject.priority)}`}>
                  {selectedProject.priority} Priority
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  Lead: {selectedProject.lead}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{selectedProject.name}</h2>
              <p className="text-xs text-slate-600">{selectedProject.description}</p>
            </div>

            <button
              onClick={() => setIsAddTaskModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </div>

          {/* Linked Workspace Context Documents */}
          {selectedProject.linkedFileIds && selectedProject.linkedFileIds.length > 0 && (
            <div className="bg-white border border-slate-200 p-4 rounded-2xl space-y-2 shadow-2xs">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>Linked Workspace Context Files</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.linkedFileIds.map((fileId) => {
                  const f = workspaceFiles.find((wf) => wf.id === fileId);
                  return (
                    <div
                      key={fileId}
                      className="bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-xl text-xs font-mono text-indigo-700 font-semibold flex items-center gap-2"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{f ? f.name : fileId}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Task Columns Board */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {(['todo', 'in_progress', 'review', 'done'] as const).map((status) => {
              const statusLabels: Record<string, { title: string; color: string }> = {
                todo: { title: 'To Do', color: 'text-slate-600' },
                in_progress: { title: 'In Progress', color: 'text-indigo-600' },
                review: { title: 'In Review', color: 'text-amber-600' },
                done: { title: 'Completed', color: 'text-emerald-600' },
              };
              const colTasks = selectedProject.tasks.filter((t) => t.status === status);

              return (
                <div
                  key={status}
                  className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col space-y-3 min-h-[360px] shadow-2xs"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className={`text-xs font-bold uppercase tracking-wider ${statusLabels[status].color}`}>
                      {statusLabels[status].title}
                    </span>
                    <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold">
                      {colTasks.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 flex-1">
                    {colTasks.map((task) => (
                      <div
                        key={task.id}
                        className="bg-slate-50 border border-slate-200 hover:border-indigo-300 p-3.5 rounded-xl space-y-2 shadow-2xs transition"
                      >
                        <h5 className="font-bold text-xs text-slate-900 leading-snug">
                          {task.title}
                        </h5>

                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-200/60">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3 text-indigo-600" />
                            {task.assignee}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded border ${getPriorityBadge(task.priority)}`}>
                            {task.priority}
                          </span>
                        </div>

                        {/* Status Move Controls */}
                        <div className="flex items-center justify-end gap-1 pt-1">
                          {status !== 'done' && (
                            <button
                              onClick={() =>
                                onUpdateTaskStatus(
                                  selectedProject.id,
                                  task.id,
                                  status === 'todo'
                                    ? 'in_progress'
                                    : status === 'in_progress'
                                    ? 'review'
                                    : 'done'
                                )
                              }
                              className="text-[10px] text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-bold"
                            >
                              Move Next →
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-slate-400">
          Select a project to view tasks.
        </div>
      )}

      {/* Add Task Modal */}
      {isAddTaskModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <ListTodo className="w-4 h-4 text-indigo-600" />
                <span>Add Task to {selectedProject.name}</span>
              </h3>
              <button
                onClick={() => setIsAddTaskModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Audit API authentication token expiry"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">
                    Assignee
                  </label>
                  <input
                    type="text"
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">
                    Priority
                  </label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddTaskModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-sm"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
