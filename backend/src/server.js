require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');
const logger = require('./utils/logger');
const { initFollowupWorker } = require('./workers/followupWorker');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 5000;

// Connect to Database
logger.info('Connecting to MongoDB...');
connectDB().catch(err => {
  logger.error('Database connection failed. Server may not function correctly.');
});

// Initialize Background Workers
try {
  logger.info('Initializing Followup Worker...');
  initFollowupWorker();
} catch (err) {
  logger.error(`Worker Init Failed: ${err.message}`);
}

// Create HTTP Server for Socket.io
const server = http.createServer(app);

// Initialize Socket.io (Section 13)
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Attach io to app to use in controllers
app.set('io', io);

io.on('connection', (socket) => {
  logger.info(`New Client Connected: ${socket.id}`);
  
  // Join organization-specific room for targeted notifications
  socket.on('join_org', (orgId) => {
    socket.join(orgId);
    logger.info(`User joined room: ${orgId}`);
  });

  socket.on('disconnect', () => {
    logger.info(`Client Disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  logger.info(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
