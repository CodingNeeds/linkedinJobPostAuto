import { useEffect, useState } from 'react';
import styles from './Modal.module.css';
import editStyles from './EditModal.module.css';
import { statusConfig } from '../../data/messages';

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export default function EditModal({ message, onClose, onSave }) {
  const [imgError, setImgError] = useState(false);
  const [formData, setFormData] = useState({
    subject: message?.email?.subject || '',
    body: message?.email?.body || '',
    to: message?.email?.to || '',
    cc: message?.email?.cc || '',
    status: message?.status || 'draft',
    scheduledAt: message?.scheduledAt ? new Date(message.scheduledAt).toISOString().slice(0, 16) : '',
    tags: message?.tags || [],
  });
  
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
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSave = () => {
    onSave(message.id, formData);
    onClose();
  };
  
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
              <h2 className={styles.title}>Edit Message</h2>
              <div className={styles.meta}>
                <span className={styles.metaItem}>{message.role}</span>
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
          {/* Status & Schedule */}
          <div className={editStyles.row}>
            <div className={editStyles.field}>
              <label className={editStyles.label}>Status</label>
              <select 
                className={editStyles.select}
                value={formData.status}
                onChange={(e) => handleChange('status', e.target.value)}
              >
                {Object.entries(statusConfig).map(([key, config]) => (
                  <option key={key} value={key}>{config.icon} {config.label}</option>
                ))}
              </select>
            </div>
            <div className={editStyles.field}>
              <label className={editStyles.label}>Schedule Send</label>
              <input
                type="datetime-local"
                className={editStyles.input}
                value={formData.scheduledAt}
                onChange={(e) => handleChange('scheduledAt', e.target.value)}
              />
            </div>
          </div>
          
          {/* Recipients */}
          <div className={editStyles.row}>
            <div className={editStyles.field}>
              <label className={editStyles.label}>To</label>
              <input
                type="email"
                className={editStyles.input}
                value={formData.to}
                onChange={(e) => handleChange('to', e.target.value)}
                placeholder="recipient@company.com"
              />
            </div>
            <div className={editStyles.field}>
              <label className={editStyles.label}>CC (optional)</label>
              <input
                type="email"
                className={editStyles.input}
                value={formData.cc}
                onChange={(e) => handleChange('cc', e.target.value)}
                placeholder="cc@company.com"
              />
            </div>
          </div>
          
          {/* Subject */}
          <div className={editStyles.field}>
            <label className={editStyles.label}>Subject</label>
            <input
              type="text"
              className={editStyles.input}
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Email subject line"
            />
          </div>
          
          {/* Body */}
          <div className={editStyles.field}>
            <label className={editStyles.label}>Message Body</label>
            <textarea
              className={editStyles.textarea}
              value={formData.body}
              onChange={(e) => handleChange('body', e.target.value)}
              placeholder="Write your email message here..."
              rows={12}
            />
          </div>
          
          {/* AI Suggestions */}
          <div className={editStyles.aiSuggestions}>
            <div className={editStyles.aiHeader}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span>AI Suggestions</span>
            </div>
            <div className={editStyles.suggestions}>
              <button className={editStyles.suggestionBtn}>Improve tone</button>
              <button className={editStyles.suggestionBtn}>Make shorter</button>
              <button className={editStyles.suggestionBtn}>Add call-to-action</button>
              <button className={editStyles.suggestionBtn}>Personalize more</button>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className={styles.footer}>
          <div className={styles.footerLeft}>
            <button className={`${styles.btn} ${styles.btnDanger}`}>
              <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Delete
            </button>
          </div>
          <div className={styles.footerRight}>
            <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={onClose}>
              Cancel
            </button>
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleSave}>
              <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
