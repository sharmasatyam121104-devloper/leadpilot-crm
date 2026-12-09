export const ROLE_LEVEL = {
  owner: 100,
  admin: 80,
  sales_manager: 60,
  team_lead: 40,
  sales_executive: 20,
  support: 10
} as const;

export type RoleName = keyof typeof ROLE_LEVEL;
