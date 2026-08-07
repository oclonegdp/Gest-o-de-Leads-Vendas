import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { Client, ClientTier, ClientStatus, Language } from '../types';
import { supabase } from '../lib/supabase';

interface ClientEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: Client | null;
  onUpdate: (updatedClient: Client) => void;
  language: Language;
}

export const ClientEditModal: React.FC<ClientEditModalProps> = ({
  isOpen,
  onClose,
  client,
  onUpdate,
  language,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tier, setTier] = useState<ClientTier>('Enterprise');
  const [status, setStatus] = useState<ClientStatus>('em_negociacao');
  const [mrr, setMrr] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (client) {
      setName(client.name);
      setCompany(client.company);
      setEmail(client.email);
      setPhone(client.phone);
      setTier(client.tier);
      setStatus(client.status);
      setMrr(client.mrr);
      setAvatarUrl(client.avatar_url || '');
    }
  }, [client]);

  if (!isOpen || !client) return null;

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('crm_clients')
        .update({
          name,
          company,
          email,
          phone,
          tier,
          status,
          mrr,
          avatar_url: avatarUrl,
          updated_at: new Date().toISOString(),
        })
        .eq('id', client.id);

      if (error) throw error;

      onUpdate({
        ...client,
        name,
        company,
        email,
        phone,
        tier,
        status,
        mrr,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString(),
      });
      onClose();
    } catch (err) {
      console.error('Error updating client:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileName = `avatar-${client.id}-${Date.now()}`;
    const { data, error } = await supabase.storage
      .from('avatars')
      .upload(fileName, file);

    if (error) {
      console.error('Upload error:', error);
      return;
    }

    const { data: urlData } = supabase.storage
      .from('avatars')
      .getPublicUrl(data.path);

    setAvatarUrl(urlData.publicUrl);
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#0D0F14] border border-[#1E2230] rounded-xl p-6 space-y-5 font-mono shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E2230]">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Editar Cliente</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          {/* Avatar Upload */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#141722] border border-[#1E2230] flex items-center justify-center overflow-hidden">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl text-slate-500">{name.charAt(0)}</span>
              )}
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Foto do Perfil</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#FF6B00] file:text-black file:font-bold file:cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Empresa</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Telefone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Tier</label>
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
              <label className="text-slate-400 block mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ClientStatus)}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              >
                <option value="ativo">Ativo</option>
                <option value="em_negociacao">Em Negociação</option>
                <option value="lead">Lead</option>
                <option value="inativo">Inativo</option>
              </select>
            </div>
            <div>
              <label className="text-slate-400 block mb-1">MRR (R$)</label>
              <input
                type="number"
                value={mrr}
                onChange={(e) => setMrr(Number(e.target.value))}
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-slate-200 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#1E2230] flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#141722] hover:bg-[#1E2230] text-slate-300 rounded-lg"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-bold rounded-lg uppercase flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
