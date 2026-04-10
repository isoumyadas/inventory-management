import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import {
  getItems, getItem, createItem, updateItem, deleteItem,
  getCategories, saveCategories,
  getLocations, saveLocations,
} from '../utils/dataStore';
import { ApiResponse, InventoryItem, Category, Location } from '../types';

const router = Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: path.join(__dirname, '../../uploads'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  },
});

// Serve uploaded images
router.use('/uploads', require('express').static(path.join(__dirname, '../../uploads')));

// ============ ITEMS ============

// GET all items
router.get('/items', (req: Request, res: Response) => {
  try {
    const items = getItems();
    res.json({ success: true, data: items } as ApiResponse<InventoryItem[]>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch items' } as ApiResponse<null>);
  }
});

// GET single item
router.get('/items/:id', (req: Request, res: Response) => {
  try {
    const item = getItem(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found' } as ApiResponse<null>);
    }
    res.json({ success: true, data: item } as ApiResponse<InventoryItem>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch item' } as ApiResponse<null>);
  }
});

// POST create item
router.post('/items', (req: Request, res: Response) => {
  try {
    const newItem = createItem(req.body);
    res.status(201).json({ success: true, data: newItem } as ApiResponse<InventoryItem>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create item' } as ApiResponse<null>);
  }
});

// PUT update item
router.put('/items/:id', (req: Request, res: Response) => {
  try {
    const updated = updateItem(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Item not found' } as ApiResponse<null>);
    }
    res.json({ success: true, data: updated } as ApiResponse<InventoryItem>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update item' } as ApiResponse<null>);
  }
});

// DELETE item
router.delete('/items/:id', (req: Request, res: Response) => {
  try {
    const deleted = deleteItem(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Item not found' } as ApiResponse<null>);
    }
    res.json({ success: true, message: 'Item deleted successfully' } as ApiResponse<null>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete item' } as ApiResponse<null>);
  }
});

// POST upload image
router.post('/upload', upload.single('image'), (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded' } as ApiResponse<null>);
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ success: true, data: { url: imageUrl } } as ApiResponse<{ url: string }>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to upload image' } as ApiResponse<null>);
  }
});

// ============ CATEGORIES ============

// GET all categories
router.get('/categories', (req: Request, res: Response) => {
  try {
    const categories = getCategories();
    res.json({ success: true, data: categories } as ApiResponse<Category[]>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch categories' } as ApiResponse<null>);
  }
});

// POST create category
router.post('/categories', (req: Request, res: Response) => {
  try {
    const categories = getCategories();
    const newCategory: Category = {
      id: Date.now().toString(),
      ...req.body,
    };
    categories.push(newCategory);
    saveCategories(categories);
    res.status(201).json({ success: true, data: newCategory } as ApiResponse<Category>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create category' } as ApiResponse<null>);
  }
});

// PUT update category
router.put('/categories/:id', (req: Request, res: Response) => {
  try {
    const categories = getCategories();
    const index = categories.findIndex(c => c.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Category not found' } as ApiResponse<null>);
    }
    categories[index] = { ...categories[index], ...req.body };
    saveCategories(categories);
    res.json({ success: true, data: categories[index] } as ApiResponse<Category>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update category' } as ApiResponse<null>);
  }
});

// DELETE category
router.delete('/categories/:id', (req: Request, res: Response) => {
  try {
    const categories = getCategories();
    const filtered = categories.filter(c => c.id !== req.params.id);
    if (filtered.length === categories.length) {
      return res.status(404).json({ success: false, error: 'Category not found' } as ApiResponse<null>);
    }
    saveCategories(filtered);
    res.json({ success: true, message: 'Category deleted' } as ApiResponse<null>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete category' } as ApiResponse<null>);
  }
});

// ============ LOCATIONS ============

// GET all locations
router.get('/locations', (req: Request, res: Response) => {
  try {
    const locations = getLocations();
    res.json({ success: true, data: locations } as ApiResponse<Location[]>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch locations' } as ApiResponse<null>);
  }
});

// POST create location
router.post('/locations', (req: Request, res: Response) => {
  try {
    const locations = getLocations();
    const newLocation: Location = {
      id: Date.now().toString(),
      ...req.body,
    };
    locations.push(newLocation);
    saveLocations(locations);
    res.status(201).json({ success: true, data: newLocation } as ApiResponse<Location>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to create location' } as ApiResponse<null>);
  }
});

// PUT update location
router.put('/locations/:id', (req: Request, res: Response) => {
  try {
    const locations = getLocations();
    const index = locations.findIndex(l => l.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Location not found' } as ApiResponse<null>);
    }
    locations[index] = { ...locations[index], ...req.body };
    saveLocations(locations);
    res.json({ success: true, data: locations[index] } as ApiResponse<Location>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update location' } as ApiResponse<null>);
  }
});

// DELETE location
router.delete('/locations/:id', (req: Request, res: Response) => {
  try {
    const locations = getLocations();
    const filtered = locations.filter(l => l.id !== req.params.id);
    if (filtered.length === locations.length) {
      return res.status(404).json({ success: false, error: 'Location not found' } as ApiResponse<null>);
    }
    saveLocations(filtered);
    res.json({ success: true, message: 'Location deleted' } as ApiResponse<null>);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete location' } as ApiResponse<null>);
  }
});

// ============ STATS ============

router.get('/stats', (req: Request, res: Response) => {
  try {
    const items = getItems();
    const categories = getCategories();
    const locations = getLocations();

    const totalItems = items.length;
    const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const lowStockCount = items.filter(item => item.quantity <= item.lowStockThreshold).length;

    const categoryBreakdown = categories.map(cat => ({
      category: cat.name,
      count: items.filter(item => item.category === cat.name).length,
    }));

    const locationBreakdown = locations.map(loc => ({
      location: loc.name,
      count: items.filter(item => item.location === loc.name).length,
    }));

    res.json({
      success: true,
      data: {
        totalItems,
        totalValue,
        lowStockCount,
        categoryBreakdown,
        locationBreakdown,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch stats' } as ApiResponse<null>);
  }
});

export default router;