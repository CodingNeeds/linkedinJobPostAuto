import { useState } from 'react';
import styles from './Header.module.css';
import { getWorkflowStats } from '../../data/workflows';

export default function Header({ onConnectN8n, isConnected }) {
  const stats = getWorkflowStats();
  
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>AutoMail Studio</span>
            <span className={styles.brandTagline}>Email Automation Hub</span>
          </div>
        </div>
        
        <div className={styles.statsBar}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.totalSent.toLocaleString()}</span>
            <span className={styles.statLabel}>Sent</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.opened.toLocaleString()}</span>
            <span className={styles.statLabel}>Opened</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.replied.toLocaleString()}</span>
            <span className={styles.statLabel}>Replied</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {Math.round((stats.replied / stats.totalSent) * 100)}%
            </span>
            <span className={styles.statLabel}>Reply Rate</span>
          </div>
        </div>
        
        <div className={styles.actions}>
          <button
            className={`${styles.connectBtn} ${isConnected ? styles.connected : ''}`}
            onClick={onConnectN8n}
          >
            <svg className={styles.connectIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isConnected ? (
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </>
              )}
              {isConnected && <polyline points="22 4 12 14.01 9 11.01" />}
            </svg>
            {isConnected ? 'n8n Connected' : 'Connect n8n'}
          </button>
        </div>
      </div>
    </header>
  );
}
