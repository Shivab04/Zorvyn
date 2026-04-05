type InsightsPanelProps = {
  highestCategory: string;
  monthlyComparison: string;
  observation: string;
};

export function InsightsPanel({ highestCategory, monthlyComparison, observation }: InsightsPanelProps) {
  return (
    <section className="panel">
      <h3>Insights</h3>
      <div className="insights">
        <p>
          <strong>Highest spending category:</strong> {highestCategory}
        </p>
        <p>
          <strong>Monthly comparison:</strong> {monthlyComparison}
        </p>
        <p>
          <strong>Observation:</strong> {observation}
        </p>
      </div>
    </section>
  );
}

