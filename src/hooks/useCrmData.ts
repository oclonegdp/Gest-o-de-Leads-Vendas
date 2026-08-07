import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Client, Deal } from '../types';

interface UseCrmDataReturn {
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  deals: Deal[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  addClient: (client: Omit<Client, 'id' | 'created_at' | 'updated_at'>) => Promise<Client | null>;
  addDeal: (deal: Omit<Deal, 'id' | 'created_at' | 'updated_at'>) => Promise<Deal | null>;
  updateDeal: (id: string, updates: Partial<Deal>) => Promise<boolean>;
}

export function useCrmData(): UseCrmDataReturn {
  const [clients, setClients] = useState<Client[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = async () => {
    const { data, error } = await supabase
      .from('crm_clients')
      .select('*');

    if (error) throw error;
    return data || [];
  };

  const fetchDeals = async () => {
    const { data, error } = await supabase
      .from('crm_deals')
      .select('*');

    if (error) throw error;
    return data || [];
  };

  const refreshData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [clientsData, dealsData] = await Promise.all([
        fetchClients(),
        fetchDeals(),
      ]);

      setClients(clientsData);
      setDeals(dealsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const addClient = async (clientData: Omit<Client, 'id' | 'created_at' | 'updated_at'>): Promise<Client | null> => {
    try {
      const { data, error } = await supabase
        .from('crm_clients')
        .insert(clientData)
        .select()
        .single();

      if (error) throw error;
      
      setClients(prev => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add client');
      return null;
    }
  };

  const addDeal = async (dealData: Omit<Deal, 'id' | 'created_at' | 'updated_at'>): Promise<Deal | null> => {
    try {
      const { data, error } = await supabase
        .from('crm_deals')
        .insert(dealData)
        .select()
        .single();

      if (error) throw error;
      
      setDeals(prev => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add deal');
      return null;
    }
  };

  const updateDeal = async (id: string, updates: Partial<Deal>): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('crm_deals')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      setDeals(prev => prev.map(d => d.id === id ? { ...d, ...updates, updated_at: new Date().toISOString() } : d));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update deal');
      return false;
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return {
    clients,
    setClients,
    deals,
    loading,
    error,
    refreshData,
    addClient,
    addDeal,
    updateDeal,
  };
}
