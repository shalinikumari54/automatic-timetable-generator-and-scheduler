import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import NotificationBar from '../../components/NotificationBar'
import './admin.css'

const navItems = [
  { to: '/admin/python-scheduler', label: 'Python Scheduler', icon: '🧠' },
  { to: '/admin/generate', label: 'Generate Timetable', icon: '⚙️' },
  { to: '/admin/timetables', label: 'Timetable List', icon: '📋' },
  { to: '/admin/editor', label: 'Timetable Editor', icon: '✏️' },
  { to: '/admin/faculty', label: 'Faculty', icon: '👩‍🏫' },
  { to: '/admin/faculty-timetables', label: 'Faculty Timetables', icon: '📅' },
  { to: '/admin/faculty-unavailability', label: 'Faculty Unavailability', icon: '🚫' },
  { to: '/admin/available-rooms', label: 'Available Rooms', icon: '🏫' },
  { to: '/admin/available-faculty', label: 'Available Faculty', icon: '👥' },
  { to: '/admin/students', label: 'Students', icon: '🎓' },
  { to: '/admin/templates', label: 'Timing Templates', icon: '⏱' },
  { to: '/admin/updates', label: 'Updates', icon: '🔄' },
  { to: '/admin/analytics', label: 'Analytics', icon: '📈' },
  { to: '/admin/logs', label: 'Logs', icon: '🧾' },
]

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  async function ensureAdmin() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' })
      if (!res.ok) throw new Error('auth')
      const data = await res.json()
      if (data?.role !== 'admin') navigate('/login')
    } catch {
      navigate('/login')
    }
  }
  useEffect(() => { ensureAdmin() }, [])
  const crumbs = location.pathname.split('/').filter(Boolean)
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Link to="/admin" className="brand"><span className="dot">●</span> Admin</Link>
        <nav className="side-nav" aria-label="Admin">
          {navItems.map(i => (
            <NavLink key={i.to} to={i.to} end={i.end}>
              <span className="ico" aria-hidden>{i.icon}</span> {i.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <div className="breadcrumbs" aria-label="Breadcrumbs">
            {crumbs.map((c, idx) => (
              <span key={idx} className="crumb">{c}</span>
            ))}
          </div>
          <div className="user-menu">
            <NotificationBar userRole="admin" userId={null} />
            <span className="avatar" aria-hidden>👤</span>
            <button className="btn btn-ghost" onClick={async ()=>{ await fetch('/api/auth/logout', { method:'POST', credentials:'include' }); navigate('/login') }}>Logout</button>
          </div>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}


