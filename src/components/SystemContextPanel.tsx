import React from 'react';
import {
  Activity,
  Cpu,
  HardDrive,
  Layers,
  Terminal,
  Clock,
  Pin,
  CheckCircle2,
  AlertCircle,
  FileText
} from 'lucide-react';
import { SystemLog, WorkspaceFile } from '../types';

interface SystemContextPanelProps {
  logs: SystemLog[];
  pinnedFiles: WorkspaceFile[];
}

export const SystemContextPanel: React.FC<SystemContextPanelProps> = ({
  logs,
  pinnedFiles,
}) => {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 text-slate-900 overflow-hidden p-6 space-y-6">
      <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">Operating System Context & Memory Inspector</h2>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Real-time telemetry, active workspace context vector cache, and immutable system event logs.
          </p>
        </div>
      </div>

      {/* Grid Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-2 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
            <span>Context Vector Cache</span>
            <Layers className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xl font-bold font-mono text-indigo-700">{pinnedFiles.length} Pinned Docs</div>
          <p className="text-[11px] text-slate-500">Indexed for instant Gemini context synthesis</p>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-2 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
            <span>Server Process</span>
            <Cpu className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold font-mono text-emerald-700">Cloud Run Node</div>
          <p className="text-[11px] text-slate-500">Port 3000 Ingress Proxy • Active</p>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-2 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-mono">
            <span>Audit Stream</span>
            <Terminal className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-bold font-mono text-amber-700">{logs.length} Log Events</div>
          <p className="text-[11px] text-slate-500">Immutable operating event ledger</p>
        </div>
      </div>

      {/* Active Pinned Files */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-2xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <Pin className="w-4 h-4 text-indigo-600" />
          <span>Active Context Pinned Workspace Files</span>
        </h3>

        <div className="flex flex-wrap gap-2">
          {pinnedFiles.map((file) => (
            <div
              key={file.id}
              className="bg-indigo-50/60 border border-indigo-200 px-3 py-2 rounded-xl text-xs font-mono text-slate-800 flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span className="font-semibold">{file.name}</span>
              <span className="text-[10px] text-slate-400">({file.size})</span>
            </div>
          ))}
        </div>
      </div>

      {/* System Audit Event Logs */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl flex-1 flex flex-col space-y-3 overflow-hidden shadow-2xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-600" />
          <span>Live Operating System Event Stream</span>
        </h3>

        <div className="flex-1 overflow-y-auto bg-slate-900 p-4 rounded-xl font-mono text-xs space-y-2.5 border border-slate-800 text-slate-200">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start gap-2.5">
              <span className="text-slate-500 text-[10px] shrink-0 mt-0.5">{log.timestamp}</span>
              <span className="text-indigo-400 text-[10px] font-bold shrink-0">[{log.source}]</span>
              <span className={`flex-1 ${
                log.type === 'success' ? 'text-emerald-400' : log.type === 'error' ? 'text-rose-400' : 'text-slate-200'
              }`}>
                {log.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
