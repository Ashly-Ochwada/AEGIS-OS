import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Download,
  Share2,
  Calendar,
  User,
  Plus,
  Loader2,
  X,
  CheckCircle2,
  Layers,
  Copy
} from 'lucide-react';
import Markdown from 'react-markdown';
import { Report, WorkspaceFile } from '../types';

interface ReportsViewProps {
  reports: Report[];
  onAddReport: (report: Report) => void;
  workspaceFiles: WorkspaceFile[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  reports,
  onAddReport,
  workspaceFiles,
}) => {
  const [selectedReport, setSelectedReport] = useState<Report>(reports[0] || null);
  const [isAiWriterOpen, setIsAiWriterOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const res = await fetch('/api/reports/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: reportTitle,
          prompt: aiPrompt,
          fileContents: workspaceFiles.map((f) => ({ name: f.name, content: f.content.slice(0, 1500) }))
        })
      });

      if (res.ok) {
        const generated: Report = await res.json();
        if (!generated.id) generated.id = `rep_${Date.now()}`;
        onAddReport(generated);
        setSelectedReport(generated);
        setIsAiWriterOpen(false);
        setReportTitle('');
        setAiPrompt('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyMarkdown = () => {
    if (!selectedReport) return;
    const fullMd = selectedReport.sections
      .map((s) => `## ${s.title}\n\n${s.content}`)
      .join('\n\n');
    navigator.clipboard.writeText(`# ${selectedReport.title}\n${selectedReport.subtitle}\n\n${fullMd}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex h-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* Sidebar List */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-xs tracking-wider uppercase text-slate-900">
              Reports ({reports.length})
            </span>
          </div>

          <button
            onClick={() => setIsAiWriterOpen(true)}
            className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shadow-2xs"
            title="Write New Report with AI"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {reports.map((rep) => {
            const isSelected = selectedReport?.id === rep.id;
            return (
              <div
                key={rep.id}
                onClick={() => setSelectedReport(rep)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                  isSelected
                    ? 'bg-indigo-50/60 border-indigo-300 shadow-2xs ring-1 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <span className="text-[10px] font-mono uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md border border-indigo-200 font-semibold">
                  {rep.category}
                </span>
                <h4 className="font-bold text-xs text-slate-900">{rep.title}</h4>
                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">{rep.subtitle}</p>
                <div className="pt-1.5 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>{rep.author}</span>
                  <span>{rep.date}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Report Render Pane */}
      {selectedReport ? (
        <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6">
          {/* Header */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-3 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md border border-indigo-200 font-semibold">
                {selectedReport.category}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyMarkdown}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Markdown' : 'Copy Text'}</span>
                </button>

                <button
                  onClick={() => setIsAiWriterOpen(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft New Report</span>
                </button>
              </div>
            </div>

            <h1 className="text-xl font-bold text-slate-900">{selectedReport.title}</h1>
            <p className="text-xs text-slate-600 leading-relaxed">{selectedReport.subtitle}</p>

            <div className="pt-2 border-t border-slate-100 flex items-center gap-4 text-xs font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-indigo-600" />
                {selectedReport.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {selectedReport.date}
              </span>
            </div>
          </div>

          {/* Render Sections */}
          <div className="space-y-6 max-w-4xl">
            {selectedReport.sections.map((sec) => (
              <div
                key={sec.id}
                className={`p-6 rounded-2xl border space-y-3 shadow-2xs ${
                  sec.type === 'callout'
                    ? 'bg-indigo-50/40 border-indigo-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <h3 className="text-sm font-bold text-slate-900">{sec.title}</h3>

                {sec.type === 'metrics' && sec.metrics && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
                    {sec.metrics.map((m, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-500 font-mono block mb-0.5">{m.label}</span>
                        <span className="text-xs font-bold text-indigo-700 font-mono">{m.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="markdown-body text-xs text-slate-700 leading-relaxed space-y-2">
                  <Markdown>{sec.content}</Markdown>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-slate-400">
          Select a report to inspect.
        </div>
      )}

      {/* AI Writer Modal */}
      {isAiWriterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>AI Automated Report Writer</span>
              </h3>
              <button
                onClick={() => setIsAiWriterOpen(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleGenerateReport} className="space-y-4">
              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Report Topic or Title
                </label>
                <input
                  type="text"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  placeholder="e.g. Q3 Security & Compliance Audit Executive Brief"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Instructions & Focus Areas
                </label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Synthesize financial summary CSV and security audit report into an executive brief for board presentation..."
                  className="w-full h-28 bg-slate-50 border border-slate-200 text-xs text-slate-900 p-3 rounded-xl focus:outline-none resize-none"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAiWriterOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-xl text-xs flex items-center gap-2 shadow-sm"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Drafting Report...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate Report</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
