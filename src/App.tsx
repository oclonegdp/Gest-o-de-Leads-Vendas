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
  ActivityLog, 
  DealStage, 
  ActivityType 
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

  // Supabase data hook
  const {
    clients,
    deals,
    activities,
    loading,
    error,
    refreshData,
    addClient,
    updateClient,
    addDeal,
    updateDeal,
    addNote,
    addActivity,
  } = useCrmData();

  // Modals & Drawers State
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedAiDeal, setSelectedAiDeal] = useState<Deal | null>(null);
  const [isNewDealModalOpen, setIsNewDealModalOpen] = useState<boolean>(false);
  const [isNewClientModalOpen, setIsNewClientModalOpen] = useState<boolean>(false);

  // Calculated totals
  const activeDeals = deals.filter(d => d.stage !== 'fechado_perdido');
  const totalPipelineValue = activeDeals.reduce((sum, d) => sum + d.value, 0);

  // Helper to add audit log
  const logActivity = async (description: string, type: ActivityType, clientName?: string, dealTitle?: string) => {
    await addActivity({
      timestamp: new Date().toISOString(),
      type,
      description,
      author: 'Carlos Mendez (AE)',
      client_name: clientName,
      deal_title: dealTitle,
    });
  };

  // Move deal stage in Kanban
  const handleMoveStage = async (dealId: string, newStage: DealStage) => {
    let probabilityMap: Record<DealStage, number> = {
      lead_novo: 25,
      qualificacao: 45,
      proposta: 70,
      negociacao: 85,
      fechado_ganho: 100,
      fechado_perdido: 0,
    };

    const deal = deals.find(d => d.id === dealId);
    if (deal) {
      await updateDeal(dealId, {
        stage: newStage,
        probability: probabilityMap[newStage],
      });

      await logActivity(
        `Avançou o estágio do negócio para "${newStage}" (${probabilityMap[newStage]}% prob.)`,
        'deal_moved',
        deal.company,
        deal.title
      );
    }
  };

  // Add Note to Client Profile
  const handleAddNote = async (clientId: string, noteContent: string) => {
    const note = await addNote(clientId, noteContent, 'Carlos Mendez');
    if (note) {
      const client = clients.find(c => c.id === clientId);
      if (client) {
        await logActivity(
          `Nota registrada: "${noteContent.slice(0, 40)}..."`,
          'note_added',
          client.company
        );
      }
    }
  };

  // Save new deal
  const handleSaveNewDeal = async (newDealData: Omit<Deal, 'id' | 'updated_at'>) => {
    const newDeal = await addDeal(newDealData);
    if (newDeal) {
      await logActivity(
        `Nova oportunidade criada: "${newDeal.title}" (R$ ${newDeal.value.toLocaleString('pt-BR')})`,
        'deal_created',
        newDeal.company,
        newDeal.title
      );
    }
  };

  // Save new client
  const handleSaveNewClient = async (newClientData: Omit<Client, 'id' | 'created_at' | 'notes_count' | 'notes'>) => {
    const newClient = await addClient(newClientData);
    if (newClient) {
      await logActivity(
        `Novo cliente cadastrado no CRM: "${newClient.company}"`,
        'client_created',
        newClient.company
      );
    }
  };

  // Trigger Ask AI for specific deal
  const handleAskAiAboutDeal = (deal: Deal) => {
    setSelectedAiDeal(deal);
    setActiveTab('ai');
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#090A0F] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Carregando dados do CRM...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-[#090A0F] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-white mb-2">Erro ao carregar dados</h2>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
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
            activities={activities}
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
            onAddNote={handleAddNote}
            onOpenNewClientModal={() => setIsNewClientModalOpen(true)}
            language={language}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            activities={activities}
            onSimulateActivity={(desc, type) => logActivity(desc, type, 'Simulação de Teste')}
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

      {/* Modals */}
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
