import fs from 'fs';
import path from 'path';
import { InventoryItem, Category, Location } from '../types';

const DATA_DIR = path.join(__dirname, '../../data');
const ITEMS_FILE = path.join(DATA_DIR, 'items.json');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');
const LOCATIONS_FILE = path.join(DATA_DIR, 'locations.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize with default data if files don't exist
const defaultCategories: Category[] = [
  { id: '1', name: 'Electronics', color: '#3B82F6' },
  { id: '2', name: 'Furniture', color: '#10B981' },
  { id: '3', name: 'Office Supplies', color: '#F59E0B' },
  { id: '4', name: 'Equipment', color: '#8B5CF6' },
];

const defaultLocations: Location[] = [
  { id: '1', name: 'Warehouse A', description: 'Main storage area' },
  { id: '2', name: 'Warehouse B', description: 'Secondary storage' },
  { id: '3', name: 'Office', description: 'Office supplies storage' },
  { id: '4', name: 'Showroom', description: 'Display area' },
];

const defaultItems: InventoryItem[] = [
  {
    id: '1',
    name: 'Laptop Pro 15"',
    sku: 'LAP-001',
    quantity: 25,
    category: 'Electronics',
    location: 'Warehouse A',
    price: 1299.99,
    description: 'High-performance laptop with 16GB RAM',
    supplier: { name: 'TechSupplier Inc', contact: 'John Doe', email: 'john@techsupplier.com', phone: '+1-555-0100' },
    customFields: [{ key: 'Warranty', value: '2 years' }],
    images: [],
    notes: 'Popular item during back-to-school season',
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    lowStockThreshold: 10,
  },
  {
    id: '2',
    name: 'Office Chair',
    sku: 'CHR-002',
    quantity: 50,
    category: 'Furniture',
    location: 'Warehouse B',
    price: 299.99,
    description: 'Ergonomic office chair with lumbar support',
    supplier: { name: 'Furniture Plus', contact: 'Jane Smith', email: 'jane@furnitureplus.com', phone: '+1-555-0200' },
    customFields: [{ key: 'Color', value: 'Black' }],
    images: [],
    notes: '',
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    lowStockThreshold: 20,
  },
  {
    id: '3',
    name: 'Wireless Mouse',
    sku: 'MOU-003',
    quantity: 8,
    category: 'Electronics',
    location: 'Office',
    price: 49.99,
    description: 'Wireless optical mouse with USB receiver',
    supplier: { name: 'TechSupplier Inc', contact: 'John Doe', email: 'john@techsupplier.com', phone: '+1-555-0100' },
    customFields: [],
    images: [],
    notes: 'Low stock - reorder needed',
    lastUpdated: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    lowStockThreshold: 15,
  },
];

function readJsonFile<T>(filePath: string, defaultValue: T): T {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return defaultValue;
  }
}

function writeJsonFile<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    throw error;
  }
}

// Items
export const getItems = (): InventoryItem[] => readJsonFile(ITEMS_FILE, defaultItems);
export const getItem = (id: string): InventoryItem | undefined => getItems().find(item => item.id === id);
export const saveItems = (items: InventoryItem[]): void => writeJsonFile(ITEMS_FILE, items);

export const createItem = (item: Omit<InventoryItem, 'id' | 'createdAt' | 'lastUpdated'>): InventoryItem => {
  const items = getItems();
  const newItem: InventoryItem = {
    ...item,
    id: generateId(),
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toISOString(),
  };
  items.push(newItem);
  saveItems(items);
  return newItem;
};

export const updateItem = (id: string, updates: Partial<InventoryItem>): InventoryItem | null => {
  const items = getItems();
  const index = items.findIndex(item => item.id === id);
  if (index === -1) return null;

  items[index] = {
    ...items[index],
    ...updates,
    lastUpdated: new Date().toISOString(),
  };
  saveItems(items);
  return items[index];
};

export const deleteItem = (id: string): boolean => {
  const items = getItems();
  const filtered = items.filter(item => item.id !== id);
  if (filtered.length === items.length) return false;
  saveItems(filtered);
  return true;
};

// Categories
export const getCategories = (): Category[] => readJsonFile(CATEGORIES_FILE, defaultCategories);
export const saveCategories = (categories: Category[]): void => writeJsonFile(CATEGORIES_FILE, categories);

// Locations
export const getLocations = (): Location[] => readJsonFile(LOCATIONS_FILE, defaultLocations);
export const saveLocations = (locations: Location[]): void => writeJsonFile(LOCATIONS_FILE, locations);

// Helper
const generateId = (): string => Date.now().toString(36) + Math.random().toString(36).substr(2);