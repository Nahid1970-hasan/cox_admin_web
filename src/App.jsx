import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import UserDashboard from './pages/Admin/UserDashboard.jsx'
import AuthedLayout from './layouts/AuthedLayout.jsx'
import UserSetup from './pages/Admin/UserSetup.jsx'
import Projects from './pages/Admin/Projects.jsx'
import Blogs from './pages/Admin/Blogs.jsx'
import ClientInfo from './pages/Admin/ClientInfo.jsx'
import BillingInv from './pages/Admin/BillingInv.jsx'
import Contact from './pages/Admin/Contact.jsx'
import InvoiceReport from './layouts/InvoiceReport.jsx'
import ClientSetup from './pages/Admin/ClientSetup.jsx'

function App() {
  const authed = localStorage.getItem('auth') === '1'

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={authed ? <Navigate to="/dashboard" replace /> : <Login />} />

        {/* Full-page invoice only (no dashboard sidebar / header). */}
        <Route
          path="/admin/invoice-report/:invoiceId"
          element={authed ? <InvoiceReport /> : <Navigate to="/" replace />}
        />

        <Route element={authed ? <AuthedLayout /> : <Navigate to="/" replace />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin/user-setup" element={<UserSetup />} />
          <Route path="/admin/projects" element={<Projects />} />
          <Route path="/admin/blogs" element={<Blogs />} />
          <Route path="/admin/client-info" element={<ClientInfo />} />
          <Route path="/admin/client-setup" element={<ClientSetup />} />
          <Route path="/admin/billing-inv" element={<BillingInv />} />
          <Route path="/admin/contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
