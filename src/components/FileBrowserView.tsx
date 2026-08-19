import React, { useState } from 'react';
import {
  FolderTree,
  FileText,
  FileCode,
  FileSpreadsheet,
  Plus,
  Search,
  Sparkles,
  Pin,
  Tag,
  Eye,
  Trash2,
  RefreshCw,
  BarChart2,
  CheckCircle2,
  X,
  FileUp,
  Download,
  Loader2
} from 'lucide-react';
import { WorkspaceFile, DocumentAnalysis } from '../types';

interface FileBrowserViewProps {
  files: WorkspaceFile[];
  onTogglePin: (id: string) => void;
  onAddFile: (file: WorkspaceFile) => void;
  onDeleteFile: (id: string) => void;
  onUpdateFileContent: (id: string, content: string) => void;
  onAnalyzeFile: (id: string) => Promise<DocumentAnalysis | void>;
}

export const FileBrowserView: React.FC<FileBrowserViewProps> = ({
  files,
  onTogglePin,
  onAddFile,
  onDeleteFile,
  onUpdateFileContent,
  onAnalyzeFile,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<WorkspaceFile | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<DocumentAnalysis | null>(null);

  // New File Modal state
  const [isNewFileModalOpen, setIsNewFileModalOpen] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<'md' | 'csv' | 'json' | 'txt'>('md');
  const [newFileContent, setNewFileContent] = useState('');

  const allTags = Array.from(new Set(files.flatMap((f) => f.tags)));

  const filteredFiles = files.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag ? f.tags.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'csv':
        return <FileSpreadsheet className="w-4 h-4 text-emerald-400" />;
      case 'json':
      case 'code':
        return <FileCode className="w-4 h-4 text-amber-400" />;
      case 'md':
        return <FileText className="w-4 h-4 text-cyan-400" />;
      default:
        return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  const handleOpenFile = (file: WorkspaceFile) => {
    setSelectedFile(file);
    setEditContent(file.content);
    setActiveAnalysis(file.analysis || null);
    setIsPreviewOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedFile) return;
    onUpdateFileContent(selectedFile.id, editContent);
    setSelectedFile({ ...selectedFile, content: editContent });
    setIsEditing(false);
  };

  const handleRunAnalysis = async () => {
    if (!selectedFile) return;
    setIsAnalyzing(true);
    try {
      const analysis = await onAnalyzeFile(selectedFile.id);
      if (analysis) {
        setActiveAnalysis(analysis);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCreateNewFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    const newFile: WorkspaceFile = {
      id: `f_${Date.now()}`,
      name: newFileName.includes('.') ? newFileName : `${newFileName}.${newFileType}`,
      path: `/workspace/${newFileName}`,
      type: newFileType,
      size: `${(newFileContent.length / 1024).toFixed(1)} KB`,
      lastModified: 'Just now',
      tags: ['user-created'],
      pinned: true,
      content: newFileContent || `# ${newFileName}\nCreated by AI Operating Assistant.`
    };

    onAddFile(newFile);
    setIsNewFileModalOpen(false);
    setNewFileName('');
    setNewFileContent('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* Top Action & Search Bar */}
      <div className="p-4 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3 flex-1 min-w-[280px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search workspace documents & content..."
              className="w-full bg-slate-100 border border-slate-200 focus:border-indigo-500 focus:bg-white text-xs text-slate-900 placeholder-slate-400 pl-9 pr-3 py-2 rounded-xl focus:outline-none transition"
            />
          </div>

          {/* Tag Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            <button
              onClick={() => setSelectedTag(null)}
              className={`text-[11px] px-2.5 py-1 rounded-lg font-mono transition ${
                selectedTag === null
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold'
                  : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200/70'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                className={`text-[11px] px-2.5 py-1 rounded-lg font-mono transition whitespace-nowrap ${
                  selectedTag === tag
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold'
                    : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200/70'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsNewFileModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Document</span>
        </button>
      </div>

      {/* File List Grid */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              className={`bg-white hover:border-indigo-300 border transition-all rounded-2xl p-5 flex flex-col justify-between group shadow-2xs ${
                file.pinned ? 'border-indigo-300 ring-1 ring-indigo-200' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3 truncate">
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 shrink-0">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="truncate">
                      <h4 className="font-semibold text-xs text-slate-900 truncate group-hover:text-indigo-600 transition">
                        {file.name}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400">
                        {file.size} • {file.lastModified}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onTogglePin(file.id)}
                    className={`p-1.5 rounded-lg hover:bg-slate-100 transition ${
                      file.pinned ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
                    }`}
                    title={file.pinned ? 'Unpin from context' : 'Pin to AI Context Memory'}
                  >
                    <Pin className={`w-3.5 h-3.5 ${file.pinned ? 'fill-indigo-600' : ''}`} />
                  </button>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 font-mono bg-slate-50 p-3 rounded-xl border border-slate-100 mb-3 leading-relaxed">
                  {file.content.slice(0, 160)}...
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {file.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  onClick={() => handleOpenFile(file)}
                  className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect & Analyze</span>
                </button>

                <button
                  onClick={() => onDeleteFile(file.id)}
                  className="text-slate-400 hover:text-rose-600 transition p-1 hover:bg-rose-50 rounded-lg"
                  title="Delete File"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* File Inspector & AI Analysis Modal/Drawer */}
      {isPreviewOpen && selectedFile && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end animate-in fade-in">
          <div className="w-full max-w-3xl bg-white border-l border-slate-200 h-full flex flex-col shadow-2xl overflow-hidden text-slate-900">
            {/* Drawer Header */}
            <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white border border-slate-200">
                  {getFileIcon(selectedFile.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-900">{selectedFile.name}</h3>
                  <span className="text-[11px] font-mono text-slate-500">{selectedFile.path}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunAnalysis}
                  disabled={isAnalyzing}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition shadow-xs"
                >
                  {isAnalyzing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
                  )}
                  <span>Run AI Document Analysis</span>
                </button>

                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content & Analysis Panels Split */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* AI Analysis Panel */}
              {activeAnalysis && (
                <div className="bg-indigo-50/70 border border-indigo-200 p-5 rounded-2xl space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
                    <div className="flex items-center gap-2 text-indigo-900 font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>Gemini Document Insights</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md font-bold uppercase">
                      Analysis Ready
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-indigo-100 font-medium">
                    {activeAnalysis.summary}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {activeAnalysis.metrics.map((m, idx) => (
                      <div key={idx} className="bg-white border border-indigo-100 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-500 font-mono block mb-0.5">{m.label}</span>
                        <span className="text-xs font-bold text-indigo-700">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Insights list */}
                  <div>
                    <h5 className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider mb-2">
                      Key Takeaways
                    </h5>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {activeAnalysis.keyInsights.map((insight, i) => (
                        <li key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-indigo-100">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Document Text Editor / Viewer */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-600 font-medium">File Contents ({selectedFile.size})</span>
                  {isEditing ? (
                    <button
                      onClick={handleSaveEdit}
                      className="text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1 rounded-lg font-semibold transition"
                    >
                      Save Changes
                    </button>
                  ) : (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-indigo-600 hover:underline font-semibold"
                    >
                      Edit Content
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full h-80 bg-white text-slate-900 font-mono text-xs p-4 focus:outline-none resize-none"
                  />
                ) : (
                  <pre className="p-5 font-mono text-xs text-slate-800 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-96">
                    {selectedFile.content}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New File Modal */}
      {isNewFileModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <FileUp className="w-4 h-4 text-indigo-600" />
                <span>Create Workspace Document</span>
              </h3>
              <button
                onClick={() => setIsNewFileModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewFile} className="space-y-4">
              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  File Name
                </label>
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  placeholder="e.g. q4_marketing_plan.md"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Type Format
                </label>
                <select
                  value={newFileType}
                  onChange={(e) => setNewFileType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-900 px-3.5 py-2 rounded-xl focus:outline-none"
                >
                  <option value="md">Markdown (.md)</option>
                  <option value="csv">CSV Spreadsheet (.csv)</option>
                  <option value="json">JSON Data (.json)</option>
                  <option value="txt">Plain Text (.txt)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Initial Content
                </label>
                <textarea
                  value={newFileContent}
                  onChange={(e) => setNewFileContent(e.target.value)}
                  placeholder="Paste or write initial document content..."
                  className="w-full h-32 bg-slate-50 border border-slate-200 text-xs text-slate-900 font-mono p-3 rounded-xl focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewFileModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-sm"
                >
                  Create Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
