import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user, logout } = useAuth();

  return (
    <>
      <div className="page-header">
        <h1>Settings</h1>
      </div>
      <section className="card profile">
        <h2>Profile</h2>
        <dl>
          <dt>Name</dt>
          <dd>{user.name}</dd>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Role</dt>
          <dd>{user.role}</dd>
        </dl>
        <Button variant="secondary" onClick={logout}>
          Log out
        </Button>
      </section>
    </>
  );
}
