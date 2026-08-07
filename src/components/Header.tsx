import React, { useState } from 'react';
import { Search, Globe, Plus, LogOut, User, Edit, Check } from 'lucide-react';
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
  const [appName, setAppName] = useState(() => 
    localStorage.getItem('crm_app_name') || 'CRM Enterprise'
  );
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(appName);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setAppName(tempName.trim());
      localStorage.setItem('crm_app_name', tempName.trim());
    }
    setIsEditing(false);
  };

  return (
    <header className="h-16 border-b border-[#1E2230] bg-[#0D0F14]/90 backdrop-blur px-4 md:px-6 flex items-center justify-between flex-shrink-0 z-30">
      {/* Left: App Title */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="hidden xl:flex items-center gap-2">
          {isEditing ? (
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                className="bg-[#141722] border border-[#FF6B00] rounded px-2 py-1 text-xs font-bold text-white font-mono focus:outline-none"
                autoFocus
              />
              <button
                onClick={handleSaveName}
                className="p-1 bg-[#FF6B00] text-black rounded"
              >
                <Check className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 group">
              <h1 className="text-xs font-bold text-white tracking-widest uppercase font-mono">
                {appName}
              </h1>
              <button
                onClick={() => {
                  setTempName(appName);
                  setIsEditing(true);
                }}
                className="p-1 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-[#FF6B00] transition-all"
              >
                <Edit className="w-3 h-3" />
              </button>
            </div>
          )}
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

      {/* Right: Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Language Switcher */}
        <button
          onClick={() => onLanguageChange(language === 'pt-BR' ? 'en' : 'pt-BR')}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-[#1E2230] border border-[#1E2230] rounded-lg text-xs font-mono text-slate-300 transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span className="font-bold">{language === 'pt-BR' ? 'PT' : 'EN'}</span>
        </button>

        {/* New Deal Button */}
        <button
          onClick={onOpenNewDealModal}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF6B00] hover:bg-[#E05E00] text-black font-bold text-xs rounded-lg shadow-lg shadow-[#FF6B00]/20 transition-all cursor-pointer font-mono uppercase"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span className="hidden sm:inline">+ Deal</span>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141722] hover:bg-red-500/20 border border-[#1E2230] hover:border-red-500/40 rounded-lg text-xs font-mono text-slate-300 hover:text-red-400 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>

        {/* User */}
        <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-[#1E2230]">
          <div className="w-8 h-8 rounded-full bg-[#1E2230] border border-[#FF6B00]/40 flex items-center justify-center text-slate-200">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};
