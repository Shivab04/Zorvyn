import type { Role, SortBy, Transaction, TransactionDraft, TransactionType } from "../types/finance";

type TransactionsSectionProps = {
  role: Role;
  search: string;
  typeFilter: "all" | TransactionType;
  sortBy: SortBy;
  dateFrom: string;
  dateTo: string;
  selectedCategory: string;
  allCategories: string[];
  filteredTransactions: Transaction[];
  editingId: number | null;
  editDraft: TransactionDraft;
  onSearchChange: (value: string) => void;
  onTypeFilterChange: (value: "all" | TransactionType) => void;
  onSortByChange: (value: SortBy) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onSelectedCategoryChange: (value: string) => void;
  onClearFilters: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
  onStartEdit: (tx: Transaction) => void;
  onEditDraftChange: (patch: Partial<TransactionDraft>) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onDeleteTransaction: (id: number) => void;
  currency: (amount: number) => string;
};

export function TransactionsSection({
  role,
  search,
  typeFilter,
  sortBy,
  dateFrom,
  dateTo,
  selectedCategory,
  allCategories,
  filteredTransactions,
  editingId,
  editDraft,
  onSearchChange,
  onTypeFilterChange,
  onSortByChange,
  onDateFromChange,
  onDateToChange,
  onSelectedCategoryChange,
  onClearFilters,
  onExportCsv,
  onExportJson,
  onStartEdit,
  onEditDraftChange,
  onSaveEdit,
  onCancelEdit,
  onDeleteTransaction,
  currency,
}: TransactionsSectionProps) {
  return (
    <section className="panel">
      <div className="transactions-header">
        <h3>Transactions</h3>
        <div className="filters">
          <input
            placeholder="Search description/category/type/date"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <select value={typeFilter} onChange={(e) => onTypeFilterChange(e.target.value as "all" | TransactionType)}>
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select value={sortBy} onChange={(e) => onSortByChange(e.target.value as SortBy)}>
            <option value="dateDesc">Date (Newest)</option>
            <option value="dateAsc">Date (Oldest)</option>
            <option value="amountDesc">Amount (High-Low)</option>
            <option value="amountAsc">Amount (Low-High)</option>
          </select>
          <input type="date" value={dateFrom} onChange={(e) => onDateFromChange(e.target.value)} aria-label="From date" />
          <input type="date" value={dateTo} onChange={(e) => onDateToChange(e.target.value)} aria-label="To date" />
          <select
            className="category-select"
            value={selectedCategory}
            onChange={(e) => onSelectedCategoryChange(e.target.value)}
            aria-label="Filter category"
          >
            <option value="">All categories</option>
            {allCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <button className="outline-btn" onClick={onClearFilters}>
            Clear filters
          </button>
          <button className="outline-btn" onClick={onExportCsv}>
            Export CSV
          </button>
          <button className="outline-btn" onClick={onExportJson}>
            Export JSON
          </button>
        </div>
      </div>
      {!filteredTransactions.length ? (
        <p className="empty">No transactions match your current filters.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                {role === "admin" && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => {
                const isEditing = editingId === tx.id;
                return (
                  <tr key={tx.id}>
                    <td>
                      {isEditing ? (
                        <input type="date" value={editDraft.date} onChange={(e) => onEditDraftChange({ date: e.target.value })} />
                      ) : (
                        tx.date
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input value={editDraft.description} onChange={(e) => onEditDraftChange({ description: e.target.value })} />
                      ) : (
                        tx.description
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input value={editDraft.category} onChange={(e) => onEditDraftChange({ category: e.target.value })} />
                      ) : (
                        tx.category
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <select value={editDraft.type} onChange={(e) => onEditDraftChange({ type: e.target.value as TransactionType })}>
                          <option value="income">income</option>
                          <option value="expense">expense</option>
                        </select>
                      ) : (
                        <span className={`chip ${tx.type}`}>{tx.type}</span>
                      )}
                    </td>
                    <td className={tx.type === "income" ? "positive" : "negative"}>
                      {isEditing ? (
                        <input type="number" min={1} value={editDraft.amount} onChange={(e) => onEditDraftChange({ amount: e.target.value })} />
                      ) : (
                        currency(tx.amount)
                      )}
                    </td>
                    {role === "admin" && (
                      <td>
                        <div className="row-actions">
                          {isEditing ? (
                            <>
                              <button className="small-btn" onClick={onSaveEdit}>
                                Save
                              </button>
                              <button className="small-btn outline-btn" onClick={onCancelEdit}>
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button className="small-btn outline-btn" onClick={() => onStartEdit(tx)}>
                                Edit
                              </button>
                              <button className="small-btn danger-btn" onClick={() => onDeleteTransaction(tx.id)}>
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

