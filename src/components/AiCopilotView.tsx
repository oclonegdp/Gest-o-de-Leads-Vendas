import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  Bot, 
  Zap, 
  Mail, 
  Target, 
  RefreshCw,
  AlertCircle,
  Settings
} from 'lucide-react';
import { Deal, Client, Language } from '../types';
import { getTranslation } from '../i18n';
import { AISettings } from './AISettings';

interface AiCopilotViewProps {
  deals: Deal[];
  clients: Client[];
  initialSelectedDeal?: Deal | null;
  language: Language;
}

export const AiCopilotView: React.FC<AiCopilotViewProps> = ({
  deals,
  clients,
  initialSelectedDeal,
  language,
}) => {
  const t = getTranslation(language);

  const [selectedDealId, setSelectedDealId] = useState<string>(initialSelectedDeal?.id || deals[0]?.id || '');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [aiOutput, setAiOutput] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  const activeDeal = deals.find(d => d.id === selectedDealId);
  const activeClient = clients.find(c => c.id === activeDeal?.client_id);

  const runAiAction = async (actionType: 'analyze_deal' | 'draft_email' | 'score_explanation' | 'custom') => {
    setLoading(true);
    setErrorMsg(null);
    setAiOutput('');

    // Get API key from localStorage
    const storedApiKey = localStorage.getItem('crm_gemini_api_key') || '';

    try {
      const response = await fetch('/api/crm/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: actionType,
          dealContext: activeDeal,
          clientContext: activeClient,
          prompt: customPrompt,
          apiKey: storedApiKey,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setAiOutput(data.result || data.text);
      } else {
        setErrorMsg(data.fallbackMessage || data.error || 'Erro ao processar chamada de IA.');
        setAiOutput('');
      }
    } catch (err: any) {
      console.error('Frontend error calling AI assistant:', err);
      setErrorMsg('Falha de conexão com o servidor de IA.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto p-4 md:p-6 space-y-6 pb-20 md:pb-6">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#8B5CF6]/15 to-transparent pointer-events-none" />
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-[#8B5CF6]/20 text-[#C084FC] text-[10px] font-mono font-bold rounded border border-[#8B5CF6]/40 uppercase">
              Lessie AI
            </span>
            <span className="w-2 h-2 bg-[#8B5CF6] rounded-full animate-ping" />
          </div>
          <h1 className="text-lg md:text-xl font-mono font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C084FC]" />
            <span>{t.ai.title}</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono">{t.ai.subtitle}</p>
        </div>
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] text-slate-300 rounded-lg text-xs font-mono transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Config API</span>
        </button>
      </div>

      {/* Main Grid Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Control Panel */}
        <div className="space-y-4">
          {/* Deal Selector */}
          <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-3 font-mono">
            <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
              {t.ai.selectDeal}
            </label>
            <select
              value={selectedDealId}
              onChange={(e) => setSelectedDealId(e.target.value)}
              className="w-full bg-[#141722] border border-[#1E2230] rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-[#8B5CF6]"
            >
              {deals.map((deal) => (
                <option key={deal.id} value={deal.id}>
                  {deal.title} (R$ {deal.value.toLocaleString('pt-BR')})
                </option>
              ))}
            </select>

            {/* Context Badge */}
            {activeDeal && (
              <div className="p-3 bg-[#141722] rounded-lg border border-[#1E2230] text-xs space-y-1 text-slate-300">
                <div className="flex justify-between font-bold">
                  <span>Estágio: <span className="text-[#FF6B00]">{activeDeal.stage}</span></span>
                  <span className="text-emerald-400">{activeDeal.probability}% prob</span>
                </div>
                <div>Valor: <span className="font-bold text-white">R$ {activeDeal.value.toLocaleString('pt-BR')}</span></div>
              </div>
            )}
          </div>

          {/* Quick AI Action Buttons */}
          <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-3 font-mono">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block">
              {t.ai.quickActions}
            </span>

            <div className="space-y-2">
              <button
                onClick={() => runAiAction('analyze_deal')}
                disabled={loading}
                className="w-full py-2.5 px-3 bg-[#141722] hover:bg-[#8B5CF6]/20 text-slate-200 hover:text-[#C084FC] border border-[#1E2230] hover:border-[#8B5CF6]/40 rounded-lg text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>{t.ai.actionAnalyze}</span>
                <Zap className="w-4 h-4 text-[#C084FC]" />
              </button>

              <button
                onClick={() => runAiAction('draft_email')}
                disabled={loading}
                className="w-full py-2.5 px-3 bg-[#141722] hover:bg-[#3B82F6]/20 text-slate-200 hover:text-[#60A5FA] border border-[#1E2230] hover:border-[#3B82F6]/40 rounded-lg text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>{t.ai.actionDraftEmail}</span>
                <Mail className="w-4 h-4 text-[#60A5FA]" />
              </button>

              <button
                onClick={() => runAiAction('score_explanation')}
                disabled={loading}
                className="w-full py-2.5 px-3 bg-[#141722] hover:bg-[#10B981]/20 text-slate-200 hover:text-[#34D399] border border-[#1E2230] hover:border-[#10B981]/40 rounded-lg text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer"
              >
                <span>{t.ai.actionExplainScore}</span>
                <Target className="w-4 h-4 text-[#34D399]" />
              </button>
            </div>
          </div>

          {/* Preset Prompts */}
          <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-2 font-mono">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Sugestões de Prompts
            </span>
            <div className="space-y-1.5">
              {t.ai.presets.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCustomPrompt(preset);
                    runAiAction('custom');
                  }}
                  className="w-full text-left p-2 bg-[#141722] hover:bg-[#1E2230] text-[11px] text-slate-300 rounded border border-[#1E2230] transition-colors cursor-pointer line-clamp-2"
                >
                  "{preset}"
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Panel */}
        <div className="lg:col-span-2 space-y-4 flex flex-col">
          {/* Custom Prompt Box */}
          <div className="p-4 bg-[#0D0F14] border border-[#1E2230] rounded-xl space-y-3 font-mono">
            <div className="flex items-center justify-between text-xs text-slate-300 font-bold uppercase">
              <span>Perguntar ou Solicitar algo ao Gemini</span>
            </div>
            <div className="flex gap-2">
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder={t.ai.customPromptPlaceholder}
                rows={2}
                className="flex-1 bg-[#141722] border border-[#1E2230] rounded-lg p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#8B5CF6] font-sans"
              />
              <button
                onClick={() => runAiAction('custom')}
                disabled={loading}
                className="px-4 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-bold text-xs rounded-lg flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-lg shadow-[#8B5CF6]/20 font-mono uppercase"
              >
                <Send className="w-4 h-4" />
                <span>Enviar</span>
              </button>
            </div>
          </div>

          {/* AI Response Card */}
          <div className="p-5 bg-[#0D0F14] border border-[#1E2230] rounded-xl flex-1 flex flex-col min-h-[350px] relative">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#1E2230] mb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200">
                <Bot className="w-4 h-4 text-[#C084FC]" />
                <span>{t.ai.geminiResponseTitle}</span>
              </div>

              {aiOutput && (
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-[#141722] hover:bg-[#1E2230] text-slate-300 rounded text-xs font-mono transition-colors cursor-pointer border border-[#1E2230]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Content Display */}
            <div className="flex-1 overflow-y-auto font-sans text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center py-12 space-y-3 text-slate-400 font-mono">
                  <RefreshCw className="w-8 h-8 text-[#C084FC] animate-spin" />
                  <span>{t.ai.thinkingText}</span>
                </div>
              ) : errorMsg ? (
                <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-300 font-mono text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                    <span>Aviso de Execução</span>
                  </div>
                  <p>{errorMsg}</p>
                </div>
              ) : aiOutput ? (
                <div className="p-4 bg-[#141722] border border-[#1E2230] rounded-lg text-slate-200 font-sans leading-relaxed">
                  {aiOutput}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center py-16 text-center text-slate-500 font-mono space-y-2">
                  <Sparkles className="w-8 h-8 text-slate-600" />
                  <p>Selecione um negócio e clique em uma ação rápida de IA para gerar insights.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <AISettings isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};
