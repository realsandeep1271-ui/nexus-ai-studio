require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');
const historyRoutes = require('./routes/historyRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Serve static frontend files directly
app.use(express.static(path.join(__dirname, '../')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/history', historyRoutes);

// Health check endpoint for Render Cloud
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'NexusAI Production Server', time: new Date().toISOString() });
});

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Global Process Handlers to prevent container exits
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

// Start Server - Bind explicitly to 0.0.0.0 for Render
app.listen(PORT, '0.0.0.0', () => {
  console.log(`
  ======================================================
  🤖 NEXUS AI PRODUCTION BACKEND SERVER IS RUNNING
  ======================================================
  🌐 Listening on: 0.0.0.0:${PORT}
  ======================================================
  `);
});
