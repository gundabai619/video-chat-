const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('client'));

// Store active users and rooms
const users = new Map();
const rooms = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user joining
  socket.on('join', () => {
    const userId = uuidv4();
    users.set(socket.id, { id: userId, socketId: socket.id });
    
    // Find available partner
    const availableUsers = Array.from(users.values()).filter(
      user => user.socketId !== socket.id && !user.inRoom
    );

    if (availableUsers.length > 0) {
      const partner = availableUsers[0];
      const roomId = uuidv4();
      
      // Create room
      rooms.set(roomId, {
        id: roomId,
        users: [socket.id, partner.socketId],
        createdAt: new Date()
      });

      // Update user states
      users.set(socket.id, { ...users.get(socket.id), inRoom: true, roomId });
      users.set(partner.socketId, { ...users.get(partner.socketId), inRoom: true, roomId });

      // Join both users to the room
      socket.join(roomId);
      io.to(partner.socketId).emit('matched', { roomId, partnerId: socket.id });
      socket.emit('matched', { roomId, partnerId: partner.socketId });
    } else {
      socket.emit('waiting');
    }
  });

  // Handle WebRTC signaling
  socket.on('offer', (data) => {
    socket.to(data.roomId).emit('offer', data.offer);
  });

  socket.on('answer', (data) => {
    socket.to(data.roomId).emit('answer', data.answer);
  });

  socket.on('ice-candidate', (data) => {
    socket.to(data.roomId).emit('ice-candidate', data.candidate);
  });

  // Handle text messages
  socket.on('send-message', (data) => {
    socket.to(data.roomId).emit('receive-message', {
      message: data.message,
      senderId: socket.id,
      timestamp: new Date()
    });
  });

  // Handle next partner
  socket.on('next', () => {
    const user = users.get(socket.id);
    if (user && user.roomId) {
      const room = rooms.get(user.roomId);
      if (room) {
        const partnerSocketId = room.users.find(id => id !== socket.id);
        if (partnerSocketId) {
          io.to(partnerSocketId).emit('partner-disconnected');
          users.set(partnerSocketId, { ...users.get(partnerSocketId), inRoom: false, roomId: null });
        }
        rooms.delete(user.roomId);
      }
    }
    
    users.set(socket.id, { ...users.get(socket.id), inRoom: false, roomId: null });
    socket.emit('next-ready');
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    const user = users.get(socket.id);
    
    if (user && user.roomId) {
      const room = rooms.get(user.roomId);
      if (room) {
        const partnerSocketId = room.users.find(id => id !== socket.id);
        if (partnerSocketId) {
          io.to(partnerSocketId).emit('partner-disconnected');
          users.set(partnerSocketId, { ...users.get(partnerSocketId), inRoom: false, roomId: null });
        }
        rooms.delete(user.roomId);
      }
    }
    
    users.delete(socket.id);
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
