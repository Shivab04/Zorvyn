export type TransactionType = "income" | "expense";
export type Role = "viewer" | "admin";
export type Theme = "light" | "dark";

export type Transaction = {
  id: number;
  date: string;
  description: string;
  category: string;
  type: TransactionType;
  amount: number;
};

export type TransactionDraft = {
  date: string;
  description: string;
  category: string;
  type: TransactionType;
  amount: string;
};

export type SortBy = "dateDesc" | "dateAsc" | "amountDesc" | "amountAsc";

export type MonthlyTrendPoint = {
  month: string;
  income: number;
  expense: number;
  balance: number;
};

export type CategorySpend = {
  name: string;
  value: number;
};

