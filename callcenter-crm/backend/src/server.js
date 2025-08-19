import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

import { sequelize, seedDefaultAdmin } from './setup.js';
import authRoutes from './routes/auth.routes.js';
import usersRoutes from './routes/users.routes.js';
import customersRoutes from './routes/customers.routes.js';
import ticketsRoutes from './routes/tickets.routes.js';
import callsRoutes from './routes/calls.routes.js';
import inboxRoutes from './routes/inbox.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import { initSocket } from './services/socket.service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: process.env.CORS_ORIGIN || '*', methods: ['GET','POST','PUT','DELETE'] }
});
initSocket(io);

// Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static serve frontend
const publicDir = path.join(__dirname, '../../frontend/public');
app.use(express.static(publicDir));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/tickets', ticketsRoutes);
app.use('/api/calls', callsRoutes);
app.use('/api/inbox', inboxRoutes);
app.use('/api/settings', settingsRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 8000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // In dev only. For prod, use migrations.
    await seedDefaultAdmin();
    server.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}
start();
