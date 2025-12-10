import styles from './MasonryGrid.module.css';
import MessageCard from '../MessageCard';

export default function MasonryGrid({ 
  messages, 
  selectedIds, 
  onSelect, 
  onView, 
  onEdit,
  isLoading 
}) {
  if (isLoading) {
    return (
      <div className={styles.masonry}>
        {Array.from({ length: 12 }).map((_, i) => {
          const heights = [styles.skeletonCard, styles.skeletonCardTall, styles.skeletonCardShort];
          return (
            <div 
              key={i} 
              className={`${styles.skeleton} ${heights[i % 3]}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          );
        })}
      </div>
    );
  }
  
  if (messages.length === 0) {
    return (
      <div className={styles.masonry}>
        <div className={styles.emptyState}>
          <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <line x1="9" y1="10" x2="15" y2="10" />
          </svg>
          <h3 className={styles.emptyTitle}>No messages found</h3>
          <p className={styles.emptyText}>
            Try adjusting your filters or search terms to find what you're looking for.
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={styles.masonry}>
      {messages.map((message, index) => (
        <MessageCard
          key={message.id}
          message={message}
          isSelected={selectedIds.includes(message.id)}
          onSelect={onSelect}
          onView={onView}
          onEdit={onEdit}
          style={{ animationDelay: `${index * 0.03}s` }}
        />
      ))}
    </div>
  );
}
