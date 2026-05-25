import { useEffect } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function FacultyLayout() {
  const navigate = useNavigate()
  useEffect(() => { (async ()=>{
    try { const r=await fetch('/api/auth/me',{credentials:'include'}); if(!r.ok) throw 0; const d=await r.json(); if(d?.role!=='faculty') navigate('/login') } catch { navigate('/login') }
  })() }, [])
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Link to="/faculty" className="brand"><span className="dot">●</span> Faculty</Link>
        <nav className="side-nav">
          <NavLink to="/faculty" end>My Schedule</NavLink>
          <NavLink to="/faculty/unavailable">Mark Unavailable</NavLink>
          <NavLink to="/faculty/notifications">Notifications</NavLink>
          <NavLink to="/faculty/profile">Profile</NavLink>
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <div />
          <div className="user-menu">
            <span className="avatar" aria-hidden>👤</span>
            <button className="btn btn-ghost" onClick={async ()=>{ await fetch('/api/auth/logout',{method:'POST',credentials:'include'}); navigate('/login') }}>Logout</button>
          </div>
        </header>
        <div className="content"><Outlet /></div>
      </div>
    </div>
  )
}


