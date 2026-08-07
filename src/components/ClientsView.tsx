import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  User, 
  Mail, 
  Phone, 
  DollarSign, 
  X,
  Edit
} from 'lucide-react';
import { Client, ClientTier, ClientStatus, Language } from '../types';
import { getTranslation } from '../i18n';

interface ClientsViewProps {
  clients: Client[];
  selectedClient: Client | null;
  onSelectClient: (client: Client | null) => void;
  onEditClient: (client: Client) => void;
  onAddNote: (clientId: string, noteContent: string) => void;
  onOpenNewClientModal: () => void;
  language: Language;
}

export const ClientsView: React.FC<ClientsViewProps> = ({
  clients,
  selectedClient,
  onSelectClient,
  onEditClient,
  onAddNote,
  onOpenNewClientModal,
  language,
}) => {
  const t = getTranslation(language);
  const [searchFilter, setSearchFilter] = useState('');
  const [tierFilter, setTierFilter] = useState<ClientTier | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'ALL'>('ALL');

  const filteredClients = clients.filter((c) => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.company.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.email.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesTier = tierFilter === 'ALL' || c.tier === tierFilter;
    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;

    return matchesSearch && matchesTier && matchesStatus;
  });

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden pb-16 md:pb-0">
      {/* Filter Header */}
      <div className="p-4 border-b border-[#1E2230] bg-[#0D0F14] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Buscar clientes..."
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value as any)}
            className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="ALL">Todos os Tiers</option>
            <option value="Enterprise">Enterprise</option>
            <option value="Mid-Market">Mid-Market</option>
            <option value="SMB">SMB</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-[#141722] border border-[#1E2230] rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-300 focus:outline-none focus:border-[#FF6B00]"
          >
            <option value="ALL">Todos os Status</option>
            <option value="ativo">Ativo</option>
            <option value="em_negociacao">Em Negociação</option>
            <option value="lead">Lead</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>

        <button
          onClick={onOpenNewClientModal}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-mono font-bold text-xs rounded-lg shadow-md transition-all cursor-pointer uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Cliente</span>
        </button>
      </div>

      {/* Client List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-[#0D0F14] border border-[#1E2230] rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-[#141722] border-b border-[#1E2230] text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Empresa</th>
                  <th className="p-3">Tier</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">MRR</th>
                  <th className="p-3">Contato</th>
                  <th className="p-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2230]">
                {filteredClients.map((client) => (
                  <tr
                    key={client.id}
                    className="hover:bg-[#141722]/80 transition-colors group"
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
                        {client.status}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-white">
                      R$ {client.mrr.toLocaleString('pt-BR')}
                    </td>
                    <td className="p-3 text-slate-400 text-[11px]">
                      <div>{client.email}</div>
                      <div>{client.phone}</div>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEditClient(client)}
                          className="p-1.5 bg-[#1E2230] hover:bg-[#FF6B00] hover:text-black text-slate-200 rounded transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onSelectClient(client)}
                          className="px-2.5 py-1 bg-[#1E2230] group-hover:bg-[#FF6B00] group-hover:text-black text-slate-200 rounded text-[11px] font-bold transition-colors"
                        >
                          Ver Perfil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Profile Drawer */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-lg bg-[#0D0F14] border-l border-[#1E2230] h-full flex flex-col p-6 space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E2230]">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] font-mono font-bold rounded border border-[#FF6B00]/30 uppercase">
                  {selectedClient.tier}
                </span>
                <h2 className="text-lg font-mono font-bold text-white">{selectedClient.company}</h2>
                <p className="text-xs font-mono text-slate-400">{selectedClient.name}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onEditClient(selectedClient);
                    onSelectClient(null);
                  }}
                  className="p-1.5 bg-[#141722] hover:bg-[#FF6B00] text-slate-400 hover:text-black rounded-lg transition-colors"
                  title="Editar"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onSelectClient(null)}
                  className="p-1.5 bg-[#141722] hover:bg-[#1E2230] text-slate-400 hover:text-white rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg">
                <span className="text-[10px] text-slate-400 uppercase">MRR</span>
                <div className="text-base font-bold text-white mt-0.5">
                  R$ {selectedClient.mrr.toLocaleString('pt-BR')}
                </div>
              </div>
              <div className="p-3 bg-[#141722] border border-[#1E2230] rounded-lg">
                <span className="text-[10px] text-slate-400 uppercase">Status</span>
                <div className="text-base font-bold text-[#FF6B00] mt-0.5">
                  {selectedClient.status}
                </div>
              </div>
            </div>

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
          </div>
        </div>
      )}
    </div>
  );
};
