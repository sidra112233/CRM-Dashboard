let ioRef = null;

export function initSocket(io) {
  ioRef = io;
  io.on('connection', (socket) => {
    // Simple presence demo
    socket.on('presence', (payload) => {
      io.emit('presence:update', payload);
    });
  });
}

export const io = {
  emit: (...args) => ioRef && ioRef.emit(...args)
};
