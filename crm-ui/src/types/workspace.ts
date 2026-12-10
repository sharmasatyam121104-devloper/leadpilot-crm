import type { RoleName } from "./user";

export type WorkspaceMemberRole = RoleName;

export interface Workspace {
  id: string;
  name: string;
  owner_id: number | null;
  admin_assign: boolean;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: number;
  role: WorkspaceMemberRole;
  created_at: string;
}
