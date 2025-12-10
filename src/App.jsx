import { useState } from 'react';
import styles from './App.module.css';
import './styles/globals.css';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import MasonryGrid from './components/MasonryGrid';
import BulkActions from './components/BulkActions';
import { ViewModal, EditModal } from './components/Modal';

import { useMessages, useN8nConnection } from './hooks';

function App() {
  // Data and filtering
  const {
    messages,
    totalCount,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    selectedIds,
    toggleSelect,
    selectAll,
    deselectAll,
    updateMessage,
    updateStatus,
    deleteMessages,
    bulkUpdateStatus,
    bulkSchedule,
  } = useMessages();
  
  // n8n connection
  const {
    isConnected,
    isConnecting,
    connect,
    disconnect,
  } = useN8nConnection();
  
  // Modal states
  const [viewingMessage, setViewingMessage] = useState(null);
  const [editingMessage, setEditingMessage] = useState(null);
  const [showConnectionModal, setShowConnectionModal] = useState(false);
  const [toast, setToast] = useState(null);
  
  // Toast helper
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  
  // Handlers
  const handleConnectN8n = () => {
    if (isConnected) {
      disconnect();
      showToast('Disconnected from n8n', 'info');
    } else {
      setShowConnectionModal(true);
    }
  };
  
  const handleConfirmConnect = async () => {
    await connect();
    setShowConnectionModal(false);
    showToast('Successfully connected to n8n!', 'success');
  };
  
  const handleView = (message) => {
    setViewingMessage(message);
  };
  
  const handleEdit = (message) => {
    setViewingMessage(null);
    setEditingMessage(message);
  };
  
  const handleSave = (id, updates) => {
    updateMessage(id, updates);
    showToast('Message updated successfully', 'success');
  };
  
  const handleStatusChange = (id, status) => {
    updateStatus(id, status);
    showToast(`Status changed to ${status}`, 'success');
  };
  
  const handleBulkSend = () => {
    bulkUpdateStatus('sent');
    deselectAll();
    showToast(`${selectedIds.length} messages sent`, 'success');
  };
  
  const handleBulkSchedule = () => {
    const scheduledAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    bulkSchedule(scheduledAt);
    deselectAll();
    showToast(`${selectedIds.length} messages scheduled`, 'success');
  };
  
  const handleBulkDelete = () => {
    const count = selectedIds.length;
    deleteMessages(selectedIds);
    showToast(`${count} messages deleted`, 'info');
  };
  
  return (
    <div className={styles.app}>
      <Header 
        onConnectN8n={handleConnectN8n}
        isConnected={isConnected}
      />
      
      <div className={styles.controlBar}>
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by company, role, recruiter..."
        />
      </div>
      
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={messages.length}
        totalCount={totalCount}
        selectedCount={selectedIds.length}
        onSelectAll={selectAll}
        onDeselectAll={deselectAll}
      />
      
      <main className={styles.main}>
        <MasonryGrid
          messages={messages}
          selectedIds={selectedIds}
          onSelect={toggleSelect}
          onView={handleView}
          onEdit={handleEdit}
        />
      </main>
      
      <BulkActions
        selectedCount={selectedIds.length}
        onClearSelection={deselectAll}
        onBulkSend={handleBulkSend}
        onBulkSchedule={handleBulkSchedule}
        onBulkDelete={handleBulkDelete}
        onBulkStatusChange={bulkUpdateStatus}
      />
      
      {/* View Modal */}
      {viewingMessage && (
        <ViewModal
          message={viewingMessage}
          onClose={() => setViewingMessage(null)}
          onEdit={handleEdit}
          onStatusChange={handleStatusChange}
        />
      )}
      
      {/* Edit Modal */}
      {editingMessage && (
        <EditModal
          message={editingMessage}
          onClose={() => setEditingMessage(null)}
          onSave={handleSave}
        />
      )}
      
      {/* Connection Modal */}
      {showConnectionModal && (
        <div className={styles.connectionModal} onClick={() => setShowConnectionModal(false)}>
          <div className={styles.connectionBox} onClick={e => e.stopPropagation()}>
            <div className={styles.connectionIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </div>
            <h3 className={styles.connectionTitle}>Connect to n8n</h3>
            <p className={styles.connectionText}>
              Enter your n8n instance URL to connect your automation workflows. 
              This will enable sending emails and triggering workflows directly from this dashboard.
            </p>
            <input
              type="url"
              className={styles.connectionInput}
              placeholder="https://your-n8n-instance.com"
              defaultValue="https://your-n8n-instance.com"
            />
            <div className={styles.connectionActions}>
              <button 
                className={styles.cancelBtn}
                onClick={() => setShowConnectionModal(false)}
              >
                Cancel
              </button>
              <button 
                className={styles.connectBtn}
                onClick={handleConfirmConnect}
                disabled={isConnecting}
              >
                {isConnecting ? (
                  <>
                    <span className={styles.spinner} />
                    Connecting...
                  </>
                ) : (
                  'Connect'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Toast */}
      {toast && (
        <div className={`${styles.toast} ${styles[toast.type]}`}>
          <svg className={styles.toastIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {toast.type === 'success' ? (
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />
            ) : toast.type === 'error' ? (
              <>
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </>
            ) : (
              <>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </>
            )}
          </svg>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
