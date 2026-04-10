import React, { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import type { InventoryItem, Category, Location } from '../types';
import { ItemCard } from '../components/ItemCard';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface KanbanViewProps {
  items: InventoryItem[];
  categories: Category[];
  locations: Location[];
  groupBy: 'category' | 'location';
  onItemMove: (itemId: string, newGroup: string) => void;
  onItemClick: (item: InventoryItem) => void;
  onAddItem: () => void;
}

interface DroppableColumnProps {
  id: string;
  name: string;
  color?: string;
  children: React.ReactNode;
  itemCount: number;
}

const DroppableColumn: React.FC<DroppableColumnProps> = ({ id, name, color, children, itemCount }) => {
  const { setNodeRef, isOver } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`bg-gray-50 rounded-xl p-4 min-h-[200px] transition-all ${
        isOver ? 'ring-2 ring-primary-400 bg-primary-50' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {color && (
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: color }}
            />
          )}
          <h3 className="font-semibold text-gray-900">{name}</h3>
          <span className="px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full text-sm">
            {itemCount}
          </span>
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
};

export const KanbanView: React.FC<KanbanViewProps> = ({
  items,
  categories,
  locations,
  groupBy,
  onItemMove,
  onItemClick,
  onAddItem,
}) => {
  const [activeItem, setActiveItem] = useState<InventoryItem | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    })
  );

  const groups = groupBy === 'category' ? categories : locations;
  const groupKey = groupBy === 'category' ? 'category' : 'location';

  const getGroupColor = (groupName: string): string | undefined => {
    if (groupBy === 'category') {
      return categories.find((c) => c.name === groupName)?.color;
    }
    return undefined;
  };

  const handleDragStart = (event: { active: { id: string } }) => {
    const item = items.find((i) => i.id === event.active.id);
    setActiveItem(item || null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { over } = event;
    if (!over) return;

    const overId = over.id as string;

    // Check if dragging over a column
    const groupNames = groups.map((g) => g.name);
    if (groupNames.includes(overId)) {
      // Moving to a new group
      const activeId = event.active.id as string;
      const item = items.find((i) => i.id === activeId);
      if (item && item[groupBy === 'category' ? 'category' : 'location'] !== overId) {
        // Preview the move
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveItem(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const groupNames = groups.map((g) => g.name);

    // Check if dropped on a column
    if (groupNames.includes(overId)) {
      onItemMove(activeId, overId);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {groups.map((group) => {
          const groupItems = items.filter(
            (item) =>
              item[groupKey as keyof InventoryItem] === group.name
          );

          return (
            <DroppableColumn
              key={group.id}
              id={group.name}
              name={group.name}
              color={groupBy === 'category' ? (group as Category).color : undefined}
              itemCount={groupItems.length}
            >
              <SortableContext
                items={groupItems.map((i) => i.id)}
                strategy={rectSortingStrategy}
              >
                {groupItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onClick={() => onItemClick(item)}
                    categoryColor={getGroupColor(
                      groupBy === 'category' ? item.category : item.category
                    )}
                  />
                ))}
              </SortableContext>

              <button
                onClick={() => onAddItem()}
                className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-500 hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span className="text-sm">Add Item</span>
              </button>
            </DroppableColumn>
          );
        })}
      </div>

      <DragOverlay>
        {activeItem ? (
          <div className="opacity-90">
            <ItemCard
              item={activeItem}
              onClick={() => {}}
              categoryColor={getGroupColor(activeItem.category)}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};