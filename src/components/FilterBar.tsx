import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import { sanitizeText } from '../utils/security';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  totalProjects: number;
  filteredCount: number;
  onResetFilters: () => void;
}

const STATUS_OPTIONS = [
  { id: 'all', label: 'All Status' },
  { id: 'released', label: 'Released (Ready today)' },
  { id: 'beta', label: 'Beta' },
  { id: 'in_development', label: 'In Development' },
  { id: 'archived', label: 'Archived' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedCategory,
  onCategoryChange,
  categories,
  totalProjects,
  filteredCount,
  onResetFilters,
}) => {
  const isFiltered = searchQuery !== '' || selectedStatus !== 'all' || selectedCategory !== 'all';

  return (
    <div className="py-6 border-b border-stone-200/60 dark:border-stone-800/60">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects, tags, or features... (Press / to focus)"
            aria-label="Search projects"
            className="w-full pl-10 pr-9 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 text-sm focus:outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Select */}
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
            className="px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs font-medium focus:outline-hidden focus:border-amber-500"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Category Select (Dynamic) */}
          {categories.length > 0 && (
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              aria-label="Filter by category"
              className="px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs font-medium focus:outline-hidden focus:border-amber-500"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}

          {/* Reset button if filter is active */}
          {isFiltered && (
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-amber-700 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 transition-colors"
              aria-label="Reset all filters"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Showing count indicator */}
      <div className="mt-3 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
        <div>
          Showing <span className="font-semibold text-stone-900 dark:text-stone-200">{filteredCount}</span> of{' '}
          <span className="font-semibold text-stone-900 dark:text-stone-200">{totalProjects}</span> projects
        </div>
        {isFiltered && filteredCount < totalProjects && (
          <div className="text-[11px] text-amber-600 dark:text-amber-400">
            Filtered view
          </div>
        )}
      </div>
    </div>
  );
};
