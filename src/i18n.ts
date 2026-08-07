import { Language } from './types';

export const translations = {
  'pt-BR': {
    appName: 'CRM ENTERPRISE',
    versionTag: 'v2.6 SECURE',
    subtitle: 'Gestão Cyber-Industrial de Leads & Pipeline',
    searchPlaceholder: 'Buscar clientes, negócios, tags, e-mails...',
    newLeadButton: '+ Novo Lead',
    newDealButton: '+ Nova Oportunidade',
    newClientButton: '+ Novo Cliente',
    
    // Nav Tabs
    tabs: {
      dashboard: 'Dashboard',
      kanban: 'Kanban',
      clients: 'Clientes / Leads',
      history: 'Histórico & Logs',
      ai: 'IA Copilot',
      schema: 'Schema & Infra',
    },

    // Dashboard View
    dashboard: {
      title: 'Painel de Controle Cyber-Industrial',
      subtitle: 'Métricas em tempo real, fluxo de receita e saúde do pipeline enterprise',
      mrrTitle: 'MRR Total (Receita Mensal)',
      pipelineValueTitle: 'Valor do Pipeline',
      winRateTitle: 'Taxa de Conversão',
      activeDealsTitle: 'Negócios Ativos',
      avgResponseTitle: 'Tempo Médio de Resposta',
      revenueTrendTitle: 'Projeção de Receita & Fechamento',
      stageBreakdownTitle: 'Distribuição do Pipeline por Estágio',
      priorityLeadsTitle: 'Leads de Alta Prioridade (Score 80+)',
      recentActivitiesTitle: 'Audit Stream / Atividades Recentes',
      viewKanban: 'Ver no Kanban',
      viewClient: 'Ver Perfil',
      scoreLabel: 'Lead Score',
    },

    // Kanban View
    kanban: {
      title: 'Pipeline de Vendas Enterprise',
      subtitle: 'Visão Kanban interativa com movimentação de negócios e probabilidade',
      totalPipeline: 'Pipeline Total',
      filterPriority: 'Todas Prioridades',
      highPriority: 'Alta Prioridade',
      mediumPriority: 'Média Prioridade',
      lowPriority: 'Baixa Prioridade',
      searchDeals: 'Filtrar negócios por nome ou empresa...',
      stages: {
        lead_novo: 'Lead Novo',
        qualificacao: 'Qualificação',
        proposta: 'Proposta Enviada',
        negociacao: 'Negociação',
        fechado_ganho: 'Fechado (Ganho)',
        fechado_perdido: 'Fechado (Perdido)',
      },
      moveNext: 'Avançar Estágio',
      movePrev: 'Voltar Estágio',
      probability: 'Probabilidade',
      expectedClose: 'Previsão',
      askAi: 'Analisar com IA',
    },

    // Clients View
    clients: {
      title: 'Diretório de Clientes & Leads',
      subtitle: 'Gestão completa de contas enterprise, histórico de interações e pontuação',
      searchClients: 'Buscar cliente por nome, empresa ou e-mail...',
      allTiers: 'Todos os Tiers',
      allStatuses: 'Todos os Status',
      viewTable: 'Tabela',
      viewCards: 'Cards',
      colName: 'Cliente / Empresa',
      colTier: 'Tier',
      colStatus: 'Status',
      colScore: 'Score',
      colMrr: 'MRR Est.',
      colContact: 'Contato',
      colLastContact: 'Último Contato',
      colActions: 'Ações',
      detailsDrawerTitle: 'Perfil Detalhado do Cliente',
      notesHistory: 'Histórico de Notas & Timeline',
      addNote: 'Adicionar Nota',
      notePlaceholder: 'Digite observações ou ata de reunião sobre esta conta...',
      saveNote: 'Salvar Nota',
      contactActionEmail: 'Enviar E-mail',
      contactActionCall: 'Registrar Chamada',
    },

    // History View
    history: {
      title: 'Audit Logs & Histórico do Sistema',
      subtitle: 'Rastreabilidade completa de todas as ações, movimentações de deals e interações',
      searchLogs: 'Buscar no log de auditoria...',
      filterType: 'Todos os Eventos',
      exportJson: 'Exportar JSON',
      exportCsv: 'Exportar CSV',
      simulateEvent: '+ Simular Ação no CRM',
      timestamp: 'Data / Hora',
      author: 'Agente / Usuário',
      type: 'Tipo de Evento',
      description: 'Descrição Detalhada',
    },

    // AI Copilot View
    ai: {
      title: 'Gemini AI Assistant - Vendas & Inteligência',
      subtitle: 'Assistente inteligente para análise de fechamento, redação de e-mails e inteligência comercial',
      selectDeal: 'Selecione uma Oportunidade para Análise:',
      quickActions: 'Ações Rápidas de IA',
      actionAnalyze: '⚡ Estratégia de Fechamento',
      actionDraftEmail: '✉️ Gerar E-mail de Follow-up',
      actionExplainScore: '🎯 Explicar Lead Score',
      customPromptPlaceholder: 'Faça uma pergunta sobre seu pipeline ou peça um pitch de vendas...',
      sendPrompt: 'Processar com Gemini',
      geminiResponseTitle: 'Análise Recomendada por IA (Gemini 3.6 Flash)',
      thinkingText: 'Analisando dados do CRM com o Gemini API...',
      presets: [
        'Como posso acelerar o fechamento do negócio com a TechCorp Solutions?',
        'Escreva um e-mail de reengajamento profissional para a Logix Global.',
        'Quais são os principais fatores que influenciam o Lead Score da Banco Cyber?',
        'Gere um script de qualificação por telefone para a empresa Apex Bio.',
      ],
    },

    // Schema View
    schema: {
      title: 'Arquitetura de Dados & Schema Cyber-Industrial',
      subtitle: 'Inspeção técnica das entidades do banco de dados, chaves primárias, contagens e regras de segurança',
      totalTables: 'Tabelas no Schema',
      totalRecords: 'Registros Ativos',
      securityStatus: 'Segurança RLS Ativa',
      tableDetails: 'Detalhes da Entidade',
      fieldsHeader: 'Campos & Tipos de Dados',
      securityRuleTitle: 'Regra de Segurança de Dados (Firestore/RLS)',
    },

    // Modals
    modals: {
      newDealTitle: 'Criar Nova Oportunidade de Vendas',
      newClientTitle: 'Cadastrar Novo Cliente / Lead Enterprise',
      titleLabel: 'Título da Oportunidade',
      clientLabel: 'Cliente / Empresa',
      valueLabel: 'Valor Estimado (R$ / USD)',
      stageLabel: 'Estágio Inicial',
      priorityLabel: 'Nível de Prioridade',
      probabilityLabel: 'Probabilidade de Fechamento (%)',
      tagsLabel: 'Tags (separadas por vírgula)',
      cancel: 'Cancelar',
      save: 'Salvar Registro',
    },

    // General Labels
    status: {
      ativo: 'Ativo',
      em_negociacao: 'Em Negociação',
      lead: 'Lead Prospecção',
      inativo: 'Inativo',
    },
    tier: {
      Enterprise: 'Enterprise',
      'Mid-Market': 'Mid-Market',
      SMB: 'SMB',
    },
  },

  'en': {
    appName: 'CRM ENTERPRISE',
    versionTag: 'v2.6 SECURE',
    subtitle: 'Cyber-Industrial Lead & Pipeline Management',
    searchPlaceholder: 'Search clients, deals, tags, emails...',
    newLeadButton: '+ New Lead',
    newDealButton: '+ New Opportunity',
    newClientButton: '+ New Client',

    // Nav Tabs
    tabs: {
      dashboard: 'Dashboard',
      kanban: 'Kanban',
      clients: 'Clients / Leads',
      history: 'History & Logs',
      ai: 'AI Copilot',
      schema: 'Schema & Infra',
    },

    // Dashboard View
    dashboard: {
      title: 'Cyber-Industrial Control Panel',
      subtitle: 'Real-time metrics, revenue forecast, and enterprise pipeline health',
      mrrTitle: 'Total MRR (Monthly Revenue)',
      pipelineValueTitle: 'Pipeline Total Value',
      winRateTitle: 'Conversion Win Rate',
      activeDealsTitle: 'Active Deals',
      avgResponseTitle: 'Avg Response Time',
      revenueTrendTitle: 'Revenue Forecast & Deals Closed',
      stageBreakdownTitle: 'Pipeline Distribution by Stage',
      priorityLeadsTitle: 'High Priority Leads (Score 80+)',
      recentActivitiesTitle: 'Audit Stream / Recent Activities',
      viewKanban: 'View in Kanban',
      viewClient: 'View Profile',
      scoreLabel: 'Lead Score',
    },

    // Kanban View
    kanban: {
      title: 'Enterprise Sales Pipeline',
      subtitle: 'Interactive Kanban board with deal progression and win probabilities',
      totalPipeline: 'Total Pipeline',
      filterPriority: 'All Priorities',
      highPriority: 'High Priority',
      mediumPriority: 'Medium Priority',
      lowPriority: 'Low Priority',
      searchDeals: 'Filter deals by title or company...',
      stages: {
        lead_novo: 'New Lead',
        qualificacao: 'Qualification',
        proposta: 'Proposal Sent',
        negociacao: 'Negotiation',
        fechado_ganho: 'Closed (Won)',
        fechado_perdido: 'Closed (Lost)',
      },
      moveNext: 'Advance Stage',
      movePrev: 'Previous Stage',
      probability: 'Probability',
      expectedClose: 'Target Date',
      askAi: 'Analyze with AI',
    },

    // Clients View
    clients: {
      title: 'Client & Lead Directory',
      subtitle: 'Full enterprise account management, interaction logs, and scoring',
      searchClients: 'Search client by name, company, or email...',
      allTiers: 'All Tiers',
      allStatuses: 'All Statuses',
      viewTable: 'Table',
      viewCards: 'Cards',
      colName: 'Client / Company',
      colTier: 'Tier',
      colStatus: 'Status',
      colScore: 'Score',
      colMrr: 'Est. MRR',
      colContact: 'Contact',
      colLastContact: 'Last Contact',
      colActions: 'Actions',
      detailsDrawerTitle: 'Detailed Client Profile',
      notesHistory: 'Notes History & Timeline',
      addNote: 'Add Note',
      notePlaceholder: 'Type observations or meeting notes about this account...',
      saveNote: 'Save Note',
      contactActionEmail: 'Send Email',
      contactActionCall: 'Log Phone Call',
    },

    // History View
    history: {
      title: 'Audit Logs & System History',
      subtitle: 'Complete auditability of all actions, deal movements, and interactions',
      searchLogs: 'Search in audit log...',
      filterType: 'All Event Types',
      exportJson: 'Export JSON',
      exportCsv: 'Export CSV',
      simulateEvent: '+ Simulate CRM Event',
      timestamp: 'Timestamp',
      author: 'Agent / User',
      type: 'Event Type',
      description: 'Detailed Description',
    },

    // AI Copilot View
    ai: {
      title: 'Gemini AI Assistant - Sales Intelligence',
      subtitle: 'Intelligent assistant for deal closing, email drafting, and sales strategy',
      selectDeal: 'Select a Deal to Analyze:',
      quickActions: 'AI Quick Actions',
      actionAnalyze: '⚡ Closing Strategy',
      actionDraftEmail: '✉️ Draft Follow-up Email',
      actionExplainScore: '🎯 Explain Lead Score',
      customPromptPlaceholder: 'Ask a question about your pipeline or request a sales pitch...',
      sendPrompt: 'Process with Gemini',
      geminiResponseTitle: 'AI Recommendation (Gemini 3.6 Flash)',
      thinkingText: 'Analyzing CRM data with Gemini API...',
      presets: [
        'How can I accelerate closing the deal with TechCorp Solutions?',
        'Write a professional re-engagement email for Logix Global.',
        'What are the key factors driving Banco Cyber\'s high Lead Score?',
        'Generate a phone qualification script for Apex Bio.',
      ],
    },

    // Schema View
    schema: {
      title: 'Data Architecture & Cyber-Industrial Schema',
      subtitle: 'Technical inspection of database entities, primary keys, row counts, and security rules',
      totalTables: 'Tables in Schema',
      totalRecords: 'Active Records',
      securityStatus: 'RLS Security Active',
      tableDetails: 'Entity Details',
      fieldsHeader: 'Fields & Data Types',
      securityRuleTitle: 'Data Security Rule (Firestore/RLS)',
    },

    // Modals
    modals: {
      newDealTitle: 'Create New Sales Opportunity',
      newClientTitle: 'Register New Enterprise Client / Lead',
      titleLabel: 'Opportunity Title',
      clientLabel: 'Client / Company',
      valueLabel: 'Estimated Value ($)',
      stageLabel: 'Initial Stage',
      priorityLabel: 'Priority Level',
      probabilityLabel: 'Close Probability (%)',
      tagsLabel: 'Tags (comma separated)',
      cancel: 'Cancel',
      save: 'Save Entry',
    },

    // General Labels
    status: {
      ativo: 'Active',
      em_negociacao: 'In Negotiation',
      lead: 'Prospect Lead',
      inativo: 'Inactive',
    },
    tier: {
      Enterprise: 'Enterprise',
      'Mid-Market': 'Mid-Market',
      SMB: 'SMB',
    },
  },
};

export function getTranslation(lang: Language) {
  return translations[lang] || translations['pt-BR'];
}
