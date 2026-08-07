import React from 'react';
import { 
  BarChart3, 
  Kanban, 
  Users, 
  History, 
  Sparkles, 
  Database,
  Terminal,
  Activity
} from 'lucide-react';
import { TabType, Language } from '../types';
import { getTranslation } from '../i18n';

interface AppShellProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  language: Language;
  children: React.ReactNode;
  activeDealsCount: number;
  totalPipelineValue: number;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onTabChange,
  language,
  children,
  activeDealsCount,
  totalPipelineValue,
}) => {
  const t = getTranslation(language);

  const navItems = [
    { id: 'dashboard' as TabType, label: t.tabs.dashboard, icon: BarChart3 },
    { id: 'kanban' as TabType, label: t.tabs.kanban, icon: Kanban },
    { id: 'clients' as TabType, label: t.tabs.clients, icon: Users },
    { id: 'history' as TabType, label: t.tabs.history, icon: History },
    { id: 'ai' as TabType, label: t.tabs.ai, icon: Sparkles, badge: 'Gemini' },
    { id: 'schema' as TabType, label: t.tabs.schema, icon: Database },
  ];

  return (
    <div className="flex h-screen bg-[#090A0F] text-slate-100 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0D0F14] border-r border-[#1E2230] p-4 flex-shrink-0 z-20">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-3 mb-6 border-b border-[#1E2230]">
          <div className="relative">
            <div className="w-9 h-9 bg-[#141722] border border-[#FF6B00]/60 rounded-lg flex items-center justify-center text-[#FF6B00] shadow-md shadow-[#FF6B00]/10">
              <Terminal className="w-5 h-5" />
            </div>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#FF6B00] rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#FF6B00] rounded-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono font-black text-sm tracking-widest text-white">{t.appName}</span>
            <span className="text-[10px] text-slate-400 font-mono tracking-tight">{t.subtitle}</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FF6B00]/15 text-white font-bold border-l-4 border-[#FF6B00] shadow-sm shadow-[#FF6B00]/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#141722]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 bg-[#8B5CF6]/20 text-[#C084FC] text-[10px] font-bold rounded border border-[#8B5CF6]/30 uppercase">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Stats */}
        <div className="mt-auto pt-4 border-t border-[#1E2230] space-y-3">
          <div className="p-3 bg-[#141722] rounded-lg border border-[#1E2230] space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Pipeline Ativo</span>
              <Activity className="w-3.5 h-3.5 text-[#FF6B00]" />
            </div>
            <div className="text-sm font-mono font-bold text-slate-100">
              R$ {totalPipelineValue.toLocaleString('pt-BR')}
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              {activeDealsCount} oportunidades em progresso
            </div>
          </div>

          <div className="bg-[#090A0F] p-3 rounded-lg border border-[#1E2230] text-[10px] font-mono space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 uppercase tracking-widest">NODE_LATENCY</span>
              <span className="text-emerald-400 font-bold">12ms</span>
            </div>
            <div className="w-full bg-[#1E2230] h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-500 w-[78%] h-full rounded-full" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main View Port */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {children}
        </div>

        {/* Status Bar (Bottom Desktop) */}
        <footer className="h-8 bg-[#0D0F14] border-t border-[#1E2230] px-4 hidden md:flex items-center justify-between text-[10px] font-mono text-slate-400 flex-shrink-0 z-20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">DATABASE:</span>
              <span className="text-emerald-400 font-bold">SUPABASE_CLUSTER_ACTIVE</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">LANG:</span>
              <span className="text-slate-200 font-bold">{language === 'pt-BR' ? 'PT-BR / EN-US' : 'EN-US / PT-BR'}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-400 font-bold tracking-wider">ARCHITECT_V.2026.3.0</span>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0D0F14] border-t border-[#1E2230] flex items-center justify-around px-1 z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full py-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#FF6B00]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FF6B00] rounded-full" />
                )}
              </div>
              <span className={`text-[10px] font-mono tracking-tighter truncate max-w-[56px] mt-1 ${isActive ? 'font-bold text-white' : ''}`}>
                {item.label.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
