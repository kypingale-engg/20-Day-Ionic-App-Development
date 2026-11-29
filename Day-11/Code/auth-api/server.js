
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const authRoutes = require('./auth');

const {
  authenticateToken,
  authorizeRole
} = require('./authMiddleware');

const app = express();

if (
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET === 'replace_this_with_your_generated_secret'
) {
  throw new Error('Please configure a valid JWT_SECRET in .env');
}

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Day 11 Authentication API is running!'
  });
});

// Login route
app.use('/api/auth', authRoutes);

// Protected profile route
app.get('/api/profile', authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You accessed a protected route!',
    user: req.user
  });
});

// Admin-only route
app.get(
  '/api/admin',
  authenticateToken,
  authorizeRole('admin'),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Welcome Admin! You have permission to access this route.'
    });
  }
);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Authentication API running at http://localhost:${PORT}`);
});
