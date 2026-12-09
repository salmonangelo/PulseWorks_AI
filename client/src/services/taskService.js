import { request } from './api';

export const getTasks = (params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value)
  ).toString();
  return request(`/tasks${query ? `?${query}` : ''}`);
};

export const getTask = (id) => request(`/tasks/${id}`);
export const createTask = (payload) => request('/tasks', { method: 'POST', body: payload });
export const updateTask = (id, payload) => request(`/tasks/${id}`, { method: 'PATCH', body: payload });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });

export const uploadAttachment = (id, file) => {
  const form = new FormData();
  form.append('file', file);
  return request(`/tasks/${id}/attachments`, { method: 'POST', body: form });
};

export const deleteAttachment = (id, attachmentId) =>
  request(`/tasks/${id}/attachments/${attachmentId}`, { method: 'DELETE' });

export const attachmentUrl = (id, attachmentId) =>
  `/api/v1/tasks/${id}/attachments/${attachmentId}`;

export const summariseTask = (id) => request(`/tasks/${id}/summary`, { method: 'POST' });
export const askTask = (id, question) =>
  request(`/tasks/${id}/ask`, { method: 'POST', body: { question } });
