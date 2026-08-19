import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Command,
  X,
  Send,
  Zap,
  FileText,
  BarChart3,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FolderOpen,
  Info
} from 'lucide-react';
import { AppView, WorkspaceFile, AssistantCommandResponse } from '../types';

interface OmnibarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCommand: (command: string) => Promise<AssistantCommandResponse | void>;
  activeFiles: WorkspaceFile[];
  onNavigateView: (view: AppView) => void;
}

export const OmnibarModal: React.FC<OmnibarModalProps> = ({
  isOpen,
  onClose,
  onExecuteCommand,
  activeFiles,
  onNavigateView,
}) => {
  const [inputCommand, setInputCommand] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<AssistantCommandResponse | null>(null);

  // Close on Escape key press or Cmd+K toggle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputCommand.trim() || isExecuting) return;

    setIsExecuting(true);
    setExecutionResult(null);

    try {
      const res = await onExecuteCommand(inputCommand.trim());
      if (res) {
        setExecutionResult(res);
        if (res.suggestedView) {
          setTimeout(() => {
            onNavigateView(res.suggestedView!);
          }, 1800);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsExecuting(false);
    }
  };

  const PRESET_COMMANDS = [
    {
      icon: BarChart3,
      label: 'Analyze Q3 Finance CSV and generate executive sales dashboard',
      cmd: 'Analyze financial_summary_q3.csv and generate a dynamic revenue & churn dashboard'
    },
    {
      icon: ShieldCheck,
      label: 'Run automated security compliance & vulnerability workflow',
      cmd: 'Execute Security Compliance & Vulnerability Audit workflow'
    },
    {
      icon: FileText,
      label: 'Draft comprehensive Q3 Operational Efficiency Report',
      cmd: 'Generate a Q3 Operational Efficiency Report using active financial and architecture files'
    },
    {
      icon: Calendar,
      label: 'Schedule daily 8:00 AM executive performance digest job',
      cmd: 'Schedule Daily 08:00 AM Executive Digest workflow cron job'
    },
    {
      icon: Info,
      label: 'Show About Aegis OS system specs & diagnostics',
      cmd: 'Open system diagnostics and inspect Aegis OS capabilities'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
      <div className="bg-white border border-slate-200 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900">
        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="p-4 bg-white border-b border-slate-100 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 animate-pulse" />
          <input
            type="text"
            value={inputCommand}
            onChange={(e) => setInputCommand(e.target.value)}
            placeholder="Tell Aegis what to do... (e.g. 'Analyze revenue CSV', 'Run security audit', 'Show about')"
            className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-sm focus:outline-none font-medium"
            autoFocus
          />
          {isExecuting ? (
            <Loader2 className="w-5 h-5 text-indigo-600 animate-spin shrink-0" />
          ) : (
            <button
              type="submit"
              disabled={!inputCommand.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white p-2 rounded-xl transition shrink-0 font-medium shadow-2xs"
            >
              <Send className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {/* Command Body */}
        <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
          {/* Execution Result Box */}
          {executionResult && (
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-2.5 shadow-2xs animate-in slide-in-from-top-2">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs tracking-wider uppercase">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Command Executed Successfully</span>
              </div>
              <p className="text-slate-800 text-sm leading-relaxed">
                {executionResult.message}
              </p>
              {executionResult.systemLogs && (
                <div className="bg-white p-3 rounded-xl text-[11px] font-mono text-slate-600 space-y-1 border border-slate-200 shadow-2xs">
                  {executionResult.systemLogs.map((log, i) => (
                    <div key={i} className="text-emerald-700">{log}</div>
                  ))}
                </div>
              )}
              {executionResult.suggestedView && (
                <div className="pt-1 flex items-center justify-between text-xs text-slate-600">
                  <span>Switching view to: <strong className="text-indigo-700 uppercase">{executionResult.suggestedView}</strong></span>
                  <button
                    onClick={() => {
                      onNavigateView(executionResult.suggestedView!);
                      onClose();
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-bold hover:underline"
                  >
                    Open View Now →
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Quick Preset Commands */}
          <div>
            <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500 mb-2.5 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>Suggested Operating Workflows</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {PRESET_COMMANDS.map((preset, idx) => {
                const Icon = preset.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setInputCommand(preset.cmd);
                    }}
                    className="flex items-center justify-between p-3 bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-200 rounded-xl text-left transition group shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-white group-hover:bg-indigo-100 text-indigo-600 border border-slate-200">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs text-slate-700 group-hover:text-slate-900 font-semibold">
                        {preset.label}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono group-hover:text-indigo-600 font-bold">
                      Select
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Context Memory */}
          <div>
            <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500 mb-2.5 flex items-center gap-1.5">
              <FolderOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>Active Context Memory Files ({activeFiles.length})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeFiles.map((file) => (
                <div
                  key={file.id}
                  className="bg-indigo-50/60 border border-indigo-200 px-3 py-1.5 rounded-xl text-xs text-slate-800 flex items-center gap-1.5 font-mono shadow-2xs"
                >
                  <FileText className="w-3 h-3 text-indigo-600" />
                  <span className="font-semibold">{file.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Powered by Gemini 3.6 Flash Server Engine</span>
          <div className="flex items-center gap-2">
            <span>Press <kbd className="bg-white border border-slate-200 text-slate-700 px-1.5 py-0.5 rounded-md font-bold shadow-2xs">ESC</kbd> to exit</span>
          </div>
        </div>
      </div>
    </div>
  );
};
