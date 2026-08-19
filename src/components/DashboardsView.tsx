import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Plus,
  Sparkles,
  PieChart as PieChartIcon,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Loader2,
  X,
  Layers
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { Dashboard, ChartWidget, WorkspaceFile } from '../types';

interface DashboardsViewProps {
  dashboards: Dashboard[];
  onAddDashboard: (dashboard: Dashboard) => void;
  workspaceFiles: WorkspaceFile[];
}

export const DashboardsView: React.FC<DashboardsViewProps> = ({
  dashboards,
  onAddDashboard,
  workspaceFiles,
}) => {
  const [selectedDashboard, setSelectedDashboard] = useState<Dashboard>(dashboards[0] || null);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDashboard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const res = await fetch('/api/dashboards/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt,
          fileContext: workspaceFiles.map((f) => `${f.name}: ${f.content.slice(0, 1000)}`).join('\n')
        })
      });

      if (res.ok) {
        const newDash: Dashboard = await res.json();
        if (!newDash.id) newDash.id = `dash_${Date.now()}`;
        if (!newDash.title) newDash.title = 'AI Generated Executive Dashboard';
        onAddDashboard(newDash);
        setSelectedDashboard(newDash);
        setIsAiModalOpen(false);
        setAiPrompt('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderWidget = (widget: ChartWidget) => {
    switch (widget.type) {
      case 'kpi':
        return (
          <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between space-y-3 shadow-2xs">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {widget.title}
            </span>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-900 font-mono">{widget.value}</span>
              {widget.change && (
                <span className={`text-[11px] font-mono font-bold flex items-center gap-0.5 ${
                  widget.changeType === 'positive' ? 'text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200' : 'text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200'
                }`}>
                  {widget.changeType === 'positive' ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  {widget.change}
                </span>
              )}
            </div>
          </div>
        );

      case 'area':
        return (
          <div className="bg-white border border-slate-200 p-6 rounded-2xl col-span-1 md:col-span-2 space-y-4 shadow-2xs">
            <div>
              <h4 className="font-bold text-xs text-slate-900">{widget.title}</h4>
              {widget.description && (
                <p className="text-[11px] text-slate-600 leading-relaxed">{widget.description}</p>
              )}
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={widget.data || []}>
                  <defs>
                    <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={widget.color || '#4f46e5'} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={widget.color || '#4f46e5'} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey={widget.categoryKey || 'Month'} stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area
                    type="monotone"
                    dataKey={widget.dataKey || 'Revenue'}
                    stroke={widget.color || '#4f46e5'}
                    fillOpacity={1}
                    fill="url(#colorArea)"
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'bar':
        return (
          <div className="bg-white border border-slate-200 p-6 rounded-2xl col-span-1 md:col-span-2 space-y-4 shadow-2xs">
            <div>
              <h4 className="font-bold text-xs text-slate-900">{widget.title}</h4>
              {widget.description && (
                <p className="text-[11px] text-slate-600 leading-relaxed">{widget.description}</p>
              )}
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={widget.data || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey={widget.categoryKey || 'Month'} stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey={widget.dataKey || 'Value'} fill={widget.color || '#4f46e5'} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'pie':
        const COLORS = ['#4f46e5', '#f59e0b', '#ef4444', '#10b981', '#06b6d4'];
        return (
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-2xs">
            <div>
              <h4 className="font-bold text-xs text-slate-900">{widget.title}</h4>
              {widget.description && (
                <p className="text-[11px] text-slate-600 leading-relaxed">{widget.description}</p>
              )}
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={widget.data || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {(widget.data || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex-1 flex h-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* Sidebar Selector */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-xs tracking-wider uppercase text-slate-900">
              Dashboards ({dashboards.length})
            </span>
          </div>

          <button
            onClick={() => setIsAiModalOpen(true)}
            className="p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shadow-2xs"
            title="Generate AI Dashboard"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {dashboards.map((dash) => {
            const isSelected = selectedDashboard?.id === dash.id;
            return (
              <div
                key={dash.id}
                onClick={() => setSelectedDashboard(dash)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer space-y-1.5 ${
                  isSelected
                    ? 'bg-indigo-50/60 border-indigo-300 shadow-2xs ring-1 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <span className="text-[10px] font-mono uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md border border-indigo-200 font-semibold">
                  {dash.category}
                </span>
                <h4 className="font-bold text-xs text-slate-900">{dash.title}</h4>
                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">{dash.description}</p>
                <span className="text-[10px] text-slate-400 font-mono block pt-1">
                  Updated: {dash.lastUpdated}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Dashboard Display */}
      {selectedDashboard ? (
        <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center justify-between shadow-2xs">
            <div>
              <span className="text-xs font-mono uppercase bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md border border-indigo-200 font-semibold">
                {selectedDashboard.category}
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-1">{selectedDashboard.title}</h2>
              <p className="text-xs text-slate-600">{selectedDashboard.description}</p>
            </div>

            <button
              onClick={() => setIsAiModalOpen(true)}
              className="bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Prompt AI Dashboard Generator</span>
            </button>
          </div>

          {/* Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {selectedDashboard.widgets.map((widget) => (
              <React.Fragment key={widget.id}>
                {renderWidget(widget)}
              </React.Fragment>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center p-8 text-slate-400">
          Select a dashboard to view metrics.
        </div>
      )}

      {/* AI Dashboard Prompt Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>AI Synthetic Dashboard Generator</span>
              </h3>
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleGenerateDashboard} className="space-y-4">
              <div>
                <label className="text-xs text-slate-600 font-medium block mb-1">
                  Describe the Dashboard metrics you need
                </label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Build a Q3 customer retention and ARR expansion dashboard using financial_summary_q3.csv..."
                  className="w-full h-28 bg-slate-50 border border-slate-200 text-xs text-slate-900 p-3 rounded-xl focus:outline-none resize-none"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAiModalOpen(false)}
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
                      <span>Synthesizing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate Dashboard</span>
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
