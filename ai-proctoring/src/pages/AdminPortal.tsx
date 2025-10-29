export default function AdminPortal() {
  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <section className="panel">
        <h3 className="panel-title">Exam Rules Configuration</h3>
        <form className="list" onSubmit={(e) => e.preventDefault()}>
          <label>
            <div>Maximum Face Absence Time (seconds)</div>
            <input className="btn" style={{ width: '100%' }} defaultValue={10} />
          </label>
          <label>
            <div>Alert Threshold for High Risk</div>
            <input className="btn" style={{ width: '100%' }} defaultValue={3} />
          </label>
          <label>
            <div>Monitoring Sensitivity</div>
            <select className="btn" style={{ width: '100%' }} defaultValue="Medium">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
          <label><input type="checkbox" defaultChecked /> Face Detection</label>
          <label><input type="checkbox" defaultChecked /> Object Detection</label>
          <label><input type="checkbox" defaultChecked /> Audio Monitoring</label>
          <div>
            <button className="btn primary" type="submit">Save Configuration</button>
          </div>
        </form>
      </section>

      <section className="panel">
        <h3 className="panel-title">System Policies</h3>
        <div className="list">
          <label>
            <div>Auto-Terminate Exam After</div>
            <select className="btn" style={{ width: '100%' }} defaultValue="5 Critical Violations">
              <option>3 Critical Violations</option>
              <option>5 Critical Violations</option>
              <option>7 Critical Violations</option>
            </select>
          </label>
          <label>
            <div>Proctor Notification Delay (seconds)</div>
            <input className="btn" style={{ width: '100%' }} defaultValue={2} />
          </label>
          <label>
            <div>Recording Quality</div>
            <select className="btn" style={{ width: '100%' }} defaultValue="1080p">
              <option>720p</option>
              <option>1080p</option>
              <option>4K</option>
            </select>
          </label>
          <label><input type="checkbox" defaultChecked /> Record All Sessions</label>
          <label><input type="checkbox" defaultChecked /> Email Notifications</label>
          <div>
            <button className="btn primary">Update Policies</button>
          </div>
        </div>
      </section>

      <section className="panel" style={{ gridColumn: '1 / span 1' }}>
        <h3 className="panel-title">Downloadable Reports</h3>
        <div className="list">
          {[
            ['Exam Summary Report', 'PDF'],
            ['Anomaly Log', 'CSV'],
            ['Candidate Risk Scores', 'XLSX'],
            ['Video Recordings', 'ZIP'],
            ['System Performance Log', 'JSON'],
          ].map((r, i) => (
            <div key={i} className="list-item">
              <div>{r[0]}</div>
              <a className="btn" href="#">Download {r[1]}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="panel" style={{ gridColumn: '2 / span 1' }}>
        <h3 className="panel-title">User Management</h3>
        <div className="list">
          <label>
            <div>Add New Proctor</div>
            <input className="btn" style={{ width: '100%' }} placeholder="email@example.com" />
          </label>
          <label>
            <div>Role</div>
            <select className="btn" style={{ width: '100%' }} defaultValue="Proctor">
              <option>Proctor</option>
              <option>Senior Proctor</option>
              <option>Administrator</option>
            </select>
          </label>
          <div>
            <button className="btn primary">Add User</button>
          </div>
          <div className="meta">Active Proctors (3): John Doe (Administrator), Jane Smith (Senior Proctor)</div>
        </div>
      </section>
    </div>
  )
}
