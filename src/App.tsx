/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TabType, 
  Language, 
  Client, 
  Deal, 
  DealStage
} from './types';
import { useCrmData } from './hooks/useCrmData';
import { AppShell } from './components/AppShell';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { KanbanView } from './components/KanbanView';
import { ClientsView } from './components/ClientsView';
import { HistoryView } from './components/HistoryView';
import { AiCopilotView } from './components/AiCopilotView';
import { SchemaView } from './components/SchemaView';
import { NewDealModal } from './components/NewDealModal';
import { NewClientModal } from './components/NewClientModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [language, setLanguage] = useState<Language>('pt-BR');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const {
    clients,
    deals,
    loading,
    error,
    refreshData,
    addClient,
    addDeal,
    updateDeal,
  } = useCrmData();

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedAiDeal, setSelectedAiDeal] = useState<Deal | null>(null);
  const [isNewDealModalOpen, setIsNewDealModalOpen] = useState<boolean>(false);
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState<boolean>(false);

  const activeDeals = deals.filter(d => d.stage !== 'fechado_perdido');
  const totalPipelineValue = activeDeals.reduce((sum, d) => sum + d.value, 0);

  const handleMoveStage = async (dealId: string, newStage: DealStage) => {
    let probabilityMap: Record<DealStage, number> = {
      lead_novo: 25,
      novo_lead: 25,
      qualificacao: 45,
      proposta: 70,
      negociacao: 85,
      fechado_ganho: 100,
      fechado_perdido: 0,
    };

    await updateDeal(dealId, {
      stage: newStage,
      probability: probabilityMap[newStage] || 50,
    });
  };

  const handleSaveNewDeal = async (newDealData: Omit<Deal, 'id' | 'created_at' | 'updated_at'>) => {
    await addDeal(newDealData);
  };

  const handleSaveNewClient = async (newClientData: Omit<Client, 'id' | 'created_at' | 'updated_at'>) => {
    await addClient(newClientData);
  };

  const handleAskAiAboutDeal = (deal: Deal) => {
    setSelectedAiDeal(deal);
    setActiveTab('ai');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090A0F] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#090A0F] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white mb-2">Erro</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      language={language}
      activeDealsCount={activeDeals.length}
      totalPipelineValue={totalPipelineValue}
    >
      <Header
        language={language}
        onLanguageChange={setLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenNewLeadModal={() => setIsNewClientModalOpen(true)}
        onOpenNewDealModal={() => setIsNewDealModalOpen(true)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#090A0F]">
        {activeTab === 'dashboard' && (
          <DashboardView
            clients={clients}
            deals={deals}
            activities={[]}
            language={language}
            onTabChange={setActiveTab}
            onSelectClient={(c) => {
              setSelectedClient(c);
              setActiveTab('clients');
            }}
          />
        )}

        {activeTab === 'kanban' && (
          <KanbanView
            deals={deals}
            onMoveStage={handleMoveStage}
            onOpenNewDealModal={() => setIsNewDealModalOpen(true)}
            onAskAiAboutDeal={handleAskAiAboutDeal}
            language={language}
          />
        )}

        {activeTab === 'clients' && (
          <ClientsView
            clients={clients}
            selectedClient={selectedClient}
            onSelectClient={setSelectedClient}
            onAddNote={() => {}}
            onOpenNewClientModal={() => setIsNewClientModalOpen(true)}
            language={language}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            activities={[]}
            onSimulateActivity={() => {}}
            language={language}
          />
        )}

        {activeTab === 'ai' && (
          <AiCopilotView
            deals={deals}
            clients={clients}
            initialSelectedDeal={selectedAiDeal}
            language={language}
          />
        )}

        {activeTab === 'schema' && (
          <SchemaView language={language} />
        )}
      </div>

      <NewDealModal
        clients={clients}
        isOpen={isNewDealModalOpen}
        onClose={() => setIsNewDealModalOpen(false)}
        onSave={handleSaveNewDeal}
        language={language}
      />

      <NewClientModal
        isOpen={isNewClientModalOpen}
        onClose={() => setIsNewClientModalOpen(false)}
        onSave={handleSaveNewClient}
        language={language}
      />
    </AppShell>
  );
}
