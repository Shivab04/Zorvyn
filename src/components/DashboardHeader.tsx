import type { Role } from "../types/finance";

type DashboardHeaderProps = {
  role: Role;
  onRoleChange: (role: Role) => void;
  onResetData: () => void;
};

export function DashboardHeader({ role, onRoleChange, onResetData }: DashboardHeaderProps) {
  return (
    <header className="topbar">
      <div className="hero-grid">
        <div>
          <p className="kicker">Personal Finance Control Center</p>
          <h1 className="hero-title">
            Track money
            <br />
            like a live story
          </h1>
          <p className="subtitle">
            A bold, data-first dashboard for balances, spending patterns, and day-to-day financial decisions.
          </p>
        </div>
        <div className="controls">
          <label className="role-switch">
            Role
            <select value={role} onChange={(e) => onRoleChange(e.target.value as Role)}>
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          {role === "admin" && (
            <button className="danger-btn" onClick={onResetData}>
              Reset data
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

