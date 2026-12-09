import { useEffect, useState } from 'react';
import Button from '../components/Button';
import { getUsers } from '../services/workspaceService';
import { formatDateTime } from '../utils/format';

export default function Admin() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ users: [], total: 0, totalPages: 1 });
  const [error, setError] = useState('');

  useEffect(() => {
    getUsers(page)
      .then(setData)
      .catch((err) => setError(err.message));
  }, [page]);

  return (
    <>
      <div className="page-header">
        <h1>Admin</h1>
        <span className="muted">{data.total} registered users</span>
      </div>
      {error && <div className="alert">{error}</div>}
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {data.users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{formatDateTime(user.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination">
        <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </Button>
        <span>
          Page {page} of {data.totalPages}
        </span>
        <Button
          variant="secondary"
          disabled={page >= data.totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </>
  );
}
