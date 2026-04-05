/**
 * Finance Manager API - Main Entry Point
 * Different naming: financeManagerApp instead of express app
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const financeRoutes = require('./routes/financeRoutes');
const authRoutes = require('./routes/authRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const financeApp = express();
const SERVER_PORT = process.env.PORT || 3001;

// Security middleware
financeApp.use(helmet());
financeApp.use(cors());

// Body parsing
financeApp.use(express.json());
financeApp.use(express.urlencoded({ extended: true }));

// Request logging
financeApp.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes - using different route prefixes
financeApp.use('/api/v1/records', financeRoutes);
financeApp.use('/api/v1/auth', authRoutes);

// Health check endpoint
financeApp.get('/api/v1/health', (req, res) => {
  res.json({ 
    status: 'active', 
    service: 'Finance Manager API',
    timestamp: new Date().toISOString()
  });
});

// Error handling
financeApp.use(errorHandler);

// 404 handler
financeApp.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

financeApp.listen(SERVER_PORT, () => {
  console.log(`Finance Manager API running on port ${SERVER_PORT}`);
  console.log(`Health check: http://localhost:${SERVER_PORT}/api/v1/health`);
});

module.exports = financeApp;