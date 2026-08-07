import React from 'react';
import { Search, Globe, Plus, ShieldCheck, User, LogOut } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../i18n';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenNewLeadModal: () => void;
  onOpenNewDealModal: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  searchQuery,
  onSearchChange,
  onOpenNewLeadModal,
  onOpenNewDealModal,
  onLogout,
}) => {
  const t = getTranslation(language);

  return (
    <header className="h-16 border-b border-[#1E2230] bg-[#0D0F14]/90 backdrop-blur px-4 md:px-6 flex items-center justify-between flex-shrink-0 z-30">
      {/* Title & Search Input */}
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <div className="hidden xl:flex flex-col">
          <h1 className="text-xs font-bold text-white tracking-widest uppercase font-mono">Gestão de Leads & Vendas</h1>
          <span className="text-[9px] text-slate-500 font-mono">ENTERPRISE_LAYER_PROD_B_304</span>
        </div>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full bg-[#141722] border border-[#1E2230] rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#FF6B00]/60 transition-colors font-mono"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Node Status Badge */}
        <div className="hidden md:flex items-center gap-2 px-2.5 py-1 bg-[#141722] border border-[#1E2230] rounded font-mono text-[10px]">
          <div className="w-2 h-2 bg-[#FF6B00] rounded-full animate-ping" />
          <span className="text-slate-400">STATUS: <span className="text-[#FF6B00] font-bold">SYNC_READY</span></span>
        </div>

        {/* System Version Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-[#FF6B00]/10 border border-[#FF6B00]/30 rounded text-[#FF6B00] text-[11px] font-mono font-bold tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{t.versionTag}</span>
        </div>

        {/* Language Switcher */}
        <button
          onClick={() => onLanguageChange(language === 'pt-BR' ? 'en' : 'pt-BR')}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] rounded-lg text-xs font-mono text-slate-300 transition-colors cursor-pointer"
          title="Alternar Idioma / Switch Language"
        >
          <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span className="font-bold">{language === 'pt-BR' ? 'PT-BR' : 'EN'}</span>
        </button>

        {/* Quick Action Button */}
        <button
          onClick={onOpenNewDealModal}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-bold text-xs rounded-lg shadow-lg shadow-[#FF6B00]/20 transition-all cursor-pointer font-mono uppercase tracking-wider"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span className="hidden sm:inline">{t.newDealButton}</span>
          <span className="sm:hidden">+ Deal</span>
        </button>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-red-500/20 border border-[#1E2230] hover:border-red-500/40 rounded-lg text-xs font-mono text-slate-300 hover:text-red-400 transition-colors cursor-pointer"
          title="Sair / Logout"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sair</span>
        </button>

        {/* User Profile */}
        <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-[#1E2230]">
          <div className="w-8 h-8 rounded-full bg-[#1E2230] border border-[#FF6B00]/40 flex items-center justify-center text-slate-200">
            <User className="w-4 h-4" />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-200 leading-tight">Carlos Mendez</div>
            <div className="text-[10px] text-slate-500 font-mono">Senior AE</div>
          </div>
        </div>
      </div>
    </header>
  );
};
