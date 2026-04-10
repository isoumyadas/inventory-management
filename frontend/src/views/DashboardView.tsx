import React from 'react';
import { Package, DollarSign, AlertTriangle, TrendingUp, MapPin, Tag } from 'lucide-react';
import type { InventoryItem, InventoryStats, Category, Location } from '../types';
import { formatCurrency } from '../utils/helpers';

interface DashboardViewProps {
  stats: InventoryStats | null;
  items: InventoryItem[];
  categories: Category[];
  locations: Location[];
  onItemClick: (item: InventoryItem) => void;
  onAddItem: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  items,
  categories,
  locations,
  onItemClick,
}) => {
  if (!stats) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading statistics...</p>
      </div>
    );
  }

  const lowStockItems = items.filter((item) => item.quantity <= item.lowStockThreshold);

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    subtitle?: string;
  }> = ({ title, value, icon, color, subtitle }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Items"
          value={stats.totalItems}
          icon={<Package className="w-6 h-6 text-white" />}
          color="bg-primary-500"
        />
        <StatCard
          title="Total Value"
          value={formatCurrency(stats.totalValue)}
          icon={<DollarSign className="w-6 h-6 text-white" />}
          color="bg-green-500"
        />
        <StatCard
          title="Low Stock Items"
          value={stats.lowStockCount}
          icon={<AlertTriangle className="w-6 h-6 text-white" />}
          color="bg-red-500"
          subtitle={stats.lowStockCount > 0 ? 'Needs attention' : 'All good!'}
        />
        <StatCard
          title="Categories"
          value={categories.length}
          icon={<Tag className="w-6 h-6 text-white" />}
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Items by Category</h3>
          <div className="space-y-4">
            {stats.categoryBreakdown.map((item) => {
              const category = categories.find((c) => c.name === item.category);
              const percentage = stats.totalItems > 0
                ? (item.count / stats.totalItems) * 100
                : 0;

              return (
                <div key={item.category} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: category?.color || '#6B7280' }}
                      />
                      <span className="text-gray-700">{item.category}</span>
                    </div>
                    <span className="font-medium text-gray-900">{item.count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: category?.color || '#6B7280',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Location Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Items by Location</h3>
          <div className="space-y-4">
            {stats.locationBreakdown.map((item) => {
              const percentage = stats.totalItems > 0
                ? (item.count / stats.totalItems) * 100
                : 0;

              return (
                <div key={item.location} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{item.location}</span>
                    </div>
                    <span className="font-medium text-gray-900">{item.count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-400 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h3 className="text-lg font-semibold text-gray-900">Low Stock Alert</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onItemClick(item)}
                className="bg-red-50 rounded-lg p-4 cursor-pointer hover:bg-red-100 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <span className="text-sm text-red-600 font-medium">
                    {item.quantity} left
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  Threshold: {item.lowStockThreshold} | {item.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Value by Category */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Value by Category</h3>
        <div className="space-y-4">
          {categories.map((category) => {
            const categoryItems = items.filter((item) => item.category === category.name);
            const categoryValue = categoryItems.reduce(
              (sum, item) => sum + item.quantity * item.price,
              0
            );
            const totalValue = stats.totalValue || 1;
            const percentage = (categoryValue / totalValue) * 100;

            return (
              <div key={category.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-gray-700">{category.name}</span>
                  </div>
                  <span className="font-medium text-gray-900">{formatCurrency(categoryValue)}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: category.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recently Updated</h3>
        <div className="space-y-3">
          {items
            .slice()
            .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
            .slice(0, 5)
            .map((item) => (
              <div
                key={item.id}
                onClick={() => onItemClick(item)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor:
                        categories.find((c) => c.name === item.category)?.color || '#6B7280',
                    }}
                  />
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.category} • {item.location}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{item.quantity} units</p>
                  <p className="text-sm text-gray-500">
                    {new Date(item.lastUpdated).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};