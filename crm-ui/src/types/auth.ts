import type { RoleName, User } from "./user";
import type { Workspace, WorkspaceMember } from "./workspace";

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupWithWorkspaceInput {
  name: string;
  email: string;
  password: string;
  workspaceName: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  workspaceId: string | null;
  role: RoleName;
  workspaceRole: RoleName | null;
}

export interface AuthMessageResponse {
  message: string;
}

export interface SignupWithWorkspaceResponse {
  message: string;
  data: {
    user: User;
    workspace: Workspace;
    membership: WorkspaceMember;
  };
}
