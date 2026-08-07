import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  FileJson, 
  FileSpreadsheet
} from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../i18n';
import { supabase } from '../lib/supabase';
import { SimulateEventModal } from './SimulateEventModal';

interface HistoryViewProps {
  activities: any[];
  onRefresh: () => void;
  language: Language;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  activities,
  onRefresh,
  language,
}) => {
  const t = getTranslation(language);
  const [searchFilter, setSearchFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [isSimulateModalOpen, setIsSimulateModalOpen] = useState(false);

  const filteredLogs = activities.filter((log) => {
    const matchesSearch = 
      log.description?.toLowerCase().includes(searchFilter.toLowerCase()) ||
      log.author?.toLowerCase().includes(searchFilter.toLowerCase()) ||
      log.client_name?.toLowerCase().includes(searchFilter.toLowerCase()) ||
      log.deal_title?.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesType = typeFilter === 'ALL' || log.action_type === typeFilter;

    return matchesSearch && matchesType;
  });

  const exportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `audit_logs_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportCsv = () => {
    const headers = "ID,Timestamp,Type,Author,Description\n";
    const rows = filteredLogs.map(l => 
      `"${l.id}","${l.created_at}","${l.action_type}","${l.author || l.user_email}","${l.description?.replace(/"/g, '""')}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `audit_logs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden pb-16 md:pb-0">
      {/* Top Controls Bar */}
      <div className="p-4 border-b border-[#1E2230] bg-[#0D0F14] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Buscar logs..."
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="ALL">Todos os Tipos</option>
            <option value="deal_moved">Movimentação</option>
            <option value="client_created">Novo Cliente</option>
            <option value="ai_execution">IA Executada</option>
            <option value="security_alert">Alerta Segurança</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportJson}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer"
          >
            <FileJson className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="hidden sm:inline">JSON</span>
          </button>

          <button
            onClick={exportCsv}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="hidden sm:inline">CSV</span>
          </button>

          <button
            onClick={() => setIsSimulateModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-mono font-bold text-xs rounded-lg transition-all cursor-pointer uppercase"
          >
            <Plus className="w-4 h-4" />
            <span>Simular Evento</span>
          </button>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-[#0D0F14] border border-[#1E2230] rounded-xl overflow-hidden shadow-lg">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-[#141722] border-b border-[#1E2230] text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-3">Data/Hora</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Descrição</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E2230]">
              {filteredLogs.map((log) => {
                let badgeStyle = 'bg-slate-500/20 text-slate-400 border-slate-500/30';
                if (log.action_type === 'deal_moved') badgeStyle = 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/30';
                if (log.action_type === 'client_created') badgeStyle = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
                if (log.action_type === 'ai_execution') badgeStyle = 'bg-purple-500/20 text-purple-400 border-purple-500/30';
                if (log.action_type === 'security_alert') badgeStyle = 'bg-red-500/20 text-red-400 border-red-500/30';

                return (
                  <tr key={log.id} className="hover:bg-[#141722]/80 transition-colors">
                    <td className="p-3 text-slate-400 text-[11px] whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString('pt-BR')}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badgeStyle}`}>
                        {log.action_type}
                      </span>
                    </td>
                    <td className="p-3 text-slate-300 font-sans">
                      {log.description}
                    </td>
                  </tr>
                );
              })}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-slate-500 font-mono text-xs">
                    Nenhum log encontrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <SimulateEventModal
        isOpen={isSimulateModalOpen}
        onClose={() => setIsSimulateModalOpen(false)}
        onEventCreated={onRefresh}
      />
    </div>
  );
};
