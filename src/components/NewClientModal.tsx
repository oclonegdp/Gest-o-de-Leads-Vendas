import React, { useState } from 'react';
import { X, Building2 } from 'lucide-react';
import { Client, ClientTier, ClientStatus, Language } from '../types';
import { getTranslation } from '../i18n';

interface NewClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (clientData: Omit<Client, 'id' | 'createdAt' | 'notesCount' | 'notes'>) => void;
  language: Language;
}

export const NewClientModal: React.FC<NewClientModalProps> = ({
  isOpen,
  onClose,
  onSave,
  language,
}) => {
  const t = getTranslation(language);

  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tier, setTier] = useState<ClientTier>('Enterprise');
  const [status, setStatus] = useState<ClientStatus>('em_negociacao');
  const [mrr, setMrr] = useState(50000);
  const [industry, setIndustry] = useState('Tecnologia');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newClient: Omit<Client, 'id' | 'createdAt' | 'notesCount' | 'notes'> = {
      name: name || 'Executivo de Contas',
      company: company || 'Nova Conta S.A.',
      email: email || 'contato@novaconta.com.br',
      phone: phone || '+55 11 90000-0000',
      tier,
      status,
      leadScore: Math.floor(Math.random() * 25) + 75, // 75-100 score
      mrr: Number(mrr) || 30000,
      lastContactDate: new Date().toISOString().slice(0, 10),
      industry: industry || 'Geral',
      assignedAgent: 'Carlos Mendez (Senior AE)',
    };

    onSave(newClient);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#0D0F14] border border-[#1E2230] rounded-xl p-6 space-y-5 font-mono shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E2230]">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">{t.modals.newClientTitle}</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Empresa / Razão Social</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ex: CyberCorp S.A."
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Contato Principal</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Ana Paula"
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">E-mail Corporativo</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ana@cybercorp.com"
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Telefone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+55 11 98888-7777"
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Tier do Cliente</label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value as ClientTier)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="Enterprise">Enterprise</option>
                <option value="Mid-Market">Mid-Market</option>
                <option value="SMB">SMB</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">MRR Projetado (R$)</label>
              <input
                type="number"
                value={mrr}
                onChange={(e) => setMrr(Number(e.target.value))}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Status do Lead</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ClientStatus)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="em_negociacao">Em Negociação</option>
                <option value="lead">Lead Prospecção</option>
                <option value="ativo">Ativo</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Setor / Indústria</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="Ex: FinTech, SaaS..."
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#1E2230] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#141722] hover:bg-[#1E2230] text-slate-300 rounded-lg"
            >
              {t.modals.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-bold rounded-lg uppercase"
            >
              {t.modals.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
