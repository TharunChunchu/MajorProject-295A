import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import ProctorDashboard from './pages/ProctorDashboard'
import RiskSummary from './pages/RiskSummary'
import AdminPortal from './pages/AdminPortal'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <ProctorDashboard /> },
      { path: 'risk-summary', element: <RiskSummary /> },
      { path: 'admin', element: <AdminPortal /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
