import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Search,
  Zap,
  HardDrive,
  Clock,
  Sparkles,
  Command,
  Activity,
  Layers,
  FileText,
  Info
} from 'lucide-react';
import { WorkspaceFile, AppView } from '../types';

interface HeaderNavbarProps {
  onOpenOmnibar: () => void;
  pinnedFiles: WorkspaceFile[];
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  systemLogsCount: number;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  onOpenOmnibar,
  pinnedFiles,
  activeView,
  setActiveView,
  systemLogsCount,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [cpuLoad, setCpuLoad] = useState<number>(18);
  const [memUsage, setMemUsage] = useState<number>(34);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate light system fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(Math.floor(14 + Math.random() * 12));
      setMemUsage(Math.floor(32 + Math.random() * 5));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between text-slate-800 select-none z-30 sticky top-0 shadow-xs">
      {/* Brand & Companion Indicator */}
      <div className="flex items-center gap-3">
        <div
          className="flex items-center gap-2.5 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all px-3 py-1.5 rounded-xl cursor-pointer group"
          onClick={() => setActiveView('about')}
          title="Open Aegis OS System Info & About"
        >
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-emerald-400 opacity-75"></span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs tracking-tight text-slate-900">
                AEGIS OS
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider">
                Live
              </span>
            </div>
            <span className="text-[10px] text-slate-500 group-hover:text-slate-700 font-medium">
              System Operations
            </span>
          </div>
        </div>

        {/* Pinned Context Summary Indicator */}
        <button
          onClick={() => setActiveView('files')}
          className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-xl text-xs text-slate-600 hover:text-slate-900 transition shadow-2xs"
          title="Active Context Memory Files"
        >
          <Layers className="w-3.5 h-3.5 text-indigo-600" />
          <span className="text-slate-500">Context:</span>
          <span className="font-mono text-indigo-600 font-bold">
            {pinnedFiles.length} pinned
          </span>
        </button>
      </div>

      {/* Omnibar Universal Command Input */}
      <div className="flex-1 max-w-xl mx-4">
        <button
          onClick={onOpenOmnibar}
          className="w-full bg-slate-100 hover:bg-slate-200/60 border border-slate-200 hover:border-indigo-300 text-slate-500 hover:text-slate-900 px-4 py-1.5 rounded-full flex items-center justify-between gap-3 text-xs shadow-2xs transition group"
        >
          <div className="flex items-center gap-2.5 truncate">
            <Sparkles className="w-4 h-4 text-indigo-500 group-hover:rotate-12 transition-transform" />
            <span className="truncate text-slate-600 font-medium">
              Command Aegis (e.g. "Run quarterly audit workflow", "Analyze finance report")...
            </span>
          </div>
          <div className="flex items-center gap-1 bg-white group-hover:bg-slate-50 px-2 py-0.5 rounded-md text-[10px] text-slate-500 font-mono border border-slate-200 shadow-2xs">
            <Command className="w-3 h-3 text-slate-400" />
            <span className="font-bold">K</span>
          </div>
        </button>
      </div>

      {/* System Metrics & Clock & About */}
      <div className="flex items-center gap-3 text-xs">
        {/* Memory & CPU stats */}
        <div 
          onClick={() => setActiveView('system')}
          className="hidden xl:flex items-center gap-3 bg-slate-50 border border-slate-200 px-3 py-1 rounded-xl cursor-pointer hover:bg-slate-100 transition shadow-2xs"
        >
          <div className="flex items-center gap-1.5 text-slate-500" title="CPU Usage">
            <Cpu className="w-3.5 h-3.5 text-indigo-600" />
            <span className="font-mono text-slate-800 font-semibold">{cpuLoad}%</span>
          </div>
          <div className="w-px h-3 bg-slate-200"></div>
          <div className="flex items-center gap-1.5 text-slate-500" title="RAM Allocation">
            <HardDrive className="w-3.5 h-3.5 text-indigo-600" />
            <span className="font-mono text-slate-800 font-semibold">{memUsage}%</span>
          </div>
        </div>

        {/* Logs Activity Pill */}
        <button
          onClick={() => setActiveView('system')}
          className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1 rounded-xl text-slate-700 text-xs transition shadow-2xs font-medium"
          title="System Logs"
        >
          <Activity className="w-3.5 h-3.5 text-emerald-600" />
          <span className="font-mono text-[11px] text-slate-700 font-semibold">{systemLogsCount} logs</span>
        </button>

        {/* About Quick Button */}
        <button
          onClick={() => setActiveView('about')}
          className={`flex items-center gap-1.5 border px-3 py-1 rounded-xl text-xs transition shadow-2xs font-semibold ${
            activeView === 'about'
              ? 'bg-indigo-600 border-indigo-600 text-white'
              : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
          }`}
          title="About Aegis OS"
        >
          <Info className="w-3.5 h-3.5 text-indigo-500" />
          <span>About</span>
        </button>

        {/* System Clock */}
        <div className="flex items-center gap-1.5 bg-slate-900 text-white border border-slate-800 px-3 py-1 rounded-xl font-mono text-xs shadow-2xs">
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
          <span className="font-medium">{currentTime || '14:36'}</span>
        </div>
      </div>
    </header>
  );
};

