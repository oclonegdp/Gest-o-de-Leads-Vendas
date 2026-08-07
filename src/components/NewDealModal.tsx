import React, { useState } from 'react';
import { X, DollarSign, Plus } from 'lucide-react';
import { Deal, DealStage, PriorityLevel, Client, Language } from '../types';
import { getTranslation } from '../i18n';

interface NewDealModalProps {
  clients: Client[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (dealData: Omit<Deal, 'id' | 'updated_at'>) => void;
  language: Language;
}

export const NewDealModal: React.FC<NewDealModalProps> = ({
  clients,
  isOpen,
  onClose,
  onSave,
  language,
}) => {
  const t = getTranslation(language);

  const [title, setTitle] = useState('');
  const [clientId, setClientId] = useState(clients[0]?.id || '');
  const [value, setValue] = useState(250000);
  const [stage, setStage] = useState<DealStage>('qualificacao');
  const [priority, setPriority] = useState<PriorityLevel>('Alta');
  const [probability, setProbability] = useState(60);
  const [tagsInput, setTagsInput] = useState('Enterprise, Cloud');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const client = clients.find((c) => c.id === clientId) || clients[0];

    const newDeal: Omit<Deal, 'id' | 'updated_at'> = {
      title: title || `Novo Projeto (${client.company})`,
      client_id: client.id,
      client_name: client.name,
      company: client.company,
      value: Number(value) || 100000,
      stage,
      probability: Number(probability) || 50,
      expected_close_date: '2026-09-30',
      lead_score: client.lead_score,
      assigned_to: 'Carlos Mendez',
      priority,
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      summary: 'Nova oportunidade registrada via interface do CRM Enterprise.',
    };

    onSave(newDeal);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#0D0F14] border border-[#1E2230] rounded-xl p-6 space-y-5 font-mono shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E2230]">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">{t.modals.newDealTitle}</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="text-slate-400 block mb-1">{t.modals.titleLabel}</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Expansão Cloud Banking..."
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">{t.modals.clientLabel}</label>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.company} ({c.name})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">{t.modals.valueLabel}</label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{t.modals.stageLabel}</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as DealStage)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="lead_novo">{t.kanban.stages.lead_novo}</option>
                <option value="qualificacao">{t.kanban.stages.qualificacao}</option>
                <option value="proposta">{t.kanban.stages.proposta}</option>
                <option value="negociacao">{t.kanban.stages.negociacao}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">{t.modals.priorityLabel}</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="Alta">Alta</option>
                <option value="Media">Media</option>
                <option value="Baixa">Baixa</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">{t.modals.probabilityLabel}</label>
              <input
                type="number"
                min={0}
                max={100}
                value={probability}
                onChange={(e) => setProbability(Number(e.target.value))}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">{t.modals.tagsLabel}</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
            />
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
