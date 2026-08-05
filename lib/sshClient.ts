export async function executeCommand(command: string): Promise<string> {
  // Mocking the response as the actual ssh2 client might be missing or not installed yet.
  // In a real scenario, this would use ssh2 to connect to the OpenMPTCProuter.
  
  if (command === 'omr-tracker' || command === 'uptime') {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Simulate a possible error randomly (for testing error states, we won't do it randomly, 
    // but we'll return successful JSON status)
    const mockResponse = {
      uptime: '14 days, 2 hours, 15 minutes',
      status: 'online',
      tunnels: [
        { name: 'MTN LTE', status: 'active', latency: '45ms', type: 'lte' },
        { name: 'Telecel Fiber', status: 'active', latency: '12ms', type: 'fiber' },
        { name: 'Starlink', status: 'active', latency: '35ms', type: 'satellite' }
      ]
    };
    
    return JSON.stringify(mockResponse);
  }
  
  throw new Error(`Command ${command} not recognized or failed`);
}
