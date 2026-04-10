import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Package, MapPin, DollarSign, AlertTriangle } from 'lucide-react';
import type { InventoryItem } from '../types';
import { formatCurrency, isLowStock, getStockLevel } from '../utils/helpers';

interface ItemCardProps {
  item: InventoryItem;
  onClick: () => void;
  categoryColor?: string;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onClick, categoryColor }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const stockLevel = getStockLevel(item);
  const lowStock = isLowStock(item);

  const stockLevelColors = {
    low: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    high: 'bg-green-100 text-green-700 border-green-200',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={`
        bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer
        hover:shadow-md transition-all duration-200 group
        ${isDragging ? 'shadow-lg ring-2 ring-primary-400' : ''}
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: categoryColor || '#6B7280' }}
          />
          <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
            {item.name}
          </h3>
        </div>
        {lowStock && (
          <AlertTriangle className="w-4 h-4 text-red-500" />
        )}
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Package className="w-4 h-4 text-gray-400" />
          <span className={lowStock ? 'text-red-600 font-medium' : ''}>
            Qty: {item.quantity}
          </span>
          <span className={`ml-auto px-2 py-0.5 rounded-full text-xs border ${stockLevelColors[stockLevel]}`}>
            {stockLevel === 'low' ? 'Low Stock' : stockLevel === 'medium' ? 'Medium' : 'In Stock'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span>{item.location}</span>
        </div>

        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <span>{formatCurrency(item.price)}</span>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-500">SKU: {item.sku}</p>
      </div>
    </div>
  );
};