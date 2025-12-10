import { useState, useCallback } from 'react';
import { n8nConfig } from '../data/workflows';

export function useN8nConnection() {
  const [isConnected, setIsConnected] = useState(n8nConfig.connected);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  
  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);
    
    // Simulate connection attempt
    // In production, this would hit the actual n8n API
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate successful connection
      setIsConnected(true);
      n8nConfig.connected = true;
      n8nConfig.lastSync = new Date().toISOString();
      
      console.log('Connected to n8n instance:', n8nConfig.baseUrl);
    } catch (err) {
      setError('Failed to connect to n8n. Please check your configuration.');
      setIsConnected(false);
    } finally {
      setIsConnecting(false);
    }
  }, []);
  
  const disconnect = useCallback(() => {
    setIsConnected(false);
    n8nConfig.connected = false;
    n8nConfig.lastSync = null;
  }, []);
  
  const triggerWorkflow = useCallback(async (workflowId, payload) => {
    if (!isConnected) {
      throw new Error('Not connected to n8n');
    }
    
    // Simulate workflow trigger
    console.log(`Triggering workflow ${workflowId} with payload:`, payload);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return { success: true, workflowId, executionId: `exec_${Date.now()}` };
  }, [isConnected]);
  
  return {
    isConnected,
    isConnecting,
    error,
    connect,
    disconnect,
    triggerWorkflow,
    config: n8nConfig,
  };
}

export default useN8nConnection;
