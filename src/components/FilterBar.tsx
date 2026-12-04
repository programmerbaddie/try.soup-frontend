import React from 'react';
import { Search, X, LayoutGrid, List, Tag as TagIcon } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedTag: string;
  onTagChange: (tag: string) => void;
  categories: { name: string; count: number }[];
  tags: { name: string; count: number }[];
  statuses: { id: string; label: string; count: number }[];
  viewMode: 'grid' | 'table';
  onViewModeChange: (mode: 'grid' | 'table') => void;
  totalProjects: number;
  filteredCount: number;
  onResetFilters: () => void;
}

function getStatusDotClass(statusId: string): string {
  switch (statusId) {
    case 'released':
      return 'bg-emerald-500';
    case 'beta':
      return 'bg-amber-500';
    case 'in_development':
      return 'bg-sky-500';
    default:
      return 'bg-stone-400';
  }
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedCategory,
  onCategoryChange,
  selectedTag,
  onTagChange,
  categories,
  tags,
  statuses,
  viewMode,
  onViewModeChange,
  totalProjects,
  filteredCount,
  onResetFilters,
}) => {
  const isFiltered =
    searchQuery !== '' ||
    selectedStatus !== 'all' ||
    selectedCategory !== 'all' ||
    selectedTag !== 'all';

  return (
    <div className="py-6 border-b border-stone-200/60 dark:border-stone-800/60 space-y-4">
      {/* Search Bar + Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects, tags, features, or CLI commands... (/)"
            aria-label="Search projects"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 text-sm focus:outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Tag Select, Reset & View Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {tags.length > 0 && (
            <select
              value={selectedTag}
              onChange={(e) => onTagChange(e.target.value)}
              aria-label="Filter by tag"
              className="px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs font-medium focus:outline-hidden focus:border-amber-500 cursor-pointer shadow-2xs"
            >
              <option value="all">All Tags</option>
              {tags.map((t) => (
                <option key={t.name} value={t.name}>
                  #{t.name} ({t.count})
                </option>
              ))}
            </select>
          )}

          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 transition-colors cursor-pointer"
              aria-label="Reset all filters"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          {/* View Mode Toggle (Grid vs Table) */}
          <div className="flex items-center border border-stone-200 dark:border-stone-800 rounded-xl bg-white dark:bg-stone-900 p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              title="Card Grid View"
              aria-label="Switch to Card Grid View"
              aria-pressed={viewMode === 'grid'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              title="Compact Table View"
              aria-label="Switch to Compact Table View"
              aria-pressed={viewMode === 'table'}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Status Filter Pills (1-click clarity for "Ready today") */}
      {statuses.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs" role="group" aria-label="Filter by availability status">
          <button
            type="button"
            onClick={() => onStatusChange('all')}
            aria-pressed={selectedStatus === 'all'}
            className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-colors cursor-pointer ${
              selectedStatus === 'all'
                ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-950 font-semibold shadow-xs'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            All Statuses ({totalProjects})
          </button>

          {statuses.map((opt) => {
            const active = selectedStatus.toLowerCase() === opt.id.toLowerCase();
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onStatusChange(opt.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-950 font-semibold shadow-xs'
                    : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${getStatusDotClass(opt.id)}`} aria-hidden="true" />
                <span>{opt.label}</span>
                <span className="opacity-70">({opt.count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Category Pills Bar */}
      {categories.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-950 font-semibold shadow-xs'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            All Disciplines ({totalProjects})
          </button>

          {categories.map((cat) => {
            const active = selectedCategory.toLowerCase() === cat.name.toLowerCase();
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => onCategoryChange(cat.name)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-950 font-semibold shadow-xs'
                    : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            );
          })}
        </div>
      )}

      {/* Active Filter Badges (e.g. active tag) */}
      {selectedTag !== 'all' && (
        <div className="flex items-center gap-2 text-xs pt-1">
          <span className="text-stone-500">Filtered by tag:</span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-300 font-mono text-xs font-semibold">
            <TagIcon className="w-3 h-3 text-amber-600" />
            #{selectedTag}
            <button
              type="button"
              onClick={() => onTagChange('all')}
              className="ml-1 text-amber-700 hover:text-amber-950 dark:hover:text-white cursor-pointer"
              title="Remove tag filter"
              aria-label="Remove tag filter"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        </div>
      )}

      {/* Showing count indicator */}
      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-1">
        <div>
          Showing <span className="font-semibold text-stone-900 dark:text-stone-200">{filteredCount}</span> of{' '}
          <span className="font-semibold text-stone-900 dark:text-stone-200">{totalProjects}</span> projects
        </div>
        {isFiltered && (
          <div className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
            Filtered results
          </div>
        )}
      </div>
    </div>
  );
};
