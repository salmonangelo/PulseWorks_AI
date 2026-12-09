import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/tasks', label: 'Tasks' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/settings', label: 'Settings' },
  { to: '/admin', label: 'Admin', adminOnly: true },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const visible = links.filter((link) => !link.adminOnly || user.role === 'admin');

  return (
    <aside className="sidebar">
      <nav>
        {visible.map((link) => (
          <NavLink key={link.to} to={link.to} className="sidebar-link">
            {link.label}
          </NavLink>
        ))}
      </nav>
      <button type="button" className="sidebar-link logout" onClick={logout}>
        Log out
      </button>
    </aside>
  );
}
