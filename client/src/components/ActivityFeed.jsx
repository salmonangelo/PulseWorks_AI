import { formatDateTime } from '../utils/format';

export default function ActivityFeed({ items }) {
  return (
    <aside className="card activity">
      <h2>Activity</h2>
      {items.length === 0 ? (
        <p className="muted">Nothing has happened yet.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item._id}>
              <p>{item.message}</p>
              <time className="muted">{formatDateTime(item.createdAt)}</time>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
