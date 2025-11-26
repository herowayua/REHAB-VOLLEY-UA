export enum TabType {
  // Survey Group
  SURVEY_VETERANS = 'SURVEY_VETERANS',
  SURVEY_EXPERTS = 'SURVEY_EXPERTS',
  
  // Analytics Group
  ANALYTICS_GENERAL = 'ANALYTICS_GENERAL',
  
  // Funding Group
  FUNDING_PARTNERS = 'FUNDING_PARTNERS',
  FUNDING_GRANTS = 'FUNDING_GRANTS', 
  
  // Expenses Group
  EXPENSES_GENERAL = 'EXPENSES_GENERAL',
  
  // Team Group
  TEAM_GENERAL = 'TEAM_GENERAL',

  // Admin
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD'
}

export enum UserRole {
  GUEST = 'GUEST',
  PARTNER = 'PARTNER',
  EMPLOYEE = 'EMPLOYEE'
}

export type EmployeeCategory = 'ADMIN' | 'DIRECTOR' | 'COACH' | 'PSYCHOLOGIST' | 'REHAB' | 'ACCOUNTANT' | 'MANAGER' | 'OTHER';

export interface Employee {
  id?: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  position: string;
  category: EmployeeCategory;
  bio?: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  organization?: string;
  role?: string;
  status?: string;
  formType?: 'VETERAN' | 'PARTNER' | 'EXPERT';
  message?: string;
  createdAt?: any;
  source?: string;
  id?: string;
}

export interface BudgetItem {
  id?: string;
  category: string;
  description: string;
  amount: number;
  percentage: number;
}

export interface InKindItem {
  id?: string;
  sphere: string;
  resource: string;
  partner: string;
  impact: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
}