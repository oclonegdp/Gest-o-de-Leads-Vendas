import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  DollarSign, 
  Calendar, 
  Tag, 
  User,
  CheckCircle2,
  XCircle,
  Filter
} from 'lucide-react';
import { Deal, DealStage, PriorityLevel, Language } from '../types';
import { getTranslation } from '../i18n';

interface KanbanViewProps {
  deals: Deal[];
  onMoveStage: (dealId: string, newStage: DealStage) => void;
  onOpenNewDealModal: () => void;
  onAskAiAboutDeal: (deal: Deal) => void;
  language: Language;
}

const stagesList: DealStage[] = [
  'lead_novo',
  'qualificacao',
  'proposta',
  'negociacao',
  'fechado_ganho',
  'fechado_perdido',
];

export const KanbanView: React.FC<KanbanViewProps> = ({
  deals,
  onMoveStage,
  onOpenNewDealModal,
  onAskAiAboutDeal,
  language,
}) => {
  const t = getTranslation(language);
  const [searchFilter, setSearchFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<PriorityLevel | 'ALL'>('ALL');

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch = 
      deal.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      deal.company.toLowerCase().includes(searchFilter.toLowerCase()) ||
      deal.clientName.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesPriority = priorityFilter === 'ALL' || deal.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const getStageNext = (current: DealStage): DealStage | null => {
    const idx = stagesList.indexOf(current);
    if (idx < stagesList.length - 2) return stagesList[idx + 1]; // Before win/loss
    if (idx === stagesList.length - 3) return 'fechado_ganho';
    return null;
  };

  const getStagePrev = (current: DealStage): DealStage | null => {
    const idx = stagesList.indexOf(current);
    if (idx > 0 && idx < stagesList.length - 1) return stagesList[idx - 1];
    return null;
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden pb-16 md:pb-0">
      {/* Top Filter Bar */}
      <div className="p-4 border-b border-[#1E2230] bg-[#0D0F14] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 flex-shrink-0">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={t.kanban.searchDeals}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as any)}
              className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="ALL">{t.kanban.filterPriority}</option>
              <option value="Alta">{t.kanban.highPriority}</option>
              <option value="Média">{t.kanban.mediumPriority}</option>
              <option value="Baixa">{t.kanban.lowPriority}</option>
            </select>
          </div>
        </div>

        <button
          onClick={onOpenNewDealModal}
          className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-mono font-bold text-xs rounded-lg shadow-md transition-all cursor-pointer uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" />
          <span>{t.newDealButton}</span>
        </button>
      </div>

      {/* Kanban Board Horizontal Columns Container */}
      <div className="flex-1 overflow-x-auto p-4 space-x-4 flex items-start">
        {stagesList.map((stageKey) => {
          const stageDeals = filteredDeals.filter((d) => d.stage === stageKey);
          const stageTotalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);

          let columnHeaderColor = 'border-slate-700 text-slate-300';
          if (stageKey === 'lead_novo') columnHeaderColor = 'border-blue-500/50 text-blue-400';
          if (stageKey === 'qualificacao') columnHeaderColor = 'border-purple-500/50 text-purple-400';
          if (stageKey === 'proposta') columnHeaderColor = 'border-amber-500/50 text-amber-400';
          if (stageKey === 'negociacao') columnHeaderColor = 'border-[#FF6B00]/70 text-[#FF6B00]';
          if (stageKey === 'fechado_ganho') columnHeaderColor = 'border-emerald-500/50 text-emerald-400';
          if (stageKey === 'fechado_perdido') columnHeaderColor = 'border-rose-500/50 text-rose-400';

          return (
            <div
              key={stageKey}
              className="w-80 min-w-[320px] bg-[#0D0F14] border border-[#1E2230] rounded-xl flex flex-col max-h-full"
            >
              {/* Column Header */}
              <div className={`p-3 border-b-2 bg-[#141722]/60 rounded-t-xl ${columnHeaderColor} flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs uppercase tracking-wider">
                    {t.kanban.stages[stageKey]}
                  </span>
                  <span className="px-2 py-0.5 bg-[#1E2230] text-slate-300 rounded-full text-[10px] font-mono font-bold">
                    {stageDeals.length}
                  </span>
                </div>
                <div className="text-[11px] font-mono font-bold text-slate-300">
                  R$ {(stageTotalValue / 1000).toFixed(0)}k
                </div>
              </div>

              {/* Cards Scroll Port */}
              <div className="p-3 space-y-3 overflow-y-auto flex-1 min-h-[400px]">
                {stageDeals.length === 0 ? (
                  <div className="p-8 text-center border border-dashed border-[#1E2230] rounded-lg text-slate-600 font-mono text-xs">
                    Nenhum negócio neste estágio
                  </div>
                ) : (
                  stageDeals.map((deal) => {
                    const nextStage = getStageNext(deal.stage);
                    const prevStage = getStagePrev(deal.stage);

                    return (
                      <div
                        key={deal.id}
                        className="p-3.5 bg-[#141722] border border-[#1E2230] hover:border-[#FF6B00]/50 rounded-lg space-y-3 transition-all shadow-md group relative"
                      >
                        {/* Title & Priority */}
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-slate-100 group-hover:text-[#FF6B00] transition-colors leading-snug">
                            {deal.title}
                          </h4>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                              deal.priority === 'Alta'
                                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                                : deal.priority === 'Média'
                                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                            }`}
                          >
                            {deal.priority}
                          </span>
                        </div>

                        {/* Company & Client */}
                        <div className="text-[11px] text-slate-400 font-mono space-y-0.5">
                          <div className="font-bold text-slate-300">{deal.company}</div>
                          <div className="flex items-center gap-1 text-slate-500">
                            <User className="w-3 h-3" />
                            <span>{deal.clientName}</span>
                          </div>
                        </div>

                        {/* Deal Value & Probability Bar */}
                        <div className="p-2 bg-[#0D0F14] rounded border border-[#1E2230] space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-mono font-bold text-white">
                            <span className="flex items-center text-[#FF6B00]">
                              <DollarSign className="w-3.5 h-3.5" />
                              R$ {deal.value.toLocaleString('pt-BR')}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {deal.probability}% Prob.
                            </span>
                          </div>
                          {/* Progress Bar */}
                          <div className="w-full bg-[#1E2230] h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-[#FF6B00] h-full rounded-full transition-all"
                              style={{ width: `${deal.probability}%` }}
                            />
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1">
                          {deal.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 bg-[#1E2230] text-slate-400 text-[9px] font-mono rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Action Toolbar */}
                        <div className="pt-2 border-t border-[#1E2230] flex items-center justify-between gap-1">
                          {/* Ask AI */}
                          <button
                            onClick={() => onAskAiAboutDeal(deal)}
                            className="flex items-center gap-1 px-2 py-1 bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/30 text-[#C084FC] border border-[#8B5CF6]/30 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer"
                            title="Analisar com Gemini IA"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>{t.kanban.askAi}</span>
                          </button>

                          {/* Move Stage Actions */}
                          <div className="flex items-center gap-1">
                            {prevStage && (
                              <button
                                onClick={() => onMoveStage(deal.id, prevStage)}
                                className="p-1 bg-[#1E2230] hover:bg-[#2A2F42] text-slate-300 rounded transition-colors cursor-pointer"
                                title={t.kanban.movePrev}
                              >
                                <ArrowLeft className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {nextStage && (
                              <button
                                onClick={() => onMoveStage(deal.id, nextStage)}
                                className="p-1 bg-[#FF6B00]/20 hover:bg-[#FF6B00]/30 text-[#FF6B00] border border-[#FF6B00]/40 rounded transition-colors cursor-pointer"
                                title={t.kanban.moveNext}
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {deal.stage !== 'fechado_ganho' && (
                              <button
                                onClick={() => onMoveStage(deal.id, 'fechado_ganho')}
                                className="p-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 rounded transition-colors cursor-pointer"
                                title="Marcar como Ganho"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
