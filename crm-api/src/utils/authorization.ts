import { ROLE_LEVEL, RoleName } from "../constants/roles";

type Viewer = {
  id: number | string;
  workspaceId?: string | null;
  role: RoleName;
};

type TargetUser = {
  id: number | string;
  workspaceId?: string | null;
  role: RoleName;
};

type Lead = {
  workspaceId?: string | null;
  ownerId?: number | string | null;
};

const toRole = (role: string): RoleName | null => {
  return role in ROLE_LEVEL ? (role as RoleName) : null;
};

const sameWorkspace = (viewer: Viewer, targetWorkspaceId?: string | null) => {
  if (!viewer.workspaceId || !targetWorkspaceId) return false;
  return String(viewer.workspaceId) === String(targetWorkspaceId);
};

export const canViewUser = (viewer: Viewer, target: TargetUser): boolean => {
  if (!sameWorkspace(viewer, target.workspaceId)) return false;
  if (String(viewer.id) === String(target.id)) return true;

  const viewerRole = toRole(viewer.role);
  const targetRole = toRole(target.role);
  if (!viewerRole || !targetRole) return false;

  return ROLE_LEVEL[viewerRole] > ROLE_LEVEL[targetRole];
};

export const canManageUser = (viewer: Viewer, target: TargetUser): boolean => {
  if (!sameWorkspace(viewer, target.workspaceId)) return false;
  if (String(viewer.id) === String(target.id)) return false;

  const viewerRole = toRole(viewer.role);
  const targetRole = toRole(target.role);
  if (!viewerRole || !targetRole) return false;

  return ROLE_LEVEL[viewerRole] > ROLE_LEVEL[targetRole];
};

export const canViewLead = (viewer: Viewer, lead: Lead): boolean => {
  if (!sameWorkspace(viewer, lead.workspaceId)) return false;
  if (viewer.role === "owner" || viewer.role === "admin") return true;
  if (lead.ownerId !== null && lead.ownerId !== undefined && String(lead.ownerId) === String(viewer.id)) return true;
  if (viewer.role === "sales_manager" || viewer.role === "team_lead") return true;
  return false;
};
