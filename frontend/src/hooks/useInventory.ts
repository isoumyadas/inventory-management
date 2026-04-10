import { useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';
import type { InventoryItem, Category, Location, InventoryStats } from '../types';

export function useItems() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getItems();
      setItems(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch items');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const createItem = async (item: Omit<InventoryItem, 'id' | 'createdAt' | 'lastUpdated'>) => {
    const newItem = await api.createItem(item);
    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const updateItem = async (id: string, updates: Partial<InventoryItem>) => {
    const updated = await api.updateItem(id, updates);
    setItems(prev => prev.map(item => (item.id === id ? updated : item)));
    return updated;
  };

  const deleteItem = async (id: string) => {
    await api.deleteItem(id);
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return { items, loading, error, refetch: fetchItems, createItem, updateItem, deleteItem };
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = async (category: Omit<Category, 'id'>) => {
    const newCategory = await api.createCategory(category);
    setCategories(prev => [...prev, newCategory]);
    return newCategory;
  };

  const updateCategory = async (id: string, updates: Partial<Category>) => {
    const updated = await api.updateCategory(id, updates);
    setCategories(prev => prev.map(cat => (cat.id === id ? updated : cat)));
    return updated;
  };

  const deleteCategory = async (id: string) => {
    await api.deleteCategory(id);
    setCategories(prev => prev.filter(cat => cat.id !== id));
  };

  return { categories, loading, error, refetch: fetchCategories, createCategory, updateCategory, deleteCategory };
}

export function useLocations() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLocations = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getLocations();
      setLocations(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch locations');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  const createLocation = async (location: Omit<Location, 'id'>) => {
    const newLocation = await api.createLocation(location);
    setLocations(prev => [...prev, newLocation]);
    return newLocation;
  };

  const updateLocation = async (id: string, updates: Partial<Location>) => {
    const updated = await api.updateLocation(id, updates);
    setLocations(prev => prev.map(loc => (loc.id === id ? updated : loc)));
    return updated;
  };

  const deleteLocation = async (id: string) => {
    await api.deleteLocation(id);
    setLocations(prev => prev.filter(loc => loc.id !== id));
  };

  return { locations, loading, error, refetch: fetchLocations, createLocation, updateLocation, deleteLocation };
}

export function useStats() {
  const [stats, setStats] = useState<InventoryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getStats();
      setStats(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
}