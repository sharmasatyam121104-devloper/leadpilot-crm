export interface Workspace {
  id: string;
  name: string;
  owner_id: number | null;
  admin_assign: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreateWorkspaceInput {
  name: string;
}

export interface UpdateWorkspaceInput {
  name: string;
}