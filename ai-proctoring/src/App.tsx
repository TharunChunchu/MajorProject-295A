import { Link, NavLink, Outlet } from 'react-router-dom'
import './styles.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-emoji">🎓</span>
          <Link to="/" className="brand-name">AI Proctoring System</Link>
        </div>
        <div className="header-meta">
          <span className="meta-item"><strong>Exam:</strong> MID-TERM-2025</span>
          <span className="meta-item">⏱ 01:45:32</span>
          <span className="meta-item">👤 Proctor: John Doe</span>
        </div>
      </header>

      <nav className="tabs">
        <NavLink
          to="/"
          end
          className={({ isActive }: { isActive: boolean }) => `tab ${isActive ? 'active' : ''}`}
        >
          Proctor Dashboard
        </NavLink>
        <NavLink
          to="/risk-summary"
          className={({ isActive }: { isActive: boolean }) => `tab ${isActive ? 'active' : ''}`}
        >
          Risk Summary
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }: { isActive: boolean }) => `tab ${isActive ? 'active' : ''}`}
        >
          Admin Portal
        </NavLink>
      </nav>

      <main className="app-main">
        <div className="notice">🔔 Wireframe Note: This is an interactive wireframe mockup showing the UI design for the AI Proctoring System.</div>
        <Outlet />
      </main>
    </div>
  )
}

export default App
