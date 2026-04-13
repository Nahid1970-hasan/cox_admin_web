import { NavLink, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { logout as logoutAuth } from '../api/auth'
import logo from '../assets/img/logo.jpeg'
import { runAdminHeaderButton } from '../utils/adminPageHeader'
import { CardBody } from '../components/style/Card_styled'

function navClass({ isActive }) {
  return `dash-nav-item ${isActive ? 'dash-nav-item--active' : ''}`
}

export default function AuthedLayout() {
  const page = useSelector((s) => s.page)

  function logout() {
    logoutAuth()
    // Force reload so App re-reads auth from localStorage and shows Login.
    window.location.replace('/')
  }

  return (
    <div className="dash-layout">
      <aside className="dash-sidebar">
        <div className="dash-side-top">
          <NavLink className="dash-side-brand-link" to="/dashboard">
            <span className="dash-side-logo">
              <img src={logo} alt="logo" />
            </span>
          </NavLink>
          <nav className="dash-nav">

            <NavLink className={navClass} to="/admin/user-dashboard">
              User Dashboard
            </NavLink>
            <NavLink className={navClass} to="/admin/user-setup">
              User Setup
            </NavLink>
            <NavLink className={navClass} to="/admin/projects">
              Projects
            </NavLink>
            <NavLink className={navClass} to="/admin/blogs">
              Blogs
            </NavLink>
            <NavLink className={navClass} to="/admin/client-info">
              Client Info
            </NavLink>
            <NavLink className={navClass} to="/admin/client-setup">
              Client Setup
            </NavLink>
            <NavLink className={navClass} to="/admin/billing-inv">
              Billing Invoice
            </NavLink>
            <NavLink className={navClass} to="/admin/contact">
              Contact
            </NavLink>
          </nav>
        </div>

        {/* Menu items hidden per request */}

        <div className="dash-side-bottom">
          <button className="dash-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>
      <main className="dash-main">
        <header className="dash-pagebar">
          <div className="dash-pagebar-title">{page?.title || ''}</div>
          {page?.button ? (
            <button className="dash-pagebar-btn" type="button" onClick={runAdminHeaderButton}>
              {page?.buttonIcon ? (
                <span className="material-icons md-18" aria-hidden="true">
                  {page.buttonIcon}
                </span>
              ) : null}
              <span>{page?.buttonText || 'Add New'}</span>
            </button>
          ) : null}
        </header>
        <div className="dash-outlet">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

