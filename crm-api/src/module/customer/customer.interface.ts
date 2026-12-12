export interface CustomerRecord {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  address: string | null;
  created_at: Date;
  created_by: number | null;
  updated_at: Date;
}

export interface CreateCustomerInput {
  name: string;
  phone: string;
  email?: string | null;
  company?: string | null;
  address?: string | null;
  created_by?: number | null;
}
