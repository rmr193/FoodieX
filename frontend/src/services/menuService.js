import api from '../utils/api';

export const getMenuItems = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.category) params.append('category', filters.category);
  if (filters.featured !== undefined) params.append('featured', filters.featured);
  if (filters.available !== undefined) params.append('available', filters.available);

  const response = await api.get(`/menu?${params.toString()}`);
  return response.data;
};

export const getMenuItem = async (id) => {
  const response = await api.get(`/menu/${id}`);
  return response.data;
};

export const createMenuItem = async (menuData) => {
  const response = await api.post('/menu', menuData);
  return response.data;
};

export const updateMenuItem = async (id, menuData) => {
  const response = await api.put(`/menu/${id}`, menuData);
  return response.data;
};

export const deleteMenuItem = async (id) => {
  const response = await api.delete(`/menu/${id}`);
  return response.data;
};

