import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { CategorySpend, MonthlyTrendPoint } from "../types/finance";

type ChartsSectionProps = {
  monthlyTrend: MonthlyTrendPoint[];
  spendingByCategory: CategorySpend[];
  categoryPalette: string[];
  tooltipCurrency: (value: string | number | readonly (string | number)[] | undefined) => string;
};

export function ChartsSection({ monthlyTrend, spendingByCategory, categoryPalette, tooltipCurrency }: ChartsSectionProps) {
  const tooltipStyle = {
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "0px",
    color: "var(--text)",
  } as const;
  const gridStroke = "var(--chart-grid)";
  const axisStroke = "var(--muted)";

  return (
    <>
      <section className="grid-two">
        <article className="panel">
          <h3>Balance Trend</h3>
          {monthlyTrend.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke={axisStroke} />
                <YAxis stroke={axisStroke} />
                <Tooltip
                  formatter={tooltipCurrency}
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: "var(--text)" }}
                  labelStyle={{ color: "var(--muted)" }}
                />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} />
                <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty">No chart data available.</p>
          )}
        </article>

        <article className="panel">
          <h3>Spending Breakdown</h3>
          {spendingByCategory.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={spendingByCategory} dataKey="value" nameKey="name" outerRadius={90} label>
                  {spendingByCategory.map((entry, i) => (
                    <Cell key={entry.name} fill={categoryPalette[i % categoryPalette.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={tooltipCurrency}
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: "var(--text)" }}
                  labelStyle={{ color: "var(--muted)" }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="empty">No expense data available.</p>
          )}
        </article>
      </section>

      <section className="panel mini">
        <h3>Expense by Category (Comparison)</h3>
        {spendingByCategory.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={spendingByCategory}>
              <CartesianGrid stroke={gridStroke} strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke={axisStroke} />
              <YAxis stroke={axisStroke} />
              <Tooltip
                formatter={tooltipCurrency}
                contentStyle={tooltipStyle}
                itemStyle={{ color: "var(--text)" }}
                labelStyle={{ color: "var(--muted)" }}
              />
              <Bar dataKey="value" fill="#123458" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="empty">No expense category data.</p>
        )}
      </section>
    </>
  );
}

