import React from 'react';
import { LayoutDashboard, LayoutGrid, List, Plus } from 'lucide-react';
import type { ViewType } from '../types';

interface HeaderProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onAddItem: () => void;
  groupBy: 'category' | 'location';
  onGroupByChange: (groupBy: 'category' | 'location') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  onAddItem,
  groupBy,
  onGroupByChange,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">I</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">
              Inventory Manager
            </h1>
          </div>

          {/* View Toggles */}
          <div className="flex items-center gap-2">
            {currentView === 'kanban' && (
              <div className="flex items-center bg-gray-100 rounded-lg p-1 mr-2">
                <button
                  onClick={() => onGroupByChange('category')}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    groupBy === 'category'
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  By Category
                </button>
                <button
                  onClick={() => onGroupByChange('location')}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    groupBy === 'location'
                      ? 'bg-white text-primary-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  By Location
                </button>
              </div>
            )}

            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onViewChange('dashboard')}
                className={`p-2 rounded-md transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
                title="Dashboard"
              >
                <LayoutDashboard className="w-5 h-5" />
              </button>
              <button
                onClick={() => onViewChange('kanban')}
                className={`p-2 rounded-md transition-colors ${
                  currentView === 'kanban'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
                title="Kanban Board"
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => onViewChange('list')}
                className={`p-2 rounded-md transition-colors ${
                  currentView === 'list'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
                title="List View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Add Item Button */}
            <button
              onClick={onAddItem}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Add Item</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};