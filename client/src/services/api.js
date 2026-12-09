const BASE_URL = '/api/v1';

export async function request(path, { method = 'GET', body } = {}) {
  const options = { method, credentials: 'include', headers: {} };

  if (body instanceof FormData) {
    options.body = body;
  } else if (body) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch {
    throw new Error('Cannot reach the server');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/auth/')) {
      window.dispatchEvent(new Event('auth:expired'));
    }
    const error = new Error(data.message || 'Cannot reach the server');
    error.status = response.status;
    throw error;
  }

  return data;
}
