import { useEffect, useMemo, useState } from "react";
import { AdminTransactionForm } from "./components/AdminTransactionForm";
import { ChartsSection } from "./components/ChartsSection";
import { DashboardHeader } from "./components/DashboardHeader";
import { InsightsPanel } from "./components/InsightsPanel";
import { SummaryCards } from "./components/SummaryCards";
import { TransactionsSection } from "./components/TransactionsSection";
import type { Role, SortBy, Transaction, TransactionDraft, TransactionType } from "./types/finance";
import { csvEscape, currency, downloadFile, monthLabel, tooltipCurrency } from "./utils/finance";

const initialTransactions: Transaction[] = [
  { id: 1, date: "2026-01-02", description: "Salary", category: "Income", type: "income", amount: 4200 },
  { id: 2, date: "2026-01-05", description: "Rent", category: "Housing", type: "expense", amount: 1500 },
  { id: 3, date: "2026-01-08", description: "Groceries", category: "Food", type: "expense", amount: 245 },
  { id: 4, date: "2026-01-13", description: "Freelance", category: "Income", type: "income", amount: 860 },
  { id: 5, date: "2026-01-15", description: "Electric bill", category: "Utilities", type: "expense", amount: 120 },
  { id: 6, date: "2026-02-02", description: "Salary", category: "Income", type: "income", amount: 4200 },
  { id: 7, date: "2026-02-06", description: "Dining out", category: "Food", type: "expense", amount: 132 },
  { id: 9, date: "2026-02-14", description: "Transport top-up", category: "Transport", type: "expense", amount: 72 },
  { id: 10, date: "2026-02-18", description: "Bonus", category: "Income", type: "income", amount: 600 },
  { id: 11, date: "2026-03-01", description: "Salary", category: "Income", type: "income", amount: 4200 },
  { id: 12, date: "2026-03-06", description: "Movie night", category: "Entertainment", type: "expense", amount: 48 },
  { id: 13, date: "2026-03-09", description: "Internet", category: "Utilities", type: "expense", amount: 55 },
  { id: 14, date: "2026-03-19", description: "Flight tickets", category: "Travel", type: "expense", amount: 340 },
];

const categoryPalette = ["#2ec6a3", "#1f9d7e", "#8fe5d2", "#232529", "#2aa98d", "#5cd8bf", "#197864"];
const STORAGE_KEYS = {
  transactions: "finance-dashboard-transactions",
  role: "finance-dashboard-role",
} as const;

function getSavedTransactions() {
  if (typeof window === "undefined") return initialTransactions;
  const raw = window.localStorage.getItem(STORAGE_KEYS.transactions);
  if (!raw) return initialTransactions;
  try {
    const parsed = JSON.parse(raw) as Transaction[];
    return Array.isArray(parsed) ? parsed : initialTransactions;
  } catch {
    return initialTransactions;
  }
}

function getSavedRole() {
  if (typeof window === "undefined") return "viewer" as Role;
  const raw = window.localStorage.getItem(STORAGE_KEYS.role);
  return raw === "admin" ? "admin" : "viewer";
}

export default function App() {
  const [role, setRole] = useState<Role>(() => getSavedRole());
  const [transactions, setTransactions] = useState<Transaction[]>(() => getSavedTransactions());
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | TransactionType>("all");
  const [sortBy, setSortBy] = useState<SortBy>("dateDesc");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [newTx, setNewTx] = useState<TransactionDraft>({
    date: "",
    description: "",
    category: "",
    type: "expense",
    amount: "",
  });
  const [editTx, setEditTx] = useState<TransactionDraft>({
    date: "",
    description: "",
    category: "",
    type: "expense",
    amount: "",
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.role, role);
  }, [role]);

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );
  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );
  const totalBalance = totalIncome - totalExpenses;

  const monthlyTrend = useMemo(() => {
    const grouped = new Map<string, { month: string; income: number; expense: number }>();
    transactions.forEach((tx) => {
      const key = tx.date.slice(0, 7);
      const prev = grouped.get(key) ?? { month: monthLabel(tx.date), income: 0, expense: 0 };
      if (tx.type === "income") prev.income += tx.amount;
      else prev.expense += tx.amount;
      grouped.set(key, prev);
    });
    return Array.from(grouped.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, v]) => ({ ...v, balance: v.income - v.expense }));
  }, [transactions]);

  const spendingByCategory = useMemo(() => {
    const grouped = new Map<string, number>();
    transactions
      .filter((t) => t.type === "expense")
      .forEach((tx) => grouped.set(tx.category, (grouped.get(tx.category) ?? 0) + tx.amount));
    return Array.from(grouped.entries()).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const highestCategory = useMemo(() => {
    if (!spendingByCategory.length) return "N/A";
    return [...spendingByCategory].sort((a, b) => b.value - a.value)[0].name;
  }, [spendingByCategory]);

  const monthlyComparison = useMemo(() => {
    if (monthlyTrend.length < 2) return "Not enough data for month-over-month comparison.";
    const prev = monthlyTrend[monthlyTrend.length - 2].balance;
    const current = monthlyTrend[monthlyTrend.length - 1].balance;
    if (prev === 0) return "Previous month had zero balance baseline.";
    const pct = ((current - prev) / Math.abs(prev)) * 100;
    return `Balance changed ${pct >= 0 ? "up" : "down"} by ${Math.abs(pct).toFixed(1)}% vs last month.`;
  }, [monthlyTrend]);

  const allCategories = useMemo(
    () => Array.from(new Set(transactions.map((t) => t.category))).sort((a, b) => a.localeCompare(b)),
    [transactions]
  );

  useEffect(() => {
    setSelectedCategory((prev) => (prev && !allCategories.includes(prev) ? "" : prev));
  }, [allCategories]);

  const filteredTransactions = useMemo(() => {
    const normalized = search.toLowerCase();
    const result = transactions
      .filter((tx) => (typeFilter === "all" ? true : tx.type === typeFilter))
      .filter((tx) => (dateFrom ? tx.date >= dateFrom : true))
      .filter((tx) => (dateTo ? tx.date <= dateTo : true))
      .filter((tx) => (selectedCategory ? tx.category === selectedCategory : true))
      .filter((tx) =>
        [tx.description, tx.category, tx.date, tx.type].join(" ").toLowerCase().includes(normalized)
      );

    result.sort((a, b) => {
      switch (sortBy) {
        case "dateAsc":
          return a.date.localeCompare(b.date);
        case "amountAsc":
          return a.amount - b.amount;
        case "amountDesc":
          return b.amount - a.amount;
        case "dateDesc":
        default:
          return b.date.localeCompare(a.date);
      }
    });

    return result;
  }, [transactions, search, typeFilter, sortBy, dateFrom, dateTo, selectedCategory]);

  function addTransaction() {
    if (!newTx.date || !newTx.description || !newTx.category || !newTx.amount) return;
    const parsed = Number(newTx.amount);
    if (Number.isNaN(parsed) || parsed <= 0) return;

    setTransactions((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: newTx.date,
        description: newTx.description,
        category: newTx.category,
        type: newTx.type,
        amount: parsed,
      },
    ]);
    setNewTx({ date: "", description: "", category: "", type: "expense", amount: "" });
  }

  function startEdit(tx: Transaction) {
    setEditingId(tx.id);
    setEditTx({
      date: tx.date,
      description: tx.description,
      category: tx.category,
      type: tx.type,
      amount: String(tx.amount),
    });
  }

  function saveEdit() {
    if (editingId === null) return;
    if (!editTx.date || !editTx.description || !editTx.category || !editTx.amount) return;
    const parsed = Number(editTx.amount);
    if (Number.isNaN(parsed) || parsed <= 0) return;

    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === editingId
          ? {
              ...tx,
              date: editTx.date,
              description: editTx.description,
              category: editTx.category,
              type: editTx.type,
              amount: parsed,
            }
          : tx
      )
    );
    setEditingId(null);
  }

  function deleteTransaction(id: number) {
    if (!window.confirm("Delete this transaction?")) return;
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function resetAllData() {
    if (!window.confirm("Reset all data to initial mock transactions?")) return;
    setTransactions(initialTransactions);
    setEditingId(null);
    setSearch("");
    setTypeFilter("all");
    setSortBy("dateDesc");
    setDateFrom("");
    setDateTo("");
    setSelectedCategory("");
  }

  function clearFilters() {
    setSearch("");
    setTypeFilter("all");
    setSortBy("dateDesc");
    setDateFrom("");
    setDateTo("");
    setSelectedCategory("");
  }

  function patchNewTx(patch: Partial<TransactionDraft>) {
    setNewTx((prev) => ({ ...prev, ...patch }));
  }

  function patchEditTx(patch: Partial<TransactionDraft>) {
    setEditTx((prev) => ({ ...prev, ...patch }));
  }

  function exportAsJson() {
    const fileName = `transactions-${new Date().toISOString().slice(0, 10)}.json`;
    downloadFile(fileName, JSON.stringify(filteredTransactions, null, 2), "application/json;charset=utf-8");
  }

  function exportAsCsv() {
    const header = ["date", "description", "category", "type", "amount"];
    const rows = filteredTransactions.map((tx) =>
      [tx.date, tx.description, tx.category, tx.type, tx.amount].map(csvEscape).join(",")
    );
    const content = [header.join(","), ...rows].join("\n");
    const fileName = `transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    downloadFile(fileName, content, "text/csv;charset=utf-8");
  }

  return (
    <main className="page">
      <DashboardHeader
        role={role}
        onRoleChange={setRole}
        onResetData={resetAllData}
      />

      <SummaryCards
        totalBalance={totalBalance}
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        currency={currency}
      />

      <ChartsSection
        monthlyTrend={monthlyTrend}
        spendingByCategory={spendingByCategory}
        categoryPalette={categoryPalette}
        tooltipCurrency={tooltipCurrency}
      />

      <InsightsPanel
        highestCategory={highestCategory}
        monthlyComparison={monthlyComparison}
        observation={
          totalExpenses > totalIncome
            ? "Expenses currently exceed income. Consider reducing discretionary spend."
            : "Income is currently above expenses, which supports positive cash flow."
        }
      />

      {role === "admin" && (
        <AdminTransactionForm draft={newTx} onChange={patchNewTx} onAdd={addTransaction} />
      )}

      <TransactionsSection
        role={role}
        search={search}
        typeFilter={typeFilter}
        sortBy={sortBy}
        dateFrom={dateFrom}
        dateTo={dateTo}
        selectedCategory={selectedCategory}
        allCategories={allCategories}
        filteredTransactions={filteredTransactions}
        editingId={editingId}
        editDraft={editTx}
        onSearchChange={setSearch}
        onTypeFilterChange={setTypeFilter}
        onSortByChange={setSortBy}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onSelectedCategoryChange={setSelectedCategory}
        onClearFilters={clearFilters}
        onExportCsv={exportAsCsv}
        onExportJson={exportAsJson}
        onStartEdit={startEdit}
        onEditDraftChange={patchEditTx}
        onSaveEdit={saveEdit}
        onCancelEdit={() => setEditingId(null)}
        onDeleteTransaction={deleteTransaction}
        currency={currency}
      />
    </main>
  );
}
