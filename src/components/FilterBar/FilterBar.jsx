import styles from './FilterBar.module.css';
import { statusConfig, filterOptions, sortOptions } from '../../data/messages';

export default function FilterBar({
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  selectedCount,
  onSelectAll,
  onDeselectAll,
  onBulkAction,
}) {
  const activeFiltersCount = Object.values(filters).filter(v => v && v.length > 0).length;
  
  const handleStatusFilter = (status) => {
    const currentStatuses = filters.status || [];
    const newStatuses = currentStatuses.includes(status)
      ? currentStatuses.filter(s => s !== status)
      : [...currentStatuses, status];
    onFilterChange({ ...filters, status: newStatuses });
  };
  
  const clearFilters = () => {
    onFilterChange({ status: [], tags: [], company: '' });
  };
  
  return (
    <div className={styles.toolbar}>
      <div className={styles.left}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Status</span>
          <div className={styles.filterChips}>
            {Object.entries(statusConfig).slice(0, 6).map(([key, config]) => (
              <button
                key={key}
                className={`${styles.chip} ${filters.status?.includes(key) ? styles.active : ''}`}
                onClick={() => handleStatusFilter(key)}
              >
                <span>{config.icon}</span>
                <span>{config.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        {activeFiltersCount > 0 && (
          <>
            <span className={styles.divider} />
            <button className={styles.clearFilters} onClick={clearFilters}>
              Clear all filters
            </button>
          </>
        )}
      </div>
      
      <div className={styles.right}>
        <span className={styles.resultCount}>
          Showing <strong>{resultCount}</strong> of {totalCount}
        </span>
        
        <span className={styles.divider} />
        
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Sort by</span>
          <select 
            className={styles.select}
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        
        <span className={styles.divider} />
        
        <button
          className={`${styles.iconBtn} ${selectedCount > 0 ? styles.active : ''}`}
          onClick={selectedCount > 0 ? onDeselectAll : onSelectAll}
          title={selectedCount > 0 ? 'Deselect all' : 'Select all'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {selectedCount > 0 ? (
              <>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="m9 12 2 2 4-4" />
              </>
            ) : (
              <rect x="3" y="3" width="18" height="18" rx="2" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
