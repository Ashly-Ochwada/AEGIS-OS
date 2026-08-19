import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Zap,
  Plus,
  Play,
  CheckCircle2,
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  X
} from 'lucide-react';
import { ScheduledJob, Workflow } from '../types';

interface SchedulerViewProps {
  jobs: ScheduledJob[];
  workflows: Workflow[];
  onToggleJob: (id: string) => void;
  onAddJob: (job: ScheduledJob) => void;
}

export const SchedulerView: React.FC<SchedulerViewProps> = ({
  jobs,
  workflows,
  onToggleJob,
  onAddJob,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [jobName, setJobName] = useState('');
  const [cronExp, setCronExp] = useState('0 9 * * *');
  const [humanSched, setHumanSched] = useState('Every day at 9:00 AM');
  const [selectedWfId, setSelectedWfId] = useState(workflows[0]?.id || '');

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobName.trim()) return;

    const wf = workflows.find((w) => w.id === selectedWfId);

    const newJob: ScheduledJob = {
      id: `sj_${Date.now()}`,
      name: jobName,
      cron: cronExp,
      humanSchedule: humanSched,
      targetWorkflowId: selectedWfId,
      targetWorkflowName: wf ? wf.title : 'Target Workflow',
      enabled: true,
      nextRun: 'Tomorrow at 09:00 AM',
      lastRunStatus: 'none'
    };

    onAddJob(newJob);
    setIsAddModalOpen(false);
    setJobName('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 text-slate-900 overflow-hidden p-6 space-y-6">
      <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">Work Scheduler & Cron Pipeline</h2>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Automate recurring background operating tasks, daily digests, and security audits.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Recurring Job</span>
        </button>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto">
        {jobs.map((job) => (
          <div
            key={job.id}
            className={`p-5 rounded-2xl border transition-all space-y-3.5 shadow-2xs ${
              job.enabled ? 'bg-white border-indigo-200 ring-1 ring-indigo-100' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md border border-indigo-200 font-semibold">
                  Cron: {job.cron}
                </span>
                <h4 className="font-bold text-xs text-slate-900">{job.name}</h4>
              </div>

              <button
                onClick={() => onToggleJob(job.id)}
                className="text-indigo-600 hover:text-indigo-800 transition"
              >
                {job.enabled ? (
                  <ToggleRight className="w-7 h-7 text-indigo-600" />
                ) : (
                  <ToggleLeft className="w-7 h-7 text-slate-300" />
                )}
              </button>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl text-xs font-mono space-y-1.5 border border-slate-200/80">
              <div className="text-slate-500 flex items-center justify-between">
                <span>Target Workflow:</span>
                <span className="text-indigo-700 font-bold">{job.targetWorkflowName}</span>
              </div>
              <div className="text-slate-500 flex items-center justify-between">
                <span>Frequency:</span>
                <span className="text-slate-900 font-medium">{job.humanSchedule}</span>
              </div>
              <div className="text-slate-500 flex items-center justify-between pt-1.5 border-t border-slate-200">
                <span>Next Run:</span>
                <span className="text-emerald-700 font-bold">{job.nextRun}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                <span>Schedule Background Job</span>
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Schedule Name
                </label>
                <input
                  type="text"
                  value={jobName}
                  onChange={(e) => setJobName(e.target.value)}
                  placeholder="e.g. Morning Security Audit Scan"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Target Workflow
                </label>
                <select
                  value={selectedWfId}
                  onChange={(e) => setSelectedWfId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                >
                  {workflows.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">
                    Cron Expression
                  </label>
                  <input
                    type="text"
                    value={cronExp}
                    onChange={(e) => setCronExp(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 font-mono px-3.5 py-2 rounded-xl focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600 font-medium block mb-1">
                    Human Schedule Label
                  </label>
                  <input
                    type="text"
                    value={humanSched}
                    onChange={(e) => setHumanSched(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-sm"
                >
                  Schedule Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
