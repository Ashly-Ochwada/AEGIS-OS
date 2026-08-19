import React, { useState } from 'react';
import {
  Plug,
  Mail,
  Calendar,
  MessageSquare,
  GitBranch,
  Terminal,
  CheckCircle2,
  RefreshCw,
  Send,
  Zap,
  Play,
  Layers,
  X
} from 'lucide-react';
import { ConnectedApp } from '../types';

interface ConnectedAppsViewProps {
  apps: ConnectedApp[];
  onTriggerAppAction: (appName: string, actionName: string, payload?: string) => void;
}

export const ConnectedAppsView: React.FC<ConnectedAppsViewProps> = ({
  apps,
  onTriggerAppAction,
}) => {
  const [selectedApp, setSelectedApp] = useState<ConnectedApp>(apps[0] || null);
  const [actionInput, setActionInput] = useState('');
  const [lastActionResult, setLastActionResult] = useState<string | null>(null);

  const getAppIcon = (name: string) => {
    if (name.includes('Google Workspace') || name.includes('Gmail'))
      return <Mail className="w-5 h-5 text-rose-600" />;
    if (name.includes('Calendar'))
      return <Calendar className="w-5 h-5 text-indigo-600" />;
    if (name.includes('Slack'))
      return <MessageSquare className="w-5 h-5 text-amber-600" />;
    if (name.includes('GitHub'))
      return <GitBranch className="w-5 h-5 text-emerald-600" />;
    return <Terminal className="w-5 h-5 text-purple-600" />;
  };

  const handleExecuteAction = (actionName: string) => {
    onTriggerAppAction(selectedApp.name, actionName, actionInput);
    setLastActionResult(
      `[${selectedApp.name}] Action "${actionName}" dispatched successfully. ${
        actionInput ? `Payload: "${actionInput}"` : ''
      }`
    );
    setActionInput('');
  };

  return (
    <div className="flex-1 flex h-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* App List */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plug className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-xs tracking-wider uppercase text-slate-900">
              Connected Apps ({apps.length})
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {apps.map((app) => {
            const isSelected = selectedApp?.id === app.id;
            return (
              <div
                key={app.id}
                onClick={() => setSelectedApp(app)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 ${
                  isSelected
                    ? 'bg-indigo-50/60 border-indigo-300 shadow-2xs ring-1 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 shrink-0">
                  {getAppIcon(app.name)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900 truncate">{app.name}</h4>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono block">{app.category}</span>
                  <span className="text-[10px] text-slate-400 block truncate mt-1">{app.stats}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Control Panel */}
      {selectedApp ? (
        <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-start justify-between gap-4 shadow-2xs">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                {getAppIcon(selectedApp.name)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono uppercase bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-md border border-emerald-200 font-semibold">
                    Connected & Authorized
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    Last sync: {selectedApp.lastSync}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">{selectedApp.name}</h2>
                <p className="text-xs text-slate-600 font-mono">{selectedApp.stats}</p>
              </div>
            </div>
          </div>

          {/* Action Log Result */}
          {lastActionResult && (
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between text-xs text-emerald-800 font-mono shadow-2xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{lastActionResult}</span>
              </div>
              <button
                onClick={() => setLastActionResult(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Action Triggers */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-600" />
              <span>Available Operating Triggers & Capabilities</span>
            </h3>

            <div>
              <label className="text-xs text-slate-600 block mb-1.5 font-medium">
                Optional Action Payload / Input Message
              </label>
              <input
                type="text"
                value={actionInput}
                onChange={(e) => setActionInput(e.target.value)}
                placeholder="e.g. 'Draft Q3 Executive Briefing email to board@acme.com'"
                className="w-full bg-white border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 px-3.5 py-2.5 rounded-xl focus:outline-none shadow-2xs"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selectedApp.capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center justify-between hover:border-slate-300 transition shadow-2xs"
                >
                  <span className="text-xs font-bold text-slate-900">{cap}</span>
                  <button
                    onClick={() => handleExecuteAction(cap)}
                    className="bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <Play className="w-3 h-3 fill-indigo-700" />
                    <span>Trigger Action</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-slate-400">
          Select an app to view control panel.
        </div>
      )}
    </div>
  );
};
