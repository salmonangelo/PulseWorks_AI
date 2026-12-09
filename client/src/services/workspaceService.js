import { request } from './api';

export const getActivity = () => request('/activity');
export const getUsers = (page = 1) => request(`/admin/users?page=${page}&limit=10`);
