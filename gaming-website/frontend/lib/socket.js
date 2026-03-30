import { io } from 'socket.io-client';

export const initSocket = () => {
  return io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000', {
    autoConnect: true,
    transports: ['websocket']
  });
};