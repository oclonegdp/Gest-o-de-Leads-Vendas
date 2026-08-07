import React, { useState, useEffect } from 'react';
import { Key, Save, Check, AlertCircle, ExternalLink } from 'lucide-react';

interface AISettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettings: React.FC<AISettingsProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('crm_gemini_api_key');
    if (stored) setApiKey(stored);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    if (apiKey.trim()) {
      localStorage.setItem('crm_gemini_api_key', apiKey.trim());
    } else {
      localStorage.removeItem('crm_gemini_api_key');
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0D0F14] border border-[#1E2230] rounded-xl p-6 space-y-5 font-mono shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E2230]">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Configurações da IA</h2>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <span className="text-lg">&times;</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-emerald-300">
              <p className="font-bold mb-1">Groq API (Gratuito)</p>
              <p>Obtenha uma chave gratuita em:</p>
              <a
                href="https://console.groq.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 mt-1"
              >
                console.groq.com <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">API Key (Groq ou Gemini)</label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="gsk_..."
                className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#141722] hover:bg-[#1E2230] text-slate-300 rounded-lg text-xs"
            >
              Fechar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-bold rounded-lg text-xs uppercase flex items-center gap-2"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" />
                  Salvo!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Salvar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
