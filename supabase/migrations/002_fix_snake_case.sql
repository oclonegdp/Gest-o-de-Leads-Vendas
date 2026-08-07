-- Fix: Drop and recreate tables with snake_case columns

DROP TABLE IF EXISTS crm_client_notes CASCADE;
DROP TABLE IF EXISTS crm_audit_logs CASCADE;
DROP TABLE IF EXISTS crm_deals CASCADE;
DROP TABLE IF EXISTS crm_clients CASCADE;

-- Clients table
CREATE TABLE crm_clients (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'cli-' || uuid_generate_v4()::text,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  tier VARCHAR(20) NOT NULL CHECK (tier IN ('Enterprise', 'Mid-Market', 'SMB')),
  status VARCHAR(20) NOT NULL CHECK (status IN ('ativo', 'em_negociacao', 'lead', 'inativo')),
  lead_score INTEGER NOT NULL DEFAULT 0 CHECK (lead_score >= 0 AND lead_score <= 100),
  mrr DECIMAL(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  last_contact_date DATE NOT NULL DEFAULT CURRENT_DATE,
  industry VARCHAR(255) NOT NULL,
  notes_count INTEGER NOT NULL DEFAULT 0,
  avatar_url TEXT,
  assigned_agent VARCHAR(100) NOT NULL
);

-- Deals table
CREATE TABLE crm_deals (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'deal-' || uuid_generate_v4()::text,
  title VARCHAR(255) NOT NULL,
  client_id VARCHAR(64) NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  client_name VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  value DECIMAL(14,2) NOT NULL DEFAULT 0,
  stage VARCHAR(20) NOT NULL CHECK (stage IN ('lead_novo', 'qualificacao', 'proposta', 'negociacao', 'fechado_ganho', 'fechado_perdido')),
  probability INTEGER NOT NULL DEFAULT 0 CHECK (probability >= 0 AND probability <= 100),
  expected_close_date DATE NOT NULL,
  lead_score INTEGER NOT NULL DEFAULT 0 CHECK (lead_score >= 0 AND lead_score <= 100),
  assigned_to VARCHAR(100) NOT NULL,
  priority VARCHAR(10) NOT NULL CHECK (priority IN ('Alta', 'Media', 'Baixa')),
  tags TEXT[] DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  summary TEXT NOT NULL
);

-- Audit logs table
CREATE TABLE crm_audit_logs (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'act-' || uuid_generate_v4()::text,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  type VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  author VARCHAR(100) NOT NULL,
  deal_title VARCHAR(255),
  client_name VARCHAR(255),
  metadata JSONB
);

-- Client notes table
CREATE TABLE crm_client_notes (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'n-' || uuid_generate_v4()::text,
  client_id VARCHAR(64) NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  author VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_crm_clients_company ON crm_clients(company);
CREATE INDEX idx_crm_clients_status ON crm_clients(status);
CREATE INDEX idx_crm_deals_client_id ON crm_deals(client_id);
CREATE INDEX idx_crm_deals_stage ON crm_deals(stage);
CREATE INDEX idx_crm_audit_logs_type ON crm_audit_logs(type);
CREATE INDEX idx_crm_audit_logs_timestamp ON crm_audit_logs(timestamp);
CREATE INDEX idx_crm_client_notes_client_id ON crm_client_notes(client_id);

-- RLS
ALTER TABLE crm_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_client_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on crm_clients" ON crm_clients FOR ALL USING (true);
CREATE POLICY "Allow all on crm_deals" ON crm_deals FOR ALL USING (true);
CREATE POLICY "Allow all on crm_audit_logs" ON crm_audit_logs FOR ALL USING (true);
CREATE POLICY "Allow all on crm_client_notes" ON crm_client_notes FOR ALL USING (true);

-- Trigger function
CREATE OR REPLACE FUNCTION update_client_notes_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE crm_clients SET notes_count = notes_count + 1 WHERE id = NEW.client_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_notes_count
  AFTER INSERT ON crm_client_notes
  FOR EACH ROW
  EXECUTE FUNCTION update_client_notes_count();
