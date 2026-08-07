export type TabType = 'dashboard' | 'kanban' | 'clients' | 'history' | 'ai' | 'schema';

export type Language = 'pt-BR' | 'en';

export type ClientTier = 'Enterprise' | 'Mid-Market' | 'SMB';
export type ClientStatus = 'ativo' | 'em_negociacao' | 'lead' | 'inativo';

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  tier: ClientTier;
  status: ClientStatus;
  lead_score: number;
  mrr: number;
  created_at: string;
  last_contact_date: string;
  industry: string;
  notes_count: number;
  avatar_url?: string;
  assigned_agent: string;
  notes?: ClientNote[];
}

export interface ClientNote {
  id: string;
  author: string;
  timestamp: string;
  content: string;
}

export type DealStage = 
  | 'lead_novo' 
  | 'qualificacao' 
  | 'proposta' 
  | 'negociacao' 
  | 'fechado_ganho' 
  | 'fechado_perdido';

export type PriorityLevel = 'Alta' | 'Media' | 'Baixa';

export interface Deal {
  id: string;
  title: string;
  client_id: string;
  client_name: string;
  company: string;
  value: number;
  stage: DealStage;
  probability: number;
  expected_close_date: string;
  lead_score: number;
  assigned_to: string;
  priority: PriorityLevel;
  tags: string[];
  updated_at: string;
  summary: string;
}

export type ActivityType = 
  | 'deal_moved' 
  | 'note_added' 
  | 'call_logged' 
  | 'email_sent' 
  | 'deal_created' 
  | 'client_created';

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: string;
  description: string;
  author: string;
  deal_title?: string;
  client_name?: string;
  metadata?: Record<string, any>;
}

export interface SchemaField {
  name: string;
  type: string;
  isPrimary?: boolean;
  isForeign?: boolean;
  description: string;
}

export interface SchemaEntity {
  id: string;
  name: string;
  tableName: string;
  description: string;
  rowCount: number;
  securityRule: string;
  fields: SchemaField[];
}

export interface AiCopilotRequest {
  action: 'analyze_deal' | 'draft_email' | 'score_explanation' | 'general_chat' | 'close_strategy';
  dealId?: string;
  clientId?: string;
  prompt?: string;
  language: Language;
}

export interface AiCopilotResponse {
  result: string;
  suggestions?: string[];
  confidenceScore?: number;
}
