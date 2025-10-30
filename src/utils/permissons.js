export const ROLES = {
    ADMIN: 'admin',
    MANAGER: 'manager',
    EMPLOYEE: 'employee',
    GUEST: 'guest',
  };
  
  export const PERMISSIONS = {
    VIEW_DASHBOARD: 'view_dashboard',
    MANAGE_USERS: 'manage_users',
    VIEW_REPORTS: 'view_reports',
    EDIT_PROJECTS: 'edit_projects',
  };
  
  export const ROLE_PERMISSIONS = {
    [ROLES.ADMIN]: [
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.MANAGE_USERS,
      PERMISSIONS.VIEW_REPORTS,
      PERMISSIONS.EDIT_PROJECTS,
    ],
    [ROLES.MANAGER]: [
      PERMISSIONS.VIEW_DASHBOARD,
      PERMISSIONS.VIEW_REPORTS,
      PERMISSIONS.EDIT_PROJECTS,
    ],
    [ROLES.EMPLOYEE]: [PERMISSIONS.VIEW_DASHBOARD],
    [ROLES.GUEST]: [],
  };
  