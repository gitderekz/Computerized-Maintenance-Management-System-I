import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import logger from '../utils/logger';

let io: Server | null = null;

interface AuthenticatedSocket extends Socket {
  userId?: number;
  organizationId?: number;
  roles?: string[];
}

export const initializeWebSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  // Authentication middleware
  io.use((socket: AuthenticatedSocket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.query.token;
    
    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET || 'secret') as any;
      socket.userId = decoded.userId;
      socket.organizationId = decoded.organizationId;
      socket.roles = decoded.roles;
      next();
    } catch (error) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    logger.info(`WebSocket connected: User ${socket.userId}`);

    // Join user-specific room
    socket.join(`user:${socket.userId}`);

    // Join organization room
    if (socket.organizationId) {
      socket.join(`org:${socket.organizationId}`);
    }

    // Handle joining work order room
    socket.on('join:workorder', (workOrderId: number) => {
      socket.join(`workorder:${workOrderId}`);
    });

    socket.on('leave:workorder', (workOrderId: number) => {
      socket.leave(`workorder:${workOrderId}`);
    });

    // Handle joining asset room
    socket.on('join:asset', (assetId: number) => {
      socket.join(`asset:${assetId}`);
    });

    socket.on('leave:asset', (assetId: number) => {
      socket.leave(`asset:${assetId}`);
    });

    // Handle typing indicators
    socket.on('typing:start', (data: { room: string; userName: string }) => {
      socket.to(data.room).emit('typing:start', { userName: data.userName });
    });

    socket.on('typing:stop', (data: { room: string; userName: string }) => {
      socket.to(data.room).emit('typing:stop', { userName: data.userName });
    });

    socket.on('disconnect', () => {
      logger.info(`WebSocket disconnected: User ${socket.userId}`);
    });
  });

  return io;
};

export const getIO = (): Server | null => {
  return io;
};
