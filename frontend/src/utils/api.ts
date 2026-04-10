import type { InventoryItem, Category, Location, InventoryStats } from '../types';

const API_BASE = '/api';

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || 'An error occurred');
  }

  return data.data;
}

export const api = {
  // Items
  getItems: () => fetchApi<InventoryItem[]>('/items'),
  getItem: (id: string) => fetchApi<InventoryItem>(`/items/${id}`),
  createItem: (item: Omit<InventoryItem, 'id' | 'createdAt' | 'lastUpdated'>) =>
    fetchApi<InventoryItem>('/items', {
      method: 'POST',
      body: JSON.stringify(item),
    }),
  updateItem: (id: string, updates: Partial<InventoryItem>) =>
    fetchApi<InventoryItem>(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  deleteItem: (id: string) =>
    fetchApi<void>(`/items/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: () => fetchApi<Category[]>('/categories'),
  createCategory: (category: Omit<Category, 'id'>) =>
    fetchApi<Category>('/categories', {
      method: 'POST',
      body: JSON.stringify(category),
    }),
  updateCategory: (id: string, updates: Partial<Category>) =>
    fetchApi<Category>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  deleteCategory: (id: string) =>
    fetchApi<void>(`/categories/${id}`, { method: 'DELETE' }),

  // Locations
  getLocations: () => fetchApi<Location[]>('/locations'),
  createLocation: (location: Omit<Location, 'id'>) =>
    fetchApi<Location>('/locations', {
      method: 'POST',
      body: JSON.stringify(location),
    }),
  updateLocation: (id: string, updates: Partial<Location>) =>
    fetchApi<Location>(`/locations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  deleteLocation: (id: string) =>
    fetchApi<void>(`/locations/${id}`, { method: 'DELETE' }),

  // Stats
  getStats: () => fetchApi<InventoryStats>('/stats'),

  // Upload
  uploadImage: async (file: File): Promise<{ url: string }> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Failed to upload image');
    }

    return data.data;
  },
};