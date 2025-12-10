import { useState, useMemo, useCallback } from 'react';
import { messages as initialMessages } from '../data/messages';

export function useMessages() {
  const [messages, setMessages] = useState(initialMessages);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ status: [], tags: [], company: '' });
  const [sortBy, setSortBy] = useState('createdAt-desc');
  const [selectedIds, setSelectedIds] = useState([]);
  
  // Filter and sort messages
  const filteredMessages = useMemo(() => {
    let result = [...messages];
    
    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(msg => 
        msg.company.name.toLowerCase().includes(query) ||
        msg.role.toLowerCase().includes(query) ||
        msg.email.subject.toLowerCase().includes(query) ||
        msg.recruiter.name.toLowerCase().includes(query) ||
        msg.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Status filter
    if (filters.status.length > 0) {
      result = result.filter(msg => filters.status.includes(msg.status));
    }
    
    // Tags filter
    if (filters.tags.length > 0) {
      result = result.filter(msg => 
        filters.tags.some(tag => msg.tags.includes(tag))
      );
    }
    
    // Company filter
    if (filters.company) {
      result = result.filter(msg => 
        msg.company.name.toLowerCase().includes(filters.company.toLowerCase())
      );
    }
    
    // Sort
    const [field, direction] = sortBy.split('-');
    result.sort((a, b) => {
      let aVal, bVal;
      
      switch (field) {
        case 'aiScore':
          aVal = a.aiScore;
          bVal = b.aiScore;
          break;
        case 'company':
          aVal = a.company.name.toLowerCase();
          bVal = b.company.name.toLowerCase();
          break;
        case 'scheduledAt':
          aVal = a.scheduledAt ? new Date(a.scheduledAt) : new Date(0);
          bVal = b.scheduledAt ? new Date(b.scheduledAt) : new Date(0);
          break;
        case 'status':
          aVal = a.status;
          bVal = b.status;
          break;
        default: // createdAt
          aVal = new Date(a.createdAt);
          bVal = new Date(b.createdAt);
      }
      
      if (direction === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });
    
    return result;
  }, [messages, searchQuery, filters, sortBy]);
  
  // Selection handlers
  const toggleSelect = useCallback((id) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  }, []);
  
  const selectAll = useCallback(() => {
    setSelectedIds(filteredMessages.map(m => m.id));
  }, [filteredMessages]);
  
  const deselectAll = useCallback(() => {
    setSelectedIds([]);
  }, []);
  
  // Message operations
  const updateMessage = useCallback((id, updates) => {
    setMessages(prev => prev.map(msg => 
      msg.id === id 
        ? { 
            ...msg, 
            ...updates,
            email: updates.subject || updates.body || updates.to || updates.cc
              ? { ...msg.email, ...updates }
              : msg.email,
            updatedAt: new Date().toISOString()
          }
        : msg
    ));
  }, []);
  
  const updateStatus = useCallback((id, status) => {
    setMessages(prev => prev.map(msg => 
      msg.id === id 
        ? { ...msg, status, updatedAt: new Date().toISOString() }
        : msg
    ));
  }, []);
  
  const deleteMessages = useCallback((ids) => {
    setMessages(prev => prev.filter(msg => !ids.includes(msg.id)));
    setSelectedIds(prev => prev.filter(id => !ids.includes(id)));
  }, []);
  
  const bulkUpdateStatus = useCallback((status) => {
    setMessages(prev => prev.map(msg => 
      selectedIds.includes(msg.id)
        ? { ...msg, status, updatedAt: new Date().toISOString() }
        : msg
    ));
  }, [selectedIds]);
  
  const bulkSchedule = useCallback((scheduledAt) => {
    setMessages(prev => prev.map(msg => 
      selectedIds.includes(msg.id)
        ? { ...msg, status: 'scheduled', scheduledAt, updatedAt: new Date().toISOString() }
        : msg
    ));
  }, [selectedIds]);
  
  return {
    messages: filteredMessages,
    totalCount: messages.length,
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
  };
}

export default useMessages;
