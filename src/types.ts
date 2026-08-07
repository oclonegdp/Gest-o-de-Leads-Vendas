export type TabType = 'dashboard' | 'kanban' | 'clients' | 'history' | 'ai' | 'schema';

export type Language = 'pt-BR' | 'en';

export type ClientTier = 'Enterprise' | 'Mid-Market' | 'SMB';
export type ClientStatus = 'ativo' | 'em_negociacao' | 'lead' | 'inativo' | 'ACTIVE';

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  tier: ClientTier;
  status: ClientStatus;
  mrr: number;
  created_at: string;
  updated_at: string;
}

export type DealStage = 
  | 'lead_novo' 
  | 'qualificacao' 
  | 'proposta' 
  | 'negociacao' 
  | 'fechado_ganho' 
  | 'fechado_perdido'
  | 'novo_lead';

export type PriorityLevel = 'Alta' | 'Media' | 'Baixa' | 'MEDIA';

export interface Deal {
  id: string;
  title: string;
  client_id: string;
  value: number;
  stage: DealStage;
  priority: PriorityLevel;
  probability: number;
  created_at: string;
  updated_at: string;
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
