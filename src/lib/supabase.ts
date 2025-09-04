import { createClient } from '@supabase/supabase-js';
import { Certificate, Lead } from '../types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper functions
export const saveCertificate = async (certificate: Certificate) => {
  const { data, error } = await supabase
    .from('certificates')
    .insert(certificate)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const updateCertificate = async (id: string, updates: Partial<Certificate>) => {
  const { data, error } = await supabase
    .from('certificates')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};

export const getCertificate = async (id: string) => {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('id', id)
    .single();
    
  if (error) throw error;
  return data;
};

export const createLead = async (lead: Lead) => {
  const { data, error } = await supabase
    .from('leads')
    .insert(lead)
    .select()
    .single();
    
  if (error) throw error;
  return data;
};