export type RoleName =
  | "owner"
  | "admin"
  | "sales_manager"
  | "team_lead"
  | "sales_executive"
  | "support";

export type UserStatus = "Active" | "Inactive";

export interface User {
  id: number;
  workspace_id: string | null;
  fullname: string;
  email: string;
  role: RoleName;
  status: UserStatus;
  created_by: number | null;
  updated_by: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateUserInput {
  fullname: string;
  email: string;
  password: string;
  role?: RoleName;
}

export interface UpdateUserInput {
  fullname?: string;
}

export interface UpdateUserStatusInput {
  status: UserStatus;
}
