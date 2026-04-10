import express from 'express';
import cors from 'cors';
import path from 'path';
import { auth } from './auth';
import inventoryRoutes from './routes/inventory';
import { sessionMiddleware, requireAuth, attachUser } from './middleware/auth';

const app = express();
const PORT = process.env.PORT || 3001;

// Allowed origins for CORS
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3001',
  'http://127.0.0.1:5173',
];

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../uploads')));

// Better Auth routes - must be before other routes
app.use('/api/auth', auth.handler);

// Session middleware - attaches session to request
app.use(sessionMiddleware);

// Public health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Protected API routes
app.use('/api', attachUser, inventoryRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api`);
  console.log(`Auth endpoint: http://localhost:${PORT}/api/auth`);
});