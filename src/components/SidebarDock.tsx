import React from 'react';
import {
  FolderTree,
  Zap,
  Kanban,
  BarChart3,
  FileText,
  Plug,
  Calendar,
  Activity,
  ChevronRight,
  ShieldAlert,
  Layers,
  Info
} from 'lucide-react';
import { AppView } from '../types';

interface SidebarDockProps {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  unresolvedCount?: number;
  scheduledCount?: number;
}

export const SidebarDock: React.FC<SidebarDockProps> = ({
  activeView,
  setActiveView,
  unresolvedCount = 0,
  scheduledCount = 2,
}) => {
  const NAV_ITEMS: { id: AppView; label: string; icon: React.ElementType; badge?: string }[] = [
    { id: 'files', label: 'File Browser', icon: FolderTree },
    { id: 'workflows', label: 'Workflows', icon: Zap, badge: 'Active' },
    { id: 'projects', label: 'Projects', icon: Kanban },
    { id: 'dashboards', label: 'Dashboards', icon: BarChart3 },
    { id: 'reports', label: 'Reports Writer', icon: FileText },
    { id: 'apps', label: 'Connected Apps', icon: Plug, badge: '5 Ready' },
    { id: 'scheduler', label: 'Work Scheduler', icon: Calendar, badge: `${scheduledCount}` },
    { id: 'system', label: 'System Context', icon: Activity },
    { id: 'about', label: 'About Aegis OS', icon: Info, badge: 'v2.4' },
  ];

  return (
    <aside className="w-64 bg-slate-900 flex flex-col justify-between p-5 select-none z-20 shrink-0 text-white">
      {/* Brand & Operating Navigation */}
      <div className="space-y-6">
        <div
          onClick={() => setActiveView('about')}
          className="flex items-center gap-3 px-2 pt-1 cursor-pointer group hover:opacity-95 transition"
          title="About Aegis OS"
        >
          <div className="w-8 h-8 bg-indigo-500 group-hover:bg-indigo-600 transition rounded-lg flex items-center justify-center font-bold text-white shadow-sm shrink-0">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-white font-semibold tracking-tight text-sm flex items-center gap-1.5">
              <span>Aegis OS</span>
              <span className="text-[9px] bg-indigo-500/30 text-indigo-300 font-mono px-1 py-0.2 rounded">INFO</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">v2.4 Enterprise</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="px-3 text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-3">
            Core Operations
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border-l-2 border-indigo-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-white'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      isActive
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer System Status Card */}
      <div className="pt-4 border-t border-slate-800">
        <div className="bg-slate-800/90 rounded-xl p-4 border border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">
              Connected Services
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <div className="text-[11px] text-slate-300 leading-snug">
            All 5 integrations operational. Memory index synced.
          </div>
          <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-700/60">
            <span>Cloud Run Ingress</span>
            <span className="text-emerald-400 font-semibold">0.42ms</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
