export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: number;
  role: 'owner' | 'admin' | 'member';
  created_at: Date;
}
