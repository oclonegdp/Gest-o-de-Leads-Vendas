import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

export type Database = {
  public: {
    Tables: {
      crm_clients: {
        Row: {
          id: string;
          name: string;
          company: string;
          email: string;
          phone: string;
          tier: 'Enterprise' | 'Mid-Market' | 'SMB';
          status: 'ativo' | 'em_negociacao' | 'lead' | 'inativo';
          leadScore: number;
          mrr: number;
          createdAt: string;
          lastContactDate: string;
          industry: string;
          notesCount: number;
          avatarUrl: string | null;
          assignedAgent: string;
        };
        Insert: Omit<Database['public']['Tables']['crm_clients']['Row'], 'id' | 'createdAt' | 'notesCount'>;
        Update: Partial<Database['public']['Tables']['crm_clients']['Row']>;
      };
      crm_deals: {
        Row: {
          id: string;
          title: string;
          clientId: string;
          clientName: string;
          company: string;
          value: number;
          stage: 'lead_novo' | 'qualificacao' | 'proposta' | 'negociacao' | 'fechado_ganho' | 'fechado_perdido';
          probability: number;
          expectedCloseDate: string;
          leadScore: number;
          assignedTo: string;
          priority: 'Alta' | 'Média' | 'Baixa';
          tags: string[];
          updatedAt: string;
          summary: string;
        };
        Insert: Omit<Database['public']['Tables']['crm_deals']['Row'], 'id' | 'updatedAt'>;
        Update: Partial<Database['public']['Tables']['crm_deals']['Row']>;
      };
      crm_audit_logs: {
        Row: {
          id: string;
          timestamp: string;
          type: string;
          description: string;
          author: string;
          dealTitle: string | null;
          clientName: string | null;
          metadata: Record<string, unknown> | null;
        };
        Insert: Omit<Database['public']['Tables']['crm_audit_logs']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['crm_audit_logs']['Row']>;
      };
      crm_client_notes: {
        Row: {
          id: string;
          clientId: string;
          author: string;
          content: string;
          timestamp: string;
        };
        Insert: Omit<Database['public']['Tables']['crm_client_notes']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['crm_client_notes']['Row']>;
      };
    };
  };
};
