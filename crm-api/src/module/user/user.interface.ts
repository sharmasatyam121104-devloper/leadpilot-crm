export interface User {
  id: number;
  workspace_id: string | null;
  fullname: string;
  email: string;
  password: string;
  refresh_token: string | null;
  refresh_token_expires_at: Date | null;
  role: 'owner' | 'admin' | 'sales_manager' | 'team_lead' | 'sales_executive' | 'support';
  status: 'Active' | 'Inactive';
  created_by: number | null;
  updated_by: number | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateUserInput {
  workspace_id: string;
  fullname: string;
  email: string;
  password: string;
}

export interface CreateUserRecordInput {
  workspace_id?: string | null;
  fullname: string;
  email: string;
  password: string;
  role: 'owner' | 'admin' | 'sales_manager' | 'team_lead' | 'sales_executive' | 'support';
  created_by?: number | null;
}

export interface UpdateUserInput {
  fullname?: string;
  mobile?: string;
}

export interface UpdateUserStatusInput {
  status: 'Active' | 'Inactive';
}