import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Client, Deal, ActivityLog, ClientNote } from '../types';

interface UseCrmDataReturn {
  clients: Client[];
  deals: Deal[];
  activities: ActivityLog[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  addClient: (client: Omit<Client, 'id' | 'createdAt' | 'notesCount' | 'notes'>) => Promise<Client | null>;
  updateClient: (id: string, updates: Partial<Client>) => Promise<boolean>;
  addDeal: (deal: Omit<Deal, 'id' | 'updatedAt'>) => Promise<Deal | null>;
  updateDeal: (id: string, updates: Partial<Deal>) => Promise<boolean>;
  addNote: (clientId: string, content: string, author: string) => Promise<ClientNote | null>;
  addActivity: (activity: Omit<ActivityLog, 'id'>) => Promise<boolean>;
}

export function useCrmData(): UseCrmDataReturn {
  const [clients, setClients] = useState<Client[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = async () => {
    const { data, error } = await supabase
      .from('crm_clients')
      .select('*')
      .order('createdAt', { ascending: false });

    if (error) throw error;
    return data || [];
  };

  const fetchDeals = async () => {
    const { data, error } = await supabase
      .from('crm_deals')
      .select('*')
      .order('updatedAt', { ascending: false });

    if (error) throw error;
    return data || [];
  };

  const fetchActivities = async () => {
    const { data, error } = await supabase
      .from('crm_audit_logs')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(50);

    if (error) throw error;
    return data || [];
  };

  const refreshData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [clientsData, dealsData, activitiesData] = await Promise.all([
        fetchClients(),
        fetchDeals(),
        fetchActivities(),
      ]);

      setClients(clientsData);
      setDeals(dealsData);
      setActivities(activitiesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const addClient = async (clientData: Omit<Client, 'id' | 'createdAt' | 'notesCount' | 'notes'>): Promise<Client | null> => {
    try {
      const { data, error } = await supabase
        .from('crm_clients')
        .insert({
          ...clientData,
          notesCount: 0,
        })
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

  const updateClient = async (id: string, updates: Partial<Client>): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('crm_clients')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      setClients(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update client');
      return false;
    }
  };

  const addDeal = async (dealData: Omit<Deal, 'id' | 'updatedAt'>): Promise<Deal | null> => {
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
        .update({ ...updates, updatedAt: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      setDeals(prev => prev.map(d => d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update deal');
      return false;
    }
  };

  const addNote = async (clientId: string, content: string, author: string): Promise<ClientNote | null> => {
    try {
      const { data, error } = await supabase
        .from('crm_client_notes')
        .insert({
          clientId,
          author,
          content,
          timestamp: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;
      
      // Update local state
      setClients(prev => prev.map(c => {
        if (c.id === clientId) {
          return {
            ...c,
            notesCount: c.notesCount + 1,
            notes: [data, ...(c.notes || [])],
          };
        }
        return c;
      }));

      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add note');
      return null;
    }
  };

  const addActivity = async (activityData: Omit<ActivityLog, 'id'>): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('crm_audit_logs')
        .insert(activityData);

      if (error) throw error;
      
      setActivities(prev => [{ ...activityData, id: `act-${Date.now()}` }, ...prev]);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add activity');
      return false;
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return {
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
  };
}
