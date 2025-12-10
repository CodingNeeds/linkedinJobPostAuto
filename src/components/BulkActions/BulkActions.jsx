import styles from './BulkActions.module.css';

export default function BulkActions({ 
  selectedCount, 
  onClearSelection, 
  onBulkSend, 
  onBulkSchedule, 
  onBulkDelete,
  onBulkStatusChange 
}) {
  return (
    <div className={`${styles.bulkBar} ${selectedCount > 0 ? styles.visible : ''}`}>
      <div className={styles.count}>
        <span className={styles.countNumber}>{selectedCount}</span>
        <span>selected</span>
      </div>
      
      <div className={styles.actions}>
        <button className={styles.actionBtn} onClick={onBulkSend}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
          <span>Send Now</span>
        </button>
        
        <button className={styles.actionBtn} onClick={onBulkSchedule}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>Schedule</span>
        </button>
        
        <button className={styles.actionBtn} onClick={() => onBulkStatusChange('draft')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          <span>Mark Draft</span>
        </button>
        
        <span className={styles.divider} />
        
        <button className={`${styles.actionBtn} ${styles.danger}`} onClick={onBulkDelete}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          <span>Delete</span>
        </button>
      </div>
      
      <button className={styles.closeBtn} onClick={onClearSelection}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
