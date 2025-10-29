export default function ProctorDashboard() {
  return (
    <div className="layout">
      <section>
        <h3 className="panel-title">Live Monitoring Grid</h3>
        <div className="grid">
          {[
            { id: 'CAND-001', risk: 'high' },
            { id: 'CAND-002', risk: 'low' },
            { id: 'CAND-003', risk: 'low' },
            { id: 'CAND-004', risk: 'medium' },
            { id: 'CAND-005', risk: 'high' },
            { id: 'CAND-006', risk: 'low' },
          ].map(({ id, risk }) => (
            <div key={id} className={`panel`}>
              <div className={`feed-card ${risk}`}>
                <span style={{ opacity: 0.8 }}>Candidate Video</span>
                <div className="feed-footer">
                  <span>{id}</span>
                  <span className={`chip ${risk}`}>{risk === 'high' ? 'High Risk' : risk === 'medium' ? 'Medium' : 'Low Risk'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="panel" style={{ height: 'fit-content' }}>
        <h3 className="panel-title">Live Alerts</h3>
        <div className="list">
          {[
            { id: 'CAND-001', msg: 'Multiple faces detected', time: '14:23:45' },
            { id: 'CAND-005', msg: 'Face not visible for 15s', time: '14:22:18' },
            { id: 'CAND-004', msg: 'Suspicious head movement', time: '14:20:33' },
            { id: 'CAND-001', msg: 'Phone detected in frame', time: '14:18:09' },
          ].map((a, i) => (
            <div key={i} className="list-item">
              <div className="list-line">
                <div className="pill" />
                <div>
                  <div><strong>{a.id}</strong> — {a.msg}</div>
                  <div className="meta">{a.time}</div>
                </div>
                <div />
              </div>
            </div>
          ))}
        </div>

        <h3 className="panel-title" style={{ marginTop: 16 }}>Exam Statistics</h3>
        <div className="stats">
          {[{ v: 45, l: 'Active Candidates' }, { v: 12, l: 'Total Alerts' }, { v: 3, l: 'High Risk' }, { v: '98%', l: 'System Uptime' }].map((s, i) => (
            <div className="stat" key={i}>
              <div className="value">{s.v}</div>
              <div className="label">{s.l}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
