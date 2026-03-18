import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">⚙</span>
        <span className="logo-text">UserMS</span>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/users"  className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-icon">👤</span> ผู้ใช้งาน
        </NavLink>
        <NavLink to="/groups" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span className="nav-icon">👥</span> กลุ่มผู้ใช้งาน
        </NavLink>
      </nav>
    </aside>
  );
}