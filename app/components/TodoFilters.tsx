"use client";

interface TodoFiltersProps {
  currentFilter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  currentSort: 'recent' | 'priority' | 'alphabetical';
  onSortChange: (sort: 'recent' | 'priority' | 'alphabetical') => void;
  onClearCompleted: () => void;
  hasCompleted: boolean;
}

export function TodoFilters({ 
  currentFilter, 
  onFilterChange, 
  currentSort, 
  onSortChange, 
  onClearCompleted,
  hasCompleted 
}: TodoFiltersProps) {
  return (
    <div className="card animate-fade-in">
      <div className="flex flex-col gap-4">
        {/* Filter buttons */}
        <div>
          <div className="text-sm font-medium text-text mb-2">Filter</div>
          <div className="flex gap-2">
            <button
              onClick={() => onFilterChange('all')}
              className={`px-3 py-1.5 rounded-md text-sm transition-all duration-200 ${
                currentFilter === 'all' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface text-muted hover:text-text border border-white/10'
              }`}
            >
              All
            </button>
            <button
              onClick={() => onFilterChange('active')}
              className={`px-3 py-1.5 rounded-md text-sm transition-all duration-200 ${
                currentFilter === 'active' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface text-muted hover:text-text border border-white/10'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => onFilterChange('completed')}
              className={`px-3 py-1.5 rounded-md text-sm transition-all duration-200 ${
                currentFilter === 'completed' 
                  ? 'bg-primary text-white' 
                  : 'bg-surface text-muted hover:text-text border border-white/10'
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Sort options */}
        <div>
          <div className="text-sm font-medium text-text mb-2">Sort by</div>
          <select
            value={currentSort}
            onChange={(e) => onSortChange(e.target.value as 'recent' | 'priority' | 'alphabetical')}
            className="input-field text-sm w-full"
          >
            <option value="recent">Most Recent</option>
            <option value="priority">Priority</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>

        {/* Clear completed */}
        {hasCompleted && (
          <div className="pt-2 border-t border-white/10">
            <button
              onClick={onClearCompleted}
              className="btn-danger w-full"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear Completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
