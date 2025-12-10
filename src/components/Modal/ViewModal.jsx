import { useEffect, useState } from 'react';
import styles from './Modal.module.css';
import { statusConfig } from '../../data/messages';

function formatDate(dateString) {
  if (!dateString) return 'Not set';
  return new Date(dateString).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export default function ViewModal({ message, onClose, onEdit, onStatusChange }) {
  const [imgError, setImgError] = useState(false);
  
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  
  if (!message) return null;
  
  const status = statusConfig[message.status] || statusConfig.draft;
  
  const timeline = [
    { title: 'Scraped from LinkedIn', date: message.metadata?.scrapedAt, active: true },
    { title: 'Message created', date: message.createdAt, active: true },
    { title: 'Scheduled', date: message.scheduledAt, active: !!message.scheduledAt },
    { title: 'Sent', date: message.sentAt, active: !!message.sentAt },
    { title: 'Opened', date: message.openedAt, active: !!message.openedAt },
    { title: 'Replied', date: message.repliedAt, active: !!message.repliedAt },
  ].filter(item => item.date);
  
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={`${styles.modal} ${styles.modalLarge}`} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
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
            <div className={styles.titleBlock}>
              <div className={styles.companyName}>{message.company.name}</div>
              <h2 className={styles.title}>{message.role}</h2>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {message.location}
                </span>
                <span className={styles.metaItem}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                  {message.salaryRange}
                </span>
                <span 
                  className={styles.statusBadge}
                  style={{ background: status.bgColor, color: status.color }}
                >
                  {status.icon} {status.label}
                </span>
              </div>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        
        {/* Body */}
        <div className={styles.body}>
          {/* AI Analysis */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>AI Analysis</h3>
            <div className={styles.aiBlock}>
              <div className={styles.aiMetric}>
                <div className={styles.aiMetricValue}>{message.aiScore}</div>
                <div className={styles.aiMetricLabel}>Overall Score</div>
              </div>
              <div className={styles.aiMetric}>
                <div className={styles.aiMetricValue}>{message.aiAnalysis?.matchScore || 0}%</div>
                <div className={styles.aiMetricLabel}>Match Score</div>
              </div>
              <div className={styles.aiMetric}>
                <div className={styles.aiMetricValue}>{message.aiAnalysis?.responselikelihood || 0}%</div>
                <div className={styles.aiMetricLabel}>Response Likelihood</div>
              </div>
              <div className={styles.aiMetric}>
                <div className={styles.aiMetricValue}>{message.aiAnalysis?.seniorityFit || 0}%</div>
                <div className={styles.aiMetricLabel}>Seniority Fit</div>
              </div>
            </div>
          </div>
          
          {/* Email */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Email Content</h3>
            <div className={styles.emailSection}>
              <div className={styles.emailRow}>
                <span className={styles.emailLabel}>To</span>
                <span className={styles.emailValue}>{message.email.to}</span>
              </div>
              {message.email.cc && (
                <div className={styles.emailRow}>
                  <span className={styles.emailLabel}>Cc</span>
                  <span className={styles.emailValue}>{message.email.cc}</span>
                </div>
              )}
              <div className={styles.emailRow}>
                <span className={styles.emailLabel}>Subject</span>
                <span className={styles.emailValue}>{message.email.subject}</span>
              </div>
              <div className={styles.emailBody}>{message.email.body}</div>
            </div>
          </div>
          
          {/* Tags */}
          {message.tags.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Tags</h3>
              <div className={styles.tags}>
                {message.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          )}
          
          {/* Timeline */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Timeline</h3>
            <div className={styles.timeline}>
              {timeline.map((item, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={`${styles.timelineDot} ${item.active ? styles.active : ''}`} />
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTitle}>{item.title}</div>
                    <div className={styles.timelineDate}>{formatDate(item.date)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className={styles.footer}>
          <div className={styles.footerLeft}>
            <select 
              className={styles.statusSelect}
              value={message.status}
              onChange={(e) => onStatusChange(message.id, e.target.value)}
            >
              {Object.entries(statusConfig).map(([key, config]) => (
                <option key={key} value={key}>{config.icon} {config.label}</option>
              ))}
            </select>
          </div>
          <div className={styles.footerRight}>
            <button className={styles.btnSecondary} onClick={onClose}>
              Close
            </button>
            <button className={styles.btnPrimary} onClick={() => onEdit(message)}>
              <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
