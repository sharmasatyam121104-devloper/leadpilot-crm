ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
UPDATE users SET role = 'owner' WHERE role = 'Owner';
UPDATE users SET role = 'admin' WHERE role = 'Admin';
UPDATE users SET role = 'sales_executive' WHERE role = 'Sales Executive';
ALTER TABLE users
  ADD CONSTRAINT users_role_check
  CHECK (role IN ('owner', 'admin', 'sales_manager', 'team_lead', 'sales_executive', 'support'));
ALTER TABLE users ALTER COLUMN role SET DEFAULT 'sales_executive';

ALTER TABLE workspace_members DROP CONSTRAINT IF EXISTS workspace_members_role_check;
UPDATE workspace_members SET role = 'owner' WHERE role = 'Owner';
UPDATE workspace_members SET role = 'admin' WHERE role = 'Admin';
UPDATE workspace_members SET role = 'sales_executive' WHERE role = 'member';
ALTER TABLE workspace_members
  ADD CONSTRAINT workspace_members_role_check
  CHECK (role IN ('owner', 'admin', 'sales_manager', 'team_lead', 'sales_executive', 'support'));
