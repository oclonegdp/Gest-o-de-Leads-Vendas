import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Target, 
  Clock, 
  ArrowUpRight, 
  Sparkles, 
  ChevronRight,
  ShieldAlert,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Client, Deal, ActivityLog, Language, TabType } from '../types';
import { getTranslation } from '../i18n';

interface DashboardViewProps {
  clients: Client[];
  deals: Deal[];
  activities: ActivityLog[];
  language: Language;
  onTabChange: (tab: TabType) => void;
  onSelectClient: (client: Client) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  clients,
  deals,
  activities,
  language,
  onTabChange,
  onSelectClient,
}) => {
  const t = getTranslation(language);

  // Calculated Metrics
  const totalMrr = clients.reduce((acc, c) => acc + (c.mrr || 0), 0);
  const activeDeals = deals.filter(d => d.stage !== 'fechado_perdido');
  const pipelineValue = activeDeals.reduce((acc, d) => acc + (d.value || 0), 0);
  
  const wonDeals = deals.filter(d => d.stage === 'fechado_ganho');
  const totalClosed = deals.filter(d => d.stage === 'fechado_ganho' || d.stage === 'fechado_perdido');
  const winRate = totalClosed.length > 0 ? Math.round((wonDeals.length / totalClosed.length) * 100) : 78;

  const highPriorityLeads = clients
    .filter(c => c.leadScore >= 80)
    .sort((a, b) => b.leadScore - a.leadScore);

  // Revenue chart data
  const revenueChartData = [
    { month: 'Mar', mrr: 180000, pipeline: 850000 },
    { month: 'Abr', mrr: 210000, pipeline: 1100000 },
    { month: 'Mai', mrr: 245000, pipeline: 1400000 },
    { month: 'Jun', mrr: 280000, pipeline: 1850000 },
    { month: 'Jul', mrr: 310000, pipeline: 2200000 },
    { month: 'Ago', mrr: totalMrr, pipeline: pipelineValue },
  ];

  // Stage distribution data
  const stageData = [
    { stage: 'Novo', count: deals.filter(d => d.stage === 'lead_novo').length, color: '#3B82F6' },
    { stage: 'Qualificação', count: deals.filter(d => d.stage === 'qualificacao').length, color: '#8B5CF6' },
    { stage: 'Proposta', count: deals.filter(d => d.stage === 'proposta').length, color: '#F59E0B' },
    { stage: 'Negociação', count: deals.filter(d => d.stage === 'negociacao').length, color: '#FF6B00' },
    { stage: 'Ganho', count: deals.filter(d => d.stage === 'fechado_ganho').length, color: '#10B981' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 pb-20 md:pb-6">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-[#FF6B00]/10 to-transparent pointer-events-none" />
        <div>
          <h1 className="text-lg md:text-xl font-mono font-bold text-white tracking-wide flex items-center gap-2">
            <span>{t.dashboard.title}</span>
            <span className="w-2 h-2 bg-[#FF6B00] rounded-full animate-pulse" />
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">{t.dashboard.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onTabChange('ai')}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/30 text-[#C084FC] border border-[#8B5CF6]/40 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Análise de IA Gemini</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* MRR Card */}
        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] hover:border-[#FF6B00]/40 rounded-xl transition-all space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tracking-wider uppercase">
            <span>{t.dashboard.mrrTitle}</span>
            <div className="p-1.5 bg-[#FF6B00]/10 text-[#FF6B00] rounded">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-extrabold text-white">
            R$ {totalMrr.toLocaleString('pt-BR')}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#10B981]">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+14.2% ADJ</span>
          </div>
          <div className="absolute bottom-0 right-0 w-20 h-1 bg-[#FF6B00]/40" />
        </div>

        {/* Pipeline Value Card */}
        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] hover:border-[#3B82F6]/40 rounded-xl transition-all space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tracking-wider uppercase">
            <span>{t.dashboard.pipelineValueTitle}</span>
            <div className="p-1.5 bg-[#3B82F6]/10 text-[#3B82F6] rounded">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-extrabold text-white">
            R$ {pipelineValue.toLocaleString('pt-BR')}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
            <span>{activeDeals.length} negócios em negociação</span>
          </div>
          <div className="absolute bottom-0 right-0 w-16 h-1 bg-[#3B82F6]/40" />
        </div>

        {/* Win Rate Card */}
        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] hover:border-[#10B981]/40 rounded-xl transition-all space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tracking-wider uppercase">
            <span>{t.dashboard.winRateTitle}</span>
            <div className="p-1.5 bg-[#10B981]/10 text-[#10B981] rounded">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-extrabold text-white">
            {winRate}%
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#10B981]">
            <span>{wonDeals.length} contratos fechados</span>
          </div>
          <div className="absolute bottom-0 right-0 w-24 h-1 bg-[#10B981]/40" />
        </div>

        {/* Avg Response Card */}
        <div className="p-4 bg-[#0D0F14] border border-[#1E2230] hover:border-[#8B5CF6]/40 rounded-xl transition-all space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tracking-wider uppercase">
            <span>{t.dashboard.avgResponseTitle}</span>
            <div className="p-1.5 bg-[#8B5CF6]/10 text-[#8B5CF6] rounded">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-extrabold text-white">
            1.4 horas
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#10B981]">
            <span>SLA Enterprise cumprido</span>
          </div>
          <div className="absolute bottom-0 right-0 w-20 h-1 bg-[#8B5CF6]/40" />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Forecast Area Chart */}
        <div className="lg:col-span-2 p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#FF6B00]" />
              <span>{t.dashboard.revenueTrendTitle}</span>
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 bg-[#141722] text-slate-400 rounded border border-[#1E2230]">
              2026 Q3 Forecast
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPipeline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2230" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#64748B" fontSize={11} fontFamily="monospace" tickFormatter={(v) => `R$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0D0F14', borderColor: '#1E2230', borderRadius: '8px', color: '#FFF', fontFamily: 'monospace' }}
                  formatter={(val: any) => [`R$ ${Number(val).toLocaleString('pt-BR')}`, 'Valor']}
                />
                <Area type="monotone" dataKey="pipeline" stroke="#FF6B00" strokeWidth={2} fillOpacity={1} fill="url(#colorPipeline)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stage Bar Distribution */}
        <div className="p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 mb-4">
              <span>{t.dashboard.stageBreakdownTitle}</span>
            </h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E2230" />
                  <XAxis dataKey="stage" stroke="#64748B" fontSize={10} fontFamily="monospace" />
                  <YAxis stroke="#64748B" fontSize={10} fontFamily="monospace" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0D0F14', borderColor: '#1E2230', borderRadius: '8px', color: '#FFF' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {stageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <button
            onClick={() => onTabChange('kanban')}
            className="w-full py-2 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] text-slate-300 font-mono text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>{t.dashboard.viewKanban}</span>
            <ChevronRight className="w-4 h-4 text-[#FF6B00]" />
          </button>
        </div>
      </div>

      {/* Priority Leads & Activity Stream Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Priority Leads */}
        <div className="p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#FF6B00]" />
              <span>{t.dashboard.priorityLeadsTitle}</span>
            </h3>
            <span className="text-[10px] font-mono text-[#FF6B00] font-bold">
              {highPriorityLeads.length} Oportunidades
            </span>
          </div>

          <div className="space-y-2.5">
            {highPriorityLeads.map((client) => (
              <div
                key={client.id}
                onClick={() => onSelectClient(client)}
                className="p-3 bg-[#141722] hover:bg-[#1A1E2C] border border-[#1E2230] hover:border-[#FF6B00]/40 rounded-lg flex items-center justify-between transition-all cursor-pointer group"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white group-hover:text-[#FF6B00] transition-colors">
                      {client.company}
                    </span>
                    <span className="px-1.5 py-0.2 bg-[#FF6B00]/20 text-[#FF6B00] text-[10px] font-mono font-bold rounded border border-[#FF6B00]/30">
                      {client.tier}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {client.name} • {client.industry}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-slate-200">
                      R$ {client.mrr.toLocaleString('pt-BR')} /mês
                    </div>
                    <div className="text-[10px] font-mono text-[#10B981] font-bold">
                      Score: {client.leadScore}/100
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#FF6B00] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Stream / Recent Activities */}
        <div className="p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#3B82F6]" />
              <span>{t.dashboard.recentActivitiesTitle}</span>
            </h3>
            <button
              onClick={() => onTabChange('history')}
              className="text-[11px] font-mono text-[#3B82F6] hover:underline cursor-pointer"
            >
              Ver Tudo →
            </button>
          </div>

          <div className="space-y-3">
            {activities.slice(0, 5).map((log) => (
              <div key={log.id} className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-300 font-bold">{log.author}</span>
                  <span className="text-slate-500">{log.timestamp}</span>
                </div>
                <p className="text-xs text-slate-300">{log.description}</p>
                {log.clientName && (
                  <span className="inline-block text-[10px] font-mono px-1.5 py-0.5 bg-[#1E2230] text-[#FF6B00] rounded">
                    {log.clientName}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
