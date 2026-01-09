import { Server } from 'http';

interface Client {
  id: string;
  userId: string;
  send: (data: any) => void;
}

class WebSocketManager {
  private clients: Map<string, Client> = new Map();

  addClient(clientId: string, userId: string, send: (data: any) => void) {
    this.clients.set(clientId, { id: clientId, userId, send });
  }

  removeClient(clientId: string) {
    this.clients.delete(clientId);
  }

  sendToUser(userId: string, data: any) {
    this.clients.forEach(client => {
      if (client.userId === userId) {
        client.send(data);
      }
    });
  }

  broadcast(data: any) {
    this.clients.forEach(client => client.send(data));
  }

  notifyProgress(userId: string, imageId: string, progress: number, status: string) {
    this.sendToUser(userId, {
      type: 'PROCESSING_PROGRESS',
      imageId,
      progress,
      status,
      timestamp: Date.now(),
    });
  }

  notifyComplete(userId: string, imageId: string, result: any) {
    this.sendToUser(userId, {
      type: 'PROCESSING_COMPLETE',
      imageId,
      result,
      timestamp: Date.now(),
    });
  }

  notifyError(userId: string, imageId: string, error: string) {
    this.sendToUser(userId, {
      type: 'PROCESSING_ERROR',
      imageId,
      error,
      timestamp: Date.now(),
    });
  }
}

export const wsManager = new WebSocketManager();

// Simple polling alternative for real-time updates (no external dependencies)
export class PollingManager {
  private updates: Map<string, any[]> = new Map();

  addUpdate(userId: string, update: any) {
    if (!this.updates.has(userId)) {
      this.updates.set(userId, []);
    }
    this.updates.get(userId)!.push({ ...update, timestamp: Date.now() });
  }

  getUpdates(userId: string): any[] {
    const updates = this.updates.get(userId) || [];
    this.updates.delete(userId);
    return updates;
  }

  notifyProgress(userId: string, imageId: string, progress: number, status: string) {
    this.addUpdate(userId, { type: 'PROCESSING_PROGRESS', imageId, progress, status });
  }

  notifyComplete(userId: string, imageId: string, result: any) {
    this.addUpdate(userId, { type: 'PROCESSING_COMPLETE', imageId, result });
  }

  notifyError(userId: string, imageId: string, error: string) {
    this.addUpdate(userId, { type: 'PROCESSING_ERROR', imageId, error });
  }
}

export const pollingManager = new PollingManager();
