import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  User, 
  Building2, 
  Mail, 
  Phone, 
  DollarSign, 
  Star, 
  Calendar, 
  FileText, 
  Send, 
  X,
  ChevronRight,
  MessageSquare,
  ShieldCheck,
  LayoutGrid,
  Table as TableIcon
} from 'lucide-react';
import { Client, ClientTier, ClientStatus, Language } from '../types';
import { getTranslation } from '../i18n';

interface ClientsViewProps {
  clients: Client[];
  selectedClient: Client | null;
  onSelectClient: (client: Client | null) => void;
  onAddNote: (clientId: string, noteContent: string) => void;
  onOpenNewClientModal: () => void;
  language: Language;
}

export const ClientsView: React.FC<ClientsViewProps> = ({
  clients,
  selectedClient,
  onSelectClient,
  onAddNote,
  onOpenNewClientModal,
  language,
}) => {
  const t = getTranslation(language);
  const [searchFilter, setSearchFilter] = useState('');
  const [tierFilter, setTierFilter] = useState<ClientTier | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'ALL'>('ALL');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [newNoteText, setNewNoteText] = useState('');

  const filteredClients = clients.filter((c) => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.company.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.email.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesTier = tierFilter === 'ALL' || c.tier === tierFilter;
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;

    return matchesSearch && matchesTier && matchesStatus;
  });

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient || !newNoteText.trim()) return;
    onAddNote(selectedClient.id, newNoteText.trim());
    setNewNoteText('');
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative pb-16 md:pb-0">
      {/* Filter Header */}
      <div className="p-4 border-b border-[#1E2230] bg-[#0D0F14] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={t.clients.searchClients}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          {/* Tier Filter */}
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value as any)}
            className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="ALL">{t.clients.allTiers}</option>
            <option value="Enterprise">Enterprise</option>
            <option value="Mid-Market">Mid-Market</option>
            <option value="SMB">SMB</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="ALL">{t.clients.allStatuses}</option>
            <option value="ativo">Ativo</option>
            <option value="em_negociacao">Em Negociação</option>
            <option value="lead">Lead</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>

        {/* View Mode Toggle & New Client Trigger */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#141722] border border-[#1E2230] rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded text-xs transition-colors cursor-pointer ${
                viewMode === 'table' ? 'bg-[#FF6B00] text-black font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded text-xs transition-colors cursor-pointer ${
                viewMode === 'cards' ? 'bg-[#FF6B00] text-black font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onOpenNewClientModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-mono font-bold text-xs rounded-lg shadow-md transition-all cursor-pointer uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" />
            <span>{t.newClientButton}</span>
          </button>
        </div>
      </div>

      {/* Client List Content Port */}
      <div className="flex-1 overflow-y-auto p-4">
        {viewMode === 'table' ? (
          /* Table View */
          <div className="bg-[#0D0F14] border border-[#1E2230] rounded-xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#141722] border-b border-[#1E2230] text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-3">{t.clients.colName}</th>
                    <th className="p-3">{t.clients.colTier}</th>
                    <th className="p-3">{t.clients.colStatus}</th>
                    <th className="p-3">{t.clients.colScore}</th>
                    <th className="p-3">{t.clients.colMrr}</th>
                    <th className="p-3">{t.clients.colContact}</th>
                    <th className="p-3 text-right">{t.clients.colActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E2230]">
                  {filteredClients.map((client) => (
                    <tr
                      key={client.id}
                      onClick={() => onSelectClient(client)}
                      className="hover:bg-[#141722]/80 transition-colors cursor-pointer group"
                    >
                      <td className="p-3">
                        <div className="font-bold text-white group-hover:text-[#FF6B00] transition-colors">
                          {client.company}
                        </div>
                        <div className="text-[11px] text-slate-400">{client.name}</div>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/30 rounded text-[10px] font-bold">
                          {client.tier}
                        </span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            client.status === 'ativo'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : client.status === 'em_negociacao'
                              ? 'bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/30'
                              : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          }`}
                        >
                          {t.status[client.status]}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                          <Star className="w-3.5 h-3.5 fill-emerald-400" />
                          <span>{client.leadScore}/100</span>
                        </div>
                      </td>
                      <td className="p-3 font-bold text-white">
                        R$ {client.mrr.toLocaleString('pt-BR')}
                      </td>
                      <td className="p-3 text-slate-400 text-[11px]">
                        <div>{client.email}</div>
                        <div>{client.phone}</div>
                      </td>
                      <td className="p-3 text-right">
                        <button className="px-2.5 py-1 bg-[#1E2230] group-hover:bg-[#FF6B00] group-hover:text-black text-slate-200 rounded text-[11px] font-bold transition-colors">
                          Ver Perfil
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Cards Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                onClick={() => onSelectClient(client)}
                className="p-4 bg-[#0D0F14] border border-[#1E2230] hover:border-[#FF6B00]/50 rounded-xl space-y-3 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-white group-hover:text-[#FF6B00] transition-colors">
                      {client.company}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">{client.name}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] font-mono font-bold rounded border border-[#FF6B00]/30">
                    {client.tier}
                  </span>
                </div>

                <div className="p-2.5 bg-[#141722] rounded-lg border border-[#1E2230] space-y-1 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">MRR Est:</span>
                    <span className="font-bold text-white">R$ {client.mrr.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Lead Score:</span>
                    <span className="font-bold text-emerald-400">{client.leadScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Setor:</span>
                    <span className="text-slate-300">{client.industry}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono pt-1 text-slate-400">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-[#FF6B00]" />
                    {client.notesCount || 0} notas
                  </span>
                  <span className="flex items-center gap-1 text-[#FF6B00] font-bold">
                    Ver detalhes <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Slide-over Profile Drawer */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-lg bg-[#0D0F14] border-l border-[#1E2230] h-full flex flex-col p-6 space-y-6 overflow-y-auto animate-in slide-in-from-right duration-200">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1E2230]">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] font-mono font-bold rounded border border-[#FF6B00]/30 uppercase">
                  {selectedClient.tier}
                </span>
                <h2 className="text-lg font-mono font-bold text-white">{selectedClient.company}</h2>
                <p className="text-xs font-mono text-slate-400">{selectedClient.name} • {selectedClient.industry}</p>
              </div>

              <button
                onClick={() => onSelectClient(null)}
                className="p-1.5 bg-[#141722] hover:bg-[#1E2230] text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg">
                <span className="text-[10px] text-slate-400 uppercase">MRR Recorrente</span>
                <div className="text-base font-bold text-white mt-0.5">
                  R$ {selectedClient.mrr.toLocaleString('pt-BR')}
                </div>
              </div>
              <div className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg">
                <span className="text-[10px] text-slate-400 uppercase">Lead Score</span>
                <div className="text-base font-bold text-emerald-400 mt-0.5">
                  {selectedClient.leadScore}/100
                </div>
              </div>
            </div>

            {/* Contact Actions */}
            <div className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg space-y-2 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-[#FF6B00]" />
                <span>{selectedClient.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-[#FF6B00]" />
                <span>{selectedClient.phone}</span>
              </div>
            </div>

            {/* Notes Section & Form */}
            <div className="flex-1 space-y-4 flex flex-col min-h-0">
              <h3 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#FF6B00]" />
                <span>{t.clients.notesHistory}</span>
              </h3>

              {/* Note Input */}
              <form onSubmit={handleSaveNote} className="space-y-2">
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder={t.clients.notePlaceholder}
                  rows={3}
                  className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00] font-sans"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-mono font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer uppercase"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.clients.saveNote}</span>
                </button>
              </form>

              {/* Notes Timeline List */}
              <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                {selectedClient.notes && selectedClient.notes.length > 0 ? (
                  selectedClient.notes.map((note) => (
                    <div key={note.id} className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg space-y-1 font-mono text-xs">
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span className="font-bold text-slate-200">{note.author}</span>
                        <span>{note.timestamp}</span>
                      </div>
                      <p className="text-slate-300 font-sans leading-relaxed">{note.content}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center border border-dashed border-[#1E2230] rounded-lg text-slate-500 font-mono text-xs">
                    Nenhuma nota registrada para este cliente.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
