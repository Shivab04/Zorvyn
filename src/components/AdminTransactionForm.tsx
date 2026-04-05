import type { TransactionDraft, TransactionType } from "../types/finance";

type AdminTransactionFormProps = {
  draft: TransactionDraft;
  onChange: (patch: Partial<TransactionDraft>) => void;
  onAdd: () => void;
};

export function AdminTransactionForm({ draft, onChange, onAdd }: AdminTransactionFormProps) {
  return (
    <section className="panel">
      <h3>Add Transaction (Admin only)</h3>
      <div className="form-grid">
        <input type="date" value={draft.date} onChange={(e) => onChange({ date: e.target.value })} />
        <input placeholder="Description" value={draft.description} onChange={(e) => onChange({ description: e.target.value })} />
        <input placeholder="Category" value={draft.category} onChange={(e) => onChange({ category: e.target.value })} />
        <select value={draft.type} onChange={(e) => onChange({ type: e.target.value as TransactionType })}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input placeholder="Amount" type="number" min={1} value={draft.amount} onChange={(e) => onChange({ amount: e.target.value })} />
        <button onClick={onAdd}>Add</button>
      </div>
    </section>
  );
}

