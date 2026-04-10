import { InventoryItem } from '../types';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function isLowStock(item: InventoryItem): boolean {
  return item.quantity <= item.lowStockThreshold;
}

export function getStockLevel(item: InventoryItem): 'low' | 'medium' | 'high' {
  const ratio = item.quantity / item.lowStockThreshold;
  if (ratio <= 1) return 'low';
  if (ratio <= 2) return 'medium';
  return 'high';
}

export function generateSKU(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}