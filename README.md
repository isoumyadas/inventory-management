# Inventory Management System

A comprehensive inventory management application with drag and drop functionality, built with React, TypeScript, and Node.js.

## Features

- **Multiple Views**: Kanban board (by category or location), List view, and Dashboard with statistics
- **Drag & Drop**: Move items between categories/locations with intuitive drag and drop
- **CRUD Operations**: Full create, read, update, and delete functionality for inventory items
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Comprehensive Item Details**: 
  - Basic info (name, SKU, quantity, price)
  - Category and location assignment
  - Supplier information
  - Custom fields
  - Image uploads
  - Notes and low stock thresholds
- **Dashboard**: Overview with statistics, low stock alerts, and value breakdowns
- **Search & Filter**: Find items quickly with search, category, location, and stock level filters

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Styling**: TailwindCSS
- **Drag & Drop**: @dnd-kit
- **Icons**: Lucide React
- **Data Storage**: JSON files (file-based persistence)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies for all packages:

```bash
npm run install:all
```

Or manually:

```bash
# Root dependencies
npm install

# Backend dependencies
cd backend && npm install

# Frontend dependencies
cd ../frontend && npm install
```

### Running the Application

Start both backend and frontend concurrently:

```bash
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Backend (port 3001)
npm run dev:backend

# Terminal 2 - Frontend (port 5173)
npm run dev:frontend
```

### Accessing the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001/api

## Project Structure

```
inventory-management/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── inventory.ts    # API routes
│   │   ├── utils/
│   │   │   └── dataStore.ts   # JSON file operations
│   │   ├── server.ts          # Express server setup
│   │   └── types.ts           # TypeScript interfaces
│   ├── data/                   # JSON data storage
│   ├── uploads/                # Uploaded images
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── types/              # TypeScript interfaces
│   │   ├── utils/              # Helper functions
│   │   ├── views/              # Page components
│   │   ├── App.tsx             # Main app component
│   │   └── main.tsx            # Entry point
│   └── package.json
└── package.json                # Root package for dev scripts
```

## API Endpoints

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Locations
- `GET /api/locations` - Get all locations
- `POST /api/locations` - Create location
- `PUT /api/locations/:id` - Update location
- `DELETE /api/locations/:id` - Delete location

### Stats
- `GET /api/stats` - Get inventory statistics

### Upload
- `POST /api/upload` - Upload image

## License

MIT