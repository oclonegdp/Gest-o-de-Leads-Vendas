import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  History, 
  Plus, 
  User, 
  Calendar, 
  FileJson, 
  FileSpreadsheet,
  Activity,
  ArrowRight
} from 'lucide-react';
import { ActivityLog, ActivityType, Language } from '../types';
import { getTranslation } from '../i18n';

interface HistoryViewProps {
  activities: ActivityLog[];
  onSimulateActivity: (description: string, type: ActivityType) => void;
  language: Language;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  activities,
  onSimulateActivity,
  language,
}) => {
  const t = getTranslation(language);
  const [searchFilter, setSearchFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  const filteredLogs = activities.filter((log) => {
    const matchesSearch = 
      log.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
      log.author.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (log.clientName && log.clientName.toLowerCase().includes(searchFilter.toLowerCase())) ||
      (log.dealTitle && log.dealTitle.toLowerCase().includes(searchFilter.toLowerCase()));

    const matchesType = typeFilter === 'ALL' || log.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const exportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `crm_audit_logs_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportCsv = () => {
    const headers = "ID,Timestamp,Type,Author,Description,ClientName,DealTitle\n";
    const rows = filteredLogs.map(l => 
      `"${l.id}","${l.timestamp}","${l.type}","${l.author}","${l.description.replace(/"/g, '""')}","${l.clientName || ''}","${l.dealTitle || ''}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `crm_audit_logs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSimulate = () => {
    const sampleSimulations = [
      { desc: 'Ligação telefônica registrada com diretor financeiro.', type: 'call_logged' as ActivityType },
      { desc: 'Proposta comercial revisada e ressubmetida.', type: 'deal_moved' as ActivityType },
      { desc: 'Nota de follow-up adicionada pelo agente.', type: 'note_added' as ActivityType },
      { desc: 'E-mail de confirmação de reunião enviado.', type: 'email_sent' as ActivityType },
    ];
    const item = sampleSimulations[Math.floor(Math.random() * sampleSimulations.length)];
    onSimulateActivity(item.desc, item.type);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden pb-16 md:pb-0">
      {/* Top Controls Bar */}
      <div className="p-4 border-b border-[#1E2230] bg-[#0D0F14] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={t.history.searchLogs}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="ALL">{t.history.filterType}</option>
            <option value="deal_moved">Movimentação de Deal</option>
            <option value="note_added">Nota Adicionada</option>
            <option value="call_logged">Chamada Registrada</option>
            <option value="email_sent">E-mail Enviado</option>
            <option value="deal_created">Novo Deal</option>
            <option value="client_created">Novo Cliente</option>
          </select>
        </div>

        {/* Export & Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={exportJson}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer"
            title="Exportar formato JSON"
          >
            <FileJson className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span className="hidden sm:inline">{t.history.exportJson}</span>
          </button>

          <button
            onClick={exportCsv}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] text-slate-300 rounded-lg text-xs font-mono transition-colors cursor-pointer"
            title="Exportar formato CSV"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="hidden sm:inline">{t.history.exportCsv}</span>
          </button>

          <button
            onClick={handleSimulate}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-mono font-bold text-xs rounded-lg transition-all cursor-pointer uppercase"
          >
            <Plus className="w-4 h-4" />
            <span>Simular Evento</span>
          </button>
        </div>
      </div>

      {/* Audit Log Table / Stream */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-[#0D0F14] border border-[#1E2230] rounded-xl overflow-hidden shadow-lg">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-[#141722] border-b border-[#1E2230] text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-3">{t.history.timestamp}</th>
                <th className="p-3">{t.history.type}</th>
                <th className="p-3">{t.history.author}</th>
                <th className="p-3">{t.history.description}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E2230]">
              {filteredLogs.map((log) => {
                let badgeStyle = 'bg-slate-500/20 text-slate-400 border-slate-500/30';
                if (log.type === 'deal_moved') badgeStyle = 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/30';
                if (log.type === 'deal_created' || log.type === 'client_created') badgeStyle = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
                if (log.type === 'note_added') badgeStyle = 'bg-purple-500/20 text-purple-400 border-purple-500/30';
                if (log.type === 'call_logged' || log.type === 'email_sent') badgeStyle = 'bg-blue-500/20 text-blue-400 border-blue-500/30';

                return (
                  <tr key={log.id} className="hover:bg-[#141722]/80 transition-colors">
                    <td className="p-3 text-slate-400 text-[11px] whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badgeStyle}`}>
                        {log.type}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-white">
                      {log.author}
                    </td>
                    <td className="p-3 text-slate-300 font-sans">
                      <div>{log.description}</div>
                      {(log.clientName || log.dealTitle) && (
                        <div className="flex gap-2 mt-1 font-mono text-[10px]">
                          {log.clientName && (
                            <span className="text-[#FF6B00] bg-[#1E2230] px-1.5 py-0.2 rounded">
                              Cliente: {log.clientName}
                            </span>
                          )}
                          {log.dealTitle && (
                            <span className="text-blue-400 bg-[#1E2230] px-1.5 py-0.2 rounded">
                              Deal: {log.dealTitle}
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
