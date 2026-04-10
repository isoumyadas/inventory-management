import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ItemForm } from './components/ItemForm';
import { ItemDetail } from './components/ItemDetail';
import { Modal } from './components/Modal';
import { KanbanView } from './views/KanbanView';
import { ListView } from './views/ListView';
import { DashboardView } from './views/DashboardView';
import { useItems, useCategories, useLocations, useStats } from './hooks/useInventory';
import type { InventoryItem, ViewType } from './types';

function App() {
  const [view, setView] = useState<ViewType>('kanban');
  const [groupBy, setGroupBy] = useState<'category' | 'location'>('category');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  const { items, loading: itemsLoading, createItem, updateItem, deleteItem, refetch: refetchItems } = useItems();
  const { categories, loading: categoriesLoading } = useCategories();
  const { locations, loading: locationsLoading } = useLocations();
  const { stats, refetch: refetchStats } = useStats();

  const handleAddItem = useCallback(() => {
    setEditingItem(null);
    setIsFormOpen(true);
  }, []);

  const handleEditItem = useCallback(() => {
    if (selectedItem) {
      setEditingItem(selectedItem);
      setSelectedItem(null);
      setIsFormOpen(true);
    }
  }, [selectedItem]);

  const handleSaveItem = useCallback(async (itemData: Omit<InventoryItem, 'id' | 'createdAt' | 'lastUpdated'>) => {
    try {
      if (editingItem) {
        await updateItem(editingItem.id, itemData);
      } else {
        await createItem(itemData);
      }
      setIsFormOpen(false);
      setEditingItem(null);
      refetchItems();
      refetchStats();
    } catch (error) {
      console.error('Failed to save item:', error);
    }
  }, [editingItem, createItem, updateItem, refetchItems, refetchStats]);

  const handleDeleteItem = useCallback(async () => {
    if (selectedItem && window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(selectedItem.id);
        setSelectedItem(null);
        refetchItems();
        refetchStats();
      } catch (error) {
        console.error('Failed to delete item:', error);
      }
    }
  }, [selectedItem, deleteItem, refetchItems, refetchStats]);

  const handleItemMove = useCallback(async (itemId: string, newGroup: string) => {
    try {
      const updates = groupBy === 'category'
        ? { category: newGroup }
        : { location: newGroup };
      await updateItem(itemId, updates);
      refetchItems();
      refetchStats();
    } catch (error) {
      console.error('Failed to move item:', error);
    }
  }, [groupBy, updateItem, refetchItems, refetchStats]);

  const loading = itemsLoading || categoriesLoading || locationsLoading;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading inventory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header
        currentView={view}
        onViewChange={setView}
        onAddItem={handleAddItem}
        groupBy={groupBy}
        onGroupByChange={setGroupBy}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'dashboard' && (
          <DashboardView
            stats={stats}
            items={items}
            categories={categories}
            locations={locations}
            onItemClick={setSelectedItem}
            onAddItem={handleAddItem}
          />
        )}

        {view === 'kanban' && (
          <KanbanView
            items={items}
            categories={categories}
            locations={locations}
            groupBy={groupBy}
            onItemMove={handleItemMove}
            onItemClick={setSelectedItem}
            onAddItem={handleAddItem}
          />
        )}

        {view === 'list' && (
          <ListView
            items={items}
            categories={categories}
            locations={locations}
            onItemClick={setSelectedItem}
            onAddItem={handleAddItem}
          />
        )}
      </main>

      {/* Item Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        title={editingItem ? 'Edit Item' : 'Add New Item'}
        size="lg"
      >
        <ItemForm
          item={editingItem}
          categories={categories}
          locations={locations}
          onSave={handleSaveItem}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingItem(null);
          }}
        />
      </Modal>

      {/* Item Detail Modal */}
      <ItemDetail
        item={selectedItem}
        categories={categories}
        isOpen={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        onEdit={handleEditItem}
        onDelete={handleDeleteItem}
      />
    </div>
  );
}

export default App;