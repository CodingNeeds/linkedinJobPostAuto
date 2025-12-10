import { useState } from 'react';
import styles from './MessageCard.module.css';
import { statusConfig } from '../../data/messages';

function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}

function formatScheduledDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

function getScoreLevel(score) {
  if (score >= 80) return 'high';
  if (score >= 60) return 'medium';
  return 'low';
}

function getScoreColor(score) {
  if (score >= 80) return 'var(--color-ai-high)';
  if (score >= 60) return 'var(--color-ai-medium)';
  return 'var(--color-ai-low)';
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export default function MessageCard({ 
  message, 
  isSelected, 
  onSelect, 
  onView, 
  onEdit,
  style 
}) {
  const [imgError, setImgError] = useState(false);
  const status = statusConfig[message.status] || statusConfig.draft;
  
  const handleClick = (e) => {
    if (e.target.closest(`.${styles.selectBox}`) || e.target.closest(`.${styles.actionBtn}`)) {
      return;
    }
    onView(message);
  };
  
  const handleSelect = (e) => {
    e.stopPropagation();
    onSelect(message.id);
  };
  
  return (
    <article 
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={handleClick}
      style={style}
    >
      {/* Selection Checkbox */}
      <button className={styles.selectBox} onClick={handleSelect}>
        {isSelected && (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>
      
      {/* Header */}
      <div className={styles.cardHeader}>
        <div className={styles.companyLogo}>
          {!imgError ? (
            <img 
              src={message.company.logo} 
              alt={message.company.name}
              onError={() => setImgError(true)}
            />
          ) : (
            <span className={styles.fallback}>
              {getInitials(message.company.name)}
            </span>
          )}
        </div>
        <div className={styles.cardInfo}>
          <div className={styles.companyName}>{message.company.name}</div>
          <div className={styles.roleName}>{message.role}</div>
          <div className={styles.meta}>
            <span className={styles.location}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {message.location}
            </span>
            <span className={styles.salary}>{message.salaryRange}</span>
          </div>
        </div>
        <span 
          className={styles.statusBadge}
          style={{ 
            background: status.bgColor, 
            color: status.color 
          }}
        >
          <span>{status.icon}</span>
          <span>{status.label}</span>
        </span>
      </div>
      
      {/* Email Preview */}
      <div className={styles.emailPreview}>
        <div className={styles.emailSubject}>{message.email.subject}</div>
        <div className={styles.emailBody}>{message.email.body}</div>
      </div>
      
      {/* AI Score */}
      <div className={styles.aiScore}>
        <div>
          <div className={styles.aiScoreLabel}>AI Score</div>
          <div className={`${styles.aiScoreValue} ${styles[getScoreLevel(message.aiScore)]}`}>
            {message.aiScore}
          </div>
        </div>
        <div className={styles.aiScoreBar}>
          <div 
            className={styles.aiScoreFill}
            style={{ 
              width: `${message.aiScore}%`,
              background: getScoreColor(message.aiScore)
            }}
          />
        </div>
      </div>
      
      {/* Tags */}
      {message.tags.length > 0 && (
        <div className={styles.tags}>
          {message.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      )}
      
      {/* Scheduled Badge */}
      {message.status === 'scheduled' && message.scheduledAt && (
        <div className={styles.scheduledBadge}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>Scheduled for {formatScheduledDate(message.scheduledAt)}</span>
        </div>
      )}
      
      {/* Footer */}
      <div className={styles.cardFooter}>
        <div className={styles.recruiter}>
          <div className={styles.recruiterAvatar}>
            {getInitials(message.recruiter.name)}
          </div>
          <span className={styles.recruiterName}>{message.recruiter.name}</span>
        </div>
        
        <div className={styles.actions}>
          <button 
            className={styles.actionBtn} 
            onClick={(e) => { e.stopPropagation(); onEdit(message); }}
            title="Edit"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button 
            className={styles.actionBtn} 
            onClick={(e) => { e.stopPropagation(); onView(message); }}
            title="View"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
        
        <span className={styles.timestamp}>{formatDate(message.createdAt)}</span>
      </div>
    </article>
  );
}
