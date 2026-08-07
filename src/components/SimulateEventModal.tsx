import React, { useState } from 'react';
import { X, Play, AlertTriangle, UserPlus, Bot, Shield } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SimulateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEventCreated: () => void;
}

type EventType = 'deal_moved' | 'client_created' | 'ai_execution' | 'security_alert';

const eventTypes = [
  { id: 'deal_moved' as EventType, label: 'Atualização de Pipeline', icon: Play, color: 'text-[#FF6B00]' },
  { id: 'client_created' as EventType, label: 'Novo Contato', icon: UserPlus, color: 'text-emerald-400' },
  { id: 'ai_execution' as EventType, label: 'Disparo de IA', icon: Bot, color: 'text-purple-400' },
  { id: 'security_alert' as EventType, label: 'Alerta de Segurança', icon: Shield, color: 'text-red-400' },
];

export const SimulateEventModal: React.FC<SimulateEventModalProps> = ({
  isOpen,
  onClose,
  onEventCreated,
}) => {
  const [selectedType, setSelectedType] = useState<EventType>('deal_moved');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleSimulate = async () => {
    setSaving(true);
    try {
      const { error } = await supabase.from('crm_audit_logs').insert({
        action_type: selectedType,
        description: description || `Evento simulado: ${eventTypes.find(e => e.id === selectedType)?.label}`,
        user_email: 'admin@crm.local',
        metadata: { simulated: true, timestamp: new Date().toISOString() },
      });

      if (error) throw error;

      onEventCreated();
      onClose();
      setDescription('');
    } catch (err) {
      console.error('Error simulating event:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0D0F14] border border-[#1E2230] rounded-xl p-6 space-y-5 font-mono shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E2230]">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Simular Evento</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 block mb-2">Tipo de Evento</label>
            <div className="grid grid-cols-2 gap-2">
              {eventTypes.map((event) => {
                const Icon = event.icon;
                return (
                  <button
                    key={event.id}
                    onClick={() => setSelectedType(event.id)}
                    className={`p-3 rounded-lg border text-left text-xs transition-all ${
                      selectedType === event.id
                        ? 'bg-[#141722] border-[#FF6B00] text-white'
                        : 'bg-[#141722] border-[#1E2230] text-slate-400 hover:border-[#FF6B00]/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-1 ${event.color}`} />
                    <div className="font-bold">{event.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">Descrição (opcional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva o evento..."
              rows={2}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00] font-sans"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#141722] hover:bg-[#1E2230] text-slate-300 rounded-lg text-xs"
            >
              Cancelar
            </button>
            <button
              onClick={handleSimulate}
              disabled={saving}
              className="px-4 py-2 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-bold rounded-lg text-xs uppercase"
            >
              {saving ? 'Salvando...' : 'Simular'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
