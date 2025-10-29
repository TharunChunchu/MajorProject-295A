export default function RiskSummary() {
  const rows = [
    ['CAND-001', 'Sarah Johnson', 8.7, 5, '2 min ago', 'High Risk'],
    ['CAND-005', 'Michael Chen', 7.9, 4, '3 min ago', 'High Risk'],
    ['CAND-004', 'Emma Davis', 5.2, 2, '5 min ago', 'Medium'],
    ['CAND-012', 'James Wilson', 4.8, 2, '8 min ago', 'Medium'],
    ['CAND-002', 'Lisa Anderson', 1.3, 0, '-', 'Low Risk'],
    ['CAND-003', 'David Martinez', 0.9, 0, '-', 'Low Risk'],
  ] as const

  return (
    <section className="panel">
      <h3 className="panel-title">Risk Summary & Candidate Prioritization</h3>
      <table>
        <thead>
          <tr>
            <th>Candidate ID</th>
            <th>Name</th>
            <th>Risk Score</th>
            <th>Anomalies</th>
            <th>Last Alert</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td style={{ color: r[2] >= 7 ? 'var(--danger)' : r[2] >= 4 ? 'var(--warning)' : 'var(--success)' }}>{r[2]}</td>
              <td>{r[3]}</td>
              <td>{r[4]}</td>
              <td>
                <span className={`chip ${r[5].includes('High') ? 'high' : r[5].includes('Medium') ? 'medium' : 'low'}`}>{r[5]}</span>
              </td>
              <td><a className="btn primary" href="#">View Details</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
