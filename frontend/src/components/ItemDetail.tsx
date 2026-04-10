import React from 'react';
import { Package, MapPin, DollarSign, AlertTriangle, Building2, Mail, Phone, Tag, Calendar } from 'lucide-react';
import type { InventoryItem, Category } from '../types';
import { formatCurrency, formatDate, isLowStock } from '../utils/helpers';
import { Modal } from './Modal';

interface ItemDetailProps {
  item: InventoryItem | null;
  categories: Category[];
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const ItemDetail: React.FC<ItemDetailProps> = ({
  item,
  categories,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}) => {
  if (!item) return null;

  const category = categories.find((c) => c.name === item.category);
  const lowStock = isLowStock(item);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={item.name} size="lg">
      <div className="space-y-6">
        {/* Images */}
        {item.images.length > 0 && (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {item.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${item.name} ${index + 1}`}
                className="w-32 h-32 object-cover rounded-lg border border-gray-200 flex-shrink-0"
              />
            ))}
          </div>
        )}

        {/* Basic Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Quantity</p>
              <p className={`font-medium ${lowStock ? 'text-red-600' : 'text-gray-900'}`}>
                {item.quantity} {lowStock && <AlertTriangle className="w-4 h-4 inline text-red-500" />}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Price</p>
              <p className="font-medium text-gray-900">{formatCurrency(item.price)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: category?.color || '#6B7280' }}
            />
            <div>
              <p className="text-sm text-gray-500">Category</p>
              <p className="font-medium text-gray-900">{item.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-gray-900">{item.location}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        {item.description && (
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Description</h4>
            <p className="text-gray-600">{item.description}</p>
          </div>
        )}

        {/* Supplier */}
        {item.supplier.name && (
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Supplier</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{item.supplier.name}</span>
              </div>
              {item.supplier.contact && (
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{item.supplier.contact}</span>
                </div>
              )}
              {item.supplier.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <a href={`mailto:${item.supplier.email}`} className="text-primary-600 hover:underline">
                    {item.supplier.email}
                  </a>
                </div>
              )}
              {item.supplier.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a href={`tel:${item.supplier.phone}`} className="text-primary-600 hover:underline">
                    {item.supplier.phone}
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Custom Fields */}
        {item.customFields.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Custom Fields</h4>
            <div className="grid grid-cols-2 gap-2">
              {item.customFields.map((field, index) => (
                <div key={index} className="bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-500">{field.key}:</span>{' '}
                  <span className="text-gray-900">{field.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {item.notes && (
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
            <p className="text-gray-600 bg-gray-50 rounded-lg p-3">{item.notes}</p>
          </div>
        )}

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-500 border-t border-gray-200 pt-4">
          <div className="flex items-center gap-1">
            <Tag className="w-4 h-4" />
            <span>SKU: {item.sku}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>Created: {formatDate(item.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>Updated: {formatDate(item.lastUpdated)}</span>
          </div>
          <div className="ml-auto">
            <span className={`px-2 py-1 rounded-full text-xs ${lowStock ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
              {lowStock ? 'Low Stock' : 'In Stock'}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={onDelete}
            className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50"
          >
            Delete
          </button>
          <button
            onClick={onEdit}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Edit Item
          </button>
        </div>
      </div>
    </Modal>
  );
};