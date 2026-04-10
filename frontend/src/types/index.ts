export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  category: string;
  location: string;
  price: number;
  description: string;
  supplier: Supplier;
  customFields: CustomField[];
  images: string[];
  notes: string;
  lastUpdated: string;
  createdAt: string;
  lowStockThreshold: number;
}

export interface Supplier {
  name: string;
  contact: string;
  email: string;
  phone: string;
}

export interface CustomField {
  key: string;
  value: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
}

export interface InventoryStats {
  totalItems: number;
  totalValue: number;
  lowStockCount: number;
  categoryBreakdown: { category: string; count: number }[];
  locationBreakdown: { location: string; count: number }[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type ViewType = 'kanban' | 'list' | 'dashboard';