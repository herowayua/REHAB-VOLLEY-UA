export enum TabType {
  NEEDS = 'NEEDS',
  PARTNERS = 'PARTNERS',
  VETERANS = 'VETERANS',
  EXPERTS = 'EXPERTS'
}

export interface BudgetItem {
  category: string;
  description: string;
  amount: number;
  percentage: number;
}

export interface InKindItem {
  sphere: string;
  resource: string;
  partner: string;
  impact: string;
}