import { useEffect, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './useAuth';

export const useSocket = (roomId = null) => {
  const socketRef = useRef(null);
  const { user, checkAuth } = useAuth();
  const reconnectAttempts = useRef(0);
  const maxReconnects = 5;

  const connect = useCallback(() => {
    if (!user || socketRef.current) return;

    const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000', {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: maxReconnects,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
      transports: ['websocket', 'polling']
    });

    socketRef.current = socket;

    // Authentication
    const token = localStorage.getItem('token');
    if (token) {
      socket.emit('authenticate', token);
    }

    // Connection events
    socket.on('connect', () => {
      console.log('✅ Socket connected:', socket.id);
      reconnectAttempts.current = 0;
      
      // Join room if provided
      if (roomId) {
        socket.emit('join-ludo-room', { roomCode: roomId, playerData: { userId: user._id } });
      }
    });

    socket.on('disconnect', (reason) => {
      console.log('🔌 Socket disconnected:', reason);
    });

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      if (reconnectAttempts.current < maxReconnects) {
        reconnectAttempts.current++;
      }
    });

    // Ludo Events
    socket.on('player-joined', (data) => {
      console.log('👤 Player joined:', data);
    });

    socket.on('dice-rolled', (data) => {
      console.log('🎲 Dice rolled:', data);
    });

    socket.on('piece-moved', (data) => {
      console.log('♟️ Piece moved:', data);
    });

    socket.on('game-started', (game) => {
      console.log('🚀 Game started:', game);
    });

    socket.on('game-won', (data) => {
      console.log('🏆 Game won by:', data.winner);
    });

    // Error handling
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    socket.on('auth-error', () => {
      checkAuth();
    });

    return socket;
  }, [user, roomId, checkAuth]);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  }, []);

  const emit = useCallback((event, data) => {
    if (socketRef.current) {
      socketRef.current.emit(event, data);
      return true;
    }
    return false;
  }, []);

  const on = useCallback((event, callback) => {
    if (socketRef.current) {
      socketRef.current.on(event, callback);
      return () => socketRef.current.off(event, callback);
    }
  }, []);

  useEffect(() => {
    if (user) {
      connect();
    }

    return () => {
      disconnect();
    };
  }, [user, connect, disconnect]);

  useEffect(() => {
    if (roomId && socketRef.current && user) {
      socketRef.current.emit('join-ludo-room', { 
        roomCode: roomId, 
        playerData: { userId: user._id, username: user.username } 
      });
    }
  }, [roomId, user]);

  return {
    socket: socketRef.current,
    connect,
    disconnect,
    emit,
    on,
    isConnected: socketRef.current?.connected || false
  };
};