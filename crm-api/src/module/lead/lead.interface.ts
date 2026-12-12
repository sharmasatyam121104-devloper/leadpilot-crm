export interface LeadRecord {
  id: number;
  customer_id: number;
  interest: string | null;
  budget: string | null;
  source: string;
  type: string;
  status: string;
  notes: string | null;
  assigned_to: number | null;
  assigned_at: Date | null;
  assigned_by: number | null;
  created_at: Date;
  created_by: number;
}

export interface CreateLeadInput {
  name: string;
  phone: string;
  email?: string | null;
  company?: string | null;
  address?: string | null;
  interest?: string | null;
  budget?: string | null;
  source?: string | null;
  type?: string | null;
  notes?: string | null;
  created_by: number;
}

export interface AssignLeadInput {
  leadId: number;
  assigned_to: number;
  assigned_by: number;
}
