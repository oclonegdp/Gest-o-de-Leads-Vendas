-- CRM Database Schema for Supabase
-- Run this migration in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clients table
CREATE TABLE IF NOT EXISTS crm_clients (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'cli-' || uuid_generate_v4()::text,
  name VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  tier VARCHAR(20) NOT NULL CHECK (tier IN ('Enterprise', 'Mid-Market', 'SMB')),
  status VARCHAR(20) NOT NULL CHECK (status IN ('ativo', 'em_negociacao', 'lead', 'inativo')),
  leadScore INTEGER NOT NULL DEFAULT 0 CHECK (leadScore >= 0 AND leadScore <= 100),
  mrr DECIMAL(12,2) NOT NULL DEFAULT 0,
  createdAt TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  lastContactDate DATE NOT NULL DEFAULT CURRENT_DATE,
  industry VARCHAR(255) NOT NULL,
  notesCount INTEGER NOT NULL DEFAULT 0,
  avatarUrl TEXT,
  assignedAgent VARCHAR(100) NOT NULL
);

-- Deals table
CREATE TABLE IF NOT EXISTS crm_deals (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'deal-' || uuid_generate_v4()::text,
  title VARCHAR(255) NOT NULL,
  clientId VARCHAR(64) NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  clientName VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  value DECIMAL(14,2) NOT NULL DEFAULT 0,
  stage VARCHAR(20) NOT NULL CHECK (stage IN ('lead_novo', 'qualificacao', 'proposta', 'negociacao', 'fechado_ganho', 'fechado_perdido')),
  probability INTEGER NOT NULL DEFAULT 0 CHECK (probability >= 0 AND probability <= 100),
  expectedCloseDate DATE NOT NULL,
  leadScore INTEGER NOT NULL DEFAULT 0 CHECK (leadScore >= 0 AND leadScore <= 100),
  assignedTo VARCHAR(100) NOT NULL,
  priority VARCHAR(10) NOT NULL CHECK (priority IN ('Alta', 'Média', 'Baixa')),
  tags TEXT[] DEFAULT '{}',
  updatedAt TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  summary TEXT NOT NULL
);

-- Audit logs table
CREATE TABLE IF NOT EXISTS crm_audit_logs (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'act-' || uuid_generate_v4()::text,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  type VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  author VARCHAR(100) NOT NULL,
  dealTitle VARCHAR(255),
  clientName VARCHAR(255),
  metadata JSONB
);

-- Client notes table
CREATE TABLE IF NOT EXISTS crm_client_notes (
  id VARCHAR(64) PRIMARY KEY DEFAULT 'n-' || uuid_generate_v4()::text,
  clientId VARCHAR(64) NOT NULL REFERENCES crm_clients(id) ON DELETE CASCADE,
  author VARCHAR(100) NOT NULL,
  content TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_crm_clients_company ON crm_clients(company);
CREATE INDEX IF NOT EXISTS idx_crm_clients_status ON crm_clients(status);
CREATE INDEX IF NOT EXISTS idx_crm_clients_tier ON crm_clients(tier);
CREATE INDEX IF NOT EXISTS idx_crm_deals_clientId ON crm_deals(clientId);
CREATE INDEX IF NOT EXISTS idx_crm_deals_stage ON crm_deals(stage);
CREATE INDEX IF NOT EXISTS idx_crm_deals_assignedTo ON crm_deals(assignedTo);
CREATE INDEX IF NOT EXISTS idx_crm_audit_logs_type ON crm_audit_logs(type);
CREATE INDEX IF NOT EXISTS idx_crm_audit_logs_timestamp ON crm_audit_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_crm_client_notes_clientId ON crm_client_notes(clientId);

-- Row Level Security (RLS) policies
ALTER TABLE crm_clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE crm_client_notes ENABLE ROW LEVEL SECURITY;

-- Public read access for authenticated users
CREATE POLICY "Authenticated users can read clients" ON crm_clients
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can read deals" ON crm_deals
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can read audit logs" ON crm_audit_logs
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can read client notes" ON crm_client_notes
  FOR SELECT USING (auth.role() = 'authenticated');

-- Write policies for authorized roles
CREATE POLICY "Admins and AEs can insert clients" ON crm_clients
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins and AEs can update clients" ON crm_clients
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Admins and AEs can insert deals" ON crm_deals
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins and AEs can update deals" ON crm_deals
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert audit logs" ON crm_audit_logs
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert client notes" ON crm_client_notes
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Note authors can update their notes" ON crm_client_notes
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Function to update notesCount when adding a note
CREATE OR REPLACE FUNCTION update_client_notes_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE crm_clients
  SET notesCount = notesCount + 1
  WHERE id = NEW.clientId;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update notesCount
CREATE TRIGGER trigger_update_notes_count
  AFTER INSERT ON crm_client_notes
  FOR EACH ROW
  EXECUTE FUNCTION update_client_notes_count();

-- Function to update updatedAt timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updatedAt = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for deals
CREATE TRIGGER trigger_update_deals_updated_at
  BEFORE UPDATE ON crm_deals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
