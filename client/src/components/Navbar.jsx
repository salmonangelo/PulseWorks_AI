import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initials } from '../utils/format';

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const query = pathname === '/tasks' ? params.get('q') || '' : '';

  const handleSearch = (event) => {
    const value = event.target.value;
    const search = value ? `?q=${encodeURIComponent(value)}` : '';
    navigate(`/tasks${search}`, { replace: pathname === '/tasks' });
  };

  return (
    <header className="navbar">
      <Link to="/tasks" className="brand">
        <span className="brand-mark">P</span>
        PulseWorks AI
      </Link>
      <input
        type="search"
        className="input search"
        placeholder="Search tasks..."
        aria-label="Search tasks"
        value={query}
        onChange={handleSearch}
      />
      <Link to="/settings" className="avatar" title={`${user.name} (${user.role})`}>
        {initials(user.name)}
      </Link>
    </header>
  );
}
